// v7.8 light checks: points economy, voice pause/speed/settings, book sheet.
// No heavy build: real app.js in a stubbed DOM (same harness as test_v77).
const fs=require("fs"),vm=require("vm");
const assert=(c,m)=>{if(!c){console.error("FAIL:",m);process.exit(1);}};
const read=f=>fs.readFileSync(__dirname+"/"+f,"utf8");
function makeEl(){return{style:{setProperty(){}},dataset:{},children:[],
 classList:{add(){},remove(){},toggle(){},contains:()=>false},
 setAttribute(){},removeAttribute(){},addEventListener(){},
 querySelector:()=>makeEl(),querySelectorAll:()=>[],appendChild(){},
 insertBefore(){},remove(){},focus(){},scrollIntoView(){},click(){},
 getBoundingClientRect:()=>({width:400,height:300,left:0,top:0}),
 setPointerCapture(){},insertAdjacentHTML(){},textContent:"",innerHTML:""};}
const appEl=makeEl();const store={};let promptLog=[];
const ctx={console,setTimeout,clearTimeout,setInterval,clearInterval,
 navigator:{userAgent:"Mozilla Android",vibrate:()=>true},
 location:{protocol:"file:"},
 localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);}},
 document:{body:makeEl(),documentElement:makeEl(),
  querySelector:sel=>sel==="#app"?appEl:makeEl(),querySelectorAll:()=>[],
  createElement:()=>makeEl(),addEventListener(){},
  fullscreenElement:null,hidden:false},
 prompt:(msg)=>{promptLog.push(msg);
  if(msg==="tts-pause")return "7";
  if(msg==="ad:status")return JSON.stringify({available:true,loaded:false});
  return "";}};
ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};
ctx.matchMedia=()=>({matches:false});
vm.createContext(ctx);
for(const f of["app/data.js","app/lessons-deep.js","app/maps-data.js",
 "app/book-data.js","app/bank360.js","app/lessons-extra.js",
 "app/questions-hist2.js","app/questions-geo2.js","app/boards-data.js","app/app.js"])
 vm.runInContext(read(f),ctx,{filename:f});
const run=c=>vm.runInContext(c,ctx);

// --- points: starting balance, ledger, daily floor, correct cap ---
assert(run("state.points")>=100,"starting balance >=100, got "+run("state.points"));
run("state.points=5;state.pointsDay.grantDate=null;ensurePointsDay();");
assert(run("state.points")===30,"daily floor tops up to 30");
run("state.pointsDay.correct=0;for(let i=0;i<40;i++)earnCorrectPoint();");
assert(run("state.pointsDay.correct")===30,"correct-answer cap 30/day");
assert(run("state.pointsLedger.length")>0,"ledger recorded");
assert(run("state.pointsLedger.every(e=>Number.isInteger(e.delta)&&e.balance>=0)"),"ledger sane");

// --- gate: content always open, points never spent ---
run("state.points=100;window._proceeded=0;");
run("lessonGate('درس تجريبي',()=>{window._proceeded++;});");
assert(run("window._proceeded")===1&&run("state.points")===100,"content opens free");
run("state.points=3;lessonGate('ورقة',()=>{window._proceeded++;});");
assert(run("window._proceeded")===2&&run("state.points")===3,"opens even with low balance");

// --- voice: segments, pause/resume same position, speed cycle+persist ---
assert(run("voiceSegments('سؤال قصير؟ الأجوبة: أ، واحد. ب، اثنان.').length")>=2,"segmentation");
run("state.voiceRate=1;speakText('هذا سؤال طويل للاختبار. الأجوبة المقترحة: أ، الأول. ب، الثاني.');");
assert(promptLog.some(m=>m.startsWith("tts:1:")),"android tts with rate 1");
run("toggleVoicePause();");
assert(run("voiceCtx.paused")===true&&run("voiceCtx.offset")===7,"pause keeps offset 7");
promptLog=[];
run("toggleVoicePause();");
assert(run("voiceCtx.paused")===false,"resume");
assert(promptLog.some(m=>m.startsWith("tts:1:")&&m.includes("طويل للاختبار")&&!m.includes("هذا")),"resume same segment remainder");
run("stopSpeak();");
assert(run("voiceCtx")===null,"full stop clears");
const rates=run("(()=>{const out=[];state.voiceRate=0.25;for(let i=0;i<8;i++){out.push(state.voiceRate);cycleVoiceRate();}return out.join(',');})()");
assert(rates==="0.25,0.5,0.75,1,1.25,1.5,1.75,2","speed steps "+rates);
assert(run("JSON.parse(localStorage.getItem('mubarati3')).voiceRate")===0.25,"speed persisted");

