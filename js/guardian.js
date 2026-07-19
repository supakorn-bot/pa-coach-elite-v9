const scoreMap={cBias:10,cSweepHTF:15,cBosHTF:20,cBosSetup:15,cZone:10,cTrigger:15,cRR:5,cNews:5,cEmotion:5};
const checkLabels={cBias:'Bias',cSweepHTF:'Sweep HTF',cBosHTF:'BOS HTF',cBosSetup:'BOS Setup TF',cZone:'Zone',cTrigger:'Trigger',cRR:'RR ≥ 2',cNews:'News Filter',cEmotion:'Emotion'};
const styleMap=window.PAMarketStructure.STYLE_MAP;

function marketBySymbol(symbol){return window.PAMarketStructure.marketBySymbol(symbol)}
function syncSymbolMarket(){if($('market')&&$('symbol'))$('market').value=marketBySymbol($('symbol').value)}
function updateTFLabels(){
  const mode=$('styleMode')?.value||'SWING';const m=styleMap[mode]||styleMap.SWING;
  if($('biasTf'))$('biasTf').value=m.bias;if($('setupTf'))$('setupTf').value=m.setup;if($('triggerTf'))$('triggerTf').value=m.trigger;
  if($('tfFlow'))$('tfFlow').textContent=m.label;
  if($('biasTfLabel'))$('biasTfLabel').textContent='Bias TF ('+m.bias+')';
  if($('setupTfLabel'))$('setupTfLabel').textContent='Setup TF ('+m.setup+')';
  if($('triggerTfLabel'))$('triggerTfLabel').textContent='Trigger TF ('+m.trigger+')';
}
function calcRR(){
  const result=window.PARiskManager.calculateRR($('entry').value,$('sl').value,['tp1','tp2','tp3'].map(id=>$(id).value));
  $('rr').value=result.rr?result.rr.toFixed(2):'';if($('cRR'))$('cRR').checked=result.valid;return result.rr;
}
function parseZone(){
  const z=String($('zone')?.value||'').replace(/,/g,'').match(/(-?\d+(?:\.\d+)?)\s*[-–]\s*(-?\d+(?:\.\d+)?)/);
  if(!z)return null;const a=Number(z[1]),b=Number(z[2]);return{low:Math.min(a,b),high:Math.max(a,b)};
}
function getFomoState(){
  const zone=parseZone();const current=Number($('currentPrice')?.value);const dir=$('direction')?.value;
  if(!zone||!Number.isFinite(current)||!dir||dir==='WAIT')return{blocked:false,msg:'FOMO Guard พร้อมทำงานเมื่อใส่ Zone และ Current Price'};
  if(current>=zone.low&&current<=zone.high)return{blocked:false,msg:'✅ ราคาอยู่ใน Zone'};
  if(dir==='BUY'&&current>zone.high)return{blocked:true,msg:"❌ DON'T CHASE: ราคาหนี Buy Zone แล้ว — ปล่อยให้มันไป"};
  if(dir==='SELL'&&current<zone.low)return{blocked:true,msg:"❌ DON'T CHASE: ราคาหลุด Sell Zone ไปแล้ว — ปล่อยให้มันไป"};
  return{blocked:false,msg:'⏳ ราคายังไม่เข้า Zone / รอให้ตลาดกลับมา'};
}
function getChecks(){return Object.keys(scoreMap).reduce((a,id)=>{a[id]=Boolean($(id)?.checked);return a},{})}
function renderScenario(scenario,decision){
  if($('scenarioName'))$('scenarioName').textContent=scenario.label;
  if($('scenarioFlow'))$('scenarioFlow').textContent=scenario.flow;
  if($('scenarioBadge')){
    $('scenarioBadge').textContent=decision.status;
    $('scenarioBadge').className='badge '+(decision.status==='READY'?'ready':decision.status==='INVALID'?'invalid':'warn');
  }
}
function evaluateGuardian(){
  updateTFLabels();syncSymbolMarket();calcRR();
  const fomo=getFomoState();if($('fomoText')){$('fomoText').textContent=fomo.msg;$('fomoText').className=fomo.blocked?'fomoBad':'muted'}
  const checks=getChecks();let score=0;Object.keys(scoreMap).forEach(id=>{if(checks[id])score+=scoreMap[id]});
  const grade=score>=95?'A+':score>=80?'A':score>=60?'B':'LOCKED';
  if($('score'))$('score').textContent=score;if($('grade'))$('grade').textContent=grade;if($('dashScore'))$('dashScore').textContent=score;if($('dashGrade'))$('dashGrade').textContent=grade;

  const context=window.PAMarketStructure.validateContext({
    direction:$('direction').value,
    htfTrend:$('htfTrend')?.value||'NEUTRAL',
    htfLocation:$('htfLocation')?.value||'MIDDLE',
    htfConfirmation:$('htfConfirmation')?.value==='YES'
  });
  const scenario=window.PAScenarioEngine.evaluate($('scenarioType')?.value||'PULLBACK',checks);
  const decision=window.PADecisionEngine.evaluate({
    fomoBlocked:fomo.blocked,fomoMessage:fomo.msg,context,scenario,score,
    missingLabels:scenario.missing.map(id=>checkLabels[id]||id),
    newsOk:checks.cNews,emotionOk:checks.cEmotion
  });
  scenario.missingLabels=scenario.missing.map(id=>checkLabels[id]||id);
  if(decision.reason.includes('undefined'))decision.reason='Scenario ยังไม่ครบ: '+scenario.missingLabels.join(', ');
  renderScenario(scenario,decision);

  const cls=decision.status==='READY'?'ok':decision.status==='INVALID'?'invalid':'wait';
  $('decision').textContent=decision.title;$('decision').className='decisionText '+cls;
  $('dashDecision').textContent=decision.title;$('dashDecision').className='decisionText '+cls;
  $('lockReason').textContent=decision.reason;$('dashReason').textContent=decision.reason;
  $('enterBtn').disabled=!decision.allowed;$('enterBtn').className=decision.allowed?'primary':'disabled';
  window.currentGuardianDecision={...decision,context,scenario,score,grade,fomo};
}
function guardianTradeObject(){
  const now=new Date().toISOString();const today=now.slice(0,10);const d=window.currentGuardianDecision||{};
  const t={id:'GUARD_'+today.replaceAll('-','')+'_'+$('symbol').value+'_'+Date.now(),updatedAt:now,createdAt:now,tradeDate:today,tradeTime:new Date().toTimeString().slice(0,5),symbol:$('symbol').value,market:$('market').value,style:$('styleMode').value,biasTf:$('biasTf').value,setupTf:$('setupTf').value,triggerTf:$('triggerTf').value,direction:$('direction').value,status:d.status||'WAIT',strategyName:'PA Coach ELITE v13 Scenario Engine',entry:$('entry').value,sl:$('sl').value,tp1:$('tp1').value,tp2:$('tp2').value,tp3:$('tp3').value,maxRR:$('rr').value,resultR:'',decision:$('decision').textContent,json:''};
  t.guardian={version:'13.0.0',score:$('score').textContent,grade:$('grade').textContent,scenario:$('scenarioType').value,htfTrend:$('htfTrend').value,htfLocation:$('htfLocation').value,htfConfirmation:$('htfConfirmation').value,decisionStatus:d.status||'WAIT',decisionReason:d.reason||'',zone:$('zone').value,currentPrice:$('currentPrice').value,reason:$('reason').value,checks:getChecks()};
  t.json=JSON.stringify({version:'13.0.0',style:t.style,biasTf:t.biasTf,setupTf:t.setupTf,triggerTf:t.triggerTf,scenario:t.guardian.scenario,htfTrend:t.guardian.htfTrend,htfLocation:t.guardian.htfLocation,htfConfirmation:t.guardian.htfConfirmation,zone:t.guardian.zone,currentPrice:t.guardian.currentPrice,guardian:t.guardian});
  return t;
}
async function saveGuardianTrade(){try{const t=guardianTradeObject();const r=await api('upsertTrades',{trades:[t],mode:'upsert'});if(!r.ok)throw new Error(r.error);alert('บันทึก Guardian Trade v13 ลง Sheet แล้ว')}catch(e){alert('บันทึกไม่ได้: '+e.message)}}
async function sendGuardianTelegram(){try{const t=guardianTradeObject();const txt='🛡 PA Coach Guardian v13\n'+t.symbol+' '+t.direction+' | '+(styleMap[t.style]?.label||t.style)+'\nScenario: '+t.guardian.scenario+' | HTF: '+t.guardian.htfTrend+' / '+t.guardian.htfLocation+'\nScore: '+t.guardian.score+'/100 '+t.guardian.grade+'\nZone: '+t.guardian.zone+' Current: '+t.guardian.currentPrice+'\nEntry: '+t.entry+' SL: '+t.sl+' TP: '+[t.tp1,t.tp2,t.tp3].filter(Boolean).join('/')+'\nDecision: '+t.guardian.decisionStatus+' — '+t.guardian.decisionReason;const r=await api('telegramAlert',{text:txt});if(!r.ok)throw new Error(r.error);alert('ส่ง Telegram แล้ว')}catch(e){alert('ส่ง Telegram ไม่ได้: '+e.message)}}
function applyPlanToGuardian(t){
  goPage('guardian');$('symbol').value=t.symbol||'XAUUSD';syncSymbolMarket();$('direction').value=t.direction||'WAIT';
  try{const j=JSON.parse(t.json||'{}');$('styleMode').value=j.style||'SWING';$('scenarioType').value=j.scenario||'PULLBACK';$('htfTrend').value=j.htfTrend||'NEUTRAL';$('htfLocation').value=j.htfLocation||'MIDDLE';$('htfConfirmation').value=j.htfConfirmation||'NO';$('zone').value=j.zone||t.entry||'';$('currentPrice').value=j.currentPrice||''}catch(e){$('styleMode').value='SWING';$('scenarioType').value='PULLBACK';$('htfTrend').value='NEUTRAL';$('htfLocation').value='MIDDLE';$('htfConfirmation').value='NO';$('zone').value=t.entry||'';$('currentPrice').value=''}
  updateTFLabels();$('entry').value=String(t.entry||'').split('-')[0]||'';$('sl').value=t.sl||'';$('tp1').value=t.tp1||'';$('tp2').value=t.tp2||'';$('tp3').value=t.tp3||'';$('reason').value=t.decision||'';evaluateGuardian();
}
