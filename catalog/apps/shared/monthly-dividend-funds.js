(function (global) {
  'use strict';

  // rateDate 也是「保底日期」：官方查詢回來的配息日期必須 >= 這裡的日期才會覆蓋 rate。
  // ACE17：聯博已公告 2027/01 起每單位提解 0.7155，先以 2027-01-01 預先套用；
  // 官網出現 2027-01 之後的配息紀錄時，會自動改回即時查詢值。
  var funds = [
    { code: 'DSP5', name: 'DSP5（安聯收益成長 AM 美元）', shortName: '安聯收益成長 AM', rate: 0.055, nav: 8.4184, navDate: '2026-10-09', rateDate: '2026-09-14', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/WFUND/25/DSP5', dynamicRate: true },
    { code: 'NGB1', name: 'NGB1（高盛環球高收益 X 美元）', shortName: '高盛環球高收益 X', rate: 0.51, nav: 35.63, navDate: '2026-10-09', rateDate: '2026-10-01', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/WFUND/32/NGB1', dynamicRate: true },
    { code: 'NGB2', name: 'NGB2（高盛新興市場債 X 美元）', shortName: '高盛新興市場債 X', rate: 0.59, nav: 36, navDate: '2026-10-09', rateDate: '2026-10-01', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/WFUND/32/NGB2', dynamicRate: true },
    { code: 'FBD6', name: 'FBD6（富邦月月興利 VAKT）', shortName: '富邦月月興利 VAKT', rate: 0.0468, nav: 9.118, navDate: '2026-10-07', rateDate: '2026-09-10', currency: 'TWD', url: 'https://invest.fubonlife.com.tw/funds/overview/DIA/45/FBD6', dynamicRate: false },
    { code: 'ACE17', name: 'ACE17（聯博 美國成長 AP 美元）', shortName: '聯博 美國成長 AP', rate: 0.7155, nav: 73.81, navDate: '2026-10-09', rateDate: '2027-01-01', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/WFUND/40/ACE17', dynamicRate: true },
    { code: 'JFP11', name: 'JFP11（JPM 多重收益美元對沖 A 股穩定月配）', shortName: 'JPM 多重收益美元對沖 A 股穩定月配', rate: 0.609, nav: 72.52, navDate: '2026-10-09', rateDate: '2026-10-07', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/WFUND/39/JFP11', dynamicRate: true },
    { code: 'DST3', name: 'DST3（安聯 AI 收益成長 B 美元）', shortName: '安聯 AI 收益成長 B', rate: 0.088, nav: 12.67, navDate: '2026-10-08', rateDate: '2026-09-24', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/FUND/10/DST3', dynamicRate: true },
    { code: 'ACC3', name: 'ACC3（聯博 多元資產收益 AI 美元）', shortName: '聯博 多元資產收益 AI', rate: 0.075, nav: 9.23, navDate: '2026-10-08', rateDate: '2026-09-29', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/FUND/20/ACC3', dynamicRate: true },
    { code: 'SCP6', name: 'SCP6（施羅德環球收益成長 A 美元月配固定 2）', shortName: '施羅德環球收益成長 A 月配', rate: 1.175936, nav: 134.9193, navDate: '2026-10-29', rateDate: '2026-09-23', currency: 'USD', url: 'https://invest.fubonlife.com.tw/funds/overview/WFUND/29/SCP6', dynamicRate: true }
  ];

  function cloneFunds() {
    return funds.map(function (fund) { return Object.assign({}, fund); });
  }

  // Refresh while the calculator stays open, and when returning to its tab.
  function startMarketRefresh(callback) {
    var lastAttempt = Date.now();
    function check() {
      if (document.hidden || Date.now() - lastAttempt < 30 * 60 * 1000) return;
      lastAttempt = Date.now();
      callback();
    }
    global.setInterval(check, 60 * 1000);
    document.addEventListener('visibilitychange', check);
  }

  // ── V系列／UOS 商品切換（月配息計算機、資產加速器、房產現金流共用） ──
  // V系列：扣保費費用後全數投入配息標的。
  // UOS（真鑫富變額壽險，116/1/1 起）：扣保費費用後 5% 配置新臺幣貨幣帳戶（NTD01）扣保險成本，
  //   95% 投入配息標的；此處只計算配息金額差異，保險成本細節請見 UOS 試算頁。
  var PRODUCT_KEY = 'gp_monthly_product_mode';
  var productModes = {
    V: { key: 'V', label: 'V系列', fundRatio: 1, cashRatio: 0 },
    UOS: { key: 'UOS', label: 'UOS', fundRatio: 0.95, cashRatio: 0.05 }
  };
  var toggles = [];

  function getProductMode() {
    try { var v = global.localStorage.getItem(PRODUCT_KEY); return productModes[v] ? v : 'V'; }
    catch (e) { return 'V'; }
  }

  function productInfo(mode) { return productModes[mode || getProductMode()] || productModes.V; }

  function injectToggleStyle() {
    if (document.getElementById('gp-product-toggle-style')) return;
    var st = document.createElement('style');
    st.id = 'gp-product-toggle-style';
    st.textContent =
      '.gp-product-toggle{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:rgba(15,23,42,.06);border:1px solid rgba(15,23,42,.08)}' +
      '.gp-product-toggle button{appearance:none;border:0;background:transparent;padding:7px 16px;border-radius:999px;font:inherit;font-size:13px;font-weight:800;color:#55657a;cursor:pointer;line-height:1.2}' +
      '.gp-product-toggle button.on{background:#1f7fa8;color:#fff;box-shadow:0 4px 12px rgba(31,127,168,.28)}' +
      '.gp-product-note{font-size:12px;line-height:1.6;color:#55657a;margin-top:6px}' +
      '.gp-product-note b{color:#1f7fa8}';
    document.head.appendChild(st);
  }

  function paintToggle(t) {
    var mode = getProductMode();
    Array.prototype.forEach.call(t.el.querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-mode') === mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function setProductMode(mode) {
    if (!productModes[mode]) return;
    try { global.localStorage.setItem(PRODUCT_KEY, mode); } catch (e) {}
    toggles.forEach(function (t) { paintToggle(t); t.onChange(mode); });
  }

  // 在 el 內放入「V系列／UOS」切換按鈕；切換時呼叫 onChange(mode)。選擇會記住並在三個工具間共用。
  function mountProductToggle(el, onChange) {
    if (!el) return;
    injectToggleStyle();
    el.innerHTML = '<div class="gp-product-toggle" role="group" aria-label="商品">' +
      Object.keys(productModes).map(function (k) {
        return '<button type="button" data-mode="' + k + '">' + productModes[k].label + '</button>';
      }).join('') + '</div>';
    var t = { el: el, onChange: onChange || function () {} };
    toggles.push(t);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-mode]');
      if (b) setProductMode(b.getAttribute('data-mode'));
    });
    paintToggle(t);
  }

  global.addEventListener('storage', function (e) {
    if (e.key !== PRODUCT_KEY) return;
    toggles.forEach(function (t) { paintToggle(t); t.onChange(getProductMode()); });
  });

  // UOS 與 V系列 的配息差異說明（monthlyV：V系列 每月配息）
  function productNote(monthlyV, mode) {
    var info = productInfo(mode);
    if (info.key !== 'UOS' || !isFinite(monthlyV)) return '';
    var diff = monthlyV * info.cashRatio;
    return 'UOS：扣保費費用後 <b>' + Math.round(info.cashRatio * 100) + '%</b> 放新臺幣貨幣帳戶扣保險成本，' +
      Math.round(info.fundRatio * 100) + '% 買配息標的；每月配息比 V系列少 <b>NT$ ' +
      Math.round(diff).toLocaleString('zh-TW') + '</b>。';
  }

  global.GP_MONTHLY_DIVIDEND = Object.freeze({
    productModes: productModes,
    getProductMode: getProductMode,
    setProductMode: setProductMode,
    productInfo: productInfo,
    mountProductToggle: mountProductToggle,
    productNote: productNote,
    version: '2026-12-21',
    googleSheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTlWEVTc0tmVbJfFWoKfOIIjmFDeiBKCqQGtgflSfV280ul1EjXP-1UexQORI1dUt0cZsIQnKoQmJgp/pub?gid=971675466&single=true&output=csv',
    fundMarketApi: '/.netlify/functions/fund-market',
    officialCodes: funds.map(function (fund) { return fund.code; }),
    fxRate: 32.3061,
    fxDate: '2026-10-15',
    funds: funds,
    startMarketRefresh: startMarketRefresh,
    cloneFunds: cloneFunds
  });
})(window);
