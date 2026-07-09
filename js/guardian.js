const scoreMap={cBias:10,cSweepHTF:15,cBosHTF:20,cBosSetup:15,cZone:10,cTrigger:15,cRR:5,cNews:5,cEmotion:5};
const styleMap={
  SWING:{bias:'D1',setup:'H4',trigger:'M15',label:'Swing: D1 → H4 → M15'},
  DAYTRADE:{bias:'H4',setup:'H1',trigger:'M5',label:'Day Trade: H4 → H1 → M5'},
  FAST:{bias:'H1',setup:'M15',trigger:'M1',label:'Fast: H1 → M15 → M1'}
};
function marketBySymbol(symbol){
  if(symbol==='XAUUSD')return 'Gold';
  if(symbol==='ETHUSD'||symbol==='BTCUSD')return 'Crypto';
  return 'Forex';
}
function syncSymbolMarket(){if($('market')&&$('symbol'))$('market').value=marketBySymbol($('symbol').value)}
function updateTFLabels(){
  const mode=$('styleMode')?.value||'SWING'; const m=styleMap[mode]||styleMap.SWING;
  if($('biasTf'))$('biasTf').value=m.bias; if($('setupTf'))$('setupTf').value=m.setup; if($('triggerTf'))$('triggerTf').value=m.trigger;
  if($('tfFlow'))$('tfFlow').textContent=m.label;
  if($('biasTfLabel'))$('biasTfLabel').textContent='Bias TF ('+m.bias+')';
  if($('setupTfLabel'))$('setupTfLabel').textContent='Setup TF ('+m.setup+')';
  if($('triggerTfLabel'))$('triggerTfLabel').textContent='Trigger TF ('+m.trigger+')';
}
function calcRR(){
  const entry=Number($('entry').value),sl=Number($('sl').value),dir=$('direction').value;
  const tps=['tp1','tp2','tp3'].map(id=>Number($(id).value)).filter(n=>isFinite(n)&&n>0);
  if(!isFinite(entry)||!isFinite(sl)||entry===sl||!tps.length){$('rr').value='';return 0}
  const risk=Math.abs(entry-sl);const rr=Math.max(...tps.map(tp=>Math.abs(tp-entry)/risk));
  $('rr').value=rr.toFixed(2); if($('cRR'))$('cRR').checked=rr>=2;return rr
}
function parseZone(){
  const z=String($('zone')?.value||'').replace(/,/g,'').match(/(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)/);
  if(!z)return null; const a=Number(z[1]),b=Number(z[2]); return {low:Math.min(a,b),high:Math.max(a,b)};
}
function getFomoState(){
  const zone=parseZone(); const current=Number($('currentPrice')?.value); const dir=$('direction')?.value;
  if(!zone||!isFinite(current)||!dir||dir==='WAIT')return {blocked:false,msg:'FOMO Guard พร้อมทำงานเมื่อใส่ Zone และ Current Price'};
  if(current>=zone.low&&current<=zone.high)return {blocked:false,msg:'✅ ราคาอยู่ใน Zone'};
  if(dir==='BUY'&&current>zone.high)return {blocked:true,msg:'❌ DON\'T CHASE: ราคาหนี Buy Zone แล้ว — ปล่อยให้มันไป'};
  if(dir==='SELL'&&current<zone.low)return {blocked:true,msg:'❌ DON\'T CHASE: ราคาหลุด Sell Zone ไปแล้ว — ปล่อยให้มันไป'};
  return {blocked:false,msg:'⏳ ราคายังไม่เข้า Zone / รอให้ตลาดกลับมา'};
}
function evaluateGuardian(){
  updateTFLabels(); syncSymbolMarket(); calcRR();
  const fomo=getFomoState(); if($('fomoText')){$('fomoText').textContent=fomo.msg;$('fomoText').className=fomo.blocked?'fomoBad':'muted'}
  let score=0;Object.keys(scoreMap).forEach(id=>{if($(id)&&$(id).checked)score+=scoreMap[id]});
  const grade=score>=95?'A+':score>=80?'A':score>=60?'B':'LOCKED';
  if($('score'))$('score').textContent=score;if($('grade'))$('grade').textContent=grade;if($('dashScore'))$('dashScore').textContent=score;if($('dashGrade'))$('dashGrade').textContent=grade;
  const dir=$('direction').value;
  const coreOk=$('cBias').checked&&$('cSweepHTF').checked&&$('cBosHTF').checked&&$('cBosSetup').checked&&$('cZone').checked&&$('cTrigger').checked&&$('cRR').checked;
  const allowed=score>=80&&dir!=='WAIT'&&coreOk&&!fomo.blocked;
  const decisionText=fomo.blocked?'DON\'T CHASE':(allowed?'TRADE ALLOWED':'WAIT / NO TRADE');
  const reason=fomo.blocked?fomo.msg:(allowed?'Setup ผ่าน เข้าได้ตามแผนเท่านั้น':'ยังไม่เข้า: ต้องครบ Bias + Sweep + BOS + Zone + Trigger + RR');
  $('decision').textContent=decisionText;$('decision').className='decisionText '+(allowed?'ok':'no');
  $('dashDecision').textContent=decisionText;$('dashDecision').className='decisionText '+(allowed?'ok':'no');
  $('lockReason').textContent=reason;$('dashReason').textContent=reason;
  $('enterBtn').disabled=!allowed;$('enterBtn').className=allowed?'primary':'disabled'
}
function guardianTradeObject(){
  const now=new Date().toISOString();const today=now.slice(0,10);
  const t={id:'GUARD_'+today.replaceAll('-','')+'_'+$('symbol').value+'_'+Date.now(),updatedAt:now,createdAt:now,tradeDate:today,tradeTime:new Date().toTimeString().slice(0,5),symbol:$('symbol').value,market:$('market').value,style:$('styleMode').value,biasTf:$('biasTf').value,setupTf:$('setupTf').value,triggerTf:$('triggerTf').value,direction:$('direction').value,status:'PLAN',strategyName:'PA Coach ELITE v10 Guardian',entry:$('entry').value,sl:$('sl').value,tp1:$('tp1').value,tp2:$('tp2').value,tp3:$('tp3').value,maxRR:$('rr').value,resultR:'',decision:$('decision').textContent,json:''};
  t.guardian={score:$('score').textContent,grade:$('grade').textContent,zone:$('zone').value,currentPrice:$('currentPrice').value,reason:$('reason').value,checks:Object.keys(scoreMap).reduce((a,id)=>{a[id]=$(id).checked;return a},{})};
  t.json=JSON.stringify({style:t.style,biasTf:t.biasTf,setupTf:t.setupTf,triggerTf:t.triggerTf,zone:t.guardian.zone,currentPrice:t.guardian.currentPrice,guardian:t.guardian});
  return t
}
async function saveGuardianTrade(){try{const t=guardianTradeObject();const r=await api('upsertTrades',{trades:[t],mode:'upsert'});if(!r.ok)throw new Error(r.error);alert('บันทึก Guardian Trade v10 ลง Sheet แล้ว')}catch(e){alert('บันทึกไม่ได้: '+e.message)}}
async function sendGuardianTelegram(){try{const t=guardianTradeObject();const txt='🛡 PA Coach Guardian v10\n'+t.symbol+' '+t.direction+' | '+(styleMap[t.style]?.label||t.style)+'\nScore: '+t.guardian.score+'/100 '+t.guardian.grade+'\nZone: '+t.guardian.zone+' Current: '+t.guardian.currentPrice+'\nEntry: '+t.entry+' SL: '+t.sl+' TP: '+[t.tp1,t.tp2,t.tp3].filter(Boolean).join('/')+'\nDecision: '+t.decision+'\nReason: '+t.guardian.reason;const r=await api('telegramAlert',{text:txt});if(!r.ok)throw new Error(r.error);alert('ส่ง Telegram แล้ว')}catch(e){alert('ส่ง Telegram ไม่ได้: '+e.message)}}
function applyPlanToGuardian(t){
  goPage('guardian');$('symbol').value=t.symbol||'XAUUSD';syncSymbolMarket();$('direction').value=t.direction||'WAIT';
  try{const j=JSON.parse(t.json||'{}');$('styleMode').value=j.style||'SWING';$('zone').value=j.zone||t.entry||'';$('currentPrice').value=j.currentPrice||'';}catch(e){$('styleMode').value='SWING';$('zone').value=t.entry||'';$('currentPrice').value=''}
  updateTFLabels();$('entry').value=String(t.entry||'').split('-')[0]||'';$('sl').value=t.sl||'';$('tp1').value=t.tp1||'';$('tp2').value=t.tp2||'';$('tp3').value=t.tp3||'';$('reason').value=t.decision||'';evaluateGuardian()
}
