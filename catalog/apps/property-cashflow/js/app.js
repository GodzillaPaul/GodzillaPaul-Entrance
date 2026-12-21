(function(){
  var current='home', aMethod='wealth', bMethod='equal', dMethod='equal', cMethod='equal', qMethod='equal', qSelectedPlan='p2', qTool='PFK', dLifeBudgetMode='pct', preparingReport=false;
  var PFK2Y={"1":{"0":[356,11575.68],"1":[370,11573.03],"2":[384,11571.18],"3":[398,11570.15],"4":[413,11570.05],"5":[429,11571.6],"6":[445,11572.38],"7":[461,11573.94],"8":[479,11577.26],"9":[497,11581.24],"10":[515,11585.49],"11":[534,11591.24],"12":[554,11598.12],"13":[574,11603.28],"14":[595,11607.65],"15":[617,11610.42],"16":[640,11613.34],"17":[664,11615.08],"18":[688,11614.92],"19":[714,11616.06],"20":[740,11615.96],"21":[768,11617.28],"22":[796,11616.92],"23":[826,11618.11],"24":[856,11617.88],"25":[888,11619.25],"26":[921,11620.96],"27":[955,11622.7],"28":[990,11624.57],"29":[1027,11626.96],"30":[1064,11627.7],"31":[1103,11628.88],"32":[1142,11629.17],"33":[1183,11630.05],"34":[1226,11631.49],"35":[1270,11632.42],"36":[1316,11634.47],"37":[1363,11635.41],"38":[1412,11636.75],"39":[1463,11638.39],"40":[1516,11641.19],"41":[1573,11646.4],"42":[1632,11651.74],"43":[1693,11657.43],"44":[1757,11663.1],"45":[1823,11669.2],"46":[1891,11674.29],"47":[1962,11680.06],"48":[2035,11684.82],"49":[2111,11690.31],"50":[2190,11697.46],"51":[2269,11701.27],"52":[2352,11705.94],"53":[2437,11710.1],"54":[2526,11715.74],"55":[2617,11719.65],"56":[2712,11725.51],"57":[2811,11731.6],"58":[2913,11736.41],"59":[3018,11741.39],"60":[3128,11748.21],"61":[3254,11764.33],"62":[3386,11780.69],"63":[3523,11796.44],"64":[3665,11811.04],"65":[3814,11825.57],"66":[3968,11832.48],"67":[4129,11836.33],"68":[4296,11831.36],"69":[4470,11819.2],"70":[4650,11793.58],"71":[4764,11746.31],"72":[4881,11692.41],"73":[5000,11629.94],"74":[5000,11433.16],"75":[5000,11367.01],"76":[5000,11300.24],"77":[5000,11258.7],"78":[5000,11261.78]},"2":{"0":[270,11561.79],"1":[280,11558.05],"2":[291,11555.9],"3":[302,11555.19],"4":[313,11552.67],"5":[325,11552.99],"6":[338,11554.09],"7":[350,11553.57],"8":[363,11554.11],"9":[377,11556.36],"10":[391,11558.97],"11":[406,11561.82],"12":[422,11566.55],"13":[438,11570.08],"14":[454,11572.48],"15":[471,11574.3],"16":[489,11576.02],"17":[508,11578.15],"18":[527,11579.65],"19":[547,11580.07],"20":[567,11581.26],"21":[588,11582.19],"22":[610,11583.51],"23":[633,11584.83],"24":[657,11586.96],"25":[682,11588.6],"26":[708,11591.04],"27":[734,11591.37],"28":[762,11592.8],"29":[790,11593.97],"30":[821,11597.11],"31":[852,11598.56],"32":[884,11599.82],"33":[917,11600.96],"34":[951,11601.77],"35":[987,11603.34],"36":[1024,11604.47],"37":[1062,11605.3],"38":[1102,11606.88],"39":[1144,11608.62],"40":[1186,11609.33],"41":[1234,11615.66],"42":[1283,11620.11],"43":[1334,11625.87],"44":[1387,11631.01],"45":[1442,11634.95],"46":[1499,11639.55],"47":[1559,11644.4],"48":[1621,11649.36],"49":[1685,11652.99],"50":[1753,11659.57],"51":[1825,11667.63],"52":[1899,11674.24],"53":[1977,11682.61],"54":[2057,11688.89],"55":[2141,11696.76],"56":[2228,11703.21],"57":[2319,11711.03],"58":[2413,11717.59],"59":[2512,11725.5],"60":[2613,11732.14],"61":[2723,11744.22],"62":[2838,11755.49],"63":[2957,11766.76],"64":[3082,11777.68],"65":[3212,11789.41],"66":[3347,11800.17],"67":[3488,11811.69],"68":[3635,11821.6],"69":[3788,11829.05],"70":[3948,11828.76],"71":[4199,11855.16],"72":[4466,11863.12],"73":[4750,11846.4],"74":[4800,11636.6],"75":[4850,11572.38],"76":[4900,11506.16],"77":[4950,11437.74],"78":[5000,11368.5]}};
  var MONTHLY_FUND_SOURCE=window.GP_MONTHLY_DIVIDEND;
  var MARKET_CSV_URL=MONTHLY_FUND_SOURCE.googleSheetCsvUrl;
  var FUND_MARKET_API=MONTHLY_FUND_SOURCE.fundMarketApi;
  var market={fxRate:MONTHLY_FUND_SOURCE.fxRate,fxDate:MONTHLY_FUND_SOURCE.fxDate,audRate:22.4251,audDate:'2026-05-27',funds:MONTHLY_FUND_SOURCE.cloneFunds()};
  function $(id){return document.getElementById(id)}
  function num(id){var el=$(id); return el? Number(el.value||0):0}
  function setText(id,v){
    var el=$(id); if(!el) return;
    var text=String(v), numeric=text.replace(/[$,月萬%]/g,'');
    var isMoney=/^[+-]?\$[\d,]+$/.test(text), isPct=/^-?\d+%$/.test(text);
    var target=parseFloat(numeric);
    var shouldAnimate=!preparingReport && (isMoney||isPct) && isFinite(target) && (el.tagName==='B'||el.tagName==='STRONG');
    if(!shouldAnimate){el.textContent=text; if((isMoney||isPct)&&isFinite(target))el.dataset.raw=String(target); return;}
    var prev=parseFloat(el.dataset.raw || '0');
    if(Math.abs(prev-target)<1){el.textContent=text; el.dataset.raw=String(target); return;}
    var start=performance.now(), dur=400;
    var from=prev, to=target;
    el.dataset.raw=String(target);
    function step(t){
      var p=Math.min((t-start)/dur,1); p=1-Math.pow(1-p,3);
      var val=from+(to-from)*p;
      var out=Math.round(Math.abs(val)).toLocaleString('en-US');
      el.textContent=(isMoney?(val<0?'-$':'$'):'')+out+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent=text;
    }
    var suffix=isPct?'%':'';
    requestAnimationFrame(step);
  }
  function money(n){var s=n<0?'-':''; n=Math.abs(Math.round(n)); return s+'$'+n.toLocaleString('en-US')}
  function signedMoney(n){var v=Math.round(n); return (v>=0?'+$':'-$')+Math.abs(v).toLocaleString('en-US')}
  function setFlow(id,n){
    var el=$(id); if(!el) return;
    setText(id,signedMoney(n));
    var ok=n>=0;
    el.classList.toggle('flow-pos',ok); el.classList.toggle('flow-neg',!ok);
    el.classList.toggle('green',ok); el.classList.toggle('red',!ok);
    el.classList.toggle('is-positive',ok); el.classList.toggle('is-negative',!ok);
  }
  function wan(n){return Math.round(n).toLocaleString('en-US')+'萬'}
  function wan1(n){return (Math.round(n*10)/10).toLocaleString('en-US')+'萬'}
  function usdWan(n){return Number(n||0).toLocaleString('en-US',{maximumFractionDigits:1})+'萬美元'}
  function pct(n){if(!isFinite(n)) return '—'; return Math.round(n)+'%'}
  function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
  function pay(amtWan,ratePct,years){var P=amtWan*10000,r=ratePct/100/12,m=years*12;if(P<=0||m<=0)return 0;if(r===0)return P/m;return P*r*Math.pow(1+r,m)/(Math.pow(1+r,m)-1)}
  function interestOnly(amtWan,ratePct){return amtWan*10000*(ratePct/100)/12}
  function parseLoose(s){var n=parseFloat(String(s==null?'':s).replace(/,/g,'').replace(/[^0-9.\-]/g,''));return isFinite(n)?n:NaN}
  function fundCode(name){var m=String(name||'').match(/^([^（\s]+)/);return m?m[1]:String(name||'')}
  function getFund(id){var sel=$(id), name=sel&&sel.value;return market.funds.find(function(f){return f.name===name})||market.funds[0]}
  function investFeeRate(twd){if(twd<2000000)return .05;if(twd<5000000)return .04;if(twd<10000000)return .03;return .02}
  function fundFx(fund,fxId){if(!fund||fund.currency==='TWD')return 1;if(fund.currency==='AUD')return market.audRate;return Math.max(num(fxId)||market.fxRate,1)}
  function estimateDividend(amountWan,fundId,fxId){
    var amount=amountWan*10000, fund=getFund(fundId), fx=fundFx(fund,fxId), fee=amount*investFeeRate(amount), net=amount-fee;
    // V系列／UOS：UOS 扣費後 5% 放新臺幣貨幣帳戶扣保險成本，只有 95% 買配息標的
    var product=MONTHLY_FUND_SOURCE.productInfo(), fundNet=net*product.fundRatio;
    if(!fund||amount<=0||!isFinite(fund.nav)||fund.nav<=0)return {monthly:0,annualYield:0,fund:null,fee:fee,net:net,product:product.key};
    var monthly=fund.currency==='TWD'?(fundNet/fund.nav)*fund.rate:((fundNet/fx)/fund.nav)*fund.rate*fx;
    return {monthly:monthly,monthlyV:monthly/product.fundRatio,annualYield:amount>0?monthly*12/amount*100:0,fund:fund,fee:fee,net:net,product:product.key};
  }
  // 每個月配息標的欄位下方放「V系列／UOS」切換；四個工具共用同一個選擇
  function mountProductSlots(){
    var slots=document.querySelectorAll('[data-product-slot]');
    Array.prototype.forEach.call(slots,function(el){
      el.innerHTML='<div class="product-toggle"></div><div class="gp-product-note"></div>';
      MONTHLY_FUND_SOURCE.mountProductToggle(el.querySelector('.product-toggle'),function(){refreshProductNotes();calcAll();});
    });
    refreshProductNotes();
  }
  function refreshProductNotes(){
    var info=MONTHLY_FUND_SOURCE.productInfo();
    Array.prototype.forEach.call(document.querySelectorAll('[data-product-slot] .gp-product-note'),function(n){
      n.innerHTML=info.key==='UOS'?'UOS：扣費後 <b>'+Math.round(info.cashRatio*100)+'%</b> 放新臺幣貨幣帳戶扣保險成本，月配息為 V系列 的 <b>'+Math.round(info.fundRatio*100)+'%</b>。':'';
    });
  }
  function fundGrossYield(fund){
    if(!fund||!isFinite(fund.nav)||fund.nav<=0||!isFinite(fund.rate))return NaN;
    return fund.rate*12/fund.nav*100;
  }
  function populateFundSelects(){
    ['a-fund','b-fund','d-fund','q-fund'].forEach(function(id){
      var sel=$(id); if(!sel) return;
      var old=sel.value; sel.innerHTML='';
      market.funds.forEach(function(f){var o=document.createElement('option');o.value=f.name;o.textContent=fundCode(f.name)+'｜'+f.currency+'｜淨值 '+Number(f.nav).toFixed(4).replace(/\.?0+$/,'');sel.appendChild(o)});
      sel.value=old&&market.funds.some(function(f){return f.name===old})?old:market.funds[0].name;
    });
  }
  function setMarketStatus(text){['a-market-status','b-market-status','d-market-status','q-market-status'].forEach(function(id){var el=$(id); if(el) el.textContent=text});}
  function syncFxFields(){
    ['a-fx','b-fx','d-fx','q-fx'].forEach(function(id){var el=$(id); if(el&&!el.dataset.touched) el.value=Number(market.fxRate).toFixed(3)});
    // 目前沒有澳幣標的，只顯示美元匯率，避免露出長期未更新的澳幣預設值
    ['a-fx-date','b-fx-date','d-fx-date','q-fx-date'].forEach(function(id){var el=$(id); if(el) el.textContent='USD/TWD '+Number(market.fxRate).toFixed(3)+(market.fxDate?'｜'+market.fxDate:'')});
  }
  function updateDividendNotes(){
    [['a','a-fund','a-fx'],['b','b-fund','b-fx'],['d','d-fund','d-fx'],['q','q-fund','q-fx']].forEach(function(x){
      var div=estimateDividend(100,x[1],x[2]), f=div.fund, el=$(x[0]+'-market-status');
      if(el&&f){var gy=fundGrossYield(f); el.textContent=fundCode(f.name)+' 淨值 '+Number(f.nav).toFixed(4).replace(/\.?0+$/,'')+'｜配息率 '+(isFinite(gy)?gy.toFixed(2)+'%':'—');}
    });
  }
  function parseCsvLine(line){var out=[],cur='',q=false;for(var i=0;i<String(line).length;i++){var c=line[i],n=line[i+1];if(c==='"'&&q&&n==='"'){cur+='"';i++;continue}if(c==='"'){q=!q;continue}if(c===','&&!q){out.push(cur);cur='';continue}cur+=c}out.push(cur);return out}
  function parseCsv(text){var lines=String(text||'').split(/\r?\n/).filter(function(l){return l.trim()});if(!lines.length)return[];var hi=0,score=-1,keys=['code','nav','rate','dividend','基金','代碼','淨值','配息','日期','幣別','保單','宣告','更新','標的','name'];lines.slice(0,8).forEach(function(l,i){var s=parseCsvLine(l).length;keys.forEach(function(k){if(l.toLowerCase().indexOf(k.toLowerCase())>=0)s+=2});if(s>score){score=s;hi=i}});var h=parseCsvLine(lines[hi]).map(function(x){return x.trim()});return lines.slice(hi+1).map(function(l){var c=parseCsvLine(l),r={};h.forEach(function(k,i){r[k]=c[i]||''});return r})}
  function readField(row,keys){for(var i=0;i<keys.length;i++){if(row[keys[i]]!=null&&String(row[keys[i]]).trim()!=='')return row[keys[i]]}return''}
  function normalizeDate(s){var m=String(s||'').match(/(\d{4})[\/\-年\.](\d{1,2})[\/\-月\.](\d{1,2})/);return m?m[1]+'-'+String(parseInt(m[2],10)).padStart(2,'0')+'-'+String(parseInt(m[3],10)).padStart(2,'0'):''}
  function findMarketRow(rows,fund){
    var code=fundCode(fund.name).toUpperCase(), codeFields=['code','基金','基金代碼','基金/保單代碼','保單代碼','代碼'], nameFields=['name','基金名稱','標的名稱'];
    var exact=rows.find(function(r){
      return codeFields.some(function(k){return String(r[k]||'').trim().toUpperCase()===code})||nameFields.some(function(k){return String(r[k]||'').trim()===fund.name});
    });
    if(exact)return exact;
    return rows.find(function(r){
      return codeFields.some(function(k){var v=String(r[k]||'').trim().toUpperCase();return v&&v.indexOf(code)>=0})||nameFields.some(function(k){var v=String(r[k]||'').trim().toUpperCase();return v&&v.indexOf(code)>=0});
    });
  }
  function applyFundMarketPayload(payload){
    var rows=payload&&Array.isArray(payload.funds)?payload.funds:[], updated=0;
    rows.forEach(function(item){
      var code=String(item.code||'').trim().toUpperCase(); if(!code)return;
      var fund=market.funds.find(function(f){return fundCode(f.name).toUpperCase()===code});
      if(!fund)return;
      if(isFinite(Number(item.nav))&&Number(item.nav)>0){fund.nav=Number(item.nav);fund.navDate=normalizeDate(item.navDate)||fund.navDate;updated++}
      var liveRateDate=normalizeDate(item.rateDate); if(fund.dynamicRate&&isFinite(Number(item.rate))&&Number(item.rate)>0&&liveRateDate&&(!fund.rateDate||liveRateDate>=fund.rateDate)){fund.rate=Number(item.rate);fund.rateDate=liveRateDate}
      fund._officialUpdated=true;
      if(item.currency)fund.currency=item.currency;
    });
    return updated;
  }
  function refreshOfficialFundMarket(){
    market.funds.forEach(function(f){delete f._officialUpdated;});
    if(location.protocol==='file:')return Promise.resolve(0);
    var codes=MONTHLY_FUND_SOURCE.officialCodes.join(',');
    return fetch(FUND_MARKET_API+'?codes='+encodeURIComponent(codes)+'&cacheBust='+Date.now(),{cache:'no-store'}).then(function(res){if(!res.ok)throw new Error('HTTP '+res.status);return res.json()}).then(applyFundMarketPayload);
  }
  function refreshMarket(){
    setMarketStatus('更新中...');
    return refreshOfficialFundMarket().catch(function(){return 0}).then(function(officialUpdated){
    return fetch(MARKET_CSV_URL+'&cacheBust='+Date.now(),{cache:'no-store'}).then(function(res){if(!res.ok)throw new Error('HTTP '+res.status);return res.text()}).then(function(csv){
      var rows=parseCsv(csv), updated=0, fxUpdated=false;
      market.funds.forEach(function(f){var r=findMarketRow(rows,f); if(!r||f._officialUpdated)return; var nav=parseLoose(readField(r,['nav','淨值','最新淨值','即時淨值'])); if(!isFinite(nav)){['即時淨值/宣告利率','淨值/利率','淨值/宣告利率'].some(function(k){var raw=String(r[k]||''); if(raw.indexOf('%')>=0||raw.indexOf('％')>=0||raw.indexOf('利率')>=0)return false; nav=parseLoose(raw); return isFinite(nav)})} var navDate=normalizeDate(readField(r,['date','日期','navDate','更新日期'])); if(isFinite(nav)&&nav>0&&navDate&&(!f.navDate||navDate>=f.navDate)){f.nav=nav;f.navDate=normalizeDate(readField(r,['date','日期','navDate','更新日期']))||new Date().toISOString().slice(0,10);updated++} if(f.dynamicRate){var dist=parseLoose(readField(r,['rate','dividend','配息','每單位配息','每單位配息金額','宣告利率','提解率','每單位提解'])); var rateDate=normalizeDate(readField(r,['rateDate','配息日','提解日','日期','更新日期'])); if(isFinite(dist)&&dist>0&&dist<100&&rateDate&&(!f.rateDate||rateDate>=f.rateDate)){f.rate=dist;f.rateDate=normalizeDate(readField(r,['rateDate','配息日','提解日','日期','更新日期']))||f.rateDate;}} var cur=readField(r,['currency','幣別']); if(cur)f.currency=cur;});
      var fxRow=rows.find(function(r){return ['code','基金','基金代碼','基金/保單代碼','保單代碼','代碼'].some(function(k){var v=String(r[k]||'').trim().toUpperCase();return v==='FX'||v==='USD/TWD'||v==='USDTWD'})});
      if(fxRow){var fx=parseLoose(readField(fxRow,['nav','rate','匯率','fxRate','即時淨值','即時淨值/宣告利率']));if(isFinite(fx)&&fx>0&&fx<100){market.fxRate=fx;market.fxDate=normalizeDate(readField(fxRow,['date','日期','更新日期']))||new Date().toISOString().slice(0,10);fxUpdated=true}}
      var audRow=rows.find(function(r){return ['code','基金','基金代碼','基金/保單代碼','保單代碼','代碼'].some(function(k){var v=String(r[k]||'').trim().toUpperCase();return v==='AUD/TWD'||v==='AUDTWD'})});
      if(audRow){var aud=parseLoose(readField(audRow,['nav','rate','匯率','fxRate','即時淨值','即時淨值/宣告利率']));if(isFinite(aud)&&aud>0&&aud<100){market.audRate=aud;market.audDate=normalizeDate(readField(audRow,['date','日期','更新日期']))||new Date().toISOString().slice(0,10);fxUpdated=true}}
      populateFundSelects(); syncFxFields(); updateDividendNotes(); calcAll(); setMarketStatus((updated||fxUpdated||officialUpdated)?'已更新 '+(officialUpdated?'官方基金'+officialUpdated+'檔 ':'')+(updated?'淨值'+updated+'檔 ':'')+(fxUpdated?'匯率 ':'')+'｜'+(market.fxDate||new Date().toISOString().slice(0,10)):'已讀取但未對應');
    });
    }).catch(function(){setMarketStatus('更新失敗，使用內建資料'); updateDividendNotes();});
  }
  function estimateInsurance(coverWan,ageId,sexId,fxId){
    var age=clamp(Math.round(num(ageId)),0,78), sex=($(sexId)&&$(sexId).value)||'1', fx=Math.max(num(fxId)||32,1);
    var row=PFK2Y[sex]&&PFK2Y[sex][String(age)];
    if(!row||coverWan<=0)return {premiumWan:0,matchedDeathWan:0,sumW:0,totalUsd:0,annualUsd:0,age:age,sex:sex,fx:fx,limited:false};
    var gp=row[0], deathPerWan=row[1], targetUsd=coverWan*10000/fx;
    var maxSum=age<=15?30:200, minSum=2;
    var sumW=clamp(Math.round(targetUsd/deathPerWan*10)/10,minSum,maxSum);
    var candidates=[sumW-0.1,sumW,sumW+0.1].map(function(v){return clamp(Math.round(v*10)/10,minSum,maxSum)});
    sumW=candidates.reduce(function(best,v){return Math.abs(v*deathPerWan-targetUsd)<Math.abs(best*deathPerWan-targetUsd)?v:best},sumW);
    var rawAnnual=Math.round(gp*sumW), annualUsd=Math.round(rawAnnual*0.98), totalUsd=annualUsd*2;
    return {premiumWan:totalUsd*fx/10000,matchedDeathWan:sumW*deathPerWan*fx/10000,sumW:sumW,totalUsd:totalUsd,annualUsd:annualUsd,age:age,sex:sex,fx:fx,limited:targetUsd>maxSum*deathPerWan};
  }

  function estimateInsuranceByAnnualBudget(annualBudgetWan,ageId,sexId,fxId){
    var age=clamp(Math.round(num(ageId)),0,78), sex=($(sexId)&&$(sexId).value)||'1', fx=Math.max(num(fxId)||32,1);
    var row=PFK2Y[sex]&&PFK2Y[sex][String(age)];
    if(!row||annualBudgetWan<=0)return {annualBudgetWan:0,totalBudgetWan:0,matchedDeathWan:0,sumW:0,totalUsd:0,annualUsd:0,age:age,sex:sex,fx:fx,limited:false};
    var gp=row[0], deathPerWan=row[1], maxSum=age<=15?30:200, minSum=2;
    var targetAnnualUsd=annualBudgetWan*10000/fx;
    var sumW=clamp(Math.round((targetAnnualUsd/(gp*0.98))*10)/10,minSum,maxSum);
    var candidates=[sumW-0.1,sumW,sumW+0.1].map(function(v){return clamp(Math.round(v*10)/10,minSum,maxSum)});
    sumW=candidates.reduce(function(best,v){return Math.abs(gp*v*0.98-targetAnnualUsd)<Math.abs(gp*best*0.98-targetAnnualUsd)?v:best},sumW);
    var annualUsd=Math.round(gp*sumW*0.98), totalUsd=annualUsd*6;
    var actualAnnualWan=annualUsd*fx/10000;
    return {annualBudgetWan:actualAnnualWan,totalBudgetWan:actualAnnualWan*6,matchedDeathWan:sumW*deathPerWan*fx/10000,sumW:sumW,totalUsd:totalUsd,annualUsd:annualUsd,age:age,sex:sex,fx:fx,limited:sumW>=maxSum&&targetAnnualUsd>gp*maxSum*0.98};
  }

  function pfjPad2(n){return String(parseInt(n,10)).padStart(2,'0')}
  function pfjKey(period,sex,age){return 'PFJ'+pfjPad2(period)+pfjPad2(sex)+pfjPad2(age)}
  function pfjLookup(T,name,k,idx){var arr=T&&T[name]&&T[name][k]; if(!arr||idx<0||idx>=arr.length)return 0; var v=arr[idx]; return v==null?0:Number(v)||0}
  function pfjCeil(x){return Math.ceil(x-1e-12)}
  function pfjRound(x){return Math.floor(x+0.5)}
  function pfjCalcDiscount(sumW){var pct=1; if(sumW>=15)pct+=1; return Math.min(pct,2)}
  function pfjMaxSum(age){return age<=15?30:300}
  function pfjClampSum(sumW,age){return clamp(sumW,2,pfjMaxSum(age))}
  function pfjAnnualDiscUsd(sex,age,sumW){
    var T=window.PFJ_TABLES, k=pfjKey(6,sex,age), rate=T&&T.GP&&T.GP[k];
    if(!rate)return 0;
    var annualOrig=pfjRound(sumW*rate), pct=pfjCalcDiscount(sumW);
    return pfjCeil(annualOrig*(100-pct)/100);
  }
  function pfjCompute(sex,age,sumW){
    var T=window.PFJ_TABLES, period=6, base=pfjKey(period,sex,age), rate=T&&T.GP&&T.GP[base];
    if(!rate)return null;
    sumW=pfjClampSum(sumW,age);
    var annualOrig=pfjRound(sumW*rate), discountPct=pfjCalcDiscount(sumW), annualDisc=pfjCeil(annualOrig*(100-discountPct)/100), maxY=110-age+1;
    var bonusKind=2, bonuKey=base+String(bonusKind), Ks=[], Ms=[], Zs=[], z=0;
    for(var yr=1;yr<=maxY;yr++){
      var idx=yr-1, bonu=pfjLookup(T,'BONU',bonuKey,idx), K=0, M=0;
      if(yr!==1){
        var t1=pfjCeil(sumW*bonu), t2=pfjCeil(z*bonu/10000); K=t1+t2;
        if(yr<maxY){var pvfbNext=pfjLookup(T,'PVFB',base,yr); M=pvfbNext?pfjRound(K*10000/pvfbNext):0;}
      }
      z+=M; Ks.push(K); Ms.push(M); Zs.push(z);
    }
    var rows=[], Kmax=Ks[maxY-1]||0;
    for(var y=1;y<=maxY;y++){
      var i=y-1;
      var A=pfjRound(sumW*pfjLookup(T,'DIE',base,i));
      var B=pfjRound(sumW*pfjLookup(T,'CV',base,i));
      var D=pfjCeil(sumW*pfjLookup(T,'BONUDIE',bonuKey,i));
      var E=pfjCeil(sumW*pfjLookup(T,'BONUCV',bonuKey,i));
      var die2=pfjLookup(T,'_DIE2',base,i), pvfb0=pfjLookup(T,'PVFB0',base,y), Zi=Zs[i];
      var X=pfjCeil(Zi*die2/10000), Y=pfjCeil(Zi*pvfb0/10000);
      if(y>=maxY){X+=Kmax;Y+=Kmax;}
      rows.push({year:y,age:age+y-1,paid_yr:y<=period?annualDisc:0,paid_cum:annualDisc*Math.min(y,period),death:A+D+X,surr:B+E+Y});
    }
    return {sumW:Math.round(sumW*10)/10,annualDiscUsd:annualDisc,totalDiscUsd:annualDisc*6,discountPct:discountPct,rows:rows};
  }
  function pfjFromAnnualBudget(annualBudgetWan,ageId,sexId,fxId){
    var age=clamp(Math.round(num(ageId)),0,76), sex=($(sexId)&&$(sexId).value)||'1', fx=Math.max(num(fxId)||32,1), targetUsd=annualBudgetWan*10000/fx;
    if(!window.PFJ_TABLES||targetUsd<=0)return {sumW:0,annualBudgetWan:0,totalBudgetWan:0,death6Wan:0,surr6Wan:0,annualUsd:0,totalUsd:0,age:age,sex:sex,fx:fx,discountPct:0};
    var rate=window.PFJ_TABLES.GP&&window.PFJ_TABLES.GP[pfjKey(6,sex,age)];
    if(!rate)return {sumW:0,annualBudgetWan:0,totalBudgetWan:0,death6Wan:0,surr6Wan:0,annualUsd:0,totalUsd:0,age:age,sex:sex,fx:fx,discountPct:0};
    var approx=pfjClampSum(targetUsd/(rate*0.98),age), best=approx, bestDiff=Math.abs(pfjAnnualDiscUsd(sex,age,approx)-targetUsd);
    var candidates=[];
    for(var d=-20;d<=20;d++){candidates.push(pfjClampSum(Math.round((approx+d*0.1)*10)/10,age));}
    candidates.forEach(function(c){var diff=Math.abs(pfjAnnualDiscUsd(sex,age,c)-targetUsd); if(diff<bestDiff){best=c;bestDiff=diff;}});
    var r=pfjCompute(sex,age,best), row6=r&&r.rows[5]||{death:0,surr:0};
    return {sumW:r?r.sumW:0,annualBudgetWan:r?r.annualDiscUsd*fx/10000:0,totalBudgetWan:r?r.totalDiscUsd*fx/10000:0,death6Wan:row6.death*fx/10000,surr6Wan:row6.surr*fx/10000,annualUsd:r?r.annualDiscUsd:0,totalUsd:r?r.totalDiscUsd:0,age:age,sex:sex,fx:fx,discountPct:r?r.discountPct:0};
  }

  function pfkPad2(n){return String(parseInt(n,10)).padStart(2,'0')}
  function pfkKey(period,sex,age){return 'PFK'+pfkPad2(period)+pfkPad2(sex)+pfkPad2(age)}
  function pfkLookup(T,name,k,idx){var arr=T&&T[name]&&T[name][k]; if(!arr||idx<0||idx>=arr.length)return 0; var v=arr[idx]; return v==null?0:Number(v)||0}
  function pfkRound(x){return Math.floor(x+0.5)}
  function pfkCeil(x){return Math.ceil(x-1e-12)}
  function pfkMaxSum(age){return age<=15?30:200}
  function pfkClampSum(sumW,age){return clamp(sumW,2,pfkMaxSum(age))}
  function pfkCalcDiscount(sumW){var pct=2; if(sumW>=20)pct+=1; return Math.min(pct,2)}
  function pfkAnnualDiscUsd(sex,age,sumW){
    var T=window.PFK_TABLES, k=pfkKey(2,sex,age), rate=T&&T.GP&&T.GP[k];
    if(!rate)return 0;
    var annualOrig=pfkRound(sumW*rate), pct=pfkCalcDiscount(sumW);
    return pfkRound(annualOrig*(100-pct)/100);
  }
  function pfkCompute(sex,age,sumW){
    var T=window.PFK_TABLES, period=2, base=pfkKey(period,sex,age), rate=T&&T.GP&&T.GP[base];
    if(!rate)return null;
    sumW=pfkClampSum(sumW,age);
    var annualOrig=pfkRound(sumW*rate), discountPct=pfkCalcDiscount(sumW), annualDisc=pfkRound(annualOrig*(100-discountPct)/100), maxY=110-age+1;
    var bonusKind=2, bonuKey=base+String(bonusKind), Ks=[], Ms=[], Zs=[], z=0;
    for(var yr=1;yr<=maxY;yr++){
      var idx=yr-1, bonu=pfkLookup(T,'BONU',bonuKey,idx), K=0, M=0;
      if(yr!==1){
        var t1=pfkCeil(sumW*bonu), t2=pfkCeil(z*bonu/10000); K=t1+t2;
        if(yr<maxY){var pvfbNext=pfkLookup(T,'PVFB',base,yr); M=pvfbNext?pfkRound(K*10000/pvfbNext):0;}
      }
      z+=M; Ks.push(K); Ms.push(M); Zs.push(z);
    }
    var rows=[], Kmax=Ks[maxY-1]||0;
    for(var y=1;y<=maxY;y++){
      var i=y-1;
      var A=pfkRound(sumW*pfkLookup(T,'DIE',base,i));
      var B=pfkRound(sumW*pfkLookup(T,'CV',base,i));
      var D=pfkCeil(sumW*pfkLookup(T,'BONUDIE',bonuKey,i));
      var E=pfkCeil(sumW*pfkLookup(T,'BONUCV',bonuKey,i));
      var die2=pfkLookup(T,'_DIE2',base,i), pvfb0=pfkLookup(T,'PVFB0',base,y), Zi=Zs[i];
      var X=pfkCeil(Zi*die2/10000), Y=pfkCeil(Zi*pvfb0/10000);
      if(y>=maxY){X+=Kmax;Y+=Kmax;}
      rows.push({year:y,age:age+y-1,paid_yr:y<=period?annualDisc:0,paid_cum:annualDisc*Math.min(y,period),death:A+D+X,surr:B+E+Y});
    }
    return {sumW:Math.round(sumW*10)/10,annualDiscUsd:annualDisc,totalDiscUsd:annualDisc*2,discountPct:discountPct,rows:rows};
  }
  function pfkFromAnnualBudget(annualBudgetWan,ageId,sexId,fxId){
    var age=clamp(Math.round(num(ageId)),0,78), sex=($(sexId)&&$(sexId).value)||'1', fx=Math.max(num(fxId)||32,1), targetUsd=annualBudgetWan*10000/fx;
    if(!window.PFK_TABLES||targetUsd<=0)return {sumW:0,annualBudgetWan:0,totalBudgetWan:0,death6Wan:0,surr6Wan:0,annualUsd:0,totalUsd:0,age:age,sex:sex,fx:fx,rows:[]};
    var rate=window.PFK_TABLES.GP&&window.PFK_TABLES.GP[pfkKey(2,sex,age)];
    if(!rate)return {sumW:0,annualBudgetWan:0,totalBudgetWan:0,death6Wan:0,surr6Wan:0,annualUsd:0,totalUsd:0,age:age,sex:sex,fx:fx,rows:[]};
    var approx=pfkClampSum(targetUsd/(rate*0.98),age), best=approx, bestDiff=Math.abs(pfkAnnualDiscUsd(sex,age,approx)-targetUsd), candidates=[];
    for(var d=-30;d<=30;d++){candidates.push(pfkClampSum(Math.round((approx+d*0.1)*10)/10,age));}
    candidates.forEach(function(c){var diff=Math.abs(pfkAnnualDiscUsd(sex,age,c)-targetUsd); if(diff<bestDiff){best=c;bestDiff=diff;}});
    var r=pfkCompute(sex,age,best), row6=r&&r.rows[5]||{death:0,surr:0};
    return {sumW:r?r.sumW:0,annualBudgetWan:r?r.annualDiscUsd*fx/10000:0,totalBudgetWan:r?r.totalDiscUsd*fx/10000:0,death6Wan:row6.death*fx/10000,surr6Wan:row6.surr*fx/10000,annualUsd:r?r.annualDiscUsd:0,totalUsd:r?r.totalDiscUsd:0,age:age,sex:sex,fx:fx,rows:r?r.rows:[]};
  }
  
  function quickToolLabel(){return qTool==='PF65'?'PF65':'PFK'}
  function syncQuickTool(){
    var isPF65=qTool==='PF65', ageInput=$('q-ins-age');
    if(ageInput){ageInput.min='0';ageInput.max=isPF65?'59':'78';ageInput.value=String(clamp(Math.round(num('q-ins-age')),0,isPF65?59:78));}
    ['pfk','pf65'].forEach(function(key){var button=$('q-tool-'+key);if(button){var selected=isPF65?key==='pf65':key==='pfk';button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));}});
    document.querySelectorAll('#quickCalc [data-q-tool-name]').forEach(function(el){el.textContent=quickToolLabel();});
    setText('q-tool-hint',isPF65?'PF65：65 歲退休、六年期，繳費兩年後減額繳清；後續數值沿用現有最可能紅利情境。第 3～5 年未列示完整解約金，不作結清判斷。':'PFK 沿用原本兩年期保費與年度解約金資料。');
  }
  function pf65FromAnnualBudget(annualBudgetWan,ageId,sexId,fxId){
    var age=clamp(Math.round(num(ageId)),0,59),sex=($(sexId)&&$(sexId).value)||'1',gender=Number(sex),fx=Math.max(num(fxId)||32,1);
    var engine=window.RetirementIncomeEngine,config=window.PF566_CONFIG,target=annualBudgetWan*10000/fx;
    var empty={sumW:0,annualBudgetWan:0,totalBudgetWan:0,annualUsd:0,totalUsd:0,age:age,sex:sex,fx:fx,rows:[]};
    if(!engine||!config||target<=0)return empty;
    var prod='PF6506',discount=config.discount['6'],max=engine.getMaxAmount(age,config.sumLimits),best=0.5,bestDiff=Infinity,premium;
    // Match the product's 0.1-wan sum increments and its own premium/discount rules.
    for(var n=5;n<=Math.round(max*10);n++){
      var candidate=n/10,p=engine.computePremium(prod,gender,age,candidate,fx,discount),diff=Math.abs(p.discUSD-target);
      if(diff<bestDiff){bestDiff=diff;best=candidate;premium=p;}
    }
    var paid=engine.computePaidUpBenefitTable(prod,gender,age,best,2,2);
    if(!paid||!premium)return empty;
    var rows=paid.rows.map(function(row){return Object.assign({},row,{year:row.yr});});
    return {sumW:best,annualBudgetWan:premium.discUSD*fx/10000,totalBudgetWan:premium.discUSD*fx*2/10000,annualUsd:premium.discUSD,totalUsd:premium.discUSD*2,age:age,sex:sex,fx:fx,rows:rows,paidYears:2,paidUpUSD:paid.paidUpUSD};
  }

  function go(id){
    document.querySelectorAll('.slide').forEach(s=>s.classList.toggle('active',s.id===id));
    document.querySelectorAll('.rail-item').forEach(b=>b.classList.toggle('active',b.dataset.go===id));
    current=id; 
    if(id==='toolA') setToolAStep('mortgage', false);
    if(id==='toolB') setToolBStep('property', false);
    if(id==='toolD') setToolDStep('property', false);
    if(id==='quickCalc') setQuickStep('mortgage', false);
    calcAll();
  }

  function setToolAStep(step, shouldScroll){
    var section=$('toolA'); if(!section) return;
    var showResult=step==='result';
    var showSafety=step==='safety';
    section.classList.toggle('show-safety', showSafety);
    section.classList.toggle('show-result', showResult);
    calcA();
    if(shouldScroll!==false) section.scrollIntoView({behavior:'smooth', block:'start'});
  }

  function setToolBStep(step, shouldScroll){
    var section=$('toolB'); if(!section) return;
    var showResult=step==='result';
    var showSafety=step==='safety';
    section.classList.toggle('show-safety', showSafety);
    section.classList.toggle('show-result', showResult);
    calcB();
    if(shouldScroll!==false) section.scrollIntoView({behavior:'smooth', block:'start'});
  }

  function setToolDStep(step, shouldScroll){
    var section=$('toolD'); if(!section) return;
    var showResult=step==='result';
    var showSafety=step==='safety';
    section.classList.toggle('show-safety', showSafety);
    section.classList.toggle('show-result', showResult);
    calcD();
    if(shouldScroll!==false) section.scrollIntoView({behavior:'smooth', block:'start'});
  }

  function setQuickStep(step, shouldScroll){
    var section=$('quickCalc'); if(!section) return;
    var showResult=step==='result';
    var showSafety=step==='safety';
    var showTable=step==='table';
    section.classList.toggle('show-safety', showSafety);
    section.classList.toggle('show-result', showResult);
    section.classList.toggle('show-table', showTable);
    calcQ();
    if(shouldScroll!==false) section.scrollTop=0;
  }
  
  document.addEventListener('click',function(e){
    var g=e.target.closest('[data-go]'); if(g){go(g.dataset.go)} 
    var chip=e.target.closest('[data-set]'); 
    if(chip){
      var target=$(chip.dataset.set); 
      if(target){
        target.value=chip.dataset.val; 
        if(chip.dataset.set==='b-active-pct'){
          $('b-active-amount').value=Math.round(num('b-home-value')*num('b-active-pct')/100);
          $('b-drawn').value=$('b-active-amount').value;
        }
        if(chip.dataset.set==='b-active-amount'&&$('b-drawn')){
          $('b-drawn').value=$('b-active-amount').value;
        }
        if(chip.dataset.set==='d-active-pct'){
          $('d-active-amount').value=Math.round(num('d-home-value')*num('d-active-pct')/100);
          $('d-drawn').value=$('d-active-amount').value;
        }
        if(chip.dataset.set==='d-active-amount'&&$('d-drawn')){
          $('d-drawn').value=$('d-active-amount').value;
        }
        if(chip.dataset.set==='d-life-budget') dLifeBudgetMode='amount';
        if(chip.dataset.set==='d-life-budget-pct') dLifeBudgetMode='pct';
        calcAll();
      }
    }
  });

  document.querySelectorAll('input').forEach(i=>i.addEventListener('input',function(){
    if(i.id==='a-fx'||i.id==='b-fx'||i.id==='d-fx'||i.id==='q-fx') i.dataset.touched='1';
    if(i.id==='b-active-pct'){
      $('b-active-amount').value=Math.round(num('b-home-value')*num('b-active-pct')/100);
      $('b-drawn').value=$('b-active-amount').value;
    }
    if(i.id==='b-active-amount'&&$('b-drawn')) $('b-drawn').value=i.value;
    if(i.id==='d-active-pct'){
      $('d-active-amount').value=Math.round(num('d-home-value')*num('d-active-pct')/100);
      $('d-drawn').value=$('d-active-amount').value;
    }
    if(i.id==='d-active-amount'&&$('d-drawn')) $('d-drawn').value=i.value;
    if(i.id==='d-life-budget') dLifeBudgetMode='amount';
    if(i.id==='d-life-budget-pct') dLifeBudgetMode='pct';
    calcAll();
  }));
  document.querySelectorAll('select').forEach(s=>s.addEventListener('change',function(){updateDividendNotes();calcAll()}));

  $('a-method-equal').onclick=function(){aMethod='equal';toggleMethods();calcA()};
  $('a-method-wealth').onclick=function(){aMethod='wealth';toggleMethods();calcA()};
  $('b-method-equal').onclick=function(){bMethod='equal';toggleMethods();calcB()};
  $('b-method-wealth').onclick=function(){bMethod='wealth';toggleMethods();calcB()};
  $('d-method-equal').onclick=function(){dMethod='equal';toggleMethods();calcD()};
  $('d-method-wealth').onclick=function(){dMethod='wealth';toggleMethods();calcD()};
  $('c-method-equal').onclick=function(){cMethod='equal';toggleMethods();calcC()};
  $('c-method-wealth').onclick=function(){cMethod='wealth';toggleMethods();calcC()};
  if($('q-tool-pfk')) $('q-tool-pfk').onclick=function(){qTool='PFK';calcQ()};
  if($('q-tool-pf65')) $('q-tool-pf65').onclick=function(){qTool='PF65';calcQ()};
  if($('q-method-equal')) $('q-method-equal').onclick=function(){qMethod='equal';toggleMethods();calcQ()};
  if($('q-method-wealth')) $('q-method-wealth').onclick=function(){qMethod='wealth';toggleMethods();calcQ()};
  
  if($('b-use-required')) $('b-use-required').onclick=function(){
    $('b-active-amount').value=Math.round(num('b-home-value')*num('b-active-pct')/100); 
    $('b-drawn').value=$('b-active-amount').value; 
    calcB();
  }
  var mra=$('market-refresh-a'), mrb=$('market-refresh-b'), mrd=$('market-refresh-d'), mrq=$('market-refresh-q'); if(mra)mra.onclick=refreshMarket; if(mrb)mrb.onclick=refreshMarket; if(mrd)mrd.onclick=refreshMarket; if(mrq)mrq.onclick=refreshMarket;
  var showA=$('a-show-result'), backA=$('a-back-input'), nextSafety=$('a-next-safety'), backMortgage=$('a-back-mortgage'), stepMortgage=$('a-step-mortgage'), stepSafety=$('a-step-safety'), stepResult=$('a-step-result');
  if(showA)showA.onclick=function(){setToolAStep('result')};
  if(backA)backA.onclick=function(){setToolAStep('safety')};
  if(nextSafety)nextSafety.onclick=function(){setToolAStep('safety')};
  if(backMortgage)backMortgage.onclick=function(){setToolAStep('mortgage')};
  if(stepMortgage)stepMortgage.onclick=function(){setToolAStep('mortgage')};
  if(stepSafety)stepSafety.onclick=function(){setToolAStep('safety')};
  if(stepResult)stepResult.onclick=function(){setToolAStep('result')};
  var bNextSafety=$('b-next-safety'), bBackProperty=$('b-back-property'), bShowResult=$('b-show-result'), bBackInput=$('b-back-input'), bStepProperty=$('b-step-property'), bStepSafety=$('b-step-safety'), bStepResult=$('b-step-result');
  if(bNextSafety)bNextSafety.onclick=function(){setToolBStep('safety')};
  if(bBackProperty)bBackProperty.onclick=function(){setToolBStep('property')};
  if(bShowResult)bShowResult.onclick=function(){setToolBStep('result')};
  if(bBackInput)bBackInput.onclick=function(){setToolBStep('safety')};
  if(bStepProperty)bStepProperty.onclick=function(){setToolBStep('property')};
  if(bStepSafety)bStepSafety.onclick=function(){setToolBStep('safety')};
  if(bStepResult)bStepResult.onclick=function(){setToolBStep('result')};
  var dNextSafety=$('d-next-safety'), dBackProperty=$('d-back-property'), dShowResult=$('d-show-result'), dStepProperty=$('d-step-property'), dStepSafety=$('d-step-safety'), dStepResult=$('d-step-result');
  if(dNextSafety)dNextSafety.onclick=function(){setToolDStep('safety')};
  if(dBackProperty)dBackProperty.onclick=function(){setToolDStep('property')};
  if(dShowResult)dShowResult.onclick=function(){setToolDStep('result')};
  if(dStepProperty)dStepProperty.onclick=function(){setToolDStep('property')};
  if(dStepSafety)dStepSafety.onclick=function(){setToolDStep('safety')};
  if(dStepResult)dStepResult.onclick=function(){setToolDStep('result')};
  var qNextSafety=$('q-next-safety'), qBackMortgage=$('q-back-mortgage'), qShowResult=$('q-show-result'), qStepMortgage=$('q-step-mortgage'), qStepSafety=$('q-step-safety'), qStepResult=$('q-step-result'), qBackResult=$('q-back-result'), qEditFromResult=$('q-edit-from-result');
  if(qNextSafety)qNextSafety.onclick=function(){setQuickStep('safety')};
  if(qBackMortgage)qBackMortgage.onclick=function(){setQuickStep('mortgage')};
  if(qShowResult)qShowResult.onclick=function(){setQuickStep('result')};
  if(qStepMortgage)qStepMortgage.onclick=function(){setQuickStep('mortgage')};
  if(qStepSafety)qStepSafety.onclick=function(){setQuickStep('safety')};
  if(qStepResult)qStepResult.onclick=function(){setQuickStep('result')};
  if(qBackResult)qBackResult.onclick=function(){setQuickStep('result')};
  if(qEditFromResult)qEditFromResult.onclick=function(){setQuickStep('safety')};
  document.querySelectorAll('[data-q-report]').forEach(function(btn){btn.addEventListener('click',function(){showQuickReport(btn.dataset.qReport)})});

  function toggleMethods(){
    $('a-method-equal').classList.toggle('active',aMethod==='equal'); $('a-method-wealth').classList.toggle('active',aMethod==='wealth'); document.querySelectorAll('.a-equal-only').forEach(x=>x.classList.toggle('hidden',aMethod!=='equal')); document.querySelectorAll('.a-wealth-only').forEach(x=>x.classList.toggle('hidden',aMethod!=='wealth'));
    $('b-method-equal').classList.toggle('active',bMethod==='equal'); $('b-method-wealth').classList.toggle('active',bMethod==='wealth'); document.querySelectorAll('.b-equal-only').forEach(x=>x.classList.toggle('hidden',bMethod!=='equal')); document.querySelectorAll('.b-wealth-only').forEach(x=>x.classList.toggle('hidden',bMethod!=='wealth'));
    $('d-method-equal').classList.toggle('active',dMethod==='equal'); $('d-method-wealth').classList.toggle('active',dMethod==='wealth'); document.querySelectorAll('.d-equal-only').forEach(x=>x.classList.toggle('hidden',dMethod!=='equal')); document.querySelectorAll('.d-wealth-only').forEach(x=>x.classList.toggle('hidden',dMethod!=='wealth'));
    $('c-method-equal').classList.toggle('active',cMethod==='equal'); $('c-method-wealth').classList.toggle('active',cMethod==='wealth'); document.querySelectorAll('.c-equal-only').forEach(x=>x.classList.toggle('hidden',cMethod!=='equal')); document.querySelectorAll('.c-wealth-only').forEach(x=>x.classList.toggle('hidden',cMethod!=='wealth'));
    if($('q-method-equal')){$('q-method-equal').classList.toggle('active',qMethod==='equal'); $('q-method-wealth').classList.toggle('active',qMethod==='wealth'); document.querySelectorAll('.q-equal-only').forEach(x=>x.classList.toggle('hidden',qMethod!=='equal')); document.querySelectorAll('.q-wealth-only').forEach(x=>x.classList.toggle('hidden',qMethod!=='wealth'));}
  }
  
  function setBar(id,val){var el=$(id); if(el) el.style.width=clamp(val,0,100)+'%'}

  function calcA(){
    var cur=num('a-current-loan'), curPay=pay(cur,num('a-current-rate'),num('a-current-years'));
    var extra=num('a-extra'), rate=num('a-extra-rate');
    var baseCost=aMethod==='equal'?pay(extra,rate,num('a-extra-years')):interestOnly(extra,rate);
    var cover=num('a-cover');
    var ins=estimateInsurance(cover,'a-ins-age','a-ins-sex','a-fx');
    var lifeTotal=ins.premiumWan; // PFK 兩年期：以第六年身故金最接近目標保額回推兩年保費
    var firstYearPremium=lifeTotal/2, secondYearPremium=lifeTotal-firstYearPremium;
    var policyRate=4; // 系統隱藏參數：保單增貸利率固定 4%
    if($('a-premium')) $('a-premium').value=lifeTotal;
    if($('a-policy-rate')) $('a-policy-rate').value=policyRate;
    var totalLoan=cur+extra, reserveWan=num('a-reserve'), reserve=reserveWan*10000;

    // 保留現金：從增貸資金中先留在身邊，不參與配息、不支付壽險
    // 方案A：增貸金額先扣除壽險成本與保留現金，剩餘才投入配息
    var investP1=Math.max(extra-lifeTotal-reserveWan,0);
    var divP1=estimateDividend(investP1,'a-fund','a-fx'), incomeP1=divP1.monthly;
    var d1=curPay+baseCost-incomeP1;
    var relief1=curPay-d1;

    // 方案B：投入V月配息＝貸款金額－預留金額－PFK首年保費；第二年保費由保單借款支應
    var investP2=Math.max(extra-reserveWan-firstYearPremium,0);
    var divP2=estimateDividend(investP2,'a-fund','a-fx'), incomeP2=divP2.monthly;
    var policyCost=secondYearPremium*10000*policyRate/100/12;
    var d2=curPay+baseCost+policyCost-incomeP2;
    var relief2=curPay-d2;

    var useP2=relief2>=relief1, bestD=useP2?d2:d1, bestRelief=useP2?relief2:relief1, bestIncome=useP2?incomeP2:incomeP1;
    var coverRate=totalLoan>0?cover/totalLoan*100:0, reserveMonths=baseCost>0?reserve/baseCost:0;
    var stressYieldPressure=useP2?curPay+baseCost+policyCost-incomeP2*.8:curPay+baseCost-incomeP1*.8;
    var stressCost=aMethod==='equal'?pay(extra,rate+1,num('a-extra-years')):interestOnly(extra,rate+1);
    var stressRatePressure=useP2?curPay+stressCost+policyCost-incomeP2:curPay+stressCost-incomeP1;
    var extraValue=relief2-relief1;

    setText('a-current-pay',money(curPay)); setText('a-extra-pay',money(baseCost)); setText('a-income-p1',money(incomeP1)); setText('a-income-p2',money(incomeP2)); setText('a-after-pressure',money(bestD)); setText('a-relief',money(bestRelief)); setText('a-total-month-pay',money(curPay+baseCost));
    setText('a-mortgage-current',money(curPay)); setText('a-mortgage-extra',money(baseCost)); setText('a-mortgage-total',money(curPay+baseCost)); setText('a-mortgage-note',aMethod==='wealth'?'目前採理財型循環息估算新增資金成本。':'目前採一般本息平均估算新增資金成本。');
    setText('a-safety-invest',wan(investP2)); setText('a-safety-income',money(incomeP2)); setText('a-safety-premium',wan1(lifeTotal)); setText('a-safety-policy',money(policyCost));
    setText('a-cover-show',wan(cover)); setText('a-policy-sum',usdWan(ins.sumW)); setText('a-premium-show',wan1(lifeTotal)); setText('a-reserve-show',wan(reserveWan));
    setText('a-baseline-current',money(curPay)); setText('a-baseline-total',money(curPay+baseCost)); setText('a-baseline-best',money(bestD));
    setText('a-p1-d',money(d1)); setText('a-p1-final-mortgage',money(d1)); setText('a-p1-relief',money(relief1)); setText('a-p1-invest',wan(investP1)); setText('a-p1-life-cost',wan1(lifeTotal)); setText('a-p2-invest',wan(investP2)); setText('a-p2-life-cost',wan1(firstYearPremium)); setText('a-p2-d',money(d2)); setText('a-p2-final-mortgage',money(d2)); setText('a-p2-relief',money(relief2)); setText('a-policy-cost',money(policyCost));
    setText('a-cover-rate',pct(coverRate)); setText('a-reserve-months',reserveMonths.toFixed(1)+'月'); setText('a-stress-yield',money(stressYieldPressure)); setText('a-stress-rate',money(stressRatePressure)); setText('a-total-loan',wan(totalLoan)); setText('a-best-plan',useP2?'方案B':'方案A'); setText('a-ins-match',wan1(ins.matchedDeathWan));
    setText('home-relief',money(bestRelief)); setText('a-lens-now',money(curPay)); setText('a-lens-after',money(bestD)); setText('a-lens-save',money(bestRelief));
    
    var maxFlow=Math.max(curPay+baseCost+policyCost,incomeP2,incomeP1,1);
    setBar('a-bar-a',curPay/maxFlow*100); setBar('a-bar-b',baseCost/maxFlow*100); setBar('a-bar-c1',incomeP1/maxFlow*100); setBar('a-bar-c2',incomeP2/maxFlow*100);
    setText('a-bar-a-val',money(curPay)); setText('a-bar-b-val',money(baseCost)); setText('a-bar-c1-val',money(incomeP1)); setText('a-bar-c2-val',money(incomeP2));
    
    var title=bestRelief>0?'最佳方案：'+(useP2?'方案B 扣首年保費後投入':'方案A 扣兩年保費後投入'):'系統提示：尚未形成月減壓';
    var fundText=divP2.fund?fundCode(divP2.fund.name)+' 依投入額估算年化約 '+divP2.annualYield.toFixed(2)+'%。':'月配息標的未設定。';
    var insText='PFK兩年期以 '+(ins.sex==='1'?'男性':'女性')+' '+ins.age+' 歲、匯率 '+ins.fx+' 估算，匹配保額 '+ins.sumW+' 萬美元，第六年身故金約 '+wan1(ins.matchedDeathWan)+'，兩年保費約 '+wan1(lifeTotal)+'。月配息採 '+fundText;
    var planCopy='方案A：先保留現金 '+wan(reserveWan)+'，再扣兩年壽險成本 '+wan1(lifeTotal)+'，剩下 '+wan(investP1)+' 投入配息，活化後月付 '+money(d1)+'，每月減壓 '+money(relief1)+'。\n方案B：貸款金額扣除保留現金 '+wan(reserveWan)+' 與PFK首年保費 '+wan1(firstYearPremium)+' 後，將 '+wan(investP2)+' 投入V月配息；第二年保費 '+wan1(secondYearPremium)+' 由保單借款支應，每月借款利息 '+money(policyCost)+'，活化後月付 '+money(d2)+'，每月減壓 '+money(relief2)+'。\n'+insText;
    var copy;
    if(bestRelief>0){
      copy='現在月付約 '+money(curPay)+'。採用 '+(useP2?'方案B':'方案A')+' 後，每月實際壓力約 '+money(bestD)+'，每月可減壓 '+money(bestRelief)+'。壽險成本已依 '+insText+(useP2 && extraValue>0?'方案B 比方案A 每月再多省約 '+money(extraValue)+'，原因是方案B只先扣PFK首年保費，第二年保費改由保單借款支應。':'');
    }else{
      copy='目前配息收入還不足以抵掉新增月成本，月壓力不會變輕。建議降低活化金額、改用理財型計息，或重新檢視配息工具條件。';
    }
    setText('a-plan-copy',planCopy); setText('a-decision',title); setText('a-decision-copy',copy);
    setText('a-client-headline',bestRelief>0?'活化後月付約 '+money(bestD)+'。':'目前未形成減壓，請調整金額或標的。');
    setText('a-client-sub',bestRelief>0?'現在月付約 '+money(curPay)+'，每月約可減少 '+money(bestRelief)+'。':'先降低新增成本，或換成更適合的月配息標的，再讓結果轉正。');
    setText('a-judge',useP2?'建議看方案B：貸款金額扣預留金額與PFK首年保費後投入V月配息，第二年保費由保單借款支應。':'建議看方案A：先保留現金並扣除兩年壽險成本，剩餘資金再投入配息。');
    
    var maxV=Math.max(curPay,baseCost+(useP2?policyCost:0),bestIncome,1);
    setBar('a-viz-a',curPay/maxV*100); setBar('a-viz-b',(baseCost+(useP2?policyCost:0))/maxV*100); setBar('a-viz-c',bestIncome/maxV*100);
    setText('a-viz-a-val',money(curPay)); setText('a-viz-b-val',money(baseCost+(useP2?policyCost:0))); setText('a-viz-c-val',money(bestIncome));
    setText('a-viz-copy','先看現在月付，再看活化後實際月壓力，最後看每月減壓金額。壽險保障金額由你輸入；系統用 PFK 兩年期第六年身故金回推最接近方案，保單增貸利率固定 4%；保留現金會先從投入配息金額中扣除，留在身邊當安全墊。');
  }

  function calcB(){
    var home=num('b-home-value'), currentLoan=num('b-current-loan'), available=home*num('b-ltv')/100-currentLoan;
    var active=num('b-active-amount'), rate=num('b-rate');
    if($('b-drawn')) $('b-drawn').value=active;
    var suggested=active;
    var cost=bMethod==='equal'?pay(active,rate,num('b-years')):interestOnly(active,rate);
    var ins=estimateInsurance(num('b-cover'),'b-ins-age','b-ins-sex','b-fx');
    var reserveWan=num('b-reserve');
    var firstYearPremium=ins.premiumWan/2, secondYearPremium=ins.premiumWan-firstYearPremium;
    var investAmount=Math.max(active-reserveWan-firstYearPremium,0); // 方案二：貸款－預留－PFK首年保費
    var div=estimateDividend(investAmount,'b-fund','b-fx');
    var policyRate=4;
    var income=div.monthly, lifeCost=secondYearPremium*10000*policyRate/100/12, net=income-cost-lifeCost;
    var investP1=Math.max(active-reserveWan-ins.premiumWan,0);
    var divP1=estimateDividend(investP1,'b-fund','b-fx');
    var incomeP1=divP1.monthly, netP1=incomeP1-cost;
    var netDelta=net-netP1;
    var coverRate=active>0?num('b-cover')/active*100:0, activePct=home>0?active/home*100:0, spacePct=available>0?active/available*100:0;
    var activeCost=cost+lifeCost, reserveMonths=activeCost>0?reserveWan*10000/activeCost:0;
    var stressCost=bMethod==='equal'?pay(active,rate+1,num('b-years')):interestOnly(num('b-drawn')||active,rate+1);
    
    setText('b-required',wan(suggested)); setText('b-available',wan(Math.max(available,0))); setText('b-income',money(income)); setText('b-loan-pay',money(cost)); setText('b-life-cost',money(lifeCost)); setText('b-net',money(net)); setText('b-cover-rate',pct(coverRate)); setText('b-cover-cashflow',money(income)); setText('b-cash-pct',pct(activePct)); setText('b-space-pct',pct(spacePct)); setText('b-reserve-months',reserveMonths.toFixed(1)+'月'); setText('b-stress-rate',money(income-stressCost-lifeCost));
    setText('b-live-home',wan(home)); setText('b-live-active',wan(active)); setText('b-live-cost',money(cost)); setText('b-live-invest',wan(investAmount)); setText('b-live-income',money(income)); setText('b-live-life',money(lifeCost)); setText('b-live-premium',wan1(ins.premiumWan));
    setText('b-p1-net',money(netP1)); setText('b-p1-loan-amount',wan(active)); setText('b-p1-cover',wan(num('b-cover'))); setText('b-p1-premium',wan1(ins.premiumWan)); setText('b-p1-income',money(incomeP1)); setText('b-p1-loan',money(cost));
    setText('b-planned-net',money(net)); setText('b-planned-loan-amount',wan(active)); setText('b-planned-cover',wan(num('b-cover'))); setText('b-planned-premium',wan1(firstYearPremium)); setText('b-planned-income',money(income)); setText('b-planned-loan',money(cost)); setText('b-planned-life',money(lifeCost));
    setText('b-baseline-p1',money(netP1)); setText('b-baseline-p2',money(net)); setText('b-baseline-delta',money(netDelta));
    ['b-p1-net','b-planned-net','b-baseline-p1','b-baseline-p2','b-baseline-delta'].forEach(function(id){var val=id.indexOf('p1')>-1?netP1:(id.indexOf('delta')>-1?netDelta:net); var el=$(id); if(el){el.classList.toggle('is-positive',val>0); el.classList.toggle('is-negative',val<0);}});
    setText('home-retire-flow',money(income)); setText('b-lens-income',money(income)); setText('b-lens-cost',money(cost+lifeCost)); setText('b-lens-net',money(net));
    setBar('b-cash-bar',activePct); setBar('b-space-bar',spacePct); setBar('b-reserve-bar',reserveMonths/12*100);
    
    var title=net>0?'方案二：每月可轉出退休現金流':'方案二：目前尚未形成正現金流';
    var fundText=div.fund?fundCode(div.fund.name)+' 依投入額估算年化約 '+div.annualYield.toFixed(2)+'%。':'月配息標的未設定。';
    var insText='PFK兩年期以 '+(ins.sex==='1'?'男性':'女性')+' '+ins.age+' 歲、匯率 '+ins.fx+' 估算，匹配保額 '+ins.sumW+' 萬美元，第六年身故金約 '+wan1(ins.matchedDeathWan)+'，兩年保費約 '+wan1(ins.premiumWan)+'。月配息採 '+fundText;
    var copy=net>0?'資產總值 '+wan(home)+'，安全活化 '+wan(active)+'，扣除保留現金 '+wan(reserveWan)+' 與PFK首年保費 '+wan1(firstYearPremium)+' 後，實際投入V月配息 '+wan(investAmount)+'，預估月配毛流入 '+money(income)+'；第二年保費 '+wan1(secondYearPremium)+' 由保單借款支應，扣除融資成本與借款月息後，每月可安穩淨領 '+money(net)+'。'+insText:'目前架構扣除融資成本與第二年保費借款月息後淨值為 '+money(net)+'。建議調降活化融資總量、優化還款結構或改以理財型息進行靈活比對。'+insText;
    if(active>available && available>0){title='警示：活化總量逾越安全邊際'; copy='融資總額已超過安全成數底線。請務必下修活化比例，確保整體不動產資產的防禦力。'}
    setText('b-decision',title); setText('b-decision-copy',copy); setText('b-judge',bMethod==='wealth'?'理財型循環息機制僅對實質動用計息，極度適合高資產客群進行彈性敏感度對沖。':'本息平均攤還提供高度確定性，適合追求剛性、長期、不變動財務體系之保守規劃。');
    setText('b-client-headline',net>0?'這棟房子每月可轉出 '+money(net)+' 的淨現金流。':'目前每月仍是負現金流，先把成本壓下來。');
    setText('b-client-sub',net>0?'在保留現金與壽險防護後，月配息仍能覆蓋成本並留下餘裕。':'可先降低活化比例、改用理財型計息，或調整月配息標的再比較。');
    
    var maxV=Math.max(income,cost,lifeCost,1);
    setBar('b-viz-income',income/maxV*100); setBar('b-viz-cost',cost/maxV*100); setBar('b-viz-life',lifeCost/maxV*100);
    setText('b-viz-income-val',money(income)); setText('b-viz-cost-val',money(cost)); setText('b-viz-life-val',money(lifeCost));
    setText('b-viz-copy',net>0?'月配息扣除融資成本與保單增貸月息後仍有剩餘。':'目前現金流不足，建議下修活化金額或調整標的。');
  }

  function calcD(){
    var home=num('d-home-value'), currentLoan=num('d-current-loan'), available=home*num('d-ltv')/100-currentLoan;
    var active=num('d-active-amount'), rate=num('d-rate');
    if($('d-drawn')) $('d-drawn').value=active;
    var cost=dMethod==='equal'?pay(active,rate,num('d-years')):interestOnly(active,rate);
    var reserveWan=num('d-reserve');

    var budgetEl=$('d-life-budget'), pctEl=$('d-life-budget-pct');
    var annualTargetWan=num('d-life-budget'), budgetPct=num('d-life-budget-pct');
    if(dLifeBudgetMode==='pct'){
      annualTargetWan=Math.max(active*budgetPct/100,0);
      if(budgetEl) budgetEl.value=(Math.round(annualTargetWan*10)/10).toString();
    }else{
      budgetPct=active>0?annualTargetWan/active*100:0;
      if(pctEl) pctEl.value=(Math.round(budgetPct*10)/10).toString();
    }

    var pfj=pfjFromAnnualBudget(annualTargetWan,'d-ins-age','d-ins-sex','d-fx');
    // 現金流配置採用使用者輸入/比例換算的年預算，不再用保額表反推後的小數保費覆蓋。
    var annualPremium=annualTargetWan;
    var totalPremium=annualPremium*6;
    var hint=$('d-life-budget-hint');
    if(hint) hint.textContent='6 年總預算 '+wan1(totalPremium)+'，第 6 年預估身故金約 '+wan1(pfj.death6Wan)+'。';

    var policyRate=4;

    // 方案一：貸款金額 - 預留金額 - 年預算×6 = 投入月配息金額
    var investP1=Math.max(active-reserveWan-totalPremium,0);
    var divP1=estimateDividend(investP1,'d-fund','d-fx');
    var incomeP1=divP1.monthly;
    var arbitrageP1=incomeP1-cost;

    // 方案二：貸款金額 - 預留金額 - 首年預算 = 投入月配息金額
    var investP2=Math.max(active-reserveWan-annualPremium,0);
    var divP2=estimateDividend(investP2,'d-fund','d-fx');
    var incomeP2=divP2.monthly;
    var yearRows=[];
    for(var y=1;y<=6;y++){
      var borrowedPremium=annualPremium*Math.max(y-1,0);
      var policyInterest=borrowedPremium*10000*policyRate/100/12;
      var arb=incomeP2-cost-policyInterest;
      yearRows.push({year:y,borrowedPremium:borrowedPremium,policyInterest:policyInterest,arbitrage:arb});
    }
    var p2Year1=yearRows[0].arbitrage, p2Year6=yearRows[5].arbitrage;
    var avgP2=yearRows.reduce(function(s,r){return s+r.arbitrage},0)/6;
    var netDelta=p2Year6-arbitrageP1;

    var coverRate=active>0?pfj.death6Wan/active*100:0, activePct=home>0?active/home*100:0, spacePct=available>0?active/available*100:0;
    var activeCost=cost+yearRows[5].policyInterest, reserveMonths=activeCost>0?reserveWan*10000/activeCost:0;
    var stressCost=dMethod==='equal'?pay(active,rate+1,num('d-years')):interestOnly(num('d-drawn')||active,rate+1);

    setText('d-live-home',wan(home)); setText('d-live-active',wan(active)); setText('d-live-cost',money(cost)); setText('d-live-invest',wan1(investP2)); setText('d-live-income',money(incomeP2)); setText('d-live-life',money(yearRows[5].policyInterest)); setText('d-live-premium',wan1(totalPremium));

    setText('d-p1-net',money(arbitrageP1)); setText('d-p1-invest',wan1(investP1)); setText('d-p1-annual',wan1(annualPremium)); setText('d-p1-premium',wan1(totalPremium)); setText('d-p1-sum',usdWan(pfj.sumW)); setText('d-p1-cover',wan1(pfj.death6Wan)); setText('d-p1-income',money(incomeP1)); setText('d-p1-loan',money(cost));
    setText('d-planned-net',money(p2Year6)); setText('d-p2-invest',wan1(investP2)); setText('d-planned-annual',wan1(annualPremium)); setText('d-planned-sum',usdWan(pfj.sumW)); setText('d-planned-cover',wan1(pfj.death6Wan)); setText('d-planned-income',money(incomeP2)); setText('d-planned-loan',money(cost)); setText('d-planned-life',money(yearRows[5].policyInterest));
    setText('d-baseline-p1',money(arbitrageP1)); setText('d-baseline-p2',money(p2Year1)); setText('d-baseline-delta',money(p2Year6));
    ['d-p1-net','d-planned-net','d-baseline-p1','d-baseline-p2','d-baseline-delta'].forEach(function(id){var val=id==='d-p1-net'||id==='d-baseline-p1'?arbitrageP1:(id==='d-baseline-p2'?p2Year1:p2Year6); var el=$(id); if(el){el.classList.toggle('is-positive',val>0); el.classList.toggle('is-negative',val<0);}});
    setText('d-lens-income',money(incomeP2)); setText('d-lens-cost',money(cost+yearRows[5].policyInterest)); setText('d-lens-net',money(p2Year6));

    var body=$('d-pfj-flow-body');
    if(body){
      body.innerHTML='';
      yearRows.forEach(function(r){
        var tr=document.createElement('tr');
        tr.innerHTML='<td>第 '+r.year+' 年</td><td>'+money(incomeP2)+'</td><td>'+wan1(r.borrowedPremium)+'</td><td>'+money(cost)+'</td><td>'+money(r.policyInterest)+'</td><td class="'+(r.arbitrage>=0?'pos':'neg')+'">'+money(r.arbitrage)+'</td>';
        body.appendChild(tr);
      });
    }
    var better=p2Year6>=arbitrageP1?'方案二':'方案一';
    var title='傳承安家：'+better+'較有利';
    var fundText=divP2.fund?fundCode(divP2.fund.name)+' 依投入額估算年化約 '+divP2.annualYield.toFixed(2)+'%。':'月配息標的未設定。';
    var lifeText='壽險以 '+(pfj.sex==='1'?'男性':'女性')+' '+pfj.age+' 歲、匯率 '+pfj.fx+' 估算，年預算 '+wan1(annualPremium)+'，6 年總預算 '+wan1(totalPremium)+'，保額 '+pfj.sumW+' 萬美元，第 6 年身故金約 '+wan1(pfj.death6Wan)+'。';
    var copy='方案一先預留 6 年壽險預算，投入配息本金約 '+wan1(investP1)+'，月套利約 '+money(arbitrageP1)+'。方案二只先預留首年預算，投入配息本金約 '+wan1(investP2)+'；第 1 年月套利約 '+money(p2Year1)+'，第 6 年扣除 5 份保單借款月息後約 '+money(p2Year6)+'，6 年平均約 '+money(avgP2)+'。'+lifeText+'月配息採 '+fundText;
    if(active>available && available>0){title='警示：活化總量逾越安全邊際'; copy='融資總額已超過安全成數底線。請務必下修活化比例，確保整體不動產資產的防禦力。'+lifeText;}
    setText('d-client-headline',better+'：第 6 年月套利約 '+money(better==='方案二'?p2Year6:arbitrageP1)+'。');
    setText('d-client-sub','壽險年預算 '+wan1(annualPremium)+'，第 6 年身故金約 '+wan1(pfj.death6Wan)+'；可比較穩健預留與效率借款兩種路徑。');

  }

  function loanBalanceRows(amountWan,ratePct,years,method,maxYears){
    var rows=[], balance=amountWan*10000, r=ratePct/100/12, yearsToUse=Math.max(Math.round(years||20),1), limit=Math.max(Math.round(maxYears||20),1);
    if(method==='wealth'){
      for(var wy=1;wy<=limit;wy++) rows.push({year:wy,balance:balance,annualPay:interestOnly(amountWan,ratePct)*12});
      return rows;
    }
    var monthly=pay(amountWan,ratePct,yearsToUse);
    for(var y=1;y<=limit;y++){
      var annualPay=0;
      for(var m=1;m<=12;m++){
        if(balance<=0) break;
        var int=balance*r, prin=Math.min(monthly-int,balance);
        annualPay+=monthly; balance-=prin; if(balance<1) balance=0;
      }
      rows.push({year:y,balance:balance,annualPay:annualPay});
      if(balance<=0){for(var fill=y+1;fill<=limit;fill++) rows.push({year:fill,balance:0,annualPay:0}); break;}
    }
    return rows;
  }

  function renderQuickPlan(prefix,plan,rows,totalPay){
    var payoffLabel=plan.payoffYear?'第 '+plan.payoffYear+' 年':'尚未達成';
    setText(prefix+'-payoff',payoffLabel);
    setText(prefix+'-live-payoff',payoffLabel);
    setText(prefix+'-invest',wan1(plan.investWan));
    setText(prefix+'-pfk-budget',wan1(plan.pfkBudgetWan));
    setText(prefix+'-income',money(plan.monthlyIncome));
    var netFlow=plan.monthlyIncome-(totalPay||0)-plan.policyCost;
    setFlow(prefix+'-netflow',netFlow);
    var concl=$(prefix+'-conclusion');
    if(concl){
      concl.textContent=quickConclusion(plan.payoffYear,netFlow,plan.monthlyIncome,plan.policyCost);
      concl.className='plan-conclusion '+quickTone(plan.payoffYear,netFlow);
    }
    setText(prefix+'-loanpay','-'+money(totalPay||0));
    if($(prefix+'-surr6')) setText(prefix+'-surr6',wan1(plan.surr6Wan));
    if($(prefix+'-policy-cost')) setText(prefix+'-policy-cost',money(plan.policyCost));
    var body=$(prefix+'-report');
    if(!body) return;
    body.innerHTML='';
    rows.forEach(function(r){
      var tr=document.createElement('tr');
      if(plan.payoffYear&&r.year===plan.payoffYear) tr.className='is-payoff';
      var isCovered=r.pfkGap>=0;
      var ratio=r.balance>0?(r.surr/r.balance*100):999;
      var fill=Math.max(Math.min(ratio,100),0);
      var ratioLabel=r.balance>0?Math.round(ratio)+'%':'已還清';
      tr.innerHTML='<td>第 '+r.year+' 年</td><td>'+money(r.balance)+'</td><td>'+money(r.surr)+'</td>'+
        '<td class="meter-cell"><span class="meter" role="img" aria-label="覆蓋率 '+ratioLabel+'"><i class="'+(isCovered?'ok':'')+'" style="width:'+fill.toFixed(1)+'%"></i></span><b class="'+(isCovered?'good-cell':'muted-cell')+'">'+ratioLabel+'</b></td>'+
        '<td>'+money(r.cumCash)+'</td><td>'+(r.unavailable?'未列示':money(r.redeem))+'</td>';
      if(r.unavailable) tr.innerHTML='<td>第 '+r.year+' 年</td><td>'+money(r.balance)+'</td><td>未列示</td><td>—</td><td>'+money(r.cumCash)+'</td><td>未列示</td>'; 
      body.appendChild(tr);
    });
  }

  var quickPlanCache={};
  function quickTone(payoffYear,netFlow){
    if(!payoffYear) return 'is-warn';
    return netFlow>=0?'is-ok':'is-mixed';
  }
  function quickConclusion(payoffYear,netFlow,monthlyIncome,policyCost){
    var during=netFlow>=0?'結清前每月多 '+money(netFlow):'結清前每月需自付 '+money(Math.abs(netFlow));
    if(payoffYear){
      // 只有房貸在達標年結清；方案二的保單借款本金未償還，借款利息仍會持續。
      var remainingPolicyCost=Math.max(policyCost||0,0);
      var afterPayoff=monthlyIncome-remainingPolicyCost;
      var policyNote=remainingPolicyCost>0?'，已持續扣除保單借款月息 '+money(remainingPolicyCost):'';
      return '可以在第 '+payoffYear+' 年結清房貸，結清後每月現金流為 '+money(afterPayoff)+policyNote+'（'+during+'）';
    }
    return '貸款年期內尚無法一次結清，'+(netFlow>=0?'每月多 '+money(netFlow)+' 現金流':'每月需自付 '+money(Math.abs(netFlow)));
  }
  function renderQuickMilestones(plan){
    var host=$('q-table-conclusion'); if(!host) return;
    if(!plan){host.textContent='尚未試算'; return;}
    var src=$(plan.kind==='p1'?'q-p1-conclusion':'q-p2-conclusion');
    host.textContent=src?src.textContent:'尚未試算';
    host.className='table-conclusion '+(src?(src.className.replace('plan-conclusion','').trim()||'is-warn'):'is-warn');
  }
  function renderQuickTable(){
    var source=$(qSelectedPlan==='p1'?'q-p1-report':'q-p2-report'), target=$('q-active-report');
    if(!source||!target) return;
    target.innerHTML=source.innerHTML;
    renderQuickMilestones(quickPlanCache[qSelectedPlan]);
    var planName=qSelectedPlan==='p1'?'方案一':'方案二';
    setText('q-table-title',planName+'年度試算表');
    setText('q-table-subtitle',qSelectedPlan==='p1'?'60% 配息，40% 做 '+quickToolLabel()+' 兩年總預算。':'80% 配息，20% 付首年'+quickToolLabel()+'，第二年保費由保單借款支應。');
    var payoff=reportText(qSelectedPlan==='p1'?'q-p1-payoff':'q-p2-payoff');
    var span=(quickPlanCache[qSelectedPlan]&&quickPlanCache[qSelectedPlan].rows.length)||20;
    setText('q-table-summary',payoff==='尚未達成'?planName+'在 '+span+' 年貸款年期內，'+quickToolLabel()+' 解約金尚未超過剩餘房貸，可提高可增貸金額或調整配置再比較。':planName+'推估 '+payoff+' 的 '+quickToolLabel()+' 解約金會超過剩餘房貸，具備一次結清的觀察點；明細已列到房貸餘額歸零的第 '+span+' 年。');
    var foldLabel=document.querySelector('#q-table-fold summary span');
    if(foldLabel) foldLabel.textContent='完整 '+span+' 年明細';
  }

  function showQuickReport(kind){
    qSelectedPlan=kind==='p1'?'p1':'p2';
    setQuickStep('table');
  }

  function buildQuickPlan(kind,budgetWan,totalLoanWan,loanRows,horizonYears){
    var investRate=kind==='p1'?0.6:0.8, pfkRate=kind==='p1'?0.4:0.2;
    var investWan=Math.max(budgetWan*investRate,0);
    var pfkBudgetWan=Math.max(budgetWan*pfkRate,0);
    var annualPfkBudget=kind==='p1'?pfkBudgetWan/2:pfkBudgetWan;
    var pfk=(qTool==='PF65'?pf65FromAnnualBudget:pfkFromAnnualBudget)(annualPfkBudget,'q-ins-age','q-ins-sex','q-fx');
    var div=estimateDividend(investWan,'q-fund','q-fx');
    var policyRate=4, borrowedPremiumWan=kind==='p2'?pfk.annualBudgetWan:0;
    var annualPolicyInterest=kind==='p2'?borrowedPremiumWan*10000*policyRate/100:0;
    var rows=[], cumCash=0, payoffYear=null;
    var span=Math.max(Math.round(horizonYears||20),1);
    // Keep the entire mortgage horizon; missing policy years are explicitly unavailable.
    for(var i=0;i<span;i++){
      var year=i+1, loan=loanRows[i]||loanRows[loanRows.length-1]||{balance:totalLoanWan*10000};
      var pfkRow=pfk.rows[i]||{surr:0,unavailable:true};
      var surr=pfkRow.surr*pfk.fx;
      var annualCash=div.monthly*12-(year>=2?annualPolicyInterest:0);
      cumCash+=annualCash;
      var unavailable=!!pfkRow.isCompressed||!!pfkRow.unavailable;
      var pfkGap=unavailable?-Infinity:surr-loan.balance;
      // 只用 PFK 解約金還剩餘房貸；配息每月已用於繳房貸，不再計入結清金額
      var redeem=surr-loan.balance;
      if(!payoffYear&&pfkGap>=0) payoffYear=year;
      rows.push({year:year,balance:loan.balance,surr:surr,pfkGap:pfkGap,cumCash:cumCash,redeem:redeem,unavailable:unavailable});
    }
    return {kind:kind,investWan:investWan,pfkBudgetWan:pfkBudgetWan,annualPfkBudgetWan:pfk.annualBudgetWan,totalPfkBudgetWan:kind==='p1'?pfk.totalBudgetWan:pfk.annualBudgetWan*2,monthlyIncome:div.monthly,annualIncome:div.monthly*12,policyCost:annualPolicyInterest/12,surr6Wan:(pfk.rows[5]?pfk.rows[5].surr*pfk.fx/10000:0),payoffYear:payoffYear,rows:rows,pfk:pfk};
  }

  function calcQ(){
    syncQuickTool();
    var totalLoan=Math.max(num('q-total-loan'),0), budget=totalLoan;
    var loanYears=clamp(Math.round(num('q-extra-years'))||20,1,40);
    var totalPay=qMethod==='equal'?pay(totalLoan,num('q-extra-rate'),loanYears):interestOnly(totalLoan,num('q-extra-rate'));
    var loanRows=loanBalanceRows(totalLoan,num('q-extra-rate'),loanYears,qMethod,loanYears);
    var p1=buildQuickPlan('p1',budget,totalLoan,loanRows,loanYears), p2=buildQuickPlan('p2',budget,totalLoan,loanRows,loanYears);
    var p1Net=p1.monthlyIncome-totalPay-p1.policyCost, p2Net=p2.monthlyIncome-totalPay-p2.policyCost;
    // 先比結清年度，同年度再比每月現金流，讓結論卡與摘要條永遠指向同一個方案
    var best;
    if(p1.payoffYear&&p2.payoffYear) best=(p1.payoffYear<p2.payoffYear)?p1:((p2.payoffYear<p1.payoffYear)?p2:(p2Net>=p1Net?p2:p1));
    else if(p1.payoffYear) best=p1;
    else if(p2.payoffYear) best=p2;
    else best=null;
    var lead=best||(p2Net>=p1Net?p2:p1);
    var leadNet=lead.kind==='p1'?p1Net:p2Net;
    var leadName=lead.kind==='p1'?'方案一':'方案二';
    var bestText=best?'第 '+best.payoffYear+' 年':'尚未達成';

    setText('q-total-loan-show',wan(totalLoan));
    setText('q-total-pay',money(totalPay));
    setText('q-result-total-pay',money(totalPay));
    setText('q-safety-budget',wan(totalLoan));
    setText('q-safety-p1-invest',wan1(p1.investWan));
    setText('q-safety-p2-invest',wan1(p2.investWan));
    setText('q-safety-policy',money(p2.policyCost));
    setFlow('q-p1-live-netflow',p1Net);
    setFlow('q-p2-live-netflow',p2Net);
    setFlow('q-safety-p1-netflow',p1Net);
    setFlow('q-safety-p2-netflow',p2Net);
    setFlow('q-result-netflow',leadNet);
    setText('q-result-netflow-label',leadName+'每月現金流');
    setText('q-live-note','可增貸金額 '+wan(totalLoan)+' 直接作為兩個方案的配置基準，並以 '+quickToolLabel()+' 解約金是否超過剩餘房貸作為結清觀察點。');
    setText('q-result-total-loan',wan(totalLoan)); setText('q-result-budget',wan1(budget)); setText('q-best-payoff',bestText); setText('q-best-payoff-strip',bestText);

    quickPlanCache={p1:p1,p2:p2};
    renderQuickPlan('q-p1',p1,p1.rows,totalPay); renderQuickPlan('q-p2',p2,p2.rows,totalPay);
    setText('q-payoff-strip-copy',best?'目前試算以 '+(best.kind==='p1'?'方案一':'方案二')+' 較早讓 '+quickToolLabel()+' 解約金超過剩餘房貸。':loanYears+' 年內 '+quickToolLabel()+' 解約金尚未超過剩餘房貸。');
    setText('q-payoff-copy',best?'目前試算以 '+(best.kind==='p1'?'方案一':'方案二')+' 較早達標，'+quickToolLabel()+' 解約金約可在第 '+best.payoffYear+' 年超過剩餘房貸。':loanYears+' 年貸款年期內 '+quickToolLabel()+' 解約金尚未超過剩餘房貸，可提高可增貸金額、拉長配息累積或調整標的再試算。');
    renderQuickTable();
  }

  function calcC(){
    var amount=num('c-amount'), rate=num('c-rate'), years=num('c-years'), grace=num('c-grace'), drawn=num('c-drawn')||amount;
    grace=clamp(grace,0,Math.max(years-1,0));
    var primary, interest,total,firstPrincipal,gracePay=interestOnly(amount,rate);
    if(cMethod==='wealth'){
      primary=interestOnly(drawn,rate); interest=primary*12; total=drawn*10000; firstPrincipal=0; setText('c-primary-label','實質動用月利息支出'); setText('c-caption','理財型循環機制：在核定總額度內隨借隨還，僅針對每日實質動用餘額計息，本金到期整體清償。');
    }else{
      var amortYears=Math.max(years-grace,1); primary=pay(amount,rate,amortYears); if(grace>0){interest=gracePay*grace*12+(primary*amortYears*12-amount*10000)}else{interest=primary*years*12-amount*10000} total=amount*10000+interest; firstPrincipal=grace>0?0:Math.max(primary-interestOnly(amount,rate),0); setText('c-primary-label','每月固定攤還本息和'); setText('c-caption',grace>0?'本息平均攤還含寬限期：寬限期內每月僅付利息、不還本金；期滿後才進入固定本息攤還。':'本息平均攤還：每月支付固定金額。前期因本金基數大，名目利息佔比相對較高，後續逐月遞減。');
    }
    setText('c-primary',money(primary)); setText('c-interest',money(interest)); setText('c-total',money(total)); setText('c-first-principal',money(firstPrincipal)); setText('c-grace-pay',money(gracePay)); renderSchedule(amount,rate,years,grace,cMethod);
    
  }

  function renderSchedule(amount,rate,years,grace,method){
    var body=$('c-schedule'); body.innerHTML=''; 
    grace=clamp(grace,0,Math.max(years-1,0));
    if(method==='wealth'){
      body.innerHTML='<tr><td>每年度平均</td><td>$0</td><td>'+money(interestOnly(num('c-drawn')||amount,rate)*12)+'</td><td>'+money(interestOnly(num('c-drawn')||amount,rate)*12)+'</td><td>'+money((num('c-drawn')||amount)*10000)+'</td></tr>'; 
      return;
    }
    var balance=amount*10000, r=rate/100/12, amortYears=Math.max(years-grace,1), monthly=pay(amount,rate,amortYears); 
    for(var y=1;y<=years;y++){
      var yp=0,yi=0,ypay=0; 
      for(var m=1;m<=12;m++){
        if(y<=grace){var int=balance*r; yi+=int; ypay+=int;}
        else{var int2=balance*r; var prin=Math.min(monthly-int2,balance); yi+=int2; yp+=prin; ypay+=monthly; balance-=prin; if(balance<1) balance=0;}
      }
      var tr=document.createElement('tr'); 
      tr.innerHTML='<td>第 '+y+' 年度</td><td>'+money(yp)+'</td><td>'+money(yi)+'</td><td>'+money(ypay)+'</td><td>'+money(balance)+'</td>'; 
      body.appendChild(tr); 
      if(balance<=0) break;
    }
  }

  function reportText(id, fallback){
    var el=$(id);
    return el ? String(el.textContent||'').replace(/\s+/g,' ').trim() : (fallback||'—');
  }
  function reportValue(id, unit){
    var el=$(id);
    if(!el) return '—';
    var v = el.value != null ? String(el.value).trim() : String(el.textContent||'').trim();
    return v ? v + (unit||'') : '—';
  }
  function esc(s){
    return String(s==null?'':s).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function proposalMonthlyFlow(value){
    var amount=Math.round(Number(value));
    if(!Number.isFinite(amount))return '每月現金流待確認';
    if(amount===0)return '每月收支打平';
    return (amount<0?'每月需自付 ':'每月可保留 ')+Math.abs(amount).toLocaleString('zh-TW')+' 元';
  }
  function reportMetric(label,value,tone){
    if (/^[\s]*[-−]/.test(String(value))) tone='bad';
    return '<div class="print-metric '+(tone||'')+'"><span>'+esc(label)+'</span><b>'+esc(value)+'</b></div>';
  }
  function reportLine(label,value){
    return '<div class="print-line"><span>'+esc(label)+'</span><b'+(/^[\s]*[-−]/.test(String(value))?' class="is-negative"':'')+'>'+esc(value)+'</b></div>';
  }
  function reportCard(title,lines,klass){
    return '<section class="print-card '+(klass||'')+'"><h3>'+esc(title)+'</h3><div class="print-lines">'+lines.map(function(x){return reportLine(x[0],x[1]);}).join('')+'</div></section>';
  }
  function reportSection(title,html){
    return '<section class="print-section'+(String(html).indexOf('print-table')>=0?' has-table':'')+'"><h2>'+esc(title)+'</h2>'+html+'</section>';
  }
  function reportNote(title,copy){
    return '<section class="print-note"><strong>'+esc(title)+'</strong><p>'+esc(copy)+'</p></section>';
  }
  function reportHeader(title,subtitle,headline){
    var today=new Date().toLocaleDateString('zh-TW',{year:'numeric',month:'2-digit',day:'2-digit'});
    return '<header class="print-header">'+
      '<div><div class="print-kicker">PROPERTY CASHFLOW OS</div><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></div>'+
      '<div class="print-date">產出日期<br><b>'+esc(today)+'</b></div>'+
      '</header><section class="print-hero"><small>核心結論</small><strong>'+esc(headline)+'</strong></section>';
  }
  function reportTableFrom(id, limit, slice){
    var el=$(id);
    if(!el) return '';
    var table=el.tagName==='TBODY' ? el.closest('table') : el;
    var head=Array.from((table||el).querySelectorAll('thead th')).map(function(th){return '<th>'+esc(th.textContent)+'</th>';}).join('');
    var trs=el.tagName==='TBODY' ? Array.from(el.children) : Array.from(el.querySelectorAll('tbody tr'));
    if(slice){
      trs=trs.slice(slice.start,slice.start+slice.count);
    }else if(limit && trs.length>limit){
      var first=trs.slice(0,Math.max(limit-1,1));
      var last=trs.slice(-1);
      trs=first.concat(last);
    }
    var body=trs.map(function(tr){
      return '<tr'+(tr.classList.contains('is-payoff')?' class="print-payoff-row"':'')+'>'+Array.from(tr.children).map(function(td){return '<td'+(/^[\s]*[-−]/.test(String(td.textContent))?' class="is-negative"':'')+'>'+esc(td.textContent)+'</td>';}).join('')+'</tr>';
    }).join('');
    return '<div class="print-table-wrap"><table class="print-table"><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table></div>';
  }
  function buildToolAReport(){
    setToolAStep('result', false); calcA();
    var html=reportHeader('房貸減壓方案','比較方案一與方案二，確認活化後每月房貸是否真的下降。',reportText('a-client-headline'));
    html+= '<div class="print-metrics">'+[
      reportMetric('現在月付',reportText('a-lens-now')),
      reportMetric('活化後月付',reportText('a-lens-after'),'good'),
      reportMetric('每月減壓',reportText('a-lens-save'),'gold'),
      reportMetric('壽險額度',reportText('a-policy-sum')),
      reportMetric('保留現金',reportText('a-reserve-show'))
    ].join('')+'</div>';
    html+= reportSection('試算條件','<div class="print-facts">'+[
      reportLine('目前房貸金額',reportValue('a-current-loan','萬元')),
      reportLine('現行利率',reportValue('a-current-rate','%')),
      reportLine('剩餘年期',reportValue('a-current-years','年')),
      reportLine('活化資金',reportValue('a-extra','萬元')),
      reportLine('新增資金利率',reportValue('a-extra-rate','%')),
      reportLine('壽險保障目標',reportValue('a-cover','萬元')),
      reportLine('美元匯率',reportValue('a-fx',''))
    ].join('')+'</div>');
    html+= reportSection('方案比較','<div class="print-card-grid">'+
      reportCard('方案一：先扣兩年保費',[
        ['可投入金額',reportText('a-p1-invest')],
        ['PFK兩年保費',reportText('a-p1-life-cost')],
        ['月配息',reportText('a-income-p1')],
        ['每月房貸',reportText('a-p1-final-mortgage')],
        ['每月減壓',reportText('a-p1-relief')]
      ],'')+
      reportCard('方案二：首年保費先扣，第二年保單借款',[
        ['可投入金額',reportText('a-p2-invest')],
        ['PFK首年保費',reportText('a-p2-life-cost')],
        ['月配息',reportText('a-income-p2')],
        ['第二年保費借款月息',reportText('a-policy-cost')],
        ['每月房貸',reportText('a-p2-final-mortgage')],
        ['每月減壓',reportText('a-p2-relief')]
      ],'highlight')+'</div>');
    html+= reportNote('系統建議',reportText('a-judge')+' '+reportText('a-decision-copy'));
    html+= reportNote('顧問備註',reportText('a-plan-copy'));
    return html;
  }
  function buildToolBReport(){
    setToolBStep('result', false); calcB();
    var html=reportHeader('以房養老現金流規劃','把房屋價值、安全活化比例與月現金流放在同一張 A4 報告。',reportText('b-client-headline'));
    html+= '<div class="print-metrics">'+[
      reportMetric('預估每月總配息流',reportText('b-cover-cashflow'),'gold'),
      reportMetric('融資額度',reportText('b-required')),
      reportMetric('安全最大活化空間',reportText('b-available')),
      reportMetric('融資月成本',reportText('b-loan-pay'),'bad'),
      reportMetric('安全純月淨現金流',reportText('b-net'),reportText('b-net').indexOf('-')===0?'bad':'good')
    ].join('')+'</div>';
    html+= reportSection('試算條件','<div class="print-facts">'+[
      reportLine('房屋市值',reportValue('b-home-value','萬元')),
      reportLine('現有房貸',reportValue('b-current-loan','萬元')),
      reportLine('可用安全成數',reportValue('b-ltv','%')),
      reportLine('本次活化金額',reportValue('b-active-amount','萬元')),
      reportLine('融資利率',reportValue('b-rate','%')),
      reportLine('保留現金',reportValue('b-reserve','萬元')),
      reportLine('壽險保障目標',reportValue('b-cover','萬元'))
    ].join('')+'</div>');
    html+= reportSection('方案比較','<div class="print-card-grid">'+
      reportCard('方案一：先扣兩年壽險成本',[
        ['淨現金流',reportText('b-p1-net')],
        ['月配息流入',reportText('b-p1-income')],
        ['房貸成本',reportText('b-p1-loan')],
        ['壽險兩年保費',reportText('b-p1-premium')]
      ],'')+
      reportCard('方案二：首年預留，第二年保單借款',[
        ['淨現金流',reportText('b-planned-net')],
        ['月配息流入',reportText('b-planned-income')],
        ['房貸成本',reportText('b-planned-loan')],
        ['保費借款月息',reportText('b-planned-life')]
      ],'highlight')+'</div>');
    html+= reportSection('風險檢查','<div class="print-metrics compact">'+[
      reportMetric('安全空間使用率',reportText('b-space-pct')),
      reportMetric('保留現金安全月數',reportText('b-reserve-months')),
      reportMetric('利率上升1%後月壓力',reportText('b-stress-rate'),'bad'),
      reportMetric('壽險防護覆蓋率',reportText('b-cover-rate'))
    ].join('')+'</div>');
    html+= reportNote(reportText('b-decision'),reportText('b-decision-copy'));
    return html;
  }
  function buildToolDReport(){
    setToolDStep('result', false); calcD();
    var html=reportHeader('傳承安家方案','比較穩健預留與效率借款兩種壽險預算路徑。',reportText('d-client-headline'));
    html+= '<div class="print-metrics">'+[
      reportMetric('月配息流入',reportText('d-lens-income'),'gold'),
      reportMetric('月成本合計',reportText('d-lens-cost'),'bad'),
      reportMetric('第6年月套利',reportText('d-lens-net'),reportText('d-lens-net').indexOf('-')===0?'bad':'good'),
      reportMetric('第6年身故金',reportText('d-planned-cover')),
      reportMetric('壽險額度',reportText('d-planned-sum'))
    ].join('')+'</div>';
    html+= reportSection('試算條件','<div class="print-facts">'+[
      reportLine('房屋市值',reportValue('d-home-value','萬元')),
      reportLine('本次活化金額',reportValue('d-active-amount','萬元')),
      reportLine('融資利率',reportValue('d-rate','%')),
      reportLine('保留現金',reportValue('d-reserve','萬元')),
      reportLine('壽險年預算',reportText('d-planned-annual')),
      reportLine('美元匯率',reportValue('d-fx',''))
    ].join('')+'</div>');
    html+= reportSection('方案比較','<div class="print-card-grid">'+
      reportCard('方案一：先預留 6 年壽險預算',[
        ['月套利',reportText('d-p1-net')],
        ['投入月配息本金',reportText('d-p1-invest')],
        ['6年壽險預算',reportText('d-p1-premium')],
        ['房貸成本',reportText('d-p1-loan')]
      ],'')+
      reportCard('方案二：首年預留，後 5 年保單借款',[
        ['第6年月套利',reportText('d-planned-net')],
        ['投入月配息本金',reportText('d-p2-invest')],
        ['第6年保單借款月息',reportText('d-planned-life')],
        ['房貸成本',reportText('d-planned-loan')]
      ],'highlight')+'</div>');
    html+= reportSection('6 年逐年套利表',reportTableFrom('d-pfj-flow-body',0).replace('<thead><tr></tr></thead>','<thead><tr><th>年度</th><th>月配息總額</th><th>借款金額</th><th>房貸成本</th><th>借款月息</th><th>套利</th></tr></thead>'));
    html+= reportNote('系統判讀',reportText('d-client-sub'));
    return html;
  }
  function buildCalculatorReport(){
    calcC();
    var html=reportHeader('房貸成本計算機','直式 A4 攤還摘要，快速掌握月付、總利息與年度明細。',reportText('c-primary-label')+' '+reportText('c-primary'));
    html+= '<div class="print-metrics">'+[
      reportMetric(reportText('c-primary-label'),reportText('c-primary'),'gold'),
      reportMetric('總累計利息支出',reportText('c-interest')),
      reportMetric('總支付款 / 到期償本',reportText('c-total')),
      reportMetric('首月實質還本金額',reportText('c-first-principal')),
      reportMetric('寬限期月利息支出',reportText('c-grace-pay'))
    ].join('')+'</div>';
    html+= reportSection('貸款條件','<div class="print-facts">'+[
      reportLine('貸款總額度',reportValue('c-amount','萬元')),
      reportLine('實質動用額度',reportValue('c-drawn','萬元')),
      reportLine('核定年利率',reportValue('c-rate','%')),
      reportLine('貸款總年期',reportValue('c-years','年')),
      reportLine('寬限期設定',reportValue('c-grace','年'))
    ].join('')+'</div>');
    html+= reportNote('計算說明',reportText('c-caption'));
    html+= reportSection('年度攤還明細',reportTableFrom('c-schedule',11));
    return html;
  }
  function buildQuickReport(){
    setQuickStep('result',false); calcQ();
    var p1=quickPlanCache.p1,p2=quickPlanCache.p2,loan=Math.max(num('q-total-loan'),0),years=clamp(Math.round(num('q-extra-years'))||20,1,40),rate=num('q-extra-rate');
    var monthlyPay=qMethod==='equal'?pay(loan,rate,years):interestOnly(loan,rate);
    function net(p){return p.monthlyIncome-monthlyPay-p.policyCost}
    var best;
    if(p1.payoffYear&&p2.payoffYear)best=p1.payoffYear<p2.payoffYear?p1:p2.payoffYear<p1.payoffYear?p2:net(p2)>=net(p1)?p2:p1;
    else best=p1.payoffYear?p1:p2.payoffYear?p2:null;
    var lead=best||(net(p2)>=net(p1)?p2:p1),leadName=lead.kind==='p1'?'方案一':'方案二';
    var tool=quickToolLabel(),fund=getFund('q-fund')||{},date=new Date().toLocaleDateString('zh-TW',{year:'numeric',month:'2-digit',day:'2-digit'});
    var toolDetail=qTool==='PF65'?'PF65 六年期・繳兩年後減額繳清':'PFK 兩年期';
    var gap=Math.abs(net(p2)-net(p1));
    function folio(label){return '<footer class="proposal-folio"><span>GODZILLAPAUL · 房產現金流規劃</span><span>'+esc(label)+'</span></footer>'}
    function sectionTitle(n,title,sub){return '<header class="proposal-section-title"><span>'+esc(n)+'</span><div><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p></div></header>'}
    function kpi(label,value,note,negative){return '<div class="proposal-kpi'+(negative?' negative':'')+'"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong><small>'+esc(note)+'</small></div>'}
    function allocation(p,title){var one=p.kind==='p1';return '<div class="proposal-allocation"><div class="allocation-title"><b>'+esc(title)+'</b></div><div class="allocation-bar"><div style="width:'+(one?60:80)+'%">配息 '+(one?'60':'80')+'%</div><div style="width:'+(one?40:20)+'%">工具 '+(one?'40':'20')+'%</div></div><div class="allocation-values"><span>月配息投入 <b>'+esc(wan1(p.investWan))+'</b></span><span>'+(one?'兩年工具預算':'首年工具預算')+' <b>'+esc(wan1(p.pfkBudgetWan))+'</b></span></div></div>'}
    var svg='<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 194H185M40 194V78L100 30L160 78V194M58 194V100H141V194M88 194V156H112V194M58 124H141M58 148H141M82 100V148M116 100V148" fill="none" stroke="#567465" stroke-width="2"/><circle cx="153" cy="42" r="22" fill="#eef3ef"/><path d="M143 43H163M153 33V53" stroke="#8a775b" stroke-width="2"/></svg>';
    var html='<section class="proposal-page proposal-cover"><header class="proposal-brand"><div><b>GP</b><span>GODZILLAPAUL<small>PROPERTY CASHFLOW PLANNING</small></span></div><p>情境試算<br><strong>'+esc(date)+'</strong></p></header>';
    html+='<div class="proposal-cover-title"><div><span class="proposal-eyebrow">資金配置計畫</span><h1>房產現金流<br>計畫書</h1><p>月配息 × '+esc(toolDetail)+'</p></div><div class="proposal-building">'+svg+'</div></div>';
    var reason=!best?years+'年內未達結清條件；依每月收支排序。':p1.payoffYear===p2.payoffYear?'同於第'+best.payoffYear+'年達標；'+leadName+'每月收支較高 '+money(gap)+'。':leadName+'於第'+best.payoffYear+'年較早達標。';
    html+='<div class="proposal-decision"><span>方案判讀</span><h2>'+esc('優先比較：'+leadName)+'</h2><p>'+esc(reason)+'</p></div>';
    html+='<div class="proposal-kpis">'+kpi('增貸金額',wan1(loan),'新臺幣')+kpi('結清觀察',best?'第 '+best.payoffYear+' 年':'尚未達成','工具解約金 ≥ 剩餘房貸')+kpi('結清前｜'+(Math.round(net(lead))<0?'每月需自付':Math.round(net(lead))>0?'每月可保留':'每月收支打平'),Math.abs(Math.round(net(lead))).toLocaleString('zh-TW')+' 元','第2年起，已扣房貸與借款月息',Math.round(net(lead))<0)+'</div>';
    html+=sectionTitle('01','資金配置','')+allocation(p1,'方案一｜預留兩年保費')+allocation(p2,'方案二｜預留首年保費');
    html+='<aside class="proposal-focus"><b>借款成本</b><p>'+esc('方案二第2年保費借款約 '+wan1(p2.pfk.annualBudgetWan)+'，月息 '+money(p2.policyCost)+'；房貸結清後仍持續扣除。')+'</p></aside>'+folio('計畫摘要')+'</section>';
    html+='<section class="proposal-page proposal-comparison">'+sectionTitle('02','方案比較','');
    html+='<div class="proposal-condition-grid">'+[
      reportLine('增貸金額',wan1(loan)),reportLine('增貸利率',rate+'%'),reportLine('還款方式',qMethod==='equal'?'本息平均攤還':'理財型循環息'),
      reportLine('觀察年期',years+'年'),reportLine('被保人',num('q-ins-age')+'歲／'+($('q-ins-sex').value==='1'?'男性':'女性')),reportLine('美元匯率',String(num('q-fx'))),
      reportLine('搭配工具',toolDetail),reportLine('配息基金',fund.code||fundCode(fund.name)),reportLine('基金幣別',fund.currency||'—')
    ].join('')+'</div>';
    function compareRow(label,a,b,primary,negativeA,negativeB){return '<tr'+(primary?' class="comparison-emphasis"':'')+'><th>'+esc(label)+'</th><td'+(negativeA||String(a).startsWith('-')?' class="is-negative"':'')+'>'+esc(a)+'</td><td'+(negativeB||String(b).startsWith('-')?' class="is-negative"':'')+'>'+esc(b)+'</td></tr>'}
    html+='<table class="proposal-compare-table"><thead><tr><th>配置與結果</th><th>方案一｜預留兩年</th><th>方案二｜首年預留</th></tr></thead><tbody>'+
      compareRow('投入月配息本金',wan1(p1.investWan),wan1(p2.investWan))+
      compareRow('起始工具預算',wan1(p1.pfkBudgetWan)+'（兩年）',wan1(p2.pfkBudgetWan)+'（首年）')+
      compareRow('預估每月配息',money(p1.monthlyIncome),money(p2.monthlyIncome))+
      compareRow('增貸每月還款',money(monthlyPay),money(monthlyPay))+
      compareRow('第2年起保單借款月息',money(p1.policyCost),money(p2.policyCost))+
      compareRow('結清前｜每月收支',proposalMonthlyFlow(net(p1)),proposalMonthlyFlow(net(p2)),true,Math.round(net(p1))<0,Math.round(net(p2))<0)+
      compareRow('工具解約金覆蓋房貸',p1.payoffYear?'第 '+p1.payoffYear+' 年':'尚未達成',p2.payoffYear?'第 '+p2.payoffYear+' 年':'尚未達成',true)+
      compareRow('房貸結清後｜每月收支',p1.payoffYear?proposalMonthlyFlow(p1.monthlyIncome-p1.policyCost):'尚未達結清條件',p2.payoffYear?proposalMonthlyFlow(p2.monthlyIncome-p2.policyCost):'尚未達結清條件',true,!!p1.payoffYear&&Math.round(p1.monthlyIncome-p1.policyCost)<0,!!p2.payoffYear&&Math.round(p2.monthlyIncome-p2.policyCost)<0)+'</tbody></table>';
    html+='<p class="proposal-cashflow-note">結清前以第2年起計算；結清後仍扣未償還的保單借款月息。</p>';

    html+=sectionTitle('03','執行順序','');
    html+='<div class="proposal-steps"><div><span>1</span><b>確認融資</b><p>確認核貸金額、利率、年期及每月自付額。</p></div><div><span>2</span><b>確認保單</b><p>'+esc(qTool==='PF65'?'核對保費、減額繳清結果及第2年保費來源。':'核對兩年保費及第2年保費來源。')+'</p></div><div><span>3</span><b>定期追蹤</b><p>更新基金資料，核對房貸餘額、解約金及借款成本。</p></div></div>';
    html+='<div class="proposal-data-note"><b>資料與計算依據</b><p>'+esc((fund.name||'配息基金')+'｜淨值 '+fund.nav+'（'+(fund.navDate||'日期未提供')+'）｜每單位提解 '+fund.rate+'（'+(fund.rateDate||'日期未提供')+'）'+(MONTHLY_FUND_SOURCE.productInfo().key==='UOS'?'｜商品 UOS：扣費後 5% 配置新臺幣貨幣帳戶扣保險成本，95% 投入配息標的':'｜商品 V系列')+'。')+'</p><p>'+esc('保單採最可能紅利情境。')+'</p><p>配息先扣投入費用，未計工具生存金。結清條件為解約金 ≥ 房貸餘額；累積配息已扣借款月息，未用於提前還款。金額為新臺幣，基金數值依其幣別。</p></div>';
    html+=folio('方案比較與條件')+'</section>';
    function appendix(p,title,tag){
      var id=p.kind==='p1'?'q-p1-report':'q-p2-report',pages='';
      for(var start=0;start<p.rows.length;start+=20){
        var end=Math.min(start+20,p.rows.length),last=end===p.rows.length;
        var table=reportTableFrom(id,0,{start:start,count:20}).replace('<thead><tr></tr></thead>','<thead><tr><th>年期</th><th>剩餘房貸</th><th>'+esc(tool)+'解約金</th><th>覆蓋率</th><th>累積配息餘額</th><th>可結清差額</th></tr></thead>');
        pages+='<section class="proposal-page proposal-appendix">'+sectionTitle(tag,title+(start?'（續）':''),'第'+(start+1)+'–'+end+'年｜金額單位：新臺幣元');
        if(start===0)pages+='<div class="proposal-appendix-summary"><span>配息本金 <b>'+esc(wan1(p.investWan))+'</b></span><span>結清觀察 <b>'+esc(p.payoffYear?'第 '+p.payoffYear+' 年':'尚未達成')+'</b></span><span>結清前月現金流 <b'+(net(p)<0?' class="is-negative"':'')+'>'+esc(proposalMonthlyFlow(net(p)))+'</b></span></div>';
        pages+=table;
        if(last)pages+='<p class="proposal-table-note">淡綠列：首次達標。覆蓋率＝解約金 ÷ 房貸餘額；差額含累積配息，不用於判定結清年度。「未列示」代表無完整解約金資料，不代表零元。</p><div class="proposal-boundary">配息與分紅非保證；融資及保單條件以正式核定文件為準。</div>';
        pages+=folio(title+'｜'+(start+1)+'–'+end+'年')+'</section>';
      }
      return pages;
    }
    html+=appendix(p1,'方案一年度明細','附錄 A')+appendix(p2,'方案二年度明細','附錄 B');
    return html;
  }
  // 提案 PDF（proposal-pdf.js）用的快速試算資料
  window.GPQuickProposalData=function(){
    calcQ();
    var p1=quickPlanCache.p1,p2=quickPlanCache.p2,loan=Math.max(num('q-total-loan'),0),years=clamp(Math.round(num('q-extra-years'))||20,1,40),rate=num('q-extra-rate');
    var monthlyPay=qMethod==='equal'?pay(loan,rate,years):interestOnly(loan,rate);
    var fund=getFund('q-fund')||{};
    function plan(p){
      return {kind:p.kind,investWan:p.investWan,pfkWan:p.pfkBudgetWan,borrowWan:p.kind==='p2'?p.pfk.annualBudgetWan:0,
        income:p.monthlyIncome,policy:p.policyCost,net:p.monthlyIncome-monthlyPay-p.policyCost,payoff:p.payoffYear,after:p.monthlyIncome-p.policyCost,
        balance:p.rows.map(function(r){return r.balance}),surr:p.rows.map(function(r){return r.unavailable?null:r.surr})};
    }
    var a=plan(p1),b=plan(p2),rec;
    // 與畫面結論一致：先比結清年度，同年度再比每月現金流
    if(a.payoff&&b.payoff) rec=a.payoff<b.payoff?a:b.payoff<a.payoff?b:(b.net>=a.net?b:a);
    else rec=a.payoff?a:b.payoff?b:(b.net>=a.net?b:a);
    return {client:(($('q-client')||{}).value||'').trim(),age:num('q-ins-age'),sex:(($('q-ins-sex')||{}).value==='2')?'女性':'男性',
      loanWan:loan,years:years,rate:rate,method:qMethod==='equal'?'本息平均攤還':'理財型循環息',monthlyPay:monthlyPay,
      fund:fund.code||fundCode(fund.name),fundName:fund.name||'',currency:fund.currency||'USD',fx:num('q-fx'),
      tool:quickToolLabel(),toolDetail:qTool==='PF65'?'PF65 六年期・繳兩年後減額繳清':'PFK 兩年期',p1:a,p2:b,rec:rec.kind};
  };
  function prepareReport(kind){
    var root=$('print-report-root');
    if(!root){
      root=document.createElement('div');
      root.id='print-report-root';
      document.body.appendChild(root);
    }
    var map={toolA:buildToolAReport,toolB:buildToolBReport,toolD:buildToolDReport,calculator:buildCalculatorReport,quickCalc:buildQuickReport};
    var fn=map[kind]||map[current]||map.toolA;
    var content; preparingReport=true;
    try{content=fn();}finally{preparingReport=false;}
    root.innerHTML='<article class="print-report'+(fn===buildQuickReport?' quick-report formal-proposal':'')+'">'+content+(fn===buildQuickReport?'':'<footer class="print-footer">本報告為初期試算情境，實際核貸成數、融資利率、保費、配息與稅務結果，仍須以金融機構與正式文件為準。</footer>')+'</article>';
    document.body.classList.add('print-report-mode');
  }
  function cleanupReport(){
    document.body.classList.remove('print-report-mode');
  }
  window.GPPropertyPrint={
    prepare:prepareReport,
    print:function(kind){
      prepareReport(kind);
      setTimeout(function(){ window.print(); },80);
    }
  };
  window.addEventListener('afterprint', cleanupReport);

  function copyToClipboard(text){
    if(navigator.clipboard && navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(showToast).catch(function(){fallbackCopy(text)});}else fallbackCopy(text);
  }
  function fallbackCopy(text){var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();showToast();}
  function showToast(){var toast=$('copyToast'); if(!toast) return; toast.classList.add('show'); setTimeout(function(){toast.classList.remove('show')},1600);}
  function calcAll(){if(current==='toolA'||current==='home'||current==='conceptA')calcA(); if(current==='toolB'||current==='home'||current==='conceptB')calcB(); if(current==='toolD'||current==='home'||current==='conceptD')calcD(); if(current==='calculator'||current==='home')calcC(); if(current==='quickCalc'||current==='home')calcQ();}

  var ph=$('portraitHint'), pc=$('portraitClose'); if(pc){pc.onclick=function(){ph&&ph.classList.add('dismissed')}};
  var toast=document.createElement('div'); toast.id='copyToast'; toast.className='copy-toast'; toast.textContent='已成功複製規劃結論至剪貼簿'; document.body.appendChild(toast);
  var ac=$('a-copy-summary'); if(ac){ac.onclick=function(){copyToClipboard('房產現金流OS【房貸減壓方案】\n方案一：活化後月付 '+($('a-p1-d')?$('a-p1-d').textContent:'')+'，每月減壓 '+($('a-p1-relief')?$('a-p1-relief').textContent:'')+'。\n方案二：活化後月付 '+($('a-p2-d')?$('a-p2-d').textContent:'')+'，每月減壓 '+($('a-p2-relief')?$('a-p2-relief').textContent:'')+'。\n結構：'+($('a-judge')?$('a-judge').textContent:''))}}
  var bc=$('b-copy-summary'); if(bc){bc.onclick=function(){copyToClipboard('房產現金流OS【ROUTE B 面談結論】\n判讀：'+$('b-decision').textContent+'\n結論：'+$('b-decision-copy').textContent+'\n規劃：'+$('b-judge').textContent)}}

  var dc=$('d-copy-summary'); if(dc){dc.onclick=function(){copyToClipboard('房產現金流OS【傳承安家】\n方案一月套利：'+(($('d-p1-net')||{}).textContent||'')+'\n方案二第6年月套利：'+(($('d-planned-net')||{}).textContent||'')+'\n方案一投入本金：'+(($('d-p1-invest')||{}).textContent||'')+'\n方案二投入本金：'+(($('d-p2-invest')||{}).textContent||''))}}
  var qc=$('q-copy-summary'); if(qc){qc.onclick=function(){var t=function(id){return (($(id)||{}).textContent||'').trim()}; copyToClipboard('房產月收引擎【快速試算】\n可增貸金額：'+t('q-result-total-loan')+'\n增貸月付：'+t('q-result-total-pay')+'\n方案一 每月淨現金流：'+t('q-p1-netflow')+'\n  '+t('q-p1-conclusion')+'\n方案二 每月淨現金流：'+t('q-p2-netflow')+'\n  '+t('q-p2-conclusion')+'\n判讀：'+t('q-payoff-copy'))}}
  var qt=$('q-copy-table'); if(qt){qt.onclick=function(){copyToClipboard('房產月收引擎【快速試算年度表】\n'+(($('q-table-title')||{}).textContent||'')+'\n'+(($('q-table-summary')||{}).textContent||''))}}

  populateFundSelects(); syncFxFields(); updateDividendNotes(); mountProductSlots();
  toggleMethods(); calcAll(); refreshMarket(); MONTHLY_FUND_SOURCE.startMarketRefresh(refreshMarket);
})();
