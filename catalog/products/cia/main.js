
// ── fullscreen icon swap ──
document.addEventListener('fullscreenchange',()=>{
  const inFS=!!document.fullscreenElement;
  document.getElementById('icon-fs-enter').style.display=inFS?'none':'';
  document.getElementById('icon-fs-exit').style.display=inFS?'':'none';
});

// ── ctrl-bar auto-hide ──
(function(){
  const bar=document.querySelector('.ctrl-bar');
  let t;
  function show(){bar.classList.remove('hidden');clearTimeout(t);t=setTimeout(()=>bar.classList.add('hidden'),5000);}
  document.addEventListener('mousemove',show);
  document.addEventListener('keydown',show);
  document.addEventListener('touchstart',show,{passive:true});
  bar.addEventListener('mouseenter',()=>{clearTimeout(t);bar.classList.remove('hidden');});
  bar.addEventListener('mouseleave',show);
  show();
})();

// ── lightbox ──
const lightbox=document.getElementById('lightbox');
const lightboxImg=document.getElementById('lightbox-img');
document.addEventListener('click',e=>{
  const img=e.target.closest('.slide img');
  if(!img||img.closest('.lightbox'))return;
  lightboxImg.src=img.src;lightbox.classList.add('active');e.stopPropagation();
});
lightbox.addEventListener('click',e=>{if(e.target!==lightboxImg)lightbox.classList.remove('active');});

// ── slide engine ──
let mode='slide',current=0;
const slides=document.querySelectorAll('.slide');
const counter=document.getElementById('counter');
slides.forEach(s=>s.setAttribute('data-orig-style',s.getAttribute('style')||''));

function resetAnims(s){
  s.querySelectorAll('.animate-line').forEach(el=>{el.style.animation='none';el.offsetHeight;el.style.animation='';});
}

function triggerActiveChart(){
  if(!window.Chart || !Chart.instances)return;
  const active=slides[current];
  if(!active)return;
  const canvases=[...active.querySelectorAll('canvas')];
  Object.values(Chart.instances).forEach(chart=>{
    if(canvases.includes(chart.canvas)){
      try{chart.reset(); chart.update();}catch(e){}
    }
  });
}
function enhanceTables(){
  document.querySelectorAll('.benefit-table,.comp-table,.cancer-cost-table,.nhi-table').forEach(table=>{
    if(table.parentElement && table.parentElement.classList.contains('table-scroll'))return;
    const wrap=document.createElement('div');
    wrap.className='table-scroll';
    table.parentNode.insertBefore(wrap,table);
    wrap.appendChild(table);
  });
}
enhanceTables();
function render(){
  if(mode==='slide'){
    slides.forEach((s,i)=>{
      s.style.position='absolute';s.style.inset='0';
      s.style.display=i===current?'flex':'none';
      if(i===current)resetAnims(s);
    });
  }else{
    slides.forEach(s=>{s.style.position='relative';s.style.display='flex';});
  }
  counter.textContent=(current+1)+' / '+slides.length;
  requestAnimationFrame(triggerActiveChart);
}
function next(){if(current<slides.length-1){current++;render();}}
function prev(){if(current>0){current--;render();}}
function toggleMode(){
  mode=mode==='slide'?'scroll':'slide';
  document.body.classList.toggle('scroll-mode');
  document.documentElement.classList.toggle('scroll-mode');
  render();
}
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();next();}
  if(e.key==='ArrowLeft'){e.preventDefault();prev();}
  if(e.key==='f'||e.key==='F'){document.documentElement.requestFullscreen?.();}
  if(e.key==='g'||e.key==='G'){toggleGrid();}
  if(e.key==='Escape'){
    if(document.body.classList.contains('grid-mode'))toggleGrid();
    else if(lightbox.classList.contains('active'))lightbox.classList.remove('active');
    else if(document.fullscreenElement)document.exitFullscreen();
  }
});
window.addEventListener('beforeprint',()=>slides.forEach(s=>{s.style.position='';s.style.inset='';s.style.display=''}));
window.addEventListener('afterprint',()=>render());

