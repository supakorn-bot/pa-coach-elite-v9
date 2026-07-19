(function (global) {
  'use strict';

  const SCENARIOS = {
    PULLBACK: {
      label: 'Pullback',
      flow: 'Bias → HTF Location → Sweep → Zone → Trigger → Entry',
      required: ['cBias', 'cSweepHTF', 'cZone', 'cTrigger', 'cRR']
    },
    BREAKOUT_RETEST: {
      label: 'Breakout + Retest',
      flow: 'Bias → BOS → Retest Zone → Trigger → Entry',
      required: ['cBias', 'cBosHTF', 'cBosSetup', 'cZone', 'cTrigger', 'cRR']
    },
    REVERSAL: {
      label: 'Reversal',
      flow: 'HTF Location → Liquidity Sweep → CHOCH/BOS → Retest → Trigger',
      required: ['cSweepHTF', 'cBosHTF', 'cBosSetup', 'cTrigger', 'cRR']
    }
  };

  function evaluate(type, checks) {
    const scenario = SCENARIOS[type] || SCENARIOS.PULLBACK;
    const missing = scenario.required.filter(id => !checks[id]);
    return {
      type: type in SCENARIOS ? type : 'PULLBACK',
      label: scenario.label,
      flow: scenario.flow,
      ready: missing.length === 0,
      missing
    };
  }

  global.PAScenarioEngine = { SCENARIOS, evaluate };
})(window);
