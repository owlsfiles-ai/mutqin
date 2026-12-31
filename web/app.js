/* مُتقِن لمباراة التعليم — تجربة تعلم متدرجة بروح تطبيقات التعلم الحديثة
   مسار بصري متعرج، عقد مقفلة بالإتقان، قلوب، XP، سلاسل، شخصية مرشدة.
   المحتوى مبني على بطاقات التوصيف والأطر المرجعية في data.js — لا نسخ من التطبيقات المرجعية. */
const $=s=>document.querySelector(s);
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const normDigits=t=>String(t).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));
const normSearch=t=>normDigits(t).replace(/[ً-ٰٟـ]/g,"").replace(/[إأآٱا]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ؤ/g,"و").replace(/ئ/g,"ي").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
const searchMatch=(hay,q)=>{const toks=normSearch(q).split(" ").filter(Boolean);if(!toks.length)return true;const h=" "+normSearch(hay)+" ";return toks.every(t=>h.includes(t));};
const parseArInt=v=>{const n=parseInt(normDigits(String(v??"")).replace(/[^0-9]/g,""),10);return Number.isFinite(n)?n:NaN;};
const cleanLabel=t=>String(t).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu,"").replace(/\s+/g," ").trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
/* دمج المحتوى الموسع عند الطلب فقط: الحمولة الأولى خفيفة،
   وبنوك الأسئلة والدروس العميقة تُحمّل عند أول حاجة إليها. */
const _mergedExtras=new Set();
function mergeExtraContent(){
 /* دمج المحتوى الموسع: دروس الحضارات القديمة وفجوات الامتحانات السابقة واللوحات التفاعلية */
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS")&&typeof EXTRA_DEEP_LESSONS!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS")&&typeof EXTRA_QUESTIONS!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS");QUESTIONS.push(...EXTRA_QUESTIONS);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_HIST")&&typeof EXTRA_QUESTIONS_HIST!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_HIST");QUESTIONS.push(...EXTRA_QUESTIONS_HIST);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_GEO")&&typeof EXTRA_QUESTIONS_GEO!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_GEO");QUESTIONS.push(...EXTRA_QUESTIONS_GEO);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_DID")&&typeof EXTRA_DEEP_LESSONS_DID!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_DID");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_DID);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_DID")&&typeof EXTRA_QUESTIONS_DID!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_DID");QUESTIONS.push(...EXTRA_QUESTIONS_DID);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_WA_EDU")&&typeof EXTRA_DEEP_LESSONS_WA_EDU!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_WA_EDU");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_WA_EDU);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_WA_EDU")&&typeof EXTRA_QUESTIONS_WA_EDU!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_WA_EDU");QUESTIONS.push(...EXTRA_QUESTIONS_WA_EDU);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_WA_SPEC")&&typeof EXTRA_DEEP_LESSONS_WA_SPEC!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_WA_SPEC");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_WA_SPEC);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_WA_SPEC")&&typeof EXTRA_QUESTIONS_WA_SPEC!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_WA_SPEC");QUESTIONS.push(...EXTRA_QUESTIONS_WA_SPEC);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_WA_AUDIO")&&typeof EXTRA_DEEP_LESSONS_WA_AUDIO!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_WA_AUDIO");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_WA_AUDIO);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_WA_AUDIO")&&typeof EXTRA_QUESTIONS_WA_AUDIO!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_WA_AUDIO");QUESTIONS.push(...EXTRA_QUESTIONS_WA_AUDIO);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_GAP_DID")&&typeof EXTRA_DEEP_LESSONS_GAP_DID!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_GAP_DID");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_GAP_DID);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_GAP_DID")&&typeof EXTRA_QUESTIONS_GAP_DID!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_GAP_DID");QUESTIONS.push(...EXTRA_QUESTIONS_GAP_DID);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_GAP_EDU")&&typeof EXTRA_DEEP_LESSONS_GAP_EDU!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_GAP_EDU");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_GAP_EDU);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_GAP_EDU")&&typeof EXTRA_QUESTIONS_GAP_EDU!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_GAP_EDU");QUESTIONS.push(...EXTRA_QUESTIONS_GAP_EDU);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_GAP_SPEC")&&typeof EXTRA_DEEP_LESSONS_GAP_SPEC!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_GAP_SPEC");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_GAP_SPEC);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_GAP_SPEC")&&typeof EXTRA_QUESTIONS_GAP_SPEC!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_GAP_SPEC");QUESTIONS.push(...EXTRA_QUESTIONS_GAP_SPEC);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_NON_MCQ")&&typeof EXTRA_DEEP_LESSONS_NON_MCQ!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_NON_MCQ");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_NON_MCQ);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_DOC")&&typeof EXTRA_QUESTIONS_DOC!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_DOC");QUESTIONS.push(...EXTRA_QUESTIONS_DOC);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_SPEC_DET")&&typeof EXTRA_DEEP_LESSONS_SPEC_DET!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_SPEC_DET");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_SPEC_DET);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_SPEC_DET")&&typeof EXTRA_QUESTIONS_SPEC_DET!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_SPEC_DET");QUESTIONS.push(...EXTRA_QUESTIONS_SPEC_DET);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_EDU_GAPS")&&typeof EXTRA_DEEP_LESSONS_EDU_GAPS!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_EDU_GAPS");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_EDU_GAPS);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_EDU_GAPS")&&typeof EXTRA_QUESTIONS_EDU_GAPS!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_EDU_GAPS");QUESTIONS.push(...EXTRA_QUESTIONS_EDU_GAPS);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_DID_REB")&&typeof EXTRA_DEEP_LESSONS_DID_REB!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_DID_REB");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_DID_REB);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_DID_REB")&&typeof EXTRA_QUESTIONS_DID_REB!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_DID_REB");QUESTIONS.push(...EXTRA_QUESTIONS_DID_REB);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_DID_PMA")&&typeof EXTRA_DEEP_LESSONS_DID_PMA!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_DID_PMA");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_DID_PMA);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_DID_PMA")&&typeof EXTRA_QUESTIONS_DID_PMA!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_DID_PMA");QUESTIONS.push(...EXTRA_QUESTIONS_DID_PMA);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_REFORM")&&typeof EXTRA_DEEP_LESSONS_REFORM!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_REFORM");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_REFORM);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_REFORM")&&typeof EXTRA_QUESTIONS_REFORM!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_REFORM");QUESTIONS.push(...EXTRA_QUESTIONS_REFORM);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_WORLD_GEO")&&typeof EXTRA_DEEP_LESSONS_WORLD_GEO!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_WORLD_GEO");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_WORLD_GEO);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_WORLD_GEO")&&typeof EXTRA_QUESTIONS_WORLD_GEO!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_WORLD_GEO");QUESTIONS.push(...EXTRA_QUESTIONS_WORLD_GEO);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_IDENTITY")&&typeof EXTRA_DEEP_LESSONS_IDENTITY!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_IDENTITY");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_IDENTITY);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_IDENTITY")&&typeof EXTRA_QUESTIONS_IDENTITY!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_IDENTITY");QUESTIONS.push(...EXTRA_QUESTIONS_IDENTITY);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_ISLAMIC")&&typeof EXTRA_DEEP_LESSONS_ISLAMIC!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_ISLAMIC");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_ISLAMIC);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_ISLAMIC")&&typeof EXTRA_QUESTIONS_ISLAMIC!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_ISLAMIC");QUESTIONS.push(...EXTRA_QUESTIONS_ISLAMIC);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_ARCH")&&typeof EXTRA_DEEP_LESSONS_ARCH!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_ARCH");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_ARCH);}
 if(!_mergedExtras.has("EXTRA_QUESTIONS_ARCH")&&typeof EXTRA_QUESTIONS_ARCH!=="undefined"){_mergedExtras.add("EXTRA_QUESTIONS_ARCH");QUESTIONS.push(...EXTRA_QUESTIONS_ARCH);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_GAPS")&&typeof EXTRA_DEEP_LESSONS_GAPS!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_GAPS");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_GAPS);}
 if(!_mergedExtras.has("EXTRA_DEEP_LESSONS_GAPS2")&&typeof EXTRA_DEEP_LESSONS_GAPS2!=="undefined"&&typeof DEEP_LESSONS!=="undefined"){_mergedExtras.add("EXTRA_DEEP_LESSONS_GAPS2");DEEP_LESSONS.push(...EXTRA_DEEP_LESSONS_GAPS2);}
 if(!_mergedExtras.has("EXTRA_MAPS")&&typeof EXTRA_MAPS!=="undefined"&&typeof MAPS!=="undefined"&&!MAPS._extraMerged){_mergedExtras.add("EXTRA_MAPS");mergeMapsData();}
}
function mergeMapsData(){
 if(typeof MAPS==="undefined"||MAPS._extraMerged)return;
 const ov={};
 if(typeof MAP_OVERRIDES!=="undefined")MAP_OVERRIDES.forEach(o=>{
  if(o.partial){const t=MAPS.find(m=>m.id===o.id);
   if(t){t.labelSize=o.labelSize;o.regions.forEach((r,j)=>Object.assign(t.regions[j],r));}}
  else ov[o.id]=o;});
 if(typeof EXTRA_MAPS!=="undefined")EXTRA_MAPS.forEach(m=>{
  const o=ov[m.id];
  if(o){const info=m.regions.map(r=>r.info);
   Object.assign(m,o);m.regions.forEach((r,j)=>{r.info=info[j]||r.info;});}
  else m.schematic=true;
  m.regions.forEach(r=>{if(r.x===undefined)r.x=r.cx;if(r.y===undefined)r.y=r.cy;});
  MAPS.push(m);});
 MAPS._extraMerged=true;}
const CONTENT_GROUPS={
 questions:["bank360.js","questions-extra.js","questions-hist2.js","questions-geo2.js","questions-did2.js","questions-wa-edu.js","questions-wa-spec.js","questions-wa-audio.js","questions-gap-did.js","questions-gap-edu.js","questions-gap-spec.js","questions-non-mcq.js","questions-spec-details.js","questions-edu-gaps.js","questions-did-rebalance.js","questions-did-pma.js","questions-reform.js","questions-world-geo.js","questions-identity.js","questions-islamic.js","questions-arch.js","lessons-gaps.js","lessons-gaps2.js"],
 library:["lessons-deep.js","lessons-extra-deep.js","maps-index.js","questions-non-mcq.js","questions-spec-details.js","questions-edu-gaps.js","questions-did-rebalance.js","questions-did-pma.js","questions-reform.js","questions-world-geo.js","questions-identity.js","questions-islamic.js","questions-arch.js","lessons-gaps.js","lessons-gaps2.js"],
 maps:["maps-index.js"]};
const _readyGroups=new Set();
function ensureContent(cb,group){group=group||"questions";
 if(_readyGroups.has(group))return cb(true);
 const scripts=CONTENT_GROUPS[group];let left=scripts.length,okAll=true;
 scripts.forEach(src=>loadScriptOnce(src,ok=>{if(!ok)okAll=false;
  if(--left===0){mergeExtraContent();indexQuestions();
   if(okAll)_readyGroups.add(group);_libraryIndex=null;cb(okAll);}}));}
function contentLoading(what){$("#app").innerHTML=`<div class="result" role="status">${brandMark()}<h2 tabindex="-1">جارٍ فتح ${what}…</h2><p class="meta">يُحمّل المحتوى مرة واحدة ثم يعمل من ذاكرة الجهاز.</p></div>`;}

const DEFAULT_STATE={xp:0,gems:0,hearts:5,done:{},diag:null,mistakes:{},srs:{},
 streak:0,lastDay:null,badges:[],goal:30,exams:0,onboarded:false,
 todayXp:0,todayDate:null,nodesToday:0,freezes:2,history:[],bookPage:null,
 mapSeen:{},mapScores:{},deepScores:{},awarded:{},theme:"auto",readSize:18,voiceAuto:false,examDate:null,bookPos:null,bookmarks:[],bookRead:{},
 activity:{},reviewsToday:0,fixesToday:0,session:null,streakSaved:null,reminderTime:null,flagged:{},
 points:null,pointsLedger:[],trainDeduct:{},deductDay:{date:null,total:0},pointsDay:{date:null,correct:0,grantDate:null,streakDate:null,completion:0},openedContent:{},voiceRate:1,
 voiceInTests:true,voiceInLessons:true,vibration:true,reduceMotion:false};
/* منقّح حالة شامل: يُطبق على الحفظ المحلي وعلى الاستيراد معًا.
   يرفض أي قيمة خارج مجالها حتى لا تُحقن نصوص في الواجهة أو تُسقط المكتبة. */
function sanitizeState(v){
 if(!v||typeof v!=="object"||Array.isArray(v))return null;
 const clean={};
 const validDate=d=>{if(typeof d!=="string")return false;
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d);if(!m)return false;
  const[y,mo,da]=[+m[1],+m[2],+m[3]];
  if(y<2000||y>2100||mo<1||mo>12||da<1||da>31)return false;
  const dt=new Date(Date.UTC(y,mo-1,da));
  return dt.getUTCFullYear()===y&&dt.getUTCMonth()===mo-1&&dt.getUTCDate()===da;};
 const intIn=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
 const caps={xp:1e7,gems:1e6,hearts:1e5,streak:1e4,exams:1e5,todayXp:1e6,nodesToday:1e4,freezes:100,reviewsToday:1e4,fixesToday:1e4};
 if(v.points!==undefined){if(v.points!==null&&!Number.isFinite(v.points))return null;clean.points=v.points===null?null:Math.min(1000000,Math.max(0,Math.floor(v.points)));}
 if(v.voiceRate!==undefined){if(![0.25,0.5,0.75,1,1.25,1.5,1.75,2].includes(v.voiceRate))return null;clean.voiceRate=v.voiceRate;}
 if(v.pointsLedger!==undefined){if(!Array.isArray(v.pointsLedger)||v.pointsLedger.length>200||v.pointsLedger.some(e=>!e||typeof e!=="object"||!validDate(e.d)||!Number.isFinite(e.delta)||typeof e.reason!=="string"||e.reason.length>120||!Number.isFinite(e.balance)))return null;clean.pointsLedger=v.pointsLedger.map(e=>({d:e.d,delta:Math.min(100000,Math.abs(Math.trunc(e.delta))),direction:(e.direction==="out"||e.delta<0)?"out":"in",reason:e.reason,balance:Math.min(1000000,Math.max(0,Math.floor(e.balance)))}));}
 if(v.deductDay!==undefined){const d=v.deductDay;if(!d||typeof d!=="object"||Array.isArray(d)||!(d.date===null||d.date===undefined||validDate(d.date))||!Number.isFinite(d.total??0))return null;clean.deductDay={date:d.date??null,total:Math.min(30,Math.max(0,Math.floor(d.total??0)))};}
 if(v.pointsDay!==undefined){const d=v.pointsDay;if(!d||typeof d!=="object"||Array.isArray(d))return null;const dok=x=>x===null||x===undefined||validDate(x);if(!dok(d.date)||!dok(d.grantDate)||!dok(d.streakDate)||!intIn(d.correct??0,0,30))return null;clean.pointsDay={date:d.date??null,correct:d.correct??0,grantDate:d.grantDate??null,streakDate:d.streakDate??null,completion:intIn(d.completion??0,0,30)?d.completion??0:30};}
 if(v.openedContent!==undefined){if(typeof v.openedContent!=="object"||v.openedContent===null||Array.isArray(v.openedContent)||Object.keys(v.openedContent).length>2000||Object.keys(v.openedContent).some(id=>typeof id!=="string"||id.length>200||id==="__proto__")||Object.values(v.openedContent).some(x=>x!==1&&x!==true))return null;clean.openedContent={...v.openedContent};}
 if(v.trainDeduct!==undefined){if(typeof v.trainDeduct!=="object"||v.trainDeduct===null||Array.isArray(v.trainDeduct)||Object.keys(v.trainDeduct).length>500||Object.entries(v.trainDeduct).some(([k,d])=>k.length>120||k==="__proto__"||!validDate(d)))return null;clean.trainDeduct={...v.trainDeduct};}
 for(const[k,hi]of Object.entries(caps)){
  if(v[k]===undefined)continue;
  if(!intIn(v[k],0,hi))return null;clean[k]=v[k];}
 if(v.goal!==undefined){if(!intIn(v.goal,1,1000))return null;clean.goal=v.goal;}
 if(v.readSize!==undefined){if(![16,18,20,22,24].includes(v.readSize))return null;clean.readSize=v.readSize;}
 if(v.bookPage!==undefined){
  if(v.bookPage!==null&&!intIn(v.bookPage,1,756))return null;
  clean.bookPage=v.bookPage;}
 for(const k of["examDate","lastDay","todayDate"]){
  if(v[k]===undefined)continue;
  if(v[k]!==null&&!validDate(v[k]))return null;clean[k]=v[k];}
 if(v.theme!==undefined){if(!["light","dark","auto"].includes(v.theme))return null;clean.theme=v.theme;}
 for(const k of["voiceAuto","onboarded","voiceInTests","voiceInLessons","vibration","reduceMotion"]){
  if(v[k]===undefined)continue;
  if(typeof v[k]!=="boolean")return null;clean[k]=v[k];}
 if(v.diag!==undefined){
  if(v.diag!==null&&(typeof v.diag!=="object"||Array.isArray(v.diag)||
   !Number.isFinite(v.diag.score)||v.diag.score<0||v.diag.score>100||
   typeof v.diag.advice!=="string"||v.diag.advice.length>2000))return null;
  clean.diag=v.diag===null?null:{score:v.diag.score,advice:v.diag.advice};}
 const pairOk=p=>Array.isArray(p)&&p.length===2&&Number.isInteger(p[0])&&Number.isInteger(p[1])&&p[0]>=0&&p[0]<12&&p[1]>=0&&p[1]<120&&
  (typeof BOOK==="undefined"||!!(BOOK[p[0]]&&BOOK[p[0]].chapters[p[1]]));
 if(v.bookPos!==undefined){if(v.bookPos!==null&&!pairOk(v.bookPos))return null;clean.bookPos=v.bookPos;}
 if(v.bookmarks!==undefined){
  if(!Array.isArray(v.bookmarks)||v.bookmarks.length>500||
   v.bookmarks.some(p=>!pairOk(p)))return null;
  const seen=new Set();clean.bookmarks=[];
  for(const p of v.bookmarks){const key=p[0]+"-"+p[1];
   if(!seen.has(key)){seen.add(key);clean.bookmarks.push([p[0],p[1]]);}}}
 if(v.badges!==undefined){
  if(!Array.isArray(v.badges)||v.badges.length>100||
   v.badges.some(b=>typeof b!=="string"||b.length>100))return null;
  clean.badges=[...new Set(v.badges)];}
 if(v.history!==undefined){
  if(!Array.isArray(v.history)||v.history.length>100||
   v.history.some(h=>!h||typeof h!=="object"||Array.isArray(h)||
    !validDate(h.d)||typeof h.kind!=="string"||h.kind.length>30||
    !Number.isFinite(h.score)||h.score<0||h.score>100||
    !intIn(h.n,0,1000)))return null;
  clean.history=v.history.map(h=>({d:h.d,kind:h.kind,
   unit:typeof h.unit==="string"&&h.unit.length<=30?h.unit:"",score:h.score,n:h.n}));}
 const keyOk=id=>typeof id==="string"&&id.length>0&&id.length<=200&&
  id!=="__proto__"&&id!=="constructor"&&id!=="prototype";
 for(const k of["done","mapSeen","awarded","bookRead","flagged"]){
  if(v[k]===undefined)continue;
  if(typeof v[k]!=="object"||v[k]===null||Array.isArray(v[k])||
   Object.keys(v[k]).length>2000||Object.keys(v[k]).some(id=>!keyOk(id))||
   Object.values(v[k]).some(x=>!(typeof x==="boolean"||intIn(x,0,100))))return null;
  clean[k]={...v[k]};}
 for(const k of["mapScores","deepScores"]){
  if(v[k]===undefined)continue;
  if(typeof v[k]!=="object"||v[k]===null||Array.isArray(v[k])||
   Object.keys(v[k]).length>2000||Object.keys(v[k]).some(id=>!keyOk(id))||
   Object.values(v[k]).some(x=>!Number.isFinite(x)||x<0||x>100))return null;
  clean[k]={...v[k]};}
 if(v.mistakes!==undefined){
  if(typeof v.mistakes!=="object"||v.mistakes===null||Array.isArray(v.mistakes)||
   Object.keys(v.mistakes).length>2000||
   Object.keys(v.mistakes).some(id=>!keyOk(id))||
   Object.values(v.mistakes).some(m=>!m||typeof m!=="object"||Array.isArray(m)||
    (m.t!==undefined&&m.t!==""&&!validDate(m.t))||
    (m.axis!==undefined&&(typeof m.axis!=="string"||m.axis.length>200))))return null;
  clean.mistakes={};for(const[id,m]of Object.entries(v.mistakes))
   clean.mistakes[id]={t:m.t||"",axis:m.axis||""};}
 if(v.srs!==undefined){
  if(typeof v.srs!=="object"||v.srs===null||Array.isArray(v.srs)||
   Object.keys(v.srs).length>2000||
   Object.keys(v.srs).some(id=>!keyOk(id))||
   Object.values(v.srs).some(c=>!c||typeof c!=="object"||Array.isArray(c)||
    !(validDate(c.due)||(Number.isFinite(c.due)&&c.due>0&&c.due<4102444800000))||
    (c.step!==undefined&&!intIn(c.step,0,4))||
    (c.front!==undefined&&(typeof c.front!=="string"||c.front.length>2000))||
    (c.back!==undefined&&(typeof c.back!=="string"||c.back.length>2000))))return null;
  clean.srs={};for(const[id,c]of Object.entries(v.srs))
   clean.srs[id]={front:c.front||"",back:c.back||"",step:c.step||0,
    due:typeof c.due==="number"?new Date(c.due).toISOString().slice(0,10):c.due};}
 if(v.activity!==undefined){
  if(typeof v.activity!=="object"||v.activity===null||Array.isArray(v.activity)||
   Object.keys(v.activity).length>400||
   Object.entries(v.activity).some(([d,x])=>!validDate(d)||!intIn(x,0,100000)))return null;
  clean.activity={...v.activity};}
 if(v.streakSaved!==undefined){
  if(v.streakSaved!==null&&!validDate(v.streakSaved))return null;
  clean.streakSaved=v.streakSaved;}
 if(v.reminderTime!==undefined){
  if(v.reminderTime!==null&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.reminderTime))return null;
  clean.reminderTime=v.reminderTime;}
 if(v.session!==undefined){
  const se=v.session;
  if(se!==null&&(!se||typeof se!=="object"||Array.isArray(se)||
   !["lesson","quiz"].includes(se.kind)||JSON.stringify(se).length>300000))return null;
  if(se===null)clean.session=null;
  else if(se.kind==="lesson"){
   const stepsOk=Array.isArray(se.steps)&&se.steps.length<=40&&se.steps.every(x=>
    x&&typeof x==="object"&&["hook","teach","keys","mcq","tf","match"].includes(x.type)&&
    (x.qid===undefined||x.qid===null||(typeof x.qid==="string"&&x.qid.length<=50)));
   if(![se.tid,se.uid,se.lid].every(x=>typeof x==="string"&&x.length<=50)||
    !intIn(se.i??0,0,40)||!intIn(se.correct??0,0,100)||!intIn(se.asked??0,0,100)||
    (se.steps!==undefined&&!stepsOk))clean.session=null;
   else clean.session={kind:"lesson",tid:se.tid,uid:se.uid,lid:se.lid,
    i:se.i||0,correct:se.correct||0,asked:se.asked||0,
    steps:se.steps?se.steps.map(x=>({type:x.type,qid:x.qid||null,retry:!!x.retry})):undefined,
    qids:Array.isArray(se.qids)?se.qids.filter(x=>typeof x==="string"&&x.length<=50).slice(0,10):undefined};}
  else{
   const qOk=q=>q&&typeof q==="object"&&!Array.isArray(q)&&
    typeof q.q==="string"&&q.q.length<=2000&&
    Array.isArray(q.opts)&&q.opts.length>=2&&q.opts.length<=5&&
    q.opts.every(o=>typeof o==="string"&&o.length<=1000)&&
    Number.isInteger(q.a)&&q.a>=0&&q.a<q.opts.length;
   if(!Array.isArray(se.qs)||!se.qs.length||se.qs.length>80||!se.qs.every(qOk)||
    !intIn(se.i??0,0,80)||!intIn(se.seconds??0,0,20000)||
    !Array.isArray(se.answers||[])||(se.answers||[]).length>80||
    (se.answers||[]).some(x=>!Number.isInteger(x)||x<-1||x>4))clean.session=null;
   else clean.session={kind:"quiz",
    quizKind:typeof se.quizKind==="string"?se.quizKind.slice(0,20):"mini",
    unit:typeof se.unit==="string"?se.unit.slice(0,50):"",
    from:typeof se.from==="string"?se.from.slice(0,20):"exam",
    token:typeof se.token==="string"?se.token.slice(0,80):"",
    qs:se.qs.map(q=>({q:q.q,opts:q.opts,a:q.a,
     why:typeof q.why==="string"?q.why.slice(0,2000):"",
     src:typeof q.src==="string"?q.src.slice(0,500):"",
     axis:typeof q.axis==="string"?q.axis.slice(0,200):"",
     track:typeof q.track==="string"?q.track.slice(0,50):"",
     part:typeof q.part==="string"?q.part.slice(0,100):undefined,
     id:typeof q.id==="string"?q.id.slice(0,50):undefined,
     doc:typeof q.doc==="string"?q.doc.slice(0,500):undefined})),
    i:Math.min(se.i||0,se.qs.length),answers:se.answers||[],seconds:se.seconds||0};}}
 return clean;}
let savedState=null;try{savedState=JSON.parse(localStorage.getItem("mubarati3")||"null");}catch(e){savedState=null;}
/* عند التحميل: إن رُفضت الحالة كلها لحقل فاسد، ننقّح حقلًا حقلًا ونحتفظ بالسليم */
let cleanSaved=sanitizeState(savedState);
if(!cleanSaved&&savedState&&typeof savedState==="object"&&!Array.isArray(savedState)){
 cleanSaved={};for(const k of Object.keys(savedState)){
  const one=sanitizeState({[k]:savedState[k]});
  if(one){Object.assign(cleanSaved,one);continue;}
  /* إنقاذ بعنصر: بطاقة/خطأ فاسد واحد لا يمسح البقية عند التحميل */
  if((k==="srs"||k==="mistakes")&&savedState[k]&&typeof savedState[k]==="object"){
   const kept={};
   for(const[id,item]of Object.entries(savedState[k])){
    const ok=sanitizeState({[k]:{[id]:item}});
    if(ok&&ok[k][id])kept[id]=ok[k][id];}
   cleanSaved[k]=kept;}}}
const cloneDefault=()=>JSON.parse(JSON.stringify(DEFAULT_STATE));
let state={...cloneDefault(),...(cleanSaved||{})};
/* المظهر مفتاح مستقل صغير: فشل حفظ التقدم أو تبويب قديم لا يقتل اختيار النهاري */
try{const _th=String(localStorage.getItem("mutqin.theme")||"").trim().toLowerCase();
 if(["light","dark","auto"].includes(_th))state.theme=_th;
 else if(state.theme)localStorage.setItem("mutqin.theme",state.theme);}catch(e){}
for(const k of ["done","mistakes","srs","mapSeen","mapScores","deepScores","awarded","bookRead"])state[k]=state[k]||{};state.bookmarks=state.bookmarks||[];
state.history=state.history||[];state.activity=state.activity||{};state.flagged=state.flagged||{};
state.pointsLedger=state.pointsLedger||[];state.openedContent=state.openedContent||{};normalizePointsState();
state.pointsDay=state.pointsDay||{date:null,correct:0,grantDate:null,streakDate:null,completion:0};
if(![0.25,0.5,0.75,1,1.25,1.5,1.75,2].includes(state.voiceRate))state.voiceRate=1;
if(state.points===null||state.points===undefined){state.points=100;
 state.pointsLedger.push({d:today(),delta:100,direction:"in",reason:"رصيد ابتدائي للبدء",balance:100});}
if(state.bookPos&&typeof BOOK!=="undefined"){
 const[bp,bc]=state.bookPos;
 if(!BOOK[bp]||!BOOK[bp].chapters[bc])state.bookPos=null;}
if(typeof BOOK!=="undefined")state.bookmarks=(state.bookmarks||[])
 .filter(([bp,bc])=>BOOK[bp]&&BOOK[bp].chapters[bc]);
/* ترحيل مفاتيح أخطاء قديمة (رقم سؤال) إلى مفاتيح مستقرة تشمل بنك المحاكيات */
for(const k of Object.keys(state.mistakes)){if(/^\d+$/.test(k)){state.mistakes["q"+k]=state.mistakes[k];delete state.mistakes[k];}}
delete state.mistakes["q-1"];delete state.srs["err-q-1"];
/* ترحيل بطاقات قديمة غامضة أو بصيغة زمنية خاطئة إلى بطاقات محددة */
for(const[id,c]of Object.entries(state.srs)){
 if(!c||typeof c!=="object"){delete state.srs[id];continue;}
 if(typeof c.due==="number")c.due=new Date(c.due).toISOString().slice(0,10);
 if(!c.front||!c.back){c.front="ما المفهوم المفتاحي الذي يلخص هذا الدرس؟";c.back=c.back||id;}
 c.step=c.step||0;
}
function applySettings(){const dark=state.theme==="dark"||(state.theme!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);document.body.classList.toggle("dark",dark);document.documentElement.dataset.theme=dark?"dark":"light";document.documentElement.style.colorScheme=dark?"only dark":"only light";const _cs=document.querySelector('meta[name="color-scheme"]');if(_cs)_cs.content=dark?"only dark":"only light";document.documentElement.style.background=dark?"#000000":"#eef4ee";document.body.style.background=dark?"#000000":"#eef4ee";document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.content=dark?"#000000":"#eef4ee");
 document.body.classList.toggle("reduce-motion",!!state.reduceMotion);
 document.documentElement.style.setProperty("--read-size",(state.readSize||18)+"px");
 document.documentElement.style.setProperty("--ui-scale",String((state.readSize||18)/18));}
const save=()=>{normalizePointsState();
 /* حارس حفظ: امتلاء التخزين لا يرمي في وجه كل إجراء لاحق؛ نقصّ السجل
    ونحاول مرة، فإن فشل الحفظ بقي التقدم في الذاكرة دون كسر الواجهة. */
 try{localStorage.setItem("mubarati3",JSON.stringify(state));window._saveWarned=0;}
 catch(e){
  try{state.history=(state.history||[]).slice(-10);
   localStorage.setItem("mubarati3",JSON.stringify(state));}
  catch(e2){if(!window._saveWarned){window._saveWarned=1;
    setTimeout(()=>toast("تعذر حفظ التقدم على الجهاز؛ صدّر تقدمك من الإعدادات احتياطًا"),0);}}}
 renderHud();};
const fmtHud=n=>Math.max(0,Math.floor(Number.isFinite(n)?n:0)).toLocaleString("ar-MA-u-nu-latn");
function renderHud(){
 $("#streak").textContent=fmtHud(state.streak);
 const pp=$("#points");if(pp)pp.textContent=fmtHud(pointsBalance());
 $("#hearts").textContent=fmtHud(state.hearts);
 $("#streakPill").setAttribute("aria-label","سلسلة الأيام: "+state.streak+"، نقاط الخبرة: "+state.xp+"، الجواهر: "+state.gems+" — اضغط للتفاصيل وحماية السلسلة");
 const ppl=$("#pointsPill");if(ppl)ppl.setAttribute("aria-label","نقاط التعلم: "+pointsBalance()+" — اضغط لعرض السجل وطرق الكسب");
 $("#heartPill").setAttribute("aria-label","قلوب الإصلاح: "+state.hearts);
}
function touchDay(){
 const t=today();
 if(state.todayDate!==t){state.todayDate=t;state.todayXp=0;state.nodesToday=0;
   state.reviewsToday=0;state.fixesToday=0;
   state.hearts=Math.max(state.hearts,5);}
 if(state.lastDay===t)return;
 const y=new Date(Date.now()-864e5);const ys=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
 if(state.lastDay===ys)state.streak++;
 else if(state.lastDay&&state.streak>0){
  const gap=Math.round((new Date(t)-new Date(state.lastDay))/864e5)-1;
  if(gap>0&&state.freezes>=gap){state.freezes-=gap;state.streakSaved=t;state.streak++;}
  else state.streak=1;}
 else state.streak=1;
 state.lastDay=t;
 ensurePointsDay();
 if(state.pointsDay.streakDate!==t){state.pointsDay.streakDate=t;
  pointsLedgerAdd(POINTS.streak,"سلسلة يومية");}
 /* تقليم: نشاط سنة ومفاتيح مؤرخة 35 يومًا حتى لا يرفض المنقّح الحالة */
 const cut=new Date(Date.now()-366*864e5).toISOString().slice(0,10);
 for(const k of Object.keys(state.activity||{}))if(k<cut)delete state.activity[k];
 const cut35=new Date(Date.now()-35*864e5).toISOString().slice(0,10);
 for(const k of Object.keys(state.awarded||{})){
  const m=k.match(/(\d{4}-\d{2}-\d{2})/);if(m&&m[1]<cut35)delete state.awarded[k];}
 for(const k of Object.keys(state.openedContent||{})){
  const m=k.match(/(\d{4}-\d{2}-\d{2})$/);if(m&&m[1]<cut35)delete state.openedContent[k];}
}
function addHearts(n){state.hearts=Math.max(0,(state.hearts||0)+n);return n;}
function toast(msg){try{let live=document.getElementById("liveStatus");
 if(!live){live=document.createElement("div");live.id="liveStatus";
  live.className="sr-only";live.setAttribute("role","status");
  live.setAttribute("aria-live","polite");document.body.appendChild(live);}
 live.textContent="";setTimeout(()=>live.textContent=msg,30);
 const d=document.createElement("div");d.className="toast";
 d.setAttribute("aria-hidden","true");d.textContent=msg;document.body.appendChild(d);
 setTimeout(()=>d.remove(),3600);}catch(e){}}
