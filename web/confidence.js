/* تحدي الثقة: يجيب المتعلم ثم يصرّح بدرجة ثقته، فيظهر له الفرق بين
   ما يظن أنه يعرفه وما يعرفه فعلًا. أخطر الأخطاء («متأكد» وخاطئ) تُعرض أولًا.
   كل خطأ يدخل «تدريب أخطائي» والمراجعة المتباعدة. */
const CONF_LEVELS=[["sure","متأكد"],["unsure","متردد"],["guess","أخمّن"]];
const CONF_SIZE=10;
let confCtx=null;

function confidenceStart(){
 pushNav("confidence",()=>{stopSpeak();show("exam");});
 confCtx={qs:shuffle(allQuestions()).slice(0,CONF_SIZE).map(q=>withFifthOption(q)),i:0,sel:null,log:[]};
 confidenceRender();
}

function confidenceRender(){
 const c=confCtx,q=c.qs[c.i];c.sel=null;
 $("#app").innerHTML=`<div class="lesson-top">
   <button class="x-btn" onclick="show('exam')" aria-label="خروج">×</button>
   <div class="bar" role="progressbar" aria-label="نسبة التقدم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(c.i/c.qs.length*100)}"><i style="width:${c.i/c.qs.length*100}%"></i></div></div>
  <p class="q-kind">تحدي الثقة · السؤال ${c.i+1}/${c.qs.length} · ${esc(q.axis||"")}</p>
  <h2 class="q-text">${esc(q.q)}</h2>
  <div role="radiogroup" data-manual="1" aria-label="خيارات الإجابة">${q.opts.map((o,i)=>`<button class="opt" role="radio" aria-checked="false" onkeydown="radioKeys(event)" onclick="confidencePick(${i},this)"><span class="letter">${"أبجده"[i]}</span>${esc(o)}</button>`).join("")}</div>
  <p class="meta" id="confHint">اختر جوابًا، ثم صرّح بدرجة ثقتك فيه.</p>
  <div class="row" role="group" aria-label="درجة الثقة">${CONF_LEVELS.map(([k,t])=>`<button class="btn conf-btn" data-conf="${k}" disabled onclick="confidenceAnswer('${k}')">${t}</button>`).join("")}</div>`;
 focusHeading();window.scrollTo(0,0);
}

function confidencePick(i,el){
 confCtx.sel=i;
 document.querySelectorAll(".opt").forEach(o=>{o.classList.remove("sel");o.setAttribute("aria-checked","false");});
 el.classList.add("sel");el.setAttribute("aria-checked","true");
 document.querySelectorAll(".conf-btn").forEach(b=>b.disabled=false);
}

function confidenceAnswer(level){
 const c=confCtx;if(!c||c.sel===null)return;
 const q=c.qs[c.i],ok=c.sel===q.a;
 c.log.push({q,pick:c.sel,level,ok});
 touchDay();
 /* تخمين صائب ليس إتقانًا: لا يمحو خطأً سابقًا */
 if(!ok)recordError(q);else if(level!=="guess")recordFix(q);
 save();
 c.i++;c.i<c.qs.length?confidenceRender():confidenceResult();
}

function confidenceSummary(log){
 return CONF_LEVELS.map(([k,t])=>{const rows=log.filter(x=>x.level===k),right=rows.filter(x=>x.ok).length;
  return{key:k,label:t,n:rows.length,right,pct:rows.length?Math.round(right/rows.length*100):null};});
}

function confidenceResult(){
 window._resultScreen=true;
 const log=confCtx.log,right=log.filter(x=>x.ok).length,sum=confidenceSummary(log);
 const rank={sure:0,unsure:1,guess:2};
 const wrong=log.filter(x=>!x.ok).sort((a,b)=>rank[a.level]-rank[b.level]);
 const danger=wrong.filter(x=>x.level==="sure").length;
 const lucky=log.filter(x=>x.ok&&x.level==="guess").length;
 const verdict=danger?`لديك ${danger} من الأخطاء الواثقة: معلومات تظنها صحيحة. ابدأ بها.`
  :wrong.length?"أخطاؤك كانت حيث ترددت: حدسك بحدود معرفتك جيد."
  :lucky?`لا أخطاء، لكن ${lucky} من إجاباتك الصائبة كانت تخمينًا: راجعها.`
  :"لا أخطاء ولا تخمين في هذه العينة.";
 $("#app").innerHTML=`<div class="result">${brandMark()}<h2 tabindex="-1">نتيجة تحدي الثقة: ${right}/${log.length}</h2><p>${verdict}</p></div>
  <section class="card"><h3>دقتك حسب ثقتك</h3>${sum.map(s=>`<div class="axis-row"><span>${s.label}</span><b>${s.n?`${s.right}/${s.n} — ${s.pct}%`:"لم تستعملها"}</b></div>`).join("")}</section>
  ${wrong.map(x=>`<section class="card"><p class="q-kind">${x.level==="sure"?"خطأ واثق":CONF_LEVELS.find(l=>l[0]===x.level)[1]}</p><h3>${esc(x.q.q)}</h3>
   <p>اخترت: ${esc(x.q.opts[x.pick])}</p><p><b>الصحيح:</b> ${esc(x.q.opts[x.q.a])}. ${esc(x.q.why)}</p><p class="src">المصدر المرجعي: ${esc(x.q.src)}</p></section>`).join("")}
  <button class="btn" onclick="confidenceStart()">جولة جديدة</button>
  <button class="btn ghost" onclick="show('exam')">العودة إلى التدريب</button>`;
 focusHeading();window.scrollTo(0,0);
}
