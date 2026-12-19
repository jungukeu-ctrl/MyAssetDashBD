// ═══════════════════════════════════════════
//  ★ 차트 인스턴스 변수
// ═══════════════════════════════════════════
let donutChart = null, barChart = null, lineChart = null, returnChart = null;
let barChartSelectedMonth = null; // null = latest
let barMonthsList = []; // 슬라이더용 월 목록 (오래된 순)

// RIA 투자금 조정 헬퍼 (선 그래프·요약 totalInvest·막대그래프 공용)
// RIA는 2026-03에 해외계좌에서 주식 출고됨 → invest[0]에 RIA 매입금 포함된 채로 집계됨.
// 2026-03 이후 월만 해외(idx=0)에서 RIA 매입금 차감, RIA(idx=10)에 복원 → 총합 불변.
function _adjInvest(r, idx) {
  const riaInvest  = state['ria']?.investVal || 0;
  const riaStartYm = state['ria']?.riaStartYm || '2026-03';
  const afterRia   = (r.date?.slice(0, 7) || '') >= riaStartYm;
  if (idx === 10) return afterRia ? riaInvest : 0;
  if (idx === 0)  return (r.invest?.[0] || 0) - (afterRia ? riaInvest : 0);
  return r.invest?.[idx] || 0;
}