function announceLive(msg){try{let live=document.getElementById("liveStatus");if(!live){live=document.createElement("div");live.id="liveStatus";live.className="sr-only";live.setAttribute("role","status");live.setAttribute("aria-live","polite");document.body.appendChild(live);}live.textContent="";setTimeout(()=>live.textContent=msg,30);}catch(e){}}
function buzz(ms){try{if(state.vibration!==false&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
const PRAISE=["أحسنت","إجابة موفقة","هذا هو الإتقان","واصل، أنت تتقدم","دقيق","ممتاز"];
let praiseIx=0;const nextPraise=()=>PRAISE[praiseIx++%PRAISE.length];
function award(n){touchDay();state.xp+=n;state.todayXp+=n;
 state.activity[today()]=(state.activity[today()]||0)+n;
 const b=[[100,"بداية موفقة"],[300,"مثابر"],[600,"جاهزية متقدمة"],[1000,"بطل المباراة"]];
 for(const[x,name]of b)if(state.xp>=x&&!state.badges.some(old=>cleanLabel(old)===name)){
  state.badges.push(name);state.gems+=10;toast("شارة جديدة: "+name+" · +10 جواهر ");buzz(60);}
 save();}

/* الهوية: ميم مغربية داخل خاتم ثماني، زمردي ونحاسي على ورقي — لا تميمة */
const brandMark=(cls="")=>`<span class="brand-seal ${cls}" aria-hidden="true">م</span>`;


/* نقاط التعلم تحفيزية فقط: لا شراء ولا تحويل ولا سحب ولا قيمة نقدية،
   ولا تقفل أي درس أو اختبار؛ تُكسب من الإجابة الصحيحة والإكمال
   والسلسلة والحد الأدنى اليومي. */
const POINTS={start:100,dailyFloor:30,lesson:10,deep:10,paper:20,mini:10,unit:10,diag:10,
 correct:1,correctCap:30,lessonDone:10,quizDone:10,quizBonus:5,reviewDone:5,streak:10};
function normalizePointsValue(v){return Number.isFinite(v)?Math.max(0,Math.floor(v)):0;}
function normalizePointsState(){
 if(state.points!==null&&state.points!==undefined)state.points=normalizePointsValue(state.points);
 state.pointsLedger=(Array.isArray(state.pointsLedger)?state.pointsLedger:[]).map(e=>{
  const raw=Number.isFinite(e&&e.delta)?Math.trunc(e.delta):0;
  return {d:e&&e.d,delta:Math.abs(raw),direction:(e&&e.direction==="out")||raw<0?"out":"in",
   reason:String((e&&e.reason)||""),balance:normalizePointsValue(e&&e.balance)};});
 if(!state.deductDay||typeof state.deductDay!=="object")state.deductDay={date:null,total:0};
 state.deductDay.total=Math.min(30,normalizePointsValue(state.deductDay.total));}
function pointsBalance(){normalizePointsState();return state.points??0;}
function pointsLedgerAdd(delta,reason){
 const before=pointsBalance(),requested=Number.isFinite(delta)?Math.trunc(delta):0;
 state.points=Math.max(0,before+requested);
 const actual=state.points-before;
 state.pointsLedger=(state.pointsLedger||[]).concat(
  [{d:today(),delta:Math.abs(actual),direction:actual<0?"out":"in",reason,balance:state.points}]).slice(-100);
 return actual;}
function earnPoints(n,reason,quiet){
 n=normalizePointsValue(n);if(!n)return 0;const actual=pointsLedgerAdd(n,reason);save();
 if(!quiet)toast("+"+actual+" نقطة تعلم  رصيدك "+pointsBalance());
 return actual;}
function ensurePointsDay(){
 const d=state.pointsDay||(state.pointsDay={date:null,correct:0,grantDate:null,streakDate:null});
 if(d.date!==today()){d.date=today();d.correct=0;d.completion=0;}
 if(d.grantDate!==today()&&pointsBalance()<POINTS.dailyFloor){
  d.grantDate=today();
  pointsLedgerAdd(POINTS.dailyFloor-pointsBalance(),"حد أدنى يومي لمواصلة التعلم");}}
function earnCompletion(n,reason){
 ensurePointsDay();const d=state.pointsDay;
 const room=Math.max(0,30-(d.completion||0));
 const give=Math.min(n,room);if(!give)return 0;
 d.completion=(d.completion||0)+give;
 return earnPoints(give,reason);}
function earnCorrectPoint(){
 ensurePointsDay();const d=state.pointsDay;
 if(d.correct>=POINTS.correctCap)return;
 d.correct++;pointsLedgerAdd(POINTS.correct,"إجابة صحيحة");save();}
/* لا خصم نقاط على الأخطاء أبدًا: الخطأ موضع تعلم وإصلاح. */
const TRAINING_KINDS=new Set(["unit","mistakes","flagged","focus"]);
function trainingDeduction(errors){
 return {errors:Math.max(0,Math.floor(errors||0)),pct:0,deduct:0};}
function trainingKey(kind,unit){return kind+":"+(unit||"");}
function trainingDisclosure(){
 return "النقاط تحفيزية فقط: لا خصم على الأخطاء، وإعادة المحاولة مجانية دائمًا، ولا يُقفل أي تعلم عند نفاد الرصيد.";}
function pointsWalletSheet(){
 ensurePointsDay();save();
 const rows=(state.pointsLedger||[]).slice(-100).reverse().map(e=>
  `<div class="axis-row"><span>${esc(e.d)} · ${esc(e.reason)}</span><b class="${e.direction==="out"?"weak":"strong"}">${e.direction==="out"?"خصم ":"+"}${normalizePointsValue(e.delta)}</b></div>`).join("")
  ||'<p class="meta">لا حركات بعد.</p>';
 sheet("info","نقاط التعلم ",
  `<p><b>رصيدك: ${pointsBalance()} نقطة.</b> النقاط داخل مُتقِن فقط: لا تُشترى ولا تُحوَّل ولا تُسحب ولا قيمة نقدية لها.</p>
   <p>كل الدروس والاختبارات والمحاكاة والمراجعة والكتاب والخرائط مفتوحة دائمًا؛ النقاط مكافأة إنجاز وسجل تقدم، لا بوابة.</p>
   <p>الكسب: إجابة صحيحة +${POINTS.correct} (حتى ${POINTS.correctCap} يوميًا)، إكمال درس +${POINTS.lessonDone}، إكمال اختبار بنتيجة 40% فأكثر +${POINTS.quizDone} (+${POINTS.quizBonus} عند 60% فأكثر)، بسقف مكافآت إكمال 30 نقطة يوميًا، بطاقة مراجعة +1، إكمال تدريب أخطاء/مراجعة +${POINTS.reviewDone}، سلسلة يومية +${POINTS.streak}، وحد أدنى يومي يرفع رصيدك إلى ${POINTS.dailyFloor} إن نقص عنه. لا خصم على الأخطاء أبدًا.</p>
   <h3>سجل النقاط</h3>${rows}`,
  "تم",closeSheet);}
function supportSheet(){pointsWalletSheet();}
const allLessons=()=>TRACKS.flatMap(t=>t.units.flatMap(u=>u.lessons.map(l=>({...l,tid:t.id,uid:u.id,tcolor:t.color}))));
const flatIndex=id=>allLessons().findIndex(l=>l.id===id);
/* قفل الإتقان: العقدة تفتح بإنهاء سابقتها في المسار نفسه، وكل المحتوى مجاني */
function nodeState(t,u,l){
 const seq=t.units.flatMap(x=>x.lessons);
 const i=seq.findIndex(x=>x.id===l.id);
 if(state.done[l.id])return"done";
 const prevOk=i===0||state.done[seq[i-1].id];
 if(!prevOk)return"locked-mastery";
 return"current";
}
const TRACK_ICONS={};const UNIT_ICONS={};const LESSON_ICONS=[];

let view="home";const navStack=[];let restoringNav=false;let _histReady=false;
let pendingRoute=null,currentRoute="home";
const SECTION_ROUTES={history:{view:"home",unit:"hist",label:"التاريخ"},
 citizenship:{view:"home",unit:"cit",label:"المواطنة"},
 geography:{view:"home",unit:"geo",label:"الجغرافيا"},
 education:{view:"home",track:"education",label:"علوم التربية"},
 didactics:{view:"home",track:"didactics",label:"ديداكتيك الاجتماعيات"}};
function parseRoute(hash){
 const raw=decodeURIComponent(String(hash||"").replace(/^#/,"")).trim();
 const parts=raw.split("/").filter(Boolean);
 if(!parts.length)return{view:"home",route:"home"};
 if(SECTION_ROUTES[parts[0]])return{...SECTION_ROUTES[parts[0]],route:parts[0]};
 if(parts[0]==="section"&&SECTION_ROUTES[parts[1]])return{...SECTION_ROUTES[parts[1]],route:parts[1]};
 if(["home","exam","oral","library","maps","diagnostic"].includes(parts[0]))
  return{view:parts[0],route:raw,sub:parts[1]||null};
 return{view:"home",route:"home"};}
function applyRoute(r){
 if(!r)return;
 const target=r.unit?document.querySelector("#unit-"+r.unit)
  :r.track?document.querySelector("#track-"+r.track)
  :r.view==="library"&&r.sub==="book"?document.querySelector("#libraryBook")
  :r.view==="library"&&r.sub==="maps"?document.querySelector("#libraryMaps")
  :r.view==="maps"&&r.sub?document.querySelector("#mapCard"+r.sub)||document.querySelector('[data-map-id="'+(window.CSS&&CSS.escape?CSS.escape(r.sub):r.sub)+'"]')
  :r.view==="exam"&&r.sub==="search"?document.querySelector("#qSearch")
  :r.view==="oral"&&r.sub==="paper"?document.querySelector("#oralPaperBtn"):null;
 if(!target)return;
 const det=target.closest("details");if(det)det.open=true;
 if(target.tagName==="DETAILS")target.open=true;
 target.scrollIntoView?.({block:"start"});
 if(target.id==="qSearch")target.focus({preventScroll:true});
 else{const h=target.querySelector("summary,h1,h2,h3")||target;
  if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}}
function histPush(v){if(!_histReady)return;try{history.pushState({mutqin:1,view:v,route:currentRoute},"","#"+currentRoute);}catch(e){}}
let _layerSeq=0;
function layerPush(){if(!_histReady)return;_layerSeq++;
 try{history.pushState({mutqin:1,layer:_layerSeq,view:view,route:currentRoute},"","#"+currentRoute);}catch(e){}}
function pushNav(label,restore){if(restoringNav)return;
 /* إعادة الدخول الذاتي (فصل تالٍ، بطاقة مراجعة تالية) لا تكدّس ضغطات
    رجوع ميتة: إدخال واحد لكل سياق، تُحدّث وجهته بأحدث حالة. */
 const top=navStack[navStack.length-1];
 if(top&&top.label===label){top.restore=restore;return;}
 histPush(view);
 navStack.push({label,restore});if(navStack.length>20)navStack.shift();}
function show(v,route){stopSpeak();window._resultScreen=false;
 const r=(route&&typeof route==="object")?route:(v&&typeof v==="object")?v:parseRoute(route||v);
 v=r.view;pendingRoute=r;currentRoute=r.route||v;
 const _group=v==="library"?"library":v==="maps"?"maps":"questions";
 if(["exam","library","maps","diagnostic"].includes(v)&&!_readyGroups.has(_group)){
  if(_histReady&&!restoringNav&&v!==view)histPush(v);
  view=v;document.body.dataset.view=v;document.querySelectorAll("#bottomNav button").forEach(b=>{b.classList.toggle("active",b.dataset.view===v);if(b.dataset.view===v)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});contentLoading(v==="library"?"المكتبة":v==="maps"?"الخرائط":"التدريب");
  ensureContent(ok=>{if(view!==v)return;
   if(!ok)return lazyFail("المحتوى","show('"+v+"')");
   restoringNav=true;try{show(v,r);}finally{restoringNav=false;}},_group);return;}
 if(_histReady&&!restoringNav&&v!==view)histPush(v);
 if(typeof quizCtx!=="undefined"&&quizCtx&&quizCtx.timer){clearInterval(quizCtx.timer);quizCtx.timer=null;saveQuizSession();}
 if(typeof oralTimer!=="undefined"&&oralTimer){clearInterval(oralTimer);oralTimer=null;}
 view=v;document.body.dataset.view=v;document.title=({home:"مُتقِن لمباراة التعليم",exam:"التدريب — مُتقِن",oral:"الشفوي — مُتقِن",library:"المكتبة — مُتقِن",maps:"الخرائط — مُتقِن",diagnostic:"التشخيص — مُتقِن"})[v]||"مُتقِن لمباراة التعليم";if(v!=="diagnostic")window._activeSession=null;
 navStack.length=0;closeSheet();applySettings();
 document.querySelectorAll("#bottomNav button").forEach(b=>{const on=b.dataset.view===v||(v==="diagnostic"&&b.dataset.view==="exam");
  b.classList.toggle("active",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
 ({home,diagnostic:()=>quiz("diag"),exam:examHome,oral,library,maps})[v]();
 window.scrollTo(0,0);
 const h=document.querySelector("#app h1,#app h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true});}
 if(pendingRoute&&(pendingRoute.unit||pendingRoute.track||pendingRoute.sub))
  setTimeout(()=>applyRoute(pendingRoute),30);}
document.querySelectorAll("#bottomNav button").forEach(b=>b.onclick=()=>show(b.dataset.view));
document.querySelectorAll(".section-links a").forEach(a=>a.addEventListener("click",e=>{
 e.preventDefault();show(parseRoute(a.getAttribute("href")));}));
window.addEventListener("hashchange",()=>{if(location.hash==="#app")return;
 if(!_histReady)return;
 const r=parseRoute(location.hash);
 if(r.route===currentRoute&&r.view===view)return;
 restoringNav=true;try{show(r);}finally{restoringNav=false;}});
/* استمرارية التركيز: بعد كل انتقال سؤال/بطاقة/فصل يُركّز العنوان حتى لا
   يسقط مستخدم لوحة المفاتيح/قارئ الشاشة إلى body ويعيد التبويب من الأعلى */
function focusHeading(){
 /* أولوية صريحة: نص السؤال قبل عنوان الدرس/الصفحة (قوائم المحددات
    تُحسم بترتيب المستند، فكان سؤال الدرس المعمق يركّز عنوان الدرس) */
 const h=document.querySelector("#deepQuiz .q-text")||
  document.querySelector("#deepQuiz h2")||
  document.querySelector("#app .q-text")||
  document.querySelector("#app h1,#app h2")||
  document.querySelector("#app .teach,#app .speech");
 if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
$("#heartPill").onclick=()=>sheet("info","قلوب الإصلاح ",
"الخطأ لا يحرمك من التعلم ولا ينقص قلبًا. تزيد قلوبك كلما اجتزت درسًا أو درسًا معمقًا أو اختبار موقع، وتُستعاد بإصلاح الأخطاء والمراجعة، دون سقف. هي مؤشر تشجيع لا عقوبة.",
 "حسنًا",closeSheet);
function settingsToggle(label,on,fn){
 return `<div class="settings-row" role="group" aria-label="${label}">
 <button class="btn ${on?"gold":"ghost"}" data-toggle="${fn}" data-val="true" aria-pressed="${on}" onclick="${fn}(true)">${label}: تشغيل</button>
 <button class="btn ${!on?"gold":"ghost"}" data-toggle="${fn}" data-val="false" aria-pressed="${!on}" onclick="${fn}(false)">${label}: إيقاف</button></div>`;}
function refreshSettingsInPlace(){
 const vals={setVoiceInTests:state.voiceInTests!==false,
  setVoiceInLessons:state.voiceInLessons!==false,
  setVoiceAuto:state.voiceAuto===true,
  setReduceMotion:!!state.reduceMotion,
  setVibration:state.vibration!==false};
 document.querySelectorAll("[data-toggle]").forEach(b=>{
  const on=vals[b.dataset.toggle]===(b.dataset.val==="true");
  b.className="btn "+(on?"gold":"ghost");
  b.setAttribute("aria-pressed",String(on));});
 const choices={theme:state.theme,readSize:String(state.readSize),
  goal:String(state.goal),voiceRate:String(state.voiceRate)};
 document.querySelectorAll("[data-choice]").forEach(b=>{
  const on=choices[b.dataset.choice]===b.dataset.val;
  b.className="btn "+(on?"gold":"ghost");
  b.setAttribute("aria-checked",String(on));b.removeAttribute("aria-pressed");});}
$("#settingsPill").onclick=()=>sheet("info","الإعدادات",
 `<label class="book-search">ابحث في الإعدادات<input type="search" id="settingsSearch" placeholder="صوت، خط، تذكير…" oninput="filterSettings(this.value)"></label>
 <section class="settings-group" data-k="صوت اختبارات دروس سرعة قراءة تلقائي">
  <h3>الصوت</h3>
  <p><b>الصوت في الاختبارات</b> — يسري فورًا على كل الاختبارات والمحاكيات: عند الإيقاف تتوقف القراءة الجارية وتختفي أزرار الاستماع والإيقاف المؤقت والسرعة داخل الاختبار.</p>
  ${settingsToggle("الصوت في الاختبارات",state.voiceInTests!==false,"setVoiceInTests")}
  <p><b>الصوت في الدروس</b> — مستقل تمامًا: إيقافه لا يؤثر في الاختبارات، وإيقاف صوت الاختبارات لا يؤثر في الدروس.</p>
  ${settingsToggle("الصوت في الدروس",state.voiceInLessons!==false,"setVoiceInLessons")}
  <p>قراءة السؤال تلقائيًا عند ظهوره (حيث الصوت مفعّل)</p>
  ${settingsToggle("التشغيل التلقائي",state.voiceAuto===true,"setVoiceAuto")}
  <p>سرعة القراءة الافتراضية المحفوظة</p>
  <div class="settings-row" role="radiogroup" aria-label="سرعة القراءة">${VOICE_RATES.map((r,i,arr)=>`<button class="btn ${state.voiceRate===r?"gold":"ghost"}" role="radio" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" data-choice="voiceRate" data-val="${r}" aria-checked="${state.voiceRate===r}" onclick="setVoiceRate(${r})">×${r}</button>`).join("")}</div>
  <p class="meta">القراءة بصوت آلي من محرك نطق جهازك، لا صوت بشري. قد يعالج مزوّد محرك النطق نص السؤال وفق سياسته.</p>
 </section>
 <section class="settings-group" data-k="مظهر ليلي خط حركة اهتزاز وصولية">
  <h3>المظهر والوصولية</h3>
  <div class="settings-row" role="radiogroup" aria-label="المظهر"><button class="btn ${state.theme!=="dark"&&state.theme!=="light"?"gold":"ghost"}" role="radio" aria-posinset="1" aria-setsize="3" onkeydown="radioKeys(event)" data-choice="theme" data-val="auto" aria-checked="${state.theme!=="dark"&&state.theme!=="light"}" onclick="setTheme('auto')">تلقائي</button><button class="btn ${state.theme==="light"?"gold":"ghost"}" role="radio" aria-posinset="2" aria-setsize="3" onkeydown="radioKeys(event)" data-choice="theme" data-val="light" aria-checked="${state.theme==="light"}" onclick="setTheme('light')">نهاري</button>
  <button class="btn ${state.theme==="dark"?"gold":"ghost"}" role="radio" aria-posinset="3" aria-setsize="3" onkeydown="radioKeys(event)" data-choice="theme" data-val="dark" aria-checked="${state.theme==="dark"}" onclick="setTheme('dark')">وضع ليلي أسود</button></div>
  <p>حجم خط القراءة</p><div class="settings-row" role="radiogroup" aria-label="حجم خط القراءة">
  ${[16,18,20,22,24].map((n,i,arr)=>`<button class="btn ${state.readSize===n?"gold":"ghost"}" role="radio" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" data-choice="readSize" data-val="${n}" aria-checked="${state.readSize===n}" aria-label="حجم خط القراءة ${n}" onclick="setReadSize(${n})">${n}</button>`).join("")}</div>
  <p>تقليل الحركة والرسوم المتحركة</p>
  ${settingsToggle("تقليل الحركة",!!state.reduceMotion,"setReduceMotion")}
  <p>اهتزاز تأكيد الإجابة</p>
  ${settingsToggle("الاهتزاز",state.vibration!==false,"setVibration")}
 </section>
 <section class="settings-group" data-k="هدف تذكير مباراة خطة">
  <h3>خطتك</h3>
  <p>هدفك اليومي (نقاط خبرة)</p><div class="settings-row" role="radiogroup" aria-label="الهدف اليومي">
  ${[10,20,30,50].map((m,i,arr)=>`<button class="btn ${state.goal===m?"gold":"ghost"}" role="radio" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" data-choice="goal" data-val="${m}" aria-checked="${state.goal===m}" onclick="setGoalSetting(${m})">${m} نقطة</button>`).join("")}</div>
  <p>تاريخ المباراة ووقت تذكير يومي داخل التطبيق فقط (لا إشعارات ولا إذن إشعارات؛ يظهر التنبيه أثناء استعمالك التطبيق في ذلك الوقت)</p>
  <div class="settings-row"><label>تاريخ المباراة<input type="date" id="examDateSetting" class="date-input" value="${esc(state.examDate||"")}" aria-label="تاريخ المباراة"></label><label>وقت التذكير<input type="time" id="reminderSetting" class="date-input" value="${esc(state.reminderTime||"")}" aria-label="وقت التذكير اليومي"></label></div>
  <button class="btn ghost" onclick="savePlanSettings()">حفظ الخطة</button>
 </section>
 <section class="settings-group" data-k="تثبيت تطبيق دون إنترنت اتصال">
  <h3>التثبيت ودون إنترنت</h3>
  <p class="meta" id="installStatus">${window.matchMedia&&matchMedia("(display-mode: standalone)").matches?"مُتقِن يعمل الآن كتطبيق مثبّت.":window._installPrompt?"يمكنك تثبيت مُتقِن على جهازك لفتحه كتطبيق.":"إن لم يظهر زر التثبيت، استعمل «إضافة إلى الشاشة الرئيسية» من قائمة متصفحك."}</p>
  <p class="meta">حالة الاتصال: <b id="onlineStatus">${navigator.onLine?"متصل":"دون إنترنت — المحتوى المحفوظ يعمل"}</b></p>
  ${window._installPrompt?'<button class="btn" onclick="installApp()">تثبيت مُتقِن</button>':""}
  <p class="meta">حزمة دون اتصال: الأسئلة والدروس والخرائط ونص الكتاب كاملًا (نحو 1MB مضغوطًا و4MB على الجهاز)، دون الصفحات المصورة الثقيلة. تُحفظ على جهازك فقط.</p>
  <button class="btn ghost" id="offlinePackBtn" onclick="downloadOfflinePack()">تنزيل حزمة دون اتصال</button>
  <p class="meta" id="offlinePackStatus" role="status" aria-live="polite"></p>
 </section>
 <section class="settings-group" data-k="نقاط تقدم تصدير استيراد إعادة تعيين خصوصية">
  <h3>النقاط والتقدم والخصوصية</h3>
  <div class="settings-row"><button class="btn ghost" onclick="supportSheet()">نقاط التعلم وسجلها </button></div>
  <p class="meta">تقدمك وأخطاؤك ونقاطك محفوظة على جهازك فقط ولا تُرسل إلى خادم، ولا حساب ولا تحليلات. محتوى تعليمي تأهيلي مستقل: لا صفة رسمية له ولا ضمان للنجاح في المباراة.</p>
  <p>تقدمك المحلي</p><div class="settings-row">
  <button class="btn ghost" onclick="exportProgress()">تصدير التقدم</button>
  <button class="btn ghost" onclick="importProgress()">استيراد التقدم</button></div>
  <button class="btn ghost" style="margin-top:10px" onclick="resetProgressConfirm()">إعادة تعيين التقدم…</button>
 </section>`,
 "تم",closeSheet);
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();window._installPrompt=e;});
window.addEventListener("appinstalled",()=>{window._installPrompt=null;toast("ثُبّت مُتقِن على جهازك");});
const MAP_SHARDS=49; /* عدد ملفات maps-map-N.js: خريطة لكل مدخل في MAPS */
async function downloadOfflinePack(){
 const btn=document.querySelector("#offlinePackBtn"),st=document.querySelector("#offlinePackStatus");
 const files=[...new Set([...CONTENT_GROUPS.questions,...CONTENT_GROUPS.library,...CONTENT_GROUPS.maps,...Array.from({length:MAP_SHARDS},(_,i)=>"maps-map-"+i+".js"),"book-index.js",...Array.from({length:9},(_,i)=>"book-part-"+i+".js")])];
 if(btn)btn.disabled=true;let done=0,failed=0;
 try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist();}catch(e){}
 let cursor=0;
 const worker=async()=>{while(cursor<files.length){const f=files[cursor++];
  try{const r=await fetch(f+"?v=20261230b");if(!r.ok)throw 0;await r.arrayBuffer();
   if(window.caches){let hit=null;for(let t=0;t<6&&!hit;t++){hit=await caches.match(f+"?v=20261230b");if(!hit)await new Promise(ok=>setTimeout(ok,50));}if(!hit)throw 0;}}catch(e){failed++;}
  done++;if(st)st.textContent="حُفظ وتُحقق "+done+" من "+files.length+" ملفًا"+(failed?" ("+failed+" تعذر)":"")+"…";}};
 await Promise.all([worker(),worker(),worker(),worker()]);
 if(st)st.textContent=failed?("اكتمل جزئيًا: تعذر التحقق من "+failed+" من "+files.length+". أعد المحاولة متصلًا."):("اكتملت حزمة دون اتصال وتُحقق منها: "+files.length+" ملفًا محفوظة على جهازك.");
 if(btn)btn.disabled=false;toast(failed?"حزمة دون اتصال جزئية":"حزمة دون اتصال جاهزة");}
async function installApp(){const p=window._installPrompt;if(!p)return toast("استعمل «إضافة إلى الشاشة الرئيسية» من قائمة متصفحك");
 p.prompt();const r=await p.userChoice;window._installPrompt=null;
 toast(r&&r.outcome==="accepted"?"جارٍ تثبيت مُتقِن":"أُلغي التثبيت");closeSheet();}
window.addEventListener("offline",()=>toast("انقطع الاتصال — المحتوى المحفوظ يعمل دون إنترنت"));
window.addEventListener("online",()=>toast("عاد الاتصال"));
function filterSettings(q){
 q=String(q||"").trim();let visible=0;
 document.querySelectorAll(".settings-group").forEach(g=>{
  const show=!q||searchMatch(g.dataset.k+" "+g.textContent,q);
  g.style.display=show?"":"none";if(show)visible++;});
 let msg=document.querySelector("#settingsNoResults");
 if(!msg){msg=document.createElement("p");msg.id="settingsNoResults";
  msg.className="meta";msg.setAttribute("aria-live","polite");
  const inp=document.querySelector("#settingsSearch");
  if(inp&&inp.parentElement)inp.parentElement.after(msg);}
 msg.textContent=visible?"":"لا إعدادات مطابقة لبحثك.";}
function setVoiceInTests(on){state.voiceInTests=on;
 if(!on){if(voiceCtx&&voiceCtx.context==="test")stopSpeak();
  document.querySelectorAll('[data-voice-context="test"]').forEach(el=>el.remove());}
 save();
 toast(on?"صوت الاختبارات مفعّل":"أُوقف الصوت في كل الاختبارات");
 refreshSettingsInPlace();}
function setVoiceInLessons(on){state.voiceInLessons=on;
 if(!on){if(voiceCtx&&voiceCtx.context==="lesson")stopSpeak();
  document.querySelectorAll('[data-voice-context="lesson"]').forEach(el=>el.remove());}
 save();
 toast(on?"صوت الدروس مفعّل":"أُوقف الصوت في الدروس");
 refreshSettingsInPlace();}
function setReduceMotion(on){state.reduceMotion=on;save();applySettings();
 refreshSettingsInPlace();}
function setVibration(on){state.vibration=on;save();if(on)buzz(30);
 refreshSettingsInPlace();}
function resetProgressConfirm(){
 sheet("info","إعادة تعيين التقدم؟",
  "<p>سيُحذف تقدمك ونقاطك وسلاسلك وأخطاؤك وبطاقات مراجعتك وموضعك في الكتاب من هذا الجهاز، وتبقى إعدادات الصوت والمظهر والخط والخطة. لا يمكن التراجع. صدّر تقدمك أولًا إن أردت الاحتفاظ به.</p>",
  "نعم، أعد التعيين",()=>{
   const keep={theme:state.theme,readSize:state.readSize,goal:state.goal,
    examDate:state.examDate,reminderTime:state.reminderTime,
    voiceAuto:state.voiceAuto,voiceRate:state.voiceRate,
    voiceInTests:state.voiceInTests,voiceInLessons:state.voiceInLessons,
    vibration:state.vibration,reduceMotion:state.reduceMotion,onboarded:true};
   state={...cloneDefault(),...keep};
   state.points=POINTS.start;
   state.pointsLedger=[{d:today(),delta:POINTS.start,direction:"in",
    reason:"رصيد ابتدائي بعد إعادة التعيين",balance:POINTS.start}];
   window._activeSession=null;lessonCtx=null;quizCtx=null;
   save();applySettings();closeSheet();show("home");
   toast("أُعيد تعيين التقدم؛ رصيدك الابتدائي "+POINTS.start+" نقطة");});}
function exportProgress(){closeSheet();
 const data=JSON.stringify(state);
 sheet("info","تصدير التقدم",
 `<p>نزّل ملف تقدمك واحفظه؛ به تستعيده على جهاز آخر. أو انسخ النص احتياطًا.</p>
  <button class="btn gold" onclick="downloadProgressFile()">تنزيل ملف التقدم</button>
  <textarea class="recall" id="exportBox" readonly aria-label="بياناتك المصدّرة">${esc(data)}</textarea>`,
 "تم",closeSheet);}
function downloadProgressFile(){
 const blob=new Blob([JSON.stringify(state)],{type:"application/json;charset=utf-8"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="mutqin-progress.json";a.rel="noopener";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
 toast("جارٍ تنزيل ملف التقدم");}
function importProgress(){closeSheet();
 sheet("info","استيراد التقدم",
 `<p>الصق نص التقدم المصدر ثم اضغط استيراد. سيستبدل تقدمك الحالي.</p>
  <textarea class="recall" id="importBox" aria-label="استيراد بياناتك" placeholder="الصق هنا…"></textarea>`,
 "استيراد",()=>{try{const raw=document.querySelector("#importBox").value;
   if(!raw||raw.length>2000000)throw 0;
   const v=JSON.parse(raw);
   let clean=sanitizeState(v);
   if(!clean&&v&&typeof v==="object"&&!Array.isArray(v)){
    clean={};for(const k of Object.keys(v)){
     const one=sanitizeState({[k]:v[k]});if(one)Object.assign(clean,one);}}
   if(!clean||!Object.keys(clean).length)throw 0;
   state={...cloneDefault(),...clean};window._activeSession=null;
   if(state.points===null||state.points===undefined){state.points=POINTS.start;
    state.pointsLedger=[{d:today(),delta:POINTS.start,direction:"in",reason:"رصيد ابتدائي",balance:POINTS.start}];}
   state.pointsLedger=state.pointsLedger||[];state.openedContent=state.openedContent||{};
   state.pointsDay=state.pointsDay||{date:null,correct:0,grantDate:null,streakDate:null,completion:0};
   normalizePointsState();ensurePointsDay();applySettings();
   if(quizCtx&&quizCtx.timer)clearInterval(quizCtx.timer);
   if(typeof oralTimer!=="undefined"&&oralTimer)clearInterval(oralTimer);
   lessonCtx=null;quizCtx=null;save();closeSheet();show("home");}
  catch(e){sheet("info","نص غير صالح","تعذر قراءة نص التقدم؛ تحقق من نسخه كاملًا.","حسنًا",closeSheet);}});}
if(window.matchMedia)matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if(state.theme==="auto")applySettings();});
function setTheme(theme){state.theme=theme;applySettings();
 try{localStorage.setItem("mutqin.theme",theme);}catch(e){}
 save();refreshSettingsInPlace();}
window.addEventListener("storage",e=>{if(e.key!=="mutqin.theme")return;
 const t=String(e.newValue||"").trim().toLowerCase();
 if(["light","dark","auto"].includes(t)&&t!==state.theme){state.theme=t;applySettings();
  if(typeof refreshSettingsInPlace==="function")refreshSettingsInPlace();}});
function setVoiceAuto(on){state.voiceAuto=on;if(!on)stopSpeak();save();refreshSettingsInPlace();}
function setReadSize(n){state.readSize=n;save();applySettings();refreshSettingsInPlace();}
function setGoalSetting(m){state.goal=m;save();refreshSettingsInPlace();}
function savePlanSettings(){const d=document.querySelector("#examDateSetting"),
 r=document.querySelector("#reminderSetting");
 state.examDate=d&&d.value?d.value:null;
 state.reminderTime=r&&r.value?r.value:null;save();toast("حُفظت خطتك ");}
$("#streakPill").onclick=()=>sheet("info","سلسلة الأيام ",
 `<p>سلسلتك <b>${state.streak}</b> يوم · لديك <b>${state.freezes}</b> حماية سلسلة.</p>
  <p>نقاط الخبرة  <b>${state.xp}</b> · هدف اليوم ${state.goal} نقطة، أنجزت منها ${state.todayXp}.</p>
  <p>الجواهر  <b>${state.gems}</b> من الإنجازات والمهام والصناديق. حماية السلسلة تحفظ سلسلتك يوم غياب واحد.</p>
  <div class="settings-row" style="margin-top:10px"><button class="btn gold" onclick="buyFreeze()">حماية سلسلة · 50 </button></div>`,
 "حسنًا",closeSheet);
const _pp=$("#pointsPill");if(_pp)_pp.onclick=()=>pointsWalletSheet();
function buyFreeze(){if(state.gems<50){toast("تحتاج 50 جوهرة  أكمل مهام اليوم");return;}
 state.gems-=50;state.freezes++;save();toast("أضيفت حماية سلسلة ");buzz(40);$("#streakPill").click();}

let sheetReturnFocus=null;
function setBackgroundInert(on){
 const phone=document.querySelector("#shell");
 if(phone){if(on)phone.setAttribute("inert","");else phone.removeAttribute("inert");}}
function sheet(kind,title,body,btnLabel,onBtn){
 if(!document.querySelector("#sheetRoot .sheet")){sheetReturnFocus=document.activeElement;layerPush();}
 window._sheetAction=(kind==="good"||kind==="bad")?onBtn:null;
 $("#sheetRoot").innerHTML=`<div class="sheet ${kind}" role="dialog" aria-modal="true" aria-label="${esc(String(title).replace(/<[^>]*>/g,""))}"><button class="sheet-close" aria-label="إغلاق" onclick="closeSheet()">✕</button><h3>${title}</h3><div>${body}</div>
  <button class="btn ${kind==="bad"?"":"gold"}" id="sheetBtn">${btnLabel}</button>${kind==="good"||kind==="bad"?"":'<button class="btn ghost" id="sheetCancel">إلغاء</button>'}</div>`;
 $("#sheetBtn").onclick=onBtn;const _sc=$("#sheetCancel");if(_sc)_sc.onclick=()=>closeSheet();
 setBackgroundInert(true);
 const sh=document.querySelector("#sheetRoot .sheet");
 if(sh){sh.scrollTop=0;const h=sh.querySelector("h3");
  if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
}
function closeSheet(){$("#sheetRoot").innerHTML="";window._sheetAction=null;
 if(window._sheetCancelHook){const h=window._sheetCancelHook;window._sheetCancelHook=null;h();}
 const safeHome=view==="home"&&state.onboarded&&!window._activeSession
  &&!window._resultScreen;
 if(!document.querySelector("#viewer"))setBackgroundInert(false);
 if(sheetReturnFocus&&sheetReturnFocus.focus&&document.contains(sheetReturnFocus))
  sheetReturnFocus.focus({preventScroll:true});
 sheetReturnFocus=null;}
function confetti(){
 const colors=["#12a56f","#f5b301","#2470c9","#e5484d","#7c4dbd"];
 let h='<div class="confetti" aria-hidden="true">';
 for(let i=0;i<50;i++)h+=`<i style="left:${Math.random()*100}%;background:${colors[i%5]};animation-delay:${Math.random()*.7}s;transform:rotate(${Math.random()*360}deg)"></i>`;
 document.body.insertAdjacentHTML("beforeend",h+"</div>");
 setTimeout(()=>document.querySelector(".confetti")?.remove(),3400);
}

/* ---------- البداية ---------- */
let onbStep=0;
function onboarding(){
 const steps=[
  `<div class="hero">${brandMark()}
   <h1>مُتقِن لمباراة التعليم</h1>
   <p>تعلّم عن التاريخ والحضارة — بالقراءة تزدهر الحضارات</p>
   <p class="reading">رفيقك للاستعداد لمباراة التعليم في الاجتماعيات: تاريخ وجغرافيا ومواطنة وديداكتيك وعلوم تربية ومقابلة شفوية، في مسار واحد متدرج.</p></div>
   <div class="card"><p class="reading">هذا التطبيق لا يعدك بالنجاح، لكنه يؤهلك لتكون مستعدًا لاجتياز مباراة التعليم. نرجو لك توفيقًا ونجاحًا ميسرًا بتوفيق الله.</p>
   <div id="onbQuiz" class="onb-cta"><button class="btn gold" onclick="onbQuick()">جرّب سؤالًا سريعًا </button></div>
   <button class="btn" onclick="onbStep=1;onboarding()">تعرّف على التطبيق</button><button class="btn ghost" onclick="startApp()">تخطَّ وابدأ</button></div>`,
  `<div class="card"><h2 style="margin-top:0">كيف يعمل مُتقِن؟</h2>
   ${[["مساري","عقد قصيرة متدرجة تفتح بالإتقان، بهدف يومي وسلسلة أيام ومراجعة متباعدة."],["التدريب","تشخيص يرسم خريطة قوتك وضعفك، ومحاكيات بأوزان المباراة وتصحيح مفسر."],["الكتاب","الكتاب الوافي مقسمًا داخل التطبيق: اقرأ وابحث وضع علامات واستأنف من حيث توقفت."],["الخرائط","خرائط تفاعلية باختبار موقع، ولوحات تعليمية ودروس معمقة في المكتبة."],["الشفوي","وضعيات مهنية بمؤقتات رسمية وشبكة تقييم ذاتي من 80."]].map(([t,d])=>`<div class="axis-row"><span><b>${t}</b> — ${d}</span></div>`).join("")}
   <button class="btn" onclick="onbStep=2;onboarding()">التالي</button>
   <button class="btn ghost" onclick="onbStep=0;onboarding()">رجوع</button></div>`,
  `<div class="card"><h2 style="margin-top:0">خطتك الشخصية</h2>
   <h3>ما هدفك اليومي من نقاط الخبرة؟</h3>
   <div class="goal-grid" role="radiogroup" aria-label="الهدف اليومي من نقاط الخبرة">
    ${[[10,"خفيف"],[20,"متوازن"],[30,"جاد"],[50,"مكثف"]].map(([m,l])=>
     `<button class="goal ${state.goal===m?"sel":""}" role="radio" aria-checked="${state.goal===m}" aria-posinset="${[10,20,30,50].indexOf(m)+1}" aria-setsize="4" onkeydown="radioKeys(event)" onclick="setGoal(${m},this)">${m} نقطة<small>${l}</small></button>`).join("")}
   </div>
   <h3>تاريخ المباراة (اختياري)</h3>
   <p class="meta">إن حددته، نحسب لك الأيام المتبقية ووتيرة المراجعة المناسبة.</p>
   <input type="date" id="examDateInput" class="date-input" value="${esc(state.examDate||"")}" aria-label="تاريخ المباراة">
   <button class="btn" onclick="startApp(true)">ابدأ بالتشخيص أولًا </button>
   <button class="btn ghost" onclick="startApp()">ابدأ رحلتي من المسار</button>
   <button class="btn ghost" onclick="onbStep=1;onboarding()">رجوع</button>
   <p class="meta" style="text-align:center">محتوى تعليمي مبني على بطاقات التوصيف والأطر المرجعية · مؤشرات تقديرية لا تضمن النجاح</p></div>`];
 $("#app").innerHTML=`<div class="onb-dots" role="img" aria-label="خطوة ${onbStep+1} من 3">${[0,1,2].map(i=>`<i class="${i===onbStep?"on":""}"></i>`).join("")}</div>`+steps[onbStep];
}
function radioKeys(e){const g=e.currentTarget.closest('[role=radiogroup]');if(!g)return;
 const items=[...g.querySelectorAll('[role=radio]:not(:disabled)')];const i=items.indexOf(e.currentTarget);
 if(e.key==="Home"||e.key==="End"){e.preventDefault();const n=e.key==="Home"?items[0]:items[items.length-1];if(n){n.focus();if(!g.dataset.manual)n.click();}return;}
 let n=null;if(e.key==='ArrowDown'||e.key==='ArrowLeft')n=items[(i+1)%items.length];
 else if(e.key==='ArrowUp'||e.key==='ArrowRight')n=items[(i-1+items.length)%items.length];
 if(n){e.preventDefault();n.focus();if(!g.dataset.manual)n.click();}}
function onbQuick(){const box=document.querySelector("#onbQuiz");if(!box)return;
 box.innerHTML=`<p class="q-text" style="font-size:19px">في أي سنة وقعت معركة الزلاقة التي انتصر فيها المرابطون؟</p>
 <div role="radiogroup" data-manual="1" aria-label="خيارات الإجابة">${["1086م","1147م","1212م"].map((o,i,arr)=>`<button class="opt" role="radio" aria-checked="false" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" onclick="onbAnswer(${i},this)"><span class="letter">${"أبج"[i]}</span>${o}</button>`).join("")}</div>
 <p class="meta" id="onbMsg" aria-live="polite"></p>`;}
function onbAnswer(i,el){const ok=i===0;
 document.querySelectorAll("#onbQuiz .opt").forEach((b,j)=>{b.disabled=true;b.setAttribute("aria-checked",String(j===i));
  if(j===0)b.classList.add("right");else if(j===i)b.classList.add("wrong");});
 const m=document.querySelector("#onbMsg");
 if(m)m.textContent=ok?"أحسنت! هكذا يعمل مُتقِن: سؤال، تصحيح مفسر، وتقدم محسوب. أكمل التعرف على التطبيق."
  :"الصحيح 1086م. هكذا يعمل مُتقِن: كل خطأ يتحول إلى مراجعة متباعدة. أكمل التعرف على التطبيق.";
 buzz(ok?40:80);}
function setGoal(m,el){state.goal=m;save();
 document.querySelectorAll(".goal").forEach(g=>{g.classList.remove("sel");g.setAttribute("aria-checked","false");});el.classList.add("sel");el.setAttribute("aria-checked","true");}
function startApp(diag){const d=document.querySelector("#examDateInput");if(d&&d.value)state.examDate=d.value;
 state.onboarded=true;touchDay();save();show(diag?"diagnostic":"home");}

/* ---------- مهام اليوم والإحصاءات والمتابعة ---------- */
function dailyQuests(){return[
 {id:"node",t:"أنهِ عقدة في المسار",cur:Math.min(1,state.nodesToday||0),goal:1,reward:5},
 {id:"review",t:"راجع 5 بطاقات متباعدة",cur:Math.min(5,state.reviewsToday||0),goal:5,reward:5},
 {id:"fix",t:"أصلح 3 أخطاء سابقة",cur:Math.min(3,state.fixesToday||0),goal:3,reward:5}];}
function claimQuest(id){const q=dailyQuests().find(x=>x.id===id);
 const key="quest:"+today()+":"+id;
 if(!q||q.cur<q.goal||state.awarded[key])return;
 state.awarded[key]=1;state.gems+=q.reward;save();
 toast("مهمة منجزة +"+q.reward+" جواهر ");buzz(50);home();}
function nextCurrentNode(){for(const t of TRACKS)for(const u of t.units)
 for(const l of u.lessons)if(nodeState(t,u,l)==="current")
  return{t,u,l};return null;}
function statsSheet(){
 const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);
  const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  return{k,xp:state.activity[k]||0,label:"الأحد الاثنين الثلاثاء الأربعاء الخميس الجمعة السبت".split(" ")[d.getDay()]};});
 const mx=Math.max(1,...days.map(d=>d.xp));
 const hist=(state.history||[]).slice(-6).reverse();
 sheet("info","إحصاءاتي ",
 `<p>نقاط آخر 7 أيام</p>${days.map(d=>`<div class="axis-row"><span>${d.label}</span><b>${d.xp} </b></div>
   <div class="bar" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.round(Math.round(d.xp/mx*100))))}"><i style="width:${Math.round(d.xp/mx*100)}%"></i></div>`).join("")}
  <p>سلسلتك ${state.streak} يوم · حمايات ${state.freezes} · شارات ${state.badges.length} · محاكيات ${state.exams}</p>
  ${hist.length?`<p>آخر النتائج</p>${hist.map(h=>`<div class="axis-row"><span>${h.d} · ${h.kind==="oral"?"شفوي":"محاكاة "+h.n+" سؤالًا"}</span><b>${(h.score/5).toFixed(1)}/20</b></div>`).join("")}`:"<p class=\"meta\">لا نتائج محاكاة بعد.</p>"}
  <button class="btn gold" onclick="shareProgress()">شارك تقدمي </button>`,
 "حسنًا",closeSheet);}
function shareProgress(){
 const doneN=allLessons().filter(l=>state.done[l.id]).length;
 const text=`أتقدم في «مُتقِن لمباراة التعليم»: ${state.xp} نقطة خبرة، سلسلة ${state.streak} يوم، أنجزت ${doneN} درسًا و${state.exams} محاكاة.`;
 if(/Android/.test(navigator.userAgent)&&location.protocol==="file:")try{const r=window.prompt("share:"+text,"");if(r!==null)return;}catch(e){}
 if(navigator.share)navigator.share({title:"مُتقِن لمباراة التعليم",text}).catch(()=>{});
 else if(navigator.clipboard&&navigator.clipboard.writeText)
  navigator.clipboard.writeText(text).then(()=>toast("نُسخ ملخص تقدمك ")).catch(()=>toast(text));
 else toast(text);}
function openChest(uid){const key="chest:"+uid;
 const u=TRACKS.flatMap(t=>t.units).find(x=>x.id===uid);
 const done=u&&u.lessons.every(l=>state.done[l.id]);
 if(!done)return sheet("info","صندوق الوحدة ","أنهِ دروس هذه الوحدة لفتح الصندوق وكسب 10 جواهر.","حسنًا",closeSheet);
 if(state.awarded[key])return sheet("info","صندوق الوحدة ","فتحت هذا الصندوق من قبل وكسبت جواهره. تابع الوحدة التالية!","حسنًا",closeSheet);
 state.awarded[key]=1;state.gems+=10;save();confetti();buzz(70);
 sheet("good","صندوق الوحدة ","فتحت الصندوق: +10 جواهر  تستبدلها بحماية سلسلة من زر السلسلة في الشريط العلوي.","رائع!",()=>{closeSheet();home();});}

/* ---------- المسار ---------- */
function paperReadiness(){
 /* جاهزية تقديرية شفافة: إنجاز دروس المسار المرتبط + آخر نتيجة محاكاة
    إن وجدت، بلا ادعاء تنبؤ بالنتيجة. */
 const hist=(state.history||[]).filter(h=>h.kind==="paper"||h.kind==="mini");
 return TRACKS.map(t=>{
  const mine=hist.filter(h=>h.kind==="mini"||String(h.unit||"").split(":")[0]===t.id);
  const last=mine.length?mine[mine.length-1].score:null;
  const lessons=t.units.flatMap(u=>u.lessons);
  const done=lessons.filter(l=>state.done[l.id]).length;
  const cover=lessons.length?done/lessons.length*100:0;
  const pct=Math.round(last===null?cover:cover*.6+last*.4);
  return{t,done,total:lessons.length,pct,last};});}
function home(){
 if(!state.onboarded)return onboarding();
 touchDay();ensurePointsDay();
 const total=allLessons().length,doneN=allLessons().filter(l=>state.done[l.id]).length;
 const due=Object.values(state.srs).filter(x=>x.due<=today()).length;
 const pct=Math.min(100,Math.round(state.todayXp/state.goal*100));
 const nx=nextCurrentNode(),mistN=Object.keys(state.mistakes).length;
 const cont=state.session?{t:"استأنف جلستك المحفوظة",d:state.session.kind==="lesson"?"درس لم يكتمل — عد إلى خطوتك نفسها":"محاكاة لم تكتمل — إجاباتك ومؤقتك محفوظة",fn:"resumeSession()",go:"استئناف"}
  :due?{t:"مراجعة اليوم المستحقة",d:due+" بطاقة — أعلى تثبيت بأقل وقت",fn:"review()",go:"ابدأ المراجعة"}
  :mistN>=3?{t:"أصلح أخطاءك السابقة",d:mistN+" سؤالًا ينتظر الإصلاح",fn:"quiz('mistakes')",go:"ابدأ الإصلاح"}
  :nx?{t:nx.l.title,d:nx.t.title+" · "+nx.u.title+" · نحو "+(nx.l.minutes||10)+" دقائق",fn:`lesson('${nx.t.id}','${nx.u.id}','${nx.l.id}')`,go:"ابدأ الدرس"}
  :{t:"حاكِ ورقة كاملة",d:"اختر ورقة بأوزان المباراة الرسمية",fn:"show('exam')",go:"إلى التدريب"};
 let h=`<div class="page-head"><div><h1>مساري اليوم</h1>
  <p class="meta">${doneN} من ${total} درسًا منجزًا${state.diag?` · مؤشرك الأولي ${state.diag.score}%`:""}${state.examDate?` · المباراة بعد ${Math.max(0,Math.ceil((new Date(state.examDate)-new Date(today()))/864e5))} يوم`:""}</p></div>
  ${brandMark()}</div>`;
 /* إجراء واحد رئيسي */
 h+=`<section class="card primary-action" aria-labelledby="nextActionTitle">
   <p class="q-kind">خطوتك التالية</p>
   <h2 id="nextActionTitle">${esc(cont.t)}</h2><p>${esc(cont.d)}</p>
   <button class="btn primary-cta" onclick="${cont.fn}">${cont.go}</button>
   ${!state.diag&&!state.session?`<p class="meta">لم تجرِ التشخيص بعد؟ <button class="link-btn" onclick="show('diagnostic')">اختبار التأهل التشخيصي (16 سؤالًا)</button></p>`:""}
  </section>`;
 if(state.streakSaved===today())h+=`<p class="notice">حماية السلسلة أنقذت سلسلتك (${state.streak} يوم). عدت اليوم، وهذا هو المهم.</p>`;
 /* خطة اليوم */
 h+=`<div class="home-grid"><section class="card" aria-labelledby="planTitle">
   <div class="row spread"><h2 id="planTitle">خطة اليوم</h2>
   <button class="btn ghost small" onclick="statsSheet()">إحصاءاتي</button></div>
   <div class="today"><div class="ring" role="img" aria-label="هدف اليوم: أنجزت ${pct} بالمئة" style="background:conic-gradient(var(--emerald) ${pct*3.6}deg,var(--track) 0)"><span>${pct}%</span></div>
   <div class="grow"><p><b>هدف اليوم: ${state.goal} نقطة خبرة</b></p>
   <p class="meta">أنجزت ${state.todayXp} · مراجعة مستحقة: ${due} · أخطاء تنتظر: ${mistN}</p>
   ${state.badges.length?state.badges.map(b=>`<span class="chip gold">${esc(cleanLabel(b))}</span>`).join(""):""}</div></div>
   ${dailyQuests().map(q=>{const key="quest:"+today()+":"+q.id,claimed=state.awarded[key];
    const qp=Math.round(q.cur/q.goal*100);
    return `<div class="axis-row"><span>${claimed?"مطالب بها: ":q.cur>=q.goal?"منجزة: ":""}${q.t}</span><b>${q.cur}/${q.goal}</b></div>
    <div class="bar" role="progressbar" aria-label="${esc(q.t)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${qp}"><i style="width:${qp}%"></i></div>
    ${q.cur>=q.goal&&!claimed?`<button class="btn gold small" onclick="claimQuest('${q.id}')">طالب بـ${q.reward} جواهر</button>`:""}`;}).join("")}
  </section>`;
 /* جاهزية الأوراق */
 h+=`<section class="card" aria-labelledby="readyTitle"><h2 id="readyTitle">جاهزية الأوراق</h2>
   <p class="meta">مؤشر تقديري من إنجاز الدروس وآخر محاكاة، لا يضمن النجاح.</p>
   ${paperReadiness().map(r=>`<div class="axis-row"><span>${esc(r.t.title)} <span class="meta">(${esc(r.t.weight)})</span></span><b>${r.pct}%</b></div>
    <div class="bar" role="progressbar" aria-label="جاهزية ${esc(r.t.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.pct}"><i style="width:${r.pct}%"></i></div>
    <p class="meta">${r.done}/${r.total} درسًا${r.last===null?" · لا محاكاة بعد":` · آخر محاكاة ${r.last}%`}</p>`).join("")}
   <p><button class="link-btn" onclick="show('exam')">حاكِ ورقة بأوزانها الرسمية</button></p>
  </section></div>`;
 /* مسارات قابلة للطي */
 h+=`<h2 class="section-title">مسارات الإعداد</h2>`;
 for(const t of TRACKS){
  const lessons=t.units.flatMap(u=>u.lessons);
  const tDone=lessons.filter(l=>state.done[l.id]).length;
  const hasCurrent=nx&&nx.t.id===t.id;
  h+=`<details class="card track" id="track-${t.id}" ${hasCurrent?"open":""}>
   <summary><span class="track-swatch" style="background:${t.color}" aria-hidden="true"></span>
   <span class="grow"><span class="card-title">${esc(t.title)}</span>
   <span class="card-sub">${esc(t.weight)} · ${esc(t.desc)} · أنجزت ${tDone}/${lessons.length}</span></span></summary>`;
  for(const u of t.units){
   const unitDone=u.lessons.every(l=>state.done[l.id]);
   h+=`<section class="unit" id="unit-${u.id}" aria-labelledby="unitTitle-${u.id}">
    <h3 id="unitTitle-${u.id}">${esc(u.title)}</h3>
    <ol class="lesson-list">${u.lessons.map((l,i)=>{
     const st=nodeState(t,u,l);
     const stTxt=st==="done"?"منجز":st.startsWith("locked")?"مقفل — أنهِ الدرس السابق":"الدرس الحالي";
     return `<li><button class="lesson-row ${st==="done"?"done":st.startsWith("locked")?"locked":"current"}"
       aria-label="${esc(l.title)} — ${stTxt}"${st==="current"&&nx&&nx.l.id===l.id?' aria-current="step"':""}
       onclick="tapNode('${t.id}','${u.id}','${l.id}','${st}')">
       <span class="status-dot ${st==="done"?"done":""}">${st==="done"?"تم":i+1}</span>
       <span class="grow"><span class="card-title">${esc(l.title)}</span>
       <span class="card-sub">${stTxt} · نحو ${l.minutes||10} دقائق</span></span>
       <span aria-hidden="true">‹</span></button></li>`;}).join("")}</ol>
    <div class="row unit-actions">
     <button class="btn ghost small" onclick="${unitDone?`quiz('unit','${u.id}')`:`sheet('info','تدريب الوحدة مقفل','أنهِ دروس هذه الوحدة لفتح تدريبها.','حسنًا',closeSheet)`}">تدريب الوحدة${unitDone?"":" (مقفل)"}</button>
     <button class="btn ghost small" onclick="openChest('${u.id}')">صندوق الوحدة${unitDone?"":" (مقفل)"}</button>
    </div></section>`;}
  h+=`</details>`;}
 h+=`<footer class="page-foot">محتوى تعليمي مبني على بطاقات توصيف مباراة التعليم والأطر المرجعية والدستور المغربي. مؤشرات الجاهزية تقديرية ولا تضمن النجاح.</footer>`;
 $("#app").innerHTML=h;
}
function tapNode(tid,uid,lid,st){
 if(st==="locked-mastery")return sheet("info","درس مقفل","أنهِ الدرس السابق في هذا المسار لفتحها. الفتح بالإتقان لا بالدفع.","حسنًا",closeSheet);
 lesson(tid,uid,lid);
}

/* ---------- الدرس التفاعلي ---------- */
let lessonCtx=null;
function resumeSession(){if(!_readyGroups.has("questions")){contentLoading("جلستك");ensureContent(ok=>ok?resumeSession():lazyFail("جلستك","resumeSession()"));return;}const se=state.session;if(!se)return show("home");
 if(se.kind==="lesson"){
  const t=TRACKS.find(x=>x.id===se.tid),u=t&&t.units.find(x=>x.id===se.uid),
   l=u&&u.lessons.find(x=>x.id===se.lid);
  if(!l){state.session=null;save();return show("home");}
  pushNav("lesson",()=>show("home"));
  const byId=id=>allQuestions().find(q=>qKey(q)===id);
  let steps;
  if(Array.isArray(se.steps)&&se.steps.length){
   let teachIx=0;
   steps=se.steps.map(x=>x.type==="hook"?{type:"hook",text:l.body[0]}
    :x.type==="teach"?{type:"teach",text:l.body[1+teachIx++]}
    :x.qid?{type:x.type,q:byId(x.qid),retry:!!x.retry}:{type:x.type})
    .filter(x=>x.type!=="mcq"&&x.type!=="tf"||x.q);
  }else{
   const savedQs=(se.qids||[]).map(byId).filter(Boolean);
   steps=[{type:"hook",text:l.body[0]}];
   l.body.slice(1).forEach(p=>steps.push({type:"teach",text:p}));
   steps.push({type:"keys"});
   savedQs.forEach((q,i)=>steps.push({type:["mcq","tf","mcq"][i%3],q}));
   if(l.key.length>=3)steps.push({type:"match"});
  }
  lessonCtx={t,u,l,steps,i:se.i||0,
   correct:se.correct||0,asked:se.asked||0,sel:null,paired:{},matchSel:null,combo:0};
  window._activeSession="lesson";renderStep();return;}
 if(se.kind==="quiz"&&Array.isArray(se.qs)&&se.qs.length){
  pushNav("quiz",()=>show(se.from||"exam"));
  quizCtx={kind:se.quizKind,unit:se.unit,from:se.from||"exam",qs:se.qs,token:se.token,
   i:se.i||0,answers:se.answers||[],sel:null,
   seconds:se.seconds||0,timer:null,combo:0,
   pointsAtStart:normalizePointsValue(se.pointsAtStart??pointsBalance())};
  window._activeSession="quiz";
  if(quizCtx.i>=quizCtx.qs.length)return finishQuiz();
  renderQ();
  if(quizCtx.seconds)quizCtx.timer=setInterval(()=>{if(quizCtx.paused)return;quizCtx.seconds--;
   const el=$("#timer");if(el)el.textContent=fmt(quizCtx.seconds);
  if(quizCtx.seconds===60)announceLive("تبقّت دقيقة واحدة");
   if(quizCtx.seconds===30)announceLive("تبقّت 30 ثانية");
   if(quizCtx.seconds===10)announceLive("تبقّت 10 ثوانٍ");
   if(quizCtx.seconds%15===0)saveQuizSession();
   if(quizCtx.seconds<=0)finishQuiz();},1000);
  return;}
 state.session=null;save();show("home");}

/* كل المحتوى مفتوح دائمًا؛ النقاط تحفيزية لا بوابة. */
function lessonGate(title,proceed){
 if(typeof proceed==="function")proceed();}
function lesson(tid,uid,lid){if(!_readyGroups.has("questions")){contentLoading("الدرس");ensureContent(ok=>ok?lesson(tid,uid,lid):lazyFail("الدرس","show('home')"));return;}pushNav("lesson",()=>show("home"));
 const _t0=TRACKS.find(x=>x.id===tid),_u0=_t0.units.find(x=>x.id===uid),_l0=_u0.lessons.find(x=>x.id===lid);
 lessonGate(_l0.title,()=>startLessonNow(tid,uid,lid),null,
  state.done[lid]?0:POINTS.lesson,"lesson:"+lid);}
function startLessonNow(tid,uid,lid){
 const t=TRACKS.find(x=>x.id===tid),u=t.units.find(x=>x.id===uid),l=u.lessons.find(x=>x.id===lid);
 const qs=shuffle(QUESTIONS.filter(q=>q.unit===uid)).slice(0,3);
 /* شرائح: خطّاف، فقرات، مفاهيم، ثم ممارسة بأنواع متنوعة */
 const steps=[{type:"hook",text:l.body[0]}];
 l.body.slice(1).forEach(p=>steps.push({type:"teach",text:p}));
 steps.push({type:"keys"});
 qs.forEach((q,i)=>steps.push({type:["mcq","tf","mcq"][i%3],q}));
 if(l.key.length>=3)steps.push({type:"match"});
 lessonCtx={t,u,l,steps,i:0,correct:0,asked:0,sel:null,paired:{},matchSel:null,combo:0};
 window._activeSession="lesson";
 renderStep();
}
function saveLessonSession(){const c=lessonCtx;if(!c||c.finished)return;
 state.session={kind:"lesson",tid:c.t.id,uid:c.u.id,lid:c.l.id,
  i:c.i+(c.pendingNext?1:0),
  correct:c.correct,asked:c.asked,
  steps:c.steps.map(x=>({type:x.type,qid:x.q?qKey(x.q):null,retry:!!x.retry}))};save();}
function exitLesson(){stopSpeak();
 if(lessonCtx&&lessonCtx.i>0)sheet("info","تخرج من الدرس؟",
  "تقدمك محفوظ؛ ستجد زر الاستئناف في الرئيسية وتعود إلى خطوتك نفسها.",
  "احفظ واخرج",()=>{saveLessonSession();closeSheet();show("home");});
 else show("home");}
function lessonShell(inner){
 const c=lessonCtx,pct=Math.round(c.i/c.steps.length*100);
 saveLessonSession();
 $("#app").innerHTML=`<div class="lesson-top">
   <button class="x-btn" onclick="exitLesson()" aria-label="خروج">×</button>
   <div class="bar" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.round(pct)))}"><i style="width:${pct}%"></i></div>
   <span class="hud-pill hearts"><span class="hud-ico heart"></span><b>${state.hearts}</b></span></div>
   ${inner}`;
 window.scrollTo(0,0);
}
function renderStep(){
 const c=lessonCtx,s=c.steps[c.i];
 if(!s)return finishLesson();
 if(s.type==="hook"||s.type==="teach"){
  lessonShell(`<div class="row" style="align-items:flex-start">${brandMark("sm")}
    <div class="speech">${s.type==="hook"?"انتبه لهذه الفكرة المحورية ":"تابع معي…"}</div></div>
   <p class="meta" style="margin-top:16px">${c.t.title} ← ${c.u.title} ← ${c.l.title}</p>
   <p class="teach">${s.text}</p>
   <button class="btn" onclick="nextStep()">فهمت، تابع</button>`);
  focusHeading();
 }else if(s.type==="keys"){
  lessonShell(`<p class="q-kind"> المفاهيم المفتاحية</p>
   <h2 class="q-text">احفظ هذه العلامات</h2>
   <div class="key-list">${c.l.key.map(k=>`<span class="chip" style="font-size:16px;padding:8px 16px">${k}</span>`).join("")}</div>
   <p class="meta">ستتحول إلى بطاقات مراجعة متباعدة بعد إنهاء العقدة.</p>
   <button class="btn" onclick="nextStep()">إلى الممارسة </button>`);
  focusHeading();
 }else if(s.type==="mcq"||s.type==="tf"){
  renderQuestion(s.q,s.type==="tf");
 }else if(s.type==="match"){
  renderMatch();
 }
}
function nextStep(){stopSpeak();lessonCtx.pendingNext=false;lessonCtx.i++;closeSheet();renderStep();}
function shuffledQ(q){
 const order=shuffle(q.opts.map((_,i)=>i));
 return {...q,opts:order.map(i=>q.opts[i]),a:order.indexOf(q.a),_orig:q,_order:order};
}
function renderQuestion(rawQ,asTF){
 const c=lessonCtx;let q=asTF?shuffledQ(rawQ):withFifthOption(rawQ);c.curQ=q;c.sel=null;c.hintUsed=false;
 if(asTF){
  /* صواب/خطأ: نعرض الجواب الصحيح أو بديلًا خاطئًا كقضية */
  const truth=Math.random()<.5;
  const claimOrig=truth?rawQ.a:(rawQ.a+1)%rawQ.opts.length;
  const claim=rawQ.opts[claimOrig];
  c.tfTruth=truth;
  lessonShell(`<p class="q-kind">صواب أم خطأ؟ · ${esc(q.part||q.axis||"")}</p>
   ${q.doc?`<p class="meta"> ${esc(q.doc)}</p>`:""}<h2 class="q-text">${esc(q.q)}</h2>
   ${ttsRow(q.q,[claim,"صواب","خطأ"],q,claimOrig)}<div class="card" style="text-align:center;font-size:20px;font-weight:800">«${esc(claim)}»</div>
   <div class="tf-row" role="radiogroup" data-manual="1" aria-label="صواب أم خطأ">
    <button class="tf" id="tfT" role="radio" aria-checked="false" aria-posinset="1" aria-setsize="2" onkeydown="radioKeys(event)" onclick="pickTF(true)">صواب</button>
    <button class="tf" id="tfF" role="radio" aria-checked="false" aria-posinset="2" aria-setsize="2" onkeydown="radioKeys(event)" onclick="pickTF(false)">× خطأ</button></div>
   <button class="btn" id="checkBtn" disabled style="margin-top:16px" onclick="checkTF()">تحقق</button>`);
  focusHeading();autoVoice(q,questionText(q.q,[claim,"صواب","خطأ"]),claimOrig,"lesson");
 }else{
  lessonShell(`<p class="q-kind">${c.steps[c.i]&&c.steps[c.i].retry?"إعادة تثبيت — ":""}اختر الجواب الصحيح · ${esc(q.part||q.axis||"")}</p>
   ${q.doc?`<p class="meta"> ${esc(q.doc)}</p>`:""}<h2 class="q-text">${esc(q.q)}</h2>
   ${ttsRow(q.q,q.opts,q)}<div role="radiogroup" data-manual="1" aria-label="خيارات الإجابة">${q.opts.map((o,i,arr)=>`<button class="opt" role="radio" aria-checked="false" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" onclick="pickOpt(${i},this)"><span class="letter">${"أبجده"[i]}</span>${esc(o)}</button>`).join("")}</div>
   <button class="btn ghost" id="hintBtn" style="margin-top:8px" onclick="hintOpt()"> تلميح: احذف بديلًا خاطئًا</button>
   <button class="btn" id="checkBtn" disabled style="margin-top:8px" onclick="checkMCQ()">تحقق</button>`);
  focusHeading();autoVoice(q,questionText(q.q,q.opts),null,"lesson");
 }
}
function hintOpt(){const c=lessonCtx,q=c.curQ;if(!q||c.hintUsed)return;
 c.hintUsed=true;c.combo=0;
 const wrong=q.opts.map((_,i)=>i).filter(i=>i!==q.a&&i<4);
 const drop=wrong[Math.floor(Math.random()*wrong.length)];
 document.querySelectorAll(".opt").forEach((b,j)=>{
  if(j===drop){b.disabled=true;b.classList.add("hinted-out");
   if(c.sel===j){c.sel=null;$("#checkBtn").disabled=true;}}});
 const h=$("#hintBtn");if(h){h.disabled=true;h.textContent="استُعمل التلميح ";}}
function pickOpt(i,el){lessonCtx.sel=i;
 document.querySelectorAll(".opt").forEach(o=>{o.classList.remove("sel");o.setAttribute("aria-checked","false");});
 el.classList.add("sel");el.setAttribute("aria-checked","true");
 $("#checkBtn").disabled=false;}
function pickTF(v){lessonCtx.sel=v;
 $("#tfT").classList.toggle("sel",v===true);$("#tfF").classList.toggle("sel",v===false);
 $("#tfT").setAttribute("aria-checked",String(v===true));
 $("#tfF").setAttribute("aria-checked",String(v===false));
 $("#checkBtn").disabled=false;}
function loseHeart(){/* بيداغوجيا الخطأ: لا عقوبة ولا حرمان من التعلم */}
function feedback(ok,q,nextLabel="تابع"){
 const c=lessonCtx;c.asked++;c.pendingNext=true;
 if(ok&&c.steps[c.i]&&c.steps[c.i].retry)recordFix(q._orig||q);
 if(ok){c.correct++;c.combo=(c.combo||0)+1;buzz(35);earnCorrectPoint();
  const combo=c.combo>=3?` <span class="chip gold">سلسلة ×${c.combo} </span>`:"";
  const comboKey="combo:"+c.l.id+":"+today()+":"+c.combo;
  if((c.combo===3||c.combo===5)&&!state.awarded[comboKey]){
   state.awarded[comboKey]=1;award(2);}
  sheet("good",nextPraise()+combo,
   `<p>${esc(q.why)}</p><p class="src">المصدر المرجعي: ${esc(q.src)}</p>`,nextLabel,nextStep);saveLessonSession();}
 else{loseHeart();c.combo=0;buzz([60,40,60]);
  recordError(q);
  /* إعادة السؤال المخطئ مرة واحدة قبل نهاية الدرس: لحظة التعلم الأقوى */
  const cur=c.steps[c.i];
  if(cur&&!cur.retry){const raw=q._orig||q;
   c.steps.splice(c.steps.length-(c.steps.some(x=>x.type==="match")?1:0),0,
    {type:"mcq",q:raw,retry:true});}
  saveLessonSession();
  sheet("bad","ليس تمامًا ",
   `<p><b>الصحيح:</b> ${esc(q.opts[q.a])}. ${esc(q.why)}</p><p class="src">المصدر المرجعي: ${esc(q.src)} · سيعود هذا السؤال قبل نهاية الدرس لتثبيته، وأضيف إلى تدريب أخطائك</p>`,
   "تابع",nextStep);}
}
function checkMCQ(){stopSpeak();const c=lessonCtx,q=c.curQ;
 document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;
  if(j===q.a)b.classList.add("right");else if(j===c.sel)b.classList.add("wrong");});
 $("#checkBtn").disabled=true;feedback(c.sel===q.a,q);}
function checkTF(){stopSpeak();const c=lessonCtx,q=c.curQ;
 $("#tfT").disabled=$("#tfF").disabled=true;$("#checkBtn").disabled=true;
 feedback(c.sel===c.tfTruth,q);}
function normKeyText(t){return String(t).replace(/[ً-ٰٟ]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");}
function conceptClue(lesson,key,used){
 const sentences=lesson.body.flatMap(p=>p.split(/(?<=[.!؟،؛:])\s+/)).map(x=>x.trim()).filter(x=>x.length>12);
 const nkey=normKeyText(key);
 const tokens=nkey.replace(/[^\p{L}\p{N} ]/gu," ").split(/\s+/).filter(w=>w.length>2);
 let best="",score=-1;
 for(const sent of sentences){
  if(used&&used.has(sent))continue;
  const ns=normKeyText(sent);
  let sc=tokens.filter(w=>ns.includes(w)).length*10;
  if(ns.includes(nkey))sc+=25;
  if(/\d/.test(key)&&sent.includes(key.match(/\d[\d–-]*/)[0]))sc+=30;
  if(sc>score){score=sc;best=sent;}}
 if(best&&score>0){if(used)used.add(best);return best.length>190?best.slice(0,187)+"…":best;}
 return "علامة محورية في درس «"+lesson.title+"» تربط «"+key+"» بدليلها وسياقها.";
}
const EXTRA_MATCH_CLUES={
 h2:{"أحمد المنصور الذهبي":"قاد الدولة السعدية في أوجها بعد وادي المخازن، وازدهرت في عهده تجارة السودان الغربي."},
 h5:{"فاس عاصمة":"أسسها إدريس الثاني عاصمة علمية وتجارية للدولة الإدريسية."},
 h6:{"1960 سنة إفريقيا":"استقلت معظم الدول الإفريقية في الستينيات بعد تصاعد حركات التحرر."},
 g1:{"واجهتان بحريتان":"يطل المغرب على البحر المتوسط شمالًا والمحيط الأطلسي غربًا."},
 g4:{"ثورة رقمية":"سرّعت الاتصال وتنقل رؤوس الأموال وربطت الاقتصاد والثقافة عبر العالم."},
 g7:{"الفوسفاط":"ركيزة اقتصادية مغربية إلى جانب صناعة السيارات والطيران والسياحة."},
 c2:{"مواطنة فاعلة":"انخراط جمعوي واحترام القانون وحماية البيئة والمال العام، لا تصويت فقط."},
 d4:{"أهداف ودعامات وأنشطة":"تخطيط مكتوب يحدد الأهداف والدعامات وأنشطة الأستاذ والمتعلمين والتقويم."},
 d7:{"تكييف التقويم":"تكييف الدعامات والزمن والتقويم حتى يتعلم الطفل مع أقرانه دون إقصاء."},
 e3:{"تقرير المصير":"نظرية تربط الدافعية بإشباع الاستقلالية والكفاءة والانتماء."},
 e7:{"قرار واعٍ":"اختيار المسار الدراسي والمهني بعد معرفة الذات والميولات."}};
function matchPairsFor(lesson){
 const keys=lesson.key.slice(0,4);
 const clauses=lesson.body.flatMap(x=>x.split(/(?<=[.!؟،؛:])\s+/)).map(x=>x.trim()).filter(x=>x.length>12);
 const scored=[];
 keys.forEach((key,ki)=>{
  const nkey=normKeyText(key);
  const tokens=nkey.replace(/[^\p{L}\p{N} ]/gu," ").split(/\s+/).filter(w=>w.length>2);
  clauses.forEach((clause,ci)=>{
   const ns=normKeyText(clause);
   let sc=tokens.filter(w=>ns.includes(w)).length*10;
   if(ns.includes(nkey))sc+=25;
   if(/\d/.test(key)&&clause.includes(key.match(/\d[\d–-]*/)[0]))sc+=30;
   scored.push({ki,ci,sc});});});
 scored.sort((a,b)=>b.sc-a.sc);
 const usedK=new Set(),usedC=new Set(),clues={};
 for(const x of scored){if(x.sc<=0||usedK.has(x.ki)||usedC.has(x.ci))continue;
  usedK.add(x.ki);usedC.add(x.ci);clues[x.ki]=clauses[x.ci];}
 return keys.map((key,i)=>({id:i,label:key,
  clue:((EXTRA_MATCH_CLUES[lesson.id]||{})[key]||clues[i]||conceptClue(lesson,key)).slice(0,190)}));}
function renderMatch(){
 const c=lessonCtx;
 const pairs=matchPairsFor(c.l);
 c.matchPairs=pairs;c.paired={};c.matchSel=null;c.matchErrors=0;
 const left=shuffle(pairs),right=shuffle(pairs);
 lessonShell(`<p class="q-kind"> طابق المفهوم بدليله</p>
  <h2 class="q-text">اربط كل مفهوم بالعبارة التي تشرحه أو تدل عليه</h2>
  <div class="match-grid">
   <div>${left.map(p=>`<button class="match-item" data-side="L" data-id="${p.id}" aria-pressed="false" onclick="pickMatch(this)">${esc(p.label)}</button>`).join("")}</div>
   <div>${right.map(p=>`<button class="match-item clue" data-side="R" data-id="${p.id}" aria-pressed="false" onclick="pickMatch(this)">${esc(p.clue)}</button>`).join("")}</div>
  </div><p class="meta" id="matchMsg" aria-live="polite"></p>`);
 focusHeading();
}
function pickMatch(el){
 const c=lessonCtx;
 if(el.classList.contains("paired"))return;
 if(!c.matchSel){c.matchSel=el;el.classList.add("sel");el.setAttribute("aria-pressed","true");return;}
 const a=c.matchSel;c.matchSel=null;a.classList.remove("sel");a.setAttribute("aria-pressed","false");
 if(a.dataset.side===el.dataset.side){el.classList.add("sel");el.setAttribute("aria-pressed","true");c.matchSel=el;return;}
 if(a.dataset.id===el.dataset.id){
  a.classList.add("paired");el.classList.add("paired");a.disabled=el.disabled=true;
  a.setAttribute("aria-label",a.textContent+" — طُوبق بنجاح");
  el.setAttribute("aria-label",el.textContent+" — طُوبق بنجاح");
  $("#matchMsg").textContent="مطابقة صحيحة. بقي "+(c.matchPairs.length-Object.keys(c.paired).length-1)+" من "+c.matchPairs.length+".";
  c.paired[a.dataset.id]=1;
  const nextFree=document.querySelector(".match-item:not(.paired)");
  if(nextFree)nextFree.focus({preventScroll:true});
  if(Object.keys(c.paired).length===c.matchPairs.length){
   c.asked++;if(c.matchErrors===0)c.correct++;
   c.pendingNext=true;saveLessonSession();
   sheet("good","مطابقة مفهومية كاملة! ",`<p>ربطت المفاهيم بأدلتها${c.matchErrors?` بعد ${c.matchErrors} محاولة إصلاح`:" من أول مرة"}.</p>`,"إنهاء العقدة",nextStep);
  }
 }else{
  c.matchErrors++;el.classList.add("shake");a.classList.add("shake");
  $("#matchMsg").textContent="ليست هذه العبارة الدالة عليه. ابحث عن التاريخ أو الفاعل أو العلاقة التي تميز المفهوم.";
  setTimeout(()=>{el.classList.remove("shake");a.classList.remove("shake");},400);
 }
}
function finishLesson(){stopSpeak();window._resultScreen=true;state.session=null;
 if(lessonCtx)lessonCtx.finished=true;window._activeSession=null;
 const c=lessonCtx,acc0=c.asked?c.correct/c.asked:1,passed=acc0>=.6;
 const first=passed&&!state.done[c.l.id];
 if(first){state.done[c.l.id]=1;state.nodesToday++;
  c.l.key.forEach((k,i)=>{state.srs[c.l.id+"-"+i]={
   front:`في درس «${c.l.title}»، ما دلالة «${k}»؟ اذكر الدليل أو السياق.`,
   back:`${k} — ${conceptClue(c.l,k)}`,step:0,due:today()};});}
 const repeatKey="lesson:"+c.l.id+":"+today();
 const xpGain=first?15:(passed&&!state.awarded[repeatKey]&&c.asked?3:0);
 if(!first&&xpGain)state.awarded[repeatKey]=1;
 const acc=c.asked?c.correct/c.asked:1;
 const heartGain=first?(acc>=1&&c.asked?2:1):(xpGain?1:0);
 if(heartGain)addHearts(heartGain);
 if(passed&&(first||xpGain))earnCompletion(POINTS.lessonDone,"إكمال درس");
 if(xpGain)award(xpGain);if(first)state.gems+=2;save();if(passed)confetti();
 $("#app").innerHTML=`<div class="result">${brandMark()}
  <h2>${passed?"أنهيت العقدة! ":"لم تُجتز العقدة بعد — الإتقان 60% على الأقل"}</h2><p class="meta">${c.l.title}</p>
  <div class="stat-grid">
   <div class="stat"><b class="xp-gold">${xpGain?"+":""}${xpGain} </b><small>نقاط خبرة</small></div>
   <div class="stat"><b>${c.asked?Math.round(c.correct/c.asked*100):100}%</b><small>الدقة</small></div>
   <div class="stat"><b style="color:var(--red)">${heartGain?"+"+heartGain+" · ":""}${state.hearts} </b><small>القلوب</small></div>
  </div>
  <p>${first?"فتحت العقدة التالية في المسار، وأنشأت بطاقات مراجعة متباعدة.":passed?"مراجعة موفقة — التكرار يثبّت الذاكرة.":"راجع الدرس وأصلح أخطاءك ثم حاول مجددًا؛ لا تُفتح العقدة التالية دون إتقان."}</p>
  <button class="btn" onclick="show('home')">${passed?"تابع المسار":"عودة إلى المسار"}</button>
  <button class="btn ghost" onclick="quiz('unit','${c.u.id}')">تدريب إضافي على الوحدة</button></div>`
 save();
 focusHeading();
}

/* ---------- الاختبارات: تشخيص ومحاكاة ---------- */
let quizCtx=null;
/* الأوراق الثلاث بأوزانها الرسمية: تخصص معامل 20 (تاريخ40/جغرافيا40/مواطنة20)،
   ديداكتيك معامل 12 (عام15/تاريخ35/جغرافيا35/مواطنة15)،
   علوم تربية معامل 8 (نفس تربوي40/مقاربات وطرائق30/سوسيولوجيا ودينامية30) */
const PAPERS={
 specialty:{t:"ورقة مادة التخصص",coef:20,mins:240,col:"#075c40",
  parts:[["spec-hist","التاريخ",40,24],["spec-geo","الجغرافيا",40,24],["spec-cit","التربية على المواطنة",20,12]]},
 didactics:{t:"ورقة الديداكتيك",coef:12,mins:120,col:"#8a4b12",
  parts:[["did-general","الديداكتيك العام",15,9],["did-hist","ديداكتيك التاريخ",35,21],["did-geo","ديداكتيك الجغرافيا",35,21],["did-cit","ديداكتيك المواطنة",15,9]]},
 education:{t:"ورقة علوم التربية",coef:8,mins:120,col:"#0f4c4c",
  parts:[["psycho","علم النفس التربوي",40,24],["approaches","المقاربات والطرائق",30,18],["socio","السوسيولوجيا ودينامية الجماعة",30,18]]}};
const MIXED_SUB={1:"spec-hist",2:"did-geo",3:"did-hist",4:"did-cit",5:"did-geo",6:"spec-cit",7:"spec-geo",8:"did-hist",9:"spec-geo",10:"spec-cit",11:"did-general",12:"did-general",13:"spec-geo",14:"did-cit",15:"spec-hist",16:"spec-geo",17:"did-general",18:"socio",19:"did-hist",20:"did-geo",21:"did-cit",22:"did-hist",23:"spec-geo",24:"did-cit",25:"spec-geo",26:"spec-cit",27:"approaches",28:"spec-geo",29:"did-hist",30:"spec-geo",31:"did-general",32:"spec-cit",33:"did-hist",34:"spec-geo",35:"approaches",36:"spec-cit",37:"did-hist",38:"spec-geo",39:"did-general",40:"spec-cit",41:"spec-geo",42:"did-hist",43:"did-cit",44:"socio",45:"spec-geo",46:"did-geo",47:"spec-cit",48:"did-general",49:"spec-geo",50:"did-hist",51:"spec-cit",52:"psycho",53:"did-geo",54:"did-hist",55:"did-general",56:"spec-cit",57:"did-cit",58:"did-general",59:"spec-geo",60:"did-general"};
function subOf(q){if(q.sub)return q.sub;
 if(q.sim>=7){if(/مواطنة/.test(q.axis))return"did-cit";if(/جغرافيا/.test(q.axis))return"did-geo";return"did-hist";}
 if(q.sim){ /* بنك المحاكيات */
  if(q.unit==="hist")return"spec-hist";if(q.unit==="geo")return"spec-geo";if(q.unit==="cit")return"spec-cit";
  if(q.unit==="did")return q.n<=20?"did-general":q.n<=30?"did-hist":q.n<=40?"did-geo":q.n===56?"did-cit":"did-general";
  if(q.unit==="psy")return q.n<=20?"psycho":q.n<=40?"socio":"approaches";
  return MIXED_SUB[q.n]||"did-general";}
 const a=q.axis||"";
 if(q.unit==="did"||q.track==="didactics"){
  if(/جغرافيا/.test(a))return"did-geo";if(/مواطنة/.test(a))return"did-cit";
  if(/تاريخ/.test(a))return"did-hist";return"did-general";}
 if(q.unit==="psy"||q.track==="education"){
  if(/نمو|نفس|دافعية|فروق|مراهقة|تعلم/.test(a))return"psycho";
  if(/سوسيولوجيا|دينامية/.test(a))return"socio";
  if(/مقاربات|طرائق|تقويم|تدبير|ديداكتيك/.test(a))return"approaches";return"psycho";}
 if(q.unit==="hist")return"spec-hist";if(q.unit==="geo")return"spec-geo";return"spec-cit";}
const allQuestions=()=>[...QUESTIONS,...(typeof BANK360!=="undefined"?BANK360:[])];
let _questionsIndexed=false;
function indexQuestions(){_questionsIndexed=true;
 allQuestions().forEach(q=>{if(!q.sub)q.sub=subOf(q);});
 QUESTIONS.forEach((q,i)=>{q._legacy="q"+i;let h=5381;const t=q.q+"|"+(q.axis||"");for(let k=0;k<t.length;k++)h=((h<<5)+h+t.charCodeAt(k))>>>0;q.id="qh"+h.toString(36);});
 (typeof BANK360!=="undefined"?BANK360:[]).forEach(q=>q.id="b"+q.sim+"-"+q.n);
 for(const links of[(typeof LESSON_LINKS!=="undefined"?LESSON_LINKS:{}),EXTRA_LINKS])
  for(const[lid,ids]of Object.entries(links))
   ids.forEach(id=>{const q=allQuestions().find(x=>x.id===id||x._legacy===id);if(!q)return;
    q.lessons=q.lessons||[];if(!q.lessons.includes(lid))q.lessons.push(lid);});}
/* ربط متعدد: السؤال الواحد قد يخدم درسين متقاربين دون أن يُنتزع من أحدهما،
   فلا تجوّع روابط الدروس الأصلية الدروسَ الإضافية ولا العكس. */
const EXTRA_LINKS={
 "deep-h1":["b1-11","b1-12"],"deep-h2":["b1-7","b1-8"],"deep-h3":["b1-2","b1-21"],
 "deep-h4":["b1-4","b1-19"],"deep-h5":["b1-26","b1-34"],"deep-h6":["b1-20","q132"],
 "deep-g1":["b3-57","q140"],"deep-g2":["b2-47","b2-48"],"deep-g3":["b1-49","b2-8"],
 "deep-g4":["b2-17","b2-18"],"deep-g5":["b2-7","b2-49"],"deep-g6":["b2-52","q139"],
 "deep-c1":["b3-20"],"deep-c3":["q52","b3-24"]};

const qKey=q=>{const o=q._orig||q;return o.id||(o.sim?("b"+o.sim+"-"+o.n):("q"+QUESTIONS.indexOf(o)));};
function recordError(q){const key=qKey(q);
 state.mistakes[key]={t:today(),axis:q.axis};
 state.srs["err-"+key]={front:q.q,back:"الصحيح: "+q.opts[q.a]+". "+q.why+" (المصدر: "+q.src+")",
  step:0,due:new Date(Date.now()+864e5).toISOString().slice(0,10)};}
function recordFix(q){const key=qKey(q);
 if(state.mistakes[key]){touchDay();state.fixesToday=(state.fixesToday||0)+1;}
 delete state.mistakes[key];
 const card=state.srs["err-"+key];
 if(card){card.step=Math.min(4,(card.step||0)+1);
  card.due=new Date(Date.now()+[1,3,7,16,35][card.step]*864e5).toISOString().slice(0,10);}}
function seededShuffle(a,seed){const x=[...a];let t=seed>>>0||1;
 const rnd=()=>{t=(t*1664525+1013904223)>>>0;return t/4294967296;};
 for(let i=x.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function buildPaper(paper,variant){
 const P=PAPERS[paper],pool=allQuestions();let qs=[];
 P.parts.forEach(([sub,, ,n],pi)=>{
  const cand=seededShuffle(pool.filter(q=>subOf(q)===sub),1000+pi*77+paper.length);
  const start=(variant*n)%cand.length;
  const slice=Array.from({length:n},(_,k)=>cand[(start+k)%cand.length]);
  qs.push(...slice.map(q=>({...q,part:P.parts[pi][1]})));});
 return seededShuffle(qs,5000*(variant+1)+paper.length);}
function examHome(){
 const due=Object.values(state.srs).filter(x=>x.due<=today()).length;
 $("#app").innerHTML=`<div class="page-head"><div><h1>التدريب والمحاكاة</h1>
  <p class="meta">بنك ${allQuestions().length} سؤالًا بصيغة المباراة: خمسة اختيارات آخرها «جميع الاختيارات المقترحة خاطئة» — وهي الصحيحة في نحو خمس أسئلة كل نموذج، فلا تتعلّم تجنّبها. محاكيات تدريبية بأوزان التوصيف، لا نسخة من موضوع المباراة الرسمي.</p></div>${brandMark()}</div>
  <h2 class="section-title">أوراق المباراة الثلاث</h2>
  <div class="papers-grid">${Object.entries(PAPERS).map(([k,P])=>`<section class="card paper-card">
    <p class="q-kind paper-${k}">معامل ${P.coef} · ${P.mins/60} ساعات · 60 سؤالًا</p>
    <h3>${P.t}</h3>
    <ul class="paper-parts">${P.parts.map(([,t,w,n])=>`<li><span>${t}</span><b><bdi>${n}</bdi> · <bdi>${w}%</bdi></b></li>`).join("")}</ul>
    <div class="row">${[0,1,2].map(v=>`<button class="btn ${v?"ghost":""}" onclick="quiz('paper','${k}:${v}')">نموذج ${"أبج"[v]}</button>`).join("")}</div>
   </section>`).join("")}</div>
  <h2 class="section-title">تدريب موجه قصير</h2>
  <div class="mode-grid">
  <button class="card mode-card" onclick="quiz('mixed')">
   <span class="m-ico" aria-hidden="true">60</span>
   <span class="grow"><span class="card-title">محاكاة شاملة بأوزان المباراة الرسمية</span><span class="card-sub">60 سؤالًا: تخصص 30 (معامل 20) · ديداكتيك 18 (معامل 12) · علوم تربية 12 (معامل 8) — 90 دقيقة</span></span></button>
  <button class="card mode-card" onclick="quiz('mini')">
   <span class="m-ico" aria-hidden="true">10</span>
   <span class="grow"><span class="card-title">محاكاة مصغرة متوازنة بالمعاملات</span><span class="card-sub">10 أسئلة: تخصص 5 · ديداكتيك 3 · علوم تربية 2 — 15 دقيقة</span></span></button>
  <button class="card mode-card" onclick="quiz('docs')">
   <span class="m-ico" aria-hidden="true">وث</span>
   <span class="grow"><span class="card-title">تدريب الاشتغال على الوثائق</span><span class="card-sub">15 سؤالًا وثائقيًا (نصوص تاريخية وجغرافية ودستورية وديداكتيكية)</span></span></button>
  <button class="card mode-card" onclick="openEssays()">
   <span class="m-ico" aria-hidden="true">مق</span>
   <span class="grow"><span class="card-title">ورشة المواضيع المقالية (20 موضوعًا)</span><span class="card-sub">مواضيع مقالية بنماذج إجابة وشبكات تصحيح رسمية (2 / 7 / 1)</span></span></button>
  <button class="card mode-card" onclick="openCases()">
   <span class="m-ico" aria-hidden="true">حا</span>
   <span class="grow"><span class="card-title">دراسات الحالة المهنية والديداكتيكية (15 حالة)</span><span class="card-sub">وضعيات صفية ومهنية مع تحليل نموذجي ومعايير تقويم</span></span></button>
  <button class="card mode-card" onclick="confidenceStart()">
   <span class="m-ico" aria-hidden="true">؟</span>
   <span class="grow"><span class="card-title">تحدي الثقة</span><span class="card-sub">10 أسئلة: أجب وصرّح بثقتك، واكتشف ما تظن أنك تعرفه وأنت مخطئ</span></span></button>
  <button class="card mode-card" onclick="quiz('mistakes')">
   <span class="m-ico" aria-hidden="true">${Object.keys(state.mistakes).length}</span>
   <span class="grow"><span class="card-title">تدريب أخطائي</span><span class="card-sub">${Object.keys(state.mistakes).length} سؤالًا ينتظر الإصلاح من كل البنوك والمحاكيات</span></span></button>
  <button class="card mode-card" onclick="quiz('flagged')">
   <span class="m-ico" aria-hidden="true">${Object.keys(state.flagged||{}).length}</span>
   <span class="grow"><span class="card-title">أسئلتي المعلّمة</span><span class="card-sub">${Object.keys(state.flagged||{}).length} سؤالًا علّمته لمراجعته بتركيز</span></span></button>
  <button class="card mode-card" onclick="review()">
   <span class="m-ico" aria-hidden="true">${due}</span>
   <span class="grow"><span class="card-title">المراجعة المتباعدة</span><span class="card-sub">${due} بطاقة مستحقة اليوم، منها بطاقات أخطائك في المحاكيات</span></span></button>
  </div>
  <section class="card"><h2>ابحث في بنك الأسئلة</h2>
   <div class="searchbar"><label>كلمات البحث (تُطابَق كلها، والأرقام المشرقية مقبولة)
   <input id="qSearch" type="search" placeholder="مثال: الحماية ١٩١٢، أو بياجيه مراحل" aria-label="بحث في بنك الأسئلة" aria-controls="qHits"
    oninput="questionSearch(this.value)"></label></div>
   <p class="meta" id="qHitsStatus" role="status"></p><div id="qHits"></div></section>
  <details class="card"><summary><span class="card-title">حجم بنك الأسئلة لكل مكون</span></summary>
  ${Object.entries(PAPERS).flatMap(([k,P])=>P.parts.map(([sub,t])=>{
   const n=allQuestions().filter(q=>subOf(q)===sub).length;
   const bp=Math.min(100,Math.round(n/72*100));
   return `<div class="axis-row"><span>${P.t} — ${t}</span><b>${n} سؤالًا</b></div><div class="bar" role="progressbar" aria-label="حجم بنك أسئلة ${P.t} — ${t}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${bp}"><i style="width:${bp}%"></i></div>`;})).join("")}
  <p class="meta">أعداد محسوبة فعليًا من البنك. النماذج الثلاثة لكل ورقة تدريبية: ${Object.entries(PAPERS).map(([k,P])=>{
   const sets=[0,1,2].map(v=>new Set(buildPaper(k,v).map(q=>q.id)));
   const inter=(a,b)=>[...sets[a]].filter(id=>sets[b].has(id)).length;
   const mx=Math.max(inter(0,1),inter(0,2),inter(1,2));
   return `${P.t} أكبر تقاطع بين نموذجيها ${mx}/60`;}).join("، ")} لصغر بعض المجمعات؛ عاملها تدريبًا لا ثلاث أوراق مستقلة.</p></details>`;
}

let qSearchTimer=null;
function questionSearch(q){clearTimeout(qSearchTimer);
 qSearchTimer=setTimeout(()=>{const box=$("#qHits");if(!box)return;
  const st=$("#qHitsStatus"); if(normSearch(q).length<3){box.innerHTML="";if(st)st.textContent="";return;}
  const hits=allQuestions().filter(x=>searchMatch(x.q+" "+(x.axis||"")+" "+(x.opts||[]).join(" "),q)).slice(0,8);
  if(st)st.textContent=hits.length?`وُجد ${hits.length} سؤالًا`:'لا نتائج'; box.innerHTML=hits.length?hits.map(x=>`<p><b>${esc(x.q)}</b><br>
   <span class="meta">${esc(x.axis||"")}</span>
   <button class="btn ghost" aria-label="${state.flagged[qKey(x)]?"إلغاء تعليم":"تعليم"} سؤال: ${esc(x.q.slice(0,80))}" aria-pressed="${!!state.flagged[qKey(x)]}" onclick="toggleFlagKey('${qKey(x)}',this)">${state.flagged[qKey(x)]?"معلّم":"علّم للتدريب"}</button></p>`).join("")
   :'<p class="meta">لا نتائج؛ جرّب كلمة مفتاحية أقصر.</p>';},250);}
function toggleFlagKey(k,el){
 if(state.flagged[k])delete state.flagged[k];else state.flagged[k]=1;
 save();if(el){el.textContent=state.flagged[k]?"معلّم":"علّم للتدريب";el.setAttribute("aria-pressed",String(!!state.flagged[k]));}
 toast(state.flagged[k]?"عُلّم السؤال؛ درّبه من «أسئلتي المعلّمة» ":"أُلغي التعليم");}
function qHash(q,salt){
 let h=2166136261;const key=String(q.id||q.q)+"|"+salt;
 for(const ch of key){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}
 return (h^(h>>>13))>>>0;}
function withFifthOption(q,forceE){
 const x=shuffledQ(q);
 const fifth0="جميع الاختيارات المقترحة خاطئة";
 if(x.opts.length===5){ /* بنك بخمسة بدائل جوهرية: نحوّله لصيغة المباراة */
  const correct=x.opts[x.a];
  /* ترتيب ثابت للمشتتات قبل اختيار الحذف: الحتمية لا تتأثر بخلط العرض */
  const wrongPairs=x.opts.map((o,i)=>({o,orig:x._order[i]}))
   .filter(pr=>pr.o!==correct||pr.orig!==q.a)
   .sort((a,b)=>a.o.length-b.o.length||(a.o<b.o?-1:a.o>b.o?1:0));
  const wrong=wrongPairs.map(pr=>pr.o);
  const eCorrect=forceE!==undefined?forceE:(qHash(q,"E")%100<18);
  if(eCorrect){ /* E صحيحة: نحذف الجواب الصحيح */
   const wp=shuffle(wrongPairs);
   return {...x,opts:[...wp.map(pr=>pr.o),fifth0],
    _order:[...wp.map(pr=>pr.orig),-1],a:4};}
  /* حذف مشتت واعٍ بالطول وحتمي: نستهدف رتبة وسطى لطول الصحيح بين
     المعروضات (ثاني أو ثالث أطول بالهاش)، حتى لا تنجح استراتيجيتا
     «اختر الأطول» و«اختر الأقصر» فوق الصدفة في الأوراق. الحذف العشوائي
     كان يضخّم كون الصحيح أطول، واستهداف الرتب الأربع بالتساوي يبقي
     الطرفين عند حد التسريب. */
  const target=1+(qHash(q,"rank")%2);
  let bestDrop=0,bestScore=1e9;
  wrong.forEach((_,di)=>{
   const kept=wrong.filter((__,i)=>i!==di);
   const rank=kept.filter(o=>o.length>correct.length).length;
   const score=Math.abs(rank-target)*1000+(qHash(q,"drop"+di)%1000)/1000;
   if(score<bestScore){bestScore=score;bestDrop=di;}});
  const keptPairs=wrongPairs.filter((_,i)=>i!==bestDrop);
  const pairs=shuffle([{o:correct,orig:q.a},...keptPairs]);
  const opts=pairs.map(pr=>pr.o);
  return {...x,opts:[...opts,fifth0],
   _order:[...pairs.map(pr=>pr.orig),-1],a:opts.indexOf(correct)};}
 if(x.opts.length!==4)return x;
 /* أسئلة الأربعة بدائل لم تُعدّ بمشتت خامس معقول مُدقق، فلا نجعل «هـ» صحيحة
    فيها أبدًا: حذف الجواب وتعويضه بجواب سؤال آخر يصنع بديلًا عبثيًا يسرّب
    الجواب استدلاليًا ويقلب جواب السؤال بين المحاولات. «هـ» صحيحة فقط في
    بنك الخمسة بدائل حيث المشتتات الأربعة معدة ومُدققة أصلًا، وتُعايَر
    نسبتها في نماذج المحاكاة إلى نحو خمس أسئلة كل نموذج. */
 return {...x,opts:[...x.opts,fifth0],_order:[...x._order,-1]};
}
/* معايرة «هـ» في المحاكاة: نحو خمس أسئلة النموذج جوابها «هـ»، تُختار
   حتميًا من أسئلة الخمسة بدائل مفضّلةً ما كان صحيحه أطول البدائل خامًا،
   فينخفض معًا تسريب الطول وندرة «هـ» المضادة للتدريب. */
function calibrateFifth(qs){
 const target=Math.round(qs.length*0.18);
 /* اختيار جشع حتمي لأسئلة «هـ»: في كل خطوة نضيف السؤال الذي يخفض أكثر
    نجاحَ استراتيجيتي «اختر الأطول» و«اختر الأقصر» معًا في النموذج كله،
    فتُستنزف الرتبتان المتطرفتان بالمقدار الذي يحتاجه هذا النموذج فعلًا
    لا بتناوب ثابت. مساهمة السؤال إن لم يكن «هـ» تُحسب من عرضه الفعلي. */
 const contrib=q=>{
  const x=withFifthOption(q,false),lens=x.opts.slice(0,4).map(o=>o.length);
  const mx=Math.max(...lens),mn=Math.min(...lens);
  return[lens[x.a]===mx?1/lens.filter(L=>L===mx).length:0,
         lens[x.a]===mn?1/lens.filter(L=>L===mn).length:0];};
 const fixed=[0,0],cand=[];
 qs.forEach((q,i)=>{
  if(q.opts.length===5)cand.push({i,c:contrib(q),h:qHash(q,"cal")});
  else{const c=contrib(q);fixed[0]+=c[0];fixed[1]+=c[1];}});
 /* بداية بأعلى مساهمة طرفية إجمالية، ثم تحسين محلي بالتبديل نحو
    خفض الطرف الأعلى؛ الجشع خطوة خطوة وحده يعلق عند توازن مرتفع. */
 const chosen=new Set([...cand]
  .sort((a,b)=>(b.c[0]+b.c[1])-(a.c[0]+a.c[1])||a.h-b.h)
  .slice(0,target).map(x=>x.i));
 const totals=()=>{let L=fixed[0],S=fixed[1];
  for(const o of cand)if(!chosen.has(o.i)){L+=o.c[0];S+=o.c[1];}
  return Math.max(L,S)+0.1*Math.abs(L-S);};
 let improved=true;
 while(improved){improved=false;const cur=totals();
  outer:for(const out of[...chosen])for(const inn of cand){
   if(chosen.has(inn.i))continue;
   chosen.delete(out);chosen.add(inn.i);
   if(totals()<cur-1e-9){improved=true;break outer;}
   chosen.delete(inn.i);chosen.add(out);}}
 return qs.map((q,i)=>withFifthOption(q,q.opts.length===5?chosen.has(i):undefined));
}
function quiz(kind,unit){if(!_readyGroups.has("questions")){contentLoading("التدريب");ensureContent(ok=>ok?quiz(kind,unit):lazyFail("التدريب","show('exam')"));return;}
 if(TRAINING_KINDS.has(kind)&&!window._trainConfirmed){
  ensurePointsDay();save();
  sheet("info","قبل بدء التدريب ",
   `<p>${trainingDisclosure(kind,unit)}</p>
    <p class="meta">الكسب من الإجابات الصحيحة والإكمال والمراجعة، والكتاب والخرائط مفتوحة دائمًا.</p>`,
   "ابدأ التدريب",()=>{closeSheet();window._trainConfirmed=true;
    try{quiz(kind,unit);}finally{window._trainConfirmed=false;}});
  return;}
 if(kind!=="focus"){
  const titles={diag:"اختبار التأهل التشخيصي",paper:"محاكاة ورقة كاملة",mini:"محاكاة مصغرة",mistakes:"تدريب أخطائي",unit:"تدريب الوحدة",flagged:"أسئلتي المعلّمة"};
  const cost=kind==="paper"?POINTS.paper
   :kind==="mini"||kind==="unit"?POINTS.mini
   :kind==="diag"?(state.diag?POINTS.diag:0):0;
  const key=kind==="paper"?"quiz:paper:"+unit
   :kind==="diag"?"quiz:diag:"+today()
   :kind==="mini"?"quiz:mini:"+today()
   :kind==="unit"?"quiz:unit:"+unit+":"+today():null;
  lessonGate(titles[kind]||"اختبار جديد",()=>startQuizNow(kind,unit),null,cost,key);
  return;}
 startQuizNow(kind,unit);}
function startQuizNow(kind,unit){
 /* وجهة الرجوع تُلتقط عند الدخول لا عند الاستعادة: التشخيصي يُدخل من
    الرئيسية/التهيئة فالرجوع للرئيسية، وتدريب الوحدة من الرئيسية يعود إليها،
    وأوراق المحاكاة من صفحة الامتحان تعود إليها. قراءة view عند الاستعادة
    كانت تعيد تشغيل التشخيصي من الصفر وتفقد الإجابات. */
 const from=view==="diagnostic"?"home":view;
 pushNav("quiz",()=>show(from));
 const pick=(pool,n)=>shuffle(pool).slice(0,n);
 const bySub=(sub,n)=>pick(allQuestions().filter(q=>subOf(q)===sub),n);
 let qs,seconds=0;
 if(kind==="focus"){/* جلسة تركيز مُجمّعة: أخطاء أولًا ثم ملء من البنك المجاني نفسه */
  const mist=pick(allQuestions().filter(q=>state.mistakes[qKey(q)]),8);
  const seen=new Set(mist.map(qKey));
  const fill=pick(allQuestions().filter(q=>!seen.has(qKey(q))),12-mist.length);
  qs=shuffle([...mist,...fill]);}
 else if(kind==="mistakes"){qs=pick(allQuestions().filter(q=>state.mistakes[qKey(q)]),15);
  if(!qs.length){$("#app").innerHTML=`<div class="result">${brandMark()}<h2>لا أخطاء مسجلة </h2><p>أنجز درسًا أو محاكاة أولًا.</p><button class="btn" onclick="show('home')">إلى المسار</button></div>`;return;}}
 else if(kind==="flagged"){qs=allQuestions().filter(q=>state.flagged[qKey(q)]);
  if(!qs.length){$("#app").innerHTML=`<div class="result">${brandMark()}<h2>لا أسئلة معلّمة </h2><p>علّم أي سؤال أثناء التدريب ليعود هنا.</p><button class="btn" onclick="show('exam')">إلى التدريب</button></div>`;return;}}
 else if(kind==="paper"){const[paper,v]=String(unit).split(":");qs=buildPaper(paper,+v||0);
  seconds=PAPERS[paper].mins*60;}
 else if(kind==="unit")qs=pick(QUESTIONS.filter(q=>q.unit===unit),12);
 else if(kind==="mixed"){qs=shuffle([...bySub("spec-hist",12),...bySub("spec-geo",12),...bySub("spec-cit",6),...bySub("did-general",3),...bySub("did-hist",6),...bySub("did-geo",6),...bySub("did-cit",3),...bySub("psycho",5),...bySub("approaches",4),...bySub("socio",3)]);seconds=90*60;}
 else if(kind==="docs"){qs=pick(allQuestions().filter(q=>q.doc),15);seconds=25*60;}
 else if(kind==="mini"){qs=shuffle([...bySub("spec-hist",2),...bySub("spec-geo",2),...bySub("spec-cit",1),
   ...bySub("did-hist",1),...bySub("did-geo",1),...bySub("did-general",1),
   ...bySub("psycho",1),...bySub("socio",1)]);seconds=15*60;}
 else if(kind==="diag")qs=shuffle([...bySub("spec-hist",4),...bySub("spec-geo",4),...bySub("spec-cit",2),
   ...bySub("did-general",1),...bySub("did-hist",2),...bySub("did-geo",2),...bySub("did-cit",1),
   ...bySub("psycho",2),...bySub("approaches",1),...bySub("socio",1)]);
 qs=(kind==="paper"||kind==="mixed"||kind==="mini"||kind==="diag")
  ?calibrateFifth(qs):qs.map(q=>withFifthOption(q));
 ensurePointsDay();
 quizCtx={kind,unit,from,qs,i:0,answers:[],sel:null,seconds,timer:null,combo:0,token:Date.now()+"-"+Math.random(),
  pointsAtStart:pointsBalance()};
 window._activeSession="quiz";
 renderQ();
 if(quizCtx.seconds)quizCtx.timer=setInterval(()=>{if(quizCtx.paused)return;quizCtx.seconds--;
  const el=$("#timer");if(el)el.textContent=fmt(quizCtx.seconds);
  if(quizCtx.seconds===60)announceLive("تبقّت دقيقة واحدة");
  if(quizCtx.seconds===30)announceLive("تبقّت 30 ثانية");
  if(quizCtx.seconds===10)announceLive("تبقّت 10 ثوانٍ");
  if(quizCtx.seconds%15===0)saveQuizSession();
  if(quizCtx.seconds<=0)finishQuiz();},1000);
}
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function toggleQuizTimer(){if(!quizCtx)return;quizCtx.paused=!quizCtx.paused;const b=$("#timerPause");if(b){b.textContent=quizCtx.paused?"استئناف المؤقت":"إيقاف المؤقت";b.setAttribute("aria-pressed",quizCtx.paused?"true":"false");}announceLive(quizCtx.paused?"أُوقف المؤقت":"استُؤنف المؤقت");saveQuizSession();}
function extendQuizTimer(){if(!quizCtx)return;quizCtx.seconds+=60;const el=$("#timer");if(el)el.textContent=fmt(quizCtx.seconds);announceLive("مُدّد المؤقت دقيقة");saveQuizSession();}
function saveQuizSession(){const c=quizCtx;if(!c||c.kind==="diag"||c.finished)return;
 try{state.session={kind:"quiz",quizKind:c.kind,unit:c.unit,from:c.from,token:c.token,
  qs:c.qs,i:c.i+(c.pendingNext?1:0),answers:c.answers,seconds:c.seconds,pointsAtStart:normalizePointsValue(c.pointsAtStart)};save();}catch(e){}}
function exitQuiz(){stopSpeak();const c=quizCtx;clearInterval(c.timer);c.timer=null;
 const _resumeTimer=()=>{if(quizCtx===c&&c.seconds>0&&!c.timer&&!c.finished){
  c.timer=setInterval(()=>{if(c.paused)return;c.seconds--;const el=$("#timer");
   if(el)el.textContent=fmt(c.seconds);if(c.seconds<=0)finishQuiz();},1000);}};
 window._sheetCancelHook=_resumeTimer;
 if(c.i>0||c.answers.length)sheet("info","تخرج من المحاكاة؟",
  "إجاباتك ومؤقتك محفوظة؛ ستجد زر الاستئناف في الرئيسية.",
  "احفظ واخرج",()=>{saveQuizSession();closeSheet();show(c.from||"home");});
 else show(c.from||"home");}
function renderQ(){
 const c=quizCtx,q=c.qs[c.i];c.sel=null;saveQuizSession();
 const title={diag:" اختبار التأهل التشخيصي",paper:" "+(PAPERS[String(c.unit).split(":")[0]]?.t||"محاكاة"),mini:" محاكاة مصغرة",
  mistakes:" تدريب أخطائي",focus:" جلسة تركيز",unit:" تدريب الوحدة",flagged:" أسئلتي المعلّمة"}[c.kind];
 const instant=c.kind==="unit"||c.kind==="mistakes"||c.kind==="flagged"||c.kind==="focus";
 $("#app").innerHTML=`<div class="lesson-top">
   <button class="x-btn" onclick="exitQuiz()" aria-label="خروج">×</button>
   <div class="bar" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.round(c.i/c.qs.length*100)))}"><i style="width:${c.i/c.qs.length*100}%"></i></div>
   ${c.seconds?`<span class="timer" id="timer" role="timer" aria-label="الوقت المتبقي">${fmt(c.seconds)}</span><button class="btn ghost timer-btn" id="timerPause" aria-pressed="${c.paused?"true":"false"}" onclick="toggleQuizTimer()">${c.paused?"استئناف المؤقت":"إيقاف المؤقت"}</button><button class="btn ghost timer-btn" aria-label="+دقيقة تمديد المؤقت" onclick="extendQuizTimer()">+دقيقة</button>`:""}</div>
  <p class="q-kind">${title} · السؤال ${c.i+1}/${c.qs.length} · ${esc(q.part||q.axis||"")}</p>
  ${q.doc?`<p class="meta"> ${esc(q.doc)}</p>`:""}<h2 class="q-text">${esc(q.q)}</h2>
  ${ttsRow(q.q,q.opts,q,null,"test")}<div role="radiogroup" data-manual="1" aria-label="خيارات الإجابة">${q.opts.map((o,i,arr)=>`<button class="opt" role="radio" aria-checked="false" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" onclick="pickQuiz(${i},this)"><span class="letter">${"أبجده"[i]}</span>${esc(o)}</button>`).join("")}</div>
  <button class="btn ghost" id="flagBtn" aria-pressed="${state.flagged[qKey(q)]?"true":"false"}" style="margin-top:8px" onclick="flagQuestion()">${state.flagged[qKey(q)]?" معلّم للمراجعة — اضغط للإلغاء":" علّم هذا السؤال لمراجعته لاحقًا"}</button>
  <button class="btn" id="checkBtn" disabled style="margin-top:8px" onclick="answerQuiz()">${instant?"تحقق":"التالي"}</button>${instant?"":'<button class="btn ghost" onclick="quizCtx.sel=-1;answerQuiz()">ترك السؤال</button>'}`;
 focusHeading();autoVoice(q,questionText(q.q,q.opts),null,"test");
 window.scrollTo(0,0);
}
function flagQuestion(){const q=quizCtx.qs[quizCtx.i],k=qKey(q);
 if(state.flagged[k])delete state.flagged[k];else state.flagged[k]=1;
 save();const b=$("#flagBtn");
 if(b){b.textContent=state.flagged[k]?" معلّم للمراجعة — اضغط للإلغاء":" علّم هذا السؤال لمراجعته لاحقًا";b.setAttribute("aria-pressed",state.flagged[k]?"true":"false");}
 toast(state.flagged[k]?"عُلّم السؤال للمراجعة ":"أُلغي التعليم");}
function pickQuiz(i,el){quizCtx.sel=i;
 document.querySelectorAll(".opt").forEach(o=>{o.classList.remove("sel");o.setAttribute("aria-checked","false");});
 el.classList.add("sel");el.setAttribute("aria-checked","true");
 $("#checkBtn").disabled=false;}
function answerQuiz(){stopSpeak();
 const c=quizCtx,q=c.qs[c.i],i=c.sel;c.answers.push(i);
 const wasMistake=!!state.mistakes[qKey(q)];
 if(i===q.a){earnCorrectPoint();const fixesBefore=state.fixesToday||0;recordFix(q);
   if(wasMistake&&c.kind==="mistakes"){addHearts(1);if(fixesBefore<10)award(8);}}
 else if(i>=0)recordError(q);
 save();
 if(c.kind==="unit"||c.kind==="mistakes"||c.kind==="flagged"||c.kind==="focus"){
  document.querySelectorAll(".opt").forEach((b,j)=>{b.disabled=true;
   if(j===q.a)b.classList.add("right");else if(j===i)b.classList.add("wrong");});
  $("#checkBtn").disabled=true;c.pendingNext=true;saveQuizSession();
  if(i===q.a){c.combo=(c.combo||0)+1;buzz(35);}else{c.combo=0;buzz([60,40,60]);}
  sheet(i===q.a?"good":"bad",i===q.a?nextPraise()+(c.combo>=3?` <span class="chip gold">سلسلة ×${c.combo} </span>`:""):"ليس تمامًا ",
   `<p>${i===q.a?"":`<b>الصحيح:</b> ${esc(q.opts[q.a])}. `}${esc(q.why)}</p><p class="src">المصدر المرجعي: ${esc(q.src)}</p>`,
   c.i+1<c.qs.length?"التالي":"النتيجة",()=>{closeSheet();nextQ();});
  return;
 }
 nextQ();
}
function nextQ(){stopSpeak();const c=quizCtx;c.pendingNext=false;c.i++;
 c.i<c.qs.length?renderQ():finishQuiz();}
function finishQuiz(){stopSpeak();window._resultScreen=true;const c=quizCtx;if(!c||c.finished)return;c.finished=true;
 if(c.kind!=="diag"&&state.session&&state.session.kind==="quiz"&&state.session.token===c.token)state.session=null;
 clearInterval(c.timer);c.timer=null;
 window._activeSession=null;closeSheet();
 const byTrack={},byAxis={};let correct=0;
 c.qs.forEach((q,i)=>{const ok=c.answers[i]===q.a;if(ok)correct++;
  for(const[m,k]of[[byTrack,q.track],[byAxis,q.part||q.axis]]){
   m[k]=m[k]||{ok:0,n:0};m[k].n++;if(ok)m[k].ok++;}});
 const score=Math.round(correct/c.qs.length*100);
 let xpGain=c.kind==="paper"?Math.min(60,correct*2):Math.min(30,correct*3);
 const xpKey="quizxp:"+today()+":"+c.kind+":"+(c.kind==="paper"?String(c.unit).split(":")[0]:(c.unit||""));
 if(state.awarded[xpKey])xpGain=0;
 else state.awarded[xpKey]=1;
 award(xpGain);if(c.kind==="paper"||c.kind==="mini")state.exams++;
 if(c.kind==="mistakes"||c.kind==="flagged"||c.kind==="focus")
  earnCompletion(POINTS.reviewDone,"إكمال تدريب مراجعة");
 else if(score>=40)earnCompletion(POINTS.quizDone+(score>=60?POINTS.quizBonus:0),
  "إكمال اختبار"+(score>=60?" بتفوق":""));
 let trainDeductInfo=null;
 if(TRAINING_KINDS.has(c.kind)){
  const errors=c.qs.filter((q,i)=>c.answers[i]!==undefined&&c.answers[i]!==q.a&&c.answers[i]>=0).length;
  const key=trainingKey(c.kind,c.unit);
  state.trainDeduct=state.trainDeduct||{};
  if(state.trainDeduct[key]===today()){
   trainDeductInfo={errors,pct:0,deduct:0,repeat:true};}
  else{
   const calc=trainingDeduction(errors,c.pointsAtStart??pointsBalance());
   if(!state.deductDay||state.deductDay.date!==today())state.deductDay={date:today(),total:0};
   state.deductDay.total=Math.min(30,normalizePointsValue(state.deductDay.total));
   const deduct=Math.min(normalizePointsValue(calc.deduct),pointsBalance(),Math.max(0,30-state.deductDay.total));
   state.deductDay.total+=deduct;
   trainDeductInfo={...calc,deduct,repeat:false};
   state.trainDeduct[key]=today();
   if(deduct>0)pointsLedgerAdd(-deduct,
    "خصم أخطاء تدريب: "+errors+" خطأ ("+calc.pct+"%)");
  }
 }
 const weak=Object.entries(byAxis).filter(([,v])=>v.n>=2&&v.ok/v.n<0.6).map(([k])=>k);
 const advice=weak.length?`أولوية مراجعتك: ${weak.join("، ")}. ابدأ بعقد هذه المحاور في المسار ثم تدريب أخطائك، ووزّع وقتك حسب المعاملات (تخصص 20، ديداكتيك 12، علوم تربية 8).`
  :"لا محور ضعيفًا بدليل كافٍ في هذه العينة الصغيرة. حافظ على محاكاة أسبوعية ومراجعة متباعدة، وركّز على إدارة الوقت وعتبة الإقصاء لكل مكون.";
 state.history=(state.history||[]).concat([{d:today(),kind:c.kind,unit:c.unit||"",score,n:c.qs.length}]).slice(-30);if(c.kind==="diag")state.diag={score,advice};save();
 if(score>=70)confetti();
 const names={specialty:"مادة التخصص",didactics:"الديداكتيك",education:"علوم التربية",mixed:"وضعيات مركبة"};
 let h=`<div class="result">${brandMark()}
  <h2>${c.kind==="diag"?"مؤشرك الأولي":"نتيجتك"}</h2>
  <div class="big">${(score/5).toFixed(2)}/20</div>
  <p class="meta">${correct}/${c.qs.length} جوابًا صحيحًا · +${xpGain} ${c.kind==="diag"?" · تقديري لا يضمن النجاح":""}</p>
  ${trainDeductInfo?`<p class="meta">لا خصم نقاط على الأخطاء؛ رصيدك الآن ${pointsBalance()} نقطة.</p>`:""}
  <div class="bar gold" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.round(score)))}"><i style="width:${score}%"></i></div>
  <div class="row" style="align-items:flex-start;margin-top:14px">${brandMark("sm")}<div class="speech">${esc(advice)}</div></div></div>
  <div class="card"><h3 style="margin-top:0">حسب الاختبار</h3>
  ${Object.entries(byTrack).map(([k,v])=>{const p=Math.round(v.ok/v.n*100);
   return `<div class="axis-row"><span>${names[k]}</span><b class="${p>=75?"strong":p>=50?"mid":"weak"}">${p}%</b></div>
   <div class="bar" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.round(p)))}"><i style="width:${p}%"></i></div>`;}).join("")}
  <h3>حسب مكوّن الورقة</h3>
  ${score<25?'<p class="meta">تنبيه: دون 5/20 عتبة إقصاء في مكونات المباراة؛ ركّز الإصلاح قبل محاكاة جديدة.</p>':""}
  ${Object.entries(byAxis).map(([k,v])=>{const p=Math.round(v.ok/v.n*100);
   return `<div class="axis-row"><span>${esc(k)}</span><b class="${p>=75?"strong":p>=50?"mid":"weak"}">${p}%</b></div>`;}).join("")}</div>
  <div class="card"><h3 style="margin-top:0">التصحيح المفسر</h3>`;
 c.qs.forEach((q,i)=>{h+=`<p>${c.answers[i]===q.a?"صحيح:":"خطأ:"} <b>${esc(q.q)}</b><br>
  الصحيح: ${esc(q.opts[q.a])}. ${esc(q.why)}<br><span class="meta">المصدر: ${esc(q.src)}</span></p>`;});
 const mistN=Object.keys(state.mistakes).length;
 h+=`${mistN?`<button class="btn gold" onclick="quiz('mistakes')">أصلح أخطاءك الآن (${mistN}) </button>`:""}
  <button class="btn" onclick="show('home')">تابع المسار</button>
  <button class="btn ghost" onclick="show('exam')">محاكاة جديدة</button></div>`;
 $("#app").innerHTML=h;
 save();
 window.scrollTo(0,0);focusHeading();
}

/* ---------- المراجعة المتباعدة ---------- */
function review(){pushNav("review",()=>show("home"));
 const due=Object.entries(state.srs).filter(([,x])=>x.due<=today());
 if(!due.length){$("#app").innerHTML=`<div class="result">${brandMark()}<h2>لا بطاقات مستحقة اليوم </h2>
  <p>أنهِ عقدة في المسار لتوليد بطاقات مراجعة.</p>
  <button class="btn" onclick="show('home')">إلى المسار</button></div>`;return;}
 const[id,card]=due[0];window._srsCard=card;window._srsId=id;
 $("#app").innerHTML=`<div class="lesson-top">
   <button class="x-btn" onclick="show('home')" aria-label="خروج">×</button>
   <div class="bar" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.round(100-due.length*10)))}"><i style="width:${100-due.length*10}%"></i></div>
   <span class="chip">${due.length} بطاقة</span></div>
  <div class="card flash"><p class="q-kind"> استرجع من ذاكرتك</p>
   <h2>${esc(card.front)}</h2><p class="meta">استرجع الجواب والدليل بصوت مرتفع قبل الإظهار، ثم قيّم صدق استرجاعك.</p>
   <div id="flashBack"></div></div>
  <button class="btn gold" id="showBack" onclick="revealCard()">أظهر الجواب</button>
  <div id="gradeRow" style="display:none">
   <div class="row">
    <button class="btn ghost" onclick="gradeCard(window._srsId,0)">نسيت</button>
    <button class="btn blue" onclick="gradeCard(window._srsId,1)">بصعوبة</button>
    <button class="btn" onclick="gradeCard(window._srsId,2)">بسهولة</button>
   </div></div>`;
 focusHeading();
}
function revealCard(){
 $("#flashBack").innerHTML=`<p class="reading" style="text-align:right">${esc(window._srsCard.back)}</p>`;
 $("#showBack").style.display="none";$("#gradeRow").style.display="block";
 const g=document.querySelector("#gradeRow button");if(g)g.focus({preventScroll:true});
}
function gradeCard(id,g){
 const c=state.srs[id];const steps=[1,3,7,16,35];
 if(id.startsWith("err-")&&g===2&&state.mistakes[id.slice(4)]){
  touchDay();state.fixesToday=(state.fixesToday||0)+1;delete state.mistakes[id.slice(4)];}
 c.step=g===0?0:Math.min(steps.length-1,c.step+(g===2?1:0));
 c.due=new Date(Date.now()+steps[c.step]*864e5).toISOString().slice(0,10);
 if(g===2)addHearts(1);
 touchDay();state.reviewsToday=(state.reviewsToday||0)+1;
 if(g>0){award(3);earnCompletion(1,"مراجعة بطاقة");}save();review();
}

/* ---------- الشفوي ---------- */
let oralTimer=null;
function oral(){
 const last=(state.history||[]).filter(h=>h.kind==="oral").slice(-3).reverse();
 $("#app").innerHTML=`<div class="page-head"><div><h1>المقابلة الشفوية</h1>
  <p class="meta">معامل 20: رائز مهني، سحب وضعية، تحضير 60 دقيقة، عرض 20، مناقشة 30. تدرّب بالمؤقتات الرسمية وشبكة تقييم ذاتي من 80.</p></div>${brandMark()}</div>
  <div class="oral-grid"><section class="card primary-action" aria-labelledby="oralActionTitle">
   <h2 id="oralActionTitle">ابدأ محاكاة</h2>
   <p>اسحب وضعية عشوائية أو ادرس ورقة شفوي كاملة بسياق ودعامتين ومهام متدرجة.</p>
   <button class="btn primary-cta" onclick="drawOral()">اسحب وضعية عشوائية</button>
   <button class="btn ghost" id="oralPaperBtn" onclick="oralPaper()">محاكاة ورقة شفوي كاملة</button>
   <button class="btn ghost" onclick="drawRaez()">سحب وضعية رائز مهني</button>
   <div id="oralBox"></div></section>
  <div>${last.length?`<section class="card"><h2>آخر تقييماتك الذاتية</h2>
   ${last.map(h=>`<div class="axis-row"><span>${h.d}</span><b>${Math.round(h.score/100*80)}/80</b></div>`).join("")}</section>`:""}
  <details class="card" open><summary><span class="card-title">قالب الجذاذة وأسئلة اللجنة</span></summary>
   <h3>قالب الجذاذة</h3>
   <ul class="feat"><li>المستوى والموضوع والأهداف من الإطار المرجعي</li>
   <li>وضعية مشكلة ودعامات (وثيقة، خريطة، مبيان)</li>
   <li>أنشطة الأستاذ والمتعلمين وتدبير الزمن</li>
   <li>تقويم تكويني ودعم وفروق فردية وتوليف</li></ul>
   <h3>أسئلة لجنة محتملة</h3>
   <ul class="feat"><li>لماذا اخترت هذه الدعامة؟ وكيف تقوّم تحقق الهدف؟</li>
   <li>كيف تعالج تعثرًا ظهر أثناء المقطع؟</li>
   <li>ما علاقته بالكفايات والقيم والتربية على المواطنة؟</li></ul></details>
  <details class="card"><summary><span class="card-title">رائز مهني تدريبي</span></summary>
   <p class="meta">وضعيات للتأمل الذاتي فقط؛ لا يحاكي تنقيط الرائز الرسمي ولا يتنبأ بنتيجته.</p>
   <ol>${ORAL_RAEZ.map(r=>`<li>${r}</li>`).join("")}</ol></details></div></div>`;
}

/* محاكاة ورقة شفوي بصيغة الاختبار: سياق ودعامتان ومهام متدرجة.
   محتوى مُعدّ للمشروع مستوحى من بنية الأوراق لا من نصوصها؛ السند في RIGHTS-REGISTER.md. */
const ORAL_PAPERS=[
 {title:"الانتقال الديمغرافي بالمغرب",level:"الثانية بكالوريا — جغرافيا",
  context:"لاحظت أن متعلميك يخلطون بين النمو الطبيعي والانتقال الديمغرافي، ويقرأون الهرم السكاني بوصفه صورة لا دليلًا.",
  supports:["دعامة 1: هرم سكاني للمغرب في سنتين متباعدتين (قاعدة تتقلص وقمة تتسع تدريجيًا).",
            "دعامة 2: جدول بمعدلات الولادات والوفيات عبر مراحل متعاقبة دون أرقام للحفظ، للملاحظة والمقارنة."],
  tasks:["استخرج من الدعامتين مؤشرين على الانتقال الديمغرافي وعلّل كلًا منهما.",
         "صغ قضية الدرس وعنوانًا دقيقًا للمقطع التعلمي.",
         "ابنِ جدول مقطع من ثلاث مراحل: ملاحظة، تفسير، تركيب، مع نشاط المتعلم في كل مرحلة.",
         "حدد مفهومين مهيكلين واربطهما بمثال مغربي معاصر.",
         "اقترح تقويمًا تكوينيًا قصيرًا يكشف الخلط بين النمو الطبيعي والانتقال، ونشاط دعم لمن تعثر."]},
 {title:"التحضر ومدن المغرب",level:"الثالثة إعدادي — جغرافيا",
  context:"يصف متعلموك المدينة بأنها «مكان مزدحم» فقط، دون تمييز بين التحضر كظاهرة والتعمير كسياسة، ودون قراءة مجالية لخريطة المدينة.",
  supports:["دعامة 1: خريطة مدينة مغربية تبين المركز والأحياء السكنية والمنطقة الصناعية ومحاور النقل.",
            "دعامة 2: صورتان لحيين مختلفين في السكن والخدمات داخل المدينة نفسها."],
  tasks:["قارن بين الدعامتين واستخرج مظهرين للتفاوت المجالي داخل المدينة.",
         "ميّز في تعريفين إجرائيين بين التحضر والتعمير، وبيّن علاقة كل منهما بالآخر.",
         "ابنِ مقطعًا تعلميًا يوظف الخريطة: توطين، وصف التوزيع، تفسير، ثم خلاصة على السبورة.",
         "صغ سؤالًا مفتوحًا ينمي التفكير الجغرافي حول جودة العيش في المدينة.",
         "اقترح وضعية إدماجية تقوّم قدرة المتعلم على اقتراح حل لمشكل حضري مع تعليله."]},
 {title:"المواطنة والمشاركة المؤسساتية",level:"الثالثة إعدادي — تربية على المواطنة",
  context:"يرى كثير من متعلميك أن المواطنة هي التصويت فقط، ولا يربطون الحقوق بالواجبات ولا المشاركة بالمؤسسات المحلية والوطنية.",
  supports:["دعامة 1: خطاطة مؤسسات: جماعة ترابية، برلمان، حكومة، قضاء، مع اختصاص كل منها.",
            "دعامة 2: وضعية حيّ يعاني مشكلًا في خدمة عمومية ومبادرة سكان لمعالجته بطرق مختلفة."],
  tasks:["صنّف مبادرات السكان إلى مشاركة مؤسساتية ومشاركة مدنية وعلّل.",
         "ابنِ درسًا بمراحل: اكتشاف المشكل، رد فعل نقدي، فعل مواطن مسؤول.",
         "حدد حقًا وواجبًا متقابلين في الوضعية وبيّن توازنهما.",
         "اقترح نشاطًا صفّيًا يحاكي مداولة جماعة ترابية بأدوار محددة وقواعد حوار.",
         "صغ معيار تقويم يقيس الموقف المواطن لا الحفظ وحده."]}];
function oralPaper(){
 const i=new Date().getDate()%ORAL_PAPERS.length,p=ORAL_PAPERS[i];
 window._oralPhaseDone=false;
 $("#oralBox").innerHTML=`<article class="card oral-paper" style="margin-top:14px">
  <p class="q-kind">${p.level}</p><h3 style="margin-top:0">${p.title}</h3>
  <p class="reading"><b>السياق:</b> ${p.context}</p>
  <h4>الدعامتان</h4><ul class="feat">${p.supports.map(x=>`<li>${x}</li>`).join("")}</ul>
  <h4>المهام المتدرجة</h4><ol class="feat">${p.tasks.map(x=>`<li>${x}</li>`).join("")}</ol>
  <p class="meta">حضّر 60 دقيقة، اعرض 20، وناقش 30. قيّم نفسك بالشبكة أسفله بعد العرض.</p>
  <div class="row">
   <button class="btn" onclick="oralPhase('تحضير ورقة الشفوي',3600)">تحضير 60د</button>
   <button class="btn blue" onclick="oralPhase('عرض ورقة الشفوي',1200)">عرض 20د</button>
   <button class="btn gold" onclick="oralPhase('مناقشة ورقة الشفوي',1800)">مناقشة 30د</button>
  </div><p class="timer" id="oralTimer" role="timer" style="text-align:center;font-size:34px"></p><div class="row" id="oralTimerCtl"></div>
  <h4>شبكة تقويم ذاتي — 80 نقطة</h4>
  <div class="rub">
   <label>المقطع /48<input type="number" min="0" max="48" value="0" id="rub1"></label>
   <label>التواصل /20<input type="number" min="0" max="20" value="0" id="rub2"></label>
   <label>الاستعداد /12<input type="number" min="0" max="12" value="0" id="rub3"></label>
  </div>
  <button class="btn ghost" style="margin-top:10px" onclick="calcRub()">احسب النتيجة</button>
  <p id="rubOut" style="text-align:center;font-weight:900;font-size:20px"></p>
  <button class="btn" onclick="finishOral()">أنهيت المحاكاة وسجّل تقدمي</button></article>`;
 document.querySelector(".oral-paper").scrollIntoView?.({block:"start"});}
let oralSituation="";
function drawOral(){window._oralPhaseDone=false;
 const s=ORAL_SITUATIONS[Math.floor(Math.random()*ORAL_SITUATIONS.length)];oralSituation=s;
 $("#oralBox").innerHTML=`<div class="card" style="background:var(--mint);margin-top:14px">
   <b style="font-size:18px">${s}</b></div>
  <div class="row">
   <button class="btn" onclick="oralPhase('تحضير رسمي',3600)">تحضير 60د</button>
   <button class="btn blue" onclick="oralPhase('عرض رسمي',1200)">عرض 20د</button>
   <button class="btn gold" onclick="oralPhase('مناقشة رسمية',1800)">مناقشة 30د</button>
  </div>
  <p class="timer" id="oralTimer" role="timer" style="text-align:center;font-size:34px"></p><div class="row" id="oralTimerCtl"></div>
  <h3>شبكة تقييم ذاتي — 80 نقطة</h3>
  <div class="rub">
   <label>المقطع /48<input type="number" min="0" max="48" value="0" id="rub1"></label>
   <label>التواصل /20<input type="number" min="0" max="20" value="0" id="rub2"></label>
   <label>الاستعداد /12<input type="number" min="0" max="12" value="0" id="rub3"></label>
  </div>
  <button class="btn ghost" style="margin-top:10px" onclick="calcRub()">احسب النتيجة</button>
  <p id="rubOut" style="text-align:center;font-weight:900;font-size:20px"></p>
  <label class="chk"><input type="checkbox"> أهداف واضحة من الإطار المرجعي</label>
  <label class="chk"><input type="checkbox"> دعامة موظفة منهجيًا</label>
  <label class="chk"><input type="checkbox"> تقويم تكويني ودعم</label>
  <button class="btn" onclick="finishOral()">أنهيت التدريب وسجّل تقدمي</button>`;
}
function finishOral(){
 const clamp=(v,max)=>Math.min(max,Math.max(0,+v||0));
 const rubEl=$("#rub1");
 if(rubEl){const t=clamp(rubEl.value,48)+clamp($("#rub2").value,20)+clamp($("#rub3").value,12);
  if(t>0){state.history=(state.history||[]).concat(
   [{d:today(),kind:"oral",unit:"",score:Math.round(t/80*100),n:80}]).slice(-30);}}
 const key="oral:"+today();
 const worked=(rubEl&&clamp(rubEl.value,48)+clamp($("#rub2").value,20)+clamp($("#rub3").value,12)>=20)||window._oralPhaseDone;
 const gain=state.awarded[key]?0:(worked?15:0);
 if(gain){state.awarded[key]=1;award(gain);}save();
 sheet("good","أنهيت التدريب ",`<p>${gain?"+15 نقطة خبرة.":worked?"نقاط الشفوي اليومية مُنحت اليوم؛ تابع التدريب للإتقان.":"قيّم نفسك بالشبكة أو أكمل مؤقت مرحلة لنيل نقاط اليوم."}</p>`,"تابع",()=>{closeSheet();oral();});
}
function calcRub(){
 const clamp=(v,max)=>Math.min(max,Math.max(0,+v||0));
 const t=clamp($("#rub1").value,48)+clamp($("#rub2").value,20)+clamp($("#rub3").value,12);
 $("#rubOut").textContent=`المجموع: ${t}/80 = ${(t/4).toFixed(2)}/20`;
}
let _oralState=null;
function toggleOralTimer(){if(!_oralState)return;_oralState.paused=!_oralState.paused;const b=$("#oralPause");if(b){b.textContent=_oralState.paused?"استئناف المؤقت":"إيقاف المؤقت";b.setAttribute("aria-pressed",_oralState.paused?"true":"false");}announceLive(_oralState.paused?"أُوقف مؤقت الشفوي":"استُؤنف مؤقت الشفوي");}
function extendOralTimer(){if(!_oralState)return;_oralState.s+=60;const el=$("#oralTimer");if(el)el.textContent=_oralState.name+" · "+fmt(_oralState.s);announceLive("مُدّد مؤقت الشفوي دقيقة");}
function oralPhase(name,sec){
 clearInterval(oralTimer);let s=sec;const el=$("#oralTimer");_oralState={name,s,paused:false};
 const box=$("#oralTimerCtl");if(box)box.innerHTML='<button class="btn ghost" id="oralPause" aria-pressed="false" onclick="toggleOralTimer()">إيقاف المؤقت</button><button class="btn ghost" aria-label="+دقيقة تمديد مؤقت الشفوي" onclick="extendOralTimer()">+دقيقة</button>';
 el.textContent=name+" · "+fmt(s);
 oralTimer=setInterval(()=>{if(_oralState&&_oralState.paused)return;if(_oralState)s=_oralState.s;s--;if(_oralState)_oralState.s=s;el.textContent=name+" · "+fmt(Math.max(0,s));
  if(s===60)announceLive(name+": تبقّت دقيقة واحدة");
  if(s<=0){clearInterval(oralTimer);window._oralPhaseDone=true;buzz(80);
   el.textContent=name+" · انتهى الوقت ";announceLive(name+": انتهى الوقت");}},1000);
}


/* ---------- المكتبة: الكتاب والدروس العميقة واللوحات ---------- */
const PLATE_LIST=[
 ["regions","جهات المغرب","جغرافيا"],["timeline","خط زمني: الاستقلال","تاريخ"],["relief","تضاريس المغرب","جغرافيا"],
 ["climate","المناخ والماء","جغرافيا"],["population","إحصاء 2024","جغرافيا"],["world","قارات ومحيطات","جغرافيا"],
 ["didactics","نهجا التاريخ والجغرافيا","ديداكتيك"],["piaget","مراحل بياجيه","علوم التربية"],["exam","أوزان المباراة","ديداكتيك"],
 ["oral","المقابلة الشفوية","علوم التربية"],["citizenship","الدستور والحكامة","مواطنة"],["urban","التحضر","جغرافيا"],
 ["heritage","التراث الحضاري","تاريخ"],["learning","التعلم العميق","علوم التربية"],["sahara","الصحراء والواحات","جغرافيا"],
 ["water","الماء في المغرب","جغرافيا"],["agriculture","الفلاحة","جغرافيا"],["industry","الصناعة والطاقة","جغرافيا"],
 ["africa","أفريقيا","جغرافيا"],["europe","أوروبا والمتوسط","جغرافيا"],["medina","المدينة العتيقة","تاريخ"],
 ["resistance","المقاومة الوطنية","تاريخ"],["constitution","دستور 2011","مواطنة"],["evaluation","التقويم والدعم","ديداكتيك"],
 ["competency","المقاربة بالكفايات","ديداكتيك"],["memory","الذاكرة والانتباه","علوم التربية"]];
let libraryFilter="الكل",libraryQuery="";
const _loadedScripts={},_loadingScripts={};
function loadScriptOnce(src,cb){
 if(_loadedScripts[src])return cb(true);
 if(_loadingScripts[src]){_loadingScripts[src].push(cb);return;}
 _loadingScripts[src]=[cb];
 const sc=document.createElement("script");sc.src=src+"?v=20261230b";sc.async=true;
 let settled=false;
 const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);
  const q=_loadingScripts[src]||[];delete _loadingScripts[src];
  if(ok)_loadedScripts[src]=1;else sc.remove();q.forEach(f=>f(ok));};
 const timer=setTimeout(()=>done(false),12000);
 sc.onload=()=>done(true);sc.onerror=()=>done(false);
 document.body.appendChild(sc);}
function lazyFail(what,retry){
 $("#app").innerHTML=`<div class="result">${brandMark()}<h2>تعذر فتح ${what}</h2>
 <p class="meta">حدث خلل مؤقت في تحميل ملف داخلي.</p>
 <button class="btn gold" onclick="${retry}">حاول مجددًا</button>
 <button class="btn ghost" onclick="show('home')">إلى المسار</button></div>`;}
let libraryLessonLimit=12,libraryPlateLimit=12,librarySearchTimer=null;
let _libraryIndex=null,_bookSearchIndex=null;
function libraryIndex(){
 if(_libraryIndex)return _libraryIndex;
 const dl=(typeof DEEP_LESSONS!=="undefined")?DEEP_LESSONS:[];
 _libraryIndex={
  lessons:dl.map((l,i)=>({l,i,text:[l.title,l.track,...(l.key||[]),...(l.body||[])].join(" ")})),
  plates:PLATE_LIST.map((p,i)=>({p,i,text:p.join(" ")}))
 };
 return _libraryIndex;}
function libraryFiltered(){
 const idx=libraryIndex();
 const match=(subject,text)=>(libraryFilter==="الكل"||subject.includes(libraryFilter))&&searchMatch(text,libraryQuery);
 return {
  lessons:idx.lessons.filter(({l,text})=>match(l.track,text)),
  plates:idx.plates.filter(({p,text})=>match(p[2],text))
 };}
function libraryResultsHtml(){
 const dl=(typeof DEEP_LESSONS!=="undefined")?DEEP_LESSONS:[];
 const {lessons,plates}=libraryFiltered();
 const allMaps=(typeof MAPS!=="undefined")?MAPS:[];
 const mapsShown=allMaps.map((m,i)=>({m,i})).filter(({m})=>
  (libraryFilter==="الكل"||libraryFilter==="جغرافيا"||searchMatch(m.title+" "+m.desc,libraryFilter))
  &&searchMatch([m.title,m.desc,...m.regions.map(r=>r.name)].join(" "),libraryQuery));
 const shownLessons=lessons.slice(0,libraryLessonLimit);
 const shownPlates=plates.slice(0,libraryPlateLimit);
 return `<p class="meta" id="libraryCounts">${lessons.length} درسًا معمقًا · ${mapsShown.length} خريطة ولوحة تفاعلية · ${plates.length} لوحة تعليمية · أنجزت ${dl.filter(l=>state.done[l.id]).length}/${dl.length} درسًا</p>
  <h2 class="section-title">دروس معمقة بدورة تقويم</h2>
  ${lessons.length?`<div class="library-grid">${shownLessons.map(({l,i})=>`
   <button class="card list-card" onclick="deepLesson(${i})">
    <span class="status-dot ${state.done[l.id]?"done":""}">${state.done[l.id]?"تم":i+1}</span>
    <span class="grow"><span class="card-title">${esc(l.title)}</span><span class="card-sub">${esc(l.track)} · ${l.minutes||10} دقائق${state.deepScores[l.id]!==undefined?` · آخر تقويم ${state.deepScores[l.id]}%`:""}</span></span>
    <span aria-hidden="true">‹</span></button>`).join("")}</div>
   ${lessons.length>shownLessons.length?`<button class="btn ghost library-more" onclick="libraryLessonLimit+=24;libraryRefreshResults()">عرض المزيد من الدروس (${lessons.length-shownLessons.length} متبقية)</button>`:""}`
   :`<div class="card empty">لا دروس مطابقة. جرّب كلمات أخرى أو امسح التصفية.</div>`}
  <h2 class="section-title" id="libraryMaps">خرائط ولوحات تفاعلية</h2>
  ${mapsShown.length?`<div class="library-grid">${mapsShown.map(({m,i})=>
   `<button class="card list-card" onclick="openBoard(${i})"><span class="status-dot">${i+1}</span>
    <span class="grow"><span class="card-title">${esc(m.title)}</span><span class="card-sub">${m.schematic?"لوحة تفاعلية":"خريطة تفاعلية"} · ${m.regions.length} منطقة قابلة للنقر</span></span><span aria-hidden="true">‹</span></button>`).join("")}</div>`
   :`<div class="card empty">${allMaps.length?"لا خرائط مطابقة لبحثك وتصفيتك.":"جارٍ تحميل الخرائط…"}</div>`}
  <h2 class="section-title">لوحات تعليمية قابلة للبحث</h2>
  ${plates.length?`<div class="library-grid">${shownPlates.map(({p,i})=>`
   <button class="card plate-card" onclick="openPlate(${i})"><span class="plate-head"><span class="plate-subject">${p[2]}</span><span class="card-title">${p[1]}</span></span>
   <span class="plate-thumb"><img class="plate-img" src="plates/${p[0]}.webp" width="800" height="800" decoding="async" alt="لوحة تعليمية: ${p[1]}، ${p[2]}" loading="lazy"></span>
   <span class="plate-foot">عرض كامل · مهام تفاعلية · تكبير باللمس</span></button>`).join("")}</div>
   ${plates.length>shownPlates.length?`<button class="btn ghost library-more" onclick="libraryPlateLimit+=24;libraryRefreshResults()">عرض المزيد من اللوحات (${plates.length-shownPlates.length} متبقية)</button>`:""}`
   :`<div class="card empty">لا لوحات مطابقة لبحثك.</div>`}`;}
function updateLibraryStatus(){
 const st=document.querySelector("#libraryStatus");if(!st)return;
 const {lessons,plates}=libraryFiltered();
 st.textContent=lessons.length+" درسًا معمقًا و"+plates.length+" لوحة مطابقة لبحثك وتصفيتك.";}
function libraryRefreshResults(){
 const box=document.querySelector("#libraryResults");
 if(box)box.innerHTML=libraryResultsHtml();
 updateLibraryStatus();}
function librarySearchInput(value){
 libraryQuery=value;libraryLessonLimit=12;libraryPlateLimit=12;
 clearTimeout(librarySearchTimer);
 librarySearchTimer=setTimeout(libraryRefreshResults,180);}
function librarySetFilter(value){
 libraryFilter=value;libraryLessonLimit=12;libraryPlateLimit=12;
 document.querySelectorAll("[data-library-filter]").forEach(b=>{
  const on=b.dataset.libraryFilter===value;
  b.classList.toggle("sel",on);b.setAttribute("aria-pressed",on?"true":"false");});
 libraryRefreshResults();}
function exportBookWord(){
 const a=document.createElement("a");a.href="library/mubarat-education-book.docx";a.download="alwafi-book.docx";document.body.appendChild(a);a.click();a.remove();toast("جارٍ تنزيل نسخة Word من الكتاب");}
function library(){
 const subjects=["الكل","تاريخ","جغرافيا","مواطنة","ديداكتيك","علوم التربية"];
 const searchHtml=`<div class="searchbar"><label>ابحث في الدروس والخرائط واللوحات (تُطابَق كل الكلمات)
   <input id="librarySearch" type="search" value="${esc(libraryQuery)}" placeholder="مثال: الأطلس الكبير، بياجيه مراحل، ١٩٥٦" autocomplete="off" aria-controls="libraryResults" oninput="librarySearchInput(this.value)"></label>
   <p class="sr-only" id="libraryStatus" role="status" aria-live="polite"></p>
   <div class="filter-row" role="group" aria-label="تصفية المكتبة">${subjects.map(x=>`<button class="filter-chip ${libraryFilter===x?"sel":""}" data-library-filter="${x}" aria-pressed="${libraryFilter===x}" onclick="librarySetFilter('${x}')">${x}</button>`).join("")}</div></div>
  <div id="libraryResults">${libraryResultsHtml()}</div>`;
 const head=`<div class="page-head"><div><h1>المكتبة</h1>
  <p class="meta">الكتاب الوافي أولًا، ثم الدروس المعمقة والخرائط واللوحات ببحث واحد.</p></div>${brandMark()}</div>`;
 if(typeof BOOK==="undefined"){
  $("#app").innerHTML=head+`<section class="card library-book" id="libraryBook"><h2>الكتاب الوافي — داخل التطبيق</h2><p class="reading">9 أقسام و545 فصلًا و756 صفحة مصورة. يُحمّل فهرس الكتاب أولًا، ونص كل قسم عند فتحه فقط.</p><div class="row"><button class="btn primary-cta" onclick="loadBook()">افتح الكتاب</button><button class="btn ghost" onclick="exportBookWord()">تنزيل الكتاب Word (4.3MB)</button></div></section>`+searchHtml;
  updateLibraryStatus();return;}
 const chapters=BOOK.reduce((n,p)=>n+p.chapters.length,0);
 $("#app").innerHTML=head+`<section class="card library-book" id="libraryBook"><h2>الكتاب الوافي — داخل التطبيق</h2>
   <p class="reading">نص الكتاب مقسم إلى ${BOOK.length} أقسام و${chapters} فصلًا، تقرأها هنا مباشرة دون اتصال، بفهرس وبحث وعلامات واستئناف. و756 صفحة مصورة بعارض داخلي دون PDF خارجي.</p>
   <div class="row">
   ${state.bookPos?`<button class="btn primary-cta" onclick="openChapter(${state.bookPos[0]},${state.bookPos[1]})">استأنف القراءة: ${esc(BOOK[state.bookPos[0]].chapters[state.bookPos[1]].t)}</button>`
    :`<button class="btn primary-cta" onclick="openPart(0)">ابدأ قراءة الكتاب</button>`}
   ${state.bookPage?`<button class="btn ghost" onclick="openBookPage(${state.bookPage})">استأنف الصفحة المصورة ${state.bookPage}</button>`:""}<button class="btn ghost" onclick="exportBookWord()">تنزيل الكتاب Word (4.3MB)</button>
   </div>
   <label class="book-search">ابحث في الكتاب كاملًا (كل الكلمات)
    <input id="bookSearch" type="search" placeholder="مثال: الحماية ١٩١٢، بياجيه مراحل…" autocomplete="off" aria-controls="bookResults" oninput="bookSearch(this.value)"></label>
   <div id="bookResults" aria-live="polite"></div>
   <div class="library-parts">${BOOK.map((p,pi)=>{const read=p.chapters.filter((c,ci)=>state.bookRead[pi+"-"+ci]).length;
     return `<button class="card list-card" onclick="openPart(${pi})"><span class="status-dot ${read===p.chapters.length?"done":""}">${pi+1}</span>
     <span class="grow"><span class="card-title">${esc(p.title)}</span><span class="card-sub">${p.chapters.length} فصلًا · قرأت ${read}</span></span><span aria-hidden="true">‹</span></button>`;}).join("")}</div>
   ${state.bookmarks.length?`<h3>علاماتي</h3><div class="filter-row">${state.bookmarks.map(([pi,ci])=>`<button class="filter-chip" onclick="openChapter(${pi},${ci})">${esc(BOOK[pi].chapters[ci].t)}</button>`).join("")}</div>`:""}
   <details class="book-extra"><summary><span class="card-title">الكتاب مصورًا ونسخة Word</span></summary>
   <p class="meta">كل صفحة مصورة تُحمّل وحدها عند فتحها. أدخل رقم الصفحة (الأرقام المشرقية مقبولة) للانتقال المباشر.</p>
   <div class="tts-row"><label class="book-search grow">رقم الصفحة (1–756)
    <input id="bookPageInput" type="text" inputmode="numeric" placeholder="مثال: ٢٥٠" onkeydown="if(event.key==='Enter')openBookPage(parseArInt(this.value))"></label>
   <button class="btn gold" onclick="openBookPage(parseArInt(document.querySelector('#bookPageInput').value))">اذهب إلى الصفحة</button></div>
   <div class="tts-row"><button class="btn ghost" onclick="openBookPage(1)">من الصفحة الأولى</button>
   <button class="btn ghost" onclick="exportBookWord()">تنزيل الكتاب Word (4.3MB)</button></div>
   <p class="meta">نسخة Word عربية كاملة من اليمين إلى اليسار، بأقسام مستقلة وفهرس عناوين وخرائط موثقة المصدر، دون PDF.</p></details>
   <p class="meta">طريقة الدراسة: اقرأ فصلًا، أجب عن أسئلته قبل قراءة التصحيح، اختم بمحاكاة مؤقتة، ثم أصلح أخطاءك بمراجعة متباعدة.</p></section>`
  +searchHtml;
 updateLibraryStatus();
}

/* ---------- قارئ الكتاب الداخلي ---------- */
function mdLite(md){
 const lines=md.split("\n");let h="",inTable=false,inList=false;
 const inline=t=>esc(t).replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(m,a,u)=>/^(visual|maps-v2|plates|library)\/[\w./-]+\.(webp|png|jpg)$/.test(u)?`<img src="${u}" alt="${a}" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:12px">`:"").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
 for(const raw of lines){
  const line=raw.trim();
  if(line.startsWith("|")){
   const cells=line.split("|").slice(1,-1).map(c=>c.trim());
   if(cells.every(c=>/^-+$/.test(c.replace(/[: ]/g,""))))continue;
   if(!inTable){h+='<div class="table-wrap"><table>';inTable=true;}
   const head=h.endsWith('<table>');h+="<tr>"+cells.map(c=>head?`<th scope="col">${inline(c)}</th>`:`<td>${inline(c)}</td>`).join("")+"</tr>";continue;
  }
  if(inTable){h+="</table></div>";inTable=false;}
  if(!line){if(inList){h+="</ul>";inList=false;}continue;}
  if(line==="---")continue;
  if(line.startsWith("#### ")){h+=`<h4>${inline(line.slice(5))}</h4>`;continue;}
  if(line.startsWith("### ")){h+=`<h3>${inline(line.slice(4))}</h3>`;continue;}
  if(line.startsWith("# ")){h+=`<h3>${inline(line.slice(2))}</h3>`;continue;}
  if(/^[-*] /.test(line)){if(!inList){h+="<ul>";inList=true;}h+=`<li>${inline(line.slice(2))}</li>`;continue;}
  if(/^\d+[.)] /.test(line)){if(!inList){h+="<ol>";inList=true;}h+=`<li>${inline(line.replace(/^\d+[.)] /,""))}</li>`;continue;}
  if(line.startsWith("> ")){h+=`<blockquote>${inline(line.slice(2))}</blockquote>`;continue;}
  if(inList){h+="</ul>";inList=false;}
  h+=`<p>${inline(line)}</p>`;
 }
 if(inTable)h+="</table></div>";if(inList)h+="</ul>";
 return h;
}
function openPart(pi){if(typeof BOOK==="undefined"){ensureBookIndex(ok=>ok?openPart(pi):lazyFail("الكتاب","library()"));return;}pushNav("part",()=>show("library"));
 const p=BOOK[pi];
 $("#app").innerHTML=`<button class="btn ghost" onclick="show('library')">عودة إلى المكتبة</button>
  <h1 style="font-size:27px">${esc(p.title)}</h1>
  <p class="meta">${p.chapters.length} فصلًا · قرأت ${p.chapters.filter((c,ci)=>state.bookRead[pi+"-"+ci]).length}</p>
  <div class="library-grid">${p.chapters.map((c,ci)=>`
   <button class="card list-card" onclick="openChapter(${pi},${ci})">
    <span class="status-dot ${state.bookRead[pi+"-"+ci]?"done":""}">${state.bookRead[pi+"-"+ci]?"تم":ci+1}</span>
    <span class="grow"><span class="card-title">${esc(c.t)}</span></span><span aria-hidden="true">‹</span></button>`).join("")}</div>`;
 window.scrollTo(0,0);focusHeading();
}
function ensureBookIndex(cb){if(typeof BOOK!=="undefined")return cb(true);loadScriptOnce("book-index.js",cb);}
function ensureBookPart(pi,cb){ensureBookIndex(ok=>{if(!ok)return cb(false);if(BOOK_LOADED_PARTS.has(pi))return cb(true);loadScriptOnce("book-part-"+pi+".js",cb);});}
function ensureAllBook(cb){ensureBookIndex(ok=>{if(!ok)return cb(false);let left=BOOK.length,done=0,all=true;BOOK.forEach((_,pi)=>ensureBookPart(pi,good=>{if(!good)all=false;if(++done===left)cb(all);}));});}
function loadBook(){ensureBookIndex(ok=>{if(view!=="library")return;if(ok)library();else lazyFail("الكتاب","library()")});}
function openChapter(pi,ci){if(typeof BOOK==="undefined"||!BOOK_LOADED_PARTS.has(pi)){contentLoading("الفصل");ensureBookPart(pi,ok=>ok?openChapter(pi,ci):lazyFail("الكتاب","library()"));return;}pushNav("chapter",()=>openPart(pi));
 const p=BOOK[pi],c=p.chapters[ci];
 state.bookPos=[pi,ci];state.bookRead[pi+"-"+ci]=true;save();
 const marked=state.bookmarks.some(([a,b])=>a===pi&&b===ci);
 const prev=ci>0?[pi,ci-1]:(pi>0?[pi-1,BOOK[pi-1].chapters.length-1]:null);
 const next=ci<p.chapters.length-1?[pi,ci+1]:(pi<BOOK.length-1?[pi+1,0]:null);
 $("#app").innerHTML=`<button class="btn ghost" onclick="openPart(${pi})">عودة إلى ${esc(p.title)}</button>
  <article class="card deep-unit" id="bookUnit" style="margin-top:12px"><button class="btn ghost" data-full-btn="bookUnit" aria-pressed="false" onclick="fullEl('bookUnit')">ملء الشاشة</button><p class="q-kind">${esc(p.title)} · الفصل ${ci+1} من ${p.chapters.length}</p>
  <h1 style="font-size:26px">${esc(c.t)}</h1>
  <button class="btn ghost" id="bookmarkBtn" aria-pressed="${marked}" onclick="toggleBookmark(${pi},${ci})">${marked?"إزالة العلامة":"ضع علامة هنا"}</button>
  <div class="reading book-body">${mdLite(c.b)}</div>
  <div class="settings-row">
   ${prev?`<button class="btn ghost" onclick="openChapter(${prev[0]},${prev[1]})">الفصل السابق</button>`:""}
   ${next?`<button class="btn" onclick="openChapter(${next[0]},${next[1]})">الفصل التالي</button>`:`<button class="btn" onclick="show('library')">ختمت الكتاب — عودة إلى المكتبة</button>`}
  </div></article>`;
 window.scrollTo(0,0);focusHeading();
}
function toggleBookmark(pi,ci){
 const i=state.bookmarks.findIndex(([a,b])=>a===pi&&b===ci);
 if(i>=0)state.bookmarks.splice(i,1);else state.bookmarks.push([pi,ci]);
 save();
 /* تحديث الزر في مكانه: لا إعادة رسم تفقد القارئ موضعه داخل الفصل */
 const b=document.querySelector("#bookmarkBtn");
 if(b){b.textContent=i>=0?"ضع علامة هنا":"إزالة العلامة";
  b.setAttribute("aria-pressed",i<0?"true":"false");}
}
const normAr=t=>normSearch(t);
let bookSearchTimer=null;
function bookHits(q){const nq=normSearch(q);if(nq.length<2)return[];
 const firstTok=nq.split(" ")[0];
 if(!_bookSearchIndex)_bookSearchIndex=BOOK.flatMap((p,pi)=>p.chapters.map((c,ci)=>({
  pi,ci,pt:p.title,ct:c.t,body:c.b,nb:normAr(c.b),nt:normAr(c.t)})));
 const hits=[];
 for(const x of _bookSearchIndex){
  const i=x.nb.indexOf(firstTok);
  if(nq.split(" ").every(t=>x.nt.includes(t)||x.nb.includes(t)))
   hits.push([x.pi,x.ci,x.pt,x.ct,i>=0?x.body.slice(Math.max(0,i-40),i+90).replace(/\s+/g," "):""]);
  if(hits.length>=60)break;}
 return hits;}
