## 🔔 전략 세션 반영 필요
> Claude Code 세션 중 발생한 정책성 변경을 여기 기록. 전략 세션(Claude.ai)이 매 대화 시작 시 확인 후 Notion 반영 → 체크 처리.

- [ ] (2026-12-11) RATE-001 수익률 기본 5% 하향 — 기존 Notion·PLAN의 수치(100세 137.8억, 63~65세 공백 28개월·약 1,500만원, DC 2.2억 등)는 9~10% 기준이었음. 5% 기준으로 재산정 필요 여부와 자립률 보수 시나리오(−3%p → 2%) 폭 조정 여부 전략 세션 확인.
- [ ] (2026-12-10) DC-LEAVE-001 DC 휴직 중 적립 비율 50%는 잠정값 — 회사 DC 규약(실지급 임금 기준 1/12 이상 여부) 확인 후 확정 필요. LEAVE-004 휴직 중 납입액은 입력값(기본 비움=100만 유지).
- [ ] (2026-12-10) 작업 요청 10번(61~64세 부족분 IRP·O 입력) 미결 보류 — 실제 공백은 2036-11~2039-02(만 62세 9개월~65세, 28개월, 약 1,500만원). 선택지: IRP 조기 인출(1,500만 초과 과세) vs 비과세원금 분산. 분리과세 16.5% 모드에서 100세 자산 137.8→80.5억 급감 원인 미확인. Notion HISTORY 2026-12-10 🔔.
- [ ] (2026-12-10) OLDPEN-002 구개인연금 기본 지급형태 확정 10년(월 637,313원, 2029-07~2039-06) — 결정·사유는 Notion HISTORY 2026-12-10에 기록됨. 기본 시나리오 63~65세 자립률 54~56%→78~81%, 100세 총자산 약 137.8억. 전략 세션은 결과 확인만.
- [ ] (2026-12-10) ② 휴직안 반영(OLDPEN-001·VOO-SELL-001·LEAVE-001·LEAVE-002) — 전략 세션 확인 필요. ① VOO 매도 정정으로 기본값 VOO 소진이 2030-09→2029-01, 2029~2030 VOO 분배(연금저축·IRP1 각 25만)가 사라져 퇴직 시 연금저축 약 580만원·100세 총자산 약 7.7억원 감소. ② 국민연금 공단 산식(추정): 60세까지 190.5만, 현재안 170.4만, 휴직안 161.3만(현재가치) — 코드 기본값 180만원은 유지, A값·상한·계수는 추정치. ③ DC 자동: 현재안 2.94억/휴직안 2.25억(9%) — 기본 퇴직금 1.6억 대용값보다 큼(마스터플랜 반영 여부 결정 필요). ④ 구개인연금은 기본 미반영(지급형태 선택 시 반영) — 마스터플랜 계좌 표 반영 여부와 기본 지급형태 결정 필요. ⑤ 휴직안 비교에서 자립률이 같게 나오는 것은 IRP 부족분 인출이 차이를 메우기 때문이며 차이는 자산(100세 총자산 −34억)에 나타남. ⑥ 휴직안의 퇴직~인출 시작 21개월(2029-05~2031-01) 무소득 구간은 인출 시작 나이 조정(55세 개시 시 '개시 해 무납입' 규칙 충돌) 논의 필요.
- [ ] (2026-12-10) CALC-HI-001·CALC-ISA-001·CALC-BASE-001 계산 정정 결과 — 전략 세션 확인 필요(세금·건보·납입 한도). ① 건보: 국민연금은 판정 전액·보험료 50%로 바뀌어 기본 시나리오 66세 이후 건보료가 연 약 72만원(66세)~357만원(100세) 줄어듦, 피부양자 탈락 시점은 기본 시나리오에서 불변(66세, 재산·국민연금 모두 초과). ② ISA 전환금 300만원이 과세분으로 이동. ③ VOO 매도 기간 기본납입 100만원 유지로 2027~2030 연금저축 납입이 연 1,500만원(한도 꽉 참)이 되고 퇴직 시 연금저축 약 5,800만원 증가, 100세 총자산 약 +36.6억원(수익률 9% 가정의 복리 효과, 3개 합산). 실제 급여에서 월 100만원 + VOO 매도분 50만원 납입 여력 확인 필요. ④ 4번(퇴직 후 VOO 분배)은 현행 유지 결정, 기본값으로는 VOO가 2030-09 소진돼 퇴직(2031-01) 후 분배가 실제로 일어나지 않음.
- [ ] (2026-12-03) PS-IRPGAP-001 IRP "부족분까지만" 인출 결과 — 전략 세션 확인 필요(정책성·세금/한도 영향). 결정은 Notion HISTORY 2026-12-03 및 로직 문서 §9-2-A에 기록. 확인할 점: ① 기본 시나리오에서 IRP1 소진이 74→90세, IRP2는 100세까지 잔존(연금계좌 합계 100세까지 유지)이라 인출 후 말년 잔액이 크게 남음(자산 유지엔 유리하나 IRP2 퇴직소득 연금 수령 설계(예: 연금수령한도 내 수령) 재검토 가능). ② `overallShortfall`(화면 "목표 대비 부족분" 경고, O DRIP 현금전환·해외주식 매도 트리거)은 여전히 국민연금·O 배당을 빼지 않은 기존 정의라 IRP 부족분(irpGap)과 정의가 다름 — IRP 소진 후 국민연금이 목표를 채워도 부족분으로 잡히는 기존 동작은 그대로(100세 구간 해외주식 매도가 사라진 건 IRP2 잔존 때문). ③ 63~65세 소득 공백은 이번 변경과 무관(국민연금 개시 전).
- [ ] (2026-12-03) PS-LOAN-001/002 대출 상환 반영 결과 — 전략 세션 확인 필요(정책성). 결정(A안: 자립률 분모 미포함·표시만, 기본 3억·연 4.5%·30년·2028-01, 위로금 2.85억 퇴직월 일시상환 후 기간 유지)은 Notion HISTORY 2026-12-03에 기록됨. 확인할 점: ① 기본값(3억)은 위로금 상환으로 2031-01 완납되어 인출 시작(57세) 이후 자립률 카드·인출 시뮬레이터에서는 대출 상환이 0원으로 보임 — 2028~2030 입주·휴직기 부담은 화면에 나오지 않음(인출 시작 전이라 카드 미표시). ② 대출 포함 자립률(B안)은 마스터플랜 6-A 신호등 정의 결정 후 별도 작업. ③ 위로금 상환액 2.85억은 세후 가정값(DC 이전분 합산 과세 미확정), 대출 실제 금리·기간·중도상환수수료 미확정. ④ 3.8억(추가대출 0.8억) 시 위로금 상환 후 잔액 약 0.76억·월 약 40만원이 인출기 자립률에 표시만 되고 분모에는 미포함.
- [ ] (2026-11-27) SELFREL-006 기본값 동기화 결과 — 전략 세션 확인 필요. 6-A 기본값(퇴직 2031-01·인출 시작 57세·공백기 120만원·O 현금 사용 57세·퇴직금 1.6억 등)으로 회귀 기준 시나리오(default)를 다시 돌리면 **100세 총자산이 기존 기준값 28.9억원 → 10.4억원(−18.5억원)** 으로 크게 줄고(인출이 61세→57세로 4년 앞당겨지고 O 배당을 재투자하지 않고 현금으로 쓰며 퇴직·ISA 전환 시점이 이동), 피부양자 판정·연령별 세금(예: 57~65세 연금소득세 0 → 연 약 53만~150만원)도 달라짐. 기본 화면 자립률은 57세 71.1%(🔴, 엔진 O 697주 기준), 63~65세 약 54~57%(🔴)이며 계획상 O 신규 매수 약 305주는 SELFREL-010 전까지 미반영. 퇴직금 1.6억은 DC 이전 적립금 미확정 대용값. 회귀 기준값은 사용자 승인 후 갱신 완료(2026-11-27).
- [ ] (2026-11-27) SELFREL-011 신호등 기준 변경 — 전략 세션 확인 필요(정책성). 자립률 신호에 지속 가능성 상한을 추가: 연금계좌 합계(연금저축 과세분+비과세원금+IRP1+IRP2) 소진 나이 90세 이상 제한 없음, 80~89세 최대 🟡, 80세 미만 🔴, 최종 신호=두 신호 중 나쁜 쪽. 자립률은 설정한 인출 목표 대비 값이라 목표를 높이면 올라가는 구조라서(예: 공백기 미설정·목표 350만 57세~ → 185.1% 🟢지만 연금계좌 83세 소진) 계좌가 일찍 소진되는 계획의 신호를 낮추는 장치. 기준 나이 90/80은 `PS_SELF_RELIANCE.sustain` 상수이며 마스터플랜 6-A에 반영되어 있지 않음. 6-A 설정+O 1,000주 보정 기준 기본 시나리오는 합계 소진 90세로 경계선(영향 없음), 보수 시나리오는 75세라 🔴. 기준 나이와 보수 시나리오 정의의 적절성 확인 필요.
- [ ] (2026-11-27) SELFREL-009로 자립률을 나이별로 볼 수 있게 되면서 드러난 구간 — 전략 세션 확인 필요. 6-A 설정(퇴직 2031-01·인출 시작 57세·공백기 120만원·O 1,000주 보정)에서 57~60세 약 76%(🟡), 61~62세 약 169%(🟢, 연금저축 비과세원금 구간), **63~65세(2037-02~2039-02) 약 60%(🔴)**: 연금저축 과세분이 연 1,500만원 분리과세 캡(`cap15m_thenExpand`)으로 월 약 118만원에 묶이고 IRP1·IRP2 연금(IRP2 개시 나이 65세 설정)과 국민연금(2039-03)이 아직 시작되지 않아 월 소득 약 164만원(O 추정 포함) 대비 필요액 약 276만원(물가 반영)으로 부족. 66세부터는 국민연금·IRP1 연금이 붙어 214% 이상. 63~65세 3년 구간의 부족분(월 약 110만원 수준) 대응(IRP1 개시 앞당김·IRP2 개시 나이·캡 처리 방식·O 배당 등) 논의 필요.
- [ ] (2026-11-27) SELFREL-008 세금 로직 변경 — 전략 세션 확인 필요. `ps-withdrawal.js`의 O(리얼티인컴) 배당 세금을 `max(종합과세 누진 근사 실효세율, 원천징수율 15%)`로 변경(기존 근사는 공백기 규모에서 실효 6.6%로 미국 원천징수 15%보다 낮게 과소 과세). 엔진 부족분 계산(15% 세후)과도 일치. 금융소득 2,000만원 초과 시 종합과세·외국납부세액공제 정확 계산은 여전히 근사(세무사 확인 필요). 또한 O 배당 현금 사용(`realty.cashUseStartAge`)은 엔진에 파라미터로 추가됐고 기본값은 미사용(null)이라, 6-A 계획(공백기부터 O 배당 현금 사용)을 화면에 반영하려면 설정 패널에서 시작 나이를 입력하거나 SELFREL-006(기본값 동기화)에서 기본값으로 정해야 함.
- [ ] (2026-11-27) SELFREL-001 결과 — 전략 세션 확인 필요. 6-A 설정(퇴직 2031-01·인출 시작 57세·공백기 목표 120만원)으로 자립률 카드를 계산하면 공백기 대표값(2031-02, 57세)이 엔진 O 보유 주수(약 684주, 재투자만 반영)로는 71.1%(🔴), 계획대로 O 약 1,000주를 보정 입력하면 76.2%(🟡), 보수 시나리오(수익률 −3%p·물가 3.0%)는 각각 70.8%·75.8%. 연금저축만으로는 60.0%. 보수 시나리오에서 연금저축 소진이 기본 2063-08(89세)에서 2046-09(72세)로 약 17년 앞당겨짐(IRP1 2048-03→2048-02, IRP2 2064-04→2049-07). 엔진은 O 신규 매수(계획상 약 305주)를 모델링하지 않아 SELFREL-003과 묶어 엔진 반영 여부 결정 필요. 코드 기본값(retire.ym 2028-12, startAge 61 등)이 6-A와 달라 카드 기본 화면은 61세 단일목표 기준(152.5%)으로 보임 — SELFREL-006 필요.
- [x] (2026-11-27) 코드 기본값(`ps-config.js` `realty`: 월 배당 0.2685달러=연 3.222달러, 주가 63달러, 환율 1,380원)이 Notion 마스터플랜 값(연 3.25달러, 58.59달러, 1,346.6원)과 불일치. 또한 엔진은 IRP1·IRP2 소진 전까지 O 배당을 재투자(DRIP)로만 계산해 공백기 O 배당 현금 사용(2026-11-27 확정)과 다름 — 자립률 카드(SELFREL-001)는 계산층에서 별도 추정. 전략 세션에서 기본값 동기화 지시서(SELFREL-006) 작성 및 엔진 O 배당 현금화 반영 방식(엔진 수정 vs 계산층 근사) 결정 필요. → 기본값은 SELFREL-006(2026-11-27)으로 동기화됨. 엔진의 O 신규 매수 미반영 부분은 SELFREL-010으로 남음.
- [ ] (2026-11-24) PS-TWOSTAGE-001 관찰 결과(코드 수정 없이 보고만) — 전략 세션 확인 필요. 조건: 기본 파라미터 + retire.ym=2031-01, startAge=57, phase1Target=120만. (a) 공백기(2031-02~2035-01) IRP1·IRP2 인출은 0원(인출 시작 이후 IRP 인출 없음, 65세 보존 계획과 일치). (b) ISA 만기 전환(`ps-engine.js` §6)은 `bal.ISA` 전액을 `연금저축_비과세원금` 버킷에 가산할 뿐 세액공제(전환액 10%, 최대 300만원)를 받은 전환 원금을 과세분으로 분리하지 않음 — 전환 원금 중 최대 3,000만원은 실제론 과세 대상일 수 있어 비과세 인출 가능액이 과대 추정될 수 있음(2029-03 전환, 2029-04 버킷 약 7,658만원, 2031-01 약 9,048만원). (c) `baseMonthly` 100만원은 `retire.ym`(2031-01)까지만 유지되나 VOO 매도 기간(2027-01~)에는 VOO 분배(연금저축 25만+IRP1 25만)가 대신 작동하고 baseMonthly는 VOO 시작 전/소진 후에만 적용됨. VOO 분배 종료 후 IRP1 단독 납입(연 300만원)은 모델링돼 있지 않음(IRP1 납입은 VOO 분배 경로에서만 발생). 추가 발견: 손계산 조건(수익률 0·물가 0)에선 2034-12가 연금수령한도(§9-9)에 걸려 982,149원만 인출되고 비과세원금 버킷(5,858만원)이 2035-02에 소진돼 2035-02는 3,050,000원이 아닌 1,201,461원(부족 약 185만원)이며 2035-03부터 과세분 125만원으로 이어짐 — 48개월 비과세 인출 합 57,382,149원(요구값 5,760만원과 218k원 차이는 §9-9 한도 때문). 물가 2.5%에선 2035-01에 버킷이 소진돼 공백기 마지막 달 부족분 발생. 전략 세션에서 Notion 로직 문서 §9-6에 2단계 목표 반영 필요(코드보다 선행).
- [x] (2026-07-02) RIA 세제혜택 가중치 제도 pension-simulation에 반영. RIA 매도금액 49,511,610원(2026-03-31 확정, 외화매도 47,950,533원+환전정산입금 1,561,077원, 키움 거래내역 근거) 고정값 사용, 기초공제율 100%(1분기 내 매도). RIA 외 계좌 해외지수ETF 순매수액에 매수월 가중치(1~5월100%/6~7월80%/8~12월50%) 적용해 최종 양도소득 공제율 산출. 순매수액은 자동추적 불가(연금저축/IRP 내 종목별 매수 구분 불가)로 월별 수동 입력 방식 채택 — 2026년 1~6월분 소급 입력 필요.
- [x] (2026-07-03) RIA 외 계좌 순매수액 2026년 1~6월분 소급 입력 완료(P0-2-BACKFILL). 확정값: 1월 1,520,831원 / 2월 664,144원 / 3월 1,113,072원 / 4~6월 0원(확정 무매수). 집계 기준: MMF 등 현금성 자산 매수/매도 제외, 해외지수ETF·배당ETF 순매수 + 해외직접투자 VOO/O 매수(키움 환전정산 원화금액) 포함. 소스: 해외주식매수현황26년1분기_260327.xlsx.
- [x] (2026-07-05) CLAUDE.md 섹션 7(연금저축+IRP 납입 한도) 문구 정정 — 기존 "연금저축 월 125만+IRP 월 25만=월 150만" 문구는 2027-01 VOO 매도 재개 후의 목표 구조이며, 2026년 현재는 VOO 매도 미시작으로 연금저축 기본 100만원/월만 활성(IRP1 VOO분배 미작동)임을 코드(`ps-config.js`/`ps-engine.js`) 검증으로 확인. 계획/실적 구분 문구로 교체, 실적 합계는 1,930,000원(아래 PENSION-ACTUAL-BACKFILL 정정값과 동일)으로 통일.
- [ ] (2026-07-09) IRP2 실제수령개시 나이 기본값 70세→65세로 변경(`ps-config.js` `irp2.withdrawalStartAge`). `.claude/PENSION_WITHDRAWAL.md` §2 단계별 인출 구조 표(70세~ IRP 연금 개시 서술)는 옛 70세 기준 narrative라 이번 변경으로 사실과 어긋남 — 전략 세션에서 IRP2 실수령 시점을 65세로 확정할지, 표를 갱신할지 논의 필요.
- [ ] (2026-07-03) PS-DECUMULATION-INTEGRATION Phase5 검증 중 발견한 재무적 사실 2건 — 버그 아니라 현재 파라미터 조합의 특성이므로 전략 세션에서 인지·필요시 정책 재검토: ① IRP1이 국민연금 개시(65세, 2039-03) 직후부터 §9-9 연금수령한도에 자주 걸림 — IRP1 잔액이 작아(연차 1년차 기준 잔액의 12%) 목표 월 150만원을 감당 못함, IRP1 조기 추가납입 또는 목표 인출액 하향 검토 필요. ② 기본 파라미터 조합에서는 국민연금(65세, 소득만으로는 85세까지도 피부양자 유지 가능 — 개별 검증 완료)도 배우자 정년(2043-01, 개별 검증 완료)도 아니라 **아파트 공시가 연 7% 상승 가정에 따른 재산 기준 초과가 66세(2040-02)에 가장 먼저 피부양자 탈락을 유발**함 — `property.annualRaise=0.07` 가정치 재검토 여부 논의 필요.
- [ ] (2026-07-09) O-DRIP-CONDITIONAL 구현·검증 중 발견한 재무적 사실 — 버그 아니라 현재 파라미터 조합의 특성: IRP1은 2051년경 소진되지만 **IRP2는 퇴직금(1.4억원)+연 9% 성장률이 §9-2 인출목표(갭필링)보다 훨씬 빨라 시뮬레이션 종료(2074-12, 만 100세)까지 전혀 소진되지 않음**. 이 때문에 이번에 구현한 "IRP1·IRP2 둘 다 소진 시 O(리얼티인컴) DRIP→현금인출 전환" 로직이 기본 파라미터로는 시뮬레이션 전 기간에 걸쳐 한 번도 발동하지 않음(코드 경로 자체는 스트레스 시나리오로 별도 검증 완료, 정상 동작). O 배당을 평생 재투자만 하고 생활비로 쓸 일이 없는 게 실제 의도인지, 아니면 `rates.IRP2`(현 9%) 하향·`withdrawal.irp2MonthlyTarget`(현 150만원) 상향 등으로 IRP2가 실제로 소진되는 시나리오를 원하는지 전략 세션에서 논의 필요.
- [ ] (2026-08-07) RIA 양도소득세 계산 기준 두 차례 정정(RIA-CGT-CALC→RIA-CGT-REVERT) — ①최초 "매도대금(saleAmount) 기준" 확정 → ②사용자가 첨부한 구글시트(세무전문가 컨설팅+키움양도세조회 확정치)를 웹 검증한 결과 "**양도차익(realizedGain) 기준**"이 맞는 것으로 최종 정정. 확정 계산식: RIA최종공제금액=양도차익×최종공제율 → 과세대상(공제전)=양도차익−RIA최종공제금액 → 과세표준=max(0, 과세대상(공제전)−250만원) → 예상세액=과세표준×22%. `realizedGain`=18,196,392원(SPY 51주 17,848,770원+VOO 347,622원, 키움양도세조회 완료). 공식 RIA 상품설명서 PDF(신한증권 등)는 방화벽 정책(EGRESS_BLOCKED)으로 직접 열람 불가해 구글시트 대조로만 검증함 — 전략 세션에서 공식 상품설명서 원문과 최종 대조 강력 권장.

## 🧠 전략 세션 최근 결정
> Claude.ai 전략 세션이 업데이트. Claude Code는 세션 시작 시 이 섹션을 반드시 확인.
> 결정이 코드에 영향을 미칠 경우 해당 파라미터/로직 변경 여부를 먼저 검토.

- (2026-09-21) 이 프로젝트의 관리 허브를 Claude.ai 프로젝트로 확정.
  HISTORY.md(의사결정 로그)·index.md(자원 지도) 신규 생성.
  Claude Code ↔ Claude.ai 간 브리지: 이 섹션(🧠)과 🔔 섹션을 통해 양방향 핸드오프.
- (2026-08-07) 연금계좌 매수 무조건 재개. 조건(예상수익률 2.24%) 폐지.
  연금저축 100만/월, IRP 25만/월. (ps-config.js `pension.baseMonthly=1000000` 기준 유지)
