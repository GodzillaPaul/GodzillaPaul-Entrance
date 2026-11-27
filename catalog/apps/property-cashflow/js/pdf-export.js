/* ============================================================
   房產現金流｜PDF 匯出（與現實人生相同的流程）
   1. 用 GPPropertyPrint.prepare(kind) 產生既有的報告內容
   2. 切成 A4 頁面，逐頁擷取成 PDF（進度視窗蓋在上方，畫面不會看起來卡住）
   3. 完成後：手機、平板用系統分享（LINE、雲端硬碟…）；不支援分享的電腦才給下載
   ============================================================ */
(function(){
  'use strict';
  var PAGE_W=794, PAGE_H=1123, MARGIN=40;           // A4 @96dpi
  var CONTENT_H=PAGE_H-MARGIN*2-28;                  // 預留頁尾頁碼空間
  var TITLES={toolA:'房貸減壓',toolB:'以房養老',toolD:'傳承安家',calculator:'房貸計算機',quickCalc:'快速試算'};
  var LIBS=['../shared/vendor/html2canvas.min.js','../shared/vendor/jspdf.umd.min.js'];

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function nextPaint(){return Promise.race([new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(r);});}),new Promise(function(r){setTimeout(r,120);})]);}
  function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=function(){rej(new Error('PDF 元件載入失敗，請檢查網路後再試'));};document.head.appendChild(s);});}
  async function ensureLibs(){
    if(!window.html2canvas) await loadScript(LIBS[0]);
    if(!(window.jspdf&&window.jspdf.jsPDF)) await loadScript(LIBS[1]);
  }

  // ── 樣式：匯出版面＋進度／完成視窗 ──
  function injectStyle(){
    if(document.getElementById('gp-pdf-export-style')) return;
    var css=
      '#print-report-root.pdf-export{display:block !important;position:fixed;left:0;top:0;z-index:10000;width:'+PAGE_W+'px;background:#fff;max-height:100vh;overflow:hidden}'+
      '#print-report-root.pdf-export,#print-report-root.pdf-export *{font-feature-settings:normal !important;font-variant-numeric:normal !important;letter-spacing:normal;text-spacing-trim:space-all;animation:none !important;transition:none !important}'+
      '#print-report-root.pdf-export .pdf-measure{width:'+(PAGE_W-MARGIN*2)+'px;margin:0 '+MARGIN+'px}'+
      '#print-report-root.pdf-export .pdf-page{position:relative;width:'+PAGE_W+'px;min-height:'+PAGE_H+'px;padding:'+MARGIN+'px '+MARGIN+'px '+(MARGIN+28)+'px;box-sizing:border-box;background:#fff}'+
      '#print-report-root.pdf-export .pdf-page .print-report{width:100%;margin:0;padding:0;box-shadow:none}'+
      '#print-report-root.pdf-export .pdf-page .proposal-page{min-height:0}'+
      '#print-report-root.pdf-export .pdf-folio{position:absolute;left:'+MARGIN+'px;right:'+MARGIN+'px;bottom:'+(MARGIN-16)+'px;display:flex;justify-content:space-between;font-size:9px;color:#8a949c}'+
      '#gp-export-overlay{position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(18,36,30,.96);font-family:"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif}'+
      '#gp-export-overlay .gpx-card{width:min(360px,100%);background:#fff;border-radius:16px;padding:28px 24px 22px;text-align:center;color:#1c342b;box-shadow:0 18px 50px rgba(0,0,0,.25)}'+
      '#gp-export-overlay .gpx-title{margin:12px 0 4px;font-size:18px;font-weight:800}'+
      '#gp-export-overlay .gpx-sub{margin:0;font-size:14px;color:#5f6f66;overflow-wrap:anywhere}'+
      '#gp-export-overlay .gpx-spinner{width:40px;height:40px;margin:0 auto;border:4px solid #e2e8e4;border-top-color:#2b4737;border-radius:50%;animation:gpx-spin .9s linear infinite}'+
      '@keyframes gpx-spin{to{transform:rotate(360deg)}}'+
      '#gp-export-overlay .gpx-check{width:44px;height:44px;margin:0 auto;border-radius:50%;background:#3d7a55;color:#fff;font-size:24px;line-height:44px;font-weight:800}'+
      '#gp-export-overlay .gpx-actions{display:flex;flex-direction:column;gap:10px;margin-top:20px}'+
      '#gp-export-overlay button{min-height:48px;border-radius:12px;font:inherit;font-size:16px;font-weight:700;cursor:pointer}'+
      '#gp-export-overlay .gpx-primary{border:0;background:#2b4737;color:#fff}'+
      '#gp-export-overlay .gpx-link{min-height:40px;border:0;background:none;color:#5f6f66;font-weight:500}'+
      '#gp-export-overlay .gpx-hint{margin:14px 0 0;font-size:13px;color:#5f6f66;line-height:1.6}';
    var st=document.createElement('style');st.id='gp-pdf-export-style';st.textContent=css;document.head.appendChild(st);
  }

  // ── 進度與完成視窗 ──
  function overlay(){
    var el=document.getElementById('gp-export-overlay');
    if(!el){el=document.createElement('div');el.id='gp-export-overlay';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.documentElement.appendChild(el);}
    return el;
  }
  function showProgress(text){overlay().innerHTML='<div class="gpx-card"><div class="gpx-spinner" aria-hidden="true"></div><p class="gpx-title">正在製作 PDF</p><p class="gpx-sub">'+esc(text)+'</p></div>';}
  function closeOverlay(){var el=document.getElementById('gp-export-overlay');if(el)el.remove();}
  function downloadFile(file){
    var url=URL.createObjectURL(file),a=document.createElement('a');
    a.href=url;a.download=file.name;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url);},60000);
  }
  // 手機、平板只給「分享」（iPhone／iPad 下載 PDF 會直接開檔、回不到計算機）；不支援分享的電腦才給「下載」
  function showDone(file){
    var el=overlay();
    var canShare=!!(navigator.canShare&&navigator.share&&navigator.canShare({files:[file]}));
    var action=canShare?'<button type="button" class="gpx-primary" data-act="share">分享（LINE、雲端硬碟…）</button>':'<button type="button" class="gpx-primary" data-act="download">下載 PDF</button>';
    el.innerHTML='<div class="gpx-card"><div class="gpx-check" aria-hidden="true">✓</div><p class="gpx-title">PDF 已完成</p><p class="gpx-sub">'+esc(file.name)+'・'+(file.size/1048576).toFixed(1)+' MB</p>'+
      '<div class="gpx-actions">'+action+'<button type="button" class="gpx-link" data-act="close">關閉</button></div>'+
      '<p class="gpx-hint" id="gpx-msg">'+(canShare?'':'下載後，再從檔案傳到 LINE 或上傳雲端。')+'</p></div>';
    el.onclick=function(e){
      var btn=e.target.closest('button');if(!btn)return;var act=btn.dataset.act;
      if(act==='close')return closeOverlay();
      if(act==='download'){downloadFile(file);return;}
      navigator.share({files:[file],title:file.name.replace(/\.pdf$/,'')}).then(closeOverlay).catch(function(err){
        if(err&&err.name==='AbortError')return;
        console.error(err);var msg=document.getElementById('gpx-msg');if(msg)msg.textContent='分享沒有成功，請再按一次「分享」。';
      });
    };
  }

  // ── 分頁 ──
  // 量測區塊高度（含與下一個區塊的間距）
  function blockHeights(blocks){
    return blocks.map(function(b,i){
      var r=b.getBoundingClientRect(),next=blocks[i+1];
      return next?next.getBoundingClientRect().top-r.top:r.height;
    });
  }
  // 太高的表格區塊按列拆成多段，表頭每段都保留
  function splitTableBlock(block,limit){
    var table=block.querySelector('table');if(!table)return [block];
    var rows=Array.prototype.slice.call(table.tBodies[0]?table.tBodies[0].rows:[]);if(rows.length<2)return [block];
    var top=block.getBoundingClientRect().top,firstRowTop=rows[0].getBoundingClientRect().top;
    var head=firstRowTop-top,parts=[],start=0;
    while(start<rows.length){
      var used=head,end=start;
      while(end<rows.length&&(used+rows[end].getBoundingClientRect().height<=limit||end===start)){used+=rows[end].getBoundingClientRect().height;end++;}
      var clone=block.cloneNode(true),body=clone.querySelector('table').tBodies[0];
      Array.prototype.slice.call(body.rows).forEach(function(tr,idx){if(idx<start||idx>=end)tr.remove();});
      if(start>0){var h=clone.querySelector('h2,h3');if(h)h.textContent=h.textContent+'（續）';}
      parts.push(clone);start=end;
    }
    return parts;
  }
  // 依頁面高度把區塊裝進 A4 頁；回傳每頁的區塊陣列
  function paginate(article){
    // 快速試算的提案書本來就是一頁一節（.proposal-page），直接一節一頁
    var proposal=article.querySelectorAll(':scope > .proposal-page');
    if(proposal.length) return Array.prototype.map.call(proposal,function(p){return [p];});
    var blocks=Array.prototype.slice.call(article.children),expanded=[];
    var hs=blockHeights(blocks);
    blocks.forEach(function(b,i){
      if(hs[i]>CONTENT_H&&b.querySelector('table')) splitTableBlock(b,CONTENT_H-40).forEach(function(x){expanded.push(x);});
      else expanded.push(b);
    });
    // 拆開的表格要重新量高度：先放回量測區
    var measure=article; measure.innerHTML=''; expanded.forEach(function(b){measure.appendChild(b);});
    hs=blockHeights(expanded);
    var pages=[],cur=[],used=0;
    expanded.forEach(function(b,i){
      if(cur.length&&used+hs[i]>CONTENT_H){pages.push(cur);cur=[];used=0;}
      cur.push(b);used+=hs[i];
    });
    if(cur.length)pages.push(cur);
    return pages;
  }

  // 快速試算：改用 proposal-pdf.js 的 A4 橫式提案書（6 頁）
  async function exportProposal(button){
    var label=button?button.textContent:'',prep=null,file=null;
    var mobile=matchMedia('(pointer:coarse)').matches||Math.min(screen.width,screen.height)<900;
    var scale=mobile?1.6:2;
    injectStyle();
    try{
      if(button){button.disabled=true;button.textContent='正在製作 PDF…';}
      showProgress('準備版面…');
      await nextPaint();
      await ensureLibs();
      prep=await window.GPProposal.prepare();
      var pdf=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4',compress:true});
      for(var i=0;i<prep.pages.length;i++){
        showProgress('第 '+(i+1)+' / '+prep.pages.length+' 頁');
        prep.pages.forEach(function(p,idx){p.style.display=idx===i?'flex':'none';});
        await nextPaint();
        var canvas=await window.html2canvas(prep.pages[i],{scale:scale,backgroundColor:'#FAF8F3',logging:false,useCORS:true,
          width:window.GPProposal.PAGE_W,height:window.GPProposal.PAGE_H,windowWidth:1400,scrollX:0,scrollY:0});
        if(i)pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/jpeg',0.92),'JPEG',0,0,297,210,undefined,'FAST');
        canvas.width=canvas.height=0;
        await nextPaint();
      }
      file=new File([pdf.output('blob')],prep.filename,{type:'application/pdf'});
    }catch(err){
      console.error(err);closeOverlay();alert('PDF 製作失敗：'+(err&&err.message||err));
    }finally{
      if(prep&&prep.root)prep.root.remove();
      if(button){button.disabled=false;button.textContent=label;}
      if(file)showDone(file);
    }
  }

  async function exportPdf(kind,button){
    if(kind==='quickCalc'&&window.GPProposal)return exportProposal(button);
    if(!window.GPPropertyPrint){alert('報告元件尚未載入，請重新整理頁面');return;}
    var label=button?button.textContent:'',root=null,file=null;
    var mobile=matchMedia('(pointer:coarse)').matches||Math.min(screen.width,screen.height)<900;
    var scale=mobile?1.6:2;
    var title=TITLES[kind]||'房產現金流';
    var date=new Date(),stamp=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');
    var filename='房產現金流計畫書_'+title+'_'+stamp+'.pdf';
    injectStyle();
    try{
      if(button){button.disabled=true;button.textContent='正在製作 PDF…';}
      showProgress('準備版面…');
      await nextPaint();
      await ensureLibs();
      window.GPPropertyPrint.prepare(kind);
      document.body.classList.remove('print-report-mode');
      root=document.getElementById('print-report-root');
      root.classList.add('pdf-export');
      var article=root.querySelector('.print-report');
      article.classList.add('pdf-measure');
      if(document.fonts&&document.fonts.ready){try{await document.fonts.ready;}catch(e){}}
      await nextPaint();
      var pages=paginate(article);
      var articleClass=article.className.replace('pdf-measure','').trim();
      // 依分頁結果重建 DOM：每頁一個 .pdf-page，裡面放同樣 class 的 article，讓原本的報告樣式繼續套用
      var holder=document.createElement('div');
      pages.forEach(function(blocks,i){
        var page=document.createElement('div');page.className='pdf-page';
        var art=document.createElement('article');art.className=articleClass;
        blocks.forEach(function(b){art.appendChild(b);});
        page.appendChild(art);
        var folio=document.createElement('div');folio.className='pdf-folio';
        folio.innerHTML='<span>GODZILLAPAUL｜房產現金流・'+esc(title)+'</span><span>'+(i+1)+' / '+pages.length+'</span>';
        page.appendChild(folio);
        holder.appendChild(page);
      });
      root.innerHTML='';root.appendChild(holder);
      var pdf=new window.jspdf.jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
      var pageEls=holder.querySelectorAll('.pdf-page');
      for(var i=0;i<pageEls.length;i++){
        showProgress('第 '+(i+1)+' / '+pageEls.length+' 頁');
        Array.prototype.forEach.call(pageEls,function(p,idx){p.style.display=idx===i?'block':'none';});
        await nextPaint();
        var el=pageEls[i],h=Math.max(el.scrollHeight,PAGE_H);
        var canvas=await window.html2canvas(el,{scale:scale,backgroundColor:'#fff',logging:false,useCORS:true,width:PAGE_W,height:h,windowWidth:1200,scrollX:0,scrollY:0,
          onclone:function(doc){var c=doc.getElementById('print-report-root');if(c){c.style.maxHeight='none';c.style.overflow='visible';c.style.position='absolute';}}});
        // 內容比一頁長時整頁等比例縮小放進 A4，不會被截掉
        var w=210,ph=297,ih=w*h/PAGE_W,iw=w,x=0;
        if(ih>ph){iw=w*ph/ih;ih=ph;x=(w-iw)/2;}
        if(i)pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/jpeg',0.92),'JPEG',x,0,iw,ih,undefined,'FAST');
        canvas.width=canvas.height=0;
        await nextPaint();
      }
      file=new File([pdf.output('blob')],filename,{type:'application/pdf'});
    }catch(err){
      console.error(err);closeOverlay();alert('PDF 製作失敗：'+(err&&err.message||err));
    }finally{
      if(root){root.classList.remove('pdf-export');root.innerHTML='';}
      if(button){button.disabled=false;button.textContent=label;}
      if(file)showDone(file);
    }
  }

  window.GPPropertyPdf={exportPdf:exportPdf};
})();