function bookSearch(q){clearTimeout(bookSearchTimer);
 bookSearchTimer=setTimeout(()=>{const box=$("#bookResults");if(!box)return;
  if(q.trim().length>=2&&(typeof BOOK==="undefined"||BOOK_LOADED_PARTS.size<BOOK.length)){box.innerHTML='<p class="meta" role="status">جارٍ تجهيز بحث الكتاب كاملًا…</p>';ensureAllBook(ok=>{if(ok)bookSearch(q);else box.innerHTML='<p class="meta">تعذر تجهيز البحث. حاول مجددًا.</p>';});return;}
  if(q.trim().length<2){box.innerHTML="";return;}
  if(typeof BOOK==="undefined"||BOOK_LOADED_PARTS.size<BOOK.length){box.innerHTML='<p class="meta" role="status">جارٍ تجهيز بحث الكتاب كاملًا…</p>';ensureAllBook(ok=>{if(ok)viewerBookSearch(q);else box.innerHTML='<p class="meta">تعذر تجهيز البحث.</p>';});return;}
  const hits=bookHits(q);
  box.innerHTML=hits.length?`<p class="meta">${hits.length} نتيجة</p>`+hits.slice(0,30).map(([pi,ci,pt,ct,sn])=>
   `<button class="card list-card" onclick="openChapter(${pi},${ci})"><span class="grow"><span class="card-title">${esc(ct)}</span><span class="card-sub">${esc(pt)}${sn?" — …"+esc(sn)+"…":""}</span></span><span aria-hidden="true">‹</span></button>`).join("")
   :`<p class="meta">لا نتائج عن «${esc(q)}» في الكتاب.</p>`;},180);}
