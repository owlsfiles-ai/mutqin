// v7.7 behavioral checks: run real app.js in stubbed DOM.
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
const appEl=makeEl();
const store={};
const ctx={console,setTimeout,clearTimeout,setInterval,clearInterval,
 navigator:{userAgent:"node",vibrate:()=>true},location:{protocol:"http:"},
 localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);}},
 document:{body:makeEl(),documentElement:makeEl(),
  querySelector:sel=>sel==="#app"?appEl:makeEl(),querySelectorAll:()=>[],
  createElement:()=>makeEl(),addEventListener(){},
  fullscreenElement:null,hidden:false},
 prompt:()=>null};
ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};
ctx.matchMedia=()=>({matches:false});
vm.createContext(ctx);
for(const f of["app/data.js","app/lessons-deep.js","app/maps-data.js",
 "app/book-data.js","app/bank360.js","app/lessons-extra.js",
 "app/questions-hist2.js","app/questions-geo2.js","app/boards-data.js","app/app.js"])
 vm.runInContext(read(f),ctx,{filename:f});
const run=c=>vm.runInContext(c,ctx);

// chest grants once
run(`state.onboarded=true;TRACKS[0].units[0].lessons.forEach(l=>state.done[l.id]=1);state.gems=0;`);
run(`openChest(TRACKS[0].units[0].id)`);
assert(run("state.gems")===10,"chest +10");
run(`openChest(TRACKS[0].units[0].id)`);
assert(run("state.gems")===10,"chest once only");
// gems spend on freeze
run(`state.gems=60;state.freezes=0;buyFreeze();`);
assert(run("state.gems")===10&&run("state.freezes")===1,"buy freeze");
run(`buyFreeze();`);
assert(run("state.gems")===10,"no freeze without gems");
// daily quests claim once
run(`state.nodesToday=1;state.gems=0;claimQuest("node");claimQuest("node");`);
assert(run("state.gems")===5,"quest claim once");
// activity + badge toast path
run(`state.xp=95;state.badges=[];award(10);`);
assert(run(`state.activity[today()]`)>=10,"activity recorded");
assert(run("state.badges.length")===1,"badge awarded");
// praise rotates
assert(run(`nextPraise()!==nextPraise()`),"praise rotates");
// sanitizer accepts new fields, rejects bad reminder
assert(run(`!!sanitizeState({activity:{"2026-12-14":30},reviewsToday:2,session:{kind:"lesson"},reminderTime:"19:30"})`),"sanitize new ok");
assert(run(`sanitizeState({reminderTime:"99:99"})===null`),"sanitize bad reminder");
// single start tag in home html
run(`state.session=null;state.mistakes={};state.srs={};home();`);
const html=run(`document.querySelector("#app").innerHTML`);
assert((html.match(/start-tag/g)||[]).length<=1,"single start tag");
assert(html.includes("continue-card"),"continue card");
assert(html.includes("مهام اليوم"),"daily quests card");
assert(!html.includes("إعلان"),"no ad phrase in UI");
// lesson retry: wrong answer requeues question once
run(`lesson(TRACKS[0].id,TRACKS[0].units[0].id,TRACKS[0].units[0].lessons[0].id);`);
const before=run("lessonCtx.steps.length");
run(`lessonCtx.i=lessonCtx.steps.findIndex(x=>x.type==="mcq");
 const q=lessonCtx.steps[lessonCtx.i].q;feedback(false,q);`);
assert(run("lessonCtx.steps.length")===before+1,"wrong question requeued");
assert(run(`lessonCtx.steps.some(x=>x.retry)`),"retry step marked");
// session saved during lesson, cleared on finish
assert(run(`state.session&&state.session.kind==="lesson"`),"lesson session saved");
run(`finishLesson();`);
assert(run("state.session")===null,"session cleared on finish");
// quiz XP recalibration: paper capped
run(`state.points=100;quiz("mini");lessonGateStart();quizCtx.answers=quizCtx.qs.map(q=>q.a);quizCtx.i=quizCtx.qs.length;`);
const xp0=run("state.xp");run(`finishQuiz();`);
assert(run("state.xp")-xp0<=30,"mini xp recalibrated");
// recordFix counter
run(`state.fixesToday=0;const qq=allQuestions()[0];recordError(qq);recordFix(qq);`);
assert(run("state.fixesToday")===1,"fix counter");
console.log("v7.7 behavioral checks ok");
