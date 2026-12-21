/* ══════════════════════════════════════
   app.js — UOS 試算頁面：輸入檢核、保額區間與結果呈現
   計算全部交給 uos-engine.js
   ══════════════════════════════════════ */
(function () {
  'use strict';
  const E = window.UOSEngine;
  const $ = id => document.getElementById(id);
  let saTouched = false;
  let lastResult = null;
  let activeScn = 0;
  let activeCash = 0;
  const CASH_COMPARE = [5, 10, 15, 20, 25, 30];

  function fmt(n) { return Math.round(n).toLocaleString('zh-TW'); }
  function pctLabel(r) {
    const v = Math.round(r * 10000) / 100;
    return (v > 0 ? '' : '') + v.toFixed(2) + '%';
  }

  function parseRoc(s) {
    s = String(s || '').replace(/[^0-9]/g, '');
    if (s.length === 6) s = '0' + s;
    if (s.length !== 7) return null;
    const y = +s.slice(0, 3) + 1911, m = +s.slice(3, 5), d = +s.slice(5, 7);
    const dt = new Date(y, m - 1, d);
    if (m < 1 || m > 12 || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return { year: y, month: m, day: d };
  }

  function readInputs() {
    const today = new Date();
    const birth = parseRoc($('bday').value);
    const sex = $('sex').value;
    const ptype = $('ptype').value;
    const premium = Number($('premium').value);
    const rorPct = Number($('ror').value);
    if (!birth) return { error: '生日格式錯誤，請輸入民國生日，例如 690831' };
    if (new Date(birth.year, birth.month - 1, birth.day) > today) return { error: '被保險人尚未出生' };
    const age = E.insureAge(birth, today);
    const realAge = E.fullAge(birth, today);
    const child = realAge < 15;
    return { birth, sex, ptype, premium, rorPct, age, realAge, child };
  }

  function validPremium(inp) {
    const { premium, ptype, child } = inp;
    if (!Number.isFinite(premium) || premium <= 0) return '請輸入躉繳保險費';
    if (!Number.isInteger(premium)) return '保險費須為整數';
    if (premium < E.PREMIUM_MIN) return `保險費最低 ${fmt(E.PREMIUM_MIN)} 元`;
    const cap = child ? E.CHILD_PREMIUM_MAX[ptype] : E.PREMIUM_MAX;
    if (premium > cap) {
      return child
        ? `未滿 15 足歲，${ptype === 'A' ? '甲型' : '乙型'}累計保險費上限 ${fmt(cap)} 元`
        : `累計保險費上限 ${fmt(cap)} 元`;
    }
    return '';
  }

  /* 依目前輸入更新年齡提示與保額區間 */
  function refresh() {
    const inp = readInputs();
    const hint = $('age-hint');
    if (inp.error) { hint.textContent = '格式 YYYMMDD，例如 690831'; setRange(null); return; }
    hint.textContent = `保險年齡 ${inp.age} 歲｜實際 ${inp.realAge} 足歲${inp.child ? '（未滿 15 足歲）' : ''}`;
    $('premium-hint').textContent = inp.child
      ? `未滿 15 足歲：甲型上限 20 萬、乙型上限 30 萬`
      : '最低 20 萬，累計上限 6,000 萬';
    if (inp.age > E.MAX_AGE || validPremium(inp)) { setRange(null); return; }
    const range = E.saRange(inp.premium, inp.age, inp.sex, inp.ptype, inp.child);
    setRange(range, inp);
  }

  function setRange(range, inp) {
    const vals = $('sa-range-vals'), note = $('sa-range-note'), badge = $('sa-badge');
    if (!range) { vals.textContent = '—'; note.textContent = ''; return; }
    vals.innerHTML = `<span class="info-range-val">${fmt(range.min)}</span><span class="info-range-sep">～</span><span class="info-range-val">${fmt(range.max)}</span>`;
    const feeTxt = inp.age >= 65 ? `；65 歲以上已乘 (1−保費費用 ${(E.premiumFeeRate(inp.premium) * 100).toFixed(0)}%)` : '';
    note.textContent = inp.child
      ? `未滿 15 足歲：保額 = 保險費 × ${E.CHILD_MULT[inp.ptype]}`
      : `依投保規則倍數計算${feeTxt}`;
    if (!saTouched) $('sa').value = range.min;
    const cur = Number($('sa').value);
    const ok = Number.isFinite(cur) && cur >= range.min && cur <= range.max;
    badge.className = 'sa-badge' + (ok ? '' : ' warn');
    badge.textContent = !ok ? '超出保額區間'
      : cur === range.min ? '最低基本保額'
      : cur === range.max ? '最高基本保額' : '自訂基本保額';
  }

  function runCalc() {
    const inp = readInputs();
    if (inp.error) return inp;
    const { age, sex, ptype, premium, rorPct, child } = inp;
    if (age > E.MAX_AGE) return { error: `保險年齡 ${age} 歲超過投保上限 ${E.MAX_AGE} 歲` };
    if (!Number.isFinite(rorPct) || rorPct < E.ROR_MIN || rorPct > E.ROR_MAX) {
      return { error: `假設投資報酬率須介於 ${E.ROR_MIN}% ～ ${E.ROR_MAX}%` };
    }
    const pErr = validPremium(inp);
    if (pErr) return { error: pErr };
    const range = E.saRange(premium, age, sex, ptype, child);
    const saRaw = $('sa').value.trim();
    const SA = saRaw === '' ? range.min : Number(saRaw);
    if (!Number.isInteger(SA)) return { error: '基本保額須為整數' };
    if (SA < range.min || SA > range.max) return { error: `基本保額須介於 ${fmt(range.min)} ～ ${fmt(range.max)} 元` };

    const cashPct = Number($('cash-ratio').value);
    if (!Number.isInteger(cashPct) || cashPct < 5 || cashPct > 100) {
      return { error: '新臺幣貨幣帳戶配置比例須為 5%～100% 的整數（每檔最低 5%、以 1% 為單位）' };
    }
    const cashRatePct = Number($('cash-rate').value);
    if (!Number.isFinite(cashRatePct) || cashRatePct < 0 || cashRatePct > 10) {
      return { error: '貨幣帳戶宣告利率須介於 0% ～ 10%' };
    }

    const ror = rorPct / 100;
    const vu15 = $('vu15').value === '1';
    const scns = E.scenarios(ror).map(r => ({ ror: r, rows: E.simulate({ age, sex, ptype, premium, SA, ror: r, vu15 }) }));
    const cashBase = { age, sex, ptype, premium, SA, vu15, cashRate: cashRatePct / 100 };
    const cash = scns.map(s => ({
      ror: s.ror,
      mine: E.simulateCash({ ...cashBase, ror: s.ror, cashRatio: cashPct / 100 }),
      compare: CASH_COMPARE.map(p => ({ pct: p, res: E.simulateCash({ ...cashBase, ror: s.ror, cashRatio: p / 100 }) }))
    }));
    return { inp, SA, range, scns, vu15, cash, cashPct, cashRatePct };
  }

  function renderResults(res) {
    lastResult = res;
    activeScn = 0;
    const { inp, SA, scns } = res;
    const feeRate = E.premiumFeeRate(inp.premium);
    const main = scns[0].rows;
    const y1 = main[0];
    $('info-cards').innerHTML = `
      <div class="metric"><div class="metric-label">保險年齡</div><div class="metric-val">${inp.age} 歲</div></div>
      <div class="metric"><div class="metric-label">型別</div><div class="metric-val sm">${inp.ptype === 'A' ? '甲型 UOSA' : '乙型 UOSB'}</div></div>
      <div class="metric"><div class="metric-label">躉繳保險費</div><div class="metric-val sm">${fmt(inp.premium)}</div></div>
      <div class="metric"><div class="metric-label">保費費用（${(feeRate * 100).toFixed(0)}%）</div><div class="metric-val sm">${fmt(y1.fee)}</div></div>
      <div class="metric"><div class="metric-label">基本保額</div><div class="metric-val sm">${fmt(SA)}</div></div>
      <div class="metric"><div class="metric-label">VU15｜貨幣帳戶</div><div class="metric-val sm">${res.vu15 ? '是' : '否'}｜${res.cashPct}%</div></div>`;

    $('first-year-body').innerHTML = scns.map(s => {
      const r = s.rows[0];
      const cost = r.fee + r.coi;
      return `<tr><td>${pctLabel(s.ror)}</td><td>${fmt(r.premium)}</td><td class="neg">${fmt(cost)}</td><td class="pos">${fmt(r.premium - cost)}</td></tr>`;
    }).join('');

    $('scn-tabs').innerHTML = scns.map((s, i) =>
      `<button type="button" class="scn-tab${i === 0 ? ' active' : ''}" data-i="${i}">報酬率 ${pctLabel(s.ror)}</button>`).join('');
    renderTable();
    renderCash();

    const summary = $('summary');
    summary.style.display = 'block';
    summary.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof animateResults === 'function') animateResults();
  }

  function renderTable() {
    const s = lastResult.scns[activeScn];
    document.querySelectorAll('#scn-tabs .scn-tab').forEach(b => b.classList.toggle('active', +b.dataset.i === activeScn));
    const showSA = lastResult.vu15;
    $('tbl-head').innerHTML = `<tr><th>年度（年齡）</th><th>保險成本</th>${showSA ? '<th>基本保額</th>' : ''}<th>帳戶價值</th><th>身故／完全失能保障</th><th>解約金</th></tr>`;
    $('tbl-body').innerHTML = s.rows.map(r => {
      const yrAge = `${r.yr}<span class="muted">（${r.age}）</span>`;
      if (r.lapsed) {
        return `<tr class="row-lapsed"><td>${yrAge}</td><td colspan="${showSA ? 5 : 4}">帳戶價值不足，保單停止效力（未辦理復效即終止）</td></tr>`;
      }
      return `<tr>
        <td>${yrAge}</td>
        <td class="neg">${fmt(r.coi)}</td>
        ${showSA ? `<td>${fmt(r.sa)}${r.saChanged ? ' <span class="stop-chip" title="VU15 自動調整基本保額">調降</span>' : ''}</td>` : ''}
        <td class="pos">${fmt(r.av)}</td>
        <td>${fmt(r.death)}</td>
        <td>${fmt(r.surrender)}</td>
      </tr>`;
    }).join('');
    renderVU15(s);
    if (typeof animateTableRows === 'function') animateTableRows();
  }

  /* VU15 計算過程：列出每次跨入新比率級距時的計算 */
  function renderVU15(s) {
    const box = $('vu15-box');
    if (!lastResult.vu15) { box.style.display = 'none'; return; }
    const ptype = lastResult.inp.ptype;
    const pct = x => Math.round(x * 100) + '%';
    $('vu15-rule').innerHTML = ptype === 'A'
      ? '甲型：新保額 = 比率 × 帳戶價值（進位），與原保額取<b>較小值</b>。'
      : '乙型：新保額 =（比率 − 1）× 帳戶價值（進位），與原保額取<b>較小值</b>；91 歲起為 0。';
    const list = s.rows.filter(r => r.vuDetail).map(r => r.vuDetail);
    if (!list.length) {
      $('vu15-body').innerHTML = '<tr class="row-visible"><td colspan="4">此情境在保單期間內沒有跨入新的比率級距（或帳戶價值先歸零），保額不調整。</td></tr>';
    } else {
      $('vu15-body').innerHTML = list.map(d => {
        const kept = d.after === d.before;
        const formula = (ptype === 'B' && d.ratio === 1)
          ? '比率 100%，乙型保額歸零'
          : `${d.k} × ${fmt(d.av)} = ${fmt(d.computed)}`;
        const result = kept
          ? `${fmt(d.after)} <span class="stop-chip" title="計算值高於原保額，維持原保額">維持</span>`
          : `<b>${fmt(d.after)}</b> <span class="stop-chip" title="VU15 自動調整基本保額">調降</span>`;
        return `<tr class="row-visible">
          <td>${d.age} 歲<span class="muted">（${pct(d.ratio)}）</span></td>
          <td>${formula}</td>
          <td>${fmt(d.before)}</td>
          <td>${result}</td>
        </tr>`;
      }).join('');
    }
    box.style.display = '';
  }

  /* 新臺幣貨幣帳戶扣保險成本 */
  function coverText(res) {
    const e = res.exhausted;
    const last = res.rows[res.rows.length - 1];
    if (!e) {
      return last.lapsed
        ? { when: `帳戶價值於 ${last.age} 歲歸零前皆足夠`, years: '—', ok: true }
        : { when: `保單期間內足夠（至 ${last.age} 歲）`, years: '全期足夠', ok: true };
    }
    const months = (e.yr - 1) * 12 + (e.mo - 1) - 1;  /* 第 1 個月保險成本由首次投資配置金額扣除 */
    const y = Math.floor(months / 12), m = months % 12;
    return {
      when: `第 ${e.yr} 保單年度第 ${e.mo} 個月（${e.age} 歲）不足`,
      years: `${y} 年${m ? ` ${m} 個月` : ''}`,
      ok: false
    };
  }

  function renderCash() {
    const { cash, cashPct, cashRatePct } = lastResult;
    activeCash = 0;
    const first = cash[0].mine;
    const c0 = coverText(first);
    const paid0 = first.exhausted ? first.rows[first.exhausted.yr - 1].cumCash : first.rows[first.rows.length - 1].cumCash;
    $('cash-lead').innerHTML =
      `貨幣帳戶 <b>${cashPct}%</b>（約 ${fmt(first.cashStart)} 元，利率 ${cashRatePct}%）：以 ${pctLabel(cash[0].ror)} 情境，` +
      (c0.ok ? `<b>全期足以支付保險成本</b>` : `可支付約 <b>${c0.years}</b>，到 <b>${first.exhausted.age} 歲</b>`) +
      `，累計扣 ${fmt(paid0)} 元。`;

    $('cash-ratio-head').innerHTML = `<tr><th>配置比例</th>${cash.map(c => `<th>${pctLabel(c.ror)}</th>`).join('')}</tr>`;
    const pcts = CASH_COMPARE.includes(cashPct) ? CASH_COMPARE : [...CASH_COMPARE, cashPct].sort((a, b) => a - b);
    $('cash-ratio-body').innerHTML = pcts.map(p => {
      const cells = cash.map(c => {
        const hit = c.compare.find(x => x.pct === p);
        const t = coverText(hit ? hit.res : c.mine);
        return `<td class="${t.ok ? 'ok' : ''}">${t.ok ? '足夠' : t.years + `<span class="muted">（${(hit ? hit.res : c.mine).exhausted.age} 歲）</span>`}</td>`;
      }).join('');
      return `<tr class="row-visible${p === cashPct ? ' row-mine' : ''}"><td>${p}%${p === cashPct ? '（目前）' : ''}</td>${cells}</tr>`;
    }).join('');

    $('cash-tabs').innerHTML = cash.map((c, i) =>
      `<button type="button" class="scn-tab${i === 0 ? ' active' : ''}" data-i="${i}">${pctLabel(c.ror)}</button>`).join('');
    renderCashDetail();
  }

  function renderCashDetail() {
    const c = lastResult.cash[activeCash];
    document.querySelectorAll('#cash-tabs .scn-tab').forEach(b => b.classList.toggle('active', +b.dataset.i === activeCash));
    $('cash-detail-body').innerHTML = c.mine.rows.map(r => {
      const yrAge = `${r.yr}<span class="muted">（${r.age}）</span>`;
      if (r.lapsed) return `<tr class="row-visible row-lapsed"><td>${yrAge}</td><td colspan="4">帳戶價值不足，保單停止效力</td></tr>`;
      const fromFund = r.coi - r.fromCash - r.fromAlloc;
      return `<tr class="row-visible"><td>${yrAge}</td><td class="neg">${fmt(r.coi)}</td>
        <td>${fmt(r.fromCash + r.fromAlloc)}</td>
        <td class="${fromFund > 0 ? 'neg' : ''}">${fromFund > 0 ? fmt(fromFund) : '<span class="muted">—</span>'}</td>
        <td>${fmt(r.cash)}</td></tr>`;
    }).join('');
  }

  function calc() {
    const btn = $('calc-btn'), errEl = $('errmsg');
    errEl.style.display = 'none';
    btn.classList.add('loading');
    btn.querySelector('.btn-text').style.display = 'none';
    btn.querySelector('.btn-loading').style.display = '';
    setTimeout(() => {
      const res = runCalc();
      btn.classList.remove('loading');
      btn.querySelector('.btn-text').style.display = '';
      btn.querySelector('.btn-loading').style.display = 'none';
      if (res.error) { errEl.textContent = res.error; errEl.style.display = 'block'; return; }
      renderResults(res);
    }, 250);
  }

  function init() {
    ['bday', 'premium'].forEach(id => $(id).addEventListener('input', () => { saTouched = false; refresh(); }));
    ['sex', 'ptype'].forEach(id => $(id).addEventListener('change', () => { saTouched = false; refresh(); }));
    $('sa').addEventListener('input', () => { saTouched = $('sa').value.trim() !== ''; refresh(); });
    $('calc-btn').addEventListener('click', calc);
    $('scn-tabs').addEventListener('click', e => {
      const b = e.target.closest('.scn-tab');
      if (!b || !lastResult) return;
      activeScn = +b.dataset.i;
      renderTable();
    });
    $('cash-tabs').addEventListener('click', e => {
      const b = e.target.closest('.scn-tab');
      if (!b || !lastResult) return;
      activeCash = +b.dataset.i;
      renderCashDetail();
    });
    refresh();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