function deepUnit(l){
 if(l.id.startsWith("deep-h"))return"hist";
 if(l.id.startsWith("deep-g"))return"geo";
 if(l.id.startsWith("deep-c"))return"cit";
 if(l.id.startsWith("deep-d"))return"did";
 return"psy";
}
function deepQuestions(l){
 /* أسئلة مرتبطة موضوعيًا فقط (حقل lesson أو ربط متعدد)، من كل البنوك.
    لا ملء بمطابقة رموز: كان يقيّم درس اليونان والرومان بأسئلة المسيرة
    الخضراء وول ستريت. كل درس معمق له 6 أسئلة مرتبطة على الأقل،
    فيدور اختيار الخمسة فعلًا بين المحاولات والأيام. */
 const seen=new Set(),linked=[];
 if(/^deep-wa-aud-\d+$/.test(l.id)){
  const pool=allQuestions().filter(q=>q.lesson==="deep-wa-aud-01");
  const idx=parseInt(l.id.slice(-2),10)-1;
  return pool.filter((_,j)=>j%62===idx).slice(0,5);}
 if(l.id==="deep-o1")return allQuestions().filter(q=>q.track==="education"||q.unit==="psy").slice(0,5);
 for(const q of allQuestions())
  if((q.lesson===l.id||(q.lessons&&q.lessons.includes(l.id)))&&!seen.has(q.id)){
   seen.add(q.id);linked.push(q);}
 if(linked.length<=5)return linked;
 const off=(state.deepScores[l.id]!==undefined?1:0)+
  (new Date().getDate()%(linked.length-4));
 return Array.from({length:5},(_,k)=>linked[(off+k)%linked.length]);
}
let deepCtx=null;
function deepLesson(i){if(!_readyGroups.has("questions")){contentLoading("الدرس المعمق");ensureContent(ok=>ok?deepLesson(i):lazyFail("الدرس المعمق","show('library')"));return;}pushNav("deep",()=>show("library"));
 lessonGate(DEEP_LESSONS[i].title,()=>startDeepLessonNow(i),null,
  state.done[DEEP_LESSONS[i].id]?0:POINTS.deep,"deep:"+DEEP_LESSONS[i].id);}
