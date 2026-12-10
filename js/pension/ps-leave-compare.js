/**
 * ps-leave-compare.js — 현재안·2027 휴직안 비교 카드 (LEAVE-002, Notion HISTORY 2026-12-10)
 * 의존: ps-config.js, ps-engine.js (PensionEngine.run / dcBalanceAtRetire / npFormulaMonthly),
 *       ps-selfreliance.js (PensionSelfReliance.evaluate), ps-state.js (PensionState)
 * DOM: #pension-leave-compare 내부만 사용. 설정은 저장하지 않는 계산용 프리셋(현재 설정을 복사해 시점만 바꿈).
 *
 * 두 안 모두 퇴직금 = DC 자동 계산, 국민연금 = 공단 산식으로 맞춰 같은 기준에서 비교한다.
 */

'use strict';

const PensionLeaveCompare = (() => {

  const PRESETS = [
    { key: 'B', label: '현재안', leave: '2029-01', retire: '2031-01' },
    { key: 'C', label: '2027 휴직안', leave: '2027-05', retire: '2029-04' }
  ];
  const AGES = [55, 57, 61, 63, 66];

  function _man(n) {
    if (n == null || isNaN(n)) return '—';
    if (Math.abs(n) >= 1e8) return (n / 1e8).toFixed(2) + '억';
    return (Math.round(n / 1000) / 10).toLocaleString('ko-KR', { maximumFractionDigits: 1 }) + '만';
  }
  function _pct(r) { return (r == null || isNaN(r)) ? '—' : (r * 100).toFixed(0) + '%'; }
  function _monthsBetween(a, b) {
    const [ay, am] = a.split('-').map(Number), [by, bm] = b.split('-').map(Number);
    return (by - ay) * 12 + (bm - am);
  }

  function presetParams(base, preset) {
    const p = JSON.parse(JSON.stringify(base));
    p.leave = Object.assign({}, p.leave, { startYM: preset.leave });
    p.retire = Object.assign({}, p.retire, { ym: preset.retire, severanceMode: 'dc' });
    p.nationalPension = Object.assign({}, p.nationalPension, { calcMode: 'formula' });
    return p;
  }

  function evaluatePreset(base, actual, preset) {
    const p = presetParams(base, preset);
    const r = PensionEngine.run(p, actual || null);
    const acc = (r.forecast?.byAccount?.연금저축?.length ? r.forecast.byAccount : r.plan.byAccount);
    const idx = r.months.indexOf(preset.retire);
    const at = k => (idx >= 0 ? (acc[k]?.[idx] || 0) : 0);
    const pensionAtRetire = at('연금저축') + at('연금저축_비과세원금') + at('IRP1') + at('IRP2');
    const total = r.forecast?.total?.length ? r.forecast.total : r.plan.total;
    const ev = PensionSelfReliance.evaluate(r, p, null);
    const rates = AGES.map(a => {
      const s = PensionSelfReliance.evaluate(r, p, a).selected;
      return s.beforeStart ? null : s.rateFloor;
    });
    const wdStartYM = ev.gap.wdStartYM;
    return {
      preset,
      dc: PensionEngine.dcBalanceAtRetire(p),
      np: PensionEngine.npFormulaMonthly(p),
      pensionAtRetire,
      gapMonths: Math.max(0, _monthsBetween(preset.retire, wdStartYM) - 1),   // 퇴직 다음 달 ~ 인출 시작 전달
      wdStartYM,
      depletionAge: ev.depletion?.pensionTotal?.age ?? null,
      total100: total[total.length - 1],
      rates
    };
  }

  function _row(label, cells, note) {
    return `<tr><th>${label}</th>${cells.map(c => `<td>${c}</td>`).join('')}${note != null ? `<td class="ps-sr-dim">${note}</td>` : ''}</tr>`;
  }

  function render() {
    const el = document.getElementById('pension-leave-compare');
    if (!el || typeof PensionState === 'undefined' || !PensionState.params) return;
    let out;
    try {
      out = PRESETS.map(pr => evaluatePreset(PensionState.params, PensionState.actual, pr));
    } catch (e) {
      console.warn('[PensionLeaveCompare] 계산 실패:', e);
      el.innerHTML = '<div class="ps-card"><div class="ps-card-title">현재안 · 2027 휴직안 비교</div><div class="ps-sr-empty">비교를 계산하지 못했습니다.</div></div>';
      return;
    }
    const [b, c] = out;
    const diff = (x, y) => _man(y - x);
    const rows = [
      _row('휴직 → 퇴직', out.map(o => `${o.preset.leave} → ${o.preset.retire}`), ''),
      _row('퇴직금 (DC 자동)', out.map(o => _man(o.dc)), diff(b.dc, c.dc)),
      _row('퇴직 시 연금계좌 합계', out.map(o => _man(o.pensionAtRetire)), '퇴직월 기준(DC 이전분 포함)'),
      _row('국민연금 월 (현재가치)', out.map(o => _man(o.np)), diff(b.np, c.np)),
      _row('급여·인출 없는 기간', out.map(o => `${o.gapMonths}개월`), `인출 시작 ${b.wdStartYM}`),
      _row('연금계좌 소진 나이', out.map(o => o.depletionAge != null ? `${o.depletionAge}세` : '100세까지 유지'), ''),
      _row('100세 총자산', out.map(o => _man(o.total100)), diff(b.total100, c.total100)),
      ...AGES.map((a, i) => _row(`자립률 ${a}세`, out.map(o => o.rates[i] == null ? '<span class="ps-sr-dim">인출 전</span>' : _pct(o.rates[i])), ''))
    ];
    el.innerHTML = `<div class="ps-card ps-sr-card">
      <div class="ps-card-title">현재안 · 2027 휴직안 비교</div>
      <table class="ps-sr-table">
        <thead><tr><th>항목</th>${out.map(o => `<th>${o.preset.label}</th>`).join('')}<th>차이 · 비고</th></tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>
      <ul class="ps-sr-notes">
        <li>현재 설정을 복사해 휴직·퇴직 시점만 바꾼 계산용 비교입니다(설정은 바뀌지 않음). 두 안 모두 퇴직금은 DC 자동 계산, 국민연금은 공단 산식(휴직 중 50%, 퇴직 후 임의가입 없음)으로 맞췄습니다.</li>
        <li>대출 위로금 일시상환은 각 안의 퇴직월에 적용됩니다. 위로금 수령 자체·휴직급여·보험료 등 가계 현금흐름은 반영하지 않습니다.</li>
        <li>자립률은 최소선(월 기준) 대비, 인출 시작 전 나이는 표시하지 않습니다.</li>
      </ul>
    </div>`;
  }

  function init() {
    if (typeof PensionState !== 'undefined') PensionState.subscribe(() => render());
    render();
  }

  return { init, render, presetParams, evaluatePreset, PRESETS };

})();