// ═══════════════════════════════════════════
//  ★ 전체 렌더
// ═══════════════════════════════════════════
function renderAll() {

  MANUAL_KEYS.forEach(k => {
    const d  = state[k] || {};
    const el = document.getElementById('val-' + k);
    if (el) el.textContent = fmt(d.val || 0);
    const sub = document.getElementById('sub-' + k);
    if (sub) {
      if (k === 'pension-natl') {
        sub.innerHTML = (d.memo ? d.memo.replace(/\n/g,'<br>') + '<br>' : '') + '<span style="color:var(--text3)">⚠ 참고용 — 총 자산 합산 제외</span>';
      } else if (k === 'irp1' || k === 'irp2') {
        const idxMap   = { 'irp1':7, 'irp2':8 };
        const idx      = idxMap[k];
        const latest   = (kiData?.combined?.length > 0) ? kiData.combined[kiData.combined.length - 1] : null;
        const kiEval   = latest ? (latest.eval[idx]   || 0) : 0;
        const kiInvest = latest ? (latest.invest[idx] || 0) : 0;
        if (kiEval > 0) {
          el.textContent = fmt(kiEval / 10000);
          const invest   = kiInvest > 0 ? kiInvest : (d.val || 0) * 10000;
          const pnl      = kiEval - invest;
          const pnlColor = pnl >= 0 ? 'var(--teal)' : '#ff6b6b';
          const pnlSign  = pnl >= 0 ? '+' : '';
          const memoStr  = d.memo ? d.memo.replace(/\n/g,'<br>') + '<br>' : '';
          const investSrc = kiInvest > 0 ? '' : ' <span style="color:var(--text3);font-size:10px">(수동)</span>';
          sub.innerHTML  = memoStr + `투자금 ${fmt(invest/10000)}만${investSrc} · 평가 <b style="color:var(--gold2)">${fmt(kiEval/10000)}만</b> <span style="color:${pnlColor}">(${pnlSign}${fmt(pnl/10000)}만)</span>`;
        } else {
          sub.innerHTML = d.memo ? d.memo.replace(/\n/g,'<br>') : '✎ 카드를 눌러 수정';
        }
      } else if (k === 'apt-owned' && d.jeonse > 0) {
        const net = (d.val || 0) - (d.jeonse || 0);
        sub.innerHTML = (d.memo ? d.memo.replace(/\n/g,'<br>') + '<br>' : '') + '<span style="color:var(--text3)">전세보증금 -' + (d.jeonse||0).toLocaleString() + '만 → 순자산 <b style="color:var(--gold2)">' + net.toLocaleString() + '만</b></span>';
      } else if (k === 'bank-housing') {
        const memoStr = d.memo ? d.memo.replace(/\n/g,'<br>') + '<br>' : '';
        sub.innerHTML = memoStr + '<span style="color:var(--blue);font-size:10px">🏢 부동산 자산으로 분류됨</span>';
      } else if (k === 'bank-rent' || k === 'bank-general') {
        const memoStr = d.memo ? d.memo.replace(/\n/g,'<br>') + '<br>' : '';
        sub.innerHTML = memoStr + '<span style="color:var(--teal);font-size:10px">💰 금융자산으로 분류됨</span>';
      } else {
        sub.innerHTML = d.memo ? d.memo.replace(/\n/g,'<br>') : '✎ 카드를 눌러 수정';
      }
    }
  });

  const TOSS_MAP = {
    'toss-obil':     ['val-toss-obil',    'date-toss-obil'],
    'toss-overseas': ['val-toss-overseas', 'date-toss-overseas'],
    'toss-pension':  ['val-toss-pension',  'date-toss-pension'],
    'toss-practice': ['val-toss-practice', 'date-toss-practice'],
  };
  Object.entries(TOSS_MAP).forEach(([k, [valId, dateId]]) => {
    const d     = state[k] || {};
    const valEl = document.getElementById(valId);
    if (valEl) valEl.textContent = fmt(d.val || 0);
    const dateEl = document.getElementById(dateId);
    if (dateEl && d.date) {
      if (d.isFallback) {
        dateEl.textContent = '최종 데이터: ' + d.date + ' (이번 달 미조회)';
        dateEl.style.color = 'var(--orange)';
      } else {
        dateEl.textContent = '기준: ' + d.date;
        dateEl.style.color = '';
      }
    }
  });

  // 개인연금저축 카드 — 삼성증권 eval[3]/invest[3] + 토스모으기 합산
  {
    const tpLatest  = kiData?.combined?.length ? kiData.combined[kiData.combined.length - 1] : null;
    const kiEval    = tpLatest?.eval[3]   || 0;
    const kiInvest  = tpLatest?.invest[3] || 0;
    const tossVal   = state['toss-pension']?.val || 0;
    const totalEval   = kiEval;              // eval[3]에 이미 삼성+토스 합산됨
    const totalInvest = kiInvest + tossVal;

    const valEl = document.getElementById('val-toss-pension');
    if (valEl && totalEval > 0) {
      valEl.textContent = totalEval.toLocaleString('ko-KR');
      valEl.style.color = 'var(--purple, #b089f0)';
    }

    const subTp = document.getElementById('sub-toss-pension');
    if (subTp) {
      if (totalInvest > 0) {
        const pnl      = totalEval - totalInvest;
        const pnlColor = pnl >= 0 ? 'var(--teal)' : '#ff6b6b';
        const pnlSign  = pnl >= 0 ? '+' : '';
        const kiPart   = kiInvest > 0 ? `${fmt(kiInvest/10000)}만(삼성증권)` : '';
        const tossPart = tossVal  > 0 ? `${fmt(tossVal/10000)}만(토스)` : '';
        const parts    = [kiPart, tossPart].filter(Boolean).join(' + ');
        subTp.innerHTML = `투자금 ${fmt(totalInvest/10000)}만${parts ? ` = ${parts}` : ''} <span style="color:${pnlColor}">(${pnlSign}${fmt(pnl/10000)}만)</span>`;
      } else if (tossVal > 0) {
        subTp.textContent = `토스모으기 ${fmt(tossVal/10000)}만`;
      } else {
        subTp.textContent = '';
      }
    }
  }

  // 은행섹션 개인연금저축모으기 카드 렌더
  {
    const tp      = state['toss-pension'] || {};
    const bankEl  = document.getElementById('val-toss-pension-bank');
    const dateEl  = document.getElementById('date-toss-pension-bank');
    if (bankEl) bankEl.textContent = fmt(tp.val || 0);
    if (dateEl && tp.date) {
      dateEl.textContent = '기준: ' + tp.date;
    }
  }

  // ISA 수동 카드 렌더 (작업 F)
  [
    { key: 'isa', color: '#5bc8af', evalIdx: 9 },
  ].forEach(({ key, color, evalIdx }) => {
    const d      = state[key];
    const valEl  = document.getElementById('val-' + key);
    const unitEl = document.getElementById('unit-' + key);
    const subEl  = document.getElementById('sub-' + key);
    if (!valEl) return;
    const latest_ = kiData?.combined?.length ? kiData.combined[kiData.combined.length - 1] : null;
    const evalu   = (evalIdx !== null && latest_?.eval) ? (latest_.eval[evalIdx] || 0) : 0;
    const invest  = d?.val || 0;
    const displayVal = evalu > 0 ? evalu : invest;
    if (displayVal > 0 || d?.val !== undefined) {
      valEl.textContent = displayVal.toLocaleString('ko-KR');
      valEl.style.color = color;
      if (unitEl) unitEl.textContent = evalu > 0 ? '원 (평가)' : '원';
      if (subEl) {
        if (evalu > 0 && invest > 0) {
          const pnl      = evalu - invest;
          const pnlColor = pnl >= 0 ? 'var(--teal)' : '#ff6b6b';
          const pnlSign  = pnl >= 0 ? '+' : '';
          subEl.innerHTML = (d?.date ? '기준: ' + d.date + '<br>' : '') +
            `투자금 ${fmtWon(invest)} · 평가 <b style="color:var(--gold2)">${fmtWon(evalu)}</b> <span style="color:${pnlColor}">(${pnlSign}${fmtWon(pnl)})</span>`;
        } else {
          subEl.textContent = d?.date ? '기준: ' + d.date : '✎ 클릭해 잔액 입력';
        }
      }
    } else {
      valEl.textContent = '—';
      valEl.style.color = '';
      if (unitEl) unitEl.textContent = '원';
      if (subEl) subEl.textContent = '✎ 클릭해 잔액 입력';
    }
  });

  updateGoal();
  renderMissingUpdates();
}