function startDeepLessonNow(i){
 const l=DEEP_LESSONS[i];deepCtx={i,l,qs:deepQuestions(l),qi:0,correct:0,sel:null};
 $("#app").innerHTML=`<button class="btn ghost" onclick="show('library')">عودة إلى المكتبة</button>
  <article class="card deep-unit" id="deepUnit" style="margin-top:12px"><button class="btn ghost" data-full-btn="deepUnit" aria-pressed="false" onclick="fullEl('deepUnit')">ملء الشاشة</button><p class="q-kind">${esc(l.track)} · ${l.minutes||10} دقائق · ${esc(l.source||"")}</p>
  <h1 style="font-size:27px">${esc(l.title)}</h1>
  <div class="objectives"><h3 style="margin-top:0">أهداف الدرس</h3><ul>
   <li>أشرح المفاهيم المفتاحية بأدلتها لا بتعريفات محفوظة.</li>
   <li>أربط الفكرة بوثيقة أو خريطة أو وضعية من المباراة.</li>
   <li>أميز خطأ شائعًا وأصححه في التقويم الختامي.</li></ul>
   <p><b>المفاهيم:</b> ${l.key.map(k=>`<span class="chip">${esc(k)}</span>`).join("")}</p></div>
  <div class="reading">${l.body.map(p=>`<p>${esc(p)}</p>`).join("")}</div>
  <h3>استرجاع نشط قبل التقويم</h3>
  <p class="meta">اكتب من ذاكرتك ثلاث أفكار مركزية ودليلًا لكل فكرة. لن تُحفظ كتابتك خارج جهازك.</p>
  <textarea class="recall" id="deepRecall" aria-label="استرجاعك النشط لأفكار الدرس" placeholder="أولًا… ثانيًا… ثالثًا…"></textarea>
  <button class="btn ghost" style="margin-top:10px" onclick="checkRecall()">قارن استرجاعي بالمفاهيم</button>
  <div id="recallOut" aria-live="polite"></div>
  <button class="btn" style="margin-top:12px" onclick="renderDeepQ()">ابدأ تقويم الدرس (${deepCtx.qs.length} أسئلة)</button>
  <div id="deepQuiz"></div></article>`;
 window.scrollTo(0,0);focusHeading();
}
function checkRecall(){
 const text=$("#deepRecall").value;const hits=deepCtx.l.key.filter(k=>{
  const words=k.replace(/[0-9:،؛()]/g," ").split(/\s+/).filter(w=>w.length>3);
  return words.some(w=>text.includes(w));});
 $("#recallOut").innerHTML=`<p class="objectives">ظهر في استرجاعك ${hits.length} من ${deepCtx.l.key.length} مفاهيم مفتاحية${hits.length?`: ${hits.map(esc).join("، ")}`:""}. راجع ما غاب ثم انتقل إلى التقويم.</p>`;
}
function renderDeepQ(){
 const c=deepCtx,q0=c.qs[c.qi];
 if(!q0)return finishDeep();
 const q=withFifthOption(q0);c.curQ=q;c.sel=null;
 $("#deepQuiz").innerHTML=`<div class="card"><p class="q-kind">تقويم الدرس · ${c.qi+1}/${c.qs.length} · ${esc(q.axis)}</p>
  ${q.doc?`<p class="meta">وثيقة: ${esc(q.doc)}</p>`:""}<h3 class="q-text">${esc(q.q)}</h3>
  ${ttsRow(q.q,q.opts,q)}<div role="radiogroup" data-manual="1" aria-label="خيارات الإجابة">${q.opts.map((o,i,arr)=>`<button class="opt" role="radio" aria-checked="false" aria-posinset="${i+1}" aria-setsize="${arr.length}" onkeydown="radioKeys(event)" onclick="pickDeep(${i},this)"><span class="letter">${"أبجده"[i]}</span>${esc(o)}</button>`).join("")}</div>
  <button class="btn" id="deepCheck" disabled onclick="answerDeep()">تحقق</button>
  <div id="deepFeedback" aria-live="polite"></div></div>`;
 focusHeading();autoVoice(q,questionText(q.q,q.opts),null,"lesson");
 $("#deepQuiz").scrollIntoView?.({behavior:"smooth",block:"start"});
}
function pickDeep(i,el){deepCtx.sel=i;
 document.querySelectorAll("#deepQuiz .opt").forEach(o=>{o.classList.remove("sel");o.setAttribute("aria-checked","false");});
 el.classList.add("sel");el.setAttribute("aria-checked","true");$("#deepCheck").disabled=false;}