function toggleGrid(){
  const isGrid=document.body.classList.toggle('grid-mode');
  document.documentElement.classList.toggle('grid-mode');
  if(isGrid){
    requestAnimationFrame(()=>{
      const natW=window.innerWidth,natH=window.innerHeight;
      const thumbW=(slides[0]?.getBoundingClientRect().width)||360;
      const zoom=thumbW/natW;
      slides.forEach((s,i)=>{
        const orig=s.getAttribute('data-orig-style')||'';
        s.style.cssText=orig+`;width:${natW}px;height:${natH}px;zoom:${zoom};--grid-zoom:${zoom}`;
        s.setAttribute('data-slide-num',i+1);
        s.classList.toggle('grid-current',i===current);
        s._gc=()=>{current=i;toggleGrid();render();};
        s.addEventListener('click',s._gc);
      });
      requestAnimationFrame(()=>{
        const cur=document.querySelector('.slide.grid-current');
        if(cur)cur.scrollIntoView({block:'center',behavior:'instant'});
      });
    });
  }else{
    slides.forEach(s=>{
      s.style.cssText=s.getAttribute('data-orig-style')||'';
      if(s._gc){s.removeEventListener('click',s._gc);delete s._gc;}
      s.classList.remove('grid-current');
    });
    render();
  }
}
if(window.innerWidth<=768){
  mode='scroll';
  document.body.classList.add('scroll-mode');
  document.documentElement.classList.add('scroll-mode');
}
let tx=0,ty=0;
document.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
document.addEventListener('touchend',e=>{
  if(mode!=='slide')return;
  const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
  if(Math.abs(dx)<50||Math.abs(dy)>Math.abs(dx))return;
  if(dx<0)next();else prev();
});
render();

// ── Chart.js charts ──
const nhiFontSize=window.innerWidth>1200?13:10;
Chart.defaults.font.family="'Noto Sans TC',sans-serif";

// Slide 02: NHI重大傷病表格版，無圖表初始化

// Slide 03: 台灣人口
const popColors=['#5b9bd5','#5b9bd5','#5b9bd5','#5b9bd5','#30DAA2','#5b9bd5','#E03E57','#E03E57','#E03E57','#E03E57'];
new Chart(document.getElementById('chart-pop'),{
  type:'bar',
  data:{
    labels:['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
    datasets:[{
      label:'台灣人口數（萬人）',
      data:[2352,2357,2358,2360,2356,2338,2319,2317,2312,2305],
      backgroundColor:popColors,borderRadius:4,
    }]
  },
  options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.y.toLocaleString()+' 萬人'}}},
    scales:{
      y:{beginAtZero:false,min:2295,max:2370,ticks:{callback:v=>v+'萬',font:{size:nhiFontSize}},grid:{color:'rgba(0,0,0,0.05)'}},
      x:{ticks:{font:{size:nhiFontSize}}}
    },
    animation:{duration:900,easing:'easeOutQuart'}
  },
  plugins:[{
    afterDatasetsDraw(chart){
      const ctx=chart.ctx;
      chart.data.datasets.forEach((ds,di)=>{
        chart.getDatasetMeta(di).data.forEach((bar,i)=>{
          ctx.save();ctx.fillStyle='#444';ctx.font=`bold ${nhiFontSize}px 'Noto Sans TC'`;
          ctx.textAlign='center';
          ctx.fillText(ds.data[i].toLocaleString(),bar.x,bar.y-5);
          ctx.restore();
        });
      });
    }
  }]
});

// Slide 04: 男女人口
new Chart(document.getElementById('chart-gender'),{
  type:'bar',
  data:{
    labels:['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
    datasets:[
      {label:'男性人口數',data:[1174,1177,1178,1180,1178,1170,1160,1158,1155,1150],backgroundColor:'rgba(91,155,213,0.85)',borderRadius:3},
      {label:'女性人口數',data:[1178,1180,1180,1180,1178,1168,1159,1159,1157,1155],backgroundColor:'rgba(244,164,96,0.85)',borderRadius:3}
    ]
  },
  options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{
      legend:{position:'top',labels:{font:{size:nhiFontSize},padding:12}},
      tooltip:{callbacks:{label:ctx=>ctx.dataset.label+': '+ctx.parsed.y.toLocaleString()+' 萬人'}}
    },
    scales:{
      y:{beginAtZero:false,min:1140,max:1195,ticks:{callback:v=>v+'萬',font:{size:nhiFontSize}},grid:{color:'rgba(0,0,0,0.05)'}},
      x:{ticks:{font:{size:nhiFontSize}}}
    },
    animation:{duration:900,easing:'easeOutQuart'}
  },
  plugins:[{
    afterDatasetsDraw(chart){
      const ctx=chart.ctx;
      const fs=Math.max(10,nhiFontSize-1);
      chart.data.datasets.forEach((ds,di)=>{
        chart.getDatasetMeta(di).data.forEach((bar,i)=>{
          ctx.save();
          ctx.fillStyle=di===0?'#1a5276':'#7d4000';
          ctx.font=`bold ${fs}px 'Noto Sans TC'`;
          ctx.textAlign='center';
          ctx.fillText(ds.data[i].toLocaleString(),bar.x,bar.y-(di===0?10:22));
          ctx.restore();
        });
      });
    }
  }]
});

