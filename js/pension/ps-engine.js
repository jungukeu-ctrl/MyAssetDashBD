/**
 * ps-engine.js — pension-simulation 계산 엔진 (순수 함수)
 * DOM / Firebase / 전역 state 접근 완전 금지.
 * 모든 입력은 파라미터로 수신, 모든 출력은 반환값으로 전달.
 */

'use strict';

const PensionEngine = (() => {

  // ─── 내부 유틸 ──────────────────────────────────────────────────────────────

  /** 'YYYY-MM' → {y, m} */
  function _parseYM(ym) {
    return { y: parseInt(ym.slice(0, 4)), m: parseInt(ym.slice(5, 7)) };
  }

  /** {y, m} → 'YYYY-MM' */
  function _toYM(y, m) {
    return `${y}-${String(m).padStart(2, '0')}`;
  }

  /** 'YYYY-MM' 범위 배열 생성 */
  function _monthRange(startYM, endYM) {
    const months = [];
    let { y, m } = _parseYM(startYM);
    const { y: ey, m: em } = _parseYM(endYM);
    while (y < ey || (y === ey && m <= em)) {
      months.push(_toYM(y, m));
      m++;
      if (m > 12) { m = 1; y++; }
    }
    return months;
  }

  /** 'YYYY-MM' 비교: a < b */
  function _ymLt(a, b) { return a < b; }
  /**
   * 해당 월에 적용되는 목표 월 인출액 (물가연동 포함, PS-TWOSTAGE-001)
   * phase1Target == null → 기존 monthlyTarget * inflationMultiplier 와 동일.
   * 숫자면 phase2StartAge 해당 월 직전까지 phase1Target, 이후 monthlyTarget.
   */
  function _monthlyTargetAt(ym, params, inflationMultiplier) {
    const w  = params.withdrawal;
    const p1 = w?.phase1Target;
    if (p1 == null) return (w?.monthlyTarget || 0) * inflationMultiplier;
    const phase2YM = psAgeToYM(w.phase2StartAge ?? 61);
    const base = _ymLt(ym, phase2YM) ? p1 : (w.monthlyTarget || 0);
    return base * inflationMultiplier;
  }

  /** 'YYYY-MM' 비교: a <= b */
  function _ymLte(a, b) { return a <= b; }
  /** 'YYYY-MM' 문자열 중 더 늦은 값 */
  function _ymMax(a, b) { return a > b ? a : b; }

  /**
   * VOO-SELL-001 (2026-12-10): intervalWeeks 주마다 1주 매도 — startYM 첫 주를 0주차로 보고
   * 이번 달(경과 k개월, 한 달 = 52/12주)에 들어가는 매도 횟수를 센다.
   *   count(k) = ceil((k+1)·W/iw) − ceil(k·W/iw), W = 52/12
   * 예) 3주 간격: 2, 1, 2, 1, 2, 1, 2, 2, ... → 24개월 35회(월 평균 약 1.44주).
   * (종전 _isVooSellMonth는 3/4.33을 반올림해 매달 1회로 근사했음)
   */
  function _vooSellCount(ym, startYM, intervalWeeks) {
    const { y: sy, m: sm } = _parseYM(startYM);
    const { y, m } = _parseYM(ym);
    const k = (y - sy) * 12 + (m - sm);
    if (k < 0) return 0;
    const per = (52 / 12) / Math.max(1, intervalWeeks || 1);
    const eps = 1e-9;
    return Math.ceil((k + 1) * per - eps) - Math.ceil(k * per - eps);
  }

  /** VOO 1주 원화 가격: 시작 가격(priceKRW, PS_START_YM 직전 스냅샷)에 VOO 수익률을 월 복리로 반영 */
  function _vooPriceAt(ym, params) {
    const { y: sy, m: sm } = _parseYM(PS_START_YM);
    const { y, m } = _parseYM(ym);
    const steps = (y - sy) * 12 + (m - sm) + 1;   // bal.VOO 성장과 같은 횟수(시작월 포함)
    return (params.voo?.priceKRW || 0) * Math.pow(1 + psAnnualToMonthly(params.rates?.VOO || 0), Math.max(0, steps));
  }

  // ─── LEAVE-001: DC 자동 계산 · 국민연금 급여산식 ─────────────────────────────

  function _monthsBetween(a, b) {  // b - a (개월)
    const pa = _parseYM(a), pb = _parseYM(b);
    return (pb.y - pa.y) * 12 + (pb.m - pa.m);
  }
  function _addMonths(ym, n) {
    const { y, m } = _parseYM(ym);
    const t = y * 12 + (m - 1) + n;
    return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`;
  }

  /**
   * 퇴직월 DC 평가액. 전환월 원금에서 시작해 매월 수익률 복리 + 월 적립(연 적립/12).
   * 적립액은 raiseStartYear부터 매년 raiseRate 인상, 휴직 시작월~퇴직월은 leaveRatio만 적립.
   * 퇴직월이 전환월 이전이면 원금 그대로.
   */
  function dcBalanceAtRetire(params) {
    const dc = params.dc || {};
    const retireYM = params.retire?.ym;
    if (!retireYM || !dc.convertYM) return 0;
    const annualRate = dc.rate != null ? dc.rate : (params.rates?.IRP2 || 0);
    const mr = psAnnualToMonthly(annualRate);
    const leaveYM = params.leave?.startYM || null;
    let bal = dc.principal || 0;
    const n = _monthsBetween(dc.convertYM, retireYM);
    for (let i = 1; i <= n; i++) {
      const ym = _addMonths(dc.convertYM, i);
      const yr = _year(ym);
      const raiseYears = Math.max(0, yr - (dc.raiseStartYear || yr) + 1);
      let contrib = (dc.annualContribution || 0) / 12 * Math.pow(1 + (dc.raiseRate || 0), dc.raiseStartYear ? raiseYears : 0);
      if (leaveYM && _ymLte(leaveYM, ym)) contrib *= (dc.leaveRatio ?? 1);
      bal = bal * (1 + mr) + contrib;
    }
    return bal;
  }

  /** 기간별 소득대체 계수 (2007년 이전 1.8, 2008~2025 1.5에서 매년 0.015 감소, 2026년~ 1.29(43%)) */
  function _npCoef(year) {
    if (year <= 2007) return 1.8;
    if (year <= 2025) return 1.5 - 0.015 * (year - 2008);
    return 1.29;
  }

  /**
   * 국민연금 급여산식 근사(현재가치 월액). 공단 예상액(anchorEndYM까지 납부)에 맞춰 과거 소득 합(재평가)을 역산한 뒤,
   * 실제 납부 종료월(min(퇴직월, anchorEndYM))과 휴직 구간(leaveRatio)을 반영해 다시 계산.
   * 월액 = 평균계수 × (A + B) × (1 + 0.05 × (가입월수 − 240) / 12) ÷ 12   (부양가족연금·연기·조기 미반영)
   */
  function npFormulaMonthly(params) {
    const f = params.nationalPension?.formula;
    if (!f) return params.nationalPension?.monthly || 0;
    const histMonths = _monthsBetween(f.histStartYM, f.histEndYM) + 1;
    let histCoefSum = 0;
    for (let i = 0; i < histMonths; i++) histCoefSum += _npCoef(_year(_addMonths(f.histStartYM, i)));
    const leaveYM = params.leave?.startYM || null;
    const pensionFor = (histIncomeSum, endYM, useLeave) => {
      let P = histMonths, inc = histIncomeSum, coefSum = histCoefSum;
      const n = _monthsBetween(f.histEndYM, endYM);
      for (let i = 1; i <= n; i++) {
        const ym = _addMonths(f.histEndYM, i);
        const r = (useLeave && leaveYM && _ymLte(leaveYM, ym)) ? (f.leaveRatio ?? 1) : 1;
        P += 1; inc += f.currentIncome * r; coefSum += _npCoef(_year(ym));
      }
      const B = inc / P, coef = coefSum / P, extra = Math.max(0, P - 240);
      return coef * (f.aValue + B) * (1 + 0.05 * extra / 12) / 12;
    };
    // 과거 소득 합 역산 (이분법) — anchorEndYM까지 휴직 없이 납부 가정 = 공단 예상액
    let lo = 0, hi = histMonths * 50000000;
    for (let it = 0; it < 80; it++) {
      const mid = (lo + hi) / 2;
      if (pensionFor(mid, f.anchorEndYM, false) < f.anchorMonthly) lo = mid; else hi = mid;
    }
    const retireYM = params.retire?.ym || f.anchorEndYM;
    const endYM = _ymLt(retireYM, f.anchorEndYM) ? retireYM : f.anchorEndYM;
    return pensionFor(lo, endYM, true);
  }

  /** 엔진이 실제로 쓸 값으로 파라미터를 해석 (manual 모드면 원본 그대로 반환 → 기존 결과 불변) */
  function resolveParams(params) {
    const dcMode = params.retire?.severanceMode === 'dc';
    const npMode = params.nationalPension?.calcMode === 'formula';
    if (!dcMode && !npMode) return params;
    const p = JSON.parse(JSON.stringify(params));
    if (dcMode) p.retire.severancePay = Math.round(dcBalanceAtRetire(params));
    if (npMode) p.nationalPension.monthly = Math.round(npFormulaMonthly(params));
    return p;
  }

  /** 연도 추출 */
  function _year(ym) { return parseInt(ym.slice(0, 4)); }

  /** PS_START_YM 기준 배열 인덱스 (ps-withdrawal.js _ymToIdx와 동일 로직) */
  function _ymToIdx(ym) {
    const sy = parseInt(PS_START_YM.slice(0, 4));
    const sm = parseInt(PS_START_YM.slice(5, 7));
    const ty = parseInt(ym.slice(0, 4));
    const tm = parseInt(ym.slice(5, 7));
    return (ty - sy) * 12 + (tm - sm);
  }

  /** 'YYYY-MM' → 만 나이 (PS_BIRTH 기준, ps-withdrawal.js _ymToAge와 동일 로직) */
  function _ymToAge(ym) {
    const y = parseInt(ym.slice(0, 4));
    const m = parseInt(ym.slice(5, 7));
    let age = y - PS_BIRTH.year;
    if (m < PS_BIRTH.month) age--;
    return age;
  }

  /** 연금소득세율 (55~69/70~79/80세~, ps-withdrawal.js _taxRate와 동일 로직) */
  function _pensionTaxRateAt(params, ym) {
    const age = _ymToAge(ym);
    if (age >= 80) return params.tax.rate80;
    if (age >= 70) return params.tax.rate7079;
    return params.tax.rate5569;
  }

  // ─── ISA 이체 금액 계산 (외부 공개 — ps-settings.js 재사용) ─────────────────

  /**
   * ISA 이체 가용액 계산
   * @param {object} params        PS_DEFAULT_PARAMS 구조
   * @param {number} paidToISA     해당 시점까지 VOO→ISA 납입 누계 (원)
   * @param {number} prevTransfers 이전 이체 누계 (원)
   * @param {string} transferYM    이체 시점 'YYYY-MM'
   * @param {number} riaBalance    이체 시점 RIA 잔액 (원)
   * @returns {number}             이체 가능액 (원)
   */
  function calcISATransfer(params, paidToISA, prevTransfers, transferYM, riaBalance) {
    const { joinYM, annualLimit } = params.isa;
    const joinYear = _year(joinYM);
    const txYear   = _year(transferYM);
    // 가입 연차 (1년차부터 시작)
    const yearsJoined = txYear - joinYear + 1;
    const cumulativeLimit = yearsJoined * annualLimit;
    const available = Math.max(0, cumulativeLimit - paidToISA - prevTransfers);
    return Math.min(available, Math.max(0, riaBalance));
  }

  /**
   * ISA 이체 시도 대상 월인지 판정 (RIA→ISA, 고정 이벤트 아닌 반복 스케줄)
   * 최초 이체는 startYM에, 이후 매년 repeatMonth월에 반복 (RIA 잔액 0 될 때까지 _stepMonth에서 계속 시도)
   * @param {string} ym           현재 월 'YYYY-MM'
   * @param {string} startYM      최초 이체 가능 시점 'YYYY-MM'
   * @param {number} repeatMonth  최초 이체 이후 매년 반복할 월 (1~12)
   * @returns {boolean}
   */
  function _isIsaTransferMonth(ym, startYM, repeatMonth) {
    if (!startYM || _ymLt(ym, startYM)) return false;
    if (ym === startYM) return true;
    const month = parseInt(ym.slice(5, 7), 10);
    return month === (repeatMonth || 1);
  }

  // ─── RIA 세제혜택 조정 공제율 계산 (외부 공개 — ps-table.js 재사용) ─────────

  /**
   * RIA 외 계좌(연금저축·IRP1·IRP2·ISA·일반계좌) 해외자산 순매수에 따른
   * RIA 최종 양도소득 공제율 계산
   * @param {object} monthlyNetPurchases  { 'YYYY-MM': amount(원) } — 미확인 월은 호출측에서 제외하고 전달
   * @param {object} [riaConfig]          PS_RIA_TAX_BENEFIT 구조 (기본값: PS_RIA_TAX_BENEFIT)
   * @returns {{ weightedTotal: number, adjustRatio: number, finalDeductionRate: number }}
   */
  function calcRiaAdjustedDeduction(monthlyNetPurchases, riaConfig) {
    const cfg = riaConfig || PS_RIA_TAX_BENEFIT;
    const weightedTotal = Object.entries(monthlyNetPurchases || {}).reduce(
      (sum, [ym, amount]) => sum + (Number(amount) || 0) * getRiaWeight(ym),
      0
    );
    const adjustRatio = cfg.saleAmount > 0 ? Math.max(0, 1 - (weightedTotal / cfg.saleAmount)) : 1;
    const finalDeductionRate = cfg.baseDeductionRate * adjustRatio;
    return { weightedTotal, adjustRatio, finalDeductionRate };
  }

  /**
   * RIA 양도차익 기준 예상 양도소득세 계산
   * (RIA 매도대금은 공제율 산정의 분모로만 쓰이고, 세액은 양도차익에 최종공제율을 적용해 계산)
   * @param {object} monthlyNetPurchases  calcRiaAdjustedDeduction와 동일 입력
   * @param {object} [riaConfig]          PS_RIA_TAX_BENEFIT 구조 (기본값: PS_RIA_TAX_BENEFIT)
   * @returns {{ weightedTotal:number, adjustRatio:number, finalDeductionRate:number,
   *             saleAmount:number, gain:number, adjustedBenefitAmount:number, taxableBeforeBasicDeduction:number,
   *             taxBase:number, estimatedTax:number, taxBaseNoRia:number, estimatedTaxNoRia:number, savedTax:number }}
   */
  function calcRiaCapitalGainsTax(monthlyNetPurchases, riaConfig) {
    const cfg = riaConfig || PS_RIA_TAX_BENEFIT;
    const { weightedTotal, adjustRatio, finalDeductionRate } = calcRiaAdjustedDeduction(monthlyNetPurchases, cfg);
    const saleAmount = cfg.saleAmount || 0;
    const gain = cfg.realizedGain || 0;
    const basicDeduction = cfg.basicDeduction ?? 2500000;
    const taxRate = cfg.capitalGainsTaxRate ?? 0.22;

    const adjustedBenefitAmount = gain * finalDeductionRate;
    const taxableBeforeBasicDeduction = gain - adjustedBenefitAmount;
    const taxBase = Math.max(0, taxableBeforeBasicDeduction - basicDeduction);
    const estimatedTax = taxBase * taxRate;

    const taxBaseNoRia = Math.max(0, gain - basicDeduction);
    const estimatedTaxNoRia = taxBaseNoRia * taxRate;

    return {
      weightedTotal, adjustRatio, finalDeductionRate, saleAmount, gain,
      adjustedBenefitAmount, taxableBeforeBasicDeduction, taxBase, estimatedTax,
      taxBaseNoRia, estimatedTaxNoRia, savedTax: estimatedTaxNoRia - estimatedTax
    };
  }

  // ─── 메인 엔진 ──────────────────────────────────────────────────────────────

  /**
   * @param {object} params      PS_DEFAULT_PARAMS 구조
   * @param {object} actualData  {
   *   initialBalances: { 연금저축, IRP1, IRP2, 해외주식, VOO, RIA, ISA },
   *   monthlyActual: { 'YYYY-MM': { 연금저축, IRP1, IRP2, VOO, 해외주식, RIA, ISA } }
   * }
   * @returns {object} result 구조 (PENSION_SIM.md 명세)
   */
  function run(params, actualData) {
    params = resolveParams(params);   // LEAVE-001: DC·국민연금 자동 계산 (manual이면 그대로)
    const ad = actualData || {};
    const init = ad.initialBalances || {};
    const monthlyActual = ad.monthlyActual || {};

    const months = _monthRange(PS_START_YM, PS_END_YM);

    // ── 계좌 잔액 초기화 ──
    // VOO: Firebase eval[]에서 해외주식 계좌 전체만 읽을 수 있어 분리 불가.
    //       params.voo.quantity × priceKRW 로 초기값 계산.
    const vooInit = (params.voo?.quantity || 0) * (params.voo?.priceKRW || 0);
    // O(리얼티인컴): VOO와 동일하게 해외주식 계좌 내 서브셋으로 취급 (§5, ps-engine.js _stepMonth 참고)
    const realtyInit = () => ({
      shares:             params.realty?.shares             || 0,
      monthlyDivPerShare: params.realty?.monthlyDivPerShare  || 0,
      price:              params.realty?.currentPrice        || 0
    });
    let bal = {
      연금저축: init.연금저축 || 0,
      IRP1:     init.IRP1     || 0,
      IRP2:     init.IRP2     || 0,
      해외주식: init.해외주식 || 0,   // VOO·O 포함 해외주식 계좌 전체
      VOO:      vooInit,              // 해외주식 계좌 내 VOO 서브셋
      realty:   realtyInit(),         // 해외주식 계좌 내 O 서브셋 (shares/monthlyDivPerShare/price, USD)
      RIA:      init.RIA      || 0,
      ISA:      init.ISA      || 0
    };

    // ── 누계 추적 ──
    let yearlyPension = 0;   // 연금저축 연간 납입 누계
    let yearlyIRP1    = 0;   // IRP1 연간 납입 누계
    let paidToISA     = 0;   // VOO→ISA 납입 누계 (한도 계산용)
    let prevTransfers = 0;   // ISA 이체 누계

    let currentYear = _year(PS_START_YM);
    let vooExhausted = false;

    // ── result 구조 ──
    const planTotal = [];
    const planByAcct = { 연금저축: [], IRP1: [], IRP2: [], VOO: [], 해외주식: [], RIA: [], ISA: [], 연금저축_비과세원금: [] };
    const planWithdrawalLog = [];

    const forecastTotal = [];
    const forecastByAcct = { 연금저축: [], IRP1: [], IRP2: [], VOO: [], 해외주식: [], RIA: [], ISA: [], 연금저축_비과세원금: [] };
    const forecastWithdrawalLog = [];

    const actualTotal = [];
    const actualByAcct = { 연금저축: [], IRP1: [], IRP2: [], VOO: [], 해외주식: [], RIA: [], ISA: [] };

    const events = [];
    const isaLimitLog = [];

    // ── 월별 계획(plan) 잔액 별도 추적 ──
    // planStartBalances: PS_START_YM 직전 월(2025-12) 역산 고정값.
    // Firebase actualData(initialBalances)로 초기화하면 _stepMonth('2026-01')이
    // 실측 Jan값에 1달 성장을 추가 적용하여 plan[0]이 actual[0]보다 ~260만 높아짐.
    const ps = params.planStartBalances || {};
    let planBal = {
      연금저축: ps.연금저축 || 0,
      IRP1:     ps.IRP1     || 0,
      IRP2:     ps.IRP2     || 0,
      해외주식: ps.해외주식 || 0,
      VOO:      vooInit,
      realty:   realtyInit(),
      RIA:      ps.RIA      || 0,
      ISA:      ps.ISA      || 0,
      연금저축_비과세원금: 0
    };
    let planYearlyPension = 0;
    let planYearlyIRP1    = 0;
    let planPaidToISA     = 0;
    let planPrevTransfers = 0;
    let planCurrentYear   = _year(PS_START_YM);
    let planVooExhausted  = false;
    let planWd             = _wdInitial();

    // ── forecast 잔액 (실적 이후 구간에서 plan 대신 실적 기반 출발) ──
    let fcBal = null;  // 실적 마지막 월 이후 초기화
    let fcYearlyPension = 0;
    let fcYearlyIRP1    = 0;
    let fcPaidToISA     = 0;
    let fcPrevTransfers = 0;
    let fcCurrentYear   = _year(PS_START_YM);
    let fcVooExhausted  = false;
    let fcWd             = _wdInitial();

    const actualKeys = Object.keys(monthlyActual).sort();
    const lastActualYM = actualKeys.length ? actualKeys[actualKeys.length - 1] : null;

    for (let i = 0; i < months.length; i++) {
      const ym = months[i];
      const yr = _year(ym);

      // ── 연도 바뀌면 연간 누계 초기화 ──
      if (yr !== planCurrentYear) {
        planYearlyPension = 0;
        planYearlyIRP1    = 0;
        planCurrentYear   = yr;
      }

      // ── [PLAN] 월별 시뮬레이션 ──
      const planWdLog = _stepMonth(ym, planBal, params, {
        yearlyPension:    planYearlyPension,
        yearlyIRP1:       planYearlyIRP1,
        paidToISA:        planPaidToISA,
        prevTransfers:    planPrevTransfers,
        vooExhausted:     planVooExhausted,
        wd:               planWd,
        isPlan:           true
      }, (patch) => {
        planYearlyPension = patch.yearlyPension;
        planYearlyIRP1    = patch.yearlyIRP1;
        planPaidToISA     = patch.paidToISA;
        planPrevTransfers = patch.prevTransfers;
        planVooExhausted  = patch.vooExhausted;
        planWd            = patch.wd;
      }, isaLimitLog);

      planTotal.push(_sum(planBal));
      Object.keys(planByAcct).forEach(k => planByAcct[k].push(planBal[k]));
      planWithdrawalLog.push(planWdLog);

      // ── [ACTUAL] 실데이터 있으면 채우기 ──
      if (monthlyActual[ym]) {
        const a = monthlyActual[ym];
        actualByAcct.연금저축.push(a.연금저축 ?? null);
        actualByAcct.IRP1.push(a.IRP1       ?? null);
        actualByAcct.IRP2.push(a.IRP2       ?? null);
        actualByAcct.VOO.push(a.VOO         ?? null);
        actualByAcct.해외주식.push(a.해외주식 ?? null);
        actualByAcct.RIA.push(a.RIA         ?? null);
        actualByAcct.ISA.push(a.ISA         ?? null);
        actualTotal.push(
          (a.연금저축 || 0) + (a.IRP1 || 0) + (a.IRP2 || 0) +
          (a.VOO || 0) + (a.해외주식 || 0) + (a.RIA || 0) + (a.ISA || 0)
        );
      } else {
        Object.keys(actualByAcct).forEach(k => actualByAcct[k].push(null));
        actualTotal.push(null);
      }

      // ── [FORECAST] 실적 이후 구간 ──
      if (lastActualYM && _ymLte(ym, lastActualYM)) {
        // 실적 구간: forecast = actual (있으면) 또는 null
        const a = monthlyActual[ym];
        if (a) {
          forecastByAcct.연금저축.push(a.연금저축 ?? null);
          forecastByAcct.IRP1.push(a.IRP1       ?? null);
          forecastByAcct.IRP2.push(a.IRP2       ?? null);
          forecastByAcct.VOO.push(a.VOO         ?? null);
          forecastByAcct.해외주식.push(a.해외주식 ?? null);
          forecastByAcct.RIA.push(a.RIA         ?? null);
          forecastByAcct.ISA.push(a.ISA         ?? null);
          forecastByAcct.연금저축_비과세원금.push(null);
          forecastTotal.push(
            (a.연금저축 || 0) + (a.IRP1 || 0) + (a.IRP2 || 0) +
            (a.VOO || 0) + (a.해외주식 || 0) + (a.RIA || 0) + (a.ISA || 0)
          );
          forecastWithdrawalLog.push(null);
          // 실적 마지막 달 → forecast 초기 잔액 세팅
          if (ym === lastActualYM) {
            fcBal = {
              연금저축: a.연금저축 || 0,
              IRP1:     a.IRP1     || 0,
              IRP2:     a.IRP2     || 0,
              해외주식: a.해외주식 || 0,
              VOO:      planBal.VOO,       // Firebase에서 VOO 분리 불가 → plan 추적값 사용
              realty:   { ...planBal.realty }, // Firebase에서 O 분리 불가 → plan 추적값 사용 (독립 객체로 복사)
              RIA:      a.RIA      || 0,
              ISA:      a.ISA      || 0,
              연금저축_비과세원금: 0
            };
            // RIA 유입 catch-up: 실측 스냅샷이 fundingYM 이후인데도 RIA=0(stale)이면 1회 보정.
            // 실측치가 이미 RIA를 반영했다면(0 아님) 건너뛰어 이중계산 방지.
            if (fcBal.RIA === 0 && params.ria?.fundingYM && params.ria.fundingYM <= lastActualYM) {
              fcBal.RIA += PS_RIA_TAX_BENEFIT.saleAmount;
            }
            fcCurrentYear   = yr;
            fcYearlyPension = 0;
            fcYearlyIRP1    = 0;
          }
        } else {
          Object.keys(forecastByAcct).forEach(k => forecastByAcct[k].push(null));
          forecastTotal.push(null);
          forecastWithdrawalLog.push(null);
        }
      } else {
        // 예측 구간: fcBal 없으면 planBal 복사로 시작
        if (!fcBal) {
          fcBal = { ...planBal, realty: { ...planBal.realty } }; // realty는 중첩 객체 → 얕은 복사로 참조 공유되지 않도록 별도 복사
          fcCurrentYear = planCurrentYear;
          fcYearlyPension = planYearlyPension;
          fcYearlyIRP1    = planYearlyIRP1;
          fcPaidToISA     = planPaidToISA;
          fcPrevTransfers = planPrevTransfers;
          fcVooExhausted  = planVooExhausted;
          fcWd            = { ...planWd };
        }

        if (yr !== fcCurrentYear) {
          fcYearlyPension = 0;
          fcYearlyIRP1    = 0;
          fcCurrentYear   = yr;
        }

        const fcWdLog = _stepMonth(ym, fcBal, params, {
          yearlyPension: fcYearlyPension,
          yearlyIRP1:    fcYearlyIRP1,
          paidToISA:     fcPaidToISA,
          prevTransfers: fcPrevTransfers,
          vooExhausted:  fcVooExhausted,
          wd:            fcWd,
          isPlan:        false
        }, (patch) => {
          fcYearlyPension = patch.yearlyPension;
          fcYearlyIRP1    = patch.yearlyIRP1;
          fcPaidToISA     = patch.paidToISA;
          fcPrevTransfers = patch.prevTransfers;
          fcVooExhausted  = patch.vooExhausted;
          fcWd            = patch.wd;
        }, isaLimitLog);

        forecastTotal.push(_sum(fcBal));
        Object.keys(forecastByAcct).forEach(k => forecastByAcct[k].push(fcBal[k]));
        forecastWithdrawalLog.push(fcWdLog);
      }
    }

    // ── 이벤트 마커 ──
    if (params.retire?.ym) {
      events.push({ ym: params.retire.ym, label: '퇴직', type: 'retire' });
    }
    if (params.voo?.startYM) {
      events.push({ ym: params.voo.startYM, label: 'VOO 매도 시작', type: 'voo' });
    }
    // ISA 이체는 고정 이벤트가 아니라 반복 스케줄이므로, 시뮬레이션 중 실제 발생한
    // 이체 이력(isaLimitLog, plan 트랙 기준)에서 이벤트 마커를 생성한다.
    isaLimitLog
      .filter(e => e.track === 'plan')
      .forEach((e, idx) => {
        events.push({ ym: e.ym, label: `ISA ${idx + 1}차 이체`, type: 'transfer' });
      });
    if (params.nationalPension?.startYM) {
      events.push({ ym: params.nationalPension.startYM, label: '국민연금 수령', type: 'pension' });
    }
    if (params.isaConversion?.maturityYM) {
      events.push({ ym: params.isaConversion.maturityYM, label: 'ISA→연금저축 이전', type: 'isaConversion' });
    }
    if (params.withdrawal?.startAge != null) {
      const wdStartYM = _ymMax(psAgeToYM(params.withdrawal.startAge), params.isaConversion?.maturityYM || '0000-00');
      events.push({ ym: wdStartYM, label: '연금 인출 시작', type: 'withdrawStart' });
    }

    // §13: 사적연금 1,500만원 초과 문턱효과 — 연도별 전체 총액 기준 소급 판정
    // (잔액 계산과 무관한 순수 후처리, cap15m 모드는 ps-withdrawal.js에서 결과 미사용)
    _markExcessYears(planWithdrawalLog, months, params);
    _markExcessYears(forecastWithdrawalLog, months, params);
    _markRealtyAnnual(planWithdrawalLog, months, params);
    _markRealtyAnnual(forecastWithdrawalLog, months, params);
    _markRealtyComprehensiveSettlement(planWithdrawalLog, months, params);
    _markRealtyComprehensiveSettlement(forecastWithdrawalLog, months, params);

    return {
      months,
      plan: { total: planTotal, byAccount: planByAcct, withdrawalLog: planWithdrawalLog },
      forecast: { total: forecastTotal, byAccount: forecastByAcct, withdrawalLog: forecastWithdrawalLog },
      actual: { total: actualTotal, byAccount: actualByAcct },
      events,
      meta: {
        isaLimitLog,
        vooDepletionMonth: null,  // TODO: 추적 추가
        totalTaxCreditByYear: {}
      }
    };
  }

  // ─── 월별 스텝 함수 (내부) ────────────────────────────────────────────────

  /**
   * 1개월 시뮬레이션 스텝 — bal 객체를 직접 변경(mutate)
   * @param {string}   ym       현재 월 'YYYY-MM'
   * @param {object}   bal      잔액 객체 (mutate)
   * @param {object}   params   파라미터
   * @param {object}   state    누계 상태
   * @param {function} setState 누계 상태 업데이트 콜백
   */
  function _stepMonth(ym, bal, params, state, setState, isaLimitLog) {
    let { yearlyPension, yearlyIRP1, paidToISA, prevTransfers, vooExhausted } = state;
    const wd = { ...(state.wd || _wdInitial()) };  // 트랙(plan/forecast)별 독립 mutate

    const rates = params.rates;
    const mr = {
      연금저축: psAnnualToMonthly(rates.연금저축),
      IRP1:     psAnnualToMonthly(rates.IRP1),
      IRP2:     psAnnualToMonthly(rates.IRP2),
      해외주식: psAnnualToMonthly(rates.해외주식),
      RIA:      psAnnualToMonthly(rates.RIA),
      ISA:      psAnnualToMonthly(rates.ISA),
      VOO:      psAnnualToMonthly(rates.VOO)
    };

    // 1. 수익률 적용 (복리)
    bal.연금저축 *= (1 + mr.연금저축);
    bal.연금저축_비과세원금 *= (1 + mr.연금저축);  // §9-3: 인출 시작 전까지 연금저축 수익률로 계속 성장
    bal.IRP1     *= (1 + mr.IRP1);
    bal.IRP2     *= (1 + mr.IRP2);
    // 해외주식: VOO·O(리얼티인컴) 서브셋은 각자 고유 성장률, 나머지는 mr.해외주식 적용
    // O는 shares/price(USD) 상태로 별도 추적하므로, 이번 스텝 시작 시점 원화가치를 나머지(non-VOO/non-realty)
    // 계산에서 제외했다가, §7-5(배당/DRIP)에서 이번 달 변동분만큼 bal.해외주식에 반영한다.
    const realtyFxRate     = params.realty?.fxRate || 1380;
    const priorRealtyKRW   = (bal.realty?.shares || 0) * (bal.realty?.price || 0) * realtyFxRate;
    const nonVoo  = Math.max(0, bal.해외주식 - bal.VOO - priorRealtyKRW);
    bal.VOO       = bal.VOO * (1 + mr.VOO);
    bal.해외주식  = nonVoo  * (1 + mr.해외주식) + bal.VOO + priorRealtyKRW;
    bal.RIA      *= (1 + mr.RIA);
    bal.ISA      *= (1 + mr.ISA);

    // 2. 퇴직금 IRP2 입금 (퇴직 월)
    if (params.retire?.ym === ym) {
      bal.IRP2 += (params.retire.severancePay || 0);
    }

    // 2-1. 해외주식 → RIA 실물이관·매도 확정 (1회성, 기존 PS_RIA_TAX_BENEFIT.saleAmount 재사용)
    // 실물이관은 해외주식 계좌에서 RIA로 자산이 "이동"하는 것이므로 양쪽 다 반영해야 함.
    // planStartBalances.해외주식은 이 유출을 반영하지 않은 원래 전체 잔액이므로 차감 필요
    // (차감 누락 시 4,951만원이 이중으로 존재하게 됨 — RIA-FUNDING-DOUBLECOUNT).
    if (params.ria?.fundingYM === ym) {
      bal.해외주식 -= PS_RIA_TAX_BENEFIT.saleAmount;
      bal.RIA += PS_RIA_TAX_BENEFIT.saleAmount;
    }

    // 3. ISA 이체 처리 (RIA → ISA) — 고정 3회가 아니라 RIA 잔액이 0이 될 때까지 매년 반복.
    // ISA 만기 전환(§6, wd.isaConverted) 이후에는 ISA 계좌 자체가 존재하지 않으므로 중단.
    if (!wd.isaConverted && params.isa?.transferStartYM && bal.RIA > 0 &&
        _isIsaTransferMonth(ym, params.isa.transferStartYM, params.isa.transferRepeatMonth)) {
      const yearsJoined     = _year(ym) - _year(params.isa.joinYM) + 1;
      const cumulativeLimit = yearsJoined * params.isa.annualLimit;
      const available       = Math.max(0, cumulativeLimit - paidToISA - prevTransfers);
      const txAmt = calcISATransfer(params, paidToISA, prevTransfers, ym, bal.RIA);
      if (txAmt > 0) {
        bal.RIA -= txAmt;
        bal.ISA += txAmt;
        prevTransfers += txAmt;
        if (isaLimitLog) {
          isaLimitLog.push({
            ym,
            track: state.isPlan ? 'plan' : 'forecast',
            yearsJoined,
            cumulativeLimit,
            available,
            transferred: txAmt
          });
        }
      }
    }

    // 4. VOO 매도 & 분배
    const vooStartYM = params.voo?.startYM;
    if (!vooExhausted && vooStartYM && _ymLte(vooStartYM, ym)) {
      // VOO-SELL-001: 3주 간격 매도 횟수 × 그 달 주가(VOO 수익률 반영). 남은 평가액보다 많이 팔지 않음.
      const sellCount = _vooSellCount(ym, vooStartYM, params.voo.intervalWeeks);
      if (sellCount > 0 && bal.VOO > 0) {
        const sellAmt = Math.min(sellCount * _vooPriceAt(ym, params), bal.VOO);
        bal.해외주식 -= sellAmt;   // VOO는 해외주식 계좌 서브셋
        bal.VOO      -= sellAmt;

        if (bal.VOO <= 0) vooExhausted = true;

        // 분배
        const isLowSell = sellAmt < 500000;
        let remaining = sellAmt;

        if (!isLowSell) {
          // 정상: 연금저축 25만 고정 → IRP1 25만 고정 → 나머지 ISA
          const toPension = Math.min(PS_VOO_DIST.pensionFixed, _pensionRoom(yearlyPension));
          const addPension = Math.min(toPension, remaining);
          bal.연금저축  += addPension;
          yearlyPension += addPension;
          remaining     -= addPension;

          const toIRP1 = Math.min(PS_VOO_DIST.irp1Fixed, _irp1Room(yearlyIRP1));
          const addIRP1 = Math.min(toIRP1, remaining);
          bal.IRP1    += addIRP1;
          yearlyIRP1  += addIRP1;
          remaining   -= addIRP1;
          paidToISA   += remaining;

          // ISA 만기 이후(§7-6, wd.isaConverted)에는 ISA 계좌가 종료되어 3순위 배분분을
          // 해외주식(일반 과세) 계좌로 대체 귀속 — 원래 VOO도 해외주식 계좌 서브셋이므로 자연스러운 귀속처
          if (wd.isaConverted) {
            bal.해외주식 += remaining;
            wd.isaPostMaturityVooRedirect = (wd.isaPostMaturityVooRedirect || 0) + remaining;
          } else {
            bal.ISA += remaining;
          }
        } else {
          // 급락: 연금저축 우선 → IRP1 → ISA
          const toPension = Math.min(_pensionRoom(yearlyPension), remaining);
          bal.연금저축  += toPension;
          yearlyPension += toPension;
          remaining     -= toPension;

          const toIRP1 = Math.min(_irp1Room(yearlyIRP1), remaining);
          bal.IRP1    += toIRP1;
          yearlyIRP1  += toIRP1;
          remaining   -= toIRP1;
          paidToISA   += remaining;

          if (wd.isaConverted) {
            bal.해외주식 += remaining;
            wd.isaPostMaturityVooRedirect = (wd.isaPostMaturityVooRedirect || 0) + remaining;
          } else {
            bal.ISA += remaining;
          }
        }
      }
    }

    // 5. 연금저축 기본 납입 (급여, 100만/월) — 퇴직(§9-1) 전까지 VOO 매도 기간에도 계속 (CALC-BASE-001, 2026-12-10)
    //    VOO 분배(§4)가 먼저 연금저축 25만을 채우므로 정상 매도월 합계 125만 × 12 = 1,500만(연금저축 한도)이고,
    //    IRP1 25만 × 12 = 300만과 합쳐 연 1,800만원 상한을 넘지 않음. 한도는 _pensionRoom()으로 계속 캡.
    //    휴직 시작~퇴직월은 pension.leaveBaseMonthly(설정 시)로 대체 (LEAVE-004, 2026-12-10 — 휴직 중 급여 50%)
    if (_ymLte(ym, params.retire?.ym || '9999-12')) {
      const leaveYM5 = params.leave?.startYM || null;
      const leaveBase = params.pension.leaveBaseMonthly;
      const onLeave = leaveYM5 && _ymLte(leaveYM5, ym) && leaveBase != null && isFinite(leaveBase);
      const base = onLeave ? Math.max(0, leaveBase) : (params.pension.baseMonthly || 0);
      const addBase = Math.min(base, _pensionRoom(yearlyPension));
      bal.연금저축  += addBase;
      yearlyPension += addBase;
    }

    // 6. ISA → 연금저축 이전 (§9-3, 1회성) — ISA 만기 시점, "비과세원금" 버킷으로 분리 추적
    const maturityYM = params.isaConversion?.maturityYM;
    if (!wd.isaConverted && maturityYM && _ymLte(maturityYM, ym)) {
      // §9-3-A (CALC-ISA-001): 추가 세액공제 받는 몫(전환액 10%, 최대 300만원)은 과세분(연금저축)으로,
      // 나머지만 비과세원금 버킷으로. 전환 입금은 연 납입한도(yearlyPension)와 별개라 한도에 넣지 않음.
      const isaAmt      = Math.max(0, bal.ISA);
      const creditRate  = params.isaConversion?.creditRate ?? 0.10;
      const creditCap   = params.isaConversion?.creditCap  ?? 3000000;
      const taxedPart   = Math.min(isaAmt * creditRate, creditCap);
      bal.연금저축          += taxedPart;
      bal.연금저축_비과세원금 += bal.ISA - taxedPart;
      bal.ISA = 0;
      wd.isaConverted = true;
      // ISA 만기 시점에도 RIA 잔액이 남아있으면 자동 재가입/가속 이체 없이 경고만 기록 (ps-withdrawal.js에서 표시)
      if (bal.RIA > 0) {
        wd.isaMaturityRiaRemaining = bal.RIA;
      }
    }

    // 7. 인출 차감 (§9-2, §9-6, §9-9)
    // 물가연동(실질가치 고정, PENSION_WITHDRAWAL.md §6): 인출/수령 목표액을
    // PS_START_YM(2026) 기준 경과연수만큼 매년 물가상승률로 복리 증액.
    const inflationMultiplier = Math.pow(
      1 + (params.inflation?.annualRate || 0),
      Math.max(0, _year(ym) - _year(PS_START_YM))
    );

    const withdrawal = {
      taxFree: 0, taxed: 0, taxedShortfall: 0, taxedExpansion: 0, irp1: 0, irp2: 0, nationalPension: 0,
      pensionLimitHit: false, irp1LimitHit: false, irp2LimitHit: false,
      overseasSale: 0, overseasSaleTax: 0
    };

    const withdrawStartYM = _ymMax(
      psAgeToYM(params.withdrawal?.startAge ?? 61),
      maturityYM || '0000-00'
    );
    const npStartYM  = params.nationalPension?.startYM || '9999-12';
    const irp2StartYM = psAgeToYM(params.irp2?.withdrawalStartAge ?? 70);
    // IRP2 연금수령연차는 실제 인출개시(70세)와 별개로 퇴직 이듬해 1월부터 카운트 (§9-4)
    const irp2ReceiptStartYM = params.retire?.ym ? _toYM(_year(params.retire.ym) + 1, 1) : irp2StartYM;

    // 7-0. 삼성생명 (구)개인연금 (OLDPEN-001) — 계좌 잔액 미차감 외부 소득, 비과세. payoutType 'none'이면 0.
    const oldPensionMonthly = _oldPensionAt(ym, params);
    withdrawal.oldPension = oldPensionMonthly;

    // 7-1. 연금저축 (비과세원금 우선 → 과세분, §9-9 계좌 자체 한도 병행 적용)
    if (_ymLte(withdrawStartYM, ym)) {
      const yr = _year(ym);
      if (yr !== wd.pensionLimitYear) {
        const receiptYear = yr - _year(withdrawStartYM) + 1;
        wd.pensionLimitAmt      = _receiptLimit(bal.연금저축 + bal.연금저축_비과세원금, receiptYear);
        wd.pensionLimitYear     = yr;
        wd.pensionWithdrawnYear = 0;
        wd.taxedWithdrawnYear   = 0;
      }

      const target = _monthlyTargetAt(ym, params, inflationMultiplier);
      const room9_9 = Math.max(0, wd.pensionLimitAmt - wd.pensionWithdrawnYear);

      if (bal.연금저축_비과세원금 > 0) {
        // 비과세원금 버킷: 1,500만원 캡 무관(§9-6), 단 연금수령한도(§9-9)는 계좌 공통 적용
        const want = Math.min(target, bal.연금저축_비과세원금);
        const draw = Math.min(want, room9_9);
        bal.연금저축_비과세원금 -= draw;
        wd.pensionWithdrawnYear += draw;
        withdrawal.taxFree = draw;
        withdrawal.pensionLimitHit = draw < want;
      } else {
        // 과세분: excessMode==='cap15m' 또는 'cap15m_thenExpand'(기본값, §13 신규, IRP1·IRP2
        // 소진 전까지는 cap15m과 동일해야 함)일 때만 연 1,500만원(월 125만원) 상한(§9-6/9-7)
        // 적용. 그 외 모드(separate16_5/comprehensive)는 하드캡 해제하고 target 그대로 인출
        // 허용 — §9-9 연금수령한도(room9_9)는 모드 무관 항상 적용 (§13).
        // cap15m_thenExpand의 캡 초과 확장 인출은 §7-4b(아래, IRP1·IRP2 실제 소진 확인 후)에서
        // 별도로 처리한다 — 여기서 하드캡을 풀면 안 됨.
        // fallback 'cap15m'은 excessMode 미지정(구버전 호출 등) 시 안전한 하드캡 유지용 —
        // PS_DEFAULT_PARAMS의 실제 기본값(cap15m_thenExpand)과는 별개.
        const excessMode = params.withdrawal?.excessMode || 'cap15m';
        let want;
        if (excessMode === 'cap15m' || excessMode === 'cap15m_thenExpand') {
          const annualCap     = params.tax?.separateTaxThreshold || 15000000;
          const monthlyCap    = annualCap / 12;
          const taxedRoomYear = Math.max(0, annualCap - wd.taxedWithdrawnYear);
          want = Math.min(target, monthlyCap, bal.연금저축, taxedRoomYear);
        } else {
          want = Math.min(target, bal.연금저축);
        }
        const draw = Math.min(want, room9_9);
        bal.연금저축 -= draw;
        wd.taxedWithdrawnYear   += draw;
        wd.pensionWithdrawnYear += draw;
        withdrawal.taxed = draw;
        withdrawal.taxedShortfall = Math.max(0, target - draw);
        withdrawal.pensionLimitHit = draw < want;
      }
    }

    // 7-2. IRP (국민연금 개시 후에만, §9-2) — IRP1 우선 → 부족분 IRP2 (PS-IRPGAP-001, 2026-12-03 확정)
    // 국민연금 개시 후 IRP는 고정 목표가 아니라 "부족분까지만" 인출한다 (로직 문서 §9-2-A).
    //   부족분(irpGap) = 목표 월 인출액(물가 반영) − (연금저축 인출액 + 국민연금(세전) + O 배당 현금(세후, 현금 사용 중일 때만))
    // 종전에는 irp2MonthlyTarget(150만원×물가) 고정 목표를 쓰고 11년차(irpUnlockYear) 이후에만 부족분 방식이었으나
    // 두 파라미터는 더 이상 인출 계산에 쓰이지 않는다(설정값은 하위호환용으로 유지).
    // IRP1·IRP2 각 계좌의 연금수령한도(§9-9)는 그대로 적용. IRP2는 IRP1이 채우고 남은 부족분만 인출.
    if (_ymLte(npStartYM, ym)) {
      const yr = _year(ym);

      // O 배당 현금 추정: §7-5 현금 구간 조건과 동일(재투자 중단 상태 또는 현금 사용 시작월 도달)을 이 시점 상태로 판정.
      // §7-5가 이 블록 뒤에 실행되므로 이번 달에 IRP 소진으로 전환되는 경우는 다음 달부터 반영(1개월 지연).
      let oCashEst = 0;
      {
        const cashAge = params.realty?.cashUseStartAge;
        const oCashNow = wd.oCashUse || !wd.oDripActive ||
          (cashAge != null && isFinite(cashAge) && _ymLte(_ymMax(psAgeToYM(cashAge), withdrawStartYM), ym));
        if (oCashNow) {
          const rl = bal.realty || { shares: 0, monthlyDivPerShare: 0 };
          const wh = params.realty?.withholdingRate || 0.15;
          oCashEst = rl.shares * rl.monthlyDivPerShare * (1 - wh) * realtyFxRate;
        }
      }
      const npGross = (params.nationalPension?.monthly || 0) * inflationMultiplier;
      const irpGap = Math.max(
        0,
        _monthlyTargetAt(ym, params, inflationMultiplier) - (withdrawal.taxFree + withdrawal.taxed + npGross + oCashEst + oldPensionMonthly)
      );

      const irp1ReceiptYear = yr - _year(npStartYM) + 1;
      let need = irpGap;

      if (yr !== wd.irp1LimitYear) {
        wd.irp1LimitAmt      = _receiptLimit(bal.IRP1, irp1ReceiptYear);
        wd.irp1LimitYear     = yr;
        wd.irp1WithdrawnYear = 0;
      }
      const irp1Room = Math.max(0, wd.irp1LimitAmt - wd.irp1WithdrawnYear);
      const wantIrp1 = Math.min(need, bal.IRP1);
      const irp1Draw = Math.min(wantIrp1, irp1Room);
      bal.IRP1 -= irp1Draw;
      wd.irp1WithdrawnYear += irp1Draw;
      withdrawal.irp1 = irp1Draw;
      withdrawal.irp1LimitHit = irp1Draw < wantIrp1;

      if (_ymLte(irp2StartYM, ym)) {
        const irp2ReceiptYear = yr - _year(irp2ReceiptStartYM) + 1;
        need = Math.max(0, irpGap - irp1Draw);

        if (need > 0) {
          if (yr !== wd.irp2LimitYear) {
            wd.irp2LimitAmt      = _receiptLimit(bal.IRP2, irp2ReceiptYear);
            wd.irp2LimitYear     = yr;
            wd.irp2WithdrawnYear = 0;
          }
          const irp2Room = Math.max(0, wd.irp2LimitAmt - wd.irp2WithdrawnYear);
          const wantIrp2 = Math.min(need, bal.IRP2);
          const irp2Draw = Math.min(wantIrp2, irp2Room);
          bal.IRP2 -= irp2Draw;
          wd.irp2WithdrawnYear += irp2Draw;
          withdrawal.irp2 = irp2Draw;
          withdrawal.irp2LimitHit = irp2Draw < wantIrp2;
        }
      }
    }

    // 7-3. 국민연금 (§9-2) — 계좌 잔액 미차감, 지급액만 기록(건보료 계산용, Phase3)
    if (_ymLte(npStartYM, ym)) {
      withdrawal.nationalPension = (params.nationalPension?.monthly || 0) * inflationMultiplier;
    }

    // 7-4. 전체 소득원(연금저축+IRP1+IRP2) 기준 실제 부족분 — §7-1의 taxedShortfall은
    // 연금저축 단독 계산이라 뒤이은 IRP 갭필링(§7-2)을 반영 못 함. 화면 경고는 이 값을 써야 함.
    withdrawal.overallShortfall = Math.max(
      0,
      _monthlyTargetAt(ym, params, inflationMultiplier) - (withdrawal.taxFree + withdrawal.taxed + withdrawal.irp1 + withdrawal.irp2)
    );

    // 7-4b. cap15m_thenExpand: IRP1·IRP2 둘 다 소진 + 목표 생활비 부족 시 연금저축
    // 과세분을 §9-6 하드캡(연 1,500만) 너머로 확장 인출(PENSION_WITHDRAWAL.md §13 신규).
    // §7-5 O DRIP 전환과 동일한 트리거 조건(IRP1·IRP2 실제 소진 + 부족분 발생)을 쓰되,
    // 연금저축 잔액이 남아있는 한 O DRIP 현금전환보다 먼저 이 계좌로 부족분을 메운다
    // (§7-5는 이 블록 이후 실행되므로 여기서 줄인 overallShortfall을 그대로 이어받는다).
    // 인출액 자체만 여기서 결정 — 세금(종합과세) 계산은 ps-withdrawal.js 전담(재계산 금지 원칙 유지).
    if (
      params.withdrawal?.excessMode === 'cap15m_thenExpand' &&
      _ymLte(withdrawStartYM, ym) &&
      withdrawal.overallShortfall > 0 &&
      bal.IRP1 <= 0 && bal.IRP2 <= 0 &&
      bal.연금저축_비과세원금 <= 0 &&
      bal.연금저축 > 0
    ) {
      const room9_9Remaining = Math.max(0, wd.pensionLimitAmt - wd.pensionWithdrawnYear);
      const wanted    = withdrawal.overallShortfall;
      const extraDraw = Math.min(wanted, bal.연금저축, room9_9Remaining);
      if (extraDraw > 0) {
        bal.연금저축 -= extraDraw;
        wd.taxedWithdrawnYear      += extraDraw;
        wd.pensionWithdrawnYear    += extraDraw;
        withdrawal.taxed           += extraDraw;
        withdrawal.taxedExpansion  += extraDraw;
        withdrawal.overallShortfall = Math.max(0, withdrawal.overallShortfall - extraDraw);
      }
      if (extraDraw < wanted) withdrawal.pensionLimitHit = true;
    }

    // 7-5. O(리얼티인컴) 배당 사용 ↔ 재투자 (PENSION_WITHDRAWAL.md §5, 2026-12-24 결정으로 개정)
    // Notion HISTORY "퇴직 후 인출 순서 확정"(2026-12-24): IRP1·IRP2 완전 소진 여부와 무관하게,
    // 매달 그 달 생활비 부족분(overallShortfall, §7-2 IRP 갭필링 이후 값)만큼만 배당 세후액을
    // 현금으로 쓰고 남는 배당은 재투자한다 — 매달 재판단하는 가역적 로직(영구 전환 아님).
    // 과거의 "IRP1·IRP2 둘 다 소진 시 영구 전환" 스위치는 이 결정으로 폐기됐다.
    // wd.oDripActive는 더 이상 영구 상태가 아니라 "이번 달 전액 재투자였는지"를 나타내는
    // 매달 재계산값이다(§7-2 oCashEst 추정·ps-withdrawal.js 표시용으로 의미 유지).

    // 7-5a. O 배당 현금 사용 시작 (SELFREL-008) — oDripActive와 분리된 상태(oCashUse).
    // realty.cashUseStartAge(만 나이)가 설정되면 max(그 나이 생일월, 인출 시작월)부터 O 배당을 현금으로
    // 사용(재투자 중단, 주수 고정)한다. 영구 전환(되돌리지 않음). null/미설정이면 이 블록은 동작하지 않아
    // 기존 동작과 완전히 동일하다. 위 §7-5(2026-12-24 개정)와는 독립적인 별개 기능 — 같은 스위치로 묶지 않는다.
    if (!wd.oCashUse) {
      const cashAge = params.realty?.cashUseStartAge;
      if (cashAge != null && isFinite(cashAge) && _ymLte(_ymMax(psAgeToYM(cashAge), withdrawStartYM), ym)) {
        wd.oCashUse = true;
      }
    }

    const realty = bal.realty || { shares: 0, monthlyDivPerShare: 0, price: 0 };
    const realtyDivUSD      = realty.shares * realty.monthlyDivPerShare;
    const realtyWithholding = params.realty?.withholdingRate || 0.15;
    const realtyAfterTaxUSD = realtyDivUSD * (1 - realtyWithholding);
    const realtyDivKRW      = realtyDivUSD * realtyFxRate;
    const realtyAfterTaxKRW = realtyAfterTaxUSD * realtyFxRate;

    if (wd.oCashUse) {
      // SELFREL-008: 전액 현금 사용, 재투자 없음 (기존 동작 그대로, §7-5 개정과 무관)
      withdrawal.realty = Math.round(realtyAfterTaxKRW);
      withdrawal.overallShortfall = Math.max(0, withdrawal.overallShortfall - withdrawal.realty);
      wd.oDripActive = false;
    } else if (_ymLte(withdrawStartYM, ym)) {
      // §7-5(2026-12-24 결정, 인출 시작 이후에만): 그 달 부족분만큼만 현금 사용, 나머지는 재투자(매달 재판단).
      // 인출 시작 전(withdrawStartYM 이전)은 phase1Target(§6)이 항상 양수라 overallShortfall이
      // 상시 양수가 되므로, 이 블록을 인출 시작 전까지 적용하면 은퇴 전부터 O 지분이 조기 소진된다
      // (2026-12-24 구현 중 발견·수정, 회귀 테스트로 확인) — 인출 시작 전은 아래 else에서 전액 재투자 유지.
      const cashUseKRW  = Math.max(0, Math.min(withdrawal.overallShortfall, realtyAfterTaxKRW));
      const reinvestKRW = realtyAfterTaxKRW - cashUseKRW;
      if (cashUseKRW > 0) {
        withdrawal.realty = Math.round(cashUseKRW);
        withdrawal.overallShortfall = Math.max(0, withdrawal.overallShortfall - cashUseKRW);
      }
      if (reinvestKRW > 0 && realty.price > 0 && realtyFxRate > 0) {
        realty.shares += (reinvestKRW / realtyFxRate) / realty.price;
      }
      wd.oDripActive = cashUseKRW <= 0;
    } else {
      // 인출 시작 전: 전액 재투자 (기존 동작과 동일)
      if (realty.price > 0) {
        realty.shares += realtyAfterTaxUSD / realty.price;
      }
      wd.oDripActive = true;
    }

    // 7-6. 해외주식 계좌 잔액 매도 (VOO 제외 — VOO는 §4에서 별도 관리) —
    // "IRP1·IRP2가 둘 다 소진된(bal<=0) 뒤에도" O 배당만으로 부족분을 못 메우면 "기타
    // (non-VOO/non-O)" 잔액을 먼저 소진하고, 그래도 부족하면 O(bal.realty.shares)를 비례
    // 차감해 실제로 매도한다 — 2026-12-24 결정 구현 중, 이 트리거를 "매달 부족하면 매도"로
    // 완화했다가 IRP 연금수령한도(§9-9) 제약으로 은퇴 기간 내내 반복되는 구조적 부족분을
    // 메우려 해외주식·O 지분이 65~68세에 전부 청산되고 100세 총자산이 6.7억→0원이 되는
    // 결함을 회귀 테스트로 발견. 사용자 확인(2026-12-24, 자산 보존 우선): 이 §7-6 트리거는
    // 기존 "IRP1·IRP2 완전 소진 후에만 매도"로 되돌리고, 그 전까지 못 채운 부족분은 기존처럼
    // 경고만 표시한다. §7-5(IRP 수식은 그대로, 부족하면 배당 먼저 쓰고 남는 배당은 재투자)만
    // 이번 결정대로 적용한다.
    // ⚠️ bal.해외주식은 VOO·O를 뺀 나머지가 매달 파생 재계산되는 구조(§1 nonVoo)라,
    // O를 건드리지 않고 총액만 깎으면 다음 달 파생 계산에서 nonVoo가 0으로 클램프되며
    // 차감분이 "부활"하는 결함이 있음(2026-07-17 동적 시뮬레이션으로 확인, 정적 리뷰로는
    // 발견 안 됨). 반드시 아래 방식(기타 우선 소진 → O shares 비례 차감)으로 구현할 것 —
    // bal.해외주식을 sellAmt만큼 직접 빼는 방식은 금지.
    if (bal.IRP1 <= 0 && bal.IRP2 <= 0 && withdrawal.overallShortfall > 0) {
      const otherNow    = Math.max(0, bal.해외주식 - bal.VOO - priorRealtyKRW);
      const sellCeiling = otherNow + priorRealtyKRW;   // VOO 제외
      const sellAmt     = Math.min(withdrawal.overallShortfall, sellCeiling);

      if (sellAmt > 0) {
        const fromOther  = Math.min(sellAmt, otherNow);
        const fromRealty = sellAmt - fromOther;

        // 기타 잔액분 — 안전 범위(otherNow) 내 직접 차감, 부활 문제 없음
        if (fromOther > 0) bal.해외주식 -= fromOther;

        // O 지분 실제 매도 — shares 비례 차감. bal.해외주식은 여기서 직접 건드리지 않고
        // 파일 하단 "newRealtyKRW - priorRealtyKRW" 반영 로직이 감소분을 전파하게 둔다.
        if (fromRealty > 0 && priorRealtyKRW > 0) {
          const sellRatio = Math.min(1, fromRealty / priorRealtyKRW);
          realty.shares *= (1 - sellRatio);
        }

        const saleYr = _year(ym);
        if (saleYr !== wd.overseasSaleYear) {
          wd.overseasSaleYear     = saleYr;
          wd.overseasSaleGainYear = 0;
        }
        const os              = params.overseasSale || {};
        const costBasisRatio  = os.costBasisRatio ?? 0.5;
        const gain            = sellAmt * (1 - costBasisRatio);
        const exemption       = os.annualExemption ?? 2500000;
        const exemptRemaining = Math.max(0, exemption - wd.overseasSaleGainYear);
        const taxableGain     = Math.max(0, gain - exemptRemaining);
        const taxRate          = os.capitalGainsTaxRate ?? 0.22;

        wd.overseasSaleGainYear += gain;
        withdrawal.overseasSale     = sellAmt;
        withdrawal.overseasSaleTax  = Math.round(taxableGain * taxRate);
        withdrawal.overallShortfall = Math.max(0, withdrawal.overallShortfall - sellAmt);
      }
    }

    // 연간 배당 총액(세전) 누계 — 건보료·종합과세 판정용(재투자 구간 포함 항상 기록)
    const oDripYr = _year(ym);
    if (oDripYr !== wd.oDripYear) {
      wd.oDripYear        = oDripYr;
      wd.oDripYearlyGross = 0;
    }
    wd.oDripYearlyGross += realtyDivKRW;

    withdrawal.realtyGrossKRW      = Math.round(realtyDivKRW);
    withdrawal.realtyShares        = Math.round(realty.shares * 10) / 10;
    withdrawal.realtyMonthlyDivUSD = Math.round(realty.monthlyDivPerShare * 10000) / 10000;
    withdrawal.oDripActive         = wd.oDripActive;
    withdrawal.oCashUse            = !!wd.oCashUse;
    withdrawal.isaMaturityRiaRemaining = wd.isaMaturityRiaRemaining || 0;
    withdrawal.isaPostMaturityVooRedirect = wd.isaPostMaturityVooRedirect || 0;

    // 배당/주가 다음 달분 성장 반영
    const mDivGrowthO   = Math.pow(1 + (params.realty?.divGrowthRate   || 0), 1 / 12) - 1;
    const mPriceGrowthO = Math.pow(1 + (params.realty?.priceGrowthRate || 0), 1 / 12) - 1;
    realty.monthlyDivPerShare *= (1 + mDivGrowthO);
    realty.price              *= (1 + mPriceGrowthO);
    bal.realty = realty;

    // 해외주식 총액에 O(리얼티인컴) 이번 달 변동분(재매수·성장) 반영 (VOO와 동일 서브셋 패턴)
    const newRealtyKRW = realty.shares * realty.price * realtyFxRate;
    bal.해외주식 += (newRealtyKRW - priorRealtyKRW);

    setState({ yearlyPension, yearlyIRP1, paidToISA, prevTransfers, vooExhausted, wd });
    return withdrawal;
  }

  // ─── 내부 헬퍼 ──────────────────────────────────────────────────────────────

  // planTotal/actualTotal 등에 합산되는 계좌는 6개(연금저축·IRP1·IRP2·해외주식·
  // RIA·ISA)로 고정. 상세는 ps-firebase.js 상단 주석 참고.
  function _sum(bal) {
    return (bal.연금저축 || 0) + (bal.연금저축_비과세원금 || 0) + (bal.IRP1 || 0) + (bal.IRP2 || 0) +
           (bal.해외주식 || 0) + (bal.RIA || 0) + (bal.ISA || 0);
  }

  /**
   * §13: 사적연금(연금저축 과세분+IRP1+IRP2) 연간 합계가 분리과세 기준(1,500만원)을
   * 초과하면 해당 연도 "전체" 월에 excessTriggeredYear=true 소급 표시(문턱효과 —
   * 초과 시점 이후만이 아니라 연 전체가 재분류되므로). withdrawalLog 항목을
   * 캘린더 연도로 그룹화한 순수 후처리이며, 잔액(bal)에는 영향 없음.
   */
  function _markExcessYears(log, months, params) {
    const threshold = params.tax?.separateTaxThreshold || 15000000;
    const byYear = {};
    for (let i = 0; i < log.length; i++) {
      if (!log[i]) continue;
      const yr = _year(months[i]);
      (byYear[yr] || (byYear[yr] = [])).push(i);
    }
    Object.keys(byYear).forEach(yr => {
      const idxs = byYear[yr];
      const total = idxs.reduce((s, i) => s + (log[i].taxed || 0) + (log[i].irp1 || 0) + (log[i].irp2 || 0), 0);
      const triggered = total > threshold;
      idxs.forEach(i => {
        log[i].excessTriggeredYear = triggered;
        log[i].excessAnnualTotal   = total;
      });
    });
  }

  /**
   * O(리얼티인컴) 배당 연간 합계(세전) 소급 집계 — 재투자(Phase1) 구간 포함 항상 계산.
   * 연 2,000만원(financialIncomeLimit) 초과 시 재투자 중이라도 금융소득종합과세
   * 신고의무가 발생할 수 있음을 ps-withdrawal.js 경고에 사용 (§5, 근사 구현).
   */
  function _markRealtyAnnual(log, months, params) {
    const threshold = params.realty?.financialIncomeLimit || 20000000;
    const byYear = {};
    for (let i = 0; i < log.length; i++) {
      if (!log[i]) continue;
      const yr = _year(months[i]);
      (byYear[yr] || (byYear[yr] = [])).push(i);
    }
    Object.keys(byYear).forEach(yr => {
      const idxs = byYear[yr];
      const total = idxs.reduce((s, i) => s + (log[i].realtyGrossKRW || 0), 0);
      const required = total > threshold;
      idxs.forEach(i => {
        log[i].realtyAnnualTotal        = total;
        log[i].realtyComprehensiveRequired = required;
      });
    });
  }

  /**
   * O(리얼티인컴) 배당 연 2,000만원(financialIncomeLimit) 초과분 — 다음해 5월
   * 금융소득종합과세(비교과세) 정산액 소급 계산·기록 (소득세법 §62).
   *
   * ⚠️ 사적연금(연금저축+IRP) §13 excessMode 선택과 완전히 독립된 별도 제도.
   * excessMode는 "선택"(사적연금 1,500만원 초과분을 종합과세로 할지 16.5%
   * 분리과세로 할지), 이 함수는 "신고의무 자동발생"(금융소득 2,000만원 초과 시
   * 비교과세 강제 적용) — 서로 건드리지 않는다.
   *
   * 다른 종합소득금액(otherComprehensiveIncome):
   *   - 국민연금(공적연금): 항상 포함 (연금소득공제 후)
   *   - 사적연금(taxed+irp1+irp2): 그 해 excessTriggeredYear && excessMode==='comprehensive'
   *     로 이미 종합과세에 편입된 경우에만 포함. 그 외(cap15m/separate16_5)는 이미
   *     분리과세로 완결되어 종합소득에 잡히지 않으므로 미포함.
   *
   * 비교과세(최종세액 = max(방식1, 방식2)):
   *   방식1 = 2,000만원×14% + comprehensiveTax(other + max(0, realty-2,000만원))
   *   방식2 = realty×원천징수율(15%) + comprehensiveTax(other)
   *
   * 근사 구현 — 인적공제·외국납부세액공제 미반영, 세무사 확인 필요.
   */
  function _markRealtyComprehensiveSettlement(log, months, params) {
    const threshold  = params.realty?.financialIncomeLimit || 20000000;
    // fallback 'cap15m'은 excessMode 미지정 시 안전한 하드캡 유지용 —
    // PS_DEFAULT_PARAMS의 실제 기본값(cap15m_thenExpand)과는 별개.
    const excessMode = params.withdrawal?.excessMode || 'cap15m';
    const withholdingRate = params.realty?.withholdingRate || 0.15;
    const withdrawStartYM = _ymMax(
      psAgeToYM(params.withdrawal?.startAge ?? 61),
      params.isaConversion?.maturityYM || '0000-00'
    );

    const byYear = {};
    for (let i = 0; i < log.length; i++) {
      if (!log[i]) continue;
      const yr = _year(months[i]);
      (byYear[yr] || (byYear[yr] = [])).push(i);
    }

    Object.keys(byYear).forEach(yr => {
      const idxs = byYear[yr];
      const yrNum = parseInt(yr, 10);
      const realtyAnnualTotal = log[idxs[0]].realtyAnnualTotal || 0;
      if (realtyAnnualTotal <= threshold) return;

      // Y년 전체가 인출 시작 나이 이후인 경우만 (1월 기준으로 판단)
      const janYM = _toYM(yrNum, 1);
      if (janYM < withdrawStartYM) return;

      const npAnnual = idxs.reduce((s, i) => s + (log[i].nationalPension || 0), 0);
      const privateAnnual = idxs.reduce(
        (s, i) => s + (log[i].taxed || 0) + (log[i].irp1 || 0) + (log[i].irp2 || 0), 0
      );
      const includePrivate = !!log[idxs[0]].excessTriggeredYear && excessMode === 'comprehensive';

      // 다른 종합소득금액 (연금소득공제는 국민연금+사적연금 합계에 1회 적용, ps-withdrawal.js comprehensive 모드와 동일 방식)
      const pensionCombined = npAnnual + (includePrivate ? privateAnnual : 0);
      const otherComprehensiveIncome = Math.max(0, pensionCombined - psPensionIncomeDeduction(pensionCombined));

      // 비교과세: 방식1(종합과세) vs 방식2(분리과세 유지) 중 큰 세액
      const excessRealty = Math.max(0, realtyAnnualTotal - threshold);
      const tax1 = threshold * 0.14 + psComprehensiveIncomeTax(otherComprehensiveIncome + excessRealty).total;
      const tax2 = realtyAnnualTotal * withholdingRate + psComprehensiveIncomeTax(otherComprehensiveIncome).total;
      const finalTax = Math.max(tax1, tax2);

      // 기납부세액: O배당(원천징수) + 국민연금(연금소득세, 월별 나이구간 반영) + 사적연금(includePrivate인 경우만)
      const realtyWithheld = realtyAnnualTotal * withholdingRate;
      let pensionWithheld = 0;
      idxs.forEach(i => {
        const rate = _pensionTaxRateAt(params, months[i]);
        pensionWithheld += (log[i].nationalPension || 0) * rate;
        if (includePrivate) {
          pensionWithheld += ((log[i].taxed || 0) + (log[i].irp1 || 0) + (log[i].irp2 || 0)) * rate;
        }
      });
      const totalWithheld = realtyWithheld + pensionWithheld;

      const additionalPayment = Math.max(0, finalTax - totalWithheld);
      if (additionalPayment <= 0) return;

      const settlementYM = _toYM(yrNum + 1, 5);
      const settlementIdx = _ymToIdx(settlementYM);
      if (settlementIdx < 0 || settlementIdx >= log.length || !log[settlementIdx]) {
        console.warn(`[ps-engine] realtyComprehensiveSettlement: ${settlementYM} 정산월이 시뮬레이션 범위를 벗어나 스킵됨 (${yr}년 O배당 ${realtyAnnualTotal}원)`);
        return;
      }
      log[settlementIdx].realtyComprehensiveSettlement = Math.round(additionalPayment);
      log[settlementIdx].realtyComprehensiveSettlementYear = yrNum;
    });
  }

  /** 인출(withdrawal) 트랙 상태 초기값 */
  function _wdInitial() {
    return {
      isaConverted:       false,
      pensionLimitYear:   0,
      pensionLimitAmt:    0,
      pensionWithdrawnYear: 0,
      taxedWithdrawnYear: 0,
      irp1LimitYear:      0,
      irp1LimitAmt:       0,
      irp1WithdrawnYear:  0,
      irp2LimitYear:      0,
      irp2LimitAmt:       0,
      irp2WithdrawnYear:  0,
      oDripActive:        true,  // O(리얼티인컴) 이번 달 전액 재투자 여부 (§5, 2026-12-24 결정) — 매달 재계산, 영구 상태 아님
      oCashUse:           false, // O 배당 현금 사용 여부 (SELFREL-008) — realty.cashUseStartAge 도달 시 true로 영구 전환(해외주식 매도와 무관)
      oDripYear:          0,
      oDripYearlyGross:   0,
      isaPostMaturityVooRedirect: 0,  // ISA 만기 이후 VOO 3순위 배분분이 해외주식 계좌로 대체 귀속된 누계
      overseasSaleYear:     0,
      overseasSaleGainYear: 0   // 연간 누적 양도차익(250만원 공제 소진 추적용)
    };
  }

  /**
   * 연금수령한도 (§9-9): 평가액 ÷ (11 - 연금수령연차) × 120%
   * 연차 11년차부터 한도 없음(무제한)
   * @param {number} balance      계좌 평가액
   * @param {number} receiptYear  연금수령연차 (1부터 시작)
   */
  function _receiptLimit(balance, receiptYear) {
    if (receiptYear >= 11) return Infinity;
    if (receiptYear < 1)   return 0;
    return (balance / (11 - receiptYear)) * 1.2;
  }

  /** 삼성생명 (구)개인연금 해당 월 수령액 (OLDPEN-001). 확정 N년형은 개시월부터 N×12개월, 종신형은 계속. */
  function _oldPensionAt(ym, params) {
    const op = params.oldPension;
    const type = op?.payoutType;
    if (!op || !type || type === 'none' || !op.startYM || _ymLt(ym, op.startYM)) return 0;
    const monthly = op.monthlyByType?.[type] || 0;
    const m = /^fixed(\d+)$/.exec(type);
    if (m) {
      const { y: sy, m: sm } = _parseYM(op.startYM);
      const { y, m: mm } = _parseYM(ym);
      if ((y - sy) * 12 + (mm - sm) >= parseInt(m[1], 10) * 12) return 0;
    }
    return monthly;
  }

  /** 연금저축 남은 납입 한도 */
  function _pensionRoom(yearlyPension) {
    return Math.max(0, PS_ANNUAL_LIMITS.pension - yearlyPension);
  }

  /** IRP1 남은 납입 한도 */
  function _irp1Room(yearlyIRP1) {
    return Math.max(0, PS_ANNUAL_LIMITS.irp1 - yearlyIRP1);
  }

  // ─── 공개 API ────────────────────────────────────────────────────────────────

  return { run, calcISATransfer, calcRiaAdjustedDeduction, calcRiaCapitalGainsTax, resolveParams, dcBalanceAtRetire, npFormulaMonthly };

})();
