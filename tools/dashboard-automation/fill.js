#!/usr/bin/env node
// DASHBOARD-AUTOMATION-001
// 스크린샷/대화로 받은 계좌 현황을 라이브 대시보드(https://jungukeu-ctrl.github.io/MyAssetDashBD/)에
// Playwright로 직접 로그인해 기존 입력 모달을 통해 입력·저장하는 재사용 스크립트.
// 사용법/스키마는 README.md, input-schema.md 참고. 대시보드 코드(index.html/js/*.js)는 건드리지 않는다.
'use strict';

const path = require('path');
const fs = require('fs');

const DEFAULT_URL = 'https://jungukeu-ctrl.github.io/MyAssetDashBD/';
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

// type → 기존 js/modal.js 함수·엘리먼트 라우팅 (코드로 직접 확인한 값)
const ROUTES = {
  toss_snapshot: {
    open: 'openJsonPasteModal',
    textarea: '#json-paste-area',
    log: '#ai-log',
    applyBtn: '#ai-apply-btn',
  },
  kiwoom_snapshot: {
    open: 'openKiwoomPasteModal',
    textarea: '#kiwoom-paste-area',
    log: '#kiwoom-log',
    applyBtn: '#kiwoom-apply-btn',
  },
  pension_snapshot: {
    open: 'openPensionPasteModal',
    textarea: '#pension-paste-area',
    log: '#pension-log',
    applyBtn: '#pension-apply-btn',
  },
  kiwoom_transfer: {
    open: 'openKiwoomTransferModal',
    textarea: '#transfer-paste-area',
    log: '#transfer-log',
    applyBtn: '#transfer-apply-btn',
    acctSelect: '#transfer-acct-select', // account_name/transactions 원본 포맷일 때만 필요
  },
  isa_transactions: {
    open: 'openIsaModal',
    textarea: '#isa-paste-area',
    log: '#isa-log',
    applyBtn: '#isa-apply-btn',
  },
};

// --field 범용 모드: ISA/RIA 숫자 직접 입력 모달 (코드로 직접 확인한 값)
const FIELD_TARGETS = {
  'isa-eval': {
    open: 'openIsaEvalModal',
    valueInput: '#isa-eval-val-input',
    dateInput: '#isa-eval-date-input',
    apply: 'applyIsaEvalModal',
  },
  ria: {
    open: 'openRiaModal',
    valueInput: '#ria-invest-input',
    dateInput: '#ria-date-input',
    apply: 'applyRiaModal',
    settleDelayMs: 1500, // openRiaModal()이 환율 자동조회로 입력값을 덮어쓰므로 완료 대기 후 우리 값으로 재설정
  },
};

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) {
      out[key] = true;
    } else {
      out[key] = next;
      i++;
    }
  }
  return out;
}

function printUsage() {
  console.log(`사용법:
  node fill.js --type <toss_snapshot|kiwoom_snapshot|pension_snapshot|kiwoom_transfer|isa_transactions> --json '<JSON>'
  node fill.js --field <isa-eval|ria> --value <숫자> [--date YYYY-MM-DD]

공통 옵션:
  --url <URL>       대상 페이지 (기본: ${DEFAULT_URL})
  --headful         브라우저 창을 띄워서 실행 (디버깅용)

필수 환경변수 (코드/로그에 남기지 않음):
  DASH_EMAIL, DASH_PASSWORD

자세한 스키마는 input-schema.md, 계좌 매핑은 README.md 참고.`);
}

async function waitForEnabled(locator, timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (await locator.isEnabled()) return true;
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}

async function waitForSaved(page, timeoutMs = 10000) {
  const status = page.locator('#gas-sync-status');
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const text = await status.textContent().catch(() => '');
    if (text && text.includes('저장됨')) return;
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('저장 상태("☁ 저장됨") 확인 실패 — 네트워크 또는 저장 오류 가능성 (상단 상태 텍스트 확인 필요)');
}

async function takeScreenshot(page, label) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(SCREENSHOT_DIR, `${label}-${ts}.png`);
  await page.screenshot({ path: file, fullPage: true });
  return file;
}

async function login(page, email, password) {
  const emailInput = page.locator('#login-email');
  await emailInput.waitFor({ state: 'visible', timeout: 15000 });
  await emailInput.fill(email);
  await page.locator('#login-pw').fill(password);
  await page.locator('#login-btn').click();
  try {
    await page.locator('#login-overlay').waitFor({ state: 'hidden', timeout: 15000 });
  } catch {
    const errText = await page.locator('#login-error').textContent().catch(() => null);
    throw new Error(`로그인 실패${errText ? ': ' + errText.trim() : ' (사유 확인 불가)'}`);
  }
  // 로그인 직후(_hideLoginOverlay_)와 Firebase 데이터 로딩 완료(init→_initCore에서 kiData/state 설정)
  // 사이에는 시간차가 있다. 이 틈에 모달을 조작하면 신규 월 항목이 전월 invest[]를 이어받지
  // 못하고 0으로 초기화되는 사고가 난다(2026-12-13 실데이터 사고로 확인). 데이터 로딩까지 대기.
  try {
    await page.waitForFunction(
      () => typeof kiData !== 'undefined' && kiData && Array.isArray(kiData.combined) && kiData.combined.length > 0
        && typeof state !== 'undefined' && state && Object.keys(state).length > 0,
      { timeout: 20000 }
    );
  } catch {
    throw new Error('로그인 후 데이터(kiData/state) 로딩 확인 실패 — 20초 내에 초기화되지 않음. 운영 데이터 변경 위험이 있어 중단합니다.');
  }
}

