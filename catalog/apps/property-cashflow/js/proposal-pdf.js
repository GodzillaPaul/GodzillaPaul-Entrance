/* ============================================================
   房產現金流計畫書（快速試算提案 PDF，A4 橫式 6 頁）
   資料：app.js 的 window.GPQuickProposalData()
   匯出：pdf-export.js 的 GPPropertyPdf.exportPdf('quickCalc')
   ============================================================ */
(function(){
  'use strict';
  var LOGO='../../../login-assets/icon-512x512.png';
  var PAGE_W=1123, PAGE_H=794;

  function fmt(n){return Math.round(Number(n)||0).toLocaleString('zh-TW');}
  function wan(n){return (Math.round((Number(n)||0)/1000)/10).toLocaleString('zh-TW',{minimumFractionDigits:1,maximumFractionDigits:1});}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function signed(n){var v=Math.round(n);return (v<0?'−':'+')+fmt(Math.abs(v));}
  function today(){var d=new Date();return d.getFullYear()+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+String(d.getDate()).padStart(2,'0');}

  var CSS=
  '#gp-proposal-root{position:fixed;left:0;top:0;z-index:10000;width:'+PAGE_W+'px;background:#FAF8F3;'+
    '--navy:#0B2A45;--navy-2:#123A5C;--ink:#13283F;--muted:#6E7887;--faint:#A3AAB5;--paper:#FAF8F3;--card:#FFFDF8;--line:#E4E0D6;'+
    '--gold:#E9B12E;--gold-deep:#C98A0C;--gold-soft:#F6E3B0;--teal:#1F5E68;--mint:#E6EEEA;--sage:#CFE2D8;--sand:#EFE8DA;--good:#2E7D5B;--bad:#B4532A}'+
  '#gp-proposal-root,#gp-proposal-root *{box-sizing:border-box;margin:0;padding:0;font-feature-settings:normal !important;font-variant-numeric:normal !important;letter-spacing:normal;text-spacing-trim:space-all;animation:none !important;transition:none !important}'+
  '#gp-proposal-root{font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;color:var(--ink)}'+
  '#gp-proposal-root .page{position:relative;width:1123px;height:794px;background:var(--paper);overflow:hidden;display:flex;flex-direction:column}'+
  '#gp-proposal-root .inner{flex:1;display:flex;flex-direction:column;padding:34px 70px 0;position:relative}'+
  '#gp-proposal-root .top{display:flex;justify-content:space-between;align-items:center;height:54px;position:relative;z-index:1}'+
  '#gp-proposal-root .brand{display:flex;align-items:center;gap:12px}'+
  '#gp-proposal-root .brand img{width:54px;height:54px;display:block;border-radius:50%;object-fit:cover}'+
  '#gp-proposal-root .brand-txt{display:flex;flex-direction:column}'+
  '#gp-proposal-root .brand-txt b{font-size:13px;font-weight:700;color:var(--navy);letter-spacing:.2em}'+
  '#gp-proposal-root .brand-txt small{font-size:9.5px;color:var(--muted);letter-spacing:.16em;margin-top:1px}'+
  '#gp-proposal-root .tag{background:var(--sand);color:var(--navy);font-size:12px;padding:7px 18px;border-radius:999px}'+
  '#gp-proposal-root .bignum{position:absolute;right:62px;top:84px;font-size:150px;font-weight:300;color:#ECE8DF;line-height:1;z-index:0}'+
  '#gp-proposal-root .kicker{margin-top:18px;font-size:14px;color:#7E8B86;letter-spacing:.32em;position:relative;z-index:1}'+
  '#gp-proposal-root .title{font-size:44px;font-weight:900;color:var(--navy);line-height:1.3;margin-top:4px;position:relative;z-index:1}'+
  '#gp-proposal-root .title .g{color:var(--gold)}'+
  '#gp-proposal-root .sub{font-size:16px;color:var(--muted);margin-top:6px;position:relative;z-index:1}'+
  '#gp-proposal-root .body{flex:1;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:1}'+
  '#gp-proposal-root .foot{display:flex;justify-content:space-between;border-top:1.5px solid var(--line);margin:0 70px;padding:12px 0 20px;font-size:12px;color:var(--muted)}'+
  '#gp-proposal-root .pill{display:inline-block;align-self:flex-start;background:var(--sage);color:var(--navy);font-size:14px;font-weight:700;padding:5px 16px;border-radius:999px;margin-top:14px;position:relative;z-index:1}'+
  '#gp-proposal-root .hwrap{position:relative;display:inline-block;align-self:flex-start;padding-bottom:16px;margin-top:10px;z-index:1}'+
  '#gp-proposal-root .headline{font-size:50px;line-height:1.22;font-weight:900;color:var(--navy);position:relative;z-index:1}'+
  '#gp-proposal-root .headline .g{color:var(--gold-deep)}'+
  '#gp-proposal-root .swash{position:absolute;left:2%;right:-2%;bottom:2px;height:11px;border-radius:8px;background:var(--gold);transform:rotate(-0.6deg)}'+
  '#gp-proposal-root .band{background:var(--navy);color:#fff;padding:20px 70px 18px}'+
  '#gp-proposal-root .band-main{font-size:30px;font-weight:900;line-height:1.35}'+
  '#gp-proposal-root .band-main .g{color:var(--gold)}'+
  '#gp-proposal-root .band-sub{font-size:11.5px;color:#B9C3D6;margin-top:6px;display:flex;justify-content:space-between}'+
  /* P1 */
  '#gp-proposal-root .p1-grid{flex:1;display:grid;grid-template-columns:.9fr 1.1fr;gap:34px;align-items:center;position:relative;z-index:1}'+
  '#gp-proposal-root .lead{font-size:16px;color:var(--navy-2);line-height:1.85;margin-top:14px}'+
  '#gp-proposal-root .lead span{display:block;white-space:nowrap}'+
  '#gp-proposal-root .lead b{color:var(--navy)}'+
  '#gp-proposal-root .chips{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}'+
  '#gp-proposal-root .chips span{font-size:14px;color:var(--navy-2);border:1.5px solid var(--line);border-radius:999px;padding:5px 15px;background:var(--card)}'+
  '#gp-proposal-root .flow{display:grid;grid-template-columns:1fr 30px 1fr 30px 1fr;align-items:center}'+
  '#gp-proposal-root .flow-item{text-align:center}'+
  '#gp-proposal-root .flow-item svg{width:150px;height:130px;display:block;margin:0 auto 4px}'+
  '#gp-proposal-root .flow-label{font-size:17px;font-weight:900;color:var(--navy);white-space:nowrap}'+
  '#gp-proposal-root .flow-label .g{color:var(--gold-deep)}'+
  '#gp-proposal-root .flow-arrow{color:var(--navy);font-size:24px;font-weight:900;text-align:center;padding-bottom:30px}'+
  '#gp-proposal-root .timeline{position:relative;height:40px;margin:26px 4px 0}'+
  '#gp-proposal-root .timeline .rail{position:absolute;left:0;right:0;top:19px;height:3px;background:var(--navy)}'+
  '#gp-proposal-root .timeline .dot{position:absolute;top:13px;width:15px;height:15px;border-radius:50%;background:var(--navy)}'+
  '#gp-proposal-root .timeline .tpill{position:absolute;top:0;transform:translateX(-50%);background:var(--sage);color:var(--navy);font-size:16px;font-weight:900;padding:6px 22px;border-radius:999px;white-space:nowrap}'+
  '#gp-proposal-root .money-row{display:grid;grid-template-columns:1fr 1fr;margin-top:12px}'+
  '#gp-proposal-root .money{display:flex;align-items:center;gap:14px;padding:4px 4px 0}'+
  '#gp-proposal-root .money+.money{border-left:2px dotted #B8B2A3;padding-left:22px}'+
  '#gp-proposal-root .money svg{width:62px;height:62px;flex:none}'+
  '#gp-proposal-root .money-txt{display:flex;flex-direction:column}'+
  '#gp-proposal-root .money-cap{font-size:15px;font-weight:700;color:var(--navy)}'+
  '#gp-proposal-root .money-num{font-size:38px;font-weight:900;color:var(--gold-deep);line-height:1.15;white-space:nowrap}'+
  '#gp-proposal-root .money-num.neg{color:var(--bad)}'+
  '#gp-proposal-root .money-num small{font-size:17px;color:var(--navy);font-weight:700;margin-left:4px}'+
  /* P2 */
  '#gp-proposal-root .split-bar{display:flex;height:60px;border-radius:12px;overflow:hidden;border:2.5px solid var(--navy);margin-bottom:18px}'+
  '#gp-proposal-root .split-bar>div{display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;white-space:nowrap}'+
  '#gp-proposal-root .split-a{background:var(--navy);color:#fff}'+
  '#gp-proposal-root .split-b{background:var(--gold);color:var(--navy)}'+
  '#gp-proposal-root .pockets{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}'+
  '#gp-proposal-root .pocket{background:var(--card);border:2.5px solid var(--navy);border-radius:16px;padding:16px 20px;display:flex;gap:16px;align-items:center}'+
  '#gp-proposal-root .pocket svg{width:64px;height:64px;flex:none}'+
  '#gp-proposal-root .pocket-txt{display:flex;flex-direction:column}'+
  '#gp-proposal-root .pocket-tag{font-size:13px;font-weight:700;color:var(--muted)}'+
  '#gp-proposal-root .pocket-amt{font-size:32px;font-weight:900;color:var(--navy);line-height:1.2}'+
  '#gp-proposal-root .pocket-amt small{font-size:16px;margin-left:3px}'+
  '#gp-proposal-root .pocket-note{font-size:14px;color:var(--navy-2);line-height:1.6}'+
  '#gp-proposal-root .pocket-note b{color:var(--gold-deep)}'+
  '#gp-proposal-root .eq{display:grid;grid-template-columns:170px 1fr 34px 1fr 34px 1fr 34px 1.2fr;align-items:center;background:var(--card);border-radius:16px;padding:16px 22px;border:1.5px solid var(--line)}'+
  '#gp-proposal-root .eq-title{font-size:17px;font-weight:900;color:var(--navy)}'+
  '#gp-proposal-root .eq-title small{display:block;font-size:12.5px;color:var(--muted);font-weight:400}'+
  '#gp-proposal-root .eq-cell{text-align:center}'+
  '#gp-proposal-root .eq-cap{font-size:13px;color:var(--muted);font-weight:700}'+
  '#gp-proposal-root .eq-num{font-size:30px;font-weight:900;color:var(--navy);white-space:nowrap}'+
  '#gp-proposal-root .eq-num.pos{color:var(--gold-deep);font-size:36px}'+
  '#gp-proposal-root .eq-num.neg{color:var(--bad);font-size:36px}'+
  '#gp-proposal-root .eq-op{text-align:center;font-size:26px;font-weight:900;color:var(--navy)}'+
  /* P3 */
  '#gp-proposal-root .chart-wrap{display:grid;grid-template-columns:1fr 250px;gap:34px;align-items:stretch}'+
  '#gp-proposal-root .chart{position:relative;height:430px}'+
  '#gp-proposal-root .chart svg{position:absolute;left:0;top:0;width:100%;height:100%}'+
  '#gp-proposal-root .ch-l{position:absolute;font-size:12.5px;color:var(--muted);white-space:nowrap}'+
  '#gp-proposal-root .legend{position:absolute;top:0;left:62px;display:flex;gap:26px;font-size:14px;color:var(--navy);font-weight:700}'+
  '#gp-proposal-root .legend span{display:flex;align-items:center;gap:8px}'+
  '#gp-proposal-root .legend i{display:inline-block;width:26px;height:5px;border-radius:3px}'+
  '#gp-proposal-root .callout{position:absolute;background:var(--navy);color:#fff;border-radius:8px;padding:10px 16px;font-size:14px;line-height:1.5;white-space:nowrap}'+
  '#gp-proposal-root .callout b{display:block;color:var(--gold);font-size:18px}'+
  '#gp-proposal-root .side{display:flex;flex-direction:column;justify-content:center;gap:24px;border-left:1.5px solid var(--line);padding-left:30px}'+
  '#gp-proposal-root .side span{display:block;font-size:15px;color:var(--muted)}'+
  '#gp-proposal-root .side b{display:block;font-size:34px;font-weight:700;color:var(--navy);margin-top:2px;white-space:nowrap}'+
  '#gp-proposal-root .side b small{font-size:16px;margin-left:4px;font-weight:500}'+
  '#gp-proposal-root .side .hot b{color:var(--gold)}'+
  /* P4 */
  '#gp-proposal-root .plans{display:grid;grid-template-columns:1fr 1fr .95fr;gap:20px;align-items:stretch}'+
  '#gp-proposal-root .plan{position:relative;background:var(--card);border:2.5px solid var(--navy);border-radius:18px;padding:20px 22px 16px}'+
  '#gp-proposal-root .plan.rec{background:#FFF4D9}'+
  '#gp-proposal-root .plan-badge{position:absolute;top:-14px;right:18px;background:var(--gold);color:var(--navy);font-size:13px;font-weight:900;padding:4px 14px;border-radius:999px}'+
  '#gp-proposal-root .plan-name{font-size:22px;font-weight:900;color:var(--navy)}'+
  '#gp-proposal-root .plan-sub{font-size:13px;color:var(--muted);margin:2px 0 12px}'+
  '#gp-proposal-root .plan-mini{display:flex;height:14px;border-radius:7px;overflow:hidden;border:1.5px solid var(--navy);margin-bottom:10px}'+
  '#gp-proposal-root .plan-mini>div:first-child{background:var(--navy)}'+
  '#gp-proposal-root .plan-mini>div:last-child{background:var(--gold)}'+
  '#gp-proposal-root .plan-row{display:flex;justify-content:space-between;align-items:baseline;padding:7px 0;border-bottom:1.5px dashed var(--line)}'+
  '#gp-proposal-root .plan-row span{font-size:14px;color:var(--navy-2)}'+
  '#gp-proposal-root .plan-row b{font-size:17px;font-weight:900;color:var(--navy);white-space:nowrap}'+
  '#gp-proposal-root .plan-big{margin-top:10px;display:flex;flex-direction:column}'+
  '#gp-proposal-root .plan-big span{font-size:13px;font-weight:700;color:var(--navy-2)}'+
  '#gp-proposal-root .plan-big b{font-size:36px;font-weight:900;color:var(--gold-deep);line-height:1.2;white-space:nowrap}'+
  '#gp-proposal-root .plan-big b small{font-size:16px;color:var(--navy);margin-left:3px}'+
  '#gp-proposal-root .annual{background:var(--card);border-radius:18px;padding:20px 22px;border:1.5px solid var(--line);display:flex;flex-direction:column;justify-content:center;gap:16px}'+
  '#gp-proposal-root .annual h3{font-size:18px;font-weight:900;color:var(--navy)}'+
  '#gp-proposal-root .abar span{display:block;font-size:14px;font-weight:700;color:var(--navy);margin-bottom:6px}'+
  '#gp-proposal-root .abar i{display:block;height:26px;border-radius:7px;background:var(--sage);border:2px solid var(--navy)}'+
  '#gp-proposal-root .abar.hot i{background:var(--gold)}'+
  '#gp-proposal-root .abar b{display:block;font-size:22px;font-weight:900;color:var(--navy);margin-top:4px}'+
  '#gp-proposal-root .annual p{font-size:13px;color:var(--muted);line-height:1.7}'+
  '#gp-proposal-root .annual p b{color:var(--navy)}'+
  /* P5 */
  '#gp-proposal-root .cmp{width:100%;border-collapse:collapse;font-size:17px}'+
  '#gp-proposal-root .cmp th{background:var(--navy);color:#fff;font-weight:700;padding:13px 26px;text-align:right;font-size:17px;letter-spacing:0;text-transform:none}'+
  '#gp-proposal-root .cmp td{font-size:17px}'+
  '#gp-proposal-root .cmp tr.em.big td{font-size:19px}'+
  '#gp-proposal-root .cmp th:first-child{text-align:left}'+
  '#gp-proposal-root .cmp th.t2{background:var(--teal)}'+
  '#gp-proposal-root .cmp th .badge{display:inline-block;background:var(--gold);color:var(--navy);font-size:12px;padding:3px 10px;border-radius:999px;margin-right:10px;vertical-align:2px}'+
  '#gp-proposal-root .cmp td{padding:11px 26px;border-bottom:1.5px solid var(--line);text-align:right;color:var(--ink)}'+
  '#gp-proposal-root .cmp td:first-child{text-align:left}'+
  '#gp-proposal-root .cmp tr.em td{background:var(--mint);font-weight:700;color:var(--navy)}'+
  '#gp-proposal-root .cmp .pos{color:var(--good)}'+
  '#gp-proposal-root .cmp .neg{color:var(--bad)}'+
  '#gp-proposal-root .cmp tr.em.big td{font-size:19px}'+
  '#gp-proposal-root .cmp-note{font-size:13.5px;color:var(--muted);margin-top:14px;line-height:1.8}'+
  /* P6 */
  '#gp-proposal-root .ytables{display:grid;grid-template-columns:477px 477px;gap:29px;align-items:start}'+
  '#gp-proposal-root table{min-width:0}'+
  '#gp-proposal-root .yt{width:477px;max-width:477px;border-collapse:collapse;font-size:12.5px;table-layout:fixed}'+
  '#gp-proposal-root .yt td,#gp-proposal-root .yt th{overflow:hidden}'+
  '#gp-proposal-root .yt th{background:var(--navy);color:#fff;font-weight:500;padding:7px 6px;text-align:right;font-size:11.5px;white-space:nowrap}'+
  '#gp-proposal-root .yt th:first-child{text-align:left}'+
  '#gp-proposal-root .yt td{padding:4.5px 6px;text-align:right;border-bottom:1px solid var(--line);white-space:nowrap}'+
  '#gp-proposal-root .yt td:first-child{text-align:left}'+
  '#gp-proposal-root .yt tr:nth-child(even) td{background:#F3F1EB}'+
  '#gp-proposal-root .yt tr.hot td{background:var(--gold-soft);font-weight:700;color:var(--navy)}'+
  '#gp-proposal-root .yt .neg{color:var(--bad)}'+
  '#gp-proposal-root .yt .pos{color:var(--good)}'+
  '#gp-proposal-root .dense .yt{font-size:11.5px}'+
  '#gp-proposal-root .dense .legal{margin-top:6px}'+
  '#gp-proposal-root .dense .yt td{padding:1.5px 6px}'+
  '#gp-proposal-root .dense .yt th{padding:5px 6px}'+
  '#gp-proposal-root .legal{font-size:11.5px;color:var(--muted);line-height:1.7;margin-top:12px}';

  var ic={
    house:'<svg viewBox="0 0 176 150"><circle cx="88" cy="80" r="62" fill="#CFE2D8"/><rect x="44" y="46" width="88" height="88" rx="4" fill="#FFFDF8" stroke="#0B2A45" stroke-width="4"/><path d="M36 50 L88 18 L140 50" fill="none" stroke="#0B2A45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'+[0,1,2].map(function(r){return [0,1,2].map(function(c){return '<rect x="'+(56+c*24)+'" y="'+(58+r*22)+'" width="16" height="14" rx="2" fill="#E9B12E" stroke="#0B2A45" stroke-width="2.5"/>';}).join('');}).join('')+'<rect x="78" y="112" width="20" height="22" fill="#0B2A45"/><path d="M20 134 H156" stroke="#0B2A45" stroke-width="4" stroke-linecap="round"/></svg>',
    cash:'<svg viewBox="0 0 176 150"><circle cx="88" cy="80" r="62" fill="#F6E3B0"/>'+[0,1,2].map(function(i){return '<rect x="'+(34+i*6)+'" y="'+(92-i*18)+'" width="92" height="40" rx="5" fill="#CFE2D8" stroke="#0B2A45" stroke-width="4"/><circle cx="'+(80+i*6)+'" cy="'+(112-i*18)+'" r="9" fill="none" stroke="#0B2A45" stroke-width="3"/>';}).join('')+'<rect x="76" y="56" width="14" height="40" fill="#E9B12E" stroke="#0B2A45" stroke-width="3"/>'+[0,1,2,3].map(function(i){return '<ellipse cx="140" cy="'+(126-i*11)+'" rx="18" ry="6" fill="#E9B12E" stroke="#0B2A45" stroke-width="3"/>';}).join('')+'<path d="M88 22 V8 M60 30 L52 18 M116 30 L124 18" stroke="#E9B12E" stroke-width="5" stroke-linecap="round"/></svg>',
    growth:'<svg viewBox="0 0 176 150"><circle cx="88" cy="80" r="62" fill="#CFE2D8"/>'+[0,1,2,3,4].map(function(i){return '<rect x="'+(34+i*24)+'" y="'+(112-i*16)+'" width="18" height="'+(22+i*16)+'" rx="3" fill="#FFFDF8" stroke="#0B2A45" stroke-width="3.5"/>';}).join('')+'<path d="M30 104 C 70 92, 110 70, 146 32" fill="none" stroke="#E9B12E" stroke-width="7" stroke-linecap="round"/><path d="M128 30 L148 30 L146 50" fill="none" stroke="#E9B12E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 136 H156" stroke="#0B2A45" stroke-width="4" stroke-linecap="round"/></svg>',
    coins:'<svg viewBox="0 0 76 76">'+[0,1,2].map(function(i){return '<ellipse cx="30" cy="'+(60-i*12)+'" rx="22" ry="8" fill="#E9B12E" stroke="#0B2A45" stroke-width="3"/>';}).join('')+[0,1,2].map(function(i){return '<ellipse cx="52" cy="'+(52-i*12)+'" rx="18" ry="7" fill="#E9B12E" stroke="#0B2A45" stroke-width="3"/>';}).join('')+'</svg>',
    check:'<svg viewBox="0 0 76 76"><rect x="8" y="6" width="44" height="58" rx="6" fill="#FFFDF8" stroke="#0B2A45" stroke-width="3.5"/><path d="M18 22 H42 M18 32 H42 M18 42 H32" stroke="#0B2A45" stroke-width="3.5" stroke-linecap="round"/><circle cx="52" cy="52" r="17" fill="#E9B12E" stroke="#0B2A45" stroke-width="3.5"/><path d="M44 52 L50 58 L61 46" fill="none" stroke="#0B2A45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pig:'<svg viewBox="0 0 72 72"><circle cx="40" cy="12" r="7" fill="#E9B12E" stroke="#0B2A45" stroke-width="3"/><path d="M22 28 L18 18 L30 23" fill="#E9B12E" stroke="#0B2A45" stroke-width="3" stroke-linejoin="round"/><ellipse cx="34" cy="42" rx="24" ry="18" fill="#E9B12E" stroke="#0B2A45" stroke-width="3.5"/><rect x="27" y="25" width="14" height="4" rx="2" fill="#0B2A45"/><ellipse cx="58" cy="42" rx="6" ry="7" fill="#F6E3B0" stroke="#0B2A45" stroke-width="3"/><circle cx="46" cy="36" r="2.6" fill="#0B2A45"/><path d="M20 57 V65 M44 57 V65" stroke="#0B2A45" stroke-width="4.5" stroke-linecap="round"/></svg>',
    shield:'<svg viewBox="0 0 72 72"><path d="M36 6 L62 16 V34 C62 52 50 62 36 68 C22 62 10 52 10 34 V16 Z" fill="#CFE2D8" stroke="#0B2A45" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 50 C 20 40, 22 26, 31 26 C 34 26, 36 29, 36 31 C 36 29, 38 26, 41 26 C 50 26, 52 40, 36 50 Z" fill="#E9B12E" stroke="#0B2A45" stroke-width="3"/></svg>'
  };

  function build(D){
    var name=D.client||'客戶', date=today();
    var rec=D.rec==='p1'?D.p1:D.p2, other=D.rec==='p1'?D.p2:D.p1;
    var recName=D.rec==='p1'?'方案一':'方案二';
    var disclaimer='試算結果非保證，實際依核貸、利率、配息與保單條件而異。';
    function top(){return '<div class="top"><div class="brand"><img src="'+LOGO+'" alt=""><div class="brand-txt"><b>GODZILLAPAUL</b><small>PROPERTY CASHFLOW PLAN</small></div></div><span class="tag">房產現金流計畫書・'+esc(name)+'</span></div>';}
    function bignum(n){return '<div class="bignum">'+String(n).padStart(2,'0')+'</div>';}
    function foot(n){return '<div class="foot"><span>'+esc(name)+'｜'+date+'｜'+disclaimer+'</span><span>PROPERTY CASHFLOW　/　'+String(n).padStart(2,'0')+'</span></div>';}
    function band(main,n){return '<div class="band"><div class="band-main">'+main+'</div><div class="band-sub"><span>'+esc(name)+'｜'+date+'｜'+disclaimer+'</span><span>PROPERTY CASHFLOW　/　'+String(n).padStart(2,'0')+'</span></div></div>';}
    function head(n,kicker,title,sub){return top()+bignum(n)+'<div class="kicker">'+kicker+'</div><h1 class="title">'+title+'</h1>'+(sub?'<p class="sub">'+sub+'</p>':'');}
    function story(n,pill,headline){return top()+bignum(n)+'<span class="pill">'+pill+'</span><div class="hwrap"><h1 class="headline">'+headline+'</h1><span class="swash"></span></div>';}
    function netLabel(v){return v<0?'每月需自付':'付完房貸還多';}
    var loanTxt=fmt(D.loanWan)+'萬';
    var pages=[];

    // 1 封面故事
    var tl=rec.payoff
      ? '<div class="tpill" style="left:25%">前 '+(rec.payoff-1)+' 年</div><div class="tpill" style="left:75%">第 '+rec.payoff+' 年起</div>'
      : '<div class="tpill" style="left:25%">增貸期間</div><div class="tpill" style="left:75%">觀察 '+D.years+' 年</div>';
    var right=rec.payoff
      ? '<div class="money">'+ic.check+'<div class="money-txt"><span class="money-cap">房貸結清，月領</span><span class="money-num">+'+fmt(rec.after)+'<small>元／月</small></span></div></div>'
      : '<div class="money">'+ic.check+'<div class="money-txt"><span class="money-cap">'+D.years+' 年內解約金</span><span class="money-num" style="font-size:30px">尚未覆蓋房貸</span></div></div>';
    pages.push('<section class="page"><div class="inner">'+top()+bignum(1)+
      '<div class="p1-grid"><div><span class="pill">房產現金流計畫書</span>'+
      '<div class="hwrap"><h1 class="headline">房子留著，<br><span class="g">'+loanTxt+'</span><br>先出來工作</h1><span class="swash"></span></div>'+
      '<p class="lead"><span>用房屋增貸 <b>'+fmt(D.loanWan)+' 萬</b>建立月配息現金流，</span><span>'+(rec.payoff?'配息支付房貸，第 '+rec.payoff+' 年以解約金一次結清。':'由配息支付房貸，逐年累積保單價值。')+'</span></p>'+
      '<div class="chips"><span>'+esc(name)+'</span><span>'+D.age+' 歲・'+D.sex+'</span><span>'+date+'</span></div></div>'+
      '<div><div class="flow"><div class="flow-item">'+ic.house+'<div class="flow-label">自住的房子</div></div><div class="flow-arrow">→</div>'+
      '<div class="flow-item">'+ic.cash+'<div class="flow-label">增貸 <span class="g">'+loanTxt+'</span></div></div><div class="flow-arrow">→</div>'+
      '<div class="flow-item">'+ic.growth+'<div class="flow-label">每月現金流</div></div></div>'+
      '<div class="timeline"><div class="rail"></div><div class="dot" style="left:0"></div><div class="dot" style="left:calc(50% - 7px)"></div><div class="dot" style="right:0"></div>'+tl+'</div>'+
      '<div class="money-row"><div class="money">'+ic.coins+'<div class="money-txt"><span class="money-cap">'+netLabel(rec.net)+'</span><span class="money-num'+(rec.net<0?' neg':'')+'">'+signed(rec.net)+'<small>元／月</small></span></div></div>'+right+'</div></div>'+
      '</div></div>'+band('不賣房、不搬家，<span class="g">資產仍然持有。</span>',1)+'</section>');

    // 2 兩個口袋
    var pct=Math.round(rec.investWan/D.loanWan*100)||0;
    var pocket2=rec.kind==='p2'
      ? '支付首年保費；第 2 年保費以月配息保單借款 '+fmt(rec.borrowWan)+' 萬支應。'
      : '預留兩年保費，不使用保單借款。';
    pages.push('<section class="page"><div class="inner">'+story(2,'資金配置','<span class="g">'+loanTxt+'</span>，分兩個口袋工作')+
      '<div class="body"><div class="split-bar"><div class="split-a" style="width:'+pct+'%"><span>月配息 '+pct+'%</span></div><div class="split-b" style="width:'+(100-pct)+'%"><span>分紅保單 '+(100-pct)+'%</span></div></div>'+
      '<div class="pockets"><div class="pocket">'+ic.pig+'<div class="pocket-txt"><span class="pocket-tag">口袋一｜月配息保單</span><span class="pocket-amt">'+fmt(rec.investWan)+'<small>萬</small></span><span class="pocket-note">投入 '+esc(D.fund)+'，每月配息約 <b>'+fmt(rec.income)+' 元</b>，用來支付房貸。</span></div></div>'+
      '<div class="pocket">'+ic.shield+'<div class="pocket-txt"><span class="pocket-tag">口袋二｜分紅保單 '+esc(D.tool)+'</span><span class="pocket-amt">'+fmt(rec.pfkWan)+'<small>萬</small></span><span class="pocket-note">'+pocket2+'</span></div></div></div>'+
      '<div class="eq"><div class="eq-title">每個月的帳<small>'+recName+'・第 2 年起</small></div>'+
      '<div class="eq-cell"><div class="eq-cap">月配息</div><div class="eq-num">'+fmt(rec.income)+'</div></div><div class="eq-op">－</div>'+
      '<div class="eq-cell"><div class="eq-cap">房貸月付</div><div class="eq-num">'+fmt(D.monthlyPay)+'</div></div><div class="eq-op">－</div>'+
      '<div class="eq-cell"><div class="eq-cap">借款利息</div><div class="eq-num">'+fmt(rec.policy)+'</div></div><div class="eq-op">＝</div>'+
      '<div class="eq-cell"><div class="eq-cap">'+(rec.net<0?'每月需自付':'每月還多')+'</div><div class="eq-num '+(rec.net<0?'neg':'pos')+'">'+signed(rec.net)+'</div></div></div>'+
      '</div></div>'+band(rec.net>=0?'配息付房貸，<span class="g">每月還有剩。</span>':'配息支付大部分房貸，<span class="g">每月只需補 '+fmt(-rec.net)+' 元。</span>',2)+'</section>');

    // 3 交叉圖
    var n=rec.balance.length, idx=rec.payoff?rec.payoff-1:-1;
    var maxV=Math.max.apply(null,rec.balance.concat(rec.surr.filter(function(v){return v!=null;})).concat([1]));
    var step=maxV<=400e4?100e4:maxV<=1200e4?250e4:maxV<=3000e4?500e4:1000e4, top_=Math.ceil(maxV/step)*step;
    var W=699,H=430,L=62,R=24,T=40,B=40;
    function x(k){return L+(W-L-R)*(n>1?k/(n-1):0);}
    function y(v){return T+(H-T-B)*(1-v/top_);}
    function seg(arr,c){var out='',cur=[];arr.forEach(function(v,k){if(v==null){if(cur.length)out+=poly(cur,c);cur=[];}else cur.push(x(k).toFixed(1)+','+y(v).toFixed(1));});if(cur.length)out+=poly(cur,c);return out;}
    function poly(pts,c){return '<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';}
    var ticks=[];for(var t=0;t<=top_+1;t+=step)ticks.push(t);
    var grid=ticks.map(function(v){return '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#E4E0D6" stroke-width="1.5"/>';}).join('');
    var ylab=ticks.map(function(v){return '<span class="ch-l" style="left:0;top:'+(y(v)-9)+'px">'+fmt(v/1e4)+' 萬</span>';}).join('');
    var xs=[1];for(var k=5;k<n;k+=5)xs.push(k);if(xs[xs.length-1]!==n)xs.push(n);
    var xlab=xs.map(function(k){return '<span class="ch-l" style="left:'+(x(k-1)-18)+'px;top:'+(H-B+12)+'px">第 '+k+' 年</span>';}).join('');
    var area='',marker='',callout='',side;
    if(idx>=0){
      var cx=x(idx),cy=y(rec.surr[idx]);
      var ok=rec.surr.slice(idx).every(function(v){return v!=null;});
      if(ok)area='<polygon points="'+rec.surr.slice(idx).map(function(v,k){return x(idx+k)+','+y(v);}).join(' ')+' '+rec.balance.slice(idx).reverse().map(function(v,k){return x(n-1-k)+','+y(v);}).join(' ')+'" fill="#F6E3B0" opacity=".7"/>';
      marker='<line x1="'+cx+'" x2="'+cx+'" y1="'+T+'" y2="'+(H-B)+'" stroke="#0B2A45" stroke-width="1.5" stroke-dasharray="5 6"/><circle cx="'+cx+'" cy="'+cy+'" r="10" fill="#E9B12E" stroke="#0B2A45" stroke-width="3.5"/>';
      var cl=cx+18>W-190?cx-200:cx+18;
      callout='<div class="callout" style="left:'+cl+'px;top:'+Math.max(cy-110,30)+'px"><span>第 '+rec.payoff+' 年</span><b>解約即可結清</b></div>';
      side='<div><span>第 '+rec.payoff+' 年剩餘房貸</span><b>'+wan(rec.balance[idx])+'<small>萬</small></b></div><div><span>'+esc(D.tool)+' 解約金</span><b>'+wan(rec.surr[idx])+'<small>萬</small></b></div><div class="hot"><span>結清後每月領（'+recName+'）</span><b>'+fmt(rec.after)+'<small>元</small></b></div>';
    }else{
      var lastS=rec.surr.filter(function(v){return v!=null;}).pop()||0;
      side='<div><span>第 '+n+' 年剩餘房貸</span><b>'+wan(rec.balance[n-1])+'<small>萬</small></b></div><div><span>第 '+n+' 年 '+esc(D.tool)+' 解約金</span><b>'+wan(lastS)+'<small>萬</small></b></div><div class="hot"><span>'+recName+'每月現金流</span><b>'+signed(rec.net)+'<small>元</small></b></div>';
    }
    pages.push('<section class="page"><div class="inner">'+head(3,'PAYOFF POINT',rec.payoff?'第 <span class="g">'+rec.payoff+'</span> 年，解約金追上房貸':'觀察 '+n+' 年，解約金<span class="g">尚未覆蓋</span>房貸',esc(D.tool)+' 解約金與剩餘房貸逐年比較｜金額單位：新臺幣')+
      '<div class="body"><div class="chart-wrap"><div class="chart"><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+grid+area+seg(rec.balance,'#0B2A45')+seg(rec.surr,'#E9B12E')+marker+'</svg>'+
      ylab+xlab+'<div class="legend"><span><i style="background:#0B2A45"></i><em style="font-style:normal">剩餘房貸</em></span><span><i style="background:#E9B12E"></i><em style="font-style:normal">'+esc(D.tool)+' 解約金</em></span></div>'+callout+'</div>'+
      '<div class="side">'+side+'</div></div></div></div>'+foot(3)+'</section>');

    // 4 方案卡片
    function plan(p,title,sub,isRec){
      var a=Math.round(p.investWan/D.loanWan*100)||0;
      return '<div class="plan'+(isRec?' rec':'')+'">'+(isRec?'<span class="plan-badge">建議方案</span>':'')+'<div class="plan-name">'+title+'</div><div class="plan-sub">'+sub+'</div>'+
        '<div class="plan-mini"><div style="width:'+a+'%"></div><div style="width:'+(100-a)+'%"></div></div>'+
        '<div class="plan-row"><span>月配息本金</span><b>'+fmt(p.investWan)+' 萬</b></div>'+
        '<div class="plan-row"><span>分紅保單預算</span><b>'+fmt(p.pfkWan)+' 萬</b></div>'+
        '<div class="plan-row"><span>'+netLabel(p.net)+'</span><b>'+signed(p.net)+' 元</b></div>'+
        '<div class="plan-row"><span>結清年度</span><b>'+(p.payoff?'第 '+p.payoff+' 年':'尚未達成')+'</b></div>'+
        '<div class="plan-big"><span>'+(p.payoff?'結清後每月領':'每月配息')+'</span><b>'+fmt(p.payoff?p.after:p.income)+'<small>元</small></b></div></div>';
    }
    var h4,b4,gap=Math.round(D.p2.after-D.p1.after);
    if(D.p1.payoff&&D.p1.payoff===D.p2.payoff)h4='兩種配置，<span class="g">同樣第 '+D.p1.payoff+' 年</span>結清';
    else if(rec.payoff)h4='兩種配置，<span class="g">'+recName+'第 '+rec.payoff+' 年</span>先結清';
    else h4='兩種配置，<span class="g">每月現金流</span>比較';
    b4=gap>0?'方案二：結清後<span class="g">每月多領 '+fmt(gap)+' 元。</span>':'方案一：<span class="g">不使用保單借款，結構最單純。</span>';
    var maxAfter=Math.max(D.p1.after,D.p2.after,1);
    pages.push('<section class="page"><div class="inner">'+story(4,'方案比較',h4)+
      '<div class="body"><div class="plans">'+plan(D.p1,'方案一｜穩健','60% 配息，40% 預留兩年保費',D.rec==='p1')+plan(D.p2,'方案二｜效率','80% 配息，20% 首年保費',D.rec==='p2')+
      '<div class="annual"><h3>結清後，每年領多少</h3>'+
      '<div class="abar'+(D.rec==='p1'?' hot':'')+'"><span>方案一</span><i style="width:'+(D.p1.after/maxAfter*100).toFixed(1)+'%"></i><b>'+wan(D.p1.after*12)+' 萬／年</b></div>'+
      '<div class="abar'+(D.rec==='p2'?' hot':'')+'"><span>方案二</span><i style="width:'+(D.p2.after/maxAfter*100).toFixed(1)+'%"></i><b>'+wan(D.p2.after*12)+' 萬／年</b></div>'+
      '<p>方案二把更多資金放進月配息'+(gap>0?'，<b>結清後每月多領 '+fmt(gap)+' 元</b>':'')+'；需支付保單借款利息 '+fmt(D.p2.policy)+' 元／月（已扣除）。</p></div></div></div>'+
      '</div>'+band(b4,4)+'</section>');

    // 5 對照表
    function r(l,a,b,cls){return '<tr class="'+(cls||'')+'"><td>'+l+'</td><td>'+a+'</td><td>'+b+'</td></tr>';}
    function money(v,pos){return '<span class="'+(v<0?'neg':'pos')+'">'+(pos?signed(v):fmt(v))+' 元</span>';}
    var p1=D.p1,p2=D.p2;
    var th1=(D.rec==='p1'?'<span class="badge">建議</span>':'')+'方案一｜預留兩年', th2=(D.rec==='p2'?'<span class="badge">建議</span>':'')+'方案二｜首年預留';
    pages.push('<section class="page"><div class="inner">'+head(5,'PLAN COMPARISON','每月收支，<span class="g">並排看清楚</span>',D.method+'｜增貸利率 '+D.rate+'%｜觀察年期 '+D.years+' 年｜金額單位：新臺幣')+
      '<div class="body"><table class="cmp"><thead><tr><th>配置與結果</th><th>'+th1+'</th><th class="t2">'+th2+'</th></tr></thead><tbody>'+
      r('投入月配息本金',fmt(p1.investWan)+' 萬',fmt(p2.investWan)+' 萬')+
      r('分紅保單預算',fmt(p1.pfkWan)+' 萬（兩年）',fmt(p2.pfkWan)+' 萬（首年）')+
      r('預估每月配息',fmt(p1.income)+' 元',fmt(p2.income)+' 元')+
      r('增貸每月還款',fmt(D.monthlyPay)+' 元',fmt(D.monthlyPay)+' 元')+
      r('第 2 年起保單借款月息',fmt(p1.policy)+' 元',fmt(p2.policy)+' 元')+
      r('結清前｜每月收支',money(p1.net,true),money(p2.net,true),'em')+
      r(esc(D.tool)+' 解約金覆蓋房貸',p1.payoff?'第 '+p1.payoff+' 年':'尚未達成',p2.payoff?'第 '+p2.payoff+' 年':'尚未達成','em')+
      r('房貸結清後｜每月可領',p1.payoff?money(p1.after):'尚未結清',p2.payoff?money(p2.after):'尚未結清','em big')+
      '</tbody></table><p class="cmp-note">結清前以第 2 年起計算；方案二結清後仍扣月配息保單借款月息 '+fmt(p2.policy)+' 元。<br>結清年度為本情境中解約金覆蓋房貸的觀察結果，不代表保證結清日期。</p></div></div>'+foot(5)+'</section>');

    // 6 年度明細
    var half=Math.ceil(n/2);
    function tbl(from,to){
      return '<table class="yt"><colgroup><col style="width:17%"><col style="width:23%"><col style="width:23%"><col style="width:14%"><col style="width:23%"></colgroup><thead><tr><th>年度</th><th>剩餘房貸</th><th>'+esc(D.tool)+' 解約金</th><th>覆蓋率</th><th>可結清差額</th></tr></thead><tbody>'+
        rec.balance.slice(from,to).map(function(b,k){var yr=from+k+1,s=rec.surr[from+k];
          if(s==null)return '<tr><td>第 '+yr+' 年</td><td>'+fmt(b)+'</td><td>未列示</td><td>—</td><td>—</td></tr>';
          var d=s-b;return '<tr class="'+(yr===rec.payoff?'hot':'')+'"><td>第 '+yr+' 年</td><td>'+fmt(b)+'</td><td>'+fmt(s)+'</td><td>'+(b>0?Math.round(s/b*100)+'%':'已還清')+'</td><td class="'+(d<0?'neg':'pos')+'">'+signed(d)+'</td></tr>';}).join('')+'</tbody></table>';
    }
    pages.push('<section class="page'+(n>30?' dense':'')+'"><div class="inner">'+head(6,'ANNUAL DETAILS','年度明細','剩餘房貸與 '+esc(D.tool)+' 解約金逐年對照｜金額單位：新臺幣元｜黃底列：首次解約金 ≥ 剩餘房貸')+
      '<div class="body"><div class="ytables">'+tbl(0,half)+tbl(half,n)+'</div>'+
      '<p class="legal">月配息基金 '+esc(D.fundName||D.fund)+' 之配息可能由本金支出，淨值與匯率會變動；分紅保單採最可能紅利情境，紅利為預估值；實際核貸、利率、保費與保單借款條件，以金融機構及保險公司正式文件為準。</p></div></div>'+foot(6)+'</section>');
    return pages;
  }

  function ensureFont(){
    if(document.getElementById('gp-proposal-font'))return;
    var l=document.createElement('link');l.id='gp-proposal-font';l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap';
    document.head.appendChild(l);
  }
  function ensureStyle(){
    if(document.getElementById('gp-proposal-style'))return;
    var s=document.createElement('style');s.id='gp-proposal-style';s.textContent=CSS;document.head.appendChild(s);
  }
  // 產生頁面 DOM，回傳 {root, pages, filename}
  async function prepare(){
    if(typeof window.GPQuickProposalData!=='function')throw new Error('試算資料尚未載入，請重新整理頁面');
    var D=window.GPQuickProposalData();
    ensureFont();ensureStyle();
    var root=document.getElementById('gp-proposal-root');
    if(!root){root=document.createElement('div');root.id='gp-proposal-root';document.body.appendChild(root);}
    root.innerHTML=build(D).join('');
    var text=root.textContent;
    try{await Promise.all(['300','400','500','700','900'].map(function(w){return document.fonts.load(w+' 16px "Noto Sans TC"',text);}));await document.fonts.ready;}catch(e){}
    await Promise.all(Array.prototype.map.call(root.querySelectorAll('img'),function(im){return im.complete?0:new Promise(function(r){im.onload=im.onerror=r;});}));
    var d=new Date(),stamp=d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
    return {root:root,pages:Array.prototype.slice.call(root.querySelectorAll('.page')),filename:'房產現金流計畫書_'+(D.client||'客戶').replace(/[\\/:*?"<>|]/g,'')+'_'+stamp+'.pdf'};
  }
  window.GPProposal={prepare:prepare,build:build,PAGE_W:PAGE_W,PAGE_H:PAGE_H};
})();