function answerDeep(){stopSpeak();
 const c=deepCtx,q=c.curQ,ok=c.sel===q.a;if(ok){c.correct++;earnCorrectPoint();}
 if(ok)recordFix(q);else recordError(q);save();
 document.querySelectorAll("#deepQuiz .opt").forEach((b,j)=>{b.disabled=true;
  if(j===q.a)b.classList.add("right");else if(j===c.sel)b.classList.add("wrong");});
 $("#deepCheck").disabled=true;
 $("#deepFeedback").innerHTML=`<p class="objectives"><b>${ok?"أحسنت":"الإصلاح"}:</b> ${ok?"":`الصحيح: ${esc(q.opts[q.a])}. `}${esc(q.why)}<br><span class="meta">المصدر: ${esc(q.src)}</span></p>
 <button class="btn" id="deepNext" onclick="stopSpeak();deepCtx.qi++;renderDeepQ()">${c.qi+1<c.qs.length?"السؤال التالي":"نتيجة الدرس"}</button>`;
 const nb=document.querySelector("#deepNext");if(nb)nb.focus({preventScroll:true});
}
function finishDeep(){stopSpeak();
 const c=deepCtx,l=c.l,pct=c.qs.length?Math.round(c.correct/c.qs.length*100):0;
 state.deepScores[l.id]=pct;
 const first=!state.done[l.id]&&pct>=60;
 if(pct>=60){
  state.done[l.id]=true;
  l.key.forEach((k,i)=>{state.srs[l.id+"-"+i]={
   front:`في درس «${l.title}»، ما دلالة «${k}»؟ اذكر الدليل أو السياق.`,
   back:`${k} — ${conceptClue(l,k)}`,step:0,due:today()};});
 }
 const heartGain=first?(pct>=100?3:2):0;if(heartGain)addHearts(heartGain);
 save();if(first){earnCompletion(POINTS.lessonDone,"إكمال درس معمق");award(15);}
 $("#deepQuiz").innerHTML=`<div class="card result"><h2>${pct>=60?"أنجزت الدرس بتقويم":"أعد الدرس ثم حاول مجددًا"}</h2>
  <div class="big">${pct}%</div><p>${c.correct}/${c.qs.length} إجابات صحيحة${first?" · +15 نقطة خبرة":""}${heartGain?` · +${heartGain}  (مجموع قلوبك ${state.hearts})`:""}</p>
  <p>${pct>=60?"أُنشئت بطاقات مراجعة محددة لهذا الدرس.":"راجع المفاهيم وأخطاءك، فالإتقان شرط الإنجاز لا مجرد القراءة."}</p>
  <button class="btn" onclick="show('library')">عودة إلى المكتبة</button>
  <button class="btn ghost" onclick="quiz('mistakes')">تدريب أخطائي</button></div>`;
 focusHeading();
}

/* ---------- الخرائط التفاعلية واختبار الموقع ---------- */
const MAP_COLORS=["#7fc8a9","#f2c14e","#7fb3d5","#e5989b","#b8a9d9","#8ac6a9","#f0a868","#6fb7b2","#d9a05b","#93b8d8","#c9d17a","#d98cb3","#7fc8a9","#f2c14e","#7fb3d5","#e5989b"];
let mapQuery="",mapTest=null,mapZoom={},mapLabels={},mapLimit=4;
function openBoard(i){show("maps/"+i);
 setTimeout(()=>{const el=document.querySelector("#mapCard"+i);
  if(el)el.scrollIntoView?.({behavior:"smooth",block:"start"});},60);}
function lockMapTestControls(i,on){
 document.querySelectorAll(`[data-map-labels-btn="${i}"],[data-map-download="${i}"],[data-map-share="${i}"]`)
  .forEach(b=>{b.disabled=on;if(on)b.setAttribute("aria-disabled","true");else b.removeAttribute("aria-disabled");});
 const card=document.querySelector("#mapCard"+i);
 if(card)card.classList.toggle("testing-card",on);}
function toggleMapLabels(i){
 if(mapTest&&mapTest.map===i)return;
 /* تبديل موضعي فقط: إعادة رسم صفحة الخرائط كانت تستبدل عنصر ملء
    الشاشة نفسه فيخرج المتصفح/WebView من ملء الشاشة عند كل ضغطة. */
 const show=mapLabels[i]===false;
 mapLabels[i]=show;
 document.querySelectorAll(`#mapSvg${i} .map-layer-labels,#mapSvg${i} .map-layer-extra`)
  .forEach(layer=>layer.style.display=show?"":"none");
 const btn=document.querySelector(`[data-map-labels-btn="${i}"]`);
 if(btn){btn.setAttribute("aria-pressed",String(show));
  btn.textContent=show?"إخفاء التسميات":"إظهار التسميات";}}
let _mapSearchTimer=null;
function mapSearchInput(el){mapQuery=el.value;mapLimit=4;clearTimeout(_mapSearchTimer);
 _mapSearchTimer=setTimeout(()=>{const pos=el.selectionStart;maps();
  const e=document.querySelector("#mapSearch");if(e){e.focus();try{e.setSelectionRange(pos,pos);}catch(_){}}},220);}
function openMap(i){if(MAP_LOADED.has(i))return;const b=document.querySelector('[data-open-map="'+i+'"]');if(b){b.disabled=true;b.textContent="جارٍ فتح الخريطة…";}
 loadScriptOnce("maps-map-"+i+".js",ok=>{if(!ok){toast("تعذر فتح الخريطة");maps();return;}maps();setTimeout(()=>document.querySelector("#mapCard"+i)?.scrollIntoView({block:"start"}),60);});}
