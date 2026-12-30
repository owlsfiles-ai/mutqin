const fs=require("fs"),assert=require("assert");
const el=()=>({textContent:"",innerHTML:"",style:{},dataset:{},classList:{toggle(){},add(){},remove(){}},setAttribute(){},focus(){},appendChild(){},querySelector:()=>null,querySelectorAll:()=>[]});
global.localStorage={getItem:()=>null,setItem:()=>{}};
global.document={querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),
 body:{classList:{toggle(){}}},documentElement:{style:{setProperty(){}}}};
global.window={addEventListener(){},scrollTo(){}};global.navigator={userAgent:"node"};global.location={protocol:"http:"};
eval(fs.readFileSync("app/data.js","utf8")+fs.readFileSync("app/lessons-deep.js","utf8")+
 fs.readFileSync("app/maps-data.js","utf8")+fs.readFileSync("app/bank360.js","utf8")+
 fs.readFileSync("app/app.js","utf8")+
 ";globalThis.T={buildPaper,subOf,PAPERS,allQuestions,qKey,state:()=>state,quiz,answerQuiz,ctx:()=>quizCtx};");
// أوزان الأوراق الرسمية في كل نموذج
for(const[p,P]of Object.entries(T.PAPERS))for(let v=0;v<3;v++){
 const qs=T.buildPaper(p,v),comp={};
 qs.forEach(q=>comp[T.subOf(q)]=(comp[T.subOf(q)]||0)+1);
 for(const[sub,,w,n]of P.parts){assert.strictEqual(comp[sub],n,p+" "+sub);
  assert.strictEqual(Math.round(n/qs.length*100),w,p+" weight "+sub);}
 assert.strictEqual(new Set(qs.map(q=>q.q)).size,qs.length,p+" unique");}
// مفاتيح مستقرة للبنك والبيانات
const bank=T.allQuestions().find(q=>q.sim),data=T.allQuestions().find(q=>!q.sim);
assert(/^b\d+-\d+$/.test(T.qKey(bank)),"bank key");assert(/^q\d+$/.test(T.qKey(data)),"data key");
// ربط الأخطاء بالمراجعة وطبقات الخرائط وتمرير اللمس في المصدر
const app=fs.readFileSync("app/app.js","utf8"),css=fs.readFileSync("app/style.css","utf8");
for(const t of['state.srs["err-"+key]','allQuestions().filter(q=>state.mistakes[qKey(q)])',
 "map-layer-labels","map-layer-regions","toggleMapLabels",'classList.toggle("zoomed"'])
 assert(app.includes(t),t);
assert(css.includes(".pinch-surface{touch-action:pan-y"),"scroll over maps");
assert(css.includes(".pinch-surface.zoomed{touch-action:none}"),"pinch when zoomed");
assert(!css.includes(".pinch-surface{touch-action:none;position:relative}"),"old scroll block gone");
// موازنة أطوال البدائل
let strict=0,total=0;
for(const q of T.allQuestions()){const L=q.opts.map(o=>o.length),mx=Math.max(...L);total++;
 if(L[q.a]===mx&&L.filter(x=>x===mx).length===1)strict++;}
console.log("correct strictly longest:",strict+"/"+total,Math.round(strict/total*100)+"%");
assert(strict/total<0.42,"option-length cue reduced below 42%");
// سلوكي: خطأ في ورقة رسمية يدخل تدريب الأخطاء وبطاقة مراجعة، وإصلاحه يزيله
T.quiz("paper","specialty:0");
let c=T.ctx(),q=c.qs[0],key=T.qKey(q);
c.sel=(q.a+1)%q.opts.length;T.answerQuiz();
assert(T.state().mistakes[key],"bank error recorded");
assert(T.state().srs["err-"+key],"SRS card created from error");
T.quiz("mistakes");c=T.ctx();
assert(c.qs.some(x=>T.qKey(x)===key),"mistakes training includes bank error");
const idx=c.qs.findIndex(x=>T.qKey(x)===key);c.i=idx;c.sel=c.qs[idx].a;
// answerQuiz في وضع الأخطاء يعرض ورقة تصحيح؛ نستدعي منطق التسجيل عبر ورقة
T.quiz("paper","specialty:0");c=T.ctx();
const j=c.qs.findIndex(x=>T.qKey(x)===key);c.i=j;c.sel=c.qs[j].a;T.answerQuiz();
assert(!T.state().mistakes[key],"fixed error removed");
assert(T.state().srs["err-"+key].step>=1,"SRS card advanced after fix");
// هوية أسئلة data.js داخل الأوراق: لا مفتاح q-1 مشترك
T.quiz("paper","didactics:0");c=T.ctx();
const dq=c.qs.find(x=>!x._orig.sim);assert(dq,"paper contains data question");
const dkey=T.qKey(dq);assert(/^q\d+$/.test(dkey),"stable data key "+dkey);
c.i=c.qs.indexOf(dq);c.sel=(dq.a+1)%dq.opts.length;T.answerQuiz();
assert(T.state().mistakes[dkey],"data error recorded under own key");
assert(!T.state().mistakes["q-1"],"no shared q-1 key");
console.log("v7.5 checks ok: official papers, bank mistakes+SRS, map layers/touch, option lengths");
process.exit(0);
