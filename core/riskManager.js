(function (global) {
  'use strict';

  function toNumber(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }

  function calculateRR(entryValue, slValue, targetValues) {
    const entry = toNumber(entryValue);
    const sl = toNumber(slValue);
    const targets = (targetValues || []).map(toNumber).filter(n => n !== null && n > 0);
    if (entry === null || sl === null || entry === sl || !targets.length) {
      return { rr: 0, valid: false, risk: 0 };
    }
    const risk = Math.abs(entry - sl);
    const rr = Math.max(...targets.map(tp => Math.abs(tp - entry) / risk));
    return { rr, valid: rr >= 2, risk };
  }

  global.PARiskManager = { calculateRR };
})(window);
