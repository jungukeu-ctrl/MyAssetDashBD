/**
 * ps-settings.js — pension-simulation 설정 패널 UI
 *
 * 의존: ps-config.js (PS_DEFAULT_PARAMS), ps-engine.js (PensionEngine.calcISATransfer),
 *       ps-state.js (PensionState)
 * CSS: ps- 접두어만 사용, 기존 style.css --변수 재사용
 */

'use strict';

const PensionSettings = (() => {

  // ─── 내부: 숫자 입력 헬퍼 ────────────────────────────────────────────────

  function _pct(val) { return ((val || 0) * 100).toFixed(1); }
  function _won(val) { return Math.round(val || 0); }

  // ─── 내부: O 배당 연 환산 표시 (SELFREL-000) ────────────────────────────

  /** 월 배당/주($) × 12 → 연 환산 문자열 */
  function _realtyAnnualText(p) {
    const m = p?.realty?.monthlyDivPerShare;
    return (typeof m === 'number' && isFinite(m)) ? (m * 12).toFixed(3) : '—';
  }

  function _updateRealtyAnnual() {
    const el = document.getElementById('ps-realty-div-annual');
    if (el) el.value = _realtyAnnualText(PensionState.params);
  }

  // ─── 내부: ISA 이체 금액 자동 계산 표시 ─────────────────────────────────

  function _updateISAAmounts() {
    const p = PensionState.params;
    const el = document.getElementById('pension-isa-amount-0');
    if (!el) return;
    const startYM = p.isa?.transferStartYM;
    if (!startYM) { el.textContent = '—'; return; }

    // 최초 이체 시점까지의 VOO→ISA 누적 납입액은 시뮬레이션 결과에서 가져오는 것이 정확하나,
    // 설정 패널 실시간 표시 용도로 RIA 초기 잔액 기반 근사값 사용 (이후 반복 이체는 시뮬레이션 결과 참조)
    const riaBalance = PensionState.actual?.initialBalances?.RIA || 0;
    const amt = PensionEngine.calcISATransfer(p, 0, 0, startYM, riaBalance);
    el.textContent = amt > 0 ? _fmtWon(amt) : '—';
  }

  /** 원/만/억 포맷 */
  function _fmtWon(n) {
    if (typeof fmtWon === 'function') return fmtWon(n);
    if (!n && n !== 0) return '-';
    const abs = Math.abs(n);
    if (abs >= 1e8) return (n / 1e8).toFixed(1) + '억';
    if (abs >= 1e4) return Math.round(n / 1e4) + '만';
    return n + '원';
  }

  // ─── 내부: 고급 설정 토글 ────────────────────────────────────────────────

  function _bindToggle(btnId, contentId) {
    const btn  = document.getElementById(btnId);
    const body = document.getElementById(contentId);
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
      const open = body.classList.toggle('ps-advanced-open');
      btn.querySelector('.ps-toggle-arrow').textContent = open ? '▲' : '▼';
    });
  }

  // ─── 내부: 개별 입력 생성 헬퍼 ───────────────────────────────────────────

  function _row(label, inputHtml, note) {
    return `<div class="ps-setting-row">
      <label class="ps-setting-label">${label}</label>
      <div class="ps-setting-input">${inputHtml}</div>
      ${note ? `<span class="ps-setting-note">${note}</span>` : ''}
    </div>`;
  }

  function _numInput(id, value, step, min, max) {
    return `<input class="ps-input" type="number" id="${id}"
      value="${value}" step="${step || 'any'}"
      ${min !== undefined ? `min="${min}"` : ''}
      ${max !== undefined ? `max="${max}"` : ''}>`;
  }

  /** 빈 값 허용 숫자 입력창 (null → 빈 칸). SELFREL-001 */
  function _nullableNumInput(id, value, step, min, placeholder) {
    const shown = (value == null) ? '' : value;
    return `<input class="ps-input" type="number" id="${id}"
      value="${shown}" step="${step || 'any'}"
      ${min !== undefined ? `min="${min}"` : ''}
      placeholder="${placeholder || '엔진 값'}">`;
  }

  /** 원 단위 금액 입력창 — 콤마 실시간 포맷 (type=number는 콤마 표시 불가라 text+inputmode 사용) */
  function _wonInput(id, value, nullable) {
    const shown = (nullable && value == null) ? '' : psFormatWonInput(value);
    return `<input class="ps-input" type="text" inputmode="numeric" id="${id}"
      value="${shown}">`;
  }

  function _textInput(id, value, placeholder) {
    return `<input class="ps-input" type="text" id="${id}"
      value="${value || ''}" placeholder="${placeholder || ''}">`;
  }

  function _readOnly(id, value) {
    return `<input class="ps-input ps-input-readonly" type="text" id="${id}"
      value="${value || ''}" disabled>`;
  }

  function _selectInput(id, options, selected) {
    return `<select class="ps-input ps-select" id="${id}">
      ${options.map(o => `<option value="${o.value}"${o.value === selected ? ' selected' : ''}>${o.label}</option>`).join('')}
    </select>`;
  }

  /** LEAVE-001: 현재 설정 기준 DC 자동 계산값·국민연금 산식값 안내 문구 */
  function _derivedNoteText(p) {
    if (typeof PensionEngine === 'undefined' || !PensionEngine.dcBalanceAtRetire) return '';
    const dc = PensionEngine.dcBalanceAtRetire(p);
    const np = PensionEngine.npFormulaMonthly(p);
    const dcOn = p.retire.severanceMode === 'dc', npOn = p.nationalPension.calcMode === 'formula';
    return `DC 자동 계산 시 퇴직금 ${_fmtWon(dc)}${dcOn ? ' (적용 중)' : ''} · 공단 산식 국민연금 월 ${_fmtWon(np)}${npOn ? ' (적용 중)' : ''}` +
      ` — 휴직 ${p.leave?.startYM || '없음'}, 퇴직 ${p.retire.ym} 기준 추정(DC 원금 1.7억·연 적립 1,500만, 공단 예상 190.5만원 보정)`;
  }

  // ─── 사적연금 인출 설정 카드 (인출 시뮬레이터 옆 사이드바에 별도 렌더) ────

  function _renderWithdrawalCard(p) {
    return `
    <div class="ps-card">
      <div class="ps-card-title">사적연금 인출 설정</div>
      ${_row('인출 시작 나이',       _numInput('ps-wd-start-age', p.withdrawal.startAge, 1, 50, 90), '세')}
      ${_row('목표 월 인출액',       _wonInput('ps-wd-monthly',   p.withdrawal.monthlyTarget), '원/월')}
      ${_row('공백기(1단계) 목표 월 인출액', _wonInput('ps-wd-phase1', p.withdrawal.phase1Target, true), '원/월 (비우면 사용 안 함 — 단일 목표)')}
      ${_row('본 목표 시작 나이',    _numInput('ps-wd-phase2-age', p.withdrawal.phase2StartAge ?? 61, 1, 50, 90), '세 (1단계 사용 시 이 나이부터 목표 월 인출액 적용)')}
      ${_row('IRP 목표 월 인출액',   _wonInput('ps-wd-irp-monthly', p.withdrawal.irp2MonthlyTarget), '원/월 (사용 안 함 — 국민연금 개시 후 IRP는 부족분까지만 인출)')}
      ${_row('1,500만원 초과 처리방식', _selectInput('ps-wd-excess-mode', [
        { value: 'cap15m',            label: 'cap15m (현행 하드캡)' },
        { value: 'separate16_5',      label: 'separate16_5 (16.5% 분리과세)' },
        { value: 'comprehensive',     label: 'comprehensive (종합과세)' },
        { value: 'cap15m_thenExpand', label: 'cap15m_thenExpand (기본, IRP 소진 후 조건부 확장)' }
      ], p.withdrawal.excessMode), '§13 문턱효과 — cap15m/cap15m_thenExpand는 지금과 동일, thenExpand는 IRP1·IRP2 소진 후에만 연금저축을 종합과세로 확장 인출')}
      ${_row('IRP2 실제수령개시 나이', _numInput('ps-wd-irp2-start-age', p.irp2.withdrawalStartAge, 1, 55, 90), '세 (§9-4, 연차 시작과는 별개 개념)')}
      ${_row('구개인연금(삼성생명) 지급형태', _selectInput('ps-oldpension-type', [
        { value: 'none',    label: '반영 안 함 (기본)' },
        { value: 'fixed5',  label: '확정 5년 · 월 113.7만' },
        { value: 'fixed10', label: '확정 10년 · 월 63.7만' },
        { value: 'fixed15', label: '확정 15년 · 월 47.4만' },
        { value: 'fixed20', label: '확정 20년 · 월 39.5만' },
        { value: 'life10',  label: '종신(10년 보증) · 월 38.1만' }
      ], p.oldPension?.payoutType || 'fixed10'), `${p.oldPension?.startYM || '2029-07'} 개시 · 비과세 · 1,500만원·건보 소득 제외 · 월액은 삼성생명 앱 예시(공시이율 5%, 명목 고정)`)}
    </div>`;
  }

  // ─── render() ────────────────────────────────────────────────────────────

  function render() {
    const container = document.getElementById('pension-settings');
    if (!container) return;

    const p = PensionState.params;   // 저장된 overrides가 반영된 현재 값 (PS-PARAMS-PERSIST-001)
    const ib = PensionState.actual?.initialBalances || {};

    container.innerHTML = `
    <div class="ps-settings-wrap">

      <!-- 카드1: 수익률 설정 -->
      <div class="ps-card">
        <div class="ps-card-title">수익률 설정</div>
        ${_row('개인연금저축', _numInput('ps-rate-pension', _pct(p.rates.연금저축), 0.1, 0, 30), '%/년')}
        ${_row('IRP 1',       _numInput('ps-rate-irp1',    _pct(p.rates.IRP1),    0.1, 0, 30), '%/년')}
        ${_row('IRP 2',       _numInput('ps-rate-irp2',    _pct(p.rates.IRP2),    0.1, 0, 30), '%/년')}
        ${_row('해외주식',    _numInput('ps-rate-overseas', _pct(p.rates.해외주식), 0.1, 0, 30), '%/년')}
        ${_row('RIA / ISA',   _numInput('ps-rate-ria',     _pct(p.rates.RIA),     0.1, 0, 30), '%/년')}
        ${_row('VOO',         _numInput('ps-rate-voo',     _pct(p.rates.VOO),     0.1, 0, 30), '%/년')}
        ${_row('물가상승률',  _numInput('ps-inflation-rate', _pct(p.inflation.annualRate), 0.1, 0, 10), '%/년 (인출목표·국민연금 실질가치 고정)')}
        <p class="ps-setting-note ps-note-info">기본 5%(보수 기준). 높여 보더라도 최대 9%까지 권장, 그 이상은 낙관 시나리오 (RATE-001)</p>
      </div>

      <!-- 카드2: VOO 매도 설정 -->
      <div class="ps-card">
        <div class="ps-card-title">VOO 매도 설정</div>
        ${_row('매도 시작',       _textInput('ps-voo-start',    p.voo.startYM,       'YYYY-MM'))}
        ${_row('매도 주기',       _numInput('ps-voo-interval',  p.voo.intervalWeeks, 1, 1, 52), '주마다 1주')}
        ${_row('보유 수량',       _numInput('ps-voo-quantity',  p.voo.quantity,      0.0001, 0), '주')}
        ${_row('1주당 가격',      _wonInput('ps-voo-price',     p.voo.priceKRW),     '원 (현재가×환율)')}
        ${_row('연금저축 기본납입', _wonInput('ps-pension-base', p.pension.baseMonthly),  '원/월')}
      </div>

      <!-- 카드3: ISA 이체 스케줄 -->
      <div class="ps-card">
        <div class="ps-card-title">ISA 이체 스케줄</div>
        ${_row('ISA 가입일', _textInput('ps-isa-join', p.isa.joinYM, 'YYYY-MM'))}
        <div class="ps-isa-transfer-row">
          <div class="ps-setting-row">
            <label class="ps-setting-label">최초 이체 시점</label>
            <div class="ps-setting-input">${_textInput('ps-isa-transfer-start', p.isa.transferStartYM, 'YYYY-MM')}</div>
          </div>
          ${_row('반복 월(매년)', _numInput('ps-isa-transfer-month', p.isa.transferRepeatMonth, 1, 1, 12), '월 — RIA 잔액 0 될 때까지 매년 반복')}
          <div class="ps-setting-row ps-isa-amount-row">
            <label class="ps-setting-label ps-text3">└ 최초 이체 금액</label>
            <div class="ps-setting-input">
              <span class="ps-isa-amount" id="pension-isa-amount-0">—</span>
            </div>
          </div>
        </div>
        ${_row('분리과세 기준선', _wonInput('ps-tax-sep', p.tax.separateTaxThreshold), '원/년')}
      </div>

      <!-- 고급 설정: 세율 & 건강보험료 -->
      <div class="ps-card ps-advanced-card">
        <button class="ps-advanced-toggle" id="ps-toggle-tax">
          <span>세율 &amp; 건강보험료</span>
          <span class="ps-toggle-arrow">▼</span>
        </button>
        <div class="ps-advanced-body" id="ps-body-tax">
          ${_row('세액공제율',         _numInput('ps-tax-deduct',    _pct(p.tax.deductRate),    0.1, 0, 50),   '%')}
          ${_row('연금세율 (55~69세)', _numInput('ps-tax-rate5569',  _pct(p.tax.rate5569),      0.1, 0, 50),   '%')}
          ${_row('연금세율 (70~79세)', _numInput('ps-tax-rate7079',  _pct(p.tax.rate7079),      0.1, 0, 50),   '%')}
          ${_row('연금세율 (80세~)',   _numInput('ps-tax-rate80',    _pct(p.tax.rate80),        0.1, 0, 50),   '%')}
          ${_row('건보료율',           _numInput('ps-hi-rate',       _pct(p.healthInsurance.rate), 0.01, 0, 30), '%')}
          ${_row('건보료 연간상승률',  _numInput('ps-hi-raise',      _pct(p.healthInsurance.annualRaise), 0.1, 0, 20), '%/년')}
          ${_row('장기요양보험료율',   _numInput('ps-ltc-rate',      _pct(p.healthInsurance.ltcRate), 0.1, 0, 50), '% (건보료 대비)')}
          ${_row('피부양자 소득기준',  _wonInput('ps-dep-income',    p.healthInsurance.dependentIncomeLimit), '원/년')}
          ${_row('사적연금 면제 하한', _wonInput('ps-pension-exempt', p.healthInsurance.pensionExemptLimit), '원/년')}
        </div>
      </div>

      <!-- 고급 설정: 부동산 -->
      <div class="ps-card ps-advanced-card">
        <button class="ps-advanced-toggle" id="ps-toggle-property">
          <span>부동산</span>
          <span class="ps-toggle-arrow">▼</span>
        </button>
        <div class="ps-advanced-body" id="ps-body-property">
          ${_row('아파트 공시가격',  _wonInput('ps-prop-price', p.property.publicPrice), '원')}
          ${_row('연간 상승률',      _numInput('ps-prop-raise', _pct(p.property.annualRaise), 0.1, 0, 30), '%/년')}
          ${_row('소유 지분',        _numInput('ps-prop-ratio', (p.property.ownershipRatio * 100).toFixed(0), 1, 0, 100), '%')}
        </div>
      </div>

      <!-- 고급 설정: O(리얼티인컴) 배당 (SELFREL-000) -->
      <div class="ps-card ps-advanced-card">
        <button class="ps-advanced-toggle" id="ps-toggle-realty">
          <span>O(리얼티인컴) 배당</span>
          <span class="ps-toggle-arrow">▼</span>
        </button>
        <div class="ps-advanced-body" id="ps-body-realty">
          ${_row('월 배당/주',   _numInput('ps-realty-div',        p.realty.monthlyDivPerShare, 0.0001, 0), '$/월 (분기 공시 후 갱신)')}
          ${_row('└ 연 환산',   _readOnly('ps-realty-div-annual', _realtyAnnualText(p)), '$/주·년 (월 값 × 12)')}
          ${_row('배당 성장률',  _numInput('ps-realty-div-growth', _pct(p.realty.divGrowthRate), 0.1, 0, 20), '%/년')}
          ${_row('환율',         _numInput('ps-realty-fx',         p.realty.fxRate, 0.1, 1), '원/$ (고정 가정)')}
          ${_row('공백기 시작 보유 주수', _nullableNumInput('ps-realty-shares-gap', p.selfReliance?.oSharesAtGap, 0.1, 0), '주 (자립률 카드용 보정, 비우면 엔진 값 — 엔진은 O 신규 매수 미반영)')}
          ${_row('배당 현금 사용 시작 나이', _nullableNumInput('ps-realty-cash-age', p.realty.cashUseStartAge, 1, 50, '미사용'), '세 (비우면 IRP1·IRP2 소진 시에만 현금 전환. 설정 시 인출 시작 이후부터 배당을 현금 사용·재투자 중단, 해외주식 매도와 무관)')}
        </div>
      </div>

      <!-- 고급 설정: 주택대출 상환 (PS-LOAN-001) -->
      <div class="ps-card ps-advanced-card">
        <button class="ps-advanced-toggle" id="ps-toggle-loan">
          <span>주택대출 상환</span>
          <span class="ps-toggle-arrow">▼</span>
        </button>
        <div class="ps-advanced-body" id="ps-body-loan">
          <p class="ps-setting-note ps-note-info">대출 원금을 0원으로 두면 대출을 반영하지 않은 낙관 데이터가 됩니다. 대출 실행 후 실제 금액·금리·기간으로 수정하세요. 자립률 계산에는 포함되지 않고 상환액만 표시합니다.</p>
          ${_row('대출 원금',       _wonInput('ps-loan-principal', p.loan.principal), '원 (0 = 대출 없음)')}
          ${_row('금리',            _numInput('ps-loan-rate', _pct(p.loan.rate), 0.01, 0, 20), '%/년 (실제 금리 확정 시 수정)')}
          ${_row('상환 기간',       _numInput('ps-loan-term', p.loan.termYears, 1, 1, 50), '년 (원리금균등)')}
          ${_row('대출 실행월',     _textInput('ps-loan-start', p.loan.startYM, 'YYYY-MM'))}
          ${_row('위로금 일시상환', _wonInput('ps-loan-prepay', p.loan.prepayAmount), '원 (퇴직월 일시상환, 상환 후 기간 유지)')}
        </div>
      </div>

      <!-- 고급 설정: 해외주식 매도 (부족분 충당) -->
      <div class="ps-card ps-advanced-card">
        <button class="ps-advanced-toggle" id="ps-toggle-overseas-sale">
          <span>해외주식 매도 (부족분 충당)</span>
          <span class="ps-toggle-arrow">▼</span>
        </button>
        <div class="ps-advanced-body" id="ps-body-overseas-sale">
          ${_row('취득원가율', _numInput('ps-os-cost-ratio', (p.overseasSale.costBasisRatio * 100).toFixed(0), 1, 0, 100), '% (매도액 대비 원가)')}
          ${_row('양도소득세율', _numInput('ps-os-tax-rate', _pct(p.overseasSale.capitalGainsTaxRate), 0.1, 0, 50), '%')}
          ${_row('연간 기본공제', _wonInput('ps-os-exempt', p.overseasSale.annualExemption), '원/년')}
        </div>
      </div>

      <!-- 고급 설정: 초기값 / 고정값 -->
      <div class="ps-card ps-advanced-card">
        <button class="ps-advanced-toggle" id="ps-toggle-init">
          <span>초기값 / 고정값</span>
          <span class="ps-toggle-arrow">▼</span>
        </button>
        <div class="ps-advanced-body" id="ps-body-init">
          <p class="ps-setting-note ps-note-info">잔액 6종은 Firebase 실적에서 자동 계산 — 수동 변경 불가 (퇴직·국민연금 항목은 저장됨)</p>
          ${_row('개인연금저축 잔액', _readOnly('ps-init-pension', _fmtWon(ib.연금저축 || 0)))}
          ${_row('IRP 1 잔액',       _readOnly('ps-init-irp1',    _fmtWon(ib.IRP1     || 0)))}
          ${_row('IRP 2 잔액',       _readOnly('ps-init-irp2',    _fmtWon(ib.IRP2     || 0)))}
          ${_row('ISA 잔액',         _readOnly('ps-init-isa',     _fmtWon(ib.ISA      || 0)))}
          ${_row('RIA 잔액',         _readOnly('ps-init-ria',     _fmtWon(ib.RIA      || 0)))}
          ${_row('해외주식 잔액',    _readOnly('ps-init-overseas', _fmtWon(ib.해외주식 || 0)))}
          <div class="ps-divider"></div>
          ${_row('휴직 시작',   _textInput('ps-leave-start',   p.leave?.startYM || '',   'YYYY-MM (비우면 미사용)'), 'DC 적립·국민연금 기준소득이 휴직~퇴직 구간에 줄어듦 (LEAVE-001)')}
          ${_row('휴직 중 월 납입액', _wonInput('ps-leave-base', p.pension.leaveBaseMonthly, true), '원/월 · 연금저축 기본납입, 휴직~퇴직 구간 (비우면 기본납입 그대로, LEAVE-004)')}
          ${_row('퇴직 시점',   _textInput('ps-retire-ym',     p.retire.ym,              'YYYY-MM'))}
          ${_row('퇴직금 방식', _selectInput('ps-retire-mode', [
            { value: 'manual', label: '직접 입력 (기본)' },
            { value: 'dc',     label: 'DC 자동 계산' }
          ], p.retire.severanceMode || 'manual'))}
          ${_row('퇴직금',      _wonInput('ps-retire-pay',     p.retire.severancePay), '원 (직접 입력일 때 사용)')}
          ${_row('국민연금 시작', _textInput('ps-natl-start',  p.nationalPension.startYM, 'YYYY-MM'))}
          ${_row('국민연금 월액 방식', _selectInput('ps-natl-mode', [
            { value: 'manual',  label: '직접 입력 (기본)' },
            { value: 'formula', label: '공단 산식 (휴직·퇴직 반영)' }
          ], p.nationalPension.calcMode || 'manual'))}
          ${_row('국민연금 월액', _wonInput('ps-natl-monthly', p.nationalPension.monthly), '원/월, 현재가치 (직접 입력일 때 사용)')}
          <p class="ps-setting-note" id="ps-derived-note">${_derivedNoteText(p)}</p>
        </div>
      </div>

      <!-- 설정 초기화 (PS-PARAMS-PERSIST-001) -->
      <div class="ps-card">
        <button class="ps-advanced-toggle" id="ps-params-reset" type="button">
          <span>설정 초기화</span>
        </button>
        <span class="ps-setting-note" id="ps-params-status" style="display:none;font-size:11px">이 기기에만 저장됨</span>
      </div>

    </div>
    `;

    // 사적연금 인출 설정 카드 (인출 시뮬레이터 옆 사이드바에 별도 렌더)
    const wdContainer = document.getElementById('pension-wd-settings');
    if (wdContainer) wdContainer.innerHTML = _renderWithdrawalCard(p);

    // 초기 ISA 금액 표시
    _updateISAAmounts();

    if (typeof PensionParamsStore !== 'undefined') PensionParamsStore.syncStatus();
  }

  // ─── bind() ──────────────────────────────────────────────────────────────

  function bind() {
    // ── 수익률 ──
    _bindNum('ps-rate-pension', v => ({ rates: { 연금저축: v / 100 } }));
    _bindNum('ps-rate-irp1',    v => ({ rates: { IRP1: v / 100 } }));
    _bindNum('ps-rate-irp2',    v => ({ rates: { IRP2: v / 100 } }));
    _bindNum('ps-rate-overseas',v => ({ rates: { 해외주식: v / 100 } }));
    _bindNum('ps-rate-ria',     v => ({ rates: { RIA: v / 100, ISA: v / 100 } }));
    _bindNum('ps-rate-voo',     v => ({ rates: { VOO: v / 100 } }));
    _bindNum('ps-inflation-rate', v => ({ inflation: { annualRate: v / 100 } }));

    // ── VOO 매도 ──
    _bindText('ps-voo-start',    v => ({ voo: { startYM: v } }));
    _bindNum('ps-voo-interval',  v => ({ voo: { intervalWeeks: v } }));
    _bindNum('ps-voo-quantity',  v => ({ voo: { quantity: v } }));
    _bindWon('ps-voo-price',     v => ({ voo: { priceKRW: v } }));
    _bindWon('ps-pension-base',  v => ({ pension: { baseMonthly: v } }));

    // ── ISA 이체 ──
    _bindText('ps-isa-join', v => ({ isa: { joinYM: v } }));
    _bindText('ps-isa-transfer-start', v => {
      setTimeout(_updateISAAmounts, 0);
      return { isa: { transferStartYM: v } };
    });
    _bindNum('ps-isa-transfer-month', v => ({ isa: { transferRepeatMonth: v } }));
    _bindWon('ps-tax-sep', v => ({ tax: { separateTaxThreshold: v } }));

    // ── 인출 설정 (§13) ──
    _bindNum('ps-wd-start-age',    v => ({ withdrawal: { startAge: v } }));
    _bindWon('ps-wd-monthly',      v => ({ withdrawal: { monthlyTarget: v } }));
    _bindNullableWon('ps-wd-phase1', v => ({ withdrawal: { phase1Target: v } }));
    _bindNullableWon('ps-leave-base', v => ({ pension: { leaveBaseMonthly: v } }));
    _bindNum('ps-wd-phase2-age',   v => ({ withdrawal: { phase2StartAge: v } }));
    _bindWon('ps-wd-irp-monthly',  v => ({ withdrawal: { irp2MonthlyTarget: v } }));
    _bindSelect('ps-wd-excess-mode', v => ({ withdrawal: { excessMode: v } }));
    _bindSelect('ps-oldpension-type', v => ({ oldPension: { payoutType: v } }));
    _bindNum('ps-wd-irp2-start-age', v => ({ irp2: { withdrawalStartAge: v } }));

    // ── 세율 & 건보료 ──
    _bindNum('ps-tax-deduct',    v => ({ tax: { deductRate: v / 100 } }));
    _bindNum('ps-tax-rate5569',  v => ({ tax: { rate5569: v / 100 } }));
    _bindNum('ps-tax-rate7079',  v => ({ tax: { rate7079: v / 100 } }));
    _bindNum('ps-tax-rate80',    v => ({ tax: { rate80: v / 100 } }));
    _bindNum('ps-hi-rate',       v => ({ healthInsurance: { rate: v / 100 } }));
    _bindNum('ps-hi-raise',      v => ({ healthInsurance: { annualRaise: v / 100 } }));
    _bindNum('ps-ltc-rate',      v => ({ healthInsurance: { ltcRate: v / 100 } }));
    _bindWon('ps-dep-income',    v => ({ healthInsurance: { dependentIncomeLimit: v } }));
    _bindWon('ps-pension-exempt',v => ({ healthInsurance: { pensionExemptLimit: v } }));

    // ── 부동산 ──
    _bindWon('ps-prop-price', v => ({ property: { publicPrice: v } }));
    _bindNum('ps-prop-raise', v => ({ property: { annualRaise: v / 100 } }));
    _bindNum('ps-prop-ratio', v => ({ property: { ownershipRatio: v / 100 } }));

    // ── 해외주식 매도 (부족분 충당) ──
    _bindNum('ps-os-cost-ratio', v => ({ overseasSale: { costBasisRatio: v / 100 } }));
    _bindNum('ps-os-tax-rate',   v => ({ overseasSale: { capitalGainsTaxRate: v / 100 } }));
    _bindWon('ps-os-exempt',     v => ({ overseasSale: { annualExemption: v } }));

    // ── O(리얼티인컴) 배당 (SELFREL-000) ──
    _bindNum('ps-realty-div', v => {
      setTimeout(_updateRealtyAnnual, 0);
      return { realty: { monthlyDivPerShare: Math.max(0, v) } };
    });
    _bindNum('ps-realty-div-growth', v => ({ realty: { divGrowthRate: v / 100 } }));
    _bindNum('ps-realty-fx',         v => ({ realty: { fxRate: Math.max(1, v) } }));
    _bindNullableNum('ps-realty-shares-gap', v => ({ selfReliance: { oSharesAtGap: v } }));
    _bindNullableNum('ps-realty-cash-age',   v => ({ realty: { cashUseStartAge: v == null ? null : Math.min(100, Math.max(50, Math.round(v))) } }));

    // ── 주택대출 상환 (PS-LOAN-001) ──
    _bindWon('ps-loan-principal', v => ({ loan: { principal: v } }));
    _bindNum('ps-loan-rate',      v => ({ loan: { rate: Math.max(0, v) / 100 } }));
    _bindNum('ps-loan-term',      v => ({ loan: { termYears: Math.max(1, Math.round(v)) } }));
    _bindText('ps-loan-start',    v => ({ loan: { startYM: v } }));
    _bindWon('ps-loan-prepay',    v => ({ loan: { prepayAmount: v } }));

    // ── 고정값 (퇴직/국민연금) ──
    _bindText('ps-retire-ym',    v => ({ retire: { ym: v } }));
    _bindSelect('ps-retire-mode', v => ({ retire: { severanceMode: v } }));
    _bindSelect('ps-natl-mode',   v => ({ nationalPension: { calcMode: v } }));
    // 휴직 시작: 비우면 null(미사용) — _bindText는 빈 값을 무시하므로 별도 바인딩
    (() => {
      const el = document.getElementById('ps-leave-start');
      if (!el) return;
      el.addEventListener('change', () => {
        const v = el.value.trim();
        if (v === '') { _setYmError(el, null); _commit({ leave: { startYM: null } }); return; }
        if (!_YM_RE.test(v)) { syncFromState(); _setYmError(el, 'YYYY-MM 형식이어야 합니다 (예: 2027-05)'); return; }
        _setYmError(el, null);
        _commit({ leave: { startYM: v } });
      });
    })();
    _bindWon('ps-retire-pay',    v => ({ retire: { severancePay: v } }));
    _bindText('ps-natl-start',   v => ({ nationalPension: { startYM: v } }));
    _bindWon('ps-natl-monthly',  v => ({ nationalPension: { monthly: v } }));

    // ── 고급 설정 토글 ──
    _bindToggle('ps-toggle-tax',      'ps-body-tax');
    _bindToggle('ps-toggle-property', 'ps-body-property');
    _bindToggle('ps-toggle-realty',   'ps-body-realty');
    _bindToggle('ps-toggle-loan',     'ps-body-loan');
    _bindToggle('ps-toggle-overseas-sale', 'ps-body-overseas-sale');
    _bindToggle('ps-toggle-init',     'ps-body-init');

    // ── 설정 초기화 ──
    const resetBtn = document.getElementById('ps-params-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', async () => {
        if (!confirm('저장된 설정을 모두 지우고 기본값으로 되돌릴까요?')) return;
        if (typeof PensionParamsStore === 'undefined') return;
        await PensionParamsStore.reset();
        PensionState.update({});
        refreshViews();
      });
    }
  }

  /** 설정 입력창·차트·테이블을 현재 state 기준으로 다시 그림 (원격 적용/초기화 경로 전용) */
  function refreshViews() {
    syncFromState();
    try {
      if (typeof PensionChart !== 'undefined' && PensionState.result) {
        const slider = document.getElementById('pension-period-slider');
        const steps = [1, 2, 3, 5, 8, 10, 15, 20, 30, 48];
        const years = slider ? (steps[parseInt(slider.value)] ?? 3) : 3;
        PensionChart.updateAll(PensionState.result, years);
      }
      if (typeof PensionTable !== 'undefined') PensionTable.render(PensionState.result);
    } catch (e) {
      console.warn('[PensionSettings] refreshViews 실패:', e);
    }
  }

  // ─── syncFromState() ─────────────────────────────────────────────────────

  function syncFromState() {
    const p  = PensionState.params;
    const ib = PensionState.actual?.initialBalances || {};

    _setVal('ps-rate-pension',   _pct(p.rates.연금저축));
    _setVal('ps-rate-irp1',      _pct(p.rates.IRP1));
    _setVal('ps-rate-irp2',      _pct(p.rates.IRP2));
    _setVal('ps-rate-overseas',  _pct(p.rates.해외주식));
    _setVal('ps-rate-ria',       _pct(p.rates.RIA));
    _setVal('ps-rate-voo',       _pct(p.rates.VOO));
    _setVal('ps-inflation-rate', _pct(p.inflation.annualRate));

    _setVal('ps-voo-start',      p.voo.startYM);
    _setVal('ps-voo-interval',   p.voo.intervalWeeks);
    _setVal('ps-voo-quantity',   p.voo.quantity);
    _setVal('ps-voo-price',      psFormatWonInput(p.voo.priceKRW));
    _setVal('ps-pension-base',   psFormatWonInput(p.pension.baseMonthly));

    _setVal('ps-isa-join',       p.isa.joinYM);
    _setVal('ps-isa-transfer-start', p.isa.transferStartYM);
    _setVal('ps-isa-transfer-month', p.isa.transferRepeatMonth);
    _setVal('ps-tax-sep',        psFormatWonInput(p.tax.separateTaxThreshold));

    _setVal('ps-wd-start-age',    p.withdrawal.startAge);
    _setVal('ps-wd-monthly',      psFormatWonInput(p.withdrawal.monthlyTarget));
    _setVal('ps-wd-phase1',       p.withdrawal.phase1Target == null ? '' : psFormatWonInput(p.withdrawal.phase1Target));
    _setVal('ps-wd-phase2-age',   p.withdrawal.phase2StartAge ?? 61);
    _setVal('ps-wd-irp-monthly',  psFormatWonInput(p.withdrawal.irp2MonthlyTarget));
    _setVal('ps-wd-excess-mode',  p.withdrawal.excessMode);
    _setVal('ps-oldpension-type', p.oldPension?.payoutType || 'fixed10');
    _setVal('ps-wd-irp2-start-age', p.irp2.withdrawalStartAge);

    _setVal('ps-tax-deduct',     _pct(p.tax.deductRate));
    _setVal('ps-tax-rate5569',   _pct(p.tax.rate5569));
    _setVal('ps-tax-rate7079',   _pct(p.tax.rate7079));
    _setVal('ps-tax-rate80',     _pct(p.tax.rate80));
    _setVal('ps-hi-rate',        _pct(p.healthInsurance.rate));
    _setVal('ps-hi-raise',       _pct(p.healthInsurance.annualRaise));
    _setVal('ps-ltc-rate',       _pct(p.healthInsurance.ltcRate));
    _setVal('ps-dep-income',     psFormatWonInput(p.healthInsurance.dependentIncomeLimit));
    _setVal('ps-pension-exempt', psFormatWonInput(p.healthInsurance.pensionExemptLimit));

    _setVal('ps-prop-price',     psFormatWonInput(p.property.publicPrice));
    _setVal('ps-prop-raise',     _pct(p.property.annualRaise));
    _setVal('ps-prop-ratio',     (p.property.ownershipRatio * 100).toFixed(0));

    _setVal('ps-realty-div',        p.realty.monthlyDivPerShare);
    _setVal('ps-realty-div-growth', _pct(p.realty.divGrowthRate));
    _setVal('ps-realty-fx',         p.realty.fxRate);
    _setVal('ps-realty-shares-gap', p.selfReliance?.oSharesAtGap);
    _setVal('ps-realty-cash-age',   p.realty.cashUseStartAge);
    _updateRealtyAnnual();

    _setVal('ps-loan-principal', psFormatWonInput(p.loan.principal));
    _setVal('ps-loan-rate',      _pct(p.loan.rate));
    _setVal('ps-loan-term',      p.loan.termYears);
    _setVal('ps-loan-start',     p.loan.startYM);
    _setVal('ps-loan-prepay',    psFormatWonInput(p.loan.prepayAmount));

    _setVal('ps-os-cost-ratio', (p.overseasSale.costBasisRatio * 100).toFixed(0));
    _setVal('ps-os-tax-rate',   _pct(p.overseasSale.capitalGainsTaxRate));
    _setVal('ps-os-exempt',     psFormatWonInput(p.overseasSale.annualExemption));

    _setVal('ps-retire-ym',      p.retire.ym);
    _setVal('ps-leave-start',    p.leave?.startYM || '');
    _setVal('ps-leave-base',     p.pension.leaveBaseMonthly == null ? '' : psFormatWonInput(p.pension.leaveBaseMonthly));
    _setVal('ps-retire-mode',    p.retire.severanceMode || 'manual');
    _setVal('ps-natl-mode',      p.nationalPension.calcMode || 'manual');
    { const n = document.getElementById('ps-derived-note'); if (n) n.textContent = _derivedNoteText(p); }
    _setVal('ps-retire-pay',     psFormatWonInput(p.retire.severancePay));
    _setVal('ps-natl-start',     p.nationalPension.startYM);
    _setVal('ps-natl-monthly',   psFormatWonInput(p.nationalPension.monthly));

    // 초기 잔액 (읽기전용)
    _setVal('ps-init-pension',  _fmtWon(ib.연금저축 || 0));
    _setVal('ps-init-irp1',     _fmtWon(ib.IRP1     || 0));
    _setVal('ps-init-irp2',     _fmtWon(ib.IRP2     || 0));
    _setVal('ps-init-isa',      _fmtWon(ib.ISA      || 0));
    _setVal('ps-init-ria',      _fmtWon(ib.RIA      || 0));
    _setVal('ps-init-overseas', _fmtWon(ib.해외주식  || 0));

    _updateISAAmounts();
  }

  // ─── 내부: 이벤트 바인딩 헬퍼 ────────────────────────────────────────────

  /** state 갱신 + 영속화 (PS-PARAMS-PERSIST-001) */
  function _commit(patch) {
    PensionState.update(patch);
    { const n = document.getElementById('ps-derived-note'); if (n) n.textContent = _derivedNoteText(PensionState.params); }
    if (typeof PensionParamsStore !== 'undefined') {
      PensionParamsStore.record(patch).catch(e => console.warn('[PensionSettings] 저장 실패:', e));
    }
  }

  function _bindNum(id, toPatch) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => {
      const v = parseFloat(el.value);
      if (isNaN(v)) return;
      _commit(toPatch(v));
    });
  }

  /** 원 단위 금액 입력창 바인딩 — 타이핑 중 콤마 실시간 포맷 + 저장 시 콤마 제거 후 파싱 */
  function _bindWon(id, toPatch) {
    const el = document.getElementById(id);
    if (!el) return;
    psAttachWonInputFormatter(el);
    el.addEventListener('change', () => {
      const v = parseFloat(String(el.value || '').replace(/,/g, ''));
      if (isNaN(v)) return;
      _commit(toPatch(v));
    });
  }

  /** 빈 입력 = null(비활성) 허용 금액 입력창 바인딩 (PS-TWOSTAGE-001) */
  /** 빈 값 허용 숫자 입력 바인딩 — 빈 칸이면 null(엔진 값 사용), 음수·NaN은 무시. SELFREL-001 */
  function _bindNullableNum(id, toPatch) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => {
      const raw = String(el.value || '').trim();
      if (raw === '') { _commit(toPatch(null)); return; }
      const v = parseFloat(raw);
      if (isNaN(v) || v < 0) return;
      _commit(toPatch(v));
    });
  }

  function _bindNullableWon(id, toPatch) {
    const el = document.getElementById(id);
    if (!el) return;
    psAttachWonInputFormatter(el);
    el.addEventListener('change', () => {
      const raw = String(el.value || '').replace(/,/g, '').trim();
      if (raw === '') { _commit(toPatch(null)); return; }
      const v = parseFloat(raw);
      if (isNaN(v) || v < 0) return;
      _commit(toPatch(v));
    });
  }

  // YYYY-MM 검증 대상 입력 (PS-PARAMS-PERSIST-001)
  const _YM_IDS = ['ps-loan-start', 'ps-retire-ym', 'ps-natl-start', 'ps-isa-join', 'ps-isa-transfer-start', 'ps-voo-start'];
  const _YM_RE  = /^\d{4}-(0[1-9]|1[0-2])$/;

  function _setYmError(el, msg) {
    let err = document.getElementById(el.id + '-err');
    if (!msg) { if (err) err.remove(); return; }
    if (!err) {
      err = document.createElement('span');
      err.id = el.id + '-err';
      err.className = 'ps-setting-note';
      err.style.cssText = 'color:#f87171;font-size:11px';
      el.insertAdjacentElement('afterend', err);
    }
    err.textContent = msg;
  }

  function _bindText(id, toPatch) {
    const el = document.getElementById(id);
    if (!el) return;
    const checkYM = _YM_IDS.includes(id);
    el.addEventListener('change', () => {
      const v = el.value.trim();
      if (!v) return;
      if (checkYM) {
        if (!_YM_RE.test(v)) {
          syncFromState();   // 값은 직전 유효값으로 복원 (저장·계산 없음)
          _setYmError(el, 'YYYY-MM 형식이어야 합니다 (예: 2028-12)');
          return;
        }
        _setYmError(el, null);
      }
      _commit(toPatch(v));
    });
  }

  function _bindSelect(id, toPatch) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => {
      _commit(toPatch(el.value));
    });
  }

  function _setVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val ?? '';
  }

  // ─── 공개 API ────────────────────────────────────────────────────────────

  return { render, bind, syncFromState, refreshViews };

})();