function maps(){
 if(typeof MAPS==="undefined"){
  $("#app").innerHTML=`<div class="result">${brandMark()}<h2 tabindex="-1" role="status" aria-busy="true">جارٍ فتح الخرائط…</h2><p class="meta" role="status">فهرس خفيف أولًا، ومسارات كل خريطة عند فتحها.</p></div>`;
  loadScriptOnce("maps-index.js",ok=>ok?maps():lazyFail("الخرائط","maps()"));
  return;}
 const ms=(typeof MAPS!=="undefined")?MAPS:[];
 const shown=ms.map((m,i)=>({m,i})).filter(({m})=>searchMatch([m.title,m.desc,...m.regions.map(r=>r.name+" "+r.info)].join(" "),mapQuery));
 $("#app").innerHTML=`<div class="page-head"><div><h1>خرائط تفاعلية</h1>
  <p class="meta">اقرأ التسميات والمفتاح والمقياس والشمال، ثم اختبر موقعك. خرائط جغرافية متسقة مبسطة تعليميًا لا حدود رسمية مساحية. نزّل أي خريطة صورة PNG بالأسماء أو دونها.</p></div>${brandMark()}</div>
  <div class="searchbar"><label>ابحث في الخرائط والمناطق (كل الكلمات)
   <input id="mapSearch" type="search" value="${esc(mapQuery)}" placeholder="مثال: سوس ماسة، الأطلس الكبير…" aria-controls="mapsGrid" oninput="mapSearchInput(this)"></label>
   <p class="meta" role="status">${shown.length} خريطة · تقدم محفوظ لكل خريطة</p></div>
  <div class="maps-grid" id="mapsGrid">${shown.length?shown.slice(0,mapLimit).map(({m,i})=>mapCard(m,i)).join(""):`<div class="card empty">لا خرائط مطابقة لبحثك.</div>`}</div>${shown.length>mapLimit?`<button class="btn" onclick="mapLimit+=4;maps()">عرض خرائط أخرى (${shown.length-mapLimit} متبقية)</button>`:""}
  `;
 bindPinchAll();
 if(mapTest){const i=mapTest.map;document.querySelector("#mapSvg"+i)?.classList.add("testing");
  setMapNamesHidden(i,true);lockMapTestControls(i,true);renderMapTestQ("اختبار الموقع:");}
}
function mapCard(m,i){
 if(!MAP_LOADED.has(i))return `<section class="card map-card" id="mapCard${i}" aria-labelledby="mapTitle${i}"><h2 id="mapTitle${i}" style="margin:0">${esc(m.title)}</h2><p class="meta">${esc(m.desc)}</p><p class="meta">${m.regions.length} منطقة · استكشفت ${Object.keys(state.mapSeen).filter(k=>k.startsWith(m.id+":")).length}/${m.regions.length}</p><button class="btn gold" data-open-map="${i}" onclick="openMap(${i})">افتح الخريطة التفاعلية</button></section>`;
 const parts=(m.viewBox||"0 0 400 300").split(/\s+/).map(Number);
 const labelSize=m.labelSize||(m.diagram?25:Math.max(30,parts[2]/26));
 const showLabels=mapLabels[i]!==false;
 /* إزاحة تسميات متقاربة عموديًا لتقليل التصادم */
 const placed=[];
 const shortName=n=>n.replace(/\s*\([^)]*\)/g,"").split(":")[0].trim();
 const labelPos=m.regions.map(r=>{
  if(r.labelY!==undefined)return r.labelY;
  const base=r.y+Math.max(r.r||16,24)+labelSize*.95;
  const wEst=shortName(r.name).length*labelSize*.5;
  let best=null;
  for(const dy of[0,1.15,-2.6,2.3,-3.8,3.45]){
   const ly=Math.max(parts[1]+labelSize,Math.min(parts[1]+parts[3]-6,base+dy*labelSize));
   const clash=placed.some(q=>Math.abs(q.x-r.x)<(q.w+wEst)/2+8&&Math.abs(q.y-ly)<labelSize*1.12);
   if(!clash){best=ly;break;}
   if(best===null)best=ly;}
  placed.push({x:r.x,y:best,w:wEst});return best;});
 const regionLayer=m.regions.map((r,j)=>{
  const fill=MAP_COLORS[j%MAP_COLORS.length];
  return r.path?`<path class="map-region" data-map="${i}" data-region="${j}" d="${r.path}" fill="${m.overlay?"transparent":fill}" aria-hidden="true" onclick="mapInfo(${i},${j})"></path>`:"";}).join("");
 const dotLayer=m.regions.map((r,j)=>{
  const fill=MAP_COLORS[j%MAP_COLORS.length];
  return `<circle class="map-region map-dot" data-map="${i}" data-region="${j}" cx="${r.x}" cy="${r.y}" r="${Math.max(r.r||16,24)}" fill="${fill}" fill-opacity="${m.overlay?0:(r.path?.25:.9)}" tabindex="${j===0?0:-1}" role="button" aria-label="${esc(r.name)}" onclick="mapInfo(${i},${j})" onkeydown="mapKey(event,${i},${j})"><title>${esc(r.name)}</title></circle>`;}).join("");
 const numLayer=m.regions.map((r,j)=>
  `<text class="map-num" aria-hidden="true" data-region="${j}" x="${r.x}" y="${r.y+labelSize*.36}" text-anchor="middle" font-size="${labelSize}">${j+1}</text>`).join("");
 const labelLayer=m.regions.map((r,j)=>{
  const lines=r.labelLines||[shortName(r.name)];
  const wEst=Math.max(...lines.map(t=>t.length))*labelSize*.58;
  const cx=r.labelX!==undefined?r.labelX:r.x;
  const lx=Math.max(parts[0]+wEst/2+6,Math.min(parts[0]+parts[2]-wEst/2-6,cx));
  const ly=Math.max(parts[1]+labelSize,Math.min(parts[1]+parts[3]-8,labelPos[j]));
  const tspans=lines.map((t,k)=>`<tspan x="${lx}" dy="${k?labelSize*1.08:0}"${k?' class="map-label-sub"':''}>${esc(t)}</tspan>`).join("");
  return `<text class="map-label" aria-hidden="true" data-region="${j}" x="${lx}" y="${ly}" text-anchor="middle" font-size="${labelSize}">${tspans}</text>`;}).join("");
 const leaderLayer=(m.leaders||[]).map(a=>`<line class="map-leader" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}"/>`).join("");
 const arrowLayer=(m.arrows||[]).map(a=>`<line class="map-arrow" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" marker-end="url(#mapArrow${i})"/>`).join("");
 const extraLayer=(m.extraLabels||[]).map(t=>`<text class="map-sea-label" x="${t.x}" y="${t.y}" text-anchor="middle" font-size="${labelSize*.85}">${esc(t.text)}</text>`).join("");
 return `<section class="card map-card" id="mapCard${i}" data-map-id="${esc(m.id||i)}" aria-labelledby="mapTitle${i}">
  <h2 id="mapTitle${i}" style="margin:0">${esc(m.title)}</h2><p class="meta">${esc(m.desc)}</p>
  <p class="meta">تقدمك: استكشفت ${Object.keys(state.mapSeen).filter(k=>k.startsWith(m.id+":")).length}/${m.regions.length} منطقة${state.mapScores[m.id]!==undefined?` · أفضل اختبار موقع ${state.mapScores[m.id]}%`:""}</p>
  <div class="map-tools"><span class="pinch-hint">مرّر الصفحة بإصبع فوق الخريطة · قرّب إصبعيك أو باعدهما للتكبير والتصغير · اسحب للتحريك بعد التكبير · نقرة مزدوجة للإعادة</span>
   <button class="btn ghost" data-map-labels-btn="${i}" aria-pressed="${showLabels}" onclick="toggleMapLabels(${i})">${showLabels?"إخفاء التسميات":"إظهار التسميات"}</button>
   <button class="btn gold" onclick="startMapTest(${i})">اختبار الموقع</button><button class="btn ghost" data-full-btn="mapCard${i}" aria-pressed="false" onclick="fullEl('mapCard${i}')">ملء الشاشة</button><button class="btn blue" aria-label="تنزيل ${esc(m.title)} صورة بالأسماء" data-map-download="${i}" onclick="downloadMap(${i},true)">تنزيل بالأسماء</button><button class="btn ghost" aria-label="تنزيل ${esc(m.title)} صورة دون أسماء للاختبار الذاتي" data-map-download="${i}" onclick="downloadMap(${i},false)">تنزيل دون أسماء</button>${isAndroidApp?`<button class="btn ghost" aria-label="مشاركة ${esc(m.title)} صورة بالأسماء" data-map-share="${i}" onclick="shareMap(${i},true)">مشاركة بالأسماء</button><button class="btn ghost" aria-label="مشاركة ${esc(m.title)} صورة دون أسماء" data-map-share="${i}" onclick="shareMap(${i},false)">مشاركة دون أسماء</button>`:""}</div>
  <div id="mapTest${i}" aria-live="polite"></div>${m.image?`<details class="map-ref"><summary>الخريطة المرجعية المطبوعة (مفتاح ومقياس وشمال)</summary><figure class="map-figure pinch-surface" data-pinch><img class="plate-img pinch-target" style="object-fit:contain" src="${m.image}" alt="خريطة: ${esc(m.title)}" loading="lazy"><figcaption class="meta">${esc(m.source||"")}</figcaption></figure></details>`:""}
  <div class="map-wrap pinch-surface" data-pinch><svg class="map-svg pinch-target${m.overlay?" map-overlay":""}" id="mapSvg${i}" viewBox="${parts.join(" ")}" role="group" aria-label="${esc(m.title)}" onclick="mapTap(event,${i})">
   <rect class="${m.diagram?"map-diagram-bg":"map-sea"}" x="${parts[0]}" y="${parts[1]}" width="${parts[2]}" height="${parts[3]}"/>${m.arrows?`<defs><marker id="mapArrow${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#075c40"/></marker></defs>`:""}
   ${m.clipBase&&m.basePath?`<defs><clipPath id="mapClip${i}"><path d="${m.basePath}"/></clipPath></defs>`:""}
   <g class="map-zoom-g">
   ${m.backdrop?`<image class="map-backdrop" href="${m.backdrop}" x="${parts[0]}" y="${parts[1]}" width="${parts[2]}" height="${parts[3]}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"/>`:""}
   ${m.basePath?`<path class="map-base" d="${m.basePath}" stroke="#5a5446" stroke-width="1.6" aria-hidden="true"/>`:""}
   <g class="map-layer-regions" ${m.clipBase?`clip-path="url(#mapClip${i})"`:""}>${regionLayer}</g>
   <g class="map-layer-dots">${dotLayer}</g>
   <g class="map-layer-nums" aria-hidden="true" ${m.overlay?'style="display:none"':""}>${numLayer}</g>
   <g class="map-layer-leaders" aria-hidden="true" ${showLabels?"":'style="display:none"'}>${leaderLayer}</g><g class="map-layer-arrows" aria-hidden="true">${arrowLayer}</g><g class="map-layer-extra" aria-hidden="true" ${showLabels?"":'style="display:none"'}>${extraLayer}</g><g class="map-layer-labels" aria-hidden="true" ${showLabels?"":'style="display:none"'}>${labelLayer}</g>
   </g>
   ${m.schematic?"":`<g class="map-layer-compass" aria-hidden="true"><circle cx="${parts[0]+44}" cy="${parts[1]+44}" r="30" fill="rgba(255,255,255,.88)" stroke="#5a5446"/>
    <path d="M${parts[0]+44} ${parts[1]+24} l9 26 l-9 -7 l-9 7 z" fill="#075c40"/>
    <text x="${parts[0]+44}" y="${parts[1]+70}" text-anchor="middle" font-size="${labelSize*.8}" class="map-label">شمال</text></g>`}
   ${m.scalePx?`<g class="map-layer-scale" aria-hidden="true"><rect x="${parts[0]+24}" y="${parts[1]+parts[3]-34}" width="${m.scalePx}" height="9" fill="#17352a"/>
    <rect x="${parts[0]+24+m.scalePx}" y="${parts[1]+parts[3]-34}" width="${m.scalePx}" height="9" fill="#fff" stroke="#17352a"/>
    <text x="${parts[0]+24}" y="${parts[1]+parts[3]-42}" font-size="${labelSize*.78}" class="map-label">0</text>
    <text x="${parts[0]+24+m.scalePx}" y="${parts[1]+parts[3]-42}" text-anchor="middle" font-size="${labelSize*.78}" class="map-label">${m.scaleKm} كم</text>
    <text x="${parts[0]+24+2*m.scalePx}" y="${parts[1]+parts[3]-42}" text-anchor="middle" font-size="${labelSize*.78}" class="map-label">${2*m.scaleKm} كم تقريبًا</text></g>`:""}
  </svg></div>
  <div class="legend" id="mapLegend${i}" aria-label="مفتاح الخريطة — أزرار مناطق بديلة">${m.regions.map((r,j)=>`<button type="button" class="legend-btn" aria-pressed="false" onclick="mapInfo(${i},${j})"><i style="background:${MAP_COLORS[j%MAP_COLORS.length]}"></i>${j+1}. ${esc(r.name)}</button>`).join("")}</div>
  ${m.diagram?`<p class="meta">مخطط تعليمي بالعقد والأسهم يقرأ من اليمين، وليس خريطة جغرافية. المصدر: ${esc(m.source||"")}</p>`
   :m.schematic?`<p class="meta">لوحة تخطيطية تعليمية: الأشكال والمواقع نسبية للتوضيح لا حدود رسمية. المصدر: ${esc(m.source||"")}</p>`
   :`<p class="meta">الألوان للتمييز بين المناطق فقط، لا تمثل قيمة كمية.${m.scalePx?" المقياس تقريبي عند خط عرض مركز الخريطة،":""} والشمال والمفتاح ظاهران في الخريطة. المصدر: ${esc(m.source||"")}</p>`}
  <div id="mapInfo${i}" class="map-info" aria-live="polite"><h4>اختر منطقة</h4><p>انقر منطقة أو استعمل لوحة المفاتيح لقراءة معلومتها وربطها بالدرس.</p></div>
 </section>`;
}
/* ---------- تنزيل الخرائط واللوحات صورةً عالية الوضوح ----------
   كل خريطة تفاعلية تُنزّل بالأسماء أو دونها (دون أسماء = أرقام فقط
   للاختبار الذاتي)، وكل لوحة تعليمية تُنزّل من عارضها. الصورة
   المصدّرة تحمل العنوان والمصدر ونسبة الحقوق دائمًا، بخلفية فاتحة
   واضحة للطباعة مهما كان وضع التطبيق الليلي. */
const EXPORT_RIGHTS="الحقوق محفوظة لأصحابها بما يكفله لهم القانون";
function wrapExportText(t,max){
 const words=String(t||"").split(/\s+/).filter(Boolean),lines=[];let cur="";
 for(const w of words){if((cur+" "+w).trim().length>max&&cur){lines.push(cur);cur=w;}
  else cur=(cur+" "+w).trim();}
 if(cur)lines.push(cur);return lines.length?lines:[""];}
function svgToPng(svgText,w,h){
 return new Promise((resolve,reject)=>{
  const img=new Image();
  const url=URL.createObjectURL(new Blob([svgText],{type:"image/svg+xml;charset=utf-8"}));
  img.onload=()=>{try{
    const c=document.createElement("canvas");c.width=w;c.height=h;
    const ctx=c.getContext("2d");ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h);
    ctx.drawImage(img,0,0,w,h);URL.revokeObjectURL(url);
    c.toBlob(b=>b?resolve(b):reject(new Error("png")),"image/png");
   }catch(e){URL.revokeObjectURL(url);reject(e);}};
  img.onerror=e=>{URL.revokeObjectURL(url);reject(e);};
  img.src=url;});}
function downloadPngBlob(blob,name,label){
 /* تنزيل فعلي دائمًا: لا navigator.share ولا جسر مشاركة، في كل النسخ */
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");
 a.href=url;a.download=name;a.rel="noopener";
 document.body.appendChild(a);a.click();a.remove();
 /* iOS قد يفتح معاينة بدل التنزيل: رابط حفظ صريح بنقرة المستخدم */
 if(/iPhone|iPad|iPod/.test(navigator.userAgent)){
  sheet("info","حفظ "+label,
   `<p>اضغط الرابط لحفظ ملف PNG على جهازك:</p><p><a class="btn" href="${url}" download="${esc(name)}">حفظ ${esc(name)}</a></p>`,
   "تم",closeSheet);
 }else toast("نُزّلت "+label+": "+name);
 setTimeout(()=>URL.revokeObjectURL(url),60000);}
/* استثناء حمزة: نسخة APK وحدها تجمع المشاركة مع التنزيل؛
   الويب والمدونة تنزيل حقيقي فقط بلا أي زر مشاركة للوحات والخرائط. */
async function sharePngBlobAndroid(blob,title,text){
 if(!isAndroidApp)return;
 const buf=new Uint8Array(await blob.arrayBuffer());
 let bin="";
 for(let i=0;i<buf.length;i+=32768)
  bin+=String.fromCharCode.apply(null,buf.subarray(i,i+32768));
 const b64=btoa(bin);
 if(prompt("shareimg:begin:"+title,"")!=="ok")throw new Error("bridge");
 for(let i=0;i<b64.length;i+=180000)
  if(prompt("shareimg:chunk:"+b64.slice(i,i+180000),"")!=="ok")
   throw new Error("bridge");
 if(prompt("shareimg:end:"+text,"")!=="ok")throw new Error("bridge");}
const MAP_EXPORT_STYLE=`
 .map-sea{fill:#cde7f0}.map-base{fill:#f3e8cd}.map-diagram-bg{fill:#f4f1e6}
 .map-region{stroke:#5a5446;stroke-width:1.4}
 .map-label{font-family:sans-serif;font-weight:800;fill:#12352a;paint-order:stroke;stroke:#ffffff;stroke-width:7px;stroke-linejoin:round}
 .map-label-sub{font-size:.78em;font-weight:700}
 .map-num{font-family:sans-serif;font-weight:900;fill:#12352a;paint-order:stroke;stroke:rgba(255,255,255,.8);stroke-width:3px}
 .map-sea-label{font-family:sans-serif;font-weight:700;fill:#1d5f7a;paint-order:stroke;stroke:rgba(255,255,255,.8);stroke-width:3px;stroke-linejoin:round}
 .map-arrow{stroke:#075c40;stroke-width:5;stroke-linecap:round;opacity:.75}`;
function buildMapExportSvg(i,withNames){
 const m=MAPS[i],src=document.querySelector("#mapSvg"+i);
 if(!src)throw new Error("map");
 const clone=src.cloneNode(true);
 clone.removeAttribute("id");clone.removeAttribute("class");
 clone.removeAttribute("onclick");clone.removeAttribute("role");
 clone.removeAttribute("aria-label");clone.removeAttribute("style");
 clone.querySelectorAll("*").forEach(el=>{
  el.classList&&el.classList.remove("selected","dim");
  el.removeAttribute("onclick");el.removeAttribute("onkeydown");
  el.removeAttribute("tabindex");el.removeAttribute("role");
  el.removeAttribute("aria-label");el.removeAttribute("aria-hidden");});
 const labels=clone.querySelector(".map-layer-labels");
 const extra=clone.querySelector(".map-layer-extra");
 if(labels)labels.style.display=withNames?"":"none";
 if(extra)extra.style.display=withNames?"":"none";
 const parts=(m.viewBox||"0 0 400 300").split(/\s+/).map(Number);
 const W=1600,pad=48,mapW=W-pad*2,mapH=Math.round(mapW*parts[3]/parts[2]);
 const headH=150;
 const legendRows=withNames?Math.ceil(m.regions.length/2):1;
 const legendH=withNames?legendRows*54+30:64;
 const srcLines=wrapExportText("المصدر: "+(m.source||"مصادر مفتوحة الترخيص"),86);
 const footH=srcLines.length*40+96;
 const H=headH+mapH+legendH+footH;
 clone.setAttribute("xmlns","http://www.w3.org/2000/svg");
 clone.setAttribute("x",pad);clone.setAttribute("y",headH);
 clone.setAttribute("width",mapW);clone.setAttribute("height",mapH);
 const inner=new XMLSerializer().serializeToString(clone);
 const titleSize=m.title.length>34?44:54;
 let legend="";
 if(withNames){
  legend=m.regions.map((r,j)=>{
   const col=j%2,row=Math.floor(j/2);
   const x=col?W/2+24:W-pad,y=headH+mapH+52+row*54;
   return `<circle cx="${x-18}" cy="${y-14}" r="17" fill="${MAP_COLORS[j%MAP_COLORS.length]}" stroke="#5a5446"/><text x="${x-18}" y="${y-6}" text-anchor="middle" font-size="24" font-weight="900" fill="#12352a">${j+1}</text><text x="${x-48}" y="${y}" text-anchor="end" font-size="33" font-weight="700" fill="#17352a">${esc(r.name)}</text>`;}).join("");
 }else{
  legend=`<text x="${W-pad}" y="${headH+mapH+48}" text-anchor="end" font-size="34" font-weight="800" fill="#075c40">نسخة دون أسماء — أرقام فقط للاختبار الذاتي (${m.regions.length} منطقة)</text>`;}
 const footY=headH+mapH+legendH+44;
 const foot=srcLines.map((l,k)=>
  `<text x="${W-pad}" y="${footY+k*40}" text-anchor="end" font-size="29" fill="#4a554e">${esc(l)}</text>`).join("")
  +`<text x="${W-pad}" y="${footY+srcLines.length*40+8}" text-anchor="end" font-size="29" font-weight="800" fill="#075c40">مُتقِن لمباراة التعليم · ${EXPORT_RIGHTS}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><style>${MAP_EXPORT_STYLE} text{font-family:sans-serif}</style><rect width="${W}" height="${H}" fill="#ffffff"/><rect width="${W}" height="${headH-18}" fill="#075c40"/><text x="${W-pad}" y="82" text-anchor="end" font-size="${titleSize}" font-weight="900" fill="#ffffff">${esc(m.title)}${withNames?"":" — دون أسماء"}</text><text x="${W-pad}" y="126" text-anchor="end" font-size="30" fill="#cde7d8">مُتقِن لمباراة التعليم · ${m.diagram?"لوحة تعليمية تفاعلية":m.schematic?"لوحة تخطيطية تعليمية":"خريطة تفاعلية"}</text>${inner}${legend}${foot}</svg>`;
 return {svg,W,H};}
async function mapPng(i,withNames){
 const m=MAPS[i],{svg,W,H}=buildMapExportSvg(i,withNames);
 const blob=await svgToPng(svg,W,H);
 const name="mutqin-map-"+(i+1)+(withNames?"-names":"-blank")+".png";
 return{blob,name,m};}
async function downloadMap(i,withNames){
 if(mapTest&&mapTest.map===i){toast("أنهِ اختبار الموقع أو ألغِه قبل تنزيل الخريطة");return;}
 try{
  toast("جارٍ تجهيز صورة الخريطة للتنزيل…");
  const{blob,name}=await mapPng(i,withNames);
  downloadPngBlob(blob,name,"الخريطة "+(withNames?"بالأسماء":"دون أسماء"));
 }catch(e){toast("تعذر تنزيل الخريطة الآن؛ حاول مجددًا");}}
async function shareMap(i,withNames){ /* APK فقط */
 if(!isAndroidApp)return;
 if(mapTest&&mapTest.map===i){toast("أنهِ اختبار الموقع أو ألغِه قبل مشاركة الخريطة");return;}
 try{
  toast("جارٍ تجهيز صورة الخريطة للمشاركة…");
  const{blob,m}=await mapPng(i,withNames);
  await sharePngBlobAndroid(blob,m.title,
   m.title+" — خريطة من مُتقِن لمباراة التعليم · "+EXPORT_RIGHTS);
 }catch(e){toast("تعذرت مشاركة الخريطة الآن؛ حاول مجددًا");}}
async function platePng(i){
 const p=PLATE_LIST[i];
  const img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;
   img.src="plates/"+p[0]+".webp";});
  const W=1600,pad=48,headH=150,footH=120;
  const imgW=W-pad*2,imgH=Math.round(imgW*img.naturalHeight/img.naturalWidth);
  const H=headH+imgH+footH;
  const c=document.createElement("canvas");c.width=W;c.height=H;
  const ctx=c.getContext("2d");
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#075c40";ctx.fillRect(0,0,W,headH-18);
  ctx.direction="rtl";ctx.textAlign="right";
  ctx.fillStyle="#ffffff";ctx.font="900 54px sans-serif";
  ctx.fillText(p[1],W-pad,82);
  ctx.fillStyle="#cde7d8";ctx.font="700 30px sans-serif";
  ctx.fillText("مُتقِن لمباراة التعليم · لوحة تعليمية · "+p[2],W-pad,126);
  ctx.drawImage(img,pad,headH,imgW,imgH);
  ctx.fillStyle="#4a554e";ctx.font="700 29px sans-serif";
  ctx.fillText("لوحة تعليمية من تطبيق مُتقِن لمباراة التعليم — "+p[2],W-pad,headH+imgH+52);
  ctx.fillStyle="#075c40";ctx.font="800 29px sans-serif";
  ctx.fillText(EXPORT_RIGHTS,W-pad,headH+imgH+96);
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));
  if(!blob)throw new Error("png");
  const name="mutqin-plate-"+(i+1)+".png";
  return{blob,name,p};}
async function downloadPlate(i){
 try{
  toast("جارٍ تجهيز اللوحة للتنزيل…");
  const{blob,name}=await platePng(i);
  downloadPngBlob(blob,name,"اللوحة");
 }catch(e){toast("تعذر تنزيل اللوحة الآن؛ حاول مجددًا");}}
async function sharePlateImage(i){ /* APK فقط */
 if(!isAndroidApp)return;
 try{
  toast("جارٍ تجهيز اللوحة للمشاركة…");
  const{blob,p}=await platePng(i);
  await sharePngBlobAndroid(blob,p[1],
   p[1]+" — لوحة تعليمية من مُتقِن لمباراة التعليم · "+EXPORT_RIGHTS);
 }catch(e){toast("تعذرت مشاركة اللوحة الآن؛ حاول مجددًا");}}
/* اسم قديم لأي زر متبقٍّ في نسخة أخرى: سلوكه تنزيل لا مشاركة */
const sharePlate=downloadPlate;

function zoomMap(i,factor){mapZoom[i]=Math.min(2.5,Math.max(1,(mapZoom[i]||1)*factor));
 const svg=document.querySelector("#mapSvg"+i);
 if(svg)svg.style.transform=`scale(${mapZoom[i]})`;}
function mapTap(event,i){ /* نقرة قرب منطقة تُحسم بأقرب مركز: هدف لمس فعلي أكبر */
 const t=event.target;
 if(t.closest&&t.closest(".map-region"))return;
 const svg=document.querySelector("#mapSvg"+i),r=svg.getBoundingClientRect();
 const parts=MAPS[i].viewBox.split(/\s+/).map(Number);
 const x=parts[0]+(event.clientX-r.left)/r.width*parts[2];
 const y=parts[1]+(event.clientY-r.top)/r.height*parts[3];
 let best=-1,bd=1e9;MAPS[i].regions.forEach((g,j)=>{const d=Math.hypot(g.x-x,g.y-y);if(d<bd){bd=d;best=j;}});
 if(best>=0&&bd<parts[2]*.14)mapInfo(i,best);}
function mapKey(event,i,j){
 if(event.key==="Enter"||event.key===" "){event.preventDefault();mapInfo(i,j);return;}
 const dirs={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1};
 if(!(event.key in dirs)&&event.key!=="Home"&&event.key!=="End")return;
 event.preventDefault();
 const dots=[...document.querySelectorAll(`#mapSvg${i} .map-dot`)];
 let n=event.key==="Home"?0:event.key==="End"?dots.length-1:(j+dirs[event.key]+dots.length)%dots.length;
 dots.forEach((d,k)=>d.setAttribute("tabindex",k===n?"0":"-1"));dots[n].focus();}
function selectRegion(i,j){
 document.querySelectorAll(`#mapSvg${i} [data-region]`).forEach(el=>{
  const on=+el.dataset.region===j;el.classList.toggle("selected",on);el.classList.toggle("dim",!on);});
 document.querySelectorAll(`#mapLegend${i} .legend-btn`).forEach((el,k)=>el.setAttribute("aria-pressed",k===j));
}
function mapInfo(i,j){
 const m=MAPS[i],r=m.regions[j];selectRegion(i,j);
 if(mapTest&&mapTest.map===i)return answerMapTest(j);
 const key=m.id+":"+j;
 if(!state.mapSeen[key]){state.mapSeen[key]=1;award(1);}else save();
 document.querySelector("#mapInfo"+i).innerHTML=`<h4>${j+1}. ${esc(r.name)}</h4><p class="reading">${esc(r.info)}</p>
  <button class="btn ghost" onclick="show('library')">اربطها بدرس من المكتبة</button>`;
}
function setMapNamesHidden(i,hidden){
 document.querySelectorAll(`#mapSvg${i} .map-dot`).forEach((el,j)=>{
  el.setAttribute("aria-label",hidden?("منطقة غير مسماة "+(j+1)):MAPS[i].regions[j].name);
  const t=el.querySelector("title");if(t)t.textContent=hidden?"":MAPS[i].regions[j].name;});
 const ref=document.querySelector(`#mapCard${i} .map-ref`);if(ref){ref.open=false;ref.style.display=hidden?"none":"";}
 const lg=document.querySelector("#mapLegend"+i);if(lg)lg.style.display=hidden?"none":"";}
function startMapTest(i){
 if(mapTest&&mapTest.map!==i)cancelMapTest(true);
 document.querySelector("#mapSvg"+i)?.classList.add("testing");
 setMapNamesHidden(i,true);lockMapTestControls(i,true);
 document.querySelectorAll(`#mapSvg${i} [data-region]`).forEach(el=>el.classList.remove("selected","dim"));
 const m=MAPS[i],targets=shuffle(m.regions.map((_,j)=>j)).slice(0,Math.min(5,m.regions.length));
 mapTest={map:i,targets,pos:0,correct:0,wrong:[],retry:false};
 document.querySelector("#mapInfo"+i).innerHTML="<h4>اختبار موقع جارٍ</h4><p>انقر المنطقة المطلوبة على الخريطة.</p>";
 renderMapTestQ("اختبار الموقع:");
 document.querySelector("#mapSvg"+i).scrollIntoView?.({behavior:"smooth",block:"center"});
}
function renderMapTestQ(prefix){
 const t=mapTest,m=MAPS[t.map];
 document.querySelector("#mapTest"+t.map).innerHTML=
  `<p class="objectives" tabindex="-1" id="mapTestQ${t.map}"><b>${prefix}</b> انقر منطقة «${esc(m.regions[t.targets[t.pos]].name)}» على الخريطة. السؤال ${t.pos+1}/${t.targets.length}${t.retry?" (إعادة منطقة أخطأت فيها)":""}</p>
   <button class="btn ghost" onclick="cancelMapTest()">إلغاء الاختبار</button>`;
 const qEl=document.querySelector("#mapTestQ"+t.map);if(qEl)qEl.focus({preventScroll:true});
}
function cancelMapTest(silent){
 if(!mapTest)return;const i=mapTest.map;mapTest=null;
 document.querySelector("#mapSvg"+i)?.classList.remove("testing");setMapNamesHidden(i,false);lockMapTestControls(i,false);
 document.querySelectorAll(`#mapSvg${i} [data-region]`).forEach(el=>el.classList.remove("selected","dim"));
 if(!silent)document.querySelector("#mapTest"+i).innerHTML=`<p class="objectives">أُلغي اختبار الموقع. راجع التسميات والمفتاح ثم حاول مجددًا.</p>`;
}
function answerMapTest(j){
 const t=mapTest,m=MAPS[t.map],target=t.targets[t.pos],ok=j===target;
 if(ok&&!t.retry)t.correct++;else if(!ok&&!t.retry)t.wrong.push(target);
 t.pos++;
 if(t.pos<t.targets.length){
  if(!ok)selectRegion(t.map,target);
  else document.querySelectorAll(`#mapSvg${t.map} [data-region]`).forEach(el=>el.classList.remove("selected","dim"));
  renderMapTestQ(ok?"أحسنت.":"ليس هذا الموقع؛ المنطقة الصحيحة مميزة الآن.");
  return;
 }
 if(t.wrong.length&&!t.retry){ /* إعادة المناطق المخطئة قبل النتيجة */
  t.targets=t.wrong;t.wrong=[];t.pos=0;t.retry=true;
  document.querySelectorAll(`#mapSvg${t.map} [data-region]`).forEach(el=>el.classList.remove("selected","dim"));
  renderMapTestQ("أعد المناطق التي أخطأت فيها:");
  return;
 }
 const total=t.retry?5:t.targets.length;
 const pct=Math.round(Math.min(t.correct,total)/total*100);
 const prev=state.mapScores[m.id],first=!(prev>=60);
 state.mapScores[m.id]=first?pct:Math.max(prev,pct); /* أفضل نتيجة لا آخرها */
 const mapI=t.map;mapTest=null;
 document.querySelector("#mapSvg"+mapI)?.classList.remove("testing");setMapNamesHidden(mapI,false);lockMapTestControls(mapI,false);
 const heartGain=first&&pct>=60?1:0;if(heartGain)addHearts(heartGain);
 save();if(first&&pct>=60)award(10);
 document.querySelector("#mapTest"+mapI).innerHTML=`<p class="objectives" tabindex="-1"><b>نتيجة اختبار الموقع: ${pct}%</b> · أفضل نتيجة محفوظة: ${state.mapScores[m.id]}%${first&&pct>=60?" · +10 نقاط خبرة · +1 ":""}. أعد الاختبار بعد مراجعة المفتاح والتسميات.</p>`;
 document.querySelector("#mapInfo"+mapI).innerHTML=`<h4>${esc(m.regions[j].name)}</h4><p class="reading">${esc(m.regions[j].info)}</p>`;
}

/* قراءة صوتية وعارض ملء الشاشة */
/* الصوت الآلي الأول (محرك نطق الجهاز) هو المعتمد نهائيًا بقرار حمزة
   2026-12-16؛ أُلغيت خطة الصوت الاحترافي المولّد وأُزيلت مقاطعه من
   الحزمة. النص يُقسّم مقاطع قصيرة: الإيقاف المؤقت يوقف عند موضع
   المقطع الحالي (على أندرويد عند آخر حرف منطوق يبلغه المحرك)،
   والاستئناف يكمل من الموضع نفسه. السرعة ×0.25..×2 محفوظة. */
let ttsText="";
const isAndroidApp=/Android/.test(navigator.userAgent)&&location.protocol==="file:";
const VOICE_RATES=[0.25,0.5,0.75,1,1.25,1.5,1.75,2];
function questionText(q,opts){const L=["ألف","باء","جيم","دال","هاء"];return q+". الأجوبة المقترحة: "+opts.map((o,i)=>L[i]+"، "+o).join(". ")+".";}
function speakFix(t){return String(t||"").replace(/إليتش/g,"إيليتش").replace(/برونر/g,"برونر").replace(/(\d+)\s*هـ/g,"$1 هجرية").replace(/(\d+)\s*م(?=[\s،.؟:؛)]|$)/g,"$1 ميلادية").replace(/«/g,"").replace(/»/g,"");}
function voiceSegments(t){
 const parts=String(t||"").split(/(?<=[.؟!؛])\s+/).filter(Boolean);
 const segs=[];
 for(const part of parts){
  if(part.length<=160){segs.push(part);continue;}
  let rest=part;
  while(rest.length>160){
   let cut=rest.lastIndexOf("،",160);
   if(cut<60)cut=rest.lastIndexOf(" ",160);
   if(cut<60)cut=160;
   segs.push(rest.slice(0,cut+1));rest=rest.slice(cut+1).trim();}
  if(rest)segs.push(rest);}
 return segs.length?segs:[String(t||"")];}
let voiceCtx=null,autoSpeakTimer=null,speakToken=0;
let lastAutoVoiceKey="",lastAutoVoiceAt=0;
function voiceRateLabel(){return "السرعة ×"+state.voiceRate;}
function syncVoiceButtons(){
 const b=document.querySelector("#voicePauseBtn");
 if(b){const paused=!!(voiceCtx&&voiceCtx.paused);
  b.textContent=paused?"استئناف":"إيقاف مؤقت";
  b.setAttribute("aria-pressed",String(paused));}
 const r=document.querySelector("#voiceRateBtn");
 if(r){r.textContent=voiceRateLabel();r.setAttribute("aria-label","سرعة القراءة الحالية "+voiceRateLabel()+"، اضغط للتغيير");}}
function speakSegment(){
 const c=voiceCtx;if(!c||c.paused)return;
 if(c.i>=c.segs.length){voiceCtx=null;syncVoiceButtons();return;}
 const text=c.segs[c.i].slice(c.offset||0);
 if(!text.trim()){c.i++;c.offset=0;speakSegment();return;}
 if(isAndroidApp){
  try{prompt("tts:"+state.voiceRate+":"+c.token+"."+c.i+":"+text,"");return;}catch(e){}}
 if(!("speechSynthesis" in window)){voiceCtx=null;syncVoiceButtons();return;}
 const u=new SpeechSynthesisUtterance(text);
 u.lang="ar-MA";u.rate=Math.min(2,Math.max(0.1,0.9*state.voiceRate));u.pitch=1.06;
 const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.startsWith("ar"));
 const v=vs.find(v=>/ar[-_]MA/i.test(v.lang))||vs.find(v=>/female|zira|salma|amira|hoda/i.test(v.name))||vs[0];
 if(v)u.voice=v;
 const tok=c.token,seq=++c.uttSeq,base=c.offset||0;
 u.onboundary=e=>{if(voiceCtx&&voiceCtx.token===tok&&voiceCtx.uttSeq===seq
  &&Number.isFinite(e.charIndex))
  voiceCtx.offset=Math.min(base+e.charIndex,voiceCtx.segs[voiceCtx.i].length);};
 u.onend=()=>{if(voiceCtx&&voiceCtx.token===tok&&voiceCtx.uttSeq===seq&&!voiceCtx.paused){
  voiceCtx.i++;voiceCtx.offset=0;speakSegment();}};
 u.onerror=()=>{if(voiceCtx&&voiceCtx.token===tok&&voiceCtx.uttSeq===seq){
  voiceCtx=null;syncVoiceButtons();}};
 speechSynthesis.speak(u);}
window.__ttsEvent=function(type,token){
 if(!voiceCtx||token!==voiceCtx.token+"."+voiceCtx.i)return;
 if(type==="error"){
  voiceCtx=null;syncVoiceButtons();
  toast("تعذر تشغيل صوت القراءة؛ تحقق من توفر صوت عربي في جهازك");
  return;}
 if(type!=="done"||voiceCtx.paused)return;
 voiceCtx.i++;voiceCtx.offset=0;speakSegment();};
function speakText(t,context){
 context=context||(voiceCtx&&voiceCtx.context)||"lesson";
 if(!voiceEnabled(context))return;
 ttsText=t;stopSpeak(true);
 if(!String(t||"").trim())return;
 voiceCtx={segs:voiceSegments(speakFix(t)),i:0,offset:0,paused:false,
  token:++speakToken,context,uttSeq:0};
 syncVoiceButtons();speakSegment();}
