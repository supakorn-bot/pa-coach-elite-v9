# PA Coach ELITE v13.0.0

Price Action Scenario Engine สำหรับ Swing Trader

## Core Engines

- `core/marketStructure.js` — Timeframe mapping และ HTF Context validation
- `core/scenarioEngine.js` — Pullback / Breakout + Retest / Reversal
- `core/decisionEngine.js` — WAIT / READY / INVALID
- `core/riskManager.js` — Risk/Reward validation

## Safe Git workflow

```bash
git checkout -b v13-refactor
git add .
git commit -m "feat: PA Coach ELITE v13 scenario engine"
git push -u origin v13-refactor
```

ทดสอบบน branch ก่อน merge เข้า `main`
