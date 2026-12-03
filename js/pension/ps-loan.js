/**
 * ps-loan.js — 주택대출 상환 일정 계산 (PS-LOAN-001)
 *
 * 의존: 없음 (순수 계산, DOM·엔진 접근 없음). params.loan / params.retire 만 읽는다.
 * 가정 (Notion HISTORY 2026-12-03 결정):
 *   - 원리금균등. 실행월(startYM) 다음 달부터 매월 상환 (실행 후 36회 = 3년 뒤 같은 월에 36회 상환 완료).
 *   - 위로금 일시상환(prepayAmount)은 퇴직월(retire.ym) 정기 상환 후 한 번 적용.
 *     잔액보다 크면 잔액까지만 상환. 상환 후 잔액은 '기간 유지'(남은 개월 수로 월 상환액 재계산).
 *   - principal <= 0 이면 대출 없음(모든 값 0) = 대출을 반영하지 않은 낙관 데이터.
 * 엔진(ps-engine.js)은 급여·생활비를 모델링하지 않으므로 대출은 연금계좌 잔액에 영향을 주지 않는다.
 * 자립률 분모에도 포함하지 않고 표시용으로만 쓴다 (A안).
 */

'use strict';

const PensionLoan = (() => {

  function _idx(ym) {
    const m = /^(\d{4})-(\d{2})$/.exec(String(ym || ''));
    return m ? parseInt(m[1], 10) * 12 + (parseInt(m[2], 10) - 1) : null;
  }

  function _ym(idx) {
    const y = Math.floor(idx / 12);
    return y + '-' + String((idx % 12) + 1).padStart(2, '0');
  }

  /** 원리금균등 월 상환액 (r: 월 이자율, n: 남은 개월 수) */
  function _pmt(balance, r, n) {
    if (balance <= 0 || n <= 0) return 0;
    if (r === 0) return balance / n;
    return balance * r / (1 - Math.pow(1 + r, -n));
  }

  const _cache = { key: null, value: null };

  /**
   * 상환 일정 계산.
   * @returns {{ active, byYM, endYM, firstPayment, summary }}
   *   byYM[ym] = { payment: 정기 상환액, prepay: 일시상환액, balance: 해당 월 상환 후 잔액 }
   */
  function schedule(params) {
    const L = params?.loan || {};
    const principal = Number(L.principal) || 0;
    const key = JSON.stringify([L, params?.retire?.ym]);
    if (_cache.key === key) return _cache.value;

    const empty = { active: false, byYM: {}, endYM: null, firstPayment: 0, summary: null };
    let out = empty;

    const startIdx = _idx(L.startYM);
    const n = Math.round((Number(L.termYears) || 0) * 12);
    if (principal > 0 && startIdx != null && n > 0) {
      const r = Math.max(0, Number(L.rate) || 0) / 12;
      const prepayAmount = Math.max(0, Number(L.prepayAmount) || 0);
      const prepayIdx = _idx(L.prepayYM || params?.retire?.ym);

      const byYM = {};
      let bal = principal;
      let payment = _pmt(bal, r, n);
      const firstPayment = payment;
      let prepaid = false;
      let endIdx = null;
      let totalInterest = 0;

      for (let k = 1; k <= n && bal > 0.5; k++) {
        const idx = startIdx + k;
        const interest = bal * r;
        const pay = Math.min(payment, bal + interest);
        bal = bal + interest - pay;
        totalInterest += interest;
        let prepay = 0;

        if (!prepaid && prepayAmount > 0 && prepayIdx != null && idx >= prepayIdx) {
          prepaid = true;
          prepay = Math.min(prepayAmount, bal);
          bal -= prepay;
          payment = bal > 0.5 ? _pmt(bal, r, n - k) : 0;   // 기간 유지: 남은 개월 수로 재계산
        }
        if (bal <= 0.5) { bal = 0; endIdx = idx; }
        byYM[_ym(idx)] = { payment: pay, prepay, balance: bal };
      }
      if (endIdx == null) endIdx = startIdx + n;

      out = {
        active: true,
        byYM,
        endYM: _ym(endIdx),
        firstPayment,
        summary: { principal, rate: Number(L.rate) || 0, termYears: Number(L.termYears), startYM: L.startYM, totalInterest }
      };
    }

    _cache.key = key;
    _cache.value = out;
    return out;
  }

  /** 해당 월 정기 상환액 (대출 없음·실행 전·완납 후 = 0) */
  function paymentAt(params, ym) {
    const row = schedule(params).byYM[ym];
    return row ? row.payment : 0;
  }

  /** 해당 월 일시상환(위로금) 금액 */
  function prepayAt(params, ym) {
    const row = schedule(params).byYM[ym];
    return row ? row.prepay : 0;
  }

  /** 해당 월 상환 후 잔액. 실행 전이면 원금, 완납 후면 0, 대출 없음이면 0 */
  function balanceAt(params, ym) {
    const s = schedule(params);
    if (!s.active) return 0;
    const row = s.byYM[ym];
    if (row) return row.balance;
    const idx = _idx(ym);
    const startIdx = _idx(params.loan.startYM);
    if (idx != null && startIdx != null && idx <= startIdx) return Number(params.loan.principal) || 0;
    return 0;
  }

  return { schedule, paymentAt, prepayAt, balanceAt };
})();
