/**
 * ps-age-sync.js — 자립률 카드 ↔ 연금 인출 시뮬레이터 나이 슬라이더 공유 상태 (PS-AGE-SYNC-001)
 *
 * 두 카드의 나이 슬라이더가 같은 값을 쓰도록 하는 작은 pub/sub.
 * 의존: 없음. DOM 접근 없음 (렌더링은 각 UI 모듈이 subscribe로 처리).
 */

'use strict';

const PensionAgeSync = (() => {
  const MIN = 55;
  const MAX = 100;
  const DEFAULT_AGE = 56;   // 초기·초기화 나이 (2026-12-03 사용자 지정)

  let _age = DEFAULT_AGE;
  const _subs = [];

  function _clamp(age) {
    const n = Math.round(Number(age));
    if (!isFinite(n)) return _age;
    return Math.max(MIN, Math.min(MAX, n));
  }

  function get() { return _age; }

  /** 나이 변경. 값이 같으면 구독자를 호출하지 않는다(상호 호출 루프 방지). */
  function set(age) {
    const a = _clamp(age);
    if (a === _age) return;
    _age = a;
    _subs.slice().forEach(fn => { try { fn(a); } catch (e) { console.warn('[PensionAgeSync]', e); } });
  }

  function reset() { set(DEFAULT_AGE); }

  function subscribe(fn) { if (typeof fn === 'function') _subs.push(fn); }

  return { get, set, reset, subscribe, MIN, MAX, DEFAULT_AGE };
})();
