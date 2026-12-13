#!/usr/bin/env node
// DASHBOARD-AUTOMATION-001 (조회 전용 추가 기능)
// 라이브 대시보드에 로그인해 현재 Firebase에 저장된 값을 읽기만 한다. 저장/변경 없음.
// 사용법은 README.md 참고. 대시보드 코드(index.html/js/*.js)는 건드리지 않는다.
'use strict';

const path = require('path');
const fs = require('fs');

const DEFAULT_URL = 'https://jungukeu-ctrl.github.io/MyAssetDashBD/';
const SCREENSHOT_DIR = path.join(__dirname, 'screenshots');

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
  node read.js [--out <파일경로>] [--url <URL>] [--headful]

필수 환경변수 (코드/로그에 남기지 않음):
  DASH_EMAIL, DASH_PASSWORD

저장/변경 없이 현재 Firebase에 저장된 값을 JSON으로 출력한다. 계좌 매핑은 README.md 참고.`);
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
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printUsage();
    process.exit(0);
  }

  const email = process.env.DASH_EMAIL;
  const password = process.env.DASH_PASSWORD;
  if (!email || !password) {
    console.error('DASH_EMAIL / DASH_PASSWORD 환경변수가 필요합니다. (값은 코드/로그에 남기지 않습니다)');
    process.exit(1);
  }

  const { chromium } = require('playwright');
  const browser = await chromium.launch({ headless: !args.headful });
  const page = await browser.newPage();
  const url = args.url || process.env.DASH_URL || DEFAULT_URL;

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await login(page, email, password);

    // 로그인 후 앱이 Firebase에서 state/kiData를 불러올 때까지 대기
    // (index.html은 classic <script>라 top-level let 변수가 window.*로 노출되지 않는다 —
    //  page.evaluate 안에서는 bare 식별자로 접근해야 한다. window.state/window.kiData는 항상 undefined)
    await page.waitForFunction(
      () => typeof state !== 'undefined' && state && Object.keys(state).length > 0,
      { timeout: 15000 }
    ).catch(() => {
      throw new Error('state 데이터를 확인할 수 없습니다 (앱 초기화 타임아웃)');
    });

    const data = await page.evaluate(() => ({
      readAt: new Date().toISOString(),
      state: (typeof state !== 'undefined') ? state : null,
      kiwoomLatest: (typeof kiData !== 'undefined' && kiData && Array.isArray(kiData.combined) && kiData.combined.length)
        ? kiData.combined[kiData.combined.length - 1]
        : null,
    }));

    const json = JSON.stringify(data, null, 2);
    console.log(json);

    if (args.out && args.out !== true) {
      fs.writeFileSync(args.out, json, 'utf8');
      console.error(`저장됨: ${args.out}`);
    }

    const shot = await takeScreenshot(page, 'read');
    console.error(`스크린샷: ${shot}`);
  } catch (err) {
    const shot = await takeScreenshot(page, 'read-error').catch(() => null);
    console.error(`❌ 실패: ${err.message}`);
    if (shot) console.error(`에러 스크린샷: ${shot}`);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main();
