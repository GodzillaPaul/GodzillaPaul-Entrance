/* ══════════════════════════════════════════════════════════════
   uos-engine.js — 富邦人壽真鑫富變額壽險（UOSA／UOSB）試算引擎
   依保單條款、投保規則（115/12/11）與公司 Excel 建議書
   「UOS V1.0-1151211」的「計算內容」逐月公式對齊。
   ══════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  /* ── 費率表（取自建議書 COI／DATA 工作表）──────────────────────
     COI：每月每萬元淨危險保額之保險成本（甲、乙型相同），索引 = 保險年齡 0–110
     MULT：最低／最高基本保額倍數，索引 = 保險年齡 0–80
     ──────────────────────────────────────────────────────────── */
  const COI_M = [0.27,0.16,0.14,0.12,0.1,0.1,0.09,0.09,0.1,0.1,0.1,0.11,0.13,0.15,0.19,0.25,0.28,0.32,0.34,0.36,0.36,0.37,0.38,0.39,0.39,0.41,0.42,0.43,0.45,0.47,0.55,0.58,0.62,0.67,0.73,0.81,0.89,0.97,1.06,1.16,1.27,1.39,1.51,1.64,1.78,2.01,2.17,2.34,2.52,2.71,2.89,3.1,3.32,3.56,3.82,4.22,4.51,4.84,5.19,5.57,6.22,6.67,7.18,7.74,8.37,9.39,10.19,11.12,12.18,13.36,15.42,16.86,18.43,20.14,22.02,23.9,26.17,28.66,31.41,34.4,37.65,41.15,44.93,49.04,53.53,58.46,63.9,69.89,76.25,82.96,90.68,99.6,108.45,118.1,128.61,140.07,152.57,166.19,181.04,197.23,214.87,233.56,252.82,273.28,294.95,317.8,352.52,390.26,427.12,465.49,833.33];
  const COI_F = [0.21,0.12,0.1,0.09,0.08,0.07,0.07,0.07,0.06,0.06,0.06,0.06,0.06,0.07,0.08,0.11,0.12,0.13,0.14,0.15,0.15,0.16,0.16,0.17,0.17,0.2,0.21,0.22,0.23,0.24,0.26,0.28,0.3,0.32,0.34,0.37,0.4,0.43,0.46,0.5,0.55,0.59,0.64,0.69,0.74,0.85,0.91,0.98,1.05,1.13,1.19,1.27,1.37,1.46,1.56,1.8,1.92,2.06,2.22,2.41,2.77,3,3.27,3.57,3.91,4.67,5.12,5.66,6.27,6.97,8.1,9,10.04,11.21,12.54,13.61,15.26,17.12,19.18,21.47,23.99,26.76,29.82,33.22,37.01,41.28,46.09,51.51,57.6,64.4,71.99,80.42,89.76,100.11,111.53,124.14,138.04,153.31,170.05,188.36,208.32,229.99,253.43,278.66,305.67,334.39,374.03,415.61,463.77,516.22,833.33];
  const MULT = {
    A: { M: [[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.1,2],[1.1,2],[1.1,2],[1.1,2],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02]], F: [[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[3,3],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.9,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.6,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.4,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.2,2],[1.1,2],[1.1,2],[1.1,2],[1.1,2],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.1,1.1],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02],[1.02,1.02]] },
    B: { M: [[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.1,1],[0.1,1],[0.1,1],[0.1,1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02]], F: [[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[2,2],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.9,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.6,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.4,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.2,1],[0.1,1],[0.1,1],[0.1,1],[0.1,1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.1,0.1],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02],[0.02,0.02]] }
  };

  const MIN_AGE = 0, MAX_AGE = 80;          // 被保險人投保年齡
  const LAST_INSURE_AGE = 110;              // 保險年齡 110 歲為最後一個保單年度
  const PREMIUM_MIN = 200000;               // 最低保險費 20 萬
  const PREMIUM_MAX = 60000000;             // 累計最高保險費 6,000 萬
  const CHILD_PREMIUM_MAX = { A: 200000, B: 300000 };   // 未滿 15 足歲
  const CHILD_MULT = { A: 3, B: 2 };        // 未滿 15 足歲：保額 = 保險費 × 3（甲）／× 2（乙）
  const SURRENDER_FEE = [0.02, 0.01];       // 解約費用：第 1 年 2%、第 2 年 1%，第 3 年起 0%
  const ROR_MIN = -20, ROR_MAX = 20;
  const SCENARIO_FIXED = 0.02;              // 建議書固定列出 2% 情境

  /* 保費費用率（依單次保險費級距） */
  function premiumFeeRate(p) {
    if (p < 2000000) return 0.05;
    if (p < 5000000) return 0.04;
    if (p < 10000000) return 0.03;
    return 0.02;
  }

  /* Excel ROUND（四捨五入，遠離零） */
  function xround(n, d) {
    const f = Math.pow(10, d || 0);
    const v = Math.abs(n) * f;
    const r = Math.round(v + 1e-9 * Math.max(1, v) * 1e-6);
    return Math.sign(n) * r / f;
  }

  /* 保險年齡（依 Excel：以月份差判斷，滿 6 個月又超過生日日數者進位） */
  function insureAge(birth, today) {
    const ty = today.getFullYear(), tm = today.getMonth() + 1, td = today.getDate();
    const { year: by, month: bm, day: bd } = birth;
    if (tm < bm) {
      const diff = tm + 12 - bm;
      return (diff > 6 || (diff === 6 && td > bd)) ? ty - by : ty - 1 - by;
    }
    const diff = tm - bm;
    return (diff > 6 || (diff === 6 && td > bd)) ? ty - by + 1 : ty - by;
  }

  /* 實際足歲（判斷是否未滿 15 足歲） */
  function fullAge(birth, today) {
    let a = today.getFullYear() - birth.year;
    const tm = today.getMonth() + 1, td = today.getDate();
    if (tm < birth.month || (tm === birth.month && td < birth.day)) a--;
    return a;
  }

  /* 基本保額上下限（投保規則：0–64 歲下限無條件進位、上限無條件捨去；65 歲以上四捨五入） */
  function saRange(premium, age, sex, ptype, child) {
    let lo, hi;
    if (child) { lo = hi = CHILD_MULT[ptype]; }
    else {
      const m = MULT[ptype][sex][age];
      if (!m) return null;
      const adj = age < 65 ? 1 : 1 - premiumFeeRate(premium);
      lo = m[0] * adj; hi = m[1] * adj;
    }
    const rawLo = premium * lo, rawHi = premium * hi;
    if (age < 65) return { min: Math.ceil(xround(rawLo, 6)), max: Math.floor(xround(rawHi, 6)) };
    return { min: xround(rawLo, 0), max: xround(rawHi, 0) };
  }

  /* ── 逐月模擬（對齊建議書「計算內容」工作表）──────────────
     opts: { age, sex:'M'|'F', ptype:'A'|'B', premium, SA, ror }
     躉繳：保險費於第 1 保單月投入；無帳戶管理費。
     回傳每保單年度一列，直到保險年齡 110 歲或帳戶價值歸零。
     ──────────────────────────────────────────────────────── */
  /* 死亡給付對保單帳戶價值之最低比率（建議書 DATA「門檻」） */
  function threshold(age) {
    if (age <= 30) return 1.9;
    if (age <= 40) return 1.6;
    if (age <= 50) return 1.4;
    if (age <= 60) return 1.2;
    if (age <= 70) return 1.1;
    if (age <= 90) return 1.02;
    return 1;
  }

  /* VU15 自動調整基本保額（建議書「計算內容」E／AI 欄）：
     保險年齡跨入新的最低比率級距（31、41、51、61、71、91 歲）的第 1 個月，
     新保額 = MIN(原保額, ROUNDUP(ROUNDDOWN(比率 − 乙型扣 1, 2) × 上月末帳戶價值, 0))，只降不升；
     乙型到 91 歲（比率 100%）保額歸零。 */
  function vu15Adjust(SA, ptype, ageNow, agePrev, Cprev) {
    const X = threshold(ageNow);
    if (X === threshold(agePrev)) {
      return { sa: (ptype === 'B' && X === 1) ? 0 : SA, detail: null };
    }
    const k = Math.floor(xround(X - (ptype === 'B' ? 1 : 0), 10) * 100 + 1e-9) / 100;
    const v = Math.ceil(xround(k * Cprev, 6));
    let sa;
    if (ptype === 'B' && X === 1) sa = 0;
    else sa = v !== 0 ? Math.min(SA, v) : SA;
    return { sa, detail: { age: ageNow, ratio: X, k, av: Cprev, computed: v, before: SA, after: sa } };
  }

  function simulate(opts) {
    const { age, sex, ptype, premium, ror, vu15 = false } = opts;
    let SA = opts.SA;
    const COI = sex === 'M' ? COI_M : COI_F;
    const g = Math.pow(1 + ror, 1 / 12);
    const fee = xround(premium * premiumFeeRate(premium), 0);
    const rows = [];
    let C = 0, cum = 0;

    for (let yr = 1; age + yr - 1 <= LAST_INSURE_AGE; yr++) {
      const W = age + yr - 1;
      const rate = COI[W] / 10000;
      let yPrem = 0, yFee = 0, yCOI = 0;
      const saStart = SA;
      let vuDetail = null;
      for (let mo = 1; mo <= 12; mo++) {
        const first = yr === 1 && mo === 1;
        if (vu15 && !first) {
          const adj = vu15Adjust(SA, ptype, W, mo === 1 ? W - 1 : W, C);
          SA = adj.sa;
          if (adj.detail) vuDetail = adj.detail;
        }
        const P = first ? premium : 0;
        const U = first ? fee : 0;
        const Y = P - U;
        const AC = first ? Math.max(Y, 0) : Math.max(C + Y, 0);
        let Z;
        if (ptype === 'B') Z = SA;
        else Z = first ? SA - (P - U) : Math.max(SA - AC, 0);
        const AB = (!first && AC === 0) ? 0 : xround(Z * rate, 0);
        C = Math.max(xround((AC - AB) * g, 8), 0);
        yPrem += P; yFee += U; yCOI += AB; cum += P;
      }
      const av = xround(C, 0);
      const death = C === 0 ? 0 : xround(ptype === 'A' ? Math.max(C, SA) : SA + C, 0);
      const sRate = yr <= SURRENDER_FEE.length ? SURRENDER_FEE[yr - 1] : 0;
      const surrender = av - xround(av * sRate, 0);
      rows.push({ yr, age: W, premium: yPrem, fee: yFee, coi: yCOI, av, death, surrender, cum, lapsed: C === 0,
        sa: SA, saChanged: SA !== saStart, vuDetail });
      if (C === 0) break;
    }
    return rows;
  }

  /* ── 新臺幣貨幣帳戶扣保險成本試算（兩帳戶分帳） ─────────────────
     依主約第十一條：保險成本優先自新臺幣貨幣帳戶扣除，不足時再自其他投資標的扣除。
     - 首月保險成本自首次投資配置金額扣除後，再依 cashRatio 分配到貨幣帳戶與配息標的。
     - 貨幣帳戶依宣告利率「日單利月複利」，以每月 宣告利率 ÷ 12 近似。
     - 配息標的依情境報酬率成長（若配息全數領出，請以淨值變動率作為報酬率，例如 0% 情境）。
     - 保險成本仍以兩帳戶合計之帳戶價值計算淨危險保額，VU15 亦以合計帳戶價值調整。
     回傳每年的保險成本、由貨幣帳戶支付的金額、年度末兩帳戶餘額，以及貨幣帳戶用盡的時點。 */
  function simulateCash(opts) {
    const { age, sex, ptype, premium, ror, vu15 = false, cashRatio, cashRate } = opts;
    let SA = opts.SA;
    const COI = sex === 'M' ? COI_M : COI_F;
    const g = Math.pow(1 + ror, 1 / 12);
    const gc = 1 + cashRate / 12;
    const fee = xround(premium * premiumFeeRate(premium), 0);
    const rows = [];
    let cash = 0, fund = 0, cumCOI = 0, cumCash = 0, exhausted = null, cashStart = 0, fundStart = 0;

    for (let yr = 1; age + yr - 1 <= LAST_INSURE_AGE; yr++) {
      const W = age + yr - 1;
      const rate = COI[W] / 10000;
      let yCOI = 0, yCash = 0, yAlloc = 0;
      for (let mo = 1; mo <= 12; mo++) {
        const first = yr === 1 && mo === 1;
        const total = cash + fund;
        if (vu15 && !first) SA = vu15Adjust(SA, ptype, W, mo === 1 ? W - 1 : W, total).sa;
        let coi;
        if (first) {
          const net = premium - fee;
          const Z = ptype === 'B' ? SA : SA - net;
          coi = xround(Z * rate, 0);
          yAlloc = coi;
          const rest = Math.max(net - coi, 0);
          cash = xround(rest * cashRatio, 8);
          fund = rest - cash;
          cashStart = xround(cash, 0); fundStart = xround(fund, 0);
        } else {
          if (total <= 0) { cash = 0; fund = 0; coi = 0; }
          else {
            const Z = ptype === 'B' ? SA : Math.max(SA - total, 0);
            coi = xround(Z * rate, 0);
            const fromCash = Math.min(cash, coi);
            cash -= fromCash;
            fund = Math.max(fund - (coi - fromCash), 0);
            yCash += fromCash;
            if (exhausted === null && fromCash < coi) exhausted = { yr, mo, age: W };
          }
        }
        cash = Math.max(xround(cash * gc, 8), 0);
        fund = Math.max(xround(fund * g, 8), 0);
        yCOI += coi;
      }
      cumCOI += yCOI; cumCash += yCash;
      const lapsed = cash + fund <= 0;
      rows.push({ yr, age: W, coi: yCOI, fromAlloc: yAlloc, fromCash: xround(yCash, 0), cash: xround(cash, 0), fund: xround(fund, 0),
        av: xround(cash + fund, 0), sa: SA, cumCOI, cumCash: xround(cumCash, 0), lapsed });
      if (lapsed) break;
    }
    return { rows, exhausted, cashStart, fundStart };
  }

  /* 四種報酬率情境：輸入值、2%、0%、負的輸入值（與建議書相同） */
  function scenarios(ror) {
    const list = [ror, SCENARIO_FIXED, 0, -ror];
    return list;
  }

  global.UOSEngine = Object.freeze({
    version: '2026-12-17',
    COI_M, COI_F, MULT, MIN_AGE, MAX_AGE, LAST_INSURE_AGE,
    PREMIUM_MIN, PREMIUM_MAX, CHILD_PREMIUM_MAX, CHILD_MULT, SURRENDER_FEE, ROR_MIN, ROR_MAX, SCENARIO_FIXED,
    premiumFeeRate, xround, insureAge, fullAge, saRange, threshold, simulate, simulateCash, scenarios
  });
})(typeof window !== 'undefined' ? window : globalThis);
