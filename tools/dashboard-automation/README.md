# dashboard-automation (DASHBOARD-AUTOMATION-001)

스크린샷/대화로 받은 계좌 현황을 Claude Code가 Playwright로 라이브 대시보드
(`https://jungukeu-ctrl.github.io/MyAssetDashBD/`)에 직접 로그인해서, 기존에 이미 구현되어 있는
JSON 붙여넣기 모달·숫자 직접 입력 모달을 그대로 조작해 입력·저장하는(`fill.js`) 또는 현재 저장된
값만 읽어오는(`read.js`) 재사용 스크립트.

**대시보드 자체(`index.html`, `js/*.js`)는 건드리지 않는다.** 이 폴더는 기존 UI를 "사람 대신
조작"하는 신규 도구일 뿐이다.

## 사전 준비

1. Playwright: 이 리포의 Claude Code 클라우드 세션에는 사전 설치되어 있다(`require('playwright')`
   바로 동작). 다른 환경(로컬 PC 등)에서 돌릴 경우 `npm install playwright`와 브라우저
   (`npx playwright install chromium`)가 필요할 수 있다.
2. 로그인 자격증명은 **환경변수로만** 전달한다. 코드·커밋·로그 어디에도 값을 남기지 않는다.
   ```bash
   export DASH_EMAIL="..."
   export DASH_PASSWORD="..."
   ```

## 사용법 — 입력 (`fill.js`)

### 5종 JSON 모달
```bash
node tools/dashboard-automation/fill.js \
  --type pension_snapshot \
  --json '{"type":"pension_snapshot","date":"2026-12-13","accounts":[{"key":"pension-saving","balance":48500000}]}'
```

`--type` 값: `toss_snapshot` | `kiwoom_snapshot` | `pension_snapshot` | `kiwoom_transfer` | `isa_transactions`
각 스키마의 정확한 필드·유효 키 목록은 `input-schema.md` 참고(코드로 직접 확인한 값).

### 숫자 직접 입력 (ISA 평가금액 / RIA 매입금액)
```bash
node tools/dashboard-automation/fill.js --field isa-eval --value 12000000 --date 2026-12-13
node tools/dashboard-automation/fill.js --field ria --value 24000000
```

### 공통 옵션
- `--url <URL>` : 기본값은 실제 배포 주소. 다른 주소(로컬 테스트 등)로 바꿀 때 사용.
- `--headful` : 브라우저 창을 띄워서 실행(디버깅용). 기본은 headless.

### `fill.js` 동작 순서
1. 지정한 URL 접속 → `#login-email`/`#login-pw` 입력 후 `#login-btn` 클릭
2. 해당 모달의 `open*Modal()` 함수를 직접 호출(버튼 클릭이 아니라 JS 함수 호출)
3. textarea에 JSON 입력 → 기존 `parse*Paste()`가 자동 실행(oninput) → 미리보기/에러 로그 확인
4. (kiwoom_transfer 원본 포맷만) 계좌 선택 드롭다운에서 `account_name` 자동 선택
5. 적용 버튼이 활성화될 때까지 대기(최대 8초) → 클릭
6. 상단 상태 텍스트가 `"☁ 저장됨"`으로 바뀔 때까지 대기(최대 10초, 자동저장 디바운스 2초 고려)
7. 스크린샷 저장 (`tools/dashboard-automation/screenshots/`, 실 데이터 노출 방지를 위해 `.gitignore`
   처리되어 있어 커밋되지 않음)

실패 시에도 에러 스크린샷을 남기고 비정상 종료(exit code 1)한다.

## 사용법 — 조회 전용 (`read.js`)

저장/변경 없이, 로그인 후 현재 Firebase에 저장된 값(화면이 읽는 것과 같은 원본 데이터)을 JSON으로
출력한다. "클로드에 보내기(`shareToClipboard()`)" 버튼을 사람이 누르는 것 대신, Claude Code가
직접 값을 확인하고 싶을 때 쓴다.

```bash
node tools/dashboard-automation/read.js
node tools/dashboard-automation/read.js --out /tmp/dash-snapshot.json
```

- 출력: `state`(연금/ISA/RIA/토스 등 단일 값 계좌, `js/config.js`의 `state` 전역과 동일) +
  `kiwoomLatest`(가장 최근 월의 `kiData.combined` 항목, `eval[]`/`invest[]` 인덱스는 이 README의
  "계좌 매핑 표" 참고)
- 데이터를 변경하지 않으므로 운영 데이터 위험이 없다(읽기 전용).
- `--out <path>`를 주면 파일로 저장(동시에 콘솔에도 출력), 생략 시 콘솔 출력만.

## 계좌 매핑 표 (코드 확인 기준)

### 증권사별 계좌 (`js/config.js` 기준)

| 계좌 | Firebase 키 | eval/invest 인덱스 |
|------|------------|-------------------|
| 개인연금저축(삼성증권) | `pension-saving` | 3 |
| 퇴직연금 IRP 1(삼성증권) | `pension-irp1` | 7 |
| ISA(삼성증권) | `isa` | 9 |
| 해외주식(키움증권) | `kiwoom-overseas` | 0 |
| 오빌(키움증권) | `kiwoom-obil` | 1 |
| 자사주(키움증권) | `kiwoom-jasaju` | 2 |
| 별동대(키움증권) | `kiwoom-byuldong` | 4 |
| 연습(키움증권) | `kiwoom-practice` | 5 |
| 초빌(키움증권) | `kiwoom-chobil` | 6 |
| RIA(키움증권, 6598-2304) | `kiwoom-ria` / `ria` | 10 |
| 퇴직연금 IRP 2(하나투자증권) | `pension-irp2` | 8 |