// ═══════════════════════════════════════════
//  ★ 이번 달 미입력 계좌 안내 (DASHBOARD-REALTIME-001, 2026-12-13)
//  read-only: eval[]/invest[] 값 자체는 건드리지 않고, entry.submitted 메타데이터만 읽는다.
// ═══════════════════════════════════════════
function renderMissingUpdates() {
  const el = document.getElementById('missing-updates-banner');
  if (!el) return;
  const thisYm = new Date().toISOString().slice(0, 7);
  const latest = kiData?.combined?.length ? kiData.combined[kiData.combined.length - 1] : null;
  const isCurrentMonth = !!latest && (latest.month || (latest.date || '').slice(0, 7)) === thisYm;
  const submitted = isCurrentMonth ? (latest.submitted || {}) : {};
  const missingIdx = AI_NAMES.map((_, i) => i).filter(i => !submitted[i]);
  if (!missingIdx.length) { el.style.display = 'none'; return; }
  const names   = missingIdx.map(i => AI_NAMES[i]).join(', ');
  const buttons = [...new Set(missingIdx.map(i => EVAL_INDEX_BUTTON[i]).filter(Boolean))].join(' · ');
  el.style.display = 'block';
  el.innerHTML = `⚠️ ${thisYm} 아직 업데이트 안 된 계좌: <b>${names}</b><br>필요한 입력: ${buttons}`;
}

// ═══════════════════════════════════════════
//  ★ 자산 합계 계산
// ═══════════════════════════════════════════
function totalOf(key) { return ((state[key] || {}).val || 0) * 10000; }

function updateTotals() {
  const aptOwnedGross = totalOf('apt-owned');
  const jeonse = ((state['apt-owned'] || {}).jeonse || 0) * 10000;
  const realty = (aptOwnedGross - jeonse) + totalOf('apt-rent') + totalOf('bank-housing');

  let kiFinancial = 0, kiPension = 0, kiIrp1 = 0, kiIrp2 = 0;
  let kiHasToss = false;
  if (kiData && kiData.combined && kiData.combined.length > 0) {
    const latest = kiData.combined[kiData.combined.length - 1];
    const ev = latest.eval || [];
    kiHasToss = !!latest._hasToss;
    [0, 1, 2, 4, 5, 6, 10].forEach(i => { kiFinancial += (ev[i] || 0); });
    kiPension += (ev[3] || 0);
    kiIrp1 = ev[7] || 0;
    kiIrp2 = ev[8] || 0;
  } else {
    ['kiwoom-overseas','kiwoom-ria','kiwoom-obil','kiwoom-practice','kiwoom-jasaju','kiwoom-byuldong','kiwoom-chobil'].forEach(k => {
      kiFinancial += (state[k]?.val || 0);
    });
  }

  const financial = totalOf('bank-rent') + totalOf('bank-general')
    + totalOf('stock-kr1') + totalOf('stock-kr2') + totalOf('stock-us')
    + (kiHasToss ? 0 : (state['toss-obil']?.val || 0) + (state['toss-overseas']?.val || 0))
    + kiFinancial;
  const irp1Val    = kiIrp1 > 0 ? kiIrp1 : totalOf('irp1');
  const irp2Val    = kiIrp2 > 0 ? kiIrp2 : totalOf('irp2');
  const tossPension = (kiHasToss && kiPension > 0) ? 0 : (state['toss-pension']?.val || 0);
  const pension    = irp1Val + irp2Val + tossPension + kiPension;
  const grand      = realty + financial + pension;

  document.getElementById('total-amount').textContent   = fmtWon(grand) + ' 원';
  document.getElementById('financial-total').textContent = fmtWon(financial);
  document.getElementById('realty-total').textContent    = fmtWon(realty);
  document.getElementById('pension-total').textContent   = fmtWon(pension);
  document.getElementById('chart-count').textContent     = fmtWon(grand);

  updateDonut(realty, financial, pension);
  updateAllocBar(realty, financial, pension, grand);
  return { grand, nonRealty: financial + pension };
}

function updateGoal() {
  const { grand, nonRealty } = updateTotals();
  const targetWon = (goal.target || 0) * 10000;
  const pct = targetWon > 0 ? Math.min(100, (grand / targetWon) * 100) : 0;
  document.getElementById('goal-name').textContent    = goal.name || '총 목표자산';
  document.getElementById('goal-pct').textContent     = pct.toFixed(1) + '%';
  document.getElementById('goal-bar').style.width     = pct + '%';
  document.getElementById('goal-current').textContent = '현재: ' + fmtWon(grand);
  document.getElementById('goal-target').textContent  = goal.target
    ? '목표: ' + (goal.target >= 10000 ? (goal.target/10000).toFixed(0) + '억' : goal.target.toLocaleString() + '만')
    : '목표 미설정';

  const finTargetWon = (goal.finTarget || 0) * 10000;
  const finPct = finTargetWon > 0 ? Math.min(100, (nonRealty / finTargetWon) * 100) : 0;
  document.getElementById('goal-fin-name').textContent    = goal.finName || '금융 목표자산';
  document.getElementById('goal-fin-pct').textContent     = finPct.toFixed(1) + '%';
  document.getElementById('goal-fin-bar').style.width     = finPct + '%';
  document.getElementById('goal-fin-current').textContent = '현재: ' + fmtWon(nonRealty);
  document.getElementById('goal-fin-target').textContent  = goal.finTarget
    ? '목표: ' + (goal.finTarget >= 10000 ? (goal.finTarget/10000).toFixed(0) + '억' : goal.finTarget.toLocaleString() + '만')
    : '목표 미설정';
}

