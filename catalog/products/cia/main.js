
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
      try{chart.resize(); chart.reset(); chart.update();}catch(e){}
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
  document.body.classList.toggle('on-dark',mode==='slide'&&slides[current].matches('.cover,.closing'));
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

// 圖表字級跟著圖寬縮放，投影、PDF 與手機都清楚
const chartFont=(k=1)=>ctx=>({size:Math.max(9,ctx.chart.width*.0135*k),weight:700});
const valueLabels=(fmt,pick)=>({
  afterDatasetsDraw(chart){
    const ctx=chart.ctx,size=Math.max(9,chart.width*(chart.config.type==='line'?.023:.0155));
    chart.getDatasetMeta(0).data.forEach((el,i)=>{
      const last=chart.data.labels.length-1;if(chart.width<500&&i!==0&&i!==last)return; // 手機只標頭尾，避免數字重疊
      ctx.save();ctx.textAlign='center';ctx.fillStyle=pick(i)?'#D8291F':'#33475A';
      ctx.font=`${pick(i)?900:700} ${pick(i)?size*1.25:size}px 'Noto Sans TC'`;
      const y=el.y-size*(chart.config.type==='line'?1.25:.75),t=fmt(chart.data.datasets[0].data[i]);
      ctx.lineJoin='round';ctx.lineWidth=size*.35;ctx.strokeStyle='#fff';ctx.strokeText(t,el.x,y);ctx.fillText(t,el.x,y);ctx.restore();
    });
  }
});

// Slide 03: 台灣年底人口（內政部戶政司，各年 12 月底）
new Chart(document.getElementById('chart-pop'),{
  type:'line',
  data:{labels:['2019','2020','2021','2022','2023','2024','2025'],datasets:[{
    label:'年底人口',data:[2360.3,2356.1,2337.5,2326.5,2342.0,2340.0,2329.9],
    borderColor:'#1F4E7C',borderWidth:4,tension:.25,fill:true,backgroundColor:'#E9F0F7',
    pointRadius:6,pointBackgroundColor:ctx=>ctx.dataIndex===6?'#D8291F':'#1F4E7C',pointBorderColor:'#fff',pointBorderWidth:2
  }]},
  options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:8,left:18,right:28}},
    plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.y.toLocaleString()+' 萬人'}}},
    scales:{y:{min:2310,max:2370,ticks:{stepSize:20,font:chartFont(1.25),callback:v=>v.toLocaleString()},grid:{color:'rgba(0,0,0,.06)'}},x:{offset:true,ticks:{font:chartFont(1.55)},grid:{display:false}}},
    animation:{duration:900,easing:'easeOutQuart'}},
  plugins:[valueLabels(v=>v.toLocaleString('en-US',{minimumFractionDigits:1}),i=>i===6)]
});

// Slide 04: 男性新確診癌症人數（縱軸從 0 開始）
new Chart(document.getElementById('chart-cancer'),{
  type:'bar',
  data:{labels:['2014','2015','2016','2017','2018','2019','2020','2021','2022','2023'],datasets:[{
    label:'男性罹癌人數',data:[58515,59878,59433,61117,62279,63285,63893,63723,67299,71244],
    backgroundColor:ctx=>ctx.dataIndex===9?'#D8291F':'#5F8AB3',borderRadius:5,maxBarThickness:90
  }]},
  options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:8,right:14}},
    plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.y.toLocaleString()+' 人'}}},
    scales:{y:{beginAtZero:true,max:80000,ticks:{stepSize:20000,font:chartFont(.75),callback:v=>v.toLocaleString()},grid:{color:'rgba(0,0,0,.06)'}},x:{ticks:{font:chartFont(.9)},grid:{display:false}}},
    animation:{duration:900,easing:'easeOutQuart'}},
  plugins:[valueLabels(v=>v.toLocaleString(),i=>i===9)]
});

// Slide 06: 年齡罹癌圓餅：50–64 歲為主角（紅色、拉出、轉到右側對準說明卡）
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
