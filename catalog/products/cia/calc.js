// ══ CIB／CIA 保費試算（兩份簡報共用同一份檔案，修改時請同步 cib/ 與 cia/）══
// 費率：115.10.23 起適用之官方費率表（元／每萬元保額・年繳）
const CIB_RATES = {
  10:{0:290,1:300,2:305,3:310,4:320,5:325,6:335,7:340,8:345,9:355,10:365,11:375,12:380,13:390,14:395,15:405,16:415,17:420,18:435,19:442,20:450,21:455,22:460,23:465,24:470,25:475,26:485,27:495,28:505,29:516,30:521,31:531,32:541,33:551,34:561,35:571,36:581,37:586,38:596,39:606,40:617,41:627,42:637,43:647,44:657,45:667,46:677,47:687,48:697,49:707,50:718,51:730,52:740,53:750,54:765,55:775,56:790,57:805,58:835,59:855,60:890,61:925,62:960,63:1000,64:1045,65:1095},
  20:{0:150,1:155,2:160,3:165,4:170,5:175,6:177,7:180,8:182,9:185,10:190,11:195,12:200,13:205,14:210,15:215,16:220,17:225,18:233,19:238,20:243,21:248,22:253,23:258,24:263,25:268,26:273,27:278,28:283,29:288,30:293,31:298,32:303,33:314,34:319,35:329,36:334,37:339,38:349,39:354,40:359,41:369,42:374,43:384,44:394,45:404,46:415,47:425,48:440,49:455,50:475,51:500,52:530,53:560,54:595,55:635},
  30:{0:105,1:109,2:112,3:116,4:119,5:123,6:125,7:126,8:128,9:130,10:133,11:137,12:140,13:144,14:147,15:150,16:154,17:158,18:163,19:167,20:172,21:175,22:180,23:183,24:185,25:190,26:195,27:200,28:205,29:210,30:215,31:225,32:235,33:245,34:255,35:265,36:280,37:290,38:300,39:310,40:320,41:325,42:336,43:345,44:355,45:365}
};
const CIA_RATES = {
  10:{0:320,1:325,2:335,3:340,4:350,5:355,6:365,7:370,8:375,9:385,10:390,11:395,12:400,13:405,14:410,15:415,16:420,17:425,18:430,19:435,20:445,21:455,22:465,23:475,24:485,25:500,26:510,27:520,28:530,29:545,30:555,31:570,32:585,33:600,34:610,35:625,36:640,37:655,38:665,39:680,40:695,41:715,42:730,43:745,44:765,45:780,46:795,47:815,48:830,49:845,50:865,51:900,52:935,53:965,54:998,55:1032,56:1065,57:1100,58:1135,59:1165,60:1200,61:1225,62:1250,63:1280,64:1305,65:1330},
  20:{0:170,1:173,2:175,3:180,4:182,5:185,6:188,7:190,8:195,9:198,10:200,11:203,12:205,13:210,14:212,15:215,16:218,17:220,18:225,19:230,20:235,21:240,22:250,23:255,24:260,25:270,26:275,27:280,28:285,29:295,30:300,31:310,32:320,33:330,34:340,35:350,36:360,37:365,38:375,39:385,40:395,41:415,42:440,43:460,44:480,45:500,46:520,47:540,48:560,49:580,50:600,51:615,52:630,53:640,54:650,55:660},
  30:{0:117,1:120,2:122,3:124,4:126,5:128,6:130,7:132,8:134,9:136,10:138,11:140,12:143,13:145,14:148,15:150,16:153,17:155,18:160,19:165,20:170,21:175,22:180,23:185,24:190,25:195,26:200,27:205,28:210,29:215,30:220,31:230,32:240,33:250,34:260,35:270,36:280,37:290,38:305,39:315,40:325,41:338,42:350,43:360,44:370,45:380}
};

const CALC_SOURCE = code => `＊依 115.10.23 起適用之 ${code} 官方費率表估算，以核保結果為準。投保年齡：10年繳0～65歲、20年繳0～55歲、30年繳0～45歲。癌症等待期90天，第1年癌症給付為年繳保險費總和×1.06。`;
const CALC_PRODUCTS = {
  CIB:{
    rates:CIB_RATES, gender:'女性',
    chip:'CIB 官方費率・女性專屬', label:'女性特定癌症加碼', summary:'乳癌、子宮頸癌等女性11項',
    disease:'嚴重頭部創傷／嚴重第三度燒燙傷，保額 10%，限一次', surgery:'尿失禁、骨盆底等女性 14 項，保額 2%，限一次',
    kicker:'CIB｜女性專屬',
    cancers:[['C43','皮膚惡性黑色素瘤'],['C44','皮膚之其他及未明示惡性腫瘤'],['C50','乳房惡性腫瘤'],['C51','外陰惡性腫瘤'],['C52','陰道惡性腫瘤'],['C53','子宮頸惡性腫瘤'],['C54','子宮體惡性腫瘤'],['C55','未明示部位子宮惡性腫瘤'],['C56','卵巢惡性腫瘤'],['C57','其他及未明示女性生殖器官惡性腫瘤'],['C58','胎盤惡性腫瘤']]
  },
  CIA:{
    rates:CIA_RATES, gender:'男性',
    chip:'CIA 官方費率・男性專屬', label:'男性特定癌症加碼', summary:'攝護腺、大腸等男性9項',
    disease:'嚴重頭部創傷／嚴重第三度燒燙傷，保額 10%，限一次', surgery:'攝護腺等男性 8 項手術，保額 2%，限一次',
    kicker:'CIA｜男性專屬',
    cancers:[['C18','結腸惡性腫瘤'],['C19','直腸乙狀結腸連接處惡性腫瘤'],['C20','直腸惡性腫瘤'],['C21','肛門及肛門管惡性腫瘤'],['C60','陰莖惡性腫瘤'],['C61','攝護腺惡性腫瘤'],['C62','睪丸惡性腫瘤'],['C63','其他及未明示男性生殖器官惡性腫瘤'],['C67','膀胱惡性腫瘤']]
  }
};