function toggleVoicePause(){
 clearTimeout(autoSpeakTimer);
 if(!voiceCtx){toast("لا قراءة جارية الآن؛ اضغط «استمع» للبدء");return;}
 if(voiceCtx.paused){
  voiceCtx.paused=false;syncVoiceButtons();
  if(!isAndroidApp&&"speechSynthesis" in window&&speechSynthesis.paused
   &&!voiceCtx.browserCancelled){
   speechSynthesis.resume();return;}
  voiceCtx.browserCancelled=false;speakSegment();return;}
 voiceCtx.paused=true;
 if(isAndroidApp){
  try{const off=parseInt(prompt("tts-pause",""),10);
   if(Number.isFinite(off)&&off>0)
    voiceCtx.offset=Math.min((voiceCtx.offset||0)+off,
     voiceCtx.segs[voiceCtx.i].length);}catch(e){}}
 else if("speechSynthesis" in window)speechSynthesis.pause();
 syncVoiceButtons();}
function applyVoiceRateImmediate(){
 if(!voiceCtx)return;
 /* تطبيق فوري: إيقاف المقطع الحالي عند موضعه واستئنافه بالسرعة الجديدة.
    أثناء الإيقاف المؤقت في المتصفح تُلغى العبارة المعلّقة حتى يستأنف
    من الموضع المحفوظ بالسرعة الجديدة لا بالقديمة. */
 if(isAndroidApp){
  if(voiceCtx.paused)return;
  try{const off=parseInt(prompt("tts-pause",""),10);
   if(Number.isFinite(off)&&off>0)
    voiceCtx.offset=Math.min((voiceCtx.offset||0)+off,
     voiceCtx.segs[voiceCtx.i].length);}catch(e){}
  speakSegment();}
 else if("speechSynthesis" in window){
  voiceCtx.uttSeq++;
  speechSynthesis.cancel();
  if(voiceCtx.paused)voiceCtx.browserCancelled=true;
  else speakSegment();}}
function cycleVoiceRate(){
 const i=VOICE_RATES.indexOf(state.voiceRate);
 state.voiceRate=VOICE_RATES[(i+1)%VOICE_RATES.length];
 save();syncVoiceButtons();
 toast("سرعة القراءة "+voiceRateLabel());
 applyVoiceRateImmediate();}
function setVoiceRate(r){
 if(!VOICE_RATES.includes(r))return;
 state.voiceRate=r;save();syncVoiceButtons();refreshSettingsInPlace();
 applyVoiceRateImmediate();}
function voiceEnabled(context){
 return context==="test"?state.voiceInTests!==false
  :state.voiceInLessons!==false;}
function autoVoice(qObj,fallback,claimIdx,context){
 if(state.voiceAuto===false||!voiceEnabled(context||"lesson"))return;
 const now=Date.now();
 if(fallback===lastAutoVoiceKey&&now-lastAutoVoiceAt<6000)return;
 lastAutoVoiceKey=fallback;lastAutoVoiceAt=now;
 const tok=++speakToken;
 clearTimeout(autoSpeakTimer);
 autoSpeakTimer=setTimeout(()=>{
  if(tok===speakToken)speakText(fallback,context||"lesson");},120);}
function stopSpeak(keep){
 speakToken++;clearTimeout(autoSpeakTimer);
 voiceCtx=null;
 if(isAndroidApp){try{prompt("tts-stop","");}catch(e){}}
 if("speechSynthesis" in window)speechSynthesis.cancel();
 syncVoiceButtons();}
const saveActiveSession=()=>{if(window._activeSession==="quiz")saveQuizSession();
 else if(window._activeSession==="lesson")saveLessonSession();};
document.addEventListener("visibilitychange",()=>{if(document.hidden){stopSpeak();saveActiveSession();}});
window.addEventListener("pagehide",saveActiveSession);
const _remTimer=setInterval(()=>{if(!state.reminderTime||state.todayXp>=state.goal)return;
 const now=new Date(),hh=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
 if(hh===state.reminderTime&&window._remindedDay!==today()){
  window._remindedDay=today();buzz(60);
  toast(" وقت جلستك اليومية: هدفك "+state.goal+" نقطة وأنجزت "+state.todayXp);}},30000);
if(_remTimer&&_remTimer.unref)_remTimer.unref();
window.addEventListener("pagehide",stopSpeak);window.addEventListener("blur",stopSpeak);
function ttsRow(q,opts,qObj,claimIdx,context){
 window._ttsCurrent=questionText(q,opts);
 window._ttsContext=context||"lesson";
 if(!voiceEnabled(context||"lesson"))return"";
 const ctx=context||"lesson";
 return `<div class="tts-row" data-voice-context="${ctx}" role="group" aria-label="أدوات قراءة السؤال صوتيًا"><button class="btn ghost" onclick="speakText(window._ttsCurrent,'${ctx}')"> استمع</button><button class="btn ghost" id="voicePauseBtn" aria-pressed="false" onclick="toggleVoicePause()">إيقاف مؤقت</button><button class="btn ghost" id="voiceRateBtn" aria-label="سرعة القراءة الحالية ${voiceRateLabel()}، اضغط للتغيير" onclick="cycleVoiceRate()">${voiceRateLabel()}</button><button class="btn ghost" onclick="stopSpeak()">إيقاف</button></div>`;}
/* تكبير وتصغير باللمس: قرص بإصبعين، سحب للتحريك، نقرة مزدوجة للإعادة */
function bindPinch(el){
 if(!el||el.dataset.pinchBound)return;el.dataset.pinchBound="1";
 const target=el.querySelector(".pinch-target")||el;
 let scale=1,tx=0,ty=0;const pts=new Map();let startDist=0,startScale=1,lastTap=0,moved=false,sx=0,sy=0,stx=0,sty=0,mid=null;
 const clamp=()=>{const r=el.getBoundingClientRect(),mx=r.width*(scale-1)/2+40,my=r.height*(scale-1)/2+40;
  tx=Math.max(-mx,Math.min(mx,tx));ty=Math.max(-my,Math.min(my,ty));};
 const apply=()=>{clamp();target.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;
  el.classList.toggle("zoomed",scale>1.02);};
 const dist=()=>{const a=[...pts.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);};
 const midpoint=()=>{const a=[...pts.values()];return{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};};
 el.addEventListener("pointerdown",e=>{
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){try{el.setPointerCapture(e.pointerId);}catch(err){}
   startDist=dist();startScale=scale;mid=midpoint();stx=tx;sty=ty;moved=true;e.preventDefault();}
  else{sx=e.clientX;sy=e.clientY;stx=tx;sty=ty;moved=false;
   if(scale>1){try{el.setPointerCapture(e.pointerId);}catch(err){}}
   const now=Date.now();
   if(now-lastTap<320){scale=scale>1.02?1:2;tx=ty=0;apply();moved=true;}
   lastTap=now;}});
 el.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2&&startDist){const ns=Math.min(4,Math.max(1,startScale*dist()/startDist));
   const m2=midpoint(),r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
   tx=stx+(m2.x-mid.x)-(mid.x-cx)*(ns/startScale-1);
   ty=sty+(m2.y-mid.y)-(mid.y-cy)*(ns/startScale-1);
   scale=ns;apply();e.preventDefault();}
  else if(pts.size===1&&scale>1){const dx=e.clientX-sx,dy=e.clientY-sy;
   if(Math.hypot(dx,dy)>8)moved=true;tx=stx+dx;ty=sty+dy;apply();e.preventDefault();}});
 const end=e=>{pts.delete(e.pointerId);
  if(pts.size===0&&moved)setTimeout(()=>{moved=false;},350);
  if(pts.size===1){const a=[...pts.values()][0];sx=a.x;sy=a.y;stx=tx;sty=ty;startDist=0;}
  if(pts.size<2)startDist=0;};
 el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
 el.addEventListener("click",e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
 el.addEventListener("wheel",e=>{if(e.ctrlKey){e.preventDefault();scale=Math.min(4,Math.max(1,scale*(e.deltaY<0?1.12:.89)));apply();}},{passive:false});
 el._pinchReset=()=>{scale=1;tx=ty=0;pts.clear();startDist=0;startScale=1;
  moved=false;lastTap=0;mid=null;sx=sy=stx=sty=0;apply();};
 const reset=document.createElement("button");reset.type="button";reset.className="pinch-reset";
 reset.textContent="إعادة الحجم";reset.setAttribute("aria-label","إعادة حجم الخريطة أو الصورة");
 reset.onclick=ev=>{ev.stopPropagation();el._pinchReset();};el.appendChild(reset);
 const zin=document.createElement("button");zin.type="button";zin.className="pinch-zoom zin";
 zin.textContent="+";zin.setAttribute("aria-label","تكبير");
 zin.onpointerdown=ev=>ev.stopPropagation();
 zin.onclick=ev=>{ev.stopPropagation();scale=Math.min(4,scale*1.3);apply();};el.appendChild(zin);
 const zout=document.createElement("button");zout.type="button";zout.className="pinch-zoom zout";
 zout.textContent="−";zout.setAttribute("aria-label","تصغير");
 zout.onpointerdown=ev=>ev.stopPropagation();
 zout.onclick=ev=>{ev.stopPropagation();scale=Math.max(1,scale/1.3);if(scale<=1.02){scale=1;tx=ty=0;}apply();};el.appendChild(zout);
}
function bindPinchAll(){document.querySelectorAll("[data-pinch]").forEach(bindPinch);}
let viewerZoom=1;
let lastFocus=null;
function openViewer(title,html,kind){const _hadViewer=!!document.querySelector("#viewer");closeViewer();if(!_hadViewer)layerPush();viewerZoom=1;lastFocus=document.activeElement;
 const d=document.createElement("div");d.className="viewer"+(kind?" viewer-"+kind:"");d.id="viewer";
 if(kind)d.dataset.kind=kind;
 document.body.classList.add("fs-open");
 d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",title);
 d.innerHTML=`<div class="viewer-bar"><h2 id="viewerTitle">${esc(title)}</h2><span class="pinch-hint light">قرّب إصبعيك أو باعدهما أو استعمل + و− للتكبير والتصغير</span><button id="viewerClose" onclick="closeViewer()">× إغلاق</button></div><div class="viewer-body" id="viewerBody">${html}</div>`;
 document.body.appendChild(d);setBackgroundInert(true);
 const img=d.querySelector("#viewerBody img");
 if(img){img.classList.add("pinch-target");
  const wrap=document.createElement("div");wrap.className="pinch-surface viewer-pinch";wrap.dataset.pinch="";
  img.parentNode.insertBefore(wrap,img);wrap.appendChild(img);bindPinch(wrap);}
 const cb=d.querySelector("#viewerClose");if(cb)cb.focus();
 if(d.requestFullscreen){const r=d.requestFullscreen();if(r&&r.catch)r.catch(()=>{});}}
function zoomViewer(f){viewerZoom=Math.min(4,Math.max(.5,viewerZoom*f));const img=document.querySelector("#viewerBody img");if(img)img.style.width=(viewerZoom*100)+"%";}
function closeViewer(){stopSpeak();const v=document.querySelector("#viewer");if(v)v.remove();
 if(!document.querySelector("#sheetRoot .sheet"))setBackgroundInert(false);
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(!document.querySelector(".fs-fallback"))document.body.classList.remove("fs-open");
 if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});}
function syncFullButtons(){
 document.querySelectorAll("[data-full-btn]").forEach(btn=>{
  const e=document.getElementById(btn.dataset.fullBtn);
  const on=!!e&&(document.fullscreenElement===e||e.classList.contains("fs-fallback"));
  btn.setAttribute("aria-pressed",String(on));
  btn.textContent=on?"خروج من ملء الشاشة":"ملء الشاشة";});}
function fullEl(id){const e=document.getElementById(id);if(!e)return;
 if(document.fullscreenElement===e){document.exitFullscreen().catch(()=>{});return;}
 if(e.classList.contains("fs-fallback")){
  e.classList.remove("fs-fallback","fs-active");
  document.body.classList.remove("fs-open");syncFullButtons();return;}
 const done=()=>{e.classList.add("fs-fallback","fs-active");
  document.body.classList.add("fs-open");e.scrollTop=0;syncFullButtons();};
 if(e.requestFullscreen){
  const r=e.requestFullscreen();
  if(r&&r.then)r.then(()=>{e.classList.add("fs-active");
   document.body.classList.add("fs-open");syncFullButtons();}).catch(done);
  else{e.classList.add("fs-active");document.body.classList.add("fs-open");
   setTimeout(syncFullButtons,60);}}
 else done();}
document.addEventListener("fullscreenchange",()=>{
 const fs=document.fullscreenElement;
 document.querySelectorAll(".fs-active").forEach(e=>{
  if(e!==fs&&!e.classList.contains("fs-fallback"))e.classList.remove("fs-active");});
 if(!fs&&!document.querySelector("#viewer,.fs-fallback"))
  document.body.classList.remove("fs-open");
 syncFullButtons();});
function openPlate(i){const p=PLATE_LIST[i];const tasks=["حدّد الفكرة المحورية في اللوحة بجملة واحدة.","استخرج ثلاثة مفاهيم واربط كل مفهوم بمثال.","حوّل اللوحة إلى سؤال مباراة ثم أجب عنه دون نظر."];
 openViewer(p[1],`<img src="plates/${p[0]}.webp" alt="لوحة تعليمية: ${p[1]}">
 <details class="card viewer-controls"><summary>مهام تفاعلية — ${p[2]}</summary>${tasks.map((t,j)=>`<label class="chk"><input type="checkbox" onchange="this.parentElement.style.opacity=this.checked?.55:1"> ${j+1}. ${t}</label>`).join("")}
 <button class="btn blue" aria-label="تنزيل لوحة ${p[1]} صورة PNG" onclick="downloadPlate(${i})">تنزيل اللوحة صورة PNG</button>${isAndroidApp?` <button class="btn ghost" aria-label="مشاركة لوحة ${p[1]} صورة" onclick="sharePlateImage(${i})">مشاركة اللوحة صورة</button>`:""} <button class="btn gold" onclick="closeViewer();show('exam')">اختبر نفسك الآن</button></details>`,"plate");}

function bookArrowsHtml(n){
 return `<button class="book-arrow book-arrow-prev" id="bookPrevArrow" ${n<=1?"disabled":""}
   aria-label="الصفحة السابقة" title="الصفحة السابقة (سهم يمين)" onclick="bookTurn(-1)"><span aria-hidden="true">›</span></button>
  <button class="book-arrow book-arrow-next" id="bookNextArrow" ${n>=756?"disabled":""}
   aria-label="الصفحة التالية" title="الصفحة التالية (سهم يسار)" onclick="bookTurn(1)"><span aria-hidden="true">‹</span></button>
  <button class="book-sheet-fab" id="bookSheetToggle" aria-expanded="false" aria-controls="bookSheet"
   onclick="toggleBookSheet()">صفحة <span id="bookSheetPage">${n}</span>/756 · تنقل وبحث</button>`;}
function bookTurn(dir){
 const cur=state.bookPage||1,next=cur+dir;
 if(next<1||next>756)return;
 openBookPage(next,true);}
function bookSheetHtml(n){
 return `<div class="book-sheet" id="bookSheet" hidden role="dialog" aria-label="تنقل وبحث في الكتاب">
  <div class="book-sheet-bar">
   <b id="bookSheetTitle">تنقل وبحث · صفحة ${n}/756</b>
   <button class="btn ghost book-sheet-close" id="bookSheetClose" aria-label="إغلاق لوحة التنقل والبحث" onclick="closeBookSheet()">× إغلاق</button>
  </div>
  <div class="book-sheet-body" id="bookSheetBody">
   <div class="book-nav"><button class="btn ghost" id="bookPrev" ${n<=1?"disabled":""} onclick="openBookPage(${n-1},true)">الصفحة السابقة</button>
   <button class="btn gold" id="bookNext" ${n>=756?"disabled":""} onclick="openBookPage(${n+1},true)">الصفحة التالية</button></div>
   <div class="book-jump"><label class="book-search">انتقل إلى صفحة<input id="viewerPageInput" type="text" inputmode="numeric" pattern="[0-9٠-٩]*" value="${n}" onkeydown="if(event.key==='Enter')openBookPage(parseArInt(this.value))"></label>
   <button class="btn blue" onclick="openBookPage(parseArInt(document.querySelector('#viewerPageInput').value))">اذهب</button></div>
   <label class="book-search">ابحث في نص الكتاب<input type="search" placeholder="مثال: الحماية، بياجيه، الحضارة…" oninput="viewerBookSearch(this.value)"></label>
   <p class="meta">الصفحة المصورة صورة؛ بديلها النصي الكامل في فصول الكتاب النصية القابلة للقراءة بقارئ الشاشة والبحث.</p><button class="btn ghost" onclick="closeViewer();show('library','library/book')">افتح النص المقابل للكتاب</button><div id="viewerBookResults"></div>
  </div></div>`;}
function toggleBookSheet(force){
 const tog=document.querySelector("#bookSheetToggle"),
  sheetEl=document.querySelector("#bookSheet");
 if(!sheetEl||!tog)return;
 const open=force!==undefined?force:sheetEl.hidden;
 sheetEl.hidden=!open;
 sheetEl.classList.toggle("open",open);
 const vv=document.querySelector("#viewer");if(vv)vv.classList.toggle("book-sheet-open",open);
 tog.setAttribute("aria-expanded",String(open));
 if(!open)tog.focus({preventScroll:true});else{const c=document.querySelector("#bookSheetClose");if(c)c.focus({preventScroll:true});}}
function closeBookSheet(){toggleBookSheet(false);}
function bindBookGestures(v){
 if(!v||v.dataset.gesturesBound)return;v.dataset.gesturesBound="1";
 let sx=null,sy=null,lastWheel=0;
 const zoomed=()=>!!v.querySelector(".pinch-surface.zoomed");
 const sheetOpen=()=>{const sh=v.querySelector("#bookSheet");return sh&&!sh.hidden;};
 v.addEventListener("pointerdown",e=>{
  if(e.target.closest("button,input,textarea,.book-sheet"))return;
  sx=e.clientX;sy=e.clientY;});
 v.addEventListener("pointerup",e=>{
  if(sx===null)return;
  const dx=e.clientX-sx,dy=e.clientY-sy;sx=sy=null;
  if(zoomed()||sheetOpen())return;
  /* كتاب عربي: السحب يمينًا يقلب إلى التالية، ويسارًا إلى السابقة */
  if(Math.abs(dx)>64&&Math.abs(dx)>Math.abs(dy)*1.4)bookTurn(dx>0?1:-1);});
 v.addEventListener("pointercancel",()=>{sx=sy=null;});
 v.addEventListener("wheel",e=>{
  if(e.ctrlKey||zoomed()||sheetOpen())return;
  const now=Date.now();if(now-lastWheel<450)return;
  let d=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;
  if(e.deltaMode===1)d*=33;else if(e.deltaMode===2)d*=400;
  if(Math.abs(d)<24)return;
  lastWheel=now;e.preventDefault();
  bookTurn(d>0?1:-1);},{passive:false});}
function bindBookSheetSwipe(){
 const sheetEl=document.querySelector("#bookSheet");
 if(!sheetEl||sheetEl.dataset.swipeBound)return;
 sheetEl.dataset.swipeBound="1";
 let startY=null;
 sheetEl.addEventListener("pointerdown",e=>{
  if(e.target.closest("input,button"))return;
  if(!e.target.closest(".book-sheet-bar")&&sheetEl.scrollTop>4)return;
  startY=e.clientY;});
 sheetEl.addEventListener("pointerup",e=>{
  if(startY===null)return;
  const dy=e.clientY-startY;startY=null;
  if(dy>56)closeBookSheet();
  else if(dy<-56)toggleBookSheet(true);});
 sheetEl.addEventListener("pointercancel",()=>{startY=null;});}
function openBookPage(n,keepSheet){
 n=parseArInt(n);
 if(!n||isNaN(n)||n<1||n>756){
  const box=document.querySelector("#viewerBookResults");
  if(box)box.innerHTML='<p class="meta">رقم صفحة غير صالح: أدخل رقمًا بين 1 و756.</p>';
  else sheet("info","رقم صفحة غير صالح","أدخل رقم صفحة بين 1 و756.","حسنًا",closeSheet);
  return;}
 n=n|0;state.bookPage=n;save();
 const v=document.querySelector("#viewer"),img=v&&v.querySelector("#bookPageImg");
 if(v&&img&&v.dataset.book){ /* إعادة استعمال العارض: قلب صفحة متحرك بلا وميض */
  const prevPage=parseInt(v.dataset.page||"0",10);
  v.dataset.page=n;
  img.classList.remove("flip-next","flip-prev");
  void img.offsetWidth;
  if(prevPage&&prevPage!==n&&!state.reduceMotion)
   img.classList.add(n>prevPage?"flip-next":"flip-prev");
  img.src="library/book-pages/p-"+String(n).padStart(3,"0")+".webp";img.alt="صفحة "+n+" من 756 من الكتاب الوافي، صورة صفحة مطبوعة؛ النص الكامل في فصول الكتاب النصية";
  const st=v.querySelector("#bookPageStatus");if(st)st.textContent="جارٍ تحميل صفحة "+n+"…";
  [n-1,n+1].filter(x=>x>=1&&x<=756).forEach(x=>{const im=new Image();im.src="library/book-pages/p-"+String(x).padStart(3,"0")+".webp";});
  const t=v.querySelector("#viewerTitle");if(t)t.textContent="الكتاب — صفحة "+n+" من 756";
  const inp=v.querySelector("#viewerPageInput");if(inp)inp.value=n;
  const pg=v.querySelector("#bookSheetPage");if(pg)pg.textContent=n;
  const bt=v.querySelector("#bookSheetTitle");if(bt)bt.textContent="تنقل وبحث · صفحة "+n+"/756";
  const surf=v.querySelector(".viewer-pinch");
  /* يبقى التكبير عند قلب الصفحة */
  const body=v.querySelector("#viewerBody");if(body)body.scrollTop=0;
  const prev=v.querySelector("#bookPrev"),next=v.querySelector("#bookNext");
  if(prev){prev.disabled=n<=1;prev.onclick=()=>openBookPage(n-1,true);}
  if(next){next.disabled=n>=756;next.onclick=()=>openBookPage(n+1,true);}
  const pv=v.querySelector("#bookPrevArrow"),nv=v.querySelector("#bookNextArrow");
  if(pv)pv.disabled=n<=1;
  if(nv)nv.disabled=n>=756;
  img.onload=()=>{const st2=v.querySelector("#bookPageStatus");if(st2)st2.textContent="صفحة "+n+" من 756 — اسحب أو استعمل الأسهم الجانبية أو عجلة الفأرة";};
  img.onerror=()=>{const st2=v.querySelector("#bookPageStatus");if(st2)st2.textContent="تعذر تحميل الصفحة؛ تحقق من الاتصال ثم أعد المحاولة.";};
  /* القفز/البحث يغلق الورقة فتعود لشريطها ولا تحجب الصفحة؛
     السابق/التالي المتسلسل يبقيها مفتوحة حتى لا يعاد فتحها كل صفحة */
  if(!keepSheet)closeBookSheet();
  return;}
 const f="library/book-pages/p-"+String(n).padStart(3,"0")+".webp";
 openViewer("الكتاب — صفحة "+n+" من 756",
  `<p class="meta" id="bookPageStatus" role="status">جارٍ تحميل صفحة ${n}…</p><img id="bookPageImg" src="${f}" alt="صفحة ${n} من 756 من الكتاب الوافي، صورة صفحة مطبوعة؛ النص الكامل في فصول الكتاب النصية" width="910" height="1287" decoding="async" fetchpriority="high" onload="document.querySelector('#bookPageStatus').textContent='صفحة ${n} من 756 — كبّر بإصبعيك أو بزر +'" onerror="document.querySelector('#bookPageStatus').textContent='تعذر تحميل الصفحة؛ تحقق من الاتصال ثم أعد المحاولة.'">
  `+bookArrowsHtml(n)+bookSheetHtml(n),"book");
 [n-1,n+1].filter(x=>x>=1&&x<=756).forEach(x=>{const im=new Image();im.src="library/book-pages/p-"+String(x).padStart(3,"0")+".webp";});
 const vv=document.querySelector("#viewer");
 if(vv){vv.dataset.book="1";vv.dataset.page=n;bindBookGestures(vv);}
 bindBookSheetSwipe();}
function viewerBookSearch(q){clearTimeout(bookSearchTimer);
 bookSearchTimer=setTimeout(()=>{const box=document.querySelector("#viewerBookResults");if(!box)return;
  if(q.trim().length<2){box.innerHTML="";return;}
  if(typeof BOOK==="undefined"||BOOK_LOADED_PARTS.size<BOOK.length){box.innerHTML='<p class="meta" role="status">جارٍ تجهيز بحث الكتاب كاملًا…</p>';ensureAllBook(ok=>{if(ok)viewerBookSearch(q);else box.innerHTML='<p class="meta">تعذر تجهيز البحث.</p>';});return;}
  const hits=bookHits(q);
  box.innerHTML=hits.length?`<p class="meta">${hits.length} نتيجة في الكتاب</p>`+hits.slice(0,20).map(([pi,ci,pt,ct,sn])=>
   `<button class="card list-card" onclick="closeViewer();openChapter(${pi},${ci})"><span class="grow"><span class="card-title">${esc(ct)}</span><span class="card-sub">${esc(pt)}${sn?" — …"+esc(sn)+"…":""}</span></span><span aria-hidden="true">‹</span></button>`).join("")
   :`<p class="meta">لا نتائج عن «${esc(q)}» في الكتاب.</p>`;},180);}
function closeTopLayer(){
 const bs=document.querySelector("#bookSheet");
 if(bs&&!bs.hidden){closeBookSheet();return true;}
 const v=document.querySelector("#viewer");
 if(v){closeViewer();return true;}
 const fb=document.querySelector(".fs-fallback");
 if(fb){fb.classList.remove("fs-fallback","fs-active");
  document.body.classList.remove("fs-open");syncFullButtons();return true;}
 if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});return true;}
 if(document.querySelector("#sheetRoot .sheet")){
  stopSpeak();const act=window._sheetAction;
  if(act){window._sheetAction=null;act();}else closeSheet();return true;}
 if(navStack.length){const top=navStack.pop();
  if(quizCtx&&quizCtx.timer)clearInterval(quizCtx.timer);
  restoringNav=true;try{top.restore();}finally{restoringNav=false;}return true;}
 if(view!=="home"){if(quizCtx&&quizCtx.timer)clearInterval(quizCtx.timer);show("home");return true;}
 return false;}
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeTopLayer();return;}
 const bv=document.querySelector("#viewer[data-book]");
 if(bv&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"")){
  if(e.key==="ArrowLeft"||e.key==="PageDown"){e.preventDefault();bookTurn(1);return;}
  if(e.key==="ArrowRight"||e.key==="PageUp"){e.preventDefault();bookTurn(-1);return;}
  if(e.key==="Home"){e.preventDefault();openBookPage(1,true);return;}
  if(e.key==="End"){e.preventDefault();openBookPage(756,true);return;}}
 if(e.key!=="Tab")return;
 /* حبس التركيز داخل الطبقة العليا (عارض أو ورقة) لقارئ الشاشة ولوحة المفاتيح */
 const layer=document.querySelector("#viewer")||document.querySelector("#sheetRoot .sheet");
 if(!layer)return;
 const focusable=[...layer.querySelectorAll("button,input,textarea,select,a[href],[tabindex]")]
  .filter(el=>{if(el.disabled||el.offsetParent===null||el.tabIndex<0)return false;
   const cs=getComputedStyle(el);
   return cs.visibility!=="hidden"&&cs.display!=="none"&&cs.opacity!=="0";});
 if(!focusable.length)return;
 const first=focusable[0],last=focusable[focusable.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 else if(!layer.contains(document.activeElement)){e.preventDefault();first.focus();}});
window.addEventListener("popstate",e=>{
 const layer=document.querySelector("#viewer")||document.querySelector("#sheetRoot .sheet");
 if(layer){closeTopLayer();return;}
 if(e.state&&e.state.layer){try{history.back();}catch(err){}return;}
 if(navStack.length){closeTopLayer();return;}
 const r=parseRoute((e.state&&e.state.route)||location.hash);
 restoringNav=true;try{show(r);}finally{restoringNav=false;}});
applySettings();touchDay();save();
const _initialRoute=parseRoute(location.hash);
show(_initialRoute);
try{history.replaceState({mutqin:1,view:_initialRoute.view,route:_initialRoute.route},"","#"+_initialRoute.route);}catch(e){}
_histReady=true;

/* لوحة المفاتيح: ورقة الكتاب تصعد فوقها ولا تُغطى */
(function(){const vv=window.visualViewport;if(!vv)return;
 const upd=()=>{const kb=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);
  document.documentElement.style.setProperty("--kb",kb+"px");};
 vv.addEventListener("resize",upd);vv.addEventListener("scroll",upd);upd();})();

if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
 const _hadController=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(!_hadController)return;
  try{if(sessionStorage.getItem("mutqin-sw-reloaded"))return;sessionStorage.setItem("mutqin-sw-reloaded","1");}catch(e){}
  location.reload();});
 window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"})
  .then(reg=>{const upd=()=>reg.update().catch(()=>{});upd();
   document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")upd();});
   window.addEventListener("online",upd);setInterval(upd,3600000);})
  .catch(()=>{}));}

/* تحميل مسبق هادئ لبيانات الخرائط عند الخمول فقط، لا ينافس البدء */
if(location.protocol.startsWith("http")&&!("connection" in navigator&&navigator.connection.saveData)){
 const warm=()=>{if(typeof MAPS==="undefined")loadScriptOnce("maps-index.js",()=>{});};
 document.querySelector('[data-view="maps"]')?.addEventListener("pointerenter",warm,{once:true});document.querySelector('[data-view="maps"]')?.addEventListener("focus",warm,{once:true});
}

/* Roving tabindex: محطة Tab واحدة لكل مجموعة راديو */
(function(){const fix=root=>{(root.querySelectorAll?root.querySelectorAll('[role=radiogroup]'):[]).forEach(g=>{const items=[...g.querySelectorAll('[role=radio]:not(:disabled)')];if(!items.length)return;const cur=items.find(i=>i.getAttribute('aria-checked')==='true')||items[0];items.forEach(i=>i.tabIndex=i===cur?0:-1);});};
fix(document);let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>fix(document),30);}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-checked','disabled']});})();


function openEssays(trackFilter){
 if(typeof ensureContent==="function"&&typeof ESSAY_PROMPTS==="undefined"){
  contentLoading("ورشة المواضيع المقالية");return ensureContent(()=>openEssays(trackFilter),"questions");}
 const list=(typeof ESSAY_PROMPTS!=="undefined"?ESSAY_PROMPTS:[]);
 const tracks=["الكل",...new Set(list.map(e=>e.track))];
 const cur=trackFilter&&trackFilter!=="الكل"?list.filter(e=>e.track===trackFilter):list;
 $("#app").innerHTML=`<div class="page-head"><div><h1>ورشة المواضيع المقالية (${list.length} موضوعًا)</h1>
  <p class="meta">درّب نفسك على كتابة الموضوع المقالي وفق الأطر المرجعية (الجانب المنهجي 2ن · المعرفي 7ن · الشكلي 1ن)، ثم قارن مسودتك بشبكة التصحيح والنموذج المنظم.</p></div>${brandMark()}</div>
  <div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:12px">${tracks.map(t=>`<button class="btn ${(trackFilter||"الكل")===t?"":"ghost"}" onclick="openEssays('${t}')">${esc(t)}</button>`).join("")}
  <button class="btn ghost" onclick="show('exam')">عودة للتدريب</button></div>
  ${cur.map(e=>`<article class="card" style="margin-bottom:14px">
   <p class="q-kind">${esc(e.track)} · ${esc(e.axis)} · ${e.minutes} دقيقة</p>
   <h3>${esc(e.title)}</h3>
   <p>${esc(e.prompt)}</p>
   <label class="meta" style="display:block;margin:8px 0 4px">مسودتك أو تصميمك المقترح (مقدمة + محاور العرض + خاتمة):</label>
   <textarea rows="4" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit" placeholder="اكتب تصميمك وإشكاليتك وأبرز الأفكار قبل كشف النموذج..."></textarea>
   <details style="margin-top:8px"><summary><b>شبكة التصحيح الرسمية (10 نقط)</b></summary><ul>${e.rubric.map(r=>`<li>${esc(r)}</li>`).join("")}</ul></details>
   <details style="margin-top:6px"><summary><b>نموذج إجابة منظَّم</b></summary><p style="white-space:pre-line">${esc(e.modelAnswer)}</p><p class="meta">المصدر: ${esc(e.source)}</p></details>
  </article>`).join("")}`;
}
function openCases(trackFilter){
 if(typeof ensureContent==="function"&&typeof CASE_STUDIES==="undefined"){
  contentLoading("دراسات الحالة المهنية والديداكتيكية");return ensureContent(()=>openCases(trackFilter),"questions");}
 const list=(typeof CASE_STUDIES!=="undefined"?CASE_STUDIES:[]);
 const tracks=["الكل",...new Set(list.map(c=>c.track))];
 const cur=trackFilter&&trackFilter!=="الكل"?list.filter(c=>c.track===trackFilter):list;
 $("#app").innerHTML=`<div class="page-head"><div><h1>دراسات الحالة المهنية والديداكتيكية (${list.length} حالة)</h1>
  <p class="meta">وضعيات صفية ومهنية حقيقية لتحليل العوائق وتخطيط التدخلات وتفعيل النهج الديداكتيكي والتشريع المدرسي.</p></div>${brandMark()}</div>
  <div class="row" style="flex-wrap:wrap;gap:6px;margin-bottom:12px">${tracks.map(t=>`<button class="btn ${(trackFilter||"الكل")===t?"":"ghost"}" onclick="openCases('${t}')">${esc(t)}</button>`).join("")}
  <button class="btn ghost" onclick="show('exam')">عودة للتدريب</button></div>
  ${cur.map(c=>`<article class="card" style="margin-bottom:14px">
   <p class="q-kind">${esc(c.track)} · ${esc(c.axis)}</p>
   <h3>${esc(c.title)}</h3>
   <p><b>الوضعية:</b> ${esc(c.scenario)}</p>
   <ol>${c.tasks.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>
   <textarea rows="4" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit" placeholder="دوّن تشخيصك وخطة تدخلك قبل الاطلاع على التحليل النموذجي..."></textarea>
   <details style="margin-top:8px"><summary><b>التحليل النموذجي ومعايير التقويم</b></summary>
    <p style="white-space:pre-line">${esc(c.modelAnalysis)}</p>
    <ul>${c.rubric.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>
    <p class="meta">المصدر: ${esc(c.source)}</p>
   </details>
  </article>`).join("")}`;
}

function drawRaez(){
 const s=ORAL_RAEZ[Math.floor(Math.random()*ORAL_RAEZ.length)];
 $("#oralBox").innerHTML=`<div class="card" style="background:var(--mint);margin-top:14px">
  <p class="q-kind">وضعية رائز مهني عشوائية (من ${ORAL_RAEZ.length} وضعية)</p>
  <p><b>${esc(s)}</b></p>
  <p class="meta">حلّل الوضعية في 3 خطوات: (1) التشخيص المهني والقانوني، (2) التدخل الفوري المتوازن، (3) الإجراء الوقائي والتربوي المستدام.</p>
  <div class="row" style="margin-top:8px"><button class="btn" onclick="drawRaez()">وضعية أخرى</button></div>
 </div>`;
}