### `kiwoom_transfer` 이체내역 계좌명 (`KI_TRANSFER_IDX`, RIA 제외 6개)
`해외`, `오빌`, `자사주`, `별동대`, `연습`, `초빌`

## 주의사항

- 테스트 계정이 없다. **`fill.js`는 실제 운영 데이터를 직접 변경한다.** 실행 전 반드시 사람의
  명시적 허락을 받는다(이미 CLAUDE.md §9 저위험 기준에 해당하지만, 실데이터 변경 자체는 매번 확인).
  `read.js`는 읽기 전용이라 이 제약이 없다.
- `DASH_EMAIL`/`DASH_PASSWORD`는 셸 환경변수로만 전달하고, `.env` 파일 등으로 저장하지 않는다.
- `screenshots/`는 실제 잔액이 찍힌 이미지이므로 `.gitignore`에 등록되어 있다. 임의로 git add 하지
  않는다. `read.js --out`으로 저장한 JSON도 실데이터를 담고 있으니 커밋하지 않는다.

## 스크린샷 해석 원칙 (중요, 2026-12-13 확정)

사용자가 보내는 스크린샷은 "대시보드의 어떤 입력모달 버튼이 받는 스냅샷/거래내역"인 경우가 대부분이다.
값을 임의로 해석하지 말고, 반드시 다음 순서로 확인한다:

1. 화면에 보이는 계좌명·숫자·거래내역 형태로 **어떤 입력 버튼(모달)용인지** 먼저 식별한다
   (예: 토스 "모으기" 화면 → `toss_snapshot`, 키움 "계좌별 자산" → `kiwoom_snapshot`,
   키움 "이체내역조회" → `kiwoom_transfer`, 삼성증권 거래내역 → `openPensionTransferModal`/
   `applyTransferData` 등).
2. 그 모달의 **파싱(`parse*`)·적용(`apply*`) 함수를 `js/modal.js`에서 직접 읽어** 어떤 필드가
   무엇을 의미하는지, 절대값으로 덮어쓰는지(overwrite) 아니면 누적 더하기(additive)인지,
   전월 값을 이어받는지(carry-forward) 확인한다. 추측하지 않는다.
3. 특히 **`eval[]`(평가금액)과 `invest[]`(투자원금)는 갱신 방식이 다르다**:
   - `eval[]`는 매달 새로 제출한 스냅샷 값으로만 채워지고, 전월 값을 이어받지 않는다
     (그 달에 해당 계좌 스냅샷을 안 넣으면 그 달 `eval`은 0으로 보임 — 정상 동작).
   - `invest[]`는 반대로 **전월 값을 이어받는 게 기본**이고(`_getOrCreateCombinedEntry`,
     `js/modal.js:58-77`), 오직 거래내역(이체) 계열 모달(`kiwoom_transfer`,
     `openPensionTransferModal`)을 통해서만 실제로 변경된다. `kiwoom_snapshot`(평가금액
     스냅샷) 모달은 `invest[]`를 전혀 건드리지 않는다(`applyKiwoomResult()`, `js/modal.js:184-225`).
   - `kiwoom_transfer`(원본 포맷)는 그 달 순변동을 **기존 값에 더하기만** 한다
     (`entry.invest[idx] = (entry.invest[idx]||0) + delta`, `js/modal.js:437`) — 같은 거래내역을
     두 번 넣으면 이중 계산된다(멱등 아님).
   - `openPensionTransferModal`(삼성증권종합잔고거래내역)은 첫 달부터 이후 모든 달을
     "전월 값 + 그 달 델타"로 **통째로 재계산**한다(`applyTransferData()`, `js/modal.js:754-792`) —
     같은 JSON을 다시 넣어도 결과가 같다(멱등).
4. (2026-12-13 실데이터 사고) `fill.js`가 로그인 직후 Firebase 데이터 로딩 완료를 기다리지 않고
   모달을 조작해, 신규 월 항목의 `invest[]`가 전월 값을 이어받지 못하고 0으로 초기화된 사고가
   있었다. `login()`에 데이터 로딩 대기를 추가해 재발을 막았다(이 README가 속한 커밋 참고).

## 문제 해결

| 증상 | 원인 추정 |
|------|-----------|
| `로그인 실패: ...` | 이메일/비밀번호 오류, Firebase Auth 응답 오류 |
| `파싱 실패 또는 적용 버튼이 비활성 상태입니다 (모달 로그: ...)` | JSON 형식 오류, 유효하지 않은 키/계좌명 |
| `저장 상태("☁ 저장됨") 확인 실패` | 네트워크 오류, Firebase 저장 실패(`⚠ 저장 실패` 상태 확인) |
| `kiwoom_transfer 원본 포맷에는 account_name 필드가 필요합니다` | 이체내역 JSON에 `account_name` 누락 |
| (`read.js`) `state 데이터를 확인할 수 없습니다` | 로그인 후 앱 초기화가 끝나기 전에 타임아웃 |
