# 입력 스키마 (DASHBOARD-AUTOMATION-001)

`fill.js`가 쓰는 5종 JSON 스키마 + 숫자 직접 입력 2종. 전부 `js/config.js`·`js/modal.js`
코드를 직접 읽어 확인한 값이며, 추측으로 작성한 항목이 아니다.

## 1. `toss_snapshot`
- 모달: `openJsonPasteModal()` (`index.html` `#ai-modal`, `classList.add('open')`로 열림)
- 유효 키 (`js/config.js` `TOSS_KEYS`): `toss-obil`, `toss-overseas`, `toss-pension`, `toss-practice`
- 형식:
```json
{"date":"2026-03-04","accounts":[{"key":"toss-obil","name":"오빌모으기","balance":8290000}]}
```

## 2. `kiwoom_snapshot`
- 모달: `openKiwoomPasteModal()`
- 유효 키 (`KIWOOM_SNAP_KEYS`): `kiwoom-overseas`, `kiwoom-ria`, `kiwoom-obil`, `kiwoom-practice`,
  `kiwoom-jasaju`, `kiwoom-byuldong`, `kiwoom-chobil`
- 형식:
```json
{"date":"2026-03-04","accounts":[{"key":"kiwoom-overseas","name":"해외","balance":140229282}]}
```

## 3. `pension_snapshot`
- 모달: `openPensionPasteModal()`
- 유효 키 (`PENSION_SNAP_KEYS`): `pension-irp1`, `pension-irp2`, `pension-saving`, `isa`, `ria`
- 형식:
```json
{"date":"2026-03-04","accounts":[{"key":"pension-irp1","name":"유정욱_IRP","balance":6347371}]}
```

## 4. `kiwoom_transfer`
- 모달: `openKiwoomTransferModal()`
- **두 가지 포맷을 모두 받는다** (`parseKiwoomTransferPaste()` 분기 확인):
  - (a) 분석기 포맷: `{"type":"kiwoom_transfer","account":"오빌","kiData":[...]}`
  - (b) 원본 포맷(이번 자동화가 쓰는 포맷): `account_name` + `transactions` 배열
- `account_name` 유효값 (`js/config.js` `KI_TRANSFER_IDX`, RIA 제외 6개):
  `해외`, `오빌`, `자사주`, `별동대`, `연습`, `초빌`
- `transactions[].type`은 `입금` 또는 `출금`만 허용
- 형식:
```json
{
  "account_name": "오빌",
  "transactions": [
    {"date":"2026-03-05","type":"입금","amount":500000},
    {"date":"2026-03-20","type":"출금","amount":100000}
  ]
}
```
- ⚠️ 이 포맷은 JSON을 붙여넣는 것만으로는 적용 버튼이 활성화되지 않는다. 화면의 "계좌 매핑" 드롭다운
  (`#transfer-acct-select`)에서 `account_name`과 같은 계좌를 한 번 더 선택해야 미리보기가 뜨고
  적용 버튼이 켜진다 — `fill.js`가 이 선택을 자동으로 수행한다.

## 5. `isa_transactions`
- 모달: `openIsaModal()`
- `account_name`(또는 `account_number`) + `transactions` 배열. `type`은 `입금`/`출금`.
- 형식:
```json
{
  "account_name": "ISA",
  "transactions": [
    {"date":"2026-03-11","type":"입금","amount":1000000,"counterpart":"삼성증권"}
  ]
}
```
- 적용 시 최신 거래일 기준으로 `isa` 투자금(val)이 입출금 누적 합으로 저장된다
  (`applyIsaModal()` 확인: 평가금액이 아니라 **투자금**이 저장됨에 유의).

---

## 숫자 직접 입력 (`--field`)

### `isa-eval` — ISA 평가금액 수동 입력
- 모달: `openIsaEvalModal()`, 적용: `applyIsaEvalModal()`
- 입력: `#isa-eval-val-input`(평가금액, 원), `#isa-eval-date-input`(기준일, 생략 시 오늘)
- 평가금액·기준일 둘 다 없으면 저장 거부(`"❌ 평가금액과 기준일을 모두 입력하세요."`)

### `ria` — RIA 매입금액(투자금) 수동 입력
- 모달: `openRiaModal()`, 적용: `applyRiaModal()`
- 입력: `#ria-invest-input`(매입금액, 원), `#ria-date-input`(기준일, 생략 시 오늘)
- 모달이 열리면 환율 API를 자동 조회해 매입금액을 자동 계산·덮어쓰므로, `fill.js`는 그 조회가
  끝날 때까지(약 1.5초) 기다린 뒤 지정한 값으로 다시 덮어쓴다.
- ⚠️ 여기서 저장되는 값은 **매입금액(투자금)**이지 평가금액이 아니다(`ria.investVal`).
  RIA의 평가금액(`ria.val`)은 이 모달로는 바뀌지 않는다(코드상 투자금만 갱신).