async function fillJsonModal(page, type, jsonStr) {
  const route = ROUTES[type];
  let payload;
  try {
    payload = JSON.parse(jsonStr);
  } catch (e) {
    throw new Error(`--json 값이 올바른 JSON이 아닙니다: ${e.message}`);
  }

  await page.evaluate((fnName) => window[fnName](), route.open);

  const textarea = page.locator(route.textarea);
  await textarea.waitFor({ state: 'visible', timeout: 10000 });
  await textarea.fill(jsonStr);

  if (route.acctSelect && Array.isArray(payload.transactions)) {
    // kiwoom_transfer 원본 포맷(account_name/transactions)은 파싱 후 계좌를 한 번 더 선택해야
    // 미리보기·적용 버튼이 활성화된다 (parseKiwoomTransferPaste() 확인됨).
    const acct = payload.account_name;
    if (!acct) throw new Error('kiwoom_transfer 원본 포맷에는 account_name 필드가 필요합니다');
    await page.locator(route.acctSelect).selectOption(acct);
  }

  const applyBtn = page.locator(route.applyBtn);
  await applyBtn.waitFor({ state: 'visible', timeout: 10000 });
  const enabled = await waitForEnabled(applyBtn, 8000);
  if (!enabled) {
    const logText = await page.locator(route.log).textContent().catch(() => null);
    throw new Error(`파싱 실패 또는 적용 버튼이 비활성 상태입니다 (모달 로그: ${logText ? logText.trim() : '없음'})`);
  }

  await applyBtn.click();
  return `${type} 적용 완료`;
}

async function fillField(page, fieldKey, value, date) {
  const target = FIELD_TARGETS[fieldKey];
  const numValue = Number(value);
  if (!Number.isFinite(numValue)) throw new Error('--value는 숫자여야 합니다');

  await page.evaluate((fnName) => window[fnName](), target.open);
  if (target.settleDelayMs) await page.waitForTimeout(target.settleDelayMs);

  await page.locator(target.valueInput).fill(String(numValue));
  if (target.dateInput) {
    const d = date || new Date().toISOString().slice(0, 10);
    await page.locator(target.dateInput).fill(d);
  } else if (date) {
    throw new Error(`--field ${fieldKey}는 날짜 입력 필드가 없습니다`);
  }

  await page.evaluate((fnName) => window[fnName](), target.apply);
  return `${fieldKey} = ${numValue.toLocaleString('ko-KR')}원 적용 완료`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || (!args.type && !args.field)) {
    printUsage();
    process.exit(args.help ? 0 : 1);
  }

  const email = process.env.DASH_EMAIL;
  const password = process.env.DASH_PASSWORD;
  if (!email || !password) {
    console.error('DASH_EMAIL / DASH_PASSWORD 환경변수가 필요합니다. (값은 코드/로그에 남기지 않습니다)');
    process.exit(1);
  }

  let run;
  if (args.type) {
    if (!ROUTES[args.type]) {
      console.error(`알 수 없는 --type: ${args.type} (가능한 값: ${Object.keys(ROUTES).join(', ')})`);
      process.exit(1);
    }
    if (!args.json || args.json === true) {
      console.error('--type 사용 시 --json \'<JSON 문자열>\'이 필요합니다.');
      process.exit(1);
    }
    run = () => fillJsonModal(page, args.type, args.json);
  } else {
    if (!FIELD_TARGETS[args.field]) {
      console.error(`알 수 없는 --field: ${args.field} (가능한 값: ${Object.keys(FIELD_TARGETS).join(', ')})`);
      process.exit(1);
    }
    if (!args.value || args.value === true) {
      console.error('--field 사용 시 --value <숫자>가 필요합니다.');
      process.exit(1);
    }
    run = () => fillField(page, args.field, args.value, args.date);
  }

  const { chromium } = require('playwright');
  const browser = await chromium.launch({ headless: !args.headful });
  const page = await browser.newPage();
  const url = args.url || process.env.DASH_URL || DEFAULT_URL;

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await login(page, email, password);

    const label = await run();
    await waitForSaved(page);

    const shot = await takeScreenshot(page, 'ok');
    console.log(`✅ ${label}`);
    console.log(`스크린샷: ${shot}`);
  } catch (err) {
    const shot = await takeScreenshot(page, 'error').catch(() => null);
    console.error(`❌ 실패: ${err.message}`);
    if (shot) console.error(`에러 스크린샷: ${shot}`);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main();
