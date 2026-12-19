// ═══════════════════════════════════════════
//  ★ Firebase 동기화 + 이메일/비밀번호 인증
//  저장: PATCH https://<db>/asset-data.json
//  읽기: GET   https://<db>/asset-data.json
//  인증: Firebase Auth REST API → ?auth=<idToken>
//  UI  : 로그인 오버레이 & 로그아웃 버튼을 JS로 동적 주입
// ═══════════════════════════════════════════

// ─── Auth 상수 ───────────────────────────────────────────────────
const _AUTH_URL    = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + FIREBASE_API_KEY;
const _REFRESH_URL = 'https://securetoken.googleapis.com/v1/token?key=' + FIREBASE_API_KEY;
const _LS_TOKEN    = 'fb_id_token';
const _LS_REFRESH  = 'fb_refresh_token';
const _LS_EXPIRY   = 'fb_token_expiry';

let _onAuthReady_ = null;

// ─── 로그인 오버레이 + 로그아웃 버튼 DOM 주입 ───────────────────
function _injectAuthUI_() {
  // 로그인 오버레이
  const overlay = document.createElement('div');
  overlay.id = 'login-overlay';
  overlay.style.cssText = [
    'display:flex', 'position:fixed', 'inset:0',
    'background:#0f1117', 'z-index:9999',
    'align-items:center', 'justify-content:center',
  ].join(';');
  overlay.innerHTML = `
    <div style="background:#1a1d27;border:1px solid #2a2d3a;border-radius:16px;
                padding:36px;width:360px;max-width:92vw;text-align:center">
      <div style="font-size:20px;font-weight:500;color:#e8eaf0;margin-bottom:4px">My Asset Board</div>
      <div style="font-size:12px;color:#6b7280;margin-bottom:28px">로그인하여 계속하세요</div>
      <div style="margin-bottom:12px;text-align:left">
        <label style="font-size:11px;color:#6b7280;display:block;margin-bottom:5px">이메일</label>
        <input type="email" id="login-email" autocomplete="email" placeholder="example@email.com"
          style="width:100%;background:#0f1117;border:1px solid #2a2d3a;color:#e8eaf0;
                 padding:10px 14px;border-radius:8px;font-size:14px;outline:none;box-sizing:border-box"
          onkeydown="if(event.key==='Enter')document.getElementById('login-pw').focus()">
      </div>
      <div style="margin-bottom:20px;text-align:left">
        <label style="font-size:11px;color:#6b7280;display:block;margin-bottom:5px">비밀번호</label>
        <input type="password" id="login-pw" autocomplete="current-password"
          style="width:100%;background:#0f1117;border:1px solid #2a2d3a;color:#e8eaf0;
                 padding:10px 14px;border-radius:8px;font-size:14px;outline:none;box-sizing:border-box"
          onkeydown="if(event.key==='Enter')doLogin()">
      </div>
      <div id="login-error"
           style="display:none;font-size:12px;color:#ff6b6b;margin-bottom:14px;text-align:left"></div>
      <button onclick="doLogin()" id="login-btn"
        style="width:100%;background:#c9a84c;color:#0f1117;border:none;padding:12px;
               border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;
               font-family:'Noto Sans KR',sans-serif">
        로그인
      </button>
    </div>`;
  document.body.insertBefore(overlay, document.body.firstChild);

  // 로그아웃 버튼 — 수동 동기화 버튼 옆에 삽입
  const syncBtn = document.getElementById('manual-sync-btn');
  if (syncBtn && syncBtn.parentNode) {
    const logoutBtn = document.createElement('button');
    logoutBtn.title = '로그아웃';
    logoutBtn.textContent = '⎋ 로그아웃';
    logoutBtn.style.cssText = [
      'background:none', 'border:1px solid var(--border)', 'color:var(--text3)',
      'padding:3px 10px', 'border-radius:6px', 'cursor:pointer',
      "font-size:10px", "font-family:'Noto Sans KR',sans-serif", 'white-space:nowrap',
    ].join(';');
    logoutBtn.onclick = doLogout;

    // sync 버튼과 logout 버튼을 flex 행으로 감싸기
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'display:flex;gap:6px';
    syncBtn.parentNode.insertBefore(wrapper, syncBtn);
    wrapper.appendChild(syncBtn);
    wrapper.appendChild(logoutBtn);
  }
}