- (2026-07-08) Claude Code 위임 원칙 확정.
  Claude.ai는 코드 직접 수정 안 함 → 코드작업지시서 작성 후 Claude Code에 위임.

# MyAssetDashBD 개발 계획

## 1. 프로젝트 개요

개인 자산 대시보드 웹앱. Firebase Realtime Database를 단일 데이터 소스로 사용하며,
localStorage를 로컬 캐시로 활용한다. Pension-tracer 앱과 Firebase를 공유한다.

### 파일 구조

```
MyAssetDashBD/
  index.html          ← 전체 UI (모달 포함)
  css/style.css       ← 다크 테마 스타일
  js/
    config.js         ← 상수, 키 정의, 전역 변수
    render.js         ← 카드·차트 렌더링 함수
    modal.js          ← 모달 열기/닫기/적용 로직
    init.js           ← 초기화, save(), 편집 오버레이
    firebase.js       ← Firebase GET/PUT, 병합 로직
    export.js         ← 내보내기 기능
    todo.js           ← 할 일 목록 관리
```

### Firebase 데이터 구조 (`asset-data/`)

```
asset-data/
  version: 1
  exportedAt: "ISO timestamp"
  state/
    pension-saving:  { val: number(원), date: "YYYY-MM-DD" }
    pension-irp1:    { val: number(원), date: "YYYY-MM-DD" }
    pension-irp2:    { val: number(원), date: "YYYY-MM-DD" }
    irp1:            { val: number(만원) }   ← IRP1 누적투자금
    irp2:            { val: number(만원) }   ← IRP2 누적투자금
    kiwoom-overseas: { val: number(원), date: "YYYY-MM-DD" }
    kiwoom-obil:     { val: number(원), date: "YYYY-MM-DD" }  ← OBil (연금 무관)
    isa:             { val: number(원), date: "YYYY-MM-DD" }  ← ISA(삼성증권) ✅ 구현 완료
    ria:             { val: number(원), date: "YYYY-MM-DD" }  ← RIA(키움) ✅ 구현 완료
    toss-*:          { val, date }
    ...
  kiwoom/
    combined: [
      { month: "YYYY-MM", date: "YYYY-MM-DD", eval: [...], invest: [...] }
    ]
  todos: [...]
  goal: { name, target, finName, finTarget }
  pension-tracker/   ← Pension-tracer 앱 전용 섹션 (구버전, 아카이브/배포 중단 대상)
  pensionSimulation/
    contributions/   ← pension-simulation 월별 납입 실적(연금저축+IRP 한도 검증용)
                        + riaExternalPurchase(원, RIA 외 계좌 해외지수ETF 순매수액 수동입력, 미입력=undefined/0=확정무매수 구분)
    params/          ← 설정 패널 입력값 overrides (PS-PARAMS-PERSIST-001). { v:1, updatedAt:ISO, overrides:{PS_DEFAULT_PARAMS 구조의 부분 객체} } (SELFREL-000/001/008로 `realty.monthlyDivPerShare·divGrowthRate·fxRate·cashUseStartAge`, `selfReliance.oSharesAtGap` 키가 추가될 수 있음, 2026-12-10 OLDPEN-001·LEAVE-001로 `oldPension.payoutType`·`leave.startYM`·`dc.*`·`retire.severanceMode`·`nationalPension.calcMode/formula` 키 추가 가능 — 스키마 변경 없음)
                        기본값과 다른 키만 저장, 쓰기는 PUT(전체 교체). 초기화=삭제 아닌 tombstone(overrides:{}+새 updatedAt). RTDB는 빈 객체를 저장하지 않으므로 읽을 때 overrides ?? {}.
                        로컬 캐시: localStorage `pension-simulation-params`. last-write-wins(updatedAt 비교).
                        공유 DB 영향: Pension-tracer는 asset-data 루트를 통째로 읽지만 pension-tracker/** 외 경로를 해석·쓰기하지 않아 영향 없음(SEC-FIREBASE-001 §4 기준). 메인 앱 pushToGAS_ PATCH는 이 노드를 건드리지 않음(백업에는 포함).
  sangchu/           ← 상추매매 독립 노드 (state/trades/journal)
  obilTracer/        ← 오빌 손실상쇄 추적 독립 노드
    trackingStartDate: "2026-03-20"
    rf/              ← 알에프텍 보유 + 누적 실현손익
    substitute/      ← 대체오빌 종목 + 합산 누적 실현손익 + history
    log/             ← 세션별 스냅샷 (append only)
```

---

## 2. 계좌 구성

### 2-0. 증권사별 계좌 분류 (용어 기준)

> ⚠️ "키움계좌"라는 표현 사용 금지. 계좌마다 증권사가 다르다.

| 증권사 | 계좌 | Firebase 키 | eval/invest 인덱스 |
|--------|------|------------|-------------------|
| **삼성증권** | 개인연금저축 | `pension-saving` / `toss-pension` | eval[3] / invest[3] |
| **삼성증권** | 퇴직연금 IRP 1 | `pension-irp1` | eval[7] / invest[7] |
| **삼성증권** | ISA | `isa` | eval[9] |
| **키움증권** | 해외주식 | `kiwoom-overseas` / `toss-overseas` | eval[0] / invest[0] |
| **키움증권** | 오빌(OBil) | `kiwoom-obil` / `toss-obil` | eval[1] / invest[1] |
| **키움증권** | 초빌 | — | eval[6] / invest[6] |
| **키움증권** | 연습 | — | eval[5] / invest[5] |
| **키움증권** | RIA (6598-2304) | `kiwoom-ria` | eval[10] |
| **하나투자증권** | 퇴직연금 IRP 2 | `pension-irp2` | eval[8] / invest[8] |

### 2-1. 토스모으기 계좌 → 증권사 계좌 매핑

| 토스모으기 키 | 대응 계좌 | 증권사 |
|--------------|---------|--------|
| `toss-pension` | 개인연금저축 | 삼성증권 |
| `toss-overseas` | 해외주식 | 키움증권 |
| `toss-obil` | 오빌(OBil) | 키움증권 |
| `toss-practice` | 연습 | 키움증권 |

**합산 원칙**: 평가금 = 증권사 eval[idx] + 토스모으기.val / 투자금 = 증권사 invest[idx] + 토스모으기.val

### 2-2. 전체 계좌 목록

| 계좌 | Firebase 키 | 단위 | 섹션 | 비고 |
|------|------------|------|------|------|
| 개인연금저축 | `pension-saving` | 원 | pension-snap | toss-pension과 합산 표시 |
| 퇴직연금 IRP 1 | `pension-irp1` | 원 | pension-snap | eval[7] 연동 (삼성증권) |
| 퇴직연금 IRP 2 | `pension-irp2` | 원 | pension-snap | eval[8] 연동 (하나투자증권) |
| **ISA(삼성증권)** | `isa` | 원 | pension-snap + 수동 카드 | ✅ 모달·카드 구현 완료 |
| **RIA(키움, 6598-2304)** | `kiwoom-ria` | 원 | kiwoom-snap (JSON 스냅샷) | eval[10], kiwoom-analyzer 통해 입력 |
| 해외주식(키움증권) | `kiwoom-overseas` | 원 | kiwoom-snap | |
| OBil/오빌(키움증권) | `kiwoom-obil` | 원 | kiwoom-snap | 연금 무관 계좌 |

---

## 3. UI 섹션 구성 및 현황

### 3-1. 📸 MY페이지 스냅샷 (`kiwoom-snap-cards`)

- **그리드 ID**: `kiwoom-snap-grid`
- **렌더 함수**: `renderKiwoomSnap()` in `render.js`
- **키 배열**: `KIWOOM_SNAP_KEYS` in `config.js`
- **데이터 소스**: `state[k]` (키움 JSON 붙여넣기 모달로 입력)
- **현재 표시**: 해외, 오빌, 연습, 자사주, 별동대, 초빌 + **RIA(항상 표시)**

| # | 변경사항 | 상태 |
|---|---------|------|
| A | RIA 카드 추가 (데이터 없어도 항상 표시, 클릭 시 모달 오픈) | ✅ 완료 |

---

### 3-2. 📊 키움 포트폴리오 카드 (`kiwoom-cards`)

- **렌더 함수**: `renderKiwoom()` in `render.js`
- **데이터 소스**: `kiData.combined` (월별 eval/invest 배열)
- **현재 표시**: 해외, 오빌, 연습, 개인연금저축, IRP 1, IRP 2 + **ISA, RIA(항상 표시)**

| # | 변경사항 | 상태 |
|---|---------|------|
| B | ISA 카드 추가 (잔액만 표시, 수익률 미산출) | ✅ 완료 |
| C | RIA 카드 추가 (잔액만 표시, 수익률 미산출) | ✅ 완료 |

---

### 3-3. 📸 토스 연금 스냅샷 (`pension-snap-cards`)

- **그리드 ID**: `pension-snap-grid` (auto-fit 반응형 그리드)
- **렌더 함수**: `renderPensionSnap()` in `render.js`
- **키 배열**: `PENSION_SNAP_KEYS` in `config.js`
- **현재 표시**: 퇴직연금 IRP 1, IRP 2, 개인연금저축 + **ISA, RIA(항상 표시)**

| # | 변경사항 | 상태 |
|---|---------|------|
| D | ISA 카드 (항상 표시, 클릭 시 모달 오픈) | ✅ 완료 |
| E | RIA 카드 (항상 표시, 클릭 시 모달 오픈) | ✅ 완료 |

> ISA·RIA는 `ALWAYS_KEYS`로 분리 처리 — 데이터 없어도 "클릭해 잔액 입력" 안내와 함께 항상 렌더됨.

---

### 3-4. 수동 카드 그리드 (연금/IRP 섹션 하단)

- IRP 1 · IRP 2 (수동 입력 카드) + 개인연금저축(토스) + **ISA + RIA** 카드
- **현재**: `repeat(auto-fit, minmax(180px, 1fr))` 반응형 그리드 (5칸 자동 래핑)

| # | 변경사항 | 상태 |
|---|---------|------|
| F | ISA 수동 잔액 카드 추가 (항상 표시, 클릭 시 openIsaModal()) | ✅ 완료 |
| G | RIA 수동 잔액 카드 추가 (항상 표시, 클릭 시 openRiaModal()) | ✅ 완료 |

---

## 4. 완료된 작업