// ═══════════════════════════════════════════
//  ★ 도넛 차트 + 할당 바
// ═══════════════════════════════════════════
function updateDonut(r, f, p) {
  if (!donutChart) return;
  const data  = [r, f, p];
  const total = data.reduce((a, b) => a + b, 0);
  donutChart.data.datasets[0].data = total > 0 ? data : [1,1,1];
  donutChart.update();
  const lg  = document.getElementById('legend');
  const pct = v => total > 0 ? ' ' + ((v / total) * 100).toFixed(0) + '%' : '';
  lg.innerHTML = CAT_LABELS.map((l, i) =>
    `<div class="legend-item"><div class="legend-dot" style="background:${CAT_COLORS[i]}"></div>${l}${pct([r,f,p][i])}</div>`
  ).join('');
}

function updateAllocBar(r, f, p, total) {
  const bar = document.getElementById('alloc-bar');
  if (!bar || total === 0) return;
  bar.innerHTML = [r, f, p].map((v, i) =>
    `<div class="alloc-seg" style="width:${((v / total) * 100).toFixed(1)}%;background:${CAT_COLORS[i]}"></div>`
  ).join('');
}

// ═══════════════════════════════════════════
//  ★ 차트 초기화
// ═══════════════════════════════════════════
function initCharts() {
  const ctx = document.getElementById('donut-chart').getContext('2d');
  donutChart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: CAT_LABELS, datasets: [{ data:[1,1,1], backgroundColor:CAT_COLORS, borderWidth:0, hoverOffset:4 }] },
    options: { cutout:'72%', plugins:{ legend:{ display:false }, tooltip:{ callbacks:{ label: c => ' ' + fmtWon(c.raw) + ' (' + ((c.raw/c.dataset.data.reduce((a,b)=>a+b,0))*100).toFixed(1) + '%)' } } }, animation:{ duration:600 } }
  });

  const bCtx = document.getElementById('bar-chart').getContext('2d');
  barChart = new Chart(bCtx, {
    type: 'bar',
    data: { labels:[], datasets:[
      { label:'투자금',   data:[], backgroundColor:'rgba(144,149,168,0.35)', borderColor:'rgba(144,149,168,0.6)', borderWidth:1, borderRadius:3 },
      { label:'평가금액', data:[], backgroundColor:[], borderWidth:0, borderRadius:3 }
    ]},
    options: { responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:true, position:'top', labels:{ color:'#9095a8', font:{ size:11 }, boxWidth:10, padding:12 } }, tooltip:{ callbacks:{ label: c => ' ' + c.dataset.label + ': ' + fmtWon(c.raw) } } },
      scales:{ x:{ ticks:{ color:'#9095a8', font:{ size:11 } }, grid:{ color:'#1e2030' } }, y:{ ticks:{ color:'#9095a8', font:{ size:10 }, callback: v => fmtWon(v) }, grid:{ color:'#1e2030' } } }
    }
  });

  const lCtx = document.getElementById('line-chart').getContext('2d');
  lineChart = new Chart(lCtx, {
    type: 'line',
    data: { labels:[], datasets:[
      { label:'총 평가금액', data:[], borderColor:'#c9a84c', backgroundColor:'rgba(201,168,76,0.08)', borderWidth:2, fill:true, tension:0.3, pointRadius:2, pointHoverRadius:5 },
      { label:'총 투자금',   data:[], borderColor:'#565a70', backgroundColor:'transparent', borderWidth:1.5, borderDash:[4,3], fill:false, tension:0.3, pointRadius:0 }
    ]},
    options: { responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:true, position:'top', labels:{ color:'#9095a8', font:{ size:11 }, boxWidth:10, padding:12 } },
        tooltip:{ callbacks:{ label: c => ' ' + c.dataset.label + ': ' + fmtWon(c.raw), afterBody: (items) => { if (items.length >= 2) { const eval_ = items[0].raw, inv = items[1].raw; if (inv > 0) return ['  수익률: ' + fmtPct((eval_/inv-1)*100)]; } return []; } } } },
      scales:{ x:{ ticks:{ color:'#9095a8', font:{ size:10 }, maxTicksLimit:8 }, grid:{ color:'#1e2030' } }, y:{ ticks:{ color:'#9095a8', font:{ size:10 }, callback: v => fmtWon(v) }, grid:{ color:'#1e2030' } } }
    }
  });

  const rCtx = document.getElementById('return-chart').getContext('2d');
  returnChart = new Chart(rCtx, {
    type: 'line',
    data: { labels:[], datasets:[] },
    options: { responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:true, position:'top', labels:{ color:'#9095a8', font:{ size:11 }, boxWidth:10, padding:12 } }, tooltip:{ callbacks:{ label: c => ' ' + c.dataset.label + ': ' + fmtPct(c.raw) } } },
      scales:{ x:{ ticks:{ color:'#9095a8', font:{ size:10 }, maxTicksLimit:10 }, grid:{ color:'#1e2030' } }, y:{ ticks:{ color:'#9095a8', font:{ size:10 }, callback: v => v + '%' }, grid:{ color:'#1e2030' }, afterDataLimits: scale => { scale.min = Math.floor(scale.min/10)*10 - 5; scale.max = Math.ceil(scale.max/10)*10 + 5; } } }
    }
  });
}

