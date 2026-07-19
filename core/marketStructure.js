(function (global) {
  'use strict';

  const STYLE_MAP = {
    SWING: { bias: 'D1', setup: 'H4', trigger: 'M15', label: 'Swing: D1 → H4 → M15' },
    DAYTRADE: { bias: 'H4', setup: 'H1', trigger: 'M5', label: 'Day Trade: H4 → H1 → M5' },
    FAST: { bias: 'H1', setup: 'M15', trigger: 'M1', label: 'Fast: H1 → M15 → M1' }
  };

  function marketBySymbol(symbol) {
    if (symbol === 'XAUUSD') return 'Gold';
    if (symbol === 'ETHUSD' || symbol === 'BTCUSD') return 'Crypto';
    return 'Forex';
  }

  function validateContext(input) {
    const direction = input.direction || 'WAIT';
    const trend = input.htfTrend || 'NEUTRAL';
    const location = input.htfLocation || 'MIDDLE';
    const confirmed = input.htfConfirmation === true;

    if (direction === 'WAIT') {
      return { state: 'WAIT', reason: 'ยังไม่ได้เลือกทิศทาง BUY หรือ SELL' };
    }
    if (direction === 'BUY' && trend === 'BEARISH') {
      return { state: 'INVALID', reason: 'BUY สวนแนวโน้ม Higher Timeframe ขาลง' };
    }
    if (direction === 'SELL' && trend === 'BULLISH') {
      return { state: 'INVALID', reason: 'SELL สวนแนวโน้ม Higher Timeframe ขาขึ้น' };
    }
    if (direction === 'BUY' && location === 'SUPPLY') {
      return { state: 'INVALID', reason: 'ห้าม BUY ใต้/ภายใน HTF Supply' };
    }
    if (direction === 'SELL' && location === 'DEMAND') {
      return { state: 'INVALID', reason: 'ห้าม SELL เหนือ/ภายใน HTF Demand' };
    }
    if (location === 'MIDDLE') {
      return { state: 'WAIT', reason: 'ราคาอยู่กลาง Range — รอ Location ที่ได้เปรียบ' };
    }
    if (!confirmed) {
      return { state: 'WAIT', reason: 'Higher Timeframe ยังไม่ยืนยันบริบท' };
    }
    return { state: 'VALID', reason: 'Higher Timeframe Context ผ่าน' };
  }

  global.PAMarketStructure = { STYLE_MAP, marketBySymbol, validateContext };
})(window);