| # | 작업 | 파일 | 완료일 |
|---|------|------|--------|
| 1-4 | ISA/RIA 키 `PENSION_SNAP_KEYS` 등록 | `config.js` | 2026-03-19 |
| 1-2 | ISA 잔액 입력 모달 HTML | `index.html` | 2026-03-19 |
| 1-3 | RIA 잔액 입력 모달 HTML | `index.html` | 2026-03-19 |
| — | ISA/RIA 헤더 버튼 추가 | `index.html` | 2026-03-19 |
| — | ISA/RIA 모달 로직 | `modal.js` | 2026-03-19 |
| 1-5 | Firebase PUT 자동 포함 확인 | `firebase.js` | ✅ 별도 작업 불필요 |
| 2-1 | ISA 모달을 거래내역 JSON 파싱 방식으로 전환 | `index.html`, `modal.js`, `config.js` | 2026-03-19 |
| IRP | IRP1/IRP2 납입 자동 계산 — invest[7]/[8] 델타 방식 | `modal.js` | 2026-03-19 |
| BUG-1 | IRP1 납입 인식 에러 — `mPop 입금`/`이체입금` 키워드 추가, `현금배당` 필터 제외 | `modal.js` | 2026-03-20 |
| BUG-2 | ISA 거래내역 적용 후 kiwoom-cards 미동기화 — `renderKiwoom()` 호출 추가, `source:'transaction'` 저장 | `modal.js` | 2026-03-20 |
| BUG-3 | ISA kiwoom-card 뱃지 `수동입력`→`거래내역` 동적 전환, 하단 문구 투자금 표시로 개선 | `render.js` | 2026-03-20 |
| BUG-4 | IRP1/IRP2 투자금 소스 전환 — 모든 뷰(카드·차트)에서 `state['irp1/2'].val` 대신 `kiData.invest[7/8]` 사용 | `render.js` | 2026-03-20 |
| BUG-5 | IRP1/IRP2 edit overlay 수동 잔고 입력 제거 → 자동계산 안내 문구로 교체 | `index.html` | 2026-03-20 |
| BUG-6 | ISA 카드 중복 제거 — 키움 섹션 extraCard에서 ISA 제거, pension-snap 단일 진입점 유지 | `render.js` | 2026-03-20 |
| BUG-7 | pension-snap 섹션 전체 제거 — 계좌별 카드 1개로 통합, kiwoom 섹션 상세 카드로 일원화 | `render.js`, `index.html` | 2026-03-20 |
| BUG-8 | ISA·RIA 카드 클릭 모달 제거 — 표시 전용, 모달은 상단 버튼으로만 접근 | `render.js` | 2026-03-20 |
| ISA-E | ISA 뱃지 `수동입력`→`거래내역` 고정, ISA 평가금액 버튼/모달 추가 (eval[9] 저장) | `index.html`, `modal.js`, `render.js` | 2026-03-20 |
| A | `kiwoom-snap-grid`에 RIA 카드 항상 표시 | `render.js` | 2026-03-19 |
| B/C | `kiwoom-cards`에 ISA·RIA 잔액 전용 카드 항상 표시 | `render.js` | 2026-03-19 |
| D/E | `pension-snap-grid`에 ISA·RIA 항상 표시 (ALWAYS_KEYS 분리) | `render.js` | 2026-03-19 |
| F/G | 연금 섹션 수동 카드 그리드에 ISA·RIA 카드 추가 | `index.html` | 2026-03-19 |
| PENSION-CARD | 개인연금저축 카드 통합 — 배지/이름 변경, 표시금액·투자금 = 삼성증권 eval/invest[3] + toss-pension.val 합산 | `index.html`, `render.js` | 2026-03-20 |
| CHART-ISA-RIA | ISA(eval[9])/RIA(eval[10]) 포트폴리오 차트 3종 추가 — MAIN_ACCOUNTS 확장, ACCT_COLORS 추가, AI 매핑 업데이트, kiwoom-cards 중복 방지(CHART_ONLY_ACCOUNTS 필터) | `config.js`, `render.js` | 2026-03-20 |
| BUG-FIREBASE | Firebase 저장 방식 PUT → PATCH 변경 — pension-tracker 키 보존 (PUT은 asset-data 전체 교체로 pension-tracker 삭제됨) | `firebase.js` | 2026-03-23 |
| RIA-SNAP | kiwoom-ria(6598-2304) 스냅샷 지원 — eval[10] 차트/합계 반영 | `config.js`, `render.js` | 2026-03-24 |
| BUG-RIA-INVEST | RIA 투자금 이중계산 수정 — _adjInvest 헬퍼: invest[0](해외)에서 RIA 매입금 차감, invest[10]에 매입금 반영, RIA 모달에 매입금액 입력 필드 추가 | `index.html`, `modal.js`, `render.js` | 2026-03-25 |
| BUG-TOSS-INVEST | 선 그래프 총 투자금 점선에 toss 모으기 잔고 미반영 수정 — 최신 데이터 포인트에 toss-pension/overseas/obil/practice 잔고 합산. 해외→toss 이전 시 투자금 감소처럼 보이던 구조적 버그 해소 | `render.js` | 2026-03-26 |
| BUG-TOSS-HISTORY | 선 그래프 투자금(점선) 과거 월별 toss 잔고 미반영 수정 — kiData.tossHistory 구조 추가, updateLineChart() 전체 구간 tossHistory 반영(최신 월 state 폴백), exportMonthlyXlsx() 월별투자금 시트 toss 합산. tossHistory는 JSON/엑셀 모달 적용 시 해당 월 자동 업데이트(별도 이력 모달 없음) | `index.html`, `modal.js`, `render.js`, `export.js` | 2026-03-26 |
| RIA-FX | RIA 모달 개선 — ria-val-input 제거(평가 잔액은 키움 계좌 모달에서 자동 반영), 매입금액 환율 자동 계산(open.er-api.com, SPY 463.8826×52주×당일 USD/KRW), 기존 investVal 있으면 자동 채우기 생략 | `index.html`, `modal.js` | 2026-03-26 |
| RIA-INVEST-ADJ | 해외 카드 투자금 왜곡 수정 — RIA 출고(2026-03) 이후만 invest[0]에서 RIA 매입금 차감. _adjInvest idx=0 차감·idx=10 복원(총합 불변), 해외 카드 렌더링·수익률 차트 동일 보정. 과거 월 왜곡 없음 | `render.js` | 2026-03-26 |
| TOSS-SEED | 토스 잔고 이력 시드 데이터(2021-11~2026-02) 코드 직접 삽입 — _TOSS_HISTORY_SEED 상수 + _applyTossHistorySeed() 로 _initCore() 최초 로드 시 자동 적용. 이미 존재하는 월은 덮어쓰지 않음 | `init.js` | 2026-03-26 |
| UPDATE-CARD | kiwoom-snap 섹션(MY페이지 스냅샷) 삭제 — index.html div, render.js renderKiwoomSnap() 함수, modal.js 호출 제거. kiwoom-cards 투자금에 toss-overseas/obil/pension/practice 현재 잔고 합산. 은행/토스모으기 섹션에 개인연금저축모으기 카드(val-toss-pension-bank) 추가 | `index.html`, `render.js`, `modal.js` | 2026-03-26 |
| TOSS-EVAL | Method B — 과거 평가금 toss 보정. _evalWithToss() 헬퍼 추가(2025-11 이전 월에 tossHistory 합산). updateLineChart/updateReturnChart 적용. exportMonthlyXlsx에 월별평가금액(toss포함) 시트 추가. 데이터원본_2602.xlsx 25년11월~26년2월 toss 포함 값으로 수정 후 migrate.js 재실행 및 Firebase 업데이트 완료 | `render.js`, `export.js` | 2026-03-29 |
| SLIDER | 계좌별 차트 시점 선택 드롭다운 → range 슬라이더 변경 | `index.html`, `css/style.css`, `js/render.js` | 2026-03-29 |
| P1-1 | `mergeGasData_()` tossHistory deep merge — 타기기 동기화 시 tossHistory 소실 방지 | `firebase.js` | 2026-04-01 |
| P1-2 | toss 입력 시 이전 월 tossHistory 자동 백필 — 월 전환 시 투자금 0 감소 버그 해소 | `modal.js`, `export.js` | 2026-04-01 |
| P1-4 | `applyPensionResult()` eval/invest 배열 크기 9/10 → 11 (RIA 인덱스 포함) | `modal.js` | 2026-04-01 |
| P2-5 | eval/invest `new Array(9/10)` → `new Array(11)` 전면 통일 — applyKiwoomResult·applyKiwoomTransferResult·applyIsaEvalModal·applyPensionResult(existing 분기) 5곳 수정 | `modal.js` | 2026-04-01 |
| P2-1 | AI 인덱스 맵 단일화 — `config.js`에 `AI_IDX`/`AI_NAMES` 전역 상수 추가, render.js 3곳 `const AI = AI_IDX;` 참조로 교체, export.js 로컬 `AI_NAMES` 제거 | `config.js`, `render.js`, `export.js` | 2026-04-01 |
| P2-3 | combined entry 생성 헬퍼 `_getOrCreateCombinedEntry(ym, date)` 추출 — applyKiwoomResult·applyPensionResult 중복 블록 통합 | `modal.js` | 2026-04-01 |
| P2-6 | `_adjInvest()` 날짜 하드코딩 제거 — `'2026-03'` → `state['ria']?.riaStartYm \|\| '2026-03'` (render.js 2곳) | `render.js` | 2026-04-01 |
| PS-Phase0 | pension-simulation 영향도 분석 & `.claude/INTERFACE.md` 생성 — 전역변수/Firebase스키마/계좌인덱스/CSS충돌위험 정리 | `.claude/INTERFACE.md` | 2026-04-07 |
| PS-Phase1 | ps-config.js(DEFAULT_PARAMS, 상수) & ps-engine.js(PensionEngine.run, VOO분배, ISA한도, calcISATransfer) 생성. 검증: months=180 ✅ VOO분배 ✅ ISA이체 ✅ | `js/pension/ps-config.js`, `js/pension/ps-engine.js` | 2026-04-07 |
| PS-BUG-IDX | eval[] 인덱스 키명 표준화 — PS_EVAL_IDX 단일 진실 공급원 도입. AI_IDX 한국어키('개인연금저축' 등) 직접 접근 제거. ps-firebase.js _getIdx() 삭제, INTERFACE.md 정정. 6계좌 0 추출 버그 해소 | `js/pension/ps-config.js`, `js/pension/ps-firebase.js`, `.claude/INTERFACE.md` | 2026-04-07 |
| PS-BUG-PLAN0 | pension plan 초기값 discrepancy 수정 — planBal을 Firebase 최신 항목(Jan 2026)으로 초기화하면 _stepMonth('2026-01') 후 plan[0]이 actual[0]보다 ~260만 높아지는 버그. planStartBalances(2025-12 역산 고정값)를 PS_DEFAULT_PARAMS에 추가, ps-engine.js planBal 초기화 변경. 차이 260만→0만 ✅ | `js/pension/ps-config.js`, `js/pension/ps-engine.js` | 2026-04-09 |
| PS-PERIOD | 시뮬레이션 기간 2040→2074년 확장 — PS_END_YM 변경(180→588개월), PERIOD_STEPS에 30·48년 추가(ps-chart.js, ps-init.js 동기화) | `js/pension/ps-config.js`, `js/pension/ps-chart.js`, `js/pension/ps-init.js` | 2026-04-09 |
| EXCEL-SHEET | 엑셀 내보내기 시트 정리 — 월별평가금액(toss 미포함) 시트 삭제, 시트명 변경(월별투자금→투자금, 월별평가금액(toss포함)→평가금, 토스모으기이력→Toss모으기이력, 월별수익률(%)→월수익율(%)), 시트 순서 재정렬(투자금/평가금/Toss모으기이력/스냅샷현황/월수익율(%)). 월수익율(%) 버그 수정: inv[10] RIA 투자금 복원, inv[0] 해외 RIA 출고분 차감(riaStartYm 기준) | `export.js` | 2026-04-13 |
| SANGCHU-V1 | 상추매매 슬롯 통합 — Firebase `/asset-data/sangchu` 독립 노드, 상추 카드(보유비중/평단/일잔여한도/누적수익), 매매 입력 모달(예상결과 실시간 계산), 일지 accordion. 초기 시드: 제일일렉트릭 1주 매수(2026-04-24, 11960원) → 매도(2026-04-27, 12310원, +350원 실현) | `js/firebase.js`, `js/sangchu.js`(신규), `index.html`, `css/style.css`, `js/init.js` | 2026-04-28 |
| OBIL-TRACER-V1 | 오빌 손실상쇄 추적 — Firebase `/asset-data/obilTracer` 독립 노드, 오빌Tracer 카드(알에프텍누적/상쇄종목누적/상쇄율), JSON 붙여넣기 모달(비전AI 지시문 복사+파싱+미리보기+종목교체), 상추 카드 숨김 처리, firebase.js 중복 sangchu 함수 제거 | `js/firebase.js`, `js/obilTracer.js`(신규), `index.html`, `css/style.css`, `js/init.js` | 2026-06-19 |
| BUG-TOSS-EVAL-SYNC | eval-tossHistory 불일치 스파이크 수정 — applyKiwoomResult()에서 스냅샷 시 toss값을 tossHistory에 함께 기록, applyAiResult()에서 tossHistory 변경 시 같은 달 _hasToss 스냅샷 eval 재계산. 토스 JSON 재입력으로 언제든 일관성 복구 가능 | `modal.js` | 2026-05-12 |
| PS-WITHDRAWAL-DESIGN | 연금 인출 시뮬레이터 설계 기준서 생성 — 법령별 파라미터(소득세법 제129조/제14조/제62조), 건보료 단계(피부양자→지역가입자), O DRIP 파라미터, 피부양자 등록 주의사항, 연간 모니터링 체크리스트, ps-withdrawal.js 연동 키맵 | `.claude/PENSION_WITHDRAWAL.md`(신규) | 2026-06-29 |
| PS-Phase7 | 월별 계획 vs 실적 테이블 통합 — Pension-tracer 정적 테이블 대체. ps-table.js 신규 생성, 납입 실적 입력 폼, 연금저축+IRP 합산 연 1,800만원 검증(1,500만원 경고/1,800만원 초과 저장 차단), Firebase `pensionSimulation/contributions` 저장, Pension-tracer 폐기 방침 문서화 | `js/pension/ps-table.js`(신규), `js/pension/ps-firebase.js`, `js/pension/ps-config.js`, `js/pension/ps-init.js`, `pension-simulation.html`, `css/pension-sim.css`, `PLAN.md`, `CLAUDE.md` | 2026-07-02 |
| PS-WITHDRAWAL-V1 | 연금 인출 시뮬레이터 구현 — ps-config.js에 healthInsurance 파라미터 보완 + realty(O DRIP) 블록 신규 추가. ps-withdrawal.js(인출 엔진: O DRIP 월복리 DRIP, 비과세원금/과세분/국민연금/IRP 소득원별 계산, 연금소득세, 건보료 단계별). ps-withdrawal-ui.js(나이 슬라이더→결과 카드 렌더링). pension-simulation.html 섹션 추가. pension-sim.css ps-wd-* 스타일 추가 | `js/pension/ps-config.js`, `js/pension/ps-withdrawal.js`(신규), `js/pension/ps-withdrawal-ui.js`(신규), `js/pension/ps-init.js`, `pension-simulation.html`, `css/pension-sim.css` | 2026-06-29 |
| P0-2-RIA-DEDUCT | RIA 세제혜택 가중치 반영 — PS_RIA_TAX_BENEFIT(매도금액 49,511,610원 고정, 기초공제율100%) + getRiaWeight(1~5월100%/6~7월80%/8~12월50%) 추가. calcRiaAdjustedDeduction() 순수함수(조정비율=1−가중순매수액/매도금액, 최종공제율=기초공제율×max(0,조정비율)) PensionEngine에 공개. ps-table.js에 해외지수ETF 순매수액 월별 수동입력 필드 추가 — contributions[ym].riaExternalPurchase 재사용(빈값=키 생략/미입력, "0"=확정무매수 구분), 실시간 미리보기 카드(가중순매수액/조정비율/최종공제율), PS_START_YM~현재월 이전 미입력 개월 수 경고. 검증: 0원→100%, 2월 3천만(가중100%)/8월 6천만(가중50%) 동일하게 →39.4%, 6천만 초과 매수→0% 하한 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-table.js` | 2026-07-02 (PR #75 main 병합완료) |
| P0-2-BACKFILL | RIA 외 계좌 순매수액 2026년 1~6월분 소급 입력 — 전략 세션에서 사용자 엑셀 거래내역 직접 집계로 확정값 도출(1월 1,520,831 / 2월 664,144 / 3월 1,113,072 / 4~6월 0원 확정무매수). Firebase 직접 쓰기용 서비스 계정 키가 레포에 없어 `migrate.js`/`paste-in-console.js`와 동일한 "브라우저 콘솔 붙여넣기" 패턴 채택 — 월별 기존 contributions[ym] GET 후 riaExternalPurchase만 병합해 PUT(다른 필드 보존), localStorage 캐시 동기화 포함. 사용자가 로그인된 브라우저에서 직접 실행 필요 | `ria-external-purchase-backfill-console.js`(신규) | 2026-07-03 |
| RIA-CGT-CALC | RIA 세제혜택 조정 공제율 카드에 예상 양도소득세 계산 추가 — `PS_RIA_TAX_BENEFIT`에 `basicDeduction`(250만원)·`capitalGainsTaxRate`(22%) 필드 추가. `ps-engine.js`에 `calcRiaCapitalGainsTax()` 신규(기존 `calcRiaAdjustedDeduction` 재사용, 공개 API 등록) — RIA 특례는 매도차익이 아닌 **매도대금**(saleAmount)에 최종공제율을 적용하는 구조로 확인되어(사용자 정정), 환산RIA혜택금액=매도대금×최종공제율 → 과세대상(공제전)=매도대금−환산혜택금액 → 과세표준=max(0, 과세대상(공제전)−250만원) → 예상세액=과세표준×22%로 계산. RIA 미이용 시 예상세액·절감액 비교값도 함께 산출. `ps-table.js` `_renderRiaCard`/`refreshRiaPreview` 2개 함수만 신규 함수 호출로 교체, DOM 요소 5개(`pension-ria-benefit`/`-taxbase`/`-tax`/`-notax`/`-saved`) 추가해 해외지수ETF 순매수액 입력 시 실시간 갱신. `ps-positive`/`ps-negative` 기존 클래스 재사용(CSS 추가 없음). 검증(node vm): 순매수 0원 시 세액 0원(전액 공제), 8월 2,500만원(가중50%) 매수 가정 시 과세표준 정확히 1,000만원(=가중순매수액−250만원)·세액 220만원, 실측 1~3월 순매수(3,298,047원) 반영 시 세액 175,570원으로 계산 정상 확인. 기존 `calcRiaAdjustedDeduction` 반환값 회귀 없음(수정 전후 동일 출력 확인) | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-table.js` | 2026-08-07 |
| RIA-CGT-YM-RELOAD-FIX | "대상 월" 변경 시 납입 실적 폼 필드(연금저축/IRP1/IRP2/해외지수ETF 순매수액/메모)가 자동 갱신되지 않던 버그 수정 — 기존엔 "선택 월 불러오기" 버튼을 눌러야만 필드가 채워져, 버튼 없이 월만 바꾸면 RIA 카드 실시간 미리보기가 이전 달 값을 현재 선택 월 값으로 오인해 계산하던 문제(사용자가 2월 선택 후 확인 과정에서 발견). `ps-table.js` `_bind()`에 `_fillFormFromYm(ym)` 신규 함수 추가, `ymEl` `'input'` 리스너 중 가장 먼저 등록해 월 변경 즉시 폼을 해당 월 저장값으로 채운 뒤 `refreshStatus`/`refreshRiaPreview`가 최신 값으로 재계산되도록 함. 기존 "선택 월 불러오기" 버튼·표의 월 링크 클릭 핸들러는 무변경(중복 로직 있으나 범위 밖) | `js/pension/ps-table.js` | 2026-08-07 |
| RIA-CGT-REVERT | RIA 양도소득세 계산 기준을 매도대금→양도차익으로 원복(RIA-CGT-CALC 정정) — 사용자가 첨부한 구글시트(세무 전문가 컨설팅 기반 계산기, "RIA 양도차익(수익금) 17,848,770원"·"RIA 매도 금액 49,511,610원" 키움양도세조회 확정치 포함)를 웹 검증한 결과, 세액은 매도대금이 아닌 양도차익에 최종공제율을 적용해야 함을 확인(매도대금 5,000만원 한도는 RIA 혜택 적용 자격 한도일 뿐, 세액 계산식의 기준값이 아님). `ps-config.js`: `PS_RIA_TAX_BENEFIT`에 `realizedGain: 18196392`(SPY 51주 17,848,770원+VOO 347,622원, 키움양도세조회 완료) 추가. `ps-engine.js`: `calcRiaCapitalGainsTax()` 세액 계산부를 `saleAmount` 대신 `realizedGain` 기준으로 수정(공제율 조정비율의 분모는 원래대로 `saleAmount` 유지, 이 부분은 처음부터 맞았음), 반환값에 `gain` 필드 추가. `ps-table.js`: `_renderRiaCard`/`refreshRiaPreview`에 "매도차익(양도소득)" 표시 줄 추가(`pension-ria-gain`). 검증(node vm): 순매수 0원 시 세액 0원(전액 공제), 구글시트 예시 입력(가중 순매수 9,219,575원) 재현 시 공제율 81.37896%로 시트 원문과 소수점까지 일치 확인. 공식 RIA 상품설명서 PDF는 egress 정책으로 직접 열람 불가해 구글시트 대조로만 검증 — 전략 세션 재확인 필요(상단 체크리스트 참조) | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-table.js` | 2026-08-07 |
| MANUAL-SYNC-DATE | PC/모바일 부동산 카드 값 불일치 수정 — `saveEdit()`가 `state[key].date`를 기록하지 않아 `mergeGasData_()`의 `rd > ld` 비교가 MANUAL_KEYS 전체에서 항상 거짓(원격 값이 로컬을 덮어쓰지 못함)이던 문제. 저장 시 `date`(ISO) 기록 추가(1줄). Firebase `asset-data/state/<키>`에 `date` 필드 추가 — Pension-tracer 공유 DB 영향: state 노드 읽기 시 추가 필드 무시되는지 확인 필요. 기존 date 없는 값은 각 기기에서 한 번 저장해야 동기화 시작 | `js/init.js` | 2026-10-06 |
| RIA-CGT-FORMULA-DISPLAY | RIA 카드의 "RIA 최종 공제금액"/"과세표준"/"예상 양도소득세" 3줄이 최종 숫자만 보여줘 계산 과정을 알기 어렵다는 피드백 반영 — "입력값 연산 = 결과값" 형태(예: "1,820만 × 91.9% = 1,671만")로 변경, 과세표준이 음수라 0원으로 처리될 때는 그 이유("음수는 0원 처리")도 표시. `ps-table.js`에 `_riaTaxLines(calc)` 공용 함수 신규 추가, `_renderRiaCard`(초기 렌더)·`refreshRiaPreview`(실시간 미리보기) 둘 다 이 함수를 공유해 두 경로 표시가 항상 일치하도록 함. 계산 로직(`ps-engine.js`)은 무변경, 순수 표시 형식만 개선 | `js/pension/ps-table.js` | 2026-08-07 |
| BUG-PAGES-DEPLOY | GitHub Pages 빌드 실패(run #184, #185) 조사 — 로그 확인 결과 **Jekyll Liquid 파싱 에러 아님**: 두 run 모두 `build`(Jekyll) job은 정상 성공, 실패는 `deploy` job에서 `actions/deploy-pages@v5`가 반환한 `Deployment failed, try again later.`(GitHub Pages API 측 일시적 오류). #184는 PR #75 머지(01:24:12) 직후 3분47초 만에 PR #76 머지(01:27:57)로 배포가 연속 큐잉된 시점, #185는 PR #77 머지(03:37:56) 직후 발생 — 직전 배포가 마무리되기 전 다음 배포가 겹쳐 들어간 정황과 일치, 저장소 파일 내용과는 무관. 조치: ① 이 프로젝트는 순수 정적 JS 앱으로 Jekyll 처리가 애초에 불필요하므로 근본 대비책으로 `.nojekyll` 추가(빌드 단계 단순화, 향후 유사 실패 표면 축소 — 단 이번 두 건의 실제 원인은 아님) ② run #185(현재 main HEAD) `deploy` job 재실행으로 정상 배포 확인 | `.nojekyll`(신규) | 2026-07-03 |
| BUG-PAGES-DEPLOY-2 | GitHub Pages 배포 방식 Actions → Branch 전환(BUG-PAGES-DEPLOY 후속) — `actions/deploy-pages@v5`의 반복되는 "Deployment failed, try again later."는 GitHub 인프라 측 알려진 이슈(actions/deploy-pages 저장소 issue #418, #406 등)로 저장소 측 코드 수정으로 해결 불가. 이 앱은 Jekyll/빌드 스텝이 불필요한 순수 정적 HTML/JS라 애초에 Actions 기반 배포를 쓸 이유가 없어, Settings→Pages→Source를 **"GitHub Actions" → "Deploy from a branch"(main, /root)**로 전환(사용자가 웹 UI에서 직접 수행, 스크린샷으로 전환 확인). 이 경로는 `actions/deploy-pages@v5`를 거치지 않는 legacy 배포 파이프라인이라 해당 인프라 이슈 자체가 재발 불가능한 구조. `.github/workflows/`에 별도 파일이 없어 삭제 대상 없음, gh-pages 브랜치·/docs 폴더도 없어 충돌 없음. **미해결**: 이 세션의 아웃바운드 네트워크 정책이 `jungukeu-ctrl.github.io` 도메인을 프록시 단에서 차단(`gateway answered 403 to CONNECT`)해 실제 배포 URL 정상 접속 여부는 세션에서 직접 검증하지 못함 — 사용자 브라우저에서 최종 확인 필요 | (저장소 설정 변경, 코드 파일 변경 없음) | 2026-07-03 |
| PENSION-LEGACY-MIGRATION | 연금저축/IRP1 월별 납입 실적 레거시 마이그레이션(2026-01~06) — 레거시 Pension-tracer가 자동 기록해둔 `asset-data/pension-tracker/records/{ym}.c_pension`(키움 잔액 델타)/`c_irp`(IRP1 델타)를 재입력 없이 `pensionSimulation/contributions/{ym}.연금저축`/`IRP1`로 이전. IRP2는 매핑 없음(레거시에도 납입 없는 계좌)이라 미변경. 이 세션 아웃바운드 프록시가 Firebase RTDB 도메인을 허용목록 밖으로 차단(`host_not_allowed`)해 세션에서 직접 GET/PUT 불가 확인 — P0-2-BACKFILL(PR #77/#79)과 동일하게 "브라우저 콘솔 붙여넣기" 스크립트 채택. 스크립트가 실행 시점에 6개월분 레거시 값 존재 여부를 먼저 `console.table`로 보고(누락 달은 자동 건너뜀 + 경고) 한 뒤, 값이 있는 필드만 GET→merge→PUT으로 저장(riaExternalPurchase 등 기존 필드 보존), localStorage 캐시 동기화. **후속 PENSION-ACTUAL-BACKFILL에서 부정확 판명 → 대체됨** | `pension-legacy-contribution-migration-console.js`(신규) | 2026-07-03 |
| PENSION-ACTUAL-BACKFILL | 연금저축/IRP1 월별 납입 실적 실측값 재백필(2026-01~06) — 직전 PENSION-LEGACY-MIGRATION이 참조한 `pension-tracker/records.c_pension`/`c_irp` 자동계산 값이 **부정확함이 확인됨**(전략 세션에서 사용자 삼성증권 실제 거래내역 "이체입금" 직접 대조, 레거시 자동계산 로직이 실제 입금 일부를 놓친 것으로 추정 — 원인 미조사, 실측값으로 덮어씀). 확정값: 1월 연금저축740,000/IRP1 0, 2월 160,000/0, 3월 1,030,000/0, 4~6월 0/0(연간 누적 1,930,000원). 근거: 삼성증권 연금저축CMA(7074390889-15) 이체입금 내역(현금배당 건은 납입 아니므로 전부 제외), IRP1(다이렉트IRP 7131546334-29)은 상반기 납입 실적 없음. 기존 백필 스크립트와 동일한 GET→merge(riaExternalPurchase/IRP2 등 보존)→PUT→localStorage 동기화 패턴 재사용. **미실행**: 사용자가 로그인된 브라우저에서 직접 실행 필요. **2026-07-05 정정**: 3월 IRP1 57,000원(mPop입금 03-20)은 IRP1이 아닌 ISA 거래가 잘못 반영된 값으로 확인되어 0원으로 정정(연간 누적 1,987,000원 → 1,930,000원) | `pension-actual-contribution-backfill-console.js`(신규) | 2026-07-03 |
| CLAUDE-SEC7-REVIEW | CLAUDE.md 섹션 7(연금 납입 한도) 정정 검토 — `ps-config.js`(`pension.baseMonthly=1000000`, `voo.startYM=2027-01`)와 `ps-engine.js` VOO 분배 로직(라인 430-496)을 직접 추적해 "2026년은 IRP1 VOO 분배 미작동, 연금저축 기본 100만원/월만 활성" 가정이 코드와 일치함을 확인. 섹션 7 문구를 계획(시뮬레이션 파라미터)/실적(2026년 1~6월 실측) 구분 방식으로 교체, 실적 합계 오류(1,987,000→1,930,000, IRP1 3월 57,000은 ISA 오분류로 확인) 정정. CLAUDE.md 후반부에 실수로 두 번 중복 붙여넣기 되어 있던 "상추매매 기능 추가 작업 지시서"(이미 SANGCHU-V1로 구현 완료)를 `.claude/SANGCHU.md`로 분리 이관하고 CLAUDE.md에는 짧은 포인터만 남김 | `CLAUDE.md`, `.claude/SANGCHU.md`(신규), `PLAN.md` | 2026-07-05 |
| PS-WITHDRAWAL-BUGFIX | 연금 인출 시뮬레이션 버그픽스 4건 (전략 세션 아님, 순수 버그픽스) — ① 연금소득세율 2단계(60~69세/70세~) → 소득세법 기준 3단계(55~69세/70~79세/80세~)로 수정, `tax.rate6069/rate70` → `rate5569/rate7079/rate80` 개명 및 `_taxRate()` 3단계 분기 ② 사적연금(연금저축·IRP)이 건보 소득에 "1,200만 초과분" 산입되던 오류 수정 — 분리과세 유지 시 전액 제외가 정확(국민건강보험법 시행령 제41조, 산입 대상은 공적연금뿐) ③ 국민연금 연금소득공제 1,400만 초과분 공제율 20%→10% 오류 수정 ④ 피부양자 판정 "국민연금 수령액 0원" 조건 제거 — 국민연금 받아도 합산소득 2,000만 이하면 피부양자 유지 가능 ⑤ (①의 연쇄수정) IRP 연금 섹션 하드코딩된 `rate70` 제거, 상단에서 계산한 연령별 `rate` 재사용. 로컬(claude.ai)에서 사전 검증 완료된 수정을 GitHub main 미반영 상태에서 반영. 검증(node vm, `PensionWithdrawal.calc()`): 62세(피부양자,0원)/65세(5.5%,피부양자,0원)/68세(5.5%,지역가입자,247,608원)/72세(4.4%,지역가입자,407,745원)/82세(3.3%,지역가입자,718,414원) 5개 시점 모두 문서 기대값과 일치, 68/72/82세 모두 사적연금 미포함 확인 | `js/pension/ps-config.js`, `js/pension/ps-withdrawal.js` | 2026-07-03 |
| RIA-FUNDING-DOUBLECOUNT | `ps-engine.js` `_stepMonth()` RIA 유입 이벤트(2026-03, `PS_RIA_TAX_BENEFIT.saleAmount` 49,511,610원) 이중계산 버그 수정 — plan 트랙에서 RIA에 유입만 하고 해외주식 계좌에서 차감하지 않아 4,951만원이 이중으로 존재하던 문제(전략 세션 발견, 2026년 1~6월 "월별 계획 vs 실적" 표 차이가 -562만~-5,003만원대로 계속 마이너스였던 원인). `bal.해외주식 -= PS_RIA_TAX_BENEFIT.saleAmount` 한 줄 추가로 수정. git log로 의도적 설계(PR #83과 무관)가 아니라 단순 누락임을 확인. 검증(node vm, `PensionEngine.run()` 직접 호출): 수정 전 plan 재현값(1~3월 206,210,000/208,804,064/260,930,062)이 전략 세션 Python 재현치와 원 단위로 거의 일치 확인 후, 수정 적용 → 2026-03 차이(실적-계획) -50,027,901원→-516,291원(거의 0)으로 축소, 2026-06 차이 +29,276,210원으로 실적이 계획을 앞서는 방향으로 역전 | `js/pension/ps-engine.js` | 2026-07-05 |
| PS-ACCOUNT-SCOPE-COMMENT | "계획 총액/실적 총액/차이" 산출 기준(연금저축·IRP1·IRP2·해외주식·RIA·ISA 6개 계좌, eval[](평가금) 기준 합산이며 index.html 메인 대시보드 총 평가금액(8개 전체 계좌)과는 다른 범위임)을 코드 주석으로 명시 — `ps-firebase.js` `_buildActualData()` 위, `ps-engine.js` `_sum()` 위 | `js/pension/ps-firebase.js`, `js/pension/ps-engine.js` | 2026-07-05 |
| PS-ACCOUNT-SCOPE-UI-NOTE | PS-ACCOUNT-SCOPE-COMMENT는 코드 주석이라 화면에 안 보인다는 피드백 반영 — "월별 계획 vs 실적" 표(`pension-simulation.html`) 바로 위에 "포함 계좌: 연금저축·IRP1·IRP2·해외주식·RIA·ISA (평가금 기준, 전체 8개 계좌 중 6개)" 한 줄을 실제 UI로 노출. Playwright 스크린샷으로 렌더링 확인 완료 | `js/pension/ps-table.js`, `css/pension-sim.css` | 2026-07-05 |
| PS-DECUMULATION-INTEGRATION | 적립-인출 통합 시뮬레이션 — 85세 잔액 91억원 오류(퇴직 후에도 신규납입이 종료 없이 영원히 지속, 인출이 실제 잔액을 차감 안 함) 수정. Notion §9(2026-07-03 전략 세션 9개 결정) 기준 구현, **Phase1~5 완료 / Phase4(UI 입력 필드)는 별도 세션 예정으로 보류**. **Phase1**: `ps-config.js`에 `withdrawal`(startAge 61/monthlyTarget 305만)·`nationalPension.startAge`(65)·`irp2.withdrawalStartAge`(70)·`spouse`(1983-01/60세)·`isaConversion.maturityYM`(2029-03) 신규 파라미터 + `PS_BIRTH`/`psAgeToYM()` 공용 헬퍼 추가. **Phase2**: `ps-engine.js` `_stepMonth()`에 ①퇴직(2028-12) 이후 신규납입 정지 ②ISA→연금저축 "비과세원금" 버킷 1회성 이전(§9-3, `bal.연금저축_비과세원금` 신규 필드, `_sum()` 합산 반영) ③인출 차감(비과세원금 우선→과세분 연1,500만원 상한→IRP1→IRP2 순, §9-2/9-6) ④연금수령한도(§9-9, `_receiptLimit()`: 평가액÷(11-연차)×120%, 계좌별 독립 추적) 통합, `withdrawalLog` 배열 신규 노출. **Phase2 추가수정**: 해외주식→RIA 실물이관(2026-03-31 확정, `PS_RIA_TAX_BENEFIT.saleAmount` 49,511,610원 재사용) 유입 이벤트 누락 발견·추가 — RIA가 시뮬레이션 내내 0으로 남아 ISA→비과세원금 흐름이 위축되던 문제. forecast 트랙은 실적구간(`ym≤lastActualYM`)에서 `_stepMonth()`를 건너뛰므로 별도 catch-up 보정(`RIA===0 && fundingYM≤lastActualYM`일 때만 1회, 실측치 있으면 스킵해 이중계산 방지) 추가. **Phase3**: `ps-withdrawal.js` 하드코딩 타임라인 상수(`WD_TAX_FREE_START` 등) 전면 제거, `calc()`가 `psResult.plan/forecast.withdrawalLog` 그대로 읽어 표시(중복계산 금지)하도록 리팩토링, `_calcHI()` 피부양자 판정에 배우자 정년 조건(§9-8) 추가, `_taxRate()`/`_calcODrip()`는 PR #81 반영분 그대로 유지. **Phase5**: 잔액표시 수정(`ps-withdrawal-ui.js` `_buildBalanceCard()`가 연금저축 표시액에 `연금저축_비과세원금` 버킷 미합산이던 문제) + **버킷 성장 누락 버그 발견·수정**(`_stepMonth()` 1단계 수익률 복리 적용에 `bal.연금저축_비과세원금` 라인이 빠져 있어 ISA 이전 후 인출 시작 전까지 버킷이 전혀 성장하지 않던 버그, §9-3 "인출 시작 전까지 연금저축 수익률로 계속 성장" 설계와 불일치 — 수정 후 61세 시나리오 비과세원금 소진월 2038-01→2039-11로 정정, 85세 잔액 47.57억→49.45억원). 검증(node vm 전 단계): 61세 시나리오 85세 잔액 49.45억원(91억 대비 정상 범위), 55세/61세 소진월 자동이동(2033-06/2039-11) 및 과세분 부족분 표시 확인, IRP2는 §9-4 "연차 시작 2029년" 설계대로 §9-9 한도 전혀 안 걸림 확인, PR #81 세율 3단계·사적연금 건보 제외 회귀 없음 확인. 재무적 발견 2건(버그 아님, 파라미터 특성)은 위 "전략 세션 반영 필요" 항목 참조 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `js/pension/ps-withdrawal-ui.js` | 2026-07-03 |
| PS-EXCESS-15M | 사적연금 1,500만원 초과 시나리오(종합과세/16.5% 분리과세) 구현 — Notion §13(2026-07-05, "전액 재분류" 문턱효과 확정) 기준. `ps-config.js`: `withdrawal.excessMode`('cap15m' 기본값/'separate16_5'/'comprehensive') · `withdrawal.irp2MonthlyTarget`(1,500,000, 기존 하드코딩 파라미터화) · `tax.rateSeparate165`(0.165) · 신규 `PS_COMPREHENSIVE_TAX_BRACKETS`(종합소득세 누진표, 2023년 개정 기준 6~45% 8단계) 추가. `ps-engine.js` §7-1: `excessMode==='cap15m'`일 때만 연 1,500만원 하드캡 적용, 그 외 모드는 하드캡 해제(§9-9 연금수령한도는 항상 유지). §7-2: `IRP_MONTHLY_TARGET` 파라미터화. 신규 `_markExcessYears()` — `run()` 메인루프 종료 후 plan/forecast `withdrawalLog`를 캘린더 연도별로 그룹화해 (연금저축 과세분+IRP1+IRP2) 연간 합계가 1,500만원 초과 시 그 해 전체 월에 `excessTriggeredYear`/`excessAnnualTotal` 소급 표시(순수 후처리, 잔액 무관 — "전액 재분류"는 연 전체 단위이므로 초과 시점 이후만이 아니라 연초부터 소급 필요). `ps-withdrawal.js`: `_pensionIncomeDeduction()` 헬퍼 추출(기존 `_calcHI()` 내부 연금소득공제 로직과 공용화) + 신규 `_comprehensiveIncomeTax()`(누진표+지방소득세10%). `calc()`에 `excessMode!=='cap15m' && wd.excessTriggeredYear`일 때 소스별 재과세 분기(separate16_5: 16.5% 일괄, comprehensive: 연금소득공제 후 누진세율 계산해 소스별 비례배분 표시) 추가, `_calcHI()`는 comprehensive+해당연도 초과 시에만 사적연금을 피부양자 소득기준에 포함하도록 호출부에서 조건부 전달(cap15m/separate16_5는 항상 0, §6 유지). 검증(node vm, `PensionEngine.run()`+`PensionWithdrawal.calc()`): ① cap15m 기본값 — 수정 전/후 `85세 총잔액` 값이 소수점까지 완전히 동일(3,859,914,181원, 회귀 없음), 62/65/68/72/82세 HI 값도 PR#81 기준값과 완전 일치 ② 1,499만원→82.4만원 / 1,501만원→247.7만원(문서 예시 82.5만/247.6만원과 근접, 월→연 환산 반올림 오차) ③ 130만원/월(연1,560만원) separate16_5 → 257.4만원(문서 기대값과 정확히 일치) ④ comprehensive 모드(연금저축1,560만+국민연금2,160만 결합) → 종합과세분 세액 3,329,700원(수기 계산과 원 단위 일치 확인) ⑤ separate16_5는 피부양자 판정에서 사적연금 계속 제외, comprehensive는 포함되어 지역가입자 전환 확인. ps-withdrawal-ui.js 등 호출부 시그니처 변경 없어 UI 입력 필드는 이번 범위 밖(지시서 대로 미착수), 손익분기 bisection 스크립트 확장(선택 항목)도 미착수 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js` | 2026-07-05 |
| PS-EXCESS-15M-UI | PS-EXCESS-15M 후속 — 브라우저 콘솔 없이 설정 패널에서 직접 조작 가능하도록 UI 컨트롤 추가. `ps-settings.js` 설정 패널에 신규 카드 "사적연금 인출 설정" 추가: 인출 시작 나이(`withdrawal.startAge`)·목표 월 인출액(`withdrawal.monthlyTarget`)·IRP 목표 월 인출액(`withdrawal.irp2MonthlyTarget`) 숫자 입력 + 1,500만원 초과 처리방식(`withdrawal.excessMode`) 드롭다운(cap15m 기본값/separate16_5/comprehensive, cap15m 선택 시 기존 동작과 완전히 동일) 신규 추가. 드롭다운용 `_selectInput()`/`_bindSelect()` 헬퍼 신규(`_numInput`/`_bindNum` 패턴과 동일 스타일). `css/pension-sim.css`에 `.ps-select`(min-width 220px, 좌측정렬) 추가 — 기존 `.ps-input`(90px 우측정렬)로는 드롭다운 라벨이 잘려서 별도 클래스 필요. `pension-simulation.html`은 변경 없음(설정 패널이 빈 `<section id="pension-settings">`에 JS로 동적 렌더되는 구조). 검증: Playwright로 실제 페이지 구동해 카드 렌더링·초기값(cap15m) 확인 후 드롭다운을 separate16_5로 전환 → 연금저축 과세분 인출액이 125만원(하드캡)→305만원(목표금액 그대로)으로, 세금이 5.5%→16.5%로, IRP1도 동일 방식으로 즉시 재계산되고 "⚠️ 문턱효과" 경고가 뜨는 것을 화면에서 직접 확인, 콘솔 에러 없음. 별개 발견(미수정): `ps-settings.js` "세율 & 건강보험료" 카드가 2026-07-03 PS-WITHDRAWAL-BUGFIX 때 이름이 바뀐 `tax.rate6069`/`tax.rate70`을 아직도 참조 중 — 실제 파라미터는 `rate5569`/`rate7079`/`rate80`이라 해당 두 입력칸이 깨진 값(undefined)을 표시할 가능성 있음(이번 작업 범위 밖이라 미수정, 별도 확인 필요) | `js/pension/ps-settings.js`, `css/pension-sim.css` | 2026-07-05 |
| P5-2-IRP-UNLOCK | IRP1/IRP2 연금수령연차 11년차(65세) 이후 인출목표 확장 — Notion P5-2(77세 잔액 확인 중 발견: IRP2 잔액 충분한데도 계속 150만원/월 고정 인출, 연금저축 1,500만 캡 부족분을 IRP가 메우지 못하는 문제). `ps-config.js`: `withdrawal.irpUnlockYear`(11, §9-9와 동일 기준) 신규 파라미터. `ps-engine.js` §7-2: IRP1/IRP2는 연금수령연차 기산일이 서로 달라(IRP1=국민연금 개시 2039년 기준, IRP2=퇴직 이듬해 2029년 기준 → 11년차 도달 시점이 각각 2049년/2039년으로 다름) **계좌별 독립 판단**으로 구현(전략 세션에 사전 확인 후 결정) — 각 계좌 자체 연차가 `irpUnlockYear`를 넘으면 고정목표(150만원) 대신 `pensionGap`(연금저축 인출 후 남은 생활비 부족분) 적용, IRP2는 IRP1 기여분을 뺀 나머지만 추가 부담. §9-9 `room9_9`·IRP1 우선순위는 변경 없음. 검증(node vm, 수정 전/후 직접 비교): 66~69세(IRP2가 70세 이전이라 애초에 인출 자체가 막혀있어 무관) 완전 동일 회귀 없음 확인 / 70~74세부터 IRP2가 0원→30만원(연금저축 부족분 180만원 중 IRP1 150만+IRP2 30만로 정확히 충당) / 75세 이후 IRP1 잔액소진 시 IRP2가 150만원 고정 캡→180만원(부족분 전액)으로 실제 문제 해소 확인 / 85세 장기 총잔액 38.60억→37.49억원(-1억 1,108만원, -2.9%, IRP2 조기소진 가속에 따른 의도된 변화) / excessMode 3종(cap15m/separate16_5/comprehensive) 전 구간(99세까지) 잔액 음수·NaN 없음 확인 | `js/pension/ps-config.js`, `js/pension/ps-engine.js` | 2026-07-05 |
| WD-AGE-RANGE-100 | 인출 시뮬레이션 나이 범위 UI 슬라이더 확장 85세→100세 — 엔진(`ps-engine.js`)은 이미 `PS_END_YM='2074-12'`까지 계산해 100세(1974년생 기준) 데이터를 전부 보유 중이었고, `wd-age-slider`의 `max="85"` 하드코딩이 유일한 제약이었음. `psAgeToYM(100)`='2074-02'가 `PS_END_YM`(2074-12) 이내로 10개월 여유 확인되어 `PS_END_YM`은 변경 불필요. `ps-withdrawal.js` `calc()` JSDoc 주석 `55~85`→`55~100` 표기 정정(로직은 나이 범위를 강제하지 않아 기능 변경 없음), `ps-withdrawal-ui.js`는 나이 상한을 하드코딩하지 않아 수정 대상 없음. 55~85세 구간 계산·표시는 영향 없음(회귀 없음) | `pension-simulation.html`, `js/pension/ps-withdrawal.js` | 2026-07-05 |
| PS-PARAMS-PERSIST-001 | 설정 패널 입력값 새로고침 시 소실 수정 — `PensionState.update()`가 메모리만 바꾸고 영속화가 없던 문제. 신규 `ps-params-store.js`(`PensionParamsStore`: loadLocal/loadRemote/record/reset), 기본값과 다른 키만 overrides로 저장(localStorage `pension-simulation-params` + Firebase `asset-data/pensionSimulation/params` PUT, `{v:1,updatedAt,overrides}`), last-write-wins, 로컬이 더 최신이면 원격 재PUT, Firebase 실패 시 "이 기기에만 저장됨" 표시. `ps-state.js`에 `applyOverrides()`(기본값 초기화 후 병합, 계산·알림 없음) 추가, `ps-settings.js`: `render()`가 `PS_DEFAULT_PARAMS` 대신 `PensionState.params`를 읽도록 수정, 바인더 4종이 `_commit()`(update+record) 사용, YYYY-MM 5개 입력 검증(오류 시 직전 유효값 복원), "설정 초기화" 버튼(확인창 후 tombstone), `refreshViews()` 추가, 안내 문구 변경. `ps-init.js`: `_init()`에서 `loadLocal()` 후 `_initSettings()`, `loadRemote()` 적용 시 `update({})`+`refreshViews()`. **알려진 사실**: `ps-init.js`의 `_bindListeners()`는 어디서도 호출되지 않아(기존부터) 설정 변경 시 차트·테이블·`syncFromState`는 자동 갱신되지 않음 — 이번 작업은 동작을 바꾸지 않고 원격 적용·초기화 경로에서만 직접 갱신. **부작용**: 한 번 저장된 키는 이후 `ps-config.js` 기본값을 바꿔도 반영되지 않음 → "설정 초기화"로 해소. 계산 결과 변경 없음(저장값 없으면 기존과 동일, 회귀 일치) | `js/pension/ps-params-store.js`(신규), `js/pension/ps-state.js`, `js/pension/ps-settings.js`, `js/pension/ps-init.js`, `pension-simulation.html`, `PLAN.md` | 2026-11-04 |
| IRP2-STARTAGE-UI | IRP2 실제수령개시 나이(`irp2.withdrawalStartAge`, 기존 §9-4 하드코딩값 70) UI 파라미터 노출 — 2026-07-08 전략 세션에서 IRP1이 국민연금 개시(65세) 직후 연금수령한도에 자주 걸리는 문제를 실측값으로 분석 중, 65세로 낮추면 65~69세 구간 IRP 결합인출이 늘지만 85세 총자산이 감소하는 트레이드오프가 확인되어 하드코딩값을 바꾸지 않고 사용자가 직접 값을 바꿔가며 비교할 수 있도록 "사적연금 인출 설정" 카드에 입력 필드 1개만 추가(`render()`/`bind()`/`syncFromState()` 3곳, 기존 `_numInput`/`_bindNum`/`_setVal` 패턴 재사용). `ps-config.js`/`ps-engine.js` 변경 없음(로직·기본값 불변). 검증: 로드 시 기본값 70 표시 확인, 65로 변경 시 `PensionState.getParams().irp2.withdrawalStartAge`가 즉시 65로 반영되고 재계산 트리거 확인, 70으로 되돌리면 완전히 동일한 상태로 복귀(회귀 없음). Playwright로 실행 확인, 콘솔 에러 없음(엔진이 이미 `ps-engine.js:526`에서 이 파라미터를 사용 중임을 확인) | `js/pension/ps-settings.js` | 2026-07-08 (PR #92 main 병합완료) |
| WD-SETTINGS-LAYOUT | "사적연금 인출 설정" 카드를 인출 시뮬레이터(`#pension-withdrawal`) 왼쪽으로 이동 — 기존 상단 `.ps-layout`/`.ps-sidebar`(카드4)에 있던 카드를 사용자가 인출 결과와 함께 바로 확인할 수 있도록 재배치. `pension-simulation.html`: `#pension-withdrawal` 내부에 `.ps-wd-layout`(그리드, 320px+1fr) → `.ps-wd-sidebar`(빈 `#pension-wd-settings` 컨테이너) + `.ps-wd-main`(기존 나이 슬라이더+`#wd-result`) 구조 추가. `css/pension-sim.css`: `.ps-wd-layout`/`.ps-wd-sidebar` 규칙 추가(`.ps-layout`/`.ps-sidebar`와 동일 패턴, 900px 이하 1열, 480px 이하 sticky 해제). `js/pension/ps-settings.js`: 카드4 블록을 `_renderWithdrawalCard(p)` 함수로 추출, 상단 `ps-settings-wrap`에서 제거하고 `render()` 끝에서 `#pension-wd-settings`에 별도 렌더(`bind()`/`syncFromState()`는 전부 `getElementById` 기반이라 무수정). Playwright로 검증: 상단 사이드바 카드4 중복 없음 확인, 카드가 시뮬레이터 왼쪽에 정상 렌더, 인출 시작 나이 입력값 변경 시 `#wd-result` 즉시 재계산 확인, 900px/480px 반응형(1열 스택/sticky 해제) 스크린샷 확인, 상단 다른 설정 카드(수익률/VOO/ISA/고급설정) 회귀 없음 | `pension-simulation.html`, `css/pension-sim.css`, `js/pension/ps-settings.js` | 2026-07-08 (PR #94 main 병합완료) |
| WD-SHORTFALL-FALSEPOS | "목표 생활비 대비 부족" 경고 오탐(false positive) 수정 — 72세/목표 400만원 시나리오에서 연금저축 잔액 소진(`wd.taxed=0`) 시 `taxedShortfall=400만원`(연금저축 단독 계산, §7-2 IRP 갭필링 반영 안 됨)으로 잘못된 부족 경고가 뜨던 문제. `ps-engine.js` `_stepMonth()`에 §7-4 `withdrawal.overallShortfall`(연금저축+IRP1+IRP2 전체 소득원 기준 실제 부족분) 신규 추가(`taxedShortfall`은 디버깅용으로 유지). `ps-withdrawal.js` `calc()` 경고 조건을 `taxedShortfall`→`overallShortfall`로 교체, 하드코딩 문구 "(과세분 연 1,500만원 한도 초과)" 대신 동적 사유 목록(cap15m 한도/계좌잔액소진/§9-9 한도도달 등) 생성. 검증(Playwright, 실제 페이지 구동): ① 72세·400만원·separate16_5(연금저축0+IRP1150만+IRP2250만=400만 정확히 충족) → 경고 사라짐(오탐 해소) ② 66세·2,000만원·cap15m(연금저축 캡 125만+IRP1150만으로 부족) → "1725만원 부족...(연금저축 과세분 연 1,500만원 한도)" 정상 표시(회귀 없음) ③ 100세·2,000만원·cap15m(IRP1·IRP2 잔액 소진) → 사유에 "IRP1 잔액 소진, IRP2 잔액 소진" 정확히 표시 ④ 68세·300만원·cap15m(125만+150만=275만, 25만원 근소 부족) → 정확히 "25만원 부족" 표시, §13 문턱효과 등 다른 경고 문구·조건 변경 없음(회귀 없음) 확인 | `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js` | 2026-07-08 (PR #96 main 병합완료) |
| CHART-ISA-TRANSFER | "계좌별 누적" 스택 차트에서 ISA 만기(2029-03) 시 연금저축_비과세원금으로 이전된 금액이 표시되지 않던 버그 수정 — `ps-engine.js`의 `_stepMonth()`(§9-3)는 ISA 만기 시 `연금저축_비과세원금 += ISA; ISA = 0`을 정상 처리해 `result.total`(전체 연금자산 선그래프 등)에는 원래부터 정확히 반영되어 있었으나, `ps-chart.js`의 `renderStackedArea()` `acctOrder` 배열과 `ACCT_COLOR`에 `연금저축_비과세원금` 키가 누락되어 해당 시리즈가 스택 차트에서만 그려지지 않아 ISA 잔액이 사라진 것처럼 보이던 표시 전용 버그. `ACCT_COLOR`에 `연금저축_비과세원금: '#5CC9A0'` 추가, 범례/툴팁용 `ACCT_LABEL={연금저축_비과세원금:'연금저축(비과세)'}` 신설, `acctOrder`에 `연금저축` 바로 뒤 삽입, dataset `label`을 `ACCT_LABEL[acct] \|\| acct`로 변경. 계산 로직(`ps-engine.js`/`ps-withdrawal.js`) 및 Firebase 데이터 구조 변경 없음(순수 렌더링 레이어) | `js/pension/ps-chart.js` | 2026-07-08 (PR #98 main 병합완료) |
| PS-INFLATION-INDEXING | 인출/수령 금액 물가연동(실질가치 고정) 적용 — 기존 모든 인출/수령 금액이 명목 고정값이던 것을 물가상승률만큼 매년 복리 증액하도록 변경. 작업지시서가 지목한 `ps-withdrawal.js`의 `WD_TAX_FREE_MONTHLY` 등 상수는 `PS-DECUMULATION-INTEGRATION` Phase3(2026-07-03)에서 이미 제거되어 실존하지 않음을 확인 — `ps-withdrawal.js`는 `ps-engine.js`의 `withdrawalLog`를 그대로 읽는 표시 계층이라 별개 계산 시스템이 아님(작업지시서 3번 질문 해소, 코드 변경 불필요). `ps-config.js`: `PS_DEFAULT_PARAMS.inflation.annualRate`(기본 2.5%/년) 신규 추가. `ps-engine.js` `_stepMonth()`: `inflationMultiplier`(PS_START_YM 2026 기준 경과연수 복리) 계산 후 §7-1 연금저축 인출목표·§7-2 `IRP_MONTHLY_TARGET`/`pensionGap`·§7-3 `nationalPension.monthly`·§7-4 `overallShortfall` 4곳에 적용. `tax.separateTaxThreshold`(연1,500만 cap15m 캡)는 세법 고정값이라 제외. `ps-settings.js`: 카드1(수익률 설정)에 "물가상승률" 입력 필드 추가. 사용자 확인 필요했던 이슈: 국민연금 물가연동 기산점을 작업지시서 정의(PS_START_YM 2026 기준)와 검증예시(국민연금 개시연도 2039 기준, 424만원) 중 어느 쪽으로 할지 모순 발견 → 사용자가 전항목 2026년 기준으로 통일 확정, 검증예시값을 589만원으로 정정. 검증(node vm): ① `inflation.annualRate=0` 시 수정 전 코드(git HEAD) 대비 `plan.byAccount`/`withdrawalLog`/`calc()` 결과 JSON 완전 일치(하위호환 100%) ② 기본값(2.5%) 2074년(100세) 국민연금 월액=180만원×(1.025)^48≈588.9만원(정정된 예상치와 일치) ③ 55~100세 전 구간 NaN·음수 없음 확인 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-settings.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-09 (PR #100 main 병합완료) |
| WD-TRACK-UNIFY | 인출 시뮬레이터 잔액표 ↔ 소득원(wd)의 plan/forecast 트랙 불일치 수정 — `ps-withdrawal.js` `calc()`에서 잔액(`balances`)은 계좌별 개별 fallback(`fcv>0 ? fcv : plv`)으로, wd(`withdrawalLog`)는 통째로(`fcLog || plLog`) 트랙을 골라 서로 다른 트랙이 섞이던 버그. forecast에서 IRP1·IRP2가 소진(0)돼 O DRIP이 현금인출로 전환됐는데 잔액표는 forecast의 0 대신 plan의 양수 IRP1을 표시(73세/2047-02 사례: 소득원 "O 현금인출 전환" ↔ 잔액표 IRP1 1,093만원 양수)하던 모순. **옵션A 채택**: `forecast.withdrawalLog[idx]` 존재 여부로 트랙 하나를 골라 `balances`·`wd`를 통째로 같은 트랙(`src = fcLog ? fc : pl`)에서 가져오도록 통일, 계좌별 개별 fallback 제거. git 이력 확인 결과 계좌별 fallback은 최초 구현(#71, `97a98e2`, wd가 하드코딩 타임라인이던 시절)에서 도입됐고 Phase3(`ba15db5`)에서 wd만 withdrawalLog wholesale로 바뀌며 트랙이 갈라진 것 — 원래 목적(forecast 데이터 없을 때 plan 보완)은 옵션A의 트랙 단위 선택이 그대로 계승하므로 옵션B 불필요. 표시 나이(55~100세)는 전부 2029-02 이후=`lastActualYM`(2026-06) 이후라 `fcLog` 항상 non-null → 초기 구간 회귀 없음. 검증(node vm, `PensionEngine.run()`+`PensionWithdrawal.calc()`): ① 실적 데이터 주입 65/70/73/75/80/90세 전부 잔액(IRP1·IRP2)↔`oDripActive` 정합 ② 실적 없음(순수 plan) 동일 나이 정합·회귀 없음 ③ 버그 케이스 합성 psResult(forecast IRP1=IRP2=0·`oDripActive=false`, plan IRP1=1,093만·IRP2 양수)로 `calc()` 단위 검증 → 잔액표 IRP1=IRP2=0 + "O 현금인출" 소득원 표시로 모순 해소 확인(OLD 로직이면 plan 양수 표시) | `js/pension/ps-withdrawal.js` | 2026-07-09 |
| WD-COMPREHENSIVE-TAX-FIX | 인출설정 카드 CSS 오버플로우 수정 + IRP2 기본 수령개시 나이 70→65세 + O배당 2,000만원 초과 시 금융소득종합과세(비교과세) 자동 정산 신설(§13-B, §13 excessMode와 완전 독립). ① `css/pension-sim.css`: `.ps-select` `min-width:220px` 제거(140px 고정+`max-width:100%`), `.ps-setting-row`를 grid(1fr auto, 요소가 카드 폭보다 넓으면 강제 오버플로우)→`flex; flex-wrap:wrap`으로 전환(내용이 넘칠 때만 자동 줄바꿈, 기존 한 줄 레이아웃은 유지), `.ps-card`에 `overflow:hidden` 백스톱 추가, `.ps-input`에 `max-width:100%` 추가. ② `ps-config.js`: `irp2.withdrawalStartAge` 70→65(전략 세션 반영 필요 섹션에 기록). ③ `_pensionIncomeDeduction`/`_comprehensiveIncomeTax`(기존 `ps-withdrawal.js` 전용 함수)를 `ps-config.js`의 `psPensionIncomeDeduction`/`psComprehensiveIncomeTax` 전역 헬퍼로 이동(로직 변경 없음, `ps-withdrawal.js` 기존 함수는 위임 wrapper로 유지해 호출부 무수정)해 `ps-engine.js`(별도 IIFE라 기존 함수 직접 호출 불가)에서도 재사용 가능하게 함. `ps-engine.js`에 `_markRealtyComprehensiveSettlement()` 신규(`_markRealtyAnnual` 뒤, `run()` 후처리 단계 호출 추가) — 연도별 O배당 2,000만원 초과 시 다른종합소득(국민연금 항상 포함 + 사적연금은 그 해 `excessTriggeredYear && excessMode==='comprehensive'`인 경우만 포함) 기준 비교과세(방식1: 2천만원×14%+초과분 종합과세 vs 방식2: 전액 15% 분리과세, 큰 쪽 채택) 계산 후 기납부세액(원천징수분) 차감한 추가납부액을 Y+1년 5월 log에 소급 기록(범위 밖이면 스킵+콘솔경고, 환급 케이스는 0 처리). `ps-withdrawal.js` `calc()`에 마이너스 소득원 항목("전년도 금융소득종합과세(비교과세) 정산") 표시 추가(`totalNet` 반영), 기존 "신고의무가 발생할 수 있습니다" 경고문구를 "excessMode 선택과 무관하게 자동 적용됩니다"로 정정. `.claude/PENSION_WITHDRAWAL.md`에 §13-B 신설(§13과 표로 비교, 계산 로직 상세 문서화). 검증(node vm, `PensionEngine.run()` 기본 파라미터 전체 시뮬레이션): 2056년부터 설정 발생(그 이전 연도는 O배당이 2,000만원 미만 — 회귀 없음 확인), `cap15m`/`separate16_5` 결과 완전 동일(사적연금 미포함 확인) vs `comprehensive`는 사적연금 합산으로 정산액이 유의미하게 커짐(예: 2056-05 296.4만원→2,147.5만원) 확인 — excessMode 3종 전환 시 §13-B가 사적연금 포함 여부만 정확히 달라지고 §13 자체 세액·excessMode 값은 변경 없음(독립성 확인). 시뮬레이션 종료 경계(2074/2075) 범위밖 스킵 경고 정상 동작 확인 | `css/pension-sim.css`, `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-09 (PR #105 main 병합완료) |
| O-DRIP-CONDITIONAL | O(리얼티인컴) DRIP 조건부 전환 — 기존 `ps-withdrawal.js` `_calcODrip()`이 기준월→목표월 전체를 항상 DRIP 재투자로 가정하던 순수 표시용 오버레이(엔진 잔액과 완전 분리)였던 것을, O를 연금저축/IRP처럼 매달 상태를 추적하는 정식 항목으로 승격. `ps-engine.js`: `bal.realty={shares,monthlyDivPerShare,price}` 신규(VOO와 동일하게 `bal.해외주식`의 서브셋으로 취급 — §1에서 `priorRealtyKRW`를 nonVoo 계산에서 제외했다가 §7-5에서 이번 달 변동분만 반영), `_stepMonth()` §7-5에 매달 배당 계산→세후 재투자(Phase1, `wd.oDripActive=true` 기본값) 또는 현금인출(Phase2, `withdrawal.realty`) 조건부 분기 추가, `_wdInitial()`에 `oDripActive`/`oDripYear`/`oDripYearlyGross` 추가, 연간 배당 총액 소급집계용 `_markRealtyAnnual()` 신규(§13 `_markExcessYears`와 동일 패턴). **전환 판정 버그 발견·수정**: 최초 구현한 `overallShortfall>0` 단독 조건은 61세(인출 시작)~64세 구간에서 연금저축 §9-6 연1,500만원 캡(IRP는 아직 손도 안 댄 상태)만으로도 상시 양수가 되어 2035-10(만 61세)에 즉시 오발동함을 검증 중 발견 — `bal.IRP1<=0 && bal.IRP2<=0`(IRP 실제 소진) 조건을 추가해 수정. `ps-withdrawal.js`: `_calcODrip`/`O_DRIP_BASE_YM`/`_monthsBetween` 제거, 엔진의 `wd.realty*` 필드를 그대로 읽어 Phase1엔 O 소득원 미표시, Phase2엔 사적연금·국민연금과 합산해 `PS_COMPREHENSIVE_TAX_BRACKETS` 누진세율 근사 적용(⚠️ 근사 구현, 세무사 확인 문구 경고에 추가). `ps-withdrawal-ui.js`: 잔액 카드에 "O 재투자 중"/"O 현금인출 전환" 배지 추가. 검증(node vm): ① 회귀 테스트 — 연금저축/IRP1/IRP2/국민연금/모든 계좌 잔액이 수정 전 코드(origin/main) 대비 0건 불일치(해외주식만 O 서브셋 분리로 의도된 차이) ② 강제소진 스트레스 시나리오(IRP 수익률 0%, 목표생활비 상향)로 전환 시점에 IRP1=IRP2=0 정확히 일치, shares 전환 후 고정, 세후 배당 KRW 계산 검증(1425주×$0.5819×1,380원≈114.4만원=엔진 산출값과 일치) 확인 ③ **기본 파라미터 검증 결과**: IRP1은 2051년경 소진되나 IRP2는 퇴직금(1.4억)+연9% 성장이 인출목표보다 훨씬 빨라 시뮬레이션 종료(2074-12, 만100세)까지 소진 안 됨 → 기본값으로는 Phase2가 시뮬레이션 기간 내 발생하지 않음(코드 경로는 스트레스 시나리오로 별도 검증 완료, 위 "전략 세션 반영 필요" 참조) | `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `js/pension/ps-withdrawal-ui.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-09 (PR #102 main 병합완료) |
| WD-CAP15M-THEN-EXPAND | `excessMode` 4번째 옵션 `cap15m_thenExpand` 신규 — IRP1·IRP2 둘 다 소진 + 목표 생활비 부족일 때만 연금저축 과세분을 §9-6 하드캡(연 1,500만) 너머로 자동 확장 인출(종합과세 적용), 그 전까지는 `cap15m`과 완전 동일 동작하는 opt-in 모드. `ps-engine.js` `_stepMonth()` §7-4b 신규(§7-4 부족분 계산 이후, §7-5 O DRIP 전환 이전 — 연금저축이 O DRIP 현금전환보다 먼저 부족분을 메움): `bal.IRP1<=0 && bal.IRP2<=0 && overallShortfall>0 && 연금저축_비과세원금<=0` 조건에서 `Math.min(부족분, 연금저축 잔액, §9-9 한도잔여)`만큼 추가 인출, `withdrawal.taxedExpansion` 필드 신규. `ps-withdrawal.js`: taxed 소스를 기본분(기존 4.4%/3.3% 세율)·확장분(신규 `_expansionComprehensiveTax()`, 종합소득세 한계세율 근사)으로 분리 표시, `isExcessYear` 판정을 `excessMode!=='cap15m'`(4번째 옵션 추가로 오발동 위험) → `separate16_5`\|`comprehensive` 명시조건으로 정정, 확장 인출 경고문 추가. `ps-settings.js` 드롭다운에 옵션 추가+§13 안내문구 조건부 갱신. **구현 중 발견·수정한 버그**: §7-1 하드캡 적용조건이 원래 `excessMode==='cap15m'`만 검사해 신규 모드가 기존 `separate16_5`/`comprehensive`용 무제한 분기를 잘못 타 IRP 소진 여부와 무관하게 처음부터 무제한 인출되던 문제 — `excessMode==='cap15m'\|\|'cap15m_thenExpand'` 양쪽 다 캡 적용하도록 수정. §13-B(O배당 비교과세)·건보료 피부양자 소득산정은 확장분 미포함(1차 구현 단순화, 기존 로직 무변경) 정책 확정. 검증(node vm, `PensionEngine.run()` 기본파라미터 전체 시뮬레이션): ① IRP 소진 전(2026~2067-06, 497개월) `cap15m` 대비 월별 인출·잔액 완전 동일(회귀 없음) ② 첫 발동(2067-06) 시 기본분 125만원 유지+확장분만 분리과세 확인, 세금 계산 예시(연1,500만 기본+연300만 확장→확장분 세금≈178,200원/년, 실효세율5.94%, 6.6%~구간과 정합) ③ 발동 이후 90개월 전부 `cap15m` 대비 부족분 "악화" 0건("개선" 90건) ④ 연금저축 잔액 음수 0건(최소 0원, 하한 정상) ⑤ 연금저축도 소진되면 기존 O DRIP 현금전환(2073-08)으로 자연스럽게 이관 확인 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `js/pension/ps-settings.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-10 (PR #106 main 병합완료) |
| WD-CAP15M-DEFAULT-EXPAND | `withdrawal.excessMode` 기본값 `cap15m`→`cap15m_thenExpand` 변경 — IRP1·IRP2 소진 후에도 매번 드롭다운을 수동 전환해야 하던 번거로움 해소. `ps-config.js` 기본값 필드만 변경(옵션 주석 4-way로 정리), `ps-settings.js` 드롭다운은 이미 `p.withdrawal.excessMode` 값을 그대로 읽어 selected를 결정하는 구조라 하드코딩 수정 불필요 — "기본" 라벨 태그만 `cap15m_thenExpand` 옵션으로 이동. `ps-state.js`가 세션마다 `PS_DEFAULT_PARAMS`를 딥카피만 하고 localStorage/Firebase에 `excessMode`를 영속 저장하지 않아 기존 저장값과의 충돌 없음 확인. 회귀 근거: `ps-engine.js` §7-4b 트리거가 `bal.IRP1<=0 && bal.IRP2<=0`을 요구해 IRP1·IRP2 중 하나라도 잔액이 남은 구간(61~90세 등 일반 시나리오)에서는 `cap15m`과 코드 경로가 완전히 동일(§7-1 하드캡도 두 모드 모두 적용). `.claude/PENSION_WITHDRAWAL.md` §3-2-1 설명 문구도 새 기본값 기준으로 갱신 | `js/pension/ps-config.js`, `js/pension/ps-settings.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-10 |
| RIA-ISA-TRANSFER-REPEAT | 인출 시뮬레이션 미래 시점(97세)에 RIA·ISA 잔액이 영구 잔존하던 버그 수정 — 원인은 2026-07-10 전략 세션에서 규명(RIA 연10% 복리성장 vs `isa.transfers` 고정 3회 이벤트만 이체, 3차 이후 남은 잔액을 옮길 이벤트가 없어 영구 잔존). `ps-config.js`: `isa.transfers`(고정 3회 배열) 제거 → `transferStartYM`('2027-05')+`transferRepeatMonth`(1) 반복 스케줄로 전환. `ps-engine.js`: `_isIsaTransferMonth()` 헬퍼 신규, `_stepMonth()` §3을 `!wd.isaConverted && bal.RIA>0 && 반복월조건`일 때 매년 계속 시도하도록 변경(이체액 계산 `calcISATransfer()`는 무변경, ISA 만기 전환 후에는 자동 중단). 실제 이체 발생 이력을 `isaLimitLog`(기존 선언만 되고 미사용이던 로그)에 기록하고, 이벤트 마커(`events`)도 고정 배열 대신 이 로그에서 파생하도록 정리. ISA 만기(2029-03) 시점에도 RIA 잔액이 남아있으면 `wd.isaMaturityRiaRemaining`에 기록(자동 재가입/가속 이체 없음, 재가입 여부는 별도 정책 결정 사항). `ps-withdrawal.js`: `isaMaturityRiaRemaining>0`이면 "ISA 재가입 여부를 검토하세요" 경고 신규. `ps-settings.js`: 작업지시서 대상 파일엔 없었으나 `isa.transfers` 배열을 직접 참조하던 설정 패널 "ISA 이체 스케줄" 카드(1~3차 이체 입력 UI)가 그대로 두면 깨지므로 `transferStartYM`/`transferRepeatMonth` 입력으로 함께 교체. 검증(node vm, `PensionEngine.run()`+`PensionWithdrawal.calc()`): ① 기본 파라미터(RIA 4,951만원)에서 기존과 동일하게 3회(2027-05/2028-01/2029-01) 이체로 RIA가 정확히 0에 수렴, 55~97세 전 구간 ISA 만기 경고 없음(회귀 없음) ② RIA를 5억원으로 인위 확대한 극단 시나리오에서 반복 이체가 계속되다 ISA 만기(2029-03) 시점 RIA 잔액 58,389만원이 남아 경고가 정확히 표시되고, 만기 이후에는 이체가 자동 중단되어 RIA가 계속 성장하는 것을 확인 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `js/pension/ps-settings.js`, `.claude/PENSION_SIM_CLAUDE.md` | 2026-07-10 (PR #109 main 병합완료) |
| ISA-MATURITY-VOO-REDIRECT | 인출 시뮬레이션 97세 시점 ISA 잔액 2.4억원 잔존 버그 수정 — 원인은 `_stepMonth()` §7-4(VOO 매도 3순위 "나머지 ISA" 분배, 정상/급락 분배 각 1곳)가 `wd.isaConverted` 가드 없이 실행되어, §7-6(ISA 만기 1회성 전환) 이후에도 VOO 매도금이 계속 ISA로 유입·영구 복리성장하던 것(RIA-ISA-TRANSFER-REPEAT과 같은 부류지만 별개 코드 경로). `ps-engine.js`: 두 분배 분기 모두 `wd.isaConverted===true`면 `bal.ISA += remaining` 대신 `bal.해외주식 += remaining`(VOO도 해외주식 계좌 서브셋이므로 자연스러운 귀속처)으로 대체, 누계를 `wd.isaPostMaturityVooRedirect`(`_wdInitial()` 신규 필드)에 기록해 `withdrawal` 결과 객체로 노출. `ps-withdrawal.js`: 초기 wd 객체에 동일 필드 추가, `isaPostMaturityVooRedirect>0`이면 "ISA 만기 이후 VOO 배분 XXX만원이 해외주식 계좌로 대체 귀속되었습니다. ISA 재가입 검토 필요" 경고 신규(기존 `isaMaturityRiaRemaining` 경고와 동일 패턴). ISA 만기 이전 구간 및 §13-B/§9-9/§9-10/§9-11 등 다른 로직과는 코드 경로가 겹치지 않아 무관, 계좌 간 재배치일 뿐 총자산 총합은 불변 | `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-10 (PR #111 main 병합완료) |
| TAX-SETTINGS-KEY-FIX | "세율 & 건강보험료" 카드가 항상 0.0%로 표시되던 버그 수정 — `ps-settings.js`의 `render()`/`bind()`/`syncFromState()` 3곳이 2026-07-03 PS-WITHDRAWAL-BUGFIX 때 개명된 뒤 존재하지 않는 구버전 키(`tax.rate6069`/`tax.rate70`)를 여전히 참조 중이던 것(2026-07-05 PS-EXCESS-15M-UI에서 "별개 발견(미수정)"으로 기록된 항목 처리). 3개 함수의 필드를 2행(60~69세/70세~)→3행(`ps-tax-rate5569`/`ps-tax-rate7079`/`ps-tax-rate80`, 55~69세/70~79세/80세~)으로 교체해 실제 계산 키(`ps-withdrawal.js`가 참조하는 `rate5569/rate7079/rate80`)와 일치시킴. `ps-config.js` 기본값(0.055/0.044/0.033)·세금 계산 로직(`ps-withdrawal.js`)은 원래부터 정상이라 무변경 — 이번 수정은 UI 표시·입력 전용, 계산 결과값 변화 없음(원래도 3단계 세율로 정상 계산 중이었음) | `js/pension/ps-settings.js` | 2026-07-17 |
| WD-OVERSEAS-SALE | Phase2(IRP1·IRP2 소진, `wd.oDripActive===false`) 진입 이후 O(리얼티인컴) 배당만으로 목표 생활비 부족분(`overallShortfall`)을 못 메우던 문제 수정 — 해외주식 계좌(O 포함, VOO는 §4에서 별도 관리하므로 제외)에서 부족분만큼 추가 매도해 인출액에 포함하도록 `ps-engine.js` `_stepMonth()`에 §7-6 신설. 신규 파라미터 `overseasSale{costBasisRatio(취득원가율, 기본 50%), capitalGainsTaxRate(22%), annualExemption(연 250만원)}`(`ps-config.js`)로 해외주식 양도소득세(소득세법 제118조의5·제118조의7) 근사 계산·표시(`ps-withdrawal.js`, 세금은 표시 전용이라 인출액 자체는 미차감 — 기존 다른 소득원과 동일 패턴), 설정 패널 "해외주식 매도(부족분 충당)" 고급설정 카드 추가(`ps-settings.js`). **구현 중 동적 시뮬레이션(node vm, 여러 달치 상태 전이 실제 재현)으로 발견한 결함**: `bal.해외주식`은 VOO·O를 뺀 나머지가 매달 파생 재계산되는 구조(§1 `nonVoo`)라 O를 안 건드리고 총액만 직접 차감하면 다음 달 파생 계산에서 `nonVoo`가 0으로 클램프되며 차감분이 "부활"하는 결함이 있었음(1차 지시서의 "별도 보정 불필요" 가정이 틀렸음을 확인 — 정적 코드 리뷰로는 발견 안 되고 동적 시뮬레이션에서만 드러남). "기타(non-VOO/non-O) 잔액 우선 소진 → O(`bal.realty.shares`) 비례 차감" 방식으로 재설계해 우회. 검증(node vm, 실제 구현 파일 로드): 기본 파라미터 회귀 없음(NaN·음수 잔액 없음), 강제소진 스트레스 시나리오에서 매도 구간 전체 "1,000원 초과 반등 0건" 확인(수정 전 버전은 3개월째부터 반등하던 결함 재현 후 비교 완료), 잔액이 단조 감소하다 정확히 0에서 소진되고 이후 `overallShortfall` 재차 양수 유지, 취득원가율 0%/100% 경계값에서 세금 최대/0 정확히 계산, IRP1·IRP2 잔액이 남아있는 구간(65/70세)에서는 미노출(오발동 없음) 확인 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `js/pension/ps-settings.js`, `.claude/PENSION_WITHDRAWAL.md` | 2026-07-17 (PR #114 main 병합완료) |
| PS-YEARSUMMARY-SAVE-SYNC | "월별 계획 vs 실적" 화면에서 납입 실적 저장 시 "저장 완료" 상태 메시지의 연간 누적액과 옆 "연간 한도 점검" 카드의 연간 누적액이 서로 다르게 표시되던 버그 수정 — 사용자가 스크린샷으로 제보(438만원 vs 393만). 원인: `ps-table.js` 저장 버튼 핸들러가 `PensionFirebase.saveContribution()` 호출 *이전*(await 이전)에 미리 계산해둔 `validation.message` 문자열을 저장 완료 후 재검증 없이 그대로 재사용(`· 저장 완료`만 append)하던 구조 — 실제 저장된 값과 상태 메시지에 표시되는 값이 어긋날 수 있었음(저장 직전 폼 입력값과 실제 저장 후 확정된 데이터가 다를 경우). `PensionFirebase.saveContribution()`이 반환하는 실제 저장 데이터(`updated`)를 기준으로 `validateContribution()`을 다시 호출해 상태 메시지를 재계산하도록 수정 — "연간 한도 점검" 카드(`_renderYearSummary()`)와 항상 동일한 소스(`updated`)를 참조하게 되어 두 수치가 항상 일치함. 한도 검증 로직(1,800만원 상한/1,500만원 경고) 자체는 무변경 | `js/pension/ps-table.js` | 2026-08-21 |
| PS-WON-INPUT-COMMA | 원 단위 금액 입력/표시에 천단위 콤마 적용 — 사용자가 "숫자를 보기 어렵다"고 요청. HTML `type="number"`는 콤마 입력을 거부해 큰 금액(퇴직금 1.4억 등) 표시가 안 되던 근본 원인. `ps-config.js`에 공용 헬퍼 `psFormatWonInput(n)`(콤마 포함 문자열 반환)·`psAttachWonInputFormatter(el)`(타이핑 중 실시간 콤마 재포맷, 커서 위치 보정 포함) 신규 추가. `ps-settings.js`: 원 단위 금액 필드 11개(목표 월 인출액·IRP 목표 월 인출액·1주당 가격·연금저축 기본납입·분리과세 기준선·피부양자 소득기준·사적연금 면제 하한·아파트 공시가격·연간 기본공제·퇴직금·국민연금 월액)를 `_numInput`→신규 `_wonInput`(type=text+inputmode=numeric)으로 전환, `bind()`에 신규 `_bindWon()`(콤마 제거 후 parseFloat 파싱) 적용, `syncFromState()`도 `psFormatWonInput()`으로 콤마 반영. 퍼센트/나이/수량/주기 등 금액이 아닌 필드는 `_numInput`(`type="number"`) 그대로 유지해 범위 밖 대상 없음. `ps-table.js`: 납입 실적 입력 4개(연금저축·IRP1·IRP2·해외지수ETF 순매수액)도 동일하게 `type="number"`→`type="text" inputmode="numeric"` 전환, `_fmtInput`/`_fmtRiaInput`에 `toLocaleString('ko-KR')` 추가, `_bind()`에서 `psAttachWonInputFormatter` 부착. 기존 저장/검증 로직(`_parseWon`, `_readFormPatch`, `validateContribution`)은 이미 콤마 제거 파싱 구조였어서 무수정. `js/*.js`·`index.html`은 CLAUDE.md 규칙상 미수정(범위 `js/pension/`으로 한정). 검증(Playwright 헤드리스, 실제 페이지 로드): 설정 패널 원 단위 필드 초기값 콤마 표시 확인(퇴직금 `140,000,000`, 목표 월 인출액 `3,050,000`), 퇴직금 필드에 `140000000` 타이핑 중 실시간 `140,000,000` 표시 확인, `change` 이벤트 후 `PensionState.params.retire.severancePay`가 콤마 없는 순수 숫자(`140000000`, number)로 정상 저장 확인, 퍼센트 필드(`ps-rate-pension`)는 `type="number"` 그대로 유지·콤마 미적용 확인, 납입 실적 입력(`pension-contrib-연금저축`)도 타이핑 중 실시간 콤마(`1,000,000`) 확인 — JS 런타임 에러(pageerror) 0건 | `js/pension/ps-config.js`, `js/pension/ps-settings.js`, `js/pension/ps-table.js` | 2026-09-18 |
| BUG-TRANSFER-TYPE-FALLBACK | "연금 이체내역 JSON 붙여넣기" 모달(`parseTransferData()`)이 삼성증권·Gemini 추출 신규 포맷(`counterpart`가 항상 빈 문자열, 구분값이 `type` 필드에만 존재)에서 연금저축(CMA) 이체내역을 인식 못 하고 "납입 내역이 없습니다"로 실패하던 버그 수정. `git log -p`로 BUG-1(2026-03-20, `3d3bf23`)이 `IRP_DEPOSIT_KEYS` 매칭을 `counterpart` 단독 전제로 도입했고, 이후 `903dfd2`(2026-03-31, 사용자 직접 수정)는 `KNOWN_FILTERED` ETF 티커만 추가했을 뿐 분류 로직은 그대로였음을 확인 — IRP1/IRP2도 별도 추출 경로 근거 없이 동일 함수·동일 `account_name` 판정을 공유해 세 계좌(연금저축/IRP1/IRP2) 모두 같은 이슈로 판정. 4개 분류 분기(IRP2/IRP1/연금저축/미인식 필터) 전부 `cp.includes(k)` 단독 검사를 `cp.includes(k) || typeStr.includes(k)`로 확장해 과거 형식(counterpart에 값)과 신규 형식(type에만 값) 양쪽 다 하나의 함수로 처리, 회귀 없음. `index.html`의 `js/modal.js` 캐시버스터를 `20260329`→`20260927`로 갱신. 검증(node vm, 실제 함수 로드): ① 과거 IRP1 형식(counterpart="mPop입금 현금성자산(삼성증권)") 2개월 인식 회귀 없음 ② 신규 연금저축 CMA(counterpart="", type="이체입금") 3개월 인식 성공 ③ `account_name`="개인연금저축" 동일 형식도 정상 처리 ④ 신규 IRP1 형식(counterpart="")도 1개월 인식 성공 ⑤ 현금배당/KODEX 분배금(신규 형식) 필터링 정상 유지 | `js/modal.js`, `index.html` | 2026-09-27 |
| OPS-MAINONLY-001 | 브랜치·머지 전 안전장치 규칙 정비 — 세션 브랜치 push → 사용자 PR 머지 방식 유지 확인, CLAUDE.md §5 교체 및 §9 "머지 전 안전장치" 신설(고위험 변경 정의·머지 전 보고 항목·커밋 형식 `{작업ID}: {요약}`), AGENTS.md 동기화, PLAN.md §6 정리. 동작 코드·Firebase 변경 없음. 회귀 검증(`tools/regression/`)은 Phase 3 별도 지시서 | `CLAUDE.md`, `AGENTS.md`, `PLAN.md` | 2026-10-14 |
| OPS-HOOK-001 | PLAN.md Stop 훅(`sync-plan.sh`)의 main 직접 push 제거 — 훅은 PLAN.md 미커밋 변경을 현재 세션 브랜치에만 커밋·push(main이면 경고만 출력, main으로의 checkout/merge/push/stash 전부 삭제). `settings.json` command의 `2>/dev/null` 제거·statusMessage 정정, CLAUDE.md §4·§8 / AGENTS.md §4·§6 문구 정정. 지시서 외 추가: 훅 커밋에 `-- PLAN.md` pathspec 보강(다른 staged 파일 혼입 방지). 로컬 bare 저장소로 (a)세션 브랜치 (b)main (c)변경 없음 검증. 고위험(push 동작 변경) → 머지 전 보고 | `.claude/sync-plan.sh`, `.claude/settings.json`, `CLAUDE.md`, `AGENTS.md`, `PLAN.md` | 2026-10-14 |
| OPS-REGRESSION-001 | 기준값 회귀 검증 도입(Phase 3) — `tools/regression/run.js`(node vm으로 ps-config→ps-engine→ps-withdrawal 로드, actualData=null)가 3개 시나리오(default / excessmode-comprehensive / excessmode-separate16_5)를 2회 실행해 결정성 확인 후 `baseline.json`과 원 단위 정확 비교. 기록 항목: 퇴직 시점 계좌별 잔액, 100세 총자산, 55~100세 연령별(생일월 스냅샷 월값×12) 연금소득세·건보료·소득원별 세액·`excessTriggeredYear`/초과액, 피부양자 탈락 나이. 불일치 exit 1·예외 exit 2, `--record`는 `--reason` 필수. `package.json`에 `test:regression` 스크립트 추가, CLAUDE.md/AGENTS.md §9 갱신. 앱 코드·Firebase 변경 없음 | `tools/regression/run.js`, `tools/regression/baseline.json`, `package.json`, `CLAUDE.md`, `AGENTS.md`, `PLAN.md` | 2026-10-15 |
| PS-WD-STARTAGE-UI-001 | 인출 시뮬레이터에서 '인출 시작 나이' 변경이 결과 카드에 반영 안 되던 표시 버그 수정 — `_buildIncomeCard`가 `targetAge < 61`로 하드코딩돼 있던 분기를 `targetYM < max(시작나이 YM, ISA만기)`로 교체하고 안내 문구의 '61세'를 실제 시작 나이·YM으로 표기. 엔진·계산 변경 없음(회귀 일치). 검증(Playwright): 시작55/56세→337만원, 시작61/58세→적립기간 안내·62세→390만원, 시작70/65세→적립기간 안내 | `js/pension/ps-withdrawal-ui.js`, `PLAN.md` | 2026-11-24 |
| PS-TWOSTAGE-001 | 인출 목표 2단계 — 신규 파라미터 `withdrawal.phase1Target`(원/월, 기본 null=비활성)·`phase2StartAge`(기본 61). `ps-engine.js`에 `_monthlyTargetAt(ym, params, inflationMultiplier)` 헬퍼 추가, §7-1·§7-2(`pensionGap`)·§7-4(`overallShortfall`) 3곳의 `monthlyTarget` 직접 참조 교체(null이면 기존 식과 동일). 부족분 표시(`ps-withdrawal.js`)는 `overallShortfall`을 그대로 쓰므로 수정 없이 해당 월 목표 기준. `ps-settings.js` 사적연금 인출 설정 카드에 입력 2개(빈 입력=null). `ps-params-store.js`는 수정 없음(null=기본값 → overrides 제외 확인). 검증: 회귀 3개 시나리오 기준값 갱신 없이 통과, 손계산(rates 0·물가 0) 2031-02/2035-01=1,200,000원, 물가 2.5% 시 2031-02=1,357,689.86원(=1.2M×1.025^5). Firebase: `pensionSimulation/params` overrides에 선택 키 2개 추가만(구조 변경 없음, Pension-tracer 영향 없음). |
| OPS-HANDOFF-001 | 주 작업 환경을 Claude Code로 전환(claude.ai는 부 환경) — `CLAUDE.md`에 §10 "협업 운영" 절 추가(세션 시작: Notion '공통 규칙 버전' 페이지의 해시로 claude-ops-rules 규칙 읽기·PLAN.md 신선도 비교·HISTORY 🔔 브리핑 / PR 병합·결정 HISTORY 기록 / 정책 변경 시 문서 선행 갱신 / Notion 쓰기 불가 시 PLAN.md 🔔). 기존 §1~§9와 코드작성 승인 절차 유지, 해시 값은 파일에 미기재. 문서만 변경, 코드 동작 변화 없음. 검증: raw.githubusercontent.com 접근 200, Notion HISTORY 쓰기 성공(첫 기록). |
| OPS-HANDOFF-002 | `CLAUDE.md` §10-3 미결 해소 기록 문구 정정 — 기존 "새 항목이 아니라 기존 🔔 항목 상태를 ✅로"를 HISTORY 확정 방식(유형 "미결 해소" 새 항목 + 원 🔔 항목 ✅ + 상호 링크)으로 교체. 문서만 변경, 코드 동작 변화 없음. 공통 규칙 레포(claude-ops-rules) §3 표의 옛 문구는 별도 레포라 미수정 — 별도 작업 필요. |
| OPS-NOTION-PERM-001 | Notion 편집 MCP 도구 10개(`notion-update-page`, `notion-create-pages`, `notion-update-data-source`, `notion-create-database`, `notion-create-comment`, `notion-update-comment`, `notion-move-pages`, `notion-duplicate-page`, `notion-create-view`, `notion-update-view`)를 프로젝트 설정 `permissions.allow`에 추가해 권한 확인 창 없이 실행되게 함. 삭제 도구(`notion-delete-*`)는 복구가 어려워 제외(확인 유지). 기존 hooks 블록은 그대로 병합. 설정만 변경, 앱 코드·Firebase 변경 없음 | `.claude/settings.json`, `PLAN.md` | 2026-11-27 |
| SELFREL-000 | O(리얼티인컴) 배당 설정 입력란 추가 — 설정 패널 고급 카드 "O(리얼티인컴) 배당"에 월 배당/주($)·연 환산(읽기전용, 월×12)·배당 성장률(%/년)·환율(원/$) 입력란 3+1개 신설, 기존 overrides 저장(PS-PARAMS-PERSIST-001)으로 `realty.monthlyDivPerShare/divGrowthRate/fxRate`가 `pensionSimulation/params`에 저장·복원·초기화됨(키 추가뿐, 스키마 변경 없음, 기본값 불변). 월 배당은 월 단위로 저장하고 연 환산만 표시(12배 오입력 방지), 음수·0 이하 환율은 0/1로 보정. 검증: `npm run test:regression` 기준값 일치(3개 시나리오), 브라우저에서 입력→반영→새로고침 복원→초기화 확인. 공유 DB 영향: Pension-tracer는 해당 노드를 해석하지 않아 영향 없음 | `js/pension/ps-settings.js`, `PLAN.md` | 2026-11-27 |
| SELFREL-001 | 자립률 카드(신호등) 1차 구현 — `pension-simulation.html` 최상단 `#pension-selfreliance`에 카드 신설. 자립률 = 세후 금융소득(월, 명목) ÷ (생활비 현재가 × 엔진과 동일한 물가배수 `(1+물가)^(연도−2026)`), 바닥선 200만·목표선 350만, 신호등(바닥선 기준) 🟢≥85% / 🟡≥75% / 🔴<75%(`PS_SELF_RELIANCE`). 대표값 = 인출 시작월(생일월) 스냅샷, 공백기 연령별(시작 나이~`phase2StartAge−1`) 병기(`PensionWithdrawal.calc`가 나이 기준 생일월 스냅샷만 계산하므로 12개월 평균 아님). 분자 = `calc().sources[].net` 합(국민연금 포함, 전년도 정산 제외) + 공백기 O 배당 현금 추정(엔진이 재투자 중일 때만, 보유 주수 고정 × 해당월 배당 × 환율 × (1−원천징수)). O 보유 주수는 `params.selfReliance.oSharesAtGap`(설정 패널 "공백기 시작 보유 주수", 빈 값=엔진 값) 보정 가능. 보수 시나리오(A안) = 수익률 −3%p·물가 3.0%로 `PensionEngine.run` 재실행(엔진 수정 없음)해 자립률과 연금계좌(연금저축 합계·IRP1·IRP2) 소진 시점을 기본과 병기. 별도 줄: 세금·건보료·대출 상환(미반영). 신규 `ps-selfreliance.js`(순수)·`ps-selfreliance-ui.js`(렌더, 지시서 범위에 없던 파일 분리), `ps-config.js`는 상수 `PS_SELF_RELIANCE`와 `PS_DEFAULT_PARAMS.selfReliance.oSharesAtGap:null` 추가만(기존 값 불변). 검증: `npm run test:regression` 기준값 일치(3개 시나리오), 퇴직 2031-01·인출 시작 57세·공백기 목표 120만 설정 시 2031-02 자립률 71.1%(분모 226.3만, 엔진 순소득 135.8만, O 추정 25.1만) / O 1,000주 보정 시 76.2%, 보수 70.8%, 연금저축 소진 기본 2063-08 대 보수 2046-09. 공유 DB 영향: overrides에 `selfReliance.oSharesAtGap` 키만 추가, Pension-tracer 영향 없음 | `js/pension/ps-selfreliance.js`, `js/pension/ps-selfreliance-ui.js`, `js/pension/ps-config.js`, `js/pension/ps-settings.js`, `js/pension/ps-init.js`, `pension-simulation.html`, `css/pension-sim.css`, `PLAN.md` | 2026-11-27 |
| SELFREL-007 | 인출 시뮬레이터 O 배당 참고 줄 — 엔진이 O를 재투자(DRIP)하는 동안 소득원 표에서 제외돼 금액이 보이지 않던 문제 보완. `result.odrip`/`withdrawal.realtyGrossKRW`를 그대로 사용해 "O 재투자 중 · 보유 주수 × 월 배당 · 월 세전·연 환산 — 소득 합계 미포함" 줄을 소득 카드에 표시(계산·합계 불변, 인출 시작 전 나이는 미표시). 검증: 55세 미표시, 61세 817주·월 약 40만원(연 488만원), 65세 971주·53만원, 80세 1,862주·158만원, 회귀 기준값 일치 | `js/pension/ps-withdrawal-ui.js`, `css/pension-sim.css`, `PLAN.md` | 2026-11-27 |
| SELFREL-008 | 엔진 O 배당 현금 사용(고위험) — `realty.cashUseStartAge`(만 나이, 기본 null=현행) 신설. 설정 시 max(그 나이 생일월, 인출 시작월)부터 O 배당을 현금으로 사용(재투자 중단·주수 고정)하며 새 상태 `wd.oCashUse`를 `oDripActive`와 분리해 §7-6 해외주식 매도(IRP1·IRP2 소진 후에만)와 묶이지 않게 함(묶으면 부족분 때문에 O가 청산되는 문제를 프로토타입으로 확인: 65세 971주→209주, 70세 0주). `calc`는 `!oReinvest`일 때 O 소득원 표시, O 세금에 원천징수율 15% 하한 적용(`effRate=max(종합과세 근사, 15%)` — 기존 근사가 공백기 규모에서 6.6%로 과소 과세), 경고·배지 3상태(재투자 중/현금 사용/현금인출 전환), `odrip.oCashUse`·반환값 `oCashUse` 추가. 설정 패널 O 배당 카드에 "배당 현금 사용 시작 나이" 입력란(빈 값=미사용, 50~100 보정), 자립률 카드 O 추정은 엔진이 이미 현금 사용 중이면 중복 계산하지 않음. 검증: `npm run test:regression` 기준값 일치(미설정 시 현행과 동일), 6-A 설정(퇴직 2031-01·57세·공백기 120만)+57세 설정 시 57세 O 소득원 세전 29.5만·세율 15.0%·순 25.1만·합계 160.9만(자립률 71.1%, 카드와 일치), O 주수 684주 고정, 해외주식 계좌 보존, 새 해외주식 매도 0건, 연금저축 인출 차이 0. 공유 DB 영향: overrides에 `realty.cashUseStartAge` 키만 추가, Pension-tracer 영향 없음 | `js/pension/ps-engine.js`, `js/pension/ps-withdrawal.js`, `js/pension/ps-config.js`, `js/pension/ps-settings.js`, `js/pension/ps-withdrawal-ui.js`, `js/pension/ps-selfreliance.js`, `PLAN.md` | 2026-11-27 |
| SELFREL-009 | 자립률 카드 나이 선택 — 카드 상단에 나이 슬라이더(55~100세, 기본=인출 시작 나이)·"↺ 시작 나이" 버튼 추가, 공백기 연령 칩을 누르면 해당 나이로 이동. 선택 나이의 자립률·월 소득·필요액·세금·건보료·보수 시나리오를 표시하고 인출 시작 전 나이는 0%가 아니라 "적립 기간" 안내를 표시. O 배당 현금 추정(재투자 중인 엔진 대상)을 공백기뿐 아니라 인출 시작 이후 모든 나이에 적용(보유 주수 고정, 원천징수 후, 종합과세 미반영; 엔진이 이미 현금 사용 중이면 `oEngine`으로 구분해 중복 계산 안 함). `compute(params, actual, result, selectedAge)`가 `selected` 스냅샷을 추가 반환. 슬라이더를 끌 때 드래그가 끊기지 않도록 카드 껍데기와 본문(`#ps-sr-body`)을 분리해 본문만 재렌더, 설정 입력 직후 칩 첫 클릭이 씹히던 문제(입력란 blur→change→재렌더가 mousedown·mouseup 사이에 칩을 교체해 click 소실)는 pointerup(+키보드 click)로 처리해 해결. 검증: 6-A 설정+O 1,000주 보정 시 57~60세 76%🟡, 61~62세 169%🟢, 63~65세 약 60%🔴, 66세 이후 214%↑🟢, 현금 사용 57세 설정 시 이중 계산 없음(O엔진 25.1·O추정 0, 자립률 71.1% 동일), `npm run test:regression` 기준값 일치, 390px에서 카드·슬라이더가 화면 안에 들어옴. 공유 DB·스키마 변경 없음 | `js/pension/ps-selfreliance.js`, `js/pension/ps-selfreliance-ui.js`, `css/pension-sim.css`, `PLAN.md` | 2026-11-27 |
| SELFREL-011 | 자립률 카드 설정 요약·지속 가능성 신호 — (1) 카드 상단에 현재 인출 목표 설정 요약 줄(공백기/단일 목표 금액과 나이, 인출 시작 시점 물가 반영 명목 금액, 퇴직·인출 시작, O 배당 처리 방식(재투자+추정/엔진 현금 사용/보정 미적용 안내)) 추가. (2) 자립률이 설정한 인출 목표 대비 값이라 목표를 높이면 함께 올라가는 한계를 보완하려고 연금계좌 합계(연금저축 과세분+비과세원금+IRP1+IRP2) 소진 나이로 신호등 상한을 설정: 90세 이상(또는 100세까지 유지) 제한 없음, 80~89세 최대 🟡, 80세 미만 🔴, 최종 신호=자립률 신호와 지속 가능성 신호 중 나쁜 쪽(`PS_SELF_RELIANCE.sustain`). 하향 시 히어로 아래에 사유 경고, 기본·보수 시나리오 각자 소진 나이로 적용(공백기 칩·보수 병기 포함), 소진 표에 연금계좌 합계 행 추가, 보수 시나리오 소진 나이 표시. 엔진·`ps-withdrawal.js` 수정 없음. 검증: 공백기 미설정·목표 350만 57세~ → 자립률 185.1% 🟢가 소진 83세로 🟡(보수 74세 🔴), 공백기 120만+O 1,000주 → 기본 소진 90세로 영향 없음(🟡 유지)·보수 75세 🔴, 기본 파라미터 → 기본 🟢(100세 유지)·보수 76세 🔴, `npm run test:regression` 기준값 일치, 390px 가로 넘침 없음. 공유 DB·스키마 변경 없음 | `js/pension/ps-config.js`, `js/pension/ps-selfreliance.js`, `js/pension/ps-selfreliance-ui.js`, `css/pension-sim.css`, `PLAN.md` | 2026-11-27 |
| SELFREL-006 | `ps-config.js` 기본값을 마스터플랜 6-A에 동기화(고위험, 값만 변경) — `retire.ym` 2028-12→2031-01, `retire.severancePay` 1.4억→1.6억(DC 이전 적립금 미확정 대용값), `isa.transferStartYM` 2027-05→2027-04(RIA 납입일 2026-03-31 기준 1년 의무보유), `withdrawal.startAge` 61→57, `withdrawal.phase1Target` null→1,200,000(공백기 120만원), `realty.monthlyDivPerShare` 0.2685→0.2708(연 $3.25÷12), `realty.currentPrice` 63→58.59, `realty.fxRate` 1380→1346.6, `realty.cashUseStartAge` null→57(공백기부터 O 배당 현금 사용). `phase2StartAge` 61·`monthlyTarget` 305만원·`selfReliance.oSharesAtGap` null 등은 유지. 주석에 근거·종전 값 기록. 검증: 순수 기본값(오버라이드 없음)에서 57세 자립률 71.1%(🔴, 소득 160.9만 = 연금저축 135.8만 + O 25.2만, 분모 226.3만)·보수 70.9%, 61세 163.8%, 63세 56.5%, 65세 54.4%, 66세 209.1%, 연금계좌 합계 소진 기본 2068-08(94세)·보수 2050-05(76세), 퇴직월(2031-01) 잔액 연금저축 8,721.5만·비과세원금 9,048.5만·IRP1 2,434.2만·IRP2 21,620.8만, O 697주 월배당 $0.3147, 인출 시뮬레이터 57세 "연금저축 135.8만+O 배당 25.2만·O 현금 사용·피부양자" 등 지시서 기대값 33개 항목 전부 일치, 브라우저 기본 화면에서 카드가 57세·공백기 대표값으로 시작. **회귀 기준값은 의도적으로 불일치(854건, 3개 시나리오 전부 `PS_DEFAULT_PARAMS` 기반)** → 사용자 push 승인 후 별도 커밋으로 `--record --reason`(SELFREL-006 사유)로 갱신 완료(`tools/regression/baseline.json`, 갱신 후 `npm run test:regression` 일치). 공유 DB·스키마 변경 없음 | `js/pension/ps-config.js`, `PLAN.md` | 2026-11-27 |
| PS-WD-TOP-001 | 연금 인출 시뮬레이터 카드(`#pension-withdrawal`)를 `#pension-main` 최상단(자립률 카드보다 위)으로 이동 — HTML 블록 순서만 변경, JS는 ID 기반 조회라 영향 없음. 검증: 브라우저에서 `#pension-main` 자식 순서 withdrawal→selfreliance→layout→table 확인, 로딩 후 정상 표시. 저위험(UI), 공유 DB 영향 없음 | `pension-simulation.html` | 2026-12-03 |
| PS-TABLE-TOGGLE-001 | 월별 계획 vs 실적 테이블만 `<details>` 토글로 접기(기본 접힘, 입력 폼·한도·RIA 카드는 항상 표시). `render()`가 innerHTML을 재생성하므로 열림 상태를 모듈 변수 `_monthTableOpen`으로 유지해 저장 후에도 상태 보존. 검증: 기본 `open=false` 확인, `npm run test:regression` 기준값 일치(3개 시나리오). 저위험(UI), 공유 DB 영향 없음 | `js/pension/ps-table.js`, `css/pension-sim.css`, `PLAN.md` | 2026-12-03 |
| PS-AGE-SYNC-001 | 자립률 카드(`#ps-sr-age`)와 연금 인출 시뮬레이터(`#wd-age-slider`)의 나이 슬라이더를 공유 상태 `PensionAgeSync`(신규 `ps-age-sync.js`, pub/sub, 55~100 보정, 값 동일 시 미통지로 루프 방지)로 양방향 동기화. 초기·초기화 나이 56세(사용자 지정, 종전 자립률 57·인출 65). 칩 클릭·"↺ 초기 나이" 버튼도 양쪽에 반영(버튼 문구 "↺ 시작 나이"→"↺ 초기 나이"). 56세는 인출 시작(57세) 전이라 자립률 카드 히어로가 "인출 시작 전입니다"로 표시됨. 검증: 브라우저에서 초기 56/56, 인출→65, 자립률→70, 칩→57, 초기화→56 모두 양쪽 일치, `npm run test:regression` 기준값 일치. 저위험(UI), 공유 DB 영향 없음 | `js/pension/ps-age-sync.js`(신규), `ps-selfreliance-ui.js`, `ps-withdrawal-ui.js`, `pension-simulation.html`, `PLAN.md` | 2026-12-03 |
| PS-LOAN-001 | 주택대출 상환 계산·설정 (고위험: `ps-config.js` 파라미터 추가) — `ps-config.js`에 `loan`(원금 3억·연 4.5%·30년·실행월 2028-01·위로금 일시상환 2.85억) 추가, 순수 계산 모듈 `ps-loan.js`(`PensionLoan.schedule/paymentAt/prepayAt/balanceAt`; 원리금균등, 실행월 다음 달부터 상환, 퇴직월 일시상환 후 **기간 유지**, 원금 0이면 전부 0=낙관 데이터), 설정 패널 "주택대출 상환" 섹션(원금·금리·기간·실행월·위로금 상환액, 실행 후 실제값으로 수정). 엔진·자립률 분모 불변(A안). 검증(손계산=코드): 3억·4.5%·30년 월 상환 1,520,056원, 2031-01 잔액 2.848억(위로금 2.85억이 더 커서 잔액까지 284,803,744원 상환·완납), 3.8억은 2031-01 잔액 3.608억→상환 후 0.758억·월 404,301원(Notion 0.76억·약 38만과 근사), 원금 0원 비활성. `npm run test:regression` 기준값 일치. **공유 DB 영향:** 설정 영속화(`asset-data/pensionSimulation/params` overrides)에 `loan` 키 추가(경로 불변·스키마 확장), Pension-tracer는 이 노드를 사용하지 않는 것으로 보이나 미확인 | `js/pension/ps-config.js`, `ps-loan.js`(신규), `ps-settings.js`, `pension-simulation.html` | 2026-12-03 |
| PS-LOAN-002 | 대출 상환액 표시 — 자립률 카드 "대출 상환" 줄을 "미반영" 대신 선택 시점 월 상환액·잔액으로 표시(원금 0이면 "미반영 (대출 원금 0원)", 상환 완료 후 "0원"), 연금 인출 시뮬레이터 수령액 카드에 "주택대출" 참고 줄(월 상환·잔액, 실수령에서 차감하지 않음) 추가. 검증: 기본값(3억)은 인출 시작(57세, 2031-02) 시점에 위로금 상환 완료라 0원, 원금 3.8억이면 57세 40.4만원·잔액 0.76억, 원금 0원 미반영 표시 확인 | `js/pension/ps-selfreliance-ui.js`, `ps-withdrawal-ui.js`, `PLAN.md` | 2026-12-03 |
| PS-IRPGAP-001 | IRP 인출을 국민연금 개시 후 "부족분까지만"으로 변경(고위험: `ps-engine.js` §7-2) — 부족분 = 목표 월 인출액(물가 반영) − (연금저축 인출 + 국민연금 세전 + O 배당 현금(세후, 현금 사용 중일 때만)). IRP1이 먼저 채우고 남은 부족분만 IRP2(각 계좌 연금수령한도 §9-9 유지). 고정 150만원 목표(`irp2MonthlyTarget`)·11년차 해제(`irpUnlockYear`)는 인출 계산에서 미사용(파라미터·설정칸은 하위호환으로 유지, 설정 문구에 "사용 안 함" 표기). Notion 로직 문서 §9-2-A 선반영. 검증(예시 숫자): 66세(2040-02) 목표 431만 − 연금저축 125만 − 국민연금 254만 − O 세후 약 33만 = IRP1 19만원(변경 전 212만원), 소득 합 431만=목표 일치. 영향: IRP1 소진 74세(2048-03)→90세(2064-07), IRP2는 100세까지 소진 안 됨(종전 94세), 연금계좌 합계 소진 94세→100세까지 유지, 66세 자립률 209%→145%(🟢 유지). **회귀 기준값은 의도적으로 불일치(776건, 3개 시나리오)** — 사용자 승인 후 `--record --reason`로 별도 커밋 갱신 예정. 이번 달 IRP 소진으로 O 현금 전환되는 경우는 1개월 지연 반영. 공유 DB·스키마 변경 없음 | `js/pension/ps-engine.js`, `ps-config.js`(주석), `ps-settings.js`(문구), `PLAN.md` | 2026-12-03 |
| CALC-HI-001 | 건보 `_calcHI` 국민연금 산입 정정(고위험: `ps-withdrawal.js`) — 피부양자 판정은 수령액 전액(시행령 제41조①5호, 연금소득공제 미적용), 지역보험료 소득분은 50%(시행규칙 제44조②2호·③). Notion 로직 문서 §5·§6 선반영. 검증: 국민연금 연 2,160만원 → 판정소득 2,160만원(탈락, 종전 1,454만원 유지), 보험료 소득 1,080만원. 기본 시나리오는 66세부터 이미 지역가입자라 판정 변화 없고 건보료만 감소(66세 연 349.5만→277.4만원). `breakdown.premiumIncome` 추가. 공유 DB·스키마 변경 없음 | `js/pension/ps-withdrawal.js` | 2026-12-10 |
| CALC-ISA-001 | ISA 만기 전환금 과세/비과세 분리(고위험: `ps-engine.js` §6, `ps-config.js`) — min(전환액×10%, 300만원)은 연금저축 과세분, 나머지만 비과세원금 버킷(로직 문서 §9-3-A). 전환 입금은 연 납입한도 미산입. `isaConversion.creditRate`(0.10)·`creditCap`(300만) 추가. 검증: 3,000만 → 비과세 2,700만/과세 300만, 4,000만 → 3,700만/300만. 기본 시나리오 2029-03 전환액 약 7,658만원 → 과세 300만원 | `js/pension/ps-engine.js`, `ps-config.js` | 2026-12-10 |
| CALC-BASE-001 | VOO 매도 기간에도 퇴직월까지 연금저축 기본납입 월 100만원 유지(고위험: `ps-engine.js` §5, 2026-12-10 사용자 결정). 검증(수익률 0): 2027·2028년 연금저축 1,500만(VOO 25만+기본 100만 ×12) + IRP1 300만 = 1,800만원(한도 일치, 종전 연금저축 300만). 기본 시나리오 VOO 소진 2030-09 → 이후 기본납입만. 퇴직 시 연금저축 잔액 8,721만→1억 4,537만원, 100세 총자산 108.7억→145.3억원(3개 효과 합산). 작업 요청 4번(퇴직 후 VOO 분배)은 현행 유지 결정으로 코드 변경 없음(로직 문서 §9-1-A). **회귀 기준값 의도적 불일치(219건)** — 사용자 승인 후 `--record`로 별도 커밋 | `js/pension/ps-engine.js` | 2026-12-10 |
| OLDPEN-001 | 삼성생명 (구)개인연금저축 외부 소득 반영(고위험: `ps-engine.js`·`ps-config.js`·`ps-withdrawal.js`) — `oldPension.payoutType`(none 기본/fixed5·10·15·20/life10), 2029-07 개시, 월액은 삼성생명 앱 예시(연금개시준비금 60,956,581원·공시이율 5%) 명목 고정. 비과세·1,500만원 판정·건보 소득 제외, IRP 부족분 계산 소득에 포함, 인출 시뮬레이터 소득원·자립률 표시, 설정(사적연금 인출 카드)에서 선택. 검증: 확정 5년 2029-07~2034-06 월 1,136,664원·2034-07 0원, 세금 0원, 피부양자 판정 불변. 기본값 none이라 회귀 불변 | `js/pension/ps-config.js`, `ps-engine.js`, `ps-withdrawal.js`, `ps-settings.js` | 2026-12-10 |
| VOO-SELL-001 | VOO 매도 계산 정정(고위험: `ps-engine.js` §4) — 종전 3주 간격을 반올림해 매달 1회·매도액 83.6만원 고정(평가액은 9% 성장)으로 근사해 소진이 2030-09로 늦어짐. 월별 매도 횟수 ceil((k+1)·W/iw)−ceil(k·W/iw)(W=52/12, 3주면 2,1,2,1,…·24개월 35회) × 그 달 주가(VOO 수익률 월복리)로 변경. 기본값 소진 2029-01(Notion 휴직안 비교의 2028-12 가정과 일치). 수익률 0 검증: 2027·2028년 연금저축 1,500만+IRP1 300만 유지. 퇴직 시 연금저축 1억 4,537만→1억 3,957만원, 100세 총자산 145.3억→137.6억원. **회귀 기준값 의도적 불일치(80건)** — 사용자 승인 후 별도 커밋 갱신 | `js/pension/ps-engine.js` | 2026-12-10 |
| LEAVE-001 | 휴직 시작·DC 자동·국민연금 공단 산식(고위험: `ps-engine.js`·`ps-config.js`) — `leave.startYM`(null 기본), `retire.severanceMode`('manual' 기본/'dc'), `dc`(원금 1.7억 2027-03 전환·연 적립 1,500만·2028년부터 5% 인상·휴직 중 60%·수익률 null=IRP2), `nationalPension.calcMode`('manual' 기본/'formula') + `formula`(가입 2000-08~2026-11 316개월, 공단 예상 190.5만원(60세 2034-01까지) 보정, A값 319.4만 추정, 현재 기준소득 상한 659만, 휴직 50%, 퇴직 후 임의가입 없음). `run()` 시작 시 `resolveParams`로 퇴직금·국민연금 월액 대체(manual이면 원본 그대로 → 회귀 불변). 설정 초기값 카드에 입력·선택·계산값 안내. 검증: DC 9% 현재안 2.94억(Notion 2.89억)/휴직안 2.25억(2.22억), 국민연금 현재안 170.4만/휴직안 161.3만 | `js/pension/ps-config.js`, `ps-engine.js`, `ps-settings.js` | 2026-12-10 |
| LEAVE-002 | 현재안·2027 휴직안 비교 카드(`ps-leave-compare.js` 신규, `pension-simulation.html` 섹션 추가) — 현재 설정 복사 후 휴직·퇴직 시점만 바꾼 두 프리셋을 DC 자동·공단 산식으로 엔진 실행. 기본값 결과: DC 2.94억/2.25억, 퇴직 시 연금계좌 6.14억/4.77억(각 퇴직월), 국민연금 170.4만/161.3만, 급여·인출 없는 기간 0/21개월, 연금계좌 100세까지 유지(둘 다), 100세 총자산 191.6억/157.5억, 자립률 57·61·63·66세 동일(71/164/56/145%, IRP 부족분 인출이 국민연금 차이를 메움). 설정 저장 없음, 오프라인 렌더 확인(페이지 오류 0) | `js/pension/ps-leave-compare.js`, `ps-selfreliance.js`(evaluate 공개), `ps-init.js`, `pension-simulation.html` | 2026-12-10 |
| OLDPEN-002 | 구개인연금 기본 지급형태 확정 10년으로 변경(고위험: `ps-config.js`) — `oldPension.payoutType` `'none'`→`'fixed10'`(2029-07~2039-06 월 637,313원, 연 7,647,756원), 설정 select 폴백값 동일 변경. 사유: 63~65세 소득 공백 해소(자립률 54~56%→78~81%, 100세 총자산 137.6억→137.8억). 결정: Notion HISTORY 2026-12-10 "구개인연금 기본 지급형태를 확정 10년으로 변경". 회귀 불일치 62건(의도) → 기준값 갱신. **주의**: 설정 패널에서 지급형태를 따로 저장한 적이 있으면 저장값이 우선 | `js/pension/ps-config.js`, `js/pension/ps-settings.js`, `tools/regression/baseline.json`, `PLAN.md` | 2026-12-10 |
| BIND-LISTENERS-001 | `ps-init.js` `_bindListeners()` 미호출 수정 — 차트 초기화 직후 호출해 설정 변경 시 차트·설정 입력창·월별 테이블이 자동 갱신되도록 함(오프라인 렌더로 연금저축 수익률 변경 시 차트 데이터 갱신 확인, 수정 전에는 미갱신). 계산 결과 변경 없음 | `js/pension/ps-init.js`, `PLAN.md` | 2026-12-10 |
| LEAVE-004 | 휴직 중 연금저축 월 납입액 입력(고위험: `ps-engine.js` §5·`ps-config.js`) — `pension.leaveBaseMonthly`(기본 null=기본납입 100만 그대로), 휴직 시작~퇴직월 기본 납입을 이 값으로 대체. 설정 "초기값 / 고정값"에 "휴직 중 월 납입액" 추가, 비교 카드도 같은 값 사용. 검증(수익률 0%, 휴직 2027-05·퇴직 2029-04): 50만 입력 시 연금저축 납입 −1,200만(24개월×50만) ✅, 0원 입력 시 −2,400만 ✅. 기본 설정 회귀 일치 | `js/pension/ps-config.js`, `js/pension/ps-engine.js`, `js/pension/ps-settings.js`, `PLAN.md` | 2026-12-10 |
| DC-LEAVE-001 | DC 휴직 중 적립 비율 `dc.leaveRatio` 0.6→0.5 **잠정**(휴직 급여 50% 기준, 회사 DC 규약 확인 후 확정). 퇴직월 DC(9%): 현재안 2.944억→2.906억, 2027 휴직안 2.253억→2.219억. 기본 설정(휴직 미사용) 회귀 일치 | `js/pension/ps-config.js`, `PLAN.md` | 2026-12-10 |
| LOAN-002 | 주택대출 원금 기본값 3억→3.76억(고위험: `ps-config.js` 파라미터) — 입주(2028-01-23)까지 자기자금 약 7,400만원 추정, 보수적으로 3.76억(사용자 결정, Notion HISTORY 2026-12-10 전략 항목). 검증: 월 상환 1,905,137원(3억 1,520,056원 × 1.2533 ✅), 2031-01 위로금 2.85억 상환 후 잔액 약 0.72억·월 384,033원. 엔진·자립률 분모 불변, 회귀 일치. 설정에 대출 원금을 저장한 적 있으면 저장값 우선 | `js/pension/ps-config.js`, `PLAN.md` | 2026-12-11 |
| RATE-001 | 수익률 기본값 전 계좌 연 5%(고위험: `ps-config.js`) — 종전 연금저축·IRP1·해외주식·RIA·ISA 10%, IRP2·VOO 9% → 전부 5%, 물가 2.5% 유지. 수익률 설정 카드에 "기본 5%(보수 기준), 높여도 최대 9% 권장" 안내 추가. 사용자 결정(Notion HISTORY 2026-12-11). 영향: 100세 총자산 137.8억→6.7억(현재가치 2.0억), 연금저축 75세·IRP1 74세 소진, 고갈 없음, 소득 공백 2035-09부터 42개월. DC(`dc.rate` null→IRP2)·VOO 가격 성장도 5%. 자립률 보수 시나리오는 −3%p로 2%. 회귀 불일치 407건(의도) → 기준값 갱신 | `js/pension/ps-config.js`, `js/pension/ps-settings.js`, `tools/regression/baseline.json`, `PLAN.md` | 2026-12-11 |
| DASHBOARD-AUTOMATION-001 | 스크린샷/대화로 받은 계좌 현황을 Playwright로 라이브 대시보드(GitHub Pages)에 직접 로그인해 기존 5종 JSON 모달·ISA평가금액/RIA 숫자입력 모달을 조작해 입력·저장하는 `fill.js`, 저장 없이 현재 Firebase 값만 읽는 `read.js`(추가 요청) 신규 작성. 기존 모달 함수명·엘리먼트 ID·키 목록(`TOSS_KEYS`/`KIWOOM_SNAP_KEYS`/`PENSION_SNAP_KEYS`/`KI_TRANSFER_IDX`)은 코드로 직접 확인(`input-schema.md`). 작업지시서에 없던 발견: `kiwoom_transfer` 원본 포맷은 파싱 후 계좌 드롭다운(`#transfer-acct-select`) 추가 선택이 있어야 적용 버튼 활성화(`fill.js`가 자동 처리), 토스 모달만 `classList.add('open')` 방식. 실 운영 데이터 변경 스크립트라 로그인 자격증명은 `DASH_EMAIL`/`DASH_PASSWORD` 환경변수로만 받음. 저위험(§9 고위험 목록 미해당, 기존 `index.html`/`js/*.js` 무변경 — diff로 확인). 실제 라이브 실행 검증은 미실시(사용자 재승인 대기) | `tools/dashboard-automation/fill.js`, `read.js`, `README.md`, `input-schema.md`, `.gitignore` | 2026-12-13 |
| DASHBOARD-AUTOMATION-001-FIX | **실데이터 사고 수정**: 첫 라이브 실행(toss_snapshot·kiwoom_snapshot)에서 `fill.js`가 로그인 직후 Firebase 데이터 로딩 완료를 기다리지 않고 모달을 조작해, 신규 월(2026-12) 항목 생성 시 `_getOrCreateCombinedEntry`가 전월 `invest[]`를 이어받지 못하고 11개 인덱스 전부 0으로 초기화됨(원인: index.html은 classic script라 `kiData`/`state`가 `window.*`로 노출 안 됨 → `read.js`도 같은 버그로 항상 실패하고 있었음). `login()`에 `kiData`/`state` 로딩 완료 대기(최대 20초) 추가, `read.js`의 `window.state`/`window.kiData` 참조를 bare 식별자로 수정. 데이터 복구: 사용자가 키움 이체내역 스크린샷(2026-11-01~)으로 11월 오빌 실입금 1,750,000원(기존 반영 700,000원, 1,050,000원 누락) 확인 → 10월 기준값(83,624,678원) 신뢰 전제로 11월 invest[1]=85,374,678, 12월 invest[1]=85,724,678(12.07 입금 350,000 반영)로 보정, 나머지 10개 인덱스는 11월 값 그대로 이어받음. 복구는 재사용 스크립트가 아니라 일회성 스크립트(저장소 미포함, scratchpad)로 실행. README.md에 "스크린샷 해석 원칙"(어떤 입력모달용인지 먼저 식별 → `js/modal.js` 파싱/적용 로직 확인) 및 `eval[]`(스냅샷형, 비이어받음) vs `invest[]`(거래내역형, 이어받음 — `kiwoom_transfer`는 additive/비멱등, `pension_transfer`는 재계산/멱등) 차이 문서화. 저위험(기존 `index.html`/`js/*.js` 무변경) | `tools/dashboard-automation/fill.js`, `read.js`, `README.md` | 2026-12-13 |
| DASHBOARD-REALTIME-001 (Phase 1) | 12월 차트 급락(연금저축/IRP1/IRP2 미제출로 `eval[]`가 0으로 보여 발생) 확인 후, 사용자 요청으로 "이번 달 미입력 계좌 안내" 기능 1단계 구현. `eval[]`를 단순히 전월 값으로 복사하면 토스 합산(`_hasToss`/`_evalWithToss`, `js/render.js:554-563`)과 충돌해 이중계산될 위험이 있어(분석 후 보고·OK 받음), 값 자체는 건드리지 않고 **"이번 달 실제 제출 여부" 메타데이터**(`entry.submitted = {idx:true}`)만 추가하는 방식으로 설계. `_getOrCreateCombinedEntry()`가 신규 월 생성 시 `submitted:{}` 초기화, `_markEvalSubmitted()` 헬퍼를 `applyKiwoomResult()`·`applyPensionResult()`(ISA의 `evalIdx:null` 가드 추가, `eval['null']` 스트레이 키 생성 방지)·`applyIsaEvalModal()`에서 호출. `js/render.js`에 `renderMissingUpdates()` 신규 추가(이번 달 미제출 인덱스 → `EVAL_INDEX_BUTTON`(`js/config.js` 신규)로 필요한 입력 버튼명 안내), `renderAll()` 끝에서 호출. `index.html`에 배너 div(`#missing-updates-banner`) 추가. 기존 `eval[]`/`invest[]` 값과 `_evalWithToss`/`_investWithToss`/`renderKiwoom`/`updateTotals`/차트 함수/엑셀 내보내기는 전혀 수정하지 않음(순수 추가 메타데이터+신규 함수, `node --check` 통과). 라이브 서버가 아직 main 기준이라 병합 전 로컬 서버 검증은 보류 — 병합 후 실데이터로 확인 예정. **Phase 2(차트/합계가 미제출 달에 마지막 제출값을 이어서 보여주는 것)는 별도 작업으로 남김** | `index.html`, `js/config.js`, `js/modal.js`, `js/render.js` | 2026-12-13 |
| CHART-MOBILE-001 | 모바일에서만 "연습" 계좌 누적 수익률(%)이 특정 월에 급등해 보이던 버그 수정(고위험: `js/firebase.js` Firebase 동기화 로직) — 원인은 모바일 전용 코드 경로가 아니라 `mergeGasData_()`의 tossHistory 병합 정책. 기존엔 "local에 해당 월 키가 있으면 절대 덮어쓰지 않음"(P1-1, 2026-04-01, 미동기화 로컬 입력 보호 목적)이라, 한 기기가 과거에 캐시해둔 작은(오래된) `toss-practice` 월값이 Firebase가 이후 정정한 더 큰 값보다 그 기기에서 영구히 우선돼 `_investWithToss()`(투자금 분모)만 작아지고 `_evalWithToss()`(평가금)는 정상이라 수익률(%)이 치솟는 구조(새로고침해도 동일한 이유도 설명됨). `js/render.js`의 `renderKiwoom()`/`updateBarChart()`/`updateLineChart()`/`updateReturnChart()`/`js/export.js`의 `exportMonthlyXlsx()` 전부 `_evalWithToss`/`_investWithToss` 경유라 영향받던 범위, `updateTotals()`/`renderAll()`의 토스 카드 표시는 `state['toss-*'].val`(현재값) 직접 참조라 무관함을 코드로 확인. 수정: 병합 규칙을 "로컬에 키가 있으면 금지" → "로컬/원격 중 **더 큰 값** 채택"으로 변경(원래 의도였던 "아직 Firebase에 안 올라간 로컬의 더 큰/최신 값 보호"는 그대로 유지, 신규 원격 전용 월 추가 로직도 무변경). 실제 라이브 로그인 정보가 이 세션에 없어 Playwright 재현은 못 하고 정적 코드 분석 + node 시뮬레이션으로 검증: 모바일에 작은 구버전 값(예시 20만원)이 캐시된 상태로 Firebase가 정확한 값(941,207원)을 가진 경우 수정 전엔 병합 후에도 20만원 고정(12월 연습 수익률 24.09%, 11월 15.74%와 괴리) → 수정 후 941,207원으로 정정(12월 15.75%, 11월 15.74%와 합치). 회귀 확인: 로컬이 Firebase보다 더 크고 최신인(아직 미동기화) 값은 그대로 보호됨, 원격에만 있는 신규 월 추가도 정상. `npm run test:regression` 기준값 일치(무관 영역). 실제 모바일 기기의 캐시값으로 가설을 직접 검증하지는 못해(DevTools 접근 실패), 배포 후 실기기 재확인 권장 | `js/firebase.js` | 2026-12-19 |
| CHART-MOBILE-002 | CHART-MOBILE-001 후속(저위험). 수정 후에도 모바일 증상이 안 고쳐졌다는 보고 → 가장 유력한 원인으로 `index.html`의 `config.js`/`firebase.js`/`render.js` 캐시버스터가 2026-03-29 이후 갱신되지 않은 점을 확인(그 사이 세 파일 모두 수정됨 — 같은 URL 캐시 시 모바일이 수정본을 못 받음). 세 줄의 `?v=20260329`를 `?v=20261219`로 갱신, 로직 변경 없음. `node --check` 3파일 통과, `npm run test:regression` 기준값 일치. **사용자 확인 필요**: 배포 후 모바일 캐시 삭제·재방문하여 12월 "연습" 수익률이 11월과 비슷한지 확인. 재현 시 CHART-MOBILE-001 가설 재조사(PC/모바일 kiData 덤프 비교, 날짜 파싱/시간대, 범례-시리즈 매핑) 진행 | `index.html` | 2026-12-19 |

---

## 5. 남은 작업 목록

### pension-simulation 모듈 (진행 중)

| Phase | 작업 | 파일 | 상태 |
|-------|------|------|------|
| Phase0 | 영향도 분석 & INTERFACE.md 생성 | `.claude/INTERFACE.md` | ✅ 완료 |
| Phase1 | ps-config.js & ps-engine.js 생성 | `js/pension/` | ✅ 완료 |
| Phase2 | ps-firebase.js (Firebase 연동) | `js/pension/` | ✅ 완료 |
| Phase3 | ps-state.js & ps-init.js | `js/pension/` | ✅ 완료 |
| Phase4 | ps-chart.js (차트 렌더링) | `js/pension/` | ✅ 완료 |
| Phase5 | ps-settings.js (설정 패널 UI) | `js/pension/` | ✅ 완료 |
| Phase6 | pension-simulation.html & pension-sim.css | 루트, `css/` | ✅ 완료 |
| Phase7 | ps-table.js (월별 테이블) | `js/pension/` | ✅ 완료 (2026-07-02) |
| Phase8 | 연금 인출 시뮬레이터 (ps-withdrawal.js + UI) | `js/pension/` | ✅ 완료 (2026-06-29) |

### 계산 정정 후속 (2026-12-10 발견)

- [ ] CALC-ISA-002 (후보): ISA 전환 후 비과세원금 버킷의 운용수익도 비과세로 처리 중(`ps-engine.js` 비과세원금 성장, 약 503행). 실제로는 운용수익은 과세 대상이라 비과세 인출 가능액이 과대. 정책 확인 후 지시서 필요.
- [ ] UI 후보: 연령별 값(자립률 카드·인출 시뮬레이터)이 매년 생일월(2월) 스냅샷이라는 안내 문구 추가 — 구개인연금 2029-07(만 55세) 개시가 "56세"부터 보이는 혼동 방지.
- [ ] LEAVE-003 (후보): 비교 카드에 가계 현금흐름(휴직급여·위로금·보험료) 반영 여부 — 현재는 연금 자산만 비교.
- [ ] 휴직안 확정 시 기본값 전환(leave.startYM·severanceMode·calcMode) 및 회귀 기준값 갱신.
- [ ] Notion 작업 요청 ②(휴직안 5~7)·③(8~11)·④ 대기 — https://app.notion.com/p/43268e1fa04c81e3b34ee3a617c32a50

### SELFREL — 자립률 대시보드 (2026-11-26·27 확정, Notion HISTORY 참조)

| ID | 작업 | 상태 |
|----|------|------|
| SELFREL-001 | 자립률 카드(신호등) 1차 구현 — ✅ 구현 완료(2026-11-27, 세션 브랜치 push, 머지 대기). 대표값은 12개월 평균이 아니라 인출 시작월 스냅샷으로 확정 | ✅ 완료(머지 대기) |
| SELFREL-002 | 자립 가능일 계산(휴직 개시 후보 순회, 퇴직 가능일 최대 2032-02-08 전후) | 대기 |
| SELFREL-003 | -30% 충격 시나리오·현금 완충 칸 (`ps-engine.js` 수정 필요, 고위험) | 대기 |
| SELFREL-004 | 가계 현금흐름 칸(아내 급여 보조, 자립률 제외 참고용) | 대기 |
| SELFREL-005 | 도윤 섹션 (Firebase에 도윤 데이터 없음 → 데이터 소스 결정 선행) | 대기 |
| SELFREL-006 | `ps-config.js` 기본값을 6-A에 동기화 — ✅ 완료(코드 + 회귀 기준값 갱신, 2026-11-27) | ✅ 완료(머지 대기) |
| SELFREL-007 | 인출 시뮬레이터 O 배당 참고 줄 표시 | ✅ 완료(2026-11-27) |
| SELFREL-008 | 엔진 O 배당 현금 사용(`realty.cashUseStartAge`, `oCashUse` 분리, 세금 15% 하한) — ✅ 구현 완료(2026-11-27, 세션 브랜치 push). 새 회귀 시나리오 추가·기준값 갱신은 별도 커밋(사용자 push 승인 후) | ✅ 완료(머지 대기) |
| SELFREL-009 | 자립률 카드 나이 슬라이더(55~100세), 적립 기간 안내, O 배당 추정을 인출 시작 이후 전 연령에 적용 — ✅ 구현 완료(2026-11-27, 세션 브랜치 push) | ✅ 완료(머지 대기) |
| SELFREL-010 | 엔진 O 신규 매수(2029-01~2030-12 오빌 월 100만원 O 전환, 계획상 약 305주) 파라미터화 — 고위험, 별도 지시서 | 대기 |
| SELFREL-011 | 자립률 카드 설정 요약·지속 가능성 신호(연금계좌 합계 소진 나이 90/80세 기준 신호등 하향) | ✅ 완료(머지 대기) |
| DOC-SYNC-006 | 문서 동기화 — `.claude/PENSION_WITHDRAWAL.md` 16행(퇴직 예정 2028-12 "`PS_DEFAULT_PARAMS.retire.ym`과 동기화")·239행(퇴직금 1.4억 서술), `.claude/PENSION_SIM_CLAUDE.md` 158~163행(옛 기본값 예시)을 새 기본값(퇴직 2031-01, 퇴직금 1.6억, ISA 이체 2027-04)에 맞춰 갱신. SELFREL-006은 지시서 범위(ps-config.js)만 수정해 문서는 남김 | 대기 |

### PS-PARAMS-PERSIST-001 — 후속 확인 필요
- [ ] Firebase 규칙이 `asset-data/pensionSimulation/params` PUT을 허용하는지 머지 후 실제 저장(응답 200)으로 확인 — 규칙이 레포에 없어 코드로 검증 불가(SEC-FIREBASE-001 §6-1).
- [x] (별건, 기존부터) `ps-init.js` `_bindListeners()` 미호출 — BIND-LISTENERS-001로 해결(2026-12-10).

### PS-DECUMULATION-INTEGRATION — 남은 작업 (별도 세션 예정)

| # | 작업 | 파일 | 비고 |
|---|------|------|------|
| PS-DECUM-Phase4 | 인출시작 나이 최소값(55) validation, 목표 월 인출액(`withdrawal.monthlyTarget`)·국민연금 개시나이 사용자 입력 필드 추가 | `js/pension/ps-withdrawal-ui.js` | Phase1~5(Phase4 제외)는 2026-07-03 완료. IRP2 수령개시나이는 IRP2-STARTAGE-UI(2026-07-08)로 `ps-settings.js`에 완료됨. 우선순위 낮음(작업지시서 원문 기준) |

### Phase 2 — 중복 제거 (별도 세션 예정)

| # | 작업 | 파일 | 비고 |
|---|------|------|------|
| P2-2 | `renderAll()` 분리 | `render.js` | 카드 렌더 / 집계 / 차트 분리 |
| P2-4 | localStorage 접근 단일 진입점 | `storage.js` (신규) | modal·export·init 산재 |

---

## 6. 브랜치 / 머지 현황

| 브랜치 | 상태 | 비고 |
|--------|------|------|
| `claude/auto-sync-pension-data-iqIFx` | ✅ 머지 완료 (2026-03-19) | PR #12 |
| `claude/fix-transaction-sync-m8PrB` | ✅ 머지 완료 | IRP1 인식 + ISA 동기화 버그픽스 |
| `claude/fix-firebase-data-reset-0VePA` | ✅ 머지 완료 | Firebase PUT→PATCH 버그픽스 |
| `claude/add-kiwoom-ria-support-Rhc1C` | ✅ 머지 완료 (PR #28, 2026-03-24) | kiwoom-ria 스냅샷 지원 및 차트/합계 반영 |
| `claude/fix-investment-data-discrepancy-aQFgn` | ✅ 머지 완료 (2026-04-01) | P1: tossHistory 월 전환 소실 버그 3건 수정 |
| `claude/brave-knuth-xbtugu` | ✅ 머지 완료 (PR #124) | BUG-TRANSFER-TYPE-FALLBACK: 연금 이체내역 파서 counterpart/type 불일치 수정 |

> 운영 방식: 세션 브랜치 push 후 사용자가 PR로 머지하는 방식 유지 (2026-10-14 확인). main 직접 push는 사용자가 명시적으로 허가한 경우에만. PLAN.md도 PR 머지로만 main에 반영(Stop 훅은 main push 안 함, OPS-HOOK-001).

---

## 7. 기술 메모

### 저장 흐름

```
모달 적용
  → state['isa'] = { val, date }  또는  state['ria'] = { val, date }
  → save()  ←→  localStorage.setItem('asset-dashboard-v3', ...)
                 scheduleGasSync_()  →  setTimeout(pushToGAS_, 2000)
  → renderAll()
       → renderPensionSnap()  ← ISA/RIA ALWAYS_KEYS로 항상 렌더
       → renderKiwoomSnap()   ← RIA 항상 렌더 (조건 제거)
       → renderKiwoom()       ← ISA/RIA extraCards로 항상 렌더
```

### kiwoom-snap-grid vs pension-snap-grid 차이

| 항목 | kiwoom-snap-grid | pension-snap-grid |
|------|-----------------|-------------------|
| 데이터 입력 | 키움 JSON 붙여넣기 | 토스 연금 JSON 붙여넣기 |
| 저장 위치 | `state[kiwoom-*]` | `state[pension-*]` |
| RIA 위치 | ✅ 항상 표시 (수동 입력) | ✅ 항상 표시 |
| ISA 위치 | ❌ 해당 없음 | ✅ 항상 표시 |

### OBil ≠ RIA

- `kiwoom-obil` (OBil): 키움 연습성 계좌, 연금 무관, kiwoom-snap-grid에 포함됨
- `ria` (RIA): 별도 신규 계좌 (2026-03-30 개설 예정), 수동 입력, OBil과 완전 분리

---

## 8. Pension-tracer 연동 관계

- MyAssetDashBD: `state.*`, `kiwoom.*`, `pensionSimulation/contributions` 를 **읽기+쓰기**
- Pension-tracer: Excel v2_5 스냅샷 기반 `pension_tracker.html`은 구버전으로 폐기 대상. 정적 PLAN_DATA/VOO 월 75만 하드코딩/구 ISA·RIA 이체금액 때문에 `pension-simulation.html`로 통합한다.
- 기존 `pension-tracker/*` 경로는 과거 앱 호환용으로만 보존하고, 신규 월별 계획 vs 실적 입력은 MyAssetDashBD `pensionSimulation/contributions`를 기준으로 한다.
- 처리 방침: Pension-tracer 레포는 배포 중단 안내 또는 완전 아카이브를 별도 작업으로 진행한다.