// ═══════════════════════════════════════════
//  ★ 키움 데이터 렌더
// ═══════════════════════════════════════════
function renderKiwoom() {
  if (!kiData || !kiData.combined || kiData.combined.length === 0) return;
  const latest = kiData.combined[kiData.combined.length - 1];
  const prev   = kiData.combined.length > 1 ? kiData.combined[kiData.combined.length - 2] : null;
  const AI  = AI_IDX;
  const th_ = kiData.tossHistory || {};
  const latestEv  = _evalWithToss(latest, th_);
  const latestInv = _investWithToss(latest, th_);
  const riaInvest  = state['ria']?.investVal || 0;
  const riaStartYm = state['ria']?.riaStartYm || '2026-03';
  const afterRia   = (latest.date?.slice(0, 7) || '') >= riaStartYm;

  let totalInvest = 0, totalEval = 0;
  MAIN_ACCOUNTS.forEach(a => {
    const i = AI[a];
    let inv;
    if (a === 'RIA') {
      inv = (latestEv[i] > 0) ? riaInvest : 0;
    } else {
      const raw = latestInv[i] || 0;
      inv = a === '해외' ? raw - (afterRia ? riaInvest : 0) : raw;
    }
    totalInvest += inv;
    totalEval   += latestEv[i] || 0;
  });

  const totalPnl = totalEval - totalInvest;
  const totalPct = totalInvest > 0 ? (totalEval / totalInvest - 1) * 100 : 0;
  const pctClass = totalPct >= 0 ? 'pct-pos' : 'pct-neg';
  let momEval = 0;
  if (prev) {
    const prevEv = _evalWithToss(prev, th_);
    MAIN_ACCOUNTS.forEach(a => { const i = AI[a]; momEval += (latestEv[i] || 0) - (prevEv[i] || 0); });
  }

  document.getElementById('kiwoom-summary').innerHTML = `
    <div class="ks-item"><div class="ks-label">기준일</div><div class="ks-val" style="font-size:14px">${latest.date}</div></div>
    <div class="ks-div"></div>
    <div class="ks-item"><div class="ks-label">총 투자금 (주요 8계좌)</div><div class="ks-val">${fmtWon(totalInvest)}</div></div>
    <div class="ks-div"></div>
    <div class="ks-item"><div class="ks-label">총 평가금액</div><div class="ks-val" style="color:var(--gold2)">${fmtWon(totalEval)}</div></div>
    <div class="ks-div"></div>
    <div class="ks-item"><div class="ks-label">평가손익</div><div class="ks-val ${totalPnl >= 0 ? 'pos' : 'neg'}">${fmtWon(totalPnl)}</div></div>
    <div class="ks-div"></div>
    <div class="ks-item"><div class="ks-label">수익률</div><div class="ks-val"><span class="k-pnl-pct ${pctClass}">${fmtPct(totalPct)}</span></div></div>
    ${prev ? `<div class="ks-div"></div><div class="ks-item"><div class="ks-label">전월 대비</div><div class="ks-val ${momEval>=0?'pos':'neg'}">${momEval>=0?'+':''}${fmtWon(momEval)}</div></div>` : ''}
  `;

  const ACCT_LABEL = { '퇴직연금001':'IRP 1', '퇴직연금002':'IRP 2' };
  // ISA·RIA 잔액 표시 전용 카드 (클릭 모달 없음 — 모달은 상단 버튼으로만 접근)
  const extraCards = [];
  [
    { key: 'isa', label: 'ISA(삼성증권)', badge: 'ISA', color: '#5bc8af', evalIdx: 9 },
    { key: 'ria', label: 'RIA(키움)',     badge: 'RIA', color: '#ff9f7f', evalIdx: 10 },
  ].forEach(({ key, label, badge, color, evalIdx }) => {
    const d = state[key];
    const badgeSuffix = key === 'isa' ? '거래내역' : (d?.source === 'transaction' ? '거래내역' : '수동입력');
    const evalu  = (evalIdx !== null && latest.eval) ? (latest.eval[evalIdx] || 0) : 0;
    const invest = key === 'ria' ? (d?.investVal || 0) : (d?.val || 0);

    if (evalu > 0 && invest > 0) {
      // IRP와 동일한 구조: 평가금액 + 투자금 + 수익/수익률 + 바 차트
      const pnl    = evalu - invest;
      const pct    = (evalu / invest - 1) * 100;
      const pnlCls = pnl > 0 ? 'pos' : pnl < 0 ? 'neg' : '';
      const pctCls = pct > 1 ? 'pct-pos' : pct < -1 ? 'pct-neg' : 'pct-neu';
      const evalPct = Math.min(Math.abs(evalu / invest) * 100, 200);
      const barBase = Math.max(evalPct, 100);
      extraCards.push(`<div class="kiwoom-card" style="border-top:2px solid ${color}">
        <div class="k-acct">${label}<span class="kiwoom-badge" style="background:${color}22;color:${color}">${badge} ${badgeSuffix}</span></div>
        <div class="k-eval">${fmtWon(evalu)}<span class="k-unit">평가</span></div>
        <div class="k-invest-row">
          <div style="font-size:11px;color:var(--text3);display:flex;justify-content:space-between"><span>투자금</span><span style="color:var(--text2)">${fmtWon(invest)}</span></div>
          <div style="position:relative;height:8px;background:var(--bg3);border-radius:4px;overflow:hidden;margin-top:2px">
            <div style="position:absolute;top:0;left:0;height:100%;width:${(100/barBase*100).toFixed(1)}%;background:var(--text3);border-radius:4px;opacity:0.5"></div>
            <div style="position:absolute;top:0;left:0;height:100%;width:${(evalPct/barBase*100).toFixed(1)}%;background:${color};border-radius:4px;opacity:0.7"></div>
          </div>
        </div>
        <div class="k-pnl"><div class="k-pnl-amt ${pnlCls}">${pnl >= 0 ? '+' : ''}${fmtWon(pnl)}</div><div class="k-pnl-pct ${pctCls}">${fmtPct(pct)}</div></div>
      </div>`);
    } else if (evalu > 0) {
      // 평가금액만 있음 (투자금 미입력)
      extraCards.push(`<div class="kiwoom-card" style="border-top:2px solid ${color}">
        <div class="k-acct">${label}<span class="kiwoom-badge" style="background:${color}22;color:${color}">${badge} ${badgeSuffix}</span></div>
        <div class="k-eval">${fmtWon(evalu)}<span class="k-unit">평가</span></div>
        <div class="k-invest-row" style="font-size:11px;color:var(--text3)">${d?.date ? '기준: ' + d.date : '미입력'}</div>
        <div class="k-pnl" style="font-size:11px;color:var(--text3)">투자금 미연동 (거래내역 재입력 필요)</div>
      </div>`);
    } else {
      // eval 없음 → 기존 방식 (잔액/투자금만 표시)
      const isTransaction = d?.source === 'transaction';
      const bottomLine = isTransaction
        ? `투자금: ${fmtWon(d.val || 0)} <span style="color:var(--text3);font-size:10px">(거래내역 기준)</span>`
        : '수익률 미산출 (투자금 미연동)';
      extraCards.push(`<div class="kiwoom-card" style="border-top:2px solid ${color}">
        <div class="k-acct">${label}<span class="kiwoom-badge" style="background:${color}22;color:${color}">${badge} ${badgeSuffix}</span></div>
        <div class="k-eval">${d?.val !== undefined ? fmtWon(d.val || 0) : '—'}<span class="k-unit">잔액</span></div>
        <div class="k-invest-row" style="font-size:11px;color:var(--text3)">${d?.date ? '기준: ' + d.date : '미입력'}</div>
        <div class="k-pnl" style="font-size:11px;color:var(--text3)">${bottomLine}</div>
      </div>`);
    }
  });

  const CHART_ONLY_ACCOUNTS = ['ISA', 'RIA']; // extraCards로 별도 렌더, 여기서 제외
  const ACCT_TOSS_KEY = { '해외': 'toss-overseas', '오빌': 'toss-obil', '개인연금저축': 'toss-pension', '연습': 'toss-practice' };
  document.getElementById('kiwoom-cards').innerHTML = MAIN_ACCOUNTS.filter(a => !CHART_ONLY_ACCOUNTS.includes(a)).map(acct => {
    const i        = AI[acct];
    const tossKey  = ACCT_TOSS_KEY[acct];
    const tossVal  = tossKey ? (state[tossKey]?.val || 0) : 0;
    const riaAdj   = (i === 0) ? (state['ria']?.investVal || 0) : 0;
    const invest   = (latest.invest[i] || 0) + tossVal - riaAdj;
    const evalu    = latest.eval[i]   || 0;
    const pnl    = evalu - invest;
    const pct    = invest > 0 ? (evalu / invest - 1) * 100 : 0;
    const color  = ACCT_COLORS[acct];
    const pctCls = pct > 1 ? 'pct-pos' : pct < -1 ? 'pct-neg' : 'pct-neu';
    const pnlCls = pnl > 0 ? 'pos' : pnl < 0 ? 'neg' : '';
    const label  = ACCT_LABEL[acct] || acct;
    const badge  = (i === 7 || i === 8) ? 'IRP' : '키움';
    const evalPct   = invest > 0 ? Math.min(Math.abs(evalu / invest) * 100, 200) : 0;
    const barBase   = Math.max(evalPct, 100);
    return `<div class="kiwoom-card" style="border-top:2px solid ${color}">
      <div class="k-acct">${label} 계좌<span class="kiwoom-badge">${badge}</span></div>
      <div class="k-eval">${fmtWon(evalu)}<span class="k-unit">평가</span></div>
      <div class="k-invest-row">
        <div style="font-size:11px;color:var(--text3);display:flex;justify-content:space-between"><span>투자금</span><span style="color:var(--text2)">${fmtWon(invest)}</span></div>
        <div style="position:relative;height:8px;background:var(--bg3);border-radius:4px;overflow:hidden;margin-top:2px">
          <div style="position:absolute;top:0;left:0;height:100%;width:${(100/barBase*100).toFixed(1)}%;background:var(--text3);border-radius:4px;opacity:0.5"></div>
          <div style="position:absolute;top:0;left:0;height:100%;width:${(evalPct/barBase*100).toFixed(1)}%;background:${color};border-radius:4px;opacity:0.7"></div>
        </div>
      </div>
      <div class="k-pnl"><div class="k-pnl-amt ${pnlCls}">${pnl >= 0 ? '+' : ''}${fmtWon(pnl)}</div><div class="k-pnl-pct ${pctCls}">${fmtPct(pct)}</div></div>
    </div>`;
  }).join('') + extraCards.join('');

  updateBarMonthSelector();
  const barEntry = barChartSelectedMonth
    ? (kiData.combined.find(r => r.month === barChartSelectedMonth || r.date.slice(0,7) === barChartSelectedMonth) || latest)
    : latest;
  updateBarChart(barEntry, AI);
  updateLineChart();
  updateReturnChart();
}