// Slide 05: 男性罹癌
const cancerColors=['#5b9bd5','#5b9bd5','#5b9bd5','#5b9bd5','#5b9bd5','#5b9bd5','#5b9bd5','#5b9bd5','#FF8933','#E03E57'];
new Chart(document.getElementById('chart-cancer'),{
  type:'bar',
  data:{
    labels:['2014','2015','2016','2017','2018','2019','2020','2021','2022','2023'],
    datasets:[{
      label:'男性罹癌人數',
      data:[58515,59878,59433,61117,62279,63285,63893,63723,67299,71244],
      backgroundColor:cancerColors,borderRadius:4,
    }]
  },
  options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.y.toLocaleString()+' 人'}}},
    scales:{
      y:{beginAtZero:false,min:55000,ticks:{callback:v=>v.toLocaleString(),font:{size:nhiFontSize}},grid:{color:'rgba(0,0,0,0.05)'}},
      x:{ticks:{font:{size:nhiFontSize}}}
    },
    animation:{duration:900,easing:'easeOutQuart'}
  },
  plugins:[{
    afterDatasetsDraw(chart){
      const ctx=chart.ctx;
      chart.data.datasets.forEach((ds,di)=>{
        chart.getDatasetMeta(di).data.forEach((bar,i)=>{
          ctx.save();ctx.fillStyle='#333';ctx.font=`bold ${nhiFontSize}px 'Noto Sans TC'`;
          ctx.textAlign='center';
          ctx.fillText(ds.data[i].toLocaleString(),bar.x,bar.y-5);
          ctx.restore();
        });
      });
    }
  }]
});

// Slide 07: 年齡罹癌圓餅：50–64 歲為主角（紅色、拉出、轉到右側對準說明卡）
new Chart(document.getElementById('chart-pie'),{
  type:'doughnut',
  data:{
    labels:['0–39歲','40–49歲','50–64歲','65歲以上'],
    datasets:[{
      data:[3, 11, 39, 47],
      backgroundColor:['#d5e2ec', '#abc4d6', '#e0322b', '#6f93ad'],
      offset:ctx=>ctx.dataIndex===2?ctx.chart.width*.07:0,
      borderWidth:2,borderColor:'#F0F6F9',
    }]
  },
  options:{
    responsive:true,maintainAspectRatio:false,
    rotation:-30.6,cutout:'50%',
    layout:{padding:ctx=>ctx.chart.width*.05},
    plugins:{
      legend:{display:false},
      tooltip:{callbacks:{label:ctx=>ctx.label+': '+ctx.parsed+'%'}}
    },
    animation:{duration:900,easing:'easeOutQuart'}
  },
  plugins:[{
    afterDatasetsDraw(chart){
      const ctx=chart.ctx,W=chart.width;
      chart.getDatasetMeta(0).data.forEach((arc,i)=>{
        const p=arc.getProps(['x','y','startAngle','endAngle','innerRadius','outerRadius']);
        const mid=(p.startAngle+p.endAngle)/2,small=i===0,focus=i===2;
        const r=small?p.outerRadius+W*.035:(p.innerRadius+p.outerRadius)/2+(focus?W*.03:0);
        const x=p.x+Math.cos(mid)*r,y=p.y+Math.sin(mid)*r,pct=chart.data.datasets[0].data[i]+'%';
        ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=small||i===1?'#24384a':'#fff';
        if(small){ctx.font=`800 ${W*.036}px 'Noto Sans TC'`;ctx.fillText(pct,x,y);}
        else{
          ctx.font=`900 ${W*(focus?.075:.052)}px 'Noto Sans TC'`;ctx.fillText(pct,x,y-W*.018);
          ctx.font=`700 ${W*(focus?.034:.03)}px 'Noto Sans TC'`;ctx.fillText(chart.data.labels[i],x,y+W*(focus?.04:.028));
        }
        ctx.restore();
      });
    }
  }]
});

// P10｜逐步播放理賠故事（預設完整顯示，方便列印與靜態閱讀）
let _clzStoryStep=0;
function clzTimelineStep(){
  const track=document.getElementById('clz-time-track');
  const label=document.getElementById('clz-story-btn-label');
  if(!track||!label)return;
  _clzStoryStep=_clzStoryStep>=5?1:_clzStoryStep+1;
  for(let i=1;i<=5;i++)track.classList.remove('story-step-'+i);
  track.classList.add('story-step-'+_clzStoryStep);
  label.textContent=_clzStoryStep===5?'重新播放':'下一個節點';
}

// P11｜點擊切換療法總覽與費用明細
function clzTherapyTab(name,button){
  document.querySelectorAll('.clz-therapy-tabs button').forEach(el=>{
    el.classList.remove('active');
    el.setAttribute('aria-selected','false');
  });
  document.querySelectorAll('.clz-therapy-panel').forEach(el=>el.classList.remove('active'));
  button.classList.add('active');
  button.setAttribute('aria-selected','true');
  const panel=document.getElementById('therapy-panel-'+name);
  if(panel)panel.classList.add('active');
}