// ─── 토큰 저장 ───────────────────────────────────────────────────
function _saveTokens_(idToken, refreshToken, expiresIn) {
  localStorage.setItem(_LS_TOKEN,   idToken);
  localStorage.setItem(_LS_REFRESH, refreshToken);
  localStorage.setItem(_LS_EXPIRY,  String(Date.now() + (Number(expiresIn) - 60) * 1000));
}

// ─── 토큰 갱신 ───────────────────────────────────────────────────
async function _refreshIdToken_() {
  const rt = localStorage.getItem(_LS_REFRESH);
  if (!rt) throw new Error('no_refresh_token');
  const res = await fetch(_REFRESH_URL, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ grant_type: 'refresh_token', refresh_token: rt }),
  });
  if (!res.ok) throw new Error('refresh_failed');
  const d = await res.json();
  _saveTokens_(d.id_token, d.refresh_token, d.expires_in);
  return d.id_token;
}

// ─── 유효 토큰 반환 (만료 시 자동 갱신) ─────────────────────────
async function _getValidToken_() {
  const token  = localStorage.getItem(_LS_TOKEN);
  const expiry = Number(localStorage.getItem(_LS_EXPIRY) || '0');
  if (token && Date.now() < expiry) return token;
  return _refreshIdToken_();
}

// ─── 로그인 버튼 핸들러 ──────────────────────────────────────────
async function doLogin() {
  const email = (document.getElementById('login-email') || {}).value || '';
  const pw    = (document.getElementById('login-pw')    || {}).value || '';
  const btn   = document.getElementById('login-btn');
  const errEl = document.getElementById('login-error');
  if (!email || !pw) { _showLoginError_('이메일과 비밀번호를 입력하세요.'); return; }
  if (btn)   { btn.textContent = '로그인 중...'; btn.disabled = true; }
  if (errEl) errEl.style.display = 'none';
  try {
    const res = await fetch(_AUTH_URL, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password: pw, returnSecureToken: true }),
    });
    const data = await res.json();
    if (!res.ok) {
      const code = (data.error && data.error.message) || '';
      throw new Error(
        (code === 'INVALID_LOGIN_CREDENTIALS' || code === 'EMAIL_NOT_FOUND' || code === 'INVALID_PASSWORD')
          ? '이메일 또는 비밀번호가 올바르지 않습니다.'
          : '로그인 실패: ' + (code || res.status)
      );
    }
    _saveTokens_(data.idToken, data.refreshToken, data.expiresIn);
    _hideLoginOverlay_();
    if (_onAuthReady_) _onAuthReady_();
  } catch (err) {
    _showLoginError_(err.message);
  } finally {
    if (btn) { btn.textContent = '로그인'; btn.disabled = false; }
  }
}

// ─── 로그아웃 ────────────────────────────────────────────────────
function doLogout() {
  localStorage.removeItem(_LS_TOKEN);
  localStorage.removeItem(_LS_REFRESH);
  localStorage.removeItem(_LS_EXPIRY);
  _showLoginOverlay_();
}

// ─── 오버레이 표시/숨김 ──────────────────────────────────────────
function _showLoginOverlay_() {
  const el = document.getElementById('login-overlay');
  if (el) el.style.display = 'flex';
}

function _hideLoginOverlay_() {
  const el = document.getElementById('login-overlay');
  if (el) el.style.display = 'none';
}