function updateBarChart(latest, AI) {
  if (!barChart) return;
  const IRP_LABEL_B = { '퇴직연금001':'IRP 1', '퇴직연금002':'IRP 2' };
  const th  = kiData.tossHistory || {};
  const ev  = _evalWithToss(latest, th);
  const inv = _investWithToss(latest, th);
  const riaInvest  = state['ria']?.investVal || 0;
  const riaStartYm = state['ria']?.riaStartYm || '2026-03';
  const afterRia   = (latest.date?.slice(0, 7) || '') >= riaStartYm;

  const investData = MAIN_ACCOUNTS.map(a => {
    if (a === 'RIA') return (ev[AI['RIA']] > 0) ? riaInvest : 0;
    const raw = inv[AI[a]] || 0;
    return a === '해외' ? raw - (afterRia ? riaInvest : 0) : raw;
  });
  const evalData = MAIN_ACCOUNTS.map(a => ev[AI[a]] || 0);

  barChart.data.labels = MAIN_ACCOUNTS.map(a => IRP_LABEL_B[a] || a);
  barChart.data.datasets[0].data = investData;
  barChart.data.datasets[1].data = evalData;
  barChart.data.datasets[1].backgroundColor = MAIN_ACCOUNTS.map(a => ACCT_COLORS[a] + 'bb');
  barChart.update();
  document.getElementById('bar-date').textContent = latest.date + ' 기준';
}