const PERIOD_MAX_AGE = {10:65, 20:55, 30:45};
// 繳別係數 × 1000，用整數算避免小數誤差
const FREQ_PERMILLE = {annual:1000, semi:520, quarter:262, month:88};
const FREQ_LABEL = {annual:'年繳', semi:'半年繳', quarter:'季繳', month:'月繳'};
const _cc = {product:document.querySelector('.cc-product-btn.on')?.dataset.product||'CIB', per:10, freq:'annual'};

const ccEl = id => document.getElementById(id);
const ccText = (id,value) => { const el=ccEl(id); if(el) el.textContent=value; };
const ccMoney = v => Math.round(v).toLocaleString();
const ccWan = v => String(Math.round(v*10)/10);

// 健康管理折扣自保險年齡 18 歲（含）後適用；未滿 18 歲投保，最早從 19 歲那個保單年度起
function healthStartYear(age,per){
  const year=age>=18?2:20-age;
  return year<=per?year:null;
}
// 重度癌症＝保額與「年繳保險費總和 × 1.06」取大；回傳從第幾年起高於保額
function heavyExceedYear(rate,per){
  for(let year=2;year<=per;year++) if(rate*year*106>1000000) return year;
  return null;
}

// 回傳保險年齡；未填完或日期不存在時回傳 null
function ccAge(){
  const y=parseInt(ccEl('cc-roc-y').value), m=parseInt(ccEl('cc-roc-m').value), d=parseInt(ccEl('cc-roc-d').value);
  const now=new Date();
  if(!y||!m||!d||y<40) return null;
  const dob=new Date(y+1911,m-1,d);
  if(dob.getMonth()!==m-1||dob.getDate()!==d||dob>now) return null;
  let months=(now.getFullYear()-dob.getFullYear())*12+now.getMonth()-dob.getMonth();
  const dayDiff=now.getDate()-dob.getDate();
  if(dayDiff<0) months--;
  const rest=months%12;
  return Math.floor(months/12)+((rest>6||(rest===6&&dayDiff!==0))?1:0);
}

function setCalcProduct(product){
  if(!CALC_PRODUCTS[product]) return;
  _cc.product=product;
  const data=CALC_PRODUCTS[product];
  document.querySelectorAll('.cc-product-btn').forEach(btn=>{
    const active=btn.dataset.product===product;
    btn.classList.toggle('on',active);
    btn.setAttribute('aria-pressed',String(active));
  });
  ccText('cc-product-chip',data.chip);
  ccText('cc-specific-prefix',`${data.gender}特定癌症最高：`);
  ccText('cc-specific-label',data.label);
  ccText('cc-disease-note',data.disease);
  ccText('cc-surgery-note',data.surgery);
  ccText('cc-source-note',CALC_SOURCE(product));
  setSpecificNote('—');
  const listBtn=document.querySelector('.cc-cancer-list-btn');
  if(listBtn) listBtn.textContent=`哪些癌症多 50%｜完整 ${data.cancers.length} 項`;
  closeCancerList();
  clzCalc();
}

function setSpecificNote(total){
  const note=ccEl('cc-specific-note');
  if(note) note.innerHTML=`${CALC_PRODUCTS[_cc.product].summary}，第2年起逐年加碼，第6年起最高 <span id="b-specific-total" style="color:#d43050;font-weight:900;">${total}</span> 萬`;
}

function openCancerList(){
  const data=CALC_PRODUCTS[_cc.product];
  const modal=ccEl('cc-cancer-modal'), grid=ccEl('cc-cancer-grid');
  if(!modal||!grid) return;
  ccText('cc-cancer-kicker',data.kicker);
  ccText('cc-cancer-title',`多 50% 的 ${data.cancers.length} 項特定癌症`);
  grid.replaceChildren(...data.cancers.map(([code,name])=>{
    const item=document.createElement('div'); item.className='cc-cancer-item';
    const badge=document.createElement('b'); badge.textContent=code;
    const label=document.createElement('span'); label.textContent=name;
    item.append(badge,label);
    return item;
  }));
  modal.hidden=false;
  modal.querySelector('.cc-cancer-close')?.focus();
}
function closeCancerList(){ const modal=ccEl('cc-cancer-modal'); if(modal) modal.hidden=true; }

