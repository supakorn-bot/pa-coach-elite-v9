function goPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo(0,0)}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>goPage(b.dataset.page));
function init(){
  if(typeof renderVersionInfo==='function')renderVersionInfo();
  const s=getSettings();
  if(typeof applySettingsToForm==='function')applySettingsToForm();
  const guardianIds=['entry','sl','tp1','tp2','tp3','direction','styleMode','symbol','market','biasTf','setupTf','triggerTf','zone','currentPrice','scenarioType','htfTrend','htfLocation','htfConfirmation',...Object.keys(scoreMap)];
  guardianIds.forEach(id=>{const el=$(id); if(el){el.addEventListener('input',evaluateGuardian);el.addEventListener('change',evaluateGuardian)}});
  if($('symbol'))syncSymbolMarket();
  evaluateGuardian();
  if(s.url&&s.secret)testApi().catch(()=>{});
}
init();