function updateBarMonthSelector() {
  const slider = document.getElementById('bar-month-select');
  const label  = document.getElementById('bar-month-label');
  if (!slider || !kiData || !kiData.combined) return;

  // 오래된 순(슬라이더 왼쪽 = 과거, 오른쪽 = 최신)
  barMonthsList = kiData.combined
    .map(r => r.date.slice(0, 7))
    .filter((v, i, a) => a.indexOf(v) === i);

  slider.min   = 0;
  slider.max   = barMonthsList.length - 1;

  // 선택된 월이 목록에 있으면 해당 index로, 없으면 최신(max)
  const idx = barChartSelectedMonth
    ? barMonthsList.indexOf(barChartSelectedMonth)
    : -1;
  slider.value = idx >= 0 ? idx : barMonthsList.length - 1;

  if (label) {
    const selMonth = barMonthsList[parseInt(slider.value)];
    label.textContent = selMonth || '최신';
  }
}

function setBarChartMonthByIndex(idx) {
  const month = barMonthsList[parseInt(idx)];
  barChartSelectedMonth = month || null;
  const label = document.getElementById('bar-month-label');
  if (label) label.textContent = month || '최신';
  if (!kiData || !kiData.combined || kiData.combined.length === 0) return;
  const AI = AI_IDX;
  const entry = barChartSelectedMonth
    ? (kiData.combined.find(r => r.date.slice(0,7) === barChartSelectedMonth) || kiData.combined[kiData.combined.length - 1])
    : kiData.combined[kiData.combined.length - 1];
  updateBarChart(entry, AI);
}

function setBarChartMonth(month) {
  barChartSelectedMonth = month || null;
  // 칩 active 상태 갱신
  document.querySelectorAll('.bar-month-chip').forEach(el => {
    const chipMonth = el.getAttribute('onclick').match(/'([^']*)'/)?.[1] || '';
    el.classList.toggle('active', chipMonth === (month || ''));
  });
  if (!kiData || !kiData.combined || kiData.combined.length === 0) return;
  const AI = AI_IDX;
  const entry = barChartSelectedMonth
    ? (kiData.combined.find(r => r.date.slice(0,7) === barChartSelectedMonth) || kiData.combined[kiData.combined.length - 1])
    : kiData.combined[kiData.combined.length - 1];
  updateBarChart(entry, AI);
}

function setChartRange(months) {
  chartRange = months;
  ['tab-12m','tab-24m','tab-all'].forEach(id => document.getElementById(id)?.classList.remove('active'));
  document.getElementById(months === 12 ? 'tab-12m' : months === 24 ? 'tab-24m' : 'tab-all')?.classList.add('active');
  updateLineChart();
  updateReturnChart();
}

function getFilteredData() {
  if (!kiData) return [];
  return chartRange === 0 ? kiData.combined : kiData.combined.slice(-chartRange);
}

