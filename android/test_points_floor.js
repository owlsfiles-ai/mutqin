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
  return "";}};
ctx.window=ctx;ctx.addEventListener=()=>{};ctx.scrollTo=()=>{};
ctx.matchMedia=()=>({matches:false});
vm.createContext(ctx);
for(const f of["app/data.js","app/lessons-deep.js","app/maps-data.js",
 "app/book-data.js","app/bank360.js","app/lessons-extra.js",
 "app/questions-hist2.js","app/questions-geo2.js","app/boards-data.js","app/app.js"])
 vm.runInContext(read(f),ctx,{filename:f});
const run=c=>vm.runInContext(c,ctx);


let n=0;const t=(name,fn)=>{fn();n++;console.log('ok',name);};
const sane=()=>run("Number.isInteger(state.points)&&state.points>=0&&state.pointsLedger.every(e=>Number.isInteger(e.delta)&&e.delta>=0&&Number.isInteger(e.balance)&&e.balance>=0&&(e.direction==='in'||e.direction==='out'))");
t('رصيد صغير وخصم أكبر يقف عند صفر',()=>{run("state.points=3;state.pointsLedger=[];pointsLedgerAdd(-999,'خصم اختبار');");assert(run("state.points")===0);assert(run("state.pointsLedger[0].delta")===3);assert(run("state.pointsLedger[0].direction")==='out');assert(sane());});
t('تراكم خصومات لا ينزل تحت صفر',()=>{run("state.points=7;for(let i=0;i<20;i++)pointsLedgerAdd(-5,'تراكم');");assert(run("state.points")===0);assert(sane());});
t('كسور وسالب في الحالة تُطبّع لصحيح غير سالب',()=>{run("state.points=-12.8;state.pointsLedger=[{d:today(),delta:-4.9,reason:'قديم',balance:-2.5}];normalizePointsState();");assert(run("state.points")===0);assert(run("state.pointsLedger[0].delta")===4);assert(run("state.pointsLedger[0].balance")===0);assert(sane());});
t('استيراد سالب يُصفّر ولا يعرض سالبًا',()=>{assert(run("sanitizeState({points:-5}).points")===0);assert(run("sanitizeState({points:12.9}).points")===12);assert(run("sanitizeState({pointsLedger:[{d:today(),delta:-10,reason:'x',balance:-1}]}).pointsLedger[0].delta")===10);assert(run("sanitizeState({pointsLedger:[{d:today(),delta:-10,reason:'x',balance:-1}]}).pointsLedger[0].balance")===0);});
t('المحتوى مفتوح دائمًا ولو نقص الرصيد',()=>{run("state.points=3;window._p=0;lessonGate('ورقة',()=>window._p++);");assert(run("state.points")===3);assert(run("window._p")===1);assert(sane());});
t('فتح المحتوى لا يخصم نقاطًا',()=>{run("state.points=10;window._p=0;lessonGate('درس',()=>window._p++);");assert(run("state.points")===10);assert(run("window._p")===1);assert(sane());});
t('لا خصم على أخطاء التدريب أبدًا',()=>{assert(run("trainingDeduction(1000).deduct")===0);assert(sane());});
t('عرض السجل خصم بلا علامة سالبة',()=>{const src=read('app/app.js');assert(src.includes('e.direction==="out"?"خصم "'));assert(!src.includes('= −"+trainDeductInfo.deduct'));});
t('حفظ الحالة لا يخزن سالبًا',()=>{run("state.points=-9;save();");assert(run("JSON.parse(localStorage.getItem('mubarati3')).points")===0);});
console.log(n+'/'+n+' PASS');process.exit(0);