function _showLoginError_(msg) {
  const el = document.getElementById('login-error');
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

// ─── 앱 초기화 진입점 (init.js에서 호출) ─────────────────────────
async function checkAndInitAuth_(callback) {
  _onAuthReady_ = callback;
  _injectAuthUI_();          // 오버레이 & 로그아웃 버튼 삽입
  try {
    await _getValidToken_(); // 저장된 토큰 유효하면 바로 통과
    _hideLoginOverlay_();
    callback();
  } catch {
    _showLoginOverlay_();    // 토큰 없음/만료 → 로그인 화면
  }
}

// ═══════════════════════════════════════════
//  ★ Firebase DB
// ═══════════════════════════════════════════
let _fbSyncTimer = null;

function _fbUrl() {
  return (typeof FIREBASE_URL !== 'undefined') && FIREBASE_URL &&
         FIREBASE_URL !== 'YOUR_FIREBASE_URL'
    ? FIREBASE_URL.replace(/\/$/, '') + '/asset-data.json'
    : null;
}

function _fbBackupUrl(dateKey) {
  return (typeof FIREBASE_URL !== 'undefined') && FIREBASE_URL &&
         FIREBASE_URL !== 'YOUR_FIREBASE_URL'
    ? FIREBASE_URL.replace(/\/$/, '') + '/asset-data-backups' + (dateKey ? '/' + dateKey : '') + '.json'
    : null;
}

function _syncStatus(msg, color) {
  const el = document.getElementById('gas-sync-status');
  if (!el) return;
  el.textContent = msg;
  el.style.color = color || 'var(--teal)';
  if (msg) setTimeout(() => { el.textContent = ''; }, 4000);
}

function scheduleGasSync_() {
  clearTimeout(_fbSyncTimer);
  _fbSyncTimer = setTimeout(pushToGAS_, 2000);
}

// ── 스마트 병합 (per-key date 비교) ──────────────────────────────
function mergeGasData_(remote) {
  var changed = false;

  var localState = {};
  try { localState = JSON.parse(localStorage.getItem('asset-dashboard-v3') || '{}'); } catch(e) {}
  var remoteState = remote.state || {};
  var mergedState = Object.assign({}, localState);
  Object.keys(remoteState).forEach(function(key) {
    var rv = remoteState[key];
    var lv = localState[key];
    if (!lv) { mergedState[key] = rv; changed = true; return; }
    var rd = (rv && rv.date) ? rv.date : '';
    var ld = (lv && lv.date) ? lv.date : '';
    if (rd > ld) { mergedState[key] = rv; changed = true; }
  });
  if (changed) localStorage.setItem('asset-dashboard-v3', JSON.stringify(mergedState));

  var localKi = null;
  try { localKi = JSON.parse(localStorage.getItem('kiwoom-data') || 'null'); } catch(e) {}
  var remoteKi = remote.kiwoom;
  var kiChanged = false;
  var finalCombined    = null;
  var finalTossHistory = null;

  // ── combined 배열 병합 (기존 로직 유지) ──
  if (remoteKi && remoteKi.combined) {
    var base = (localKi && localKi.combined) ? localKi.combined : [];
    var monthMap = {};
    base.forEach(function(row) { monthMap[row.month] = row; });
    var combinedChanged = false;
    remoteKi.combined.forEach(function(rrow) {
      var lrow = monthMap[rrow.month];
      if (!lrow) { monthMap[rrow.month] = rrow; combinedChanged = true; return; }
      if ((rrow.date || '') >= (lrow.date || '')) { monthMap[rrow.month] = rrow; combinedChanged = true; }
    });
    if (combinedChanged) {
      finalCombined = Object.keys(monthMap).sort().map(function(m) { return monthMap[m]; });
      kiChanged = true;
    }
  }

  // ── tossHistory 병합 (local/remote 중 더 큰 값 채택) ──
  // CHART-MOBILE-001: 기존엔 local에 해당 월 키가 있으면 절대 덮어쓰지 않아,
  // 한 기기가 과거에 캐시해둔 작은(오래된) 값이 Firebase가 이후 정정한 값보다
  // 영구히 우선돼 그 기기에서만 수익률(%) 계산이 어긋나는 문제가 있었음.
  // 두 값 중 큰 쪽을 채택(기존 "로컬 미반영 입력 보호" 의도 유지 + 정정값 반영).
  if (remoteKi && remoteKi.tossHistory) {
    var localTh  = (localKi && localKi.tossHistory) ? localKi.tossHistory : {};
    var remoteTh = remoteKi.tossHistory;
    var thChanged = false;
    var mergedTh  = {};
    Object.keys(localTh).forEach(function(k) {
      mergedTh[k] = Object.assign({}, localTh[k]);
    });
    Object.keys(remoteTh).forEach(function(k) {
      if (!mergedTh[k]) mergedTh[k] = {};
      Object.keys(remoteTh[k]).forEach(function(ym) {
        var rv = remoteTh[k][ym];
        var lv = mergedTh[k][ym];
        if (!(ym in mergedTh[k]) || rv > lv) {
          mergedTh[k][ym] = rv;
          thChanged = true;
        }
      });
    });
    if (thChanged) { finalTossHistory = mergedTh; kiChanged = true; }
  }

  // ── 변경사항 있으면 localStorage 업데이트 ──
  if (kiChanged) {
    var kiBase = localKi || remoteKi || {};
    var newKi  = Object.assign({}, kiBase);
    if (finalCombined)    newKi.combined    = finalCombined;
    if (finalTossHistory) newKi.tossHistory = finalTossHistory;
    localStorage.setItem('kiwoom-data', JSON.stringify(newKi));
    changed = true;
  }

  var localTs  = localStorage.getItem('asset-dashboard-ts') || '0';
  var remoteTs = remote.exportedAt || '0';
  if (remoteTs > localTs) {
    if (remote.todos) localStorage.setItem('asset-todos', JSON.stringify(remote.todos));
    if (remote.goal)  localStorage.setItem('asset-goal',  JSON.stringify(remote.goal));
    localStorage.setItem('asset-dashboard-ts', remoteTs);
    changed = true;
  }

  return changed;
}

function _todayBackupKey_() {
  return new Date().toISOString().slice(0, 10);
}

async function _backupAssetDataBeforePatch_(token) {
  var backupUrl = _fbBackupUrl(_todayBackupKey_());
  if (!backupUrl) return;
  try {
    var remoteData = await fetchFromFirebase_();
    if (remoteData === null) return;
    var res = await fetch(backupUrl + '?auth=' + encodeURIComponent(token), {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(remoteData),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
  } catch (err) {
    console.warn('Firebase 백업 스냅샷 실패(저장은 계속 진행):', err.message);
  }
}

async function _pruneOldAssetDataBackups_(token) {
  if (Math.random() >= 0.1) return;
  var backupRootUrl = _fbBackupUrl();
  if (!backupRootUrl) return;
  try {
    var res = await fetch(backupRootUrl + '?auth=' + encodeURIComponent(token));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    var backups = await res.json();
    if (!backups || typeof backups !== 'object') return;

    var cutoff = new Date();
    cutoff.setUTCHours(0, 0, 0, 0);
    cutoff.setUTCDate(cutoff.getUTCDate() - 30);

    var deletes = {};
    Object.keys(backups).forEach(function(key) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return;
      var keyDate = new Date(key + 'T00:00:00Z');
      if (!Number.isFinite(keyDate.getTime())) return;
      if (keyDate < cutoff) deletes[key] = null;
    });
    if (!Object.keys(deletes).length) return;

    var patchRes = await fetch(backupRootUrl + '?auth=' + encodeURIComponent(token), {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(deletes),
    });
    if (!patchRes.ok) throw new Error('HTTP ' + patchRes.status);
  } catch (err) {
    console.warn('Firebase 백업 정리 실패:', err.message);
  }
}

// ── 저장 (토큰 포함) ─────────────────────────────────────────────
async function pushToGAS_() {
  var url = _fbUrl();
  if (!url) return;
  var token;
  try { token = await _getValidToken_(); }
  catch { _syncStatus('⚠ 세션 만료', 'var(--orange)'); doLogout(); return; }

  var ts = new Date().toISOString();
  var payload = {
    version:    1,
    state:      JSON.parse(localStorage.getItem('asset-dashboard-v3') || 'null'),
    todos:      JSON.parse(localStorage.getItem('asset-todos')        || 'null'),
    goal:       JSON.parse(localStorage.getItem('asset-goal')         || 'null'),
    kiwoom:     JSON.parse(localStorage.getItem('kiwoom-data')        || 'null'),
    exportedAt: ts,
  };
  localStorage.setItem('asset-dashboard-ts', ts);
  _syncStatus('☁ 저장 중...', 'var(--text3)');

  await _backupAssetDataBeforePatch_(token);
  _pruneOldAssetDataBackups_(token);

  fetch(url + '?auth=' + encodeURIComponent(token), {
    method:  'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  })
  .then(function(res) {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    _syncStatus('☁ 저장됨', 'var(--teal)');
  })
  .catch(function(err) {
    console.warn('Firebase 저장 실패:', err.message);
    _syncStatus('⚠ 저장 실패', 'var(--orange)');
  });
}

// ── 읽기 (토큰 포함) ─────────────────────────────────────────────
async function fetchFromFirebase_() {
  var url = _fbUrl();
  if (!url) return null;
  var token;
  try { token = await _getValidToken_(); }
  catch { return null; }
  const res = await fetch(url + '?auth=' + encodeURIComponent(token));
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

// ═══════════════════════════════════════════
//  ★ 상추 매매 — Firebase (독립 노드)
//  경로: asset-data/sangchu (기존 asset-data와 분리)
// ═══════════════════════════════════════════
function _fbSangchuUrl() {
  return (typeof FIREBASE_URL !== 'undefined') && FIREBASE_URL &&
         FIREBASE_URL !== 'YOUR_FIREBASE_URL'
    ? FIREBASE_URL.replace(/\/$/, '') + '/asset-data/sangchu.json'
    : null;
}

async function fetchSangchuData_() {
  var url = _fbSangchuUrl();
  if (!url) return null;
  var token;
  try { token = await _getValidToken_(); } catch { return null; }
  const res = await fetch(url + '?auth=' + encodeURIComponent(token));
  if (!res.ok) return null;
  return res.json();
}

async function saveSangchuData_(data) {
  var url = _fbSangchuUrl();
  if (!url) return;
  var token;
  try { token = await _getValidToken_(); } catch { return; }
  fetch(url + '?auth=' + encodeURIComponent(token), {
    method:  'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  }).catch(function(err) {
    console.warn('상추 저장 실패:', err.message);
  });
}

// ═══════════════════════════════════════════
//  ★ 오빌 손실상쇄 추적 — Firebase (독립 노드)
//  경로: asset-data/obilTracer
// ═══════════════════════════════════════════
function _fbObilTracerUrl() {
  return (typeof FIREBASE_URL !== 'undefined') && FIREBASE_URL &&
         FIREBASE_URL !== 'YOUR_FIREBASE_URL'
    ? FIREBASE_URL.replace(/\/$/, '') + '/asset-data/obilTracer.json'
    : null;
}

async function fetchObilTracerData_() {
  var url = _fbObilTracerUrl();
  if (!url) return null;
  var token;
  try { token = await _getValidToken_(); } catch { return null; }
  const res = await fetch(url + '?auth=' + encodeURIComponent(token));
  if (!res.ok) return null;
  return res.json();
}

async function saveObilTracerData_(data) {
  var url = _fbObilTracerUrl();
  if (!url) return;
  var token;
  try { token = await _getValidToken_(); } catch { return; }
  fetch(url + '?auth=' + encodeURIComponent(token), {
    method:  'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  }).catch(function(err) {
    console.warn('오빌Tracer 저장 실패:', err.message);
  });
}

// ── 수동 동기화 버튼 ──────────────────────────────────────────────
function manualSync() {
  var url = _fbUrl();
  if (!url) { alert('FIREBASE_URL이 설정되지 않았습니다.'); return; }
  var btn = document.getElementById('manual-sync-btn');
  if (btn) { btn.textContent = '⏳ 연결 중...'; btn.disabled = true; }
  _syncStatus('☁ 동기화 중...', 'var(--text3)');

  fetchFromFirebase_()
    .then(function(data) {
      if (!data) { _syncStatus('☁ 데이터 없음', 'var(--text3)'); return; }
      var changed = mergeGasData_(data);
      state  = JSON.parse(localStorage.getItem('asset-dashboard-v3') || '{}');
      kiData = JSON.parse(localStorage.getItem('kiwoom-data') || 'null');
      renderAll();
      if (changed) {
        _syncStatus('☁ 동기화됨 ✓', 'var(--teal)');
        setTimeout(pushToGAS_, 500);
      } else {
        _syncStatus('☁ 이미 최신', 'var(--teal)');
      }
    })
    .catch(function(err) {
      console.warn('동기화 실패:', err.message);
      _syncStatus('⚠ 연결 실패', 'var(--orange)');
    })
    .finally(function() {
      if (btn) { btn.textContent = '☁ 동기화'; btn.disabled = false; }
    });
}