function clzSet(key,val,btn){
  _cc[key]=val;
  btn.closest('.cc-btn-row').querySelectorAll('.cc-btn').forEach(b=>b.classList.toggle('on',b===btn));
  clzCalc();
}
function syncCov(v){ ccEl('cc-cov-num').value=v; clzCalc(); }
function syncCovNum(v){
  const cov=Math.min(500,Math.max(50,Math.round(parseFloat(v)/10)*10||120));
  ccEl('cc-cov-num').value=cov;
  ccEl('cc-cov-range').value=cov;
  clzCalc();
}
function clzROC(){ clzCalc(); }

// 超齡的年期停用；目前選的年期不能投保時，改成可投保的最長年期
function syncPeriods(age){
  const allowed=per=>age===null||age<=PERIOD_MAX_AGE[per];
  if(!allowed(_cc.per)) _cc.per=[30,20,10].find(allowed)||10;
  document.querySelectorAll('#grp-per .cc-btn').forEach(btn=>{
    const per=Number(btn.dataset.per);
    btn.disabled=!allowed(per);
    btn.classList.toggle('on',per===_cc.per);
  });
}

function clzCalc(){
  const age=ccAge(), tag=ccEl('cc-age-tag');
  const resultBox=ccEl('cc-prem-box')||ccEl('cc-prem-hero');
  syncPeriods(age);
  const data=CALC_PRODUCTS[_cc.product], per=_cc.per, freq=_cc.freq;
  const rate=age===null?undefined:data.rates[per][age];
  tag.classList.toggle('vis',age!==null);
  tag.classList.toggle('cc-age-err',age!==null&&!rate);
  ccText('cc-age-num',age===null?'—':age);
  ccText('cc-age-warn',rate?'':'（超出投保範圍）');
  const cov=parseInt(ccEl('cc-cov-num').value)||120;
  ccText('cc-specific-display',ccWan(cov*1.5));
  if(!rate){ resultBox.classList.remove('vis'); return; }

  const annual=rate*cov, total=annual*per, maturity=Math.round(total*106/100);
  const freqPrem=Math.round(annual*FREQ_PERMILLE[freq]/1000);
  const health=ccEl('cc-discount').checked, pay=ccEl('cc-pay-discount').checked;
  const healthYear=health?healthStartYear(age,per):null;
  // 兩項折扣相加（1%＋1%＝2%），與建議書相同
  const discounted=pct=>ccMoney(freqPrem*(100-pct)/100);
  const first=discounted(pay?1:0), renewal=discounted((pay?1:0)+1);
  let discText='';
  if(health&&healthYear) discText=`首期${FREQ_LABEL[freq]} ${first} 元；每年完成健康檢查，第 ${healthYear} 保單年度起 ${renewal} 元`;
  else if(health) discText=`${FREQ_LABEL[freq]} ${first} 元；健康管理折扣 18 歲起才適用，此方案繳費期內用不到`;
  else if(pay) discText=`繳費方式折扣 1% 後，${FREQ_LABEL[freq]} ${first} 元`;
  const freqText=freq==='annual'?'':`${FREQ_LABEL[freq]}每期 ${ccMoney(freqPrem)} 元`;
  const exceedYear=heavyExceedYear(rate,per);

  resultBox.classList.add('vis');
  ccText('cc-annual',ccMoney(annual));
  ccText('cc-monthly',ccMoney(annual/12));
  ccText('cc-daily',`約 ${ccMoney(Math.ceil(annual/365))} 元 ／ 天`);
  ccText('cc-total',ccMoney(total));
  ccText('cc-maturity',ccMoney(maturity));
  for(const [id,text] of [['cc-freq-note',freqText],['cc-disc-note',discText]]){
    const el=ccEl(id); el.textContent=text; el.style.display=text?'block':'none';
  }
  ccText('bene-cov',ccWan(cov));
  ccText('b-heavy',ccWan(cov));
  ccText('cc-heavy-note',exceedYear
    ?`第 2 年起給付保額；第 ${exceedYear} 年起保費總和×1.06 較高，改給較高者，繳滿後 ${ccMoney(maturity)} 元`
    :'第 2 年起確診，一次給付全額保額');
  ccText('b-specific',ccWan(cov*0.5));
  setSpecificNote(ccWan(cov*1.5));
  ccText('b-light',ccWan(cov*0.1));
  ccText('b-disease',ccWan(cov*0.1));
  ccText('b-surgery',ccWan(cov*0.02));
  ccText('cc-sales-line',`以基本保額 ${ccWan(cov)} 萬規劃，首次重度癌症可準備 ${ccWan(cov)} 萬；若屬${data.gender}特定癌症，第 6 年起最高可達 ${ccWan(cov*1.5)} 萬。年繳約 ${ccMoney(annual)} 元，等於每月約 ${ccMoney(annual/12)} 元。`);
}