// eval/invest에 tossHistory 합산 — xlsx은 어느 월이든 toss 미포함이므로 항상 합산
// _hasToss=true(UI 스냅샷)인 경우만 이미 합산된 값이므로 그대로 반환
function _evalWithToss(row, th) {
  if (row._hasToss) return row.eval || [];
  const ym = (row.date || row.month || '').slice(0, 7);
  const ev = [...(row.eval || new Array(11).fill(0))];
  ev[0] += th['toss-overseas']?.[ym] || 0;
  ev[1] += th['toss-obil']?.[ym]     || 0;
  ev[3] += th['toss-pension']?.[ym]  || 0;
  ev[5] += th['toss-practice']?.[ym] || 0;
  return ev;
}

function _investWithToss(row, th) {
  // invest는 스냅샷(_hasToss)이든 xlsx이든 항상 toss 미포함 → 항상 더함
  const ym = (row.date || row.month || '').slice(0, 7);
  const inv = [...(row.invest || new Array(11).fill(0))];
  // 최신 월: tossHistory 값이 비었거나 0이어도 state 현재값과 큰 값 채택 (updateLineChart와 동일 폴백)
  // — eval(_evalWithToss)은 최신 월에 토스 현재값이 이미 포함되므로 invest도 맞춰야 수익률이 튀지 않음 (CHART-MOBILE-002)
  const lastRow = (typeof kiData !== 'undefined' && kiData?.combined?.length) ? kiData.combined[kiData.combined.length - 1] : null;
  const isLatest = !!lastRow && (lastRow.date || lastRow.month || '').slice(0, 7) === ym;
  const tv = (k) => {
    const h = th[k]?.[ym] || 0;
    return isLatest ? Math.max(state[k]?.val || 0, h) : h;
  };
  inv[0] += tv('toss-overseas');
  inv[1] += tv('toss-obil');
  inv[3] += tv('toss-pension');
  inv[5] += tv('toss-practice');
  return inv;
}

function updateLineChart() {
  if (!lineChart || !kiData) return;
  const data = getFilteredData();
  const AI   = { '해외':0,'오빌':1,'자사주':2,'개인연금저축':3,'별동대':4,'연습':5,'초빌':6,'퇴직연금001':7,'퇴직연금002':8,'ISA':9,'RIA':10 };
  const th   = kiData.tossHistory || {};
  const TOSS_KEYS = ['toss-overseas', 'toss-obil', 'toss-pension', 'toss-practice'];
  lineChart.data.labels = data.map(r => r.date.slice(0,7));
  lineChart.data.datasets[0].data = data.map(r => {
    const ev = _evalWithToss(r, th);
    return MAIN_ACCOUNTS.reduce((s,a) => s+(ev[AI[a]]||0), 0);
  });
  lineChart.data.datasets[1].data = data.map((r, i, arr) => {
    const ym  = r.date.slice(0, 7);
    let inv   = MAIN_ACCOUNTS.reduce((s, a) => s + _adjInvest(r, AI[a]), 0);
    const isLast = i === arr.length - 1;
    TOSS_KEYS.forEach(k => {
      const histVal = th[k]?.[ym] || 0;
      // 최신 월: state 현재값 vs 이력값 중 큰 값 (폴백 처리)
      inv += isLast ? Math.max(state[k]?.val || 0, histVal) : histVal;
    });
    return inv;
  });
  lineChart.update();
}

function updateReturnChart() {
  if (!returnChart || !kiData) return;
  const data          = getFilteredData();
  const AI            = { '해외':0,'오빌':1,'자사주':2,'개인연금저축':3,'별동대':4,'연습':5,'초빌':6,'퇴직연금001':7,'퇴직연금002':8,'ISA':9,'RIA':10 };
  const IRP_LABEL_RC = { '퇴직연금001':'IRP 1', '퇴직연금002':'IRP 2' };
  const th            = kiData.tossHistory || {};
  returnChart.data.labels = data.map(r => r.date.slice(0,7));
  returnChart.data.datasets = MAIN_ACCOUNTS.map(acct => {
    return {
      label: IRP_LABEL_RC[acct] || acct,
      data:  data.map(r => {
        const ev        = _evalWithToss(r, th);
        const inv       = _investWithToss(r, th);
        const evalu     = ev[AI[acct]] || 0;
        // RIA: investVal 사용. 해외: RIA 개설 이후 RIA 매입금 차감(출고 보정).
        const riaInvest  = state['ria']?.investVal || 0;
        const riaStartYm = state['ria']?.riaStartYm || '2026-03';
        const afterRia   = (r.date?.slice(0, 7) || '') >= riaStartYm;
        const rawInvest = inv[AI[acct]] || (acct === 'RIA' ? riaInvest : 0);
        const invest    = acct === '해외' ? rawInvest - (afterRia ? riaInvest : 0) : rawInvest;
        if (invest <= 0 || evalu <= 0) return null;
        return parseFloat(((evalu/invest-1)*100).toFixed(2));
      }),
      borderColor: ACCT_COLORS[acct], backgroundColor:'transparent',
      borderWidth:2, tension:0.3, pointRadius:2, pointHoverRadius:5, spanGaps:true
    };
  });
  returnChart.update();
}