// --- settings: test voice independent from lesson voice ---
run("state.voiceInTests=false;state.voiceInLessons=true;");
assert(run("ttsRow('س؟',['أ'],null,null,'test')")==="","test voice row hidden when off");
assert(run("ttsRow('س؟',['أ'],null,null,'lesson')").includes("voicePauseBtn"),"lesson voice row stays");
run("state.voiceInTests=true;state.voiceInLessons=false;");
assert(run("ttsRow('س؟',['أ'],null,null,'test')").includes("voicePauseBtn"),"test voice independent");
assert(run("ttsRow('س؟',['أ'],null,null,'lesson')")==="","lesson voice off alone");

// --- book sheet markup: close button, collapsed bar, aria ---
const bh=run("bookSheetHtml(100)");
assert(bh.includes("bookSheetClose")&&bh.includes("✕ إغلاق"),"book sheet close button");
assert(bh.includes('aria-expanded="false"')&&bh.includes("hidden"),"book sheet starts collapsed");
assert(bh.includes("viewerPageInput")&&bh.includes("viewerBookResults"),"book nav+search present");

// --- sanitizer rejects bad points/rate, accepts good ---
assert(run("sanitizeState({points:-5}).points")===0,"negative points clamped to zero");
assert(run("sanitizeState({voiceRate:3})")===null,"reject bad rate");
assert(run("sanitizeState({points:50,voiceRate:1.5,voiceInTests:false}).points")===50,"accept good state");

// --- no generated voice in bundle ---
assert(!fs.existsSync(__dirname+"/app/voice"),"app/voice removed");
assert(!fs.existsSync(__dirname+"/app/voice-aliases.js"),"voice-aliases removed");
assert(!read("app/index.html").includes("voice-aliases"),"index has no voice aliases");
assert(!read("app/app.js").includes("playVoice"),"no generated-clip player");
assert(read("app/index.html").includes("pointsPill"),"points pill in HUD");


// --- expert round fixes ---
run("state.done['x1']=1;state.openedContent['lesson:x1']=1;");
assert(run("cloneDefault().done.x1")===undefined,"no DEFAULT_STATE leak");
assert(run("sanitizeState({session:{kind:'quiz',qs:[{opts:'no',a:99}],i:-5}}).session")===null,
 "bad imported session dropped, state kept");
run("state.voiceInTests=false;speakText('سؤال اختبار.','test');");
assert(run("voiceCtx")===null,"speakText gated by test setting");
run("state.voiceInTests=true;speakText('مقطع أول. مقطع ثانٍ.','test');");
const tok=run("voiceCtx.token");
run(`window.__ttsEvent('done','999.0');`);
assert(run("voiceCtx.i")===0,"stale done event ignored");
run(`window.__ttsEvent('done','${tok}.0');`);
assert(run("voiceCtx.i")===1,"fresh done advances segment");
run("stopSpeak();");
run("state.pointsDay.completion=0;earnCompletion(20,'x');earnCompletion(20,'y');");
assert(run("state.pointsDay.completion")===30,"completion reward cap 30/day");
run("state.points=0;state.pointsDay.grantDate=null;ensurePointsDay();");
assert(run("state.points")===30,"daily floor grants once");
run("state.points=0;ensurePointsDay();");
assert(run("state.points")===0,"daily floor not refilled same day");

assert(run("sanitizeState({pointsDay:{date:today(),correct:5,completion:30}}).pointsDay.completion")===30,
 "completion cap survives save/load round-trip");
run("speakText('مقطع.','test');window.__ttsEvent('done');");
assert(run("voiceCtx&&voiceCtx.i")===0,"tokenless done rejected");
run("window.__ttsEvent('error','999.0');");
assert(run("voiceCtx!==null"),"stale error rejected");
run("stopSpeak();");
console.log("test_v78: ALL PASS");
process.exit(0);
