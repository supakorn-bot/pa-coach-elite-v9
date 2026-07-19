(function (global) {
  'use strict';

  function evaluate(input) {
    if (input.fomoBlocked) {
      return { status: 'INVALID', allowed: false, title: "DON'T CHASE", reason: input.fomoMessage };
    }
    if (input.context.state === 'INVALID') {
      return { status: 'INVALID', allowed: false, title: 'INVALID SETUP', reason: input.context.reason };
    }
    if (input.context.state !== 'VALID') {
      return { status: 'WAIT', allowed: false, title: 'WAIT', reason: input.context.reason };
    }
    if (!input.scenario.ready) {
      return {
        status: 'WAIT', allowed: false, title: 'WAIT',
        reason: 'Scenario ยังไม่ครบ: ' + (input.missingLabels || input.scenario.missing || []).join(', ')
      };
    }
    if (input.score < 80) {
      return { status: 'WAIT', allowed: false, title: 'WAIT', reason: 'Setup Score ต่ำกว่า 80' };
    }
    if (!input.newsOk) {
      return { status: 'WAIT', allowed: false, title: 'WAIT NEWS', reason: 'มีข่าวแรงหรือยังไม่ได้ตรวจข่าว' };
    }
    if (!input.emotionOk) {
      return { status: 'INVALID', allowed: false, title: 'LOCK EMOTION', reason: 'อารมณ์ไม่พร้อม: ห้าม FOMO / ห้ามแก้แค้นตลาด' };
    }
    return {
      status: 'READY', allowed: true, title: 'READY TO EXECUTE',
      reason: input.scenario.label + ' ผ่านครบ — เข้าเฉพาะราคาตามแผน'
    };
  }

  global.PADecisionEngine = { evaluate };
})(window);
