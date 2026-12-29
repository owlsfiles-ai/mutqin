
(function(){
'use strict';
function norm(x){return (x||'').replace(/[ً-ٰٟـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه')
.replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
.replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);}).toLowerCase();}
function terms(q){return norm(q).split(/\s+/).filter(Boolean);}
function matches(hay,q){var t=terms(q);if(!t.length)return true;var h=norm(hay);
return t.every(function(w){return h.indexOf(w)>-1;});}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
/* Theme: auto / light / dark, remembered. */
var k='mw-theme',b=document.getElementById('themeBtn'),order=['auto','light','dark'],
names={auto:'تلقائي',light:'نهاري',dark:'ليلي'};
function apply(v){if(v==='auto')document.documentElement.removeAttribute('data-theme');
else document.documentElement.setAttribute('data-theme',v);
if(b){b.textContent='الوضع: '+names[v];b.setAttribute('aria-label','الوضع: '+names[v]+'، انقر للتبديل');}
var dark=v==='dark'||(v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',dark?'#000000':'#0b4f43');}
var cur='auto';try{cur=localStorage.getItem(k)||'auto';}catch(e){}
if(order.indexOf(cur)<0)cur='auto';apply(cur);
if(b)b.addEventListener('click',function(){cur=order[(order.indexOf(cur)+1)%3];
try{localStorage.setItem(k,cur);}catch(e){}apply(cur);});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(cur==='auto')apply('auto');});
/* Full-text index, fetched once on first use. */
var indexPromise=null;
function loadIndex(url){if(!indexPromise){indexPromise=fetch(url).then(function(r){
if(!r.ok)throw new Error(r.status);return r.json();}).catch(function(){indexPromise=null;return null;});}
return indexPromise;}
/* Sticky-header search: multi-term, over titles and body text. */
var form=document.getElementById('siteSearch');
if(form){var input=form.querySelector('input[name=q]'),box=document.getElementById('searchResults'),
root=form.getAttribute('data-root')||'',indexUrl=form.getAttribute('data-index');
function closeBox(){box.hidden=true;input.setAttribute('aria-expanded','false');}
function snippet(text,q){var t=terms(q),h=norm(text),pos=-1;
for(var i=0;i<t.length;i++){pos=h.indexOf(t[i]);if(pos>-1)break;}
if(pos<0)return text.slice(0,140)+'…';
var start=Math.max(0,pos-55);return (start?'…':'')+text.slice(start,pos+95)+'…';}
function render(q,data){var t=terms(q);if(!t.length||!data){closeBox();return;}
var hits=data.filter(function(e){return matches(e.t+' '+e.h+' '+e.x,q);});
hits.sort(function(a,b2){var sa=terms(q).filter(function(w){return norm(a.t).indexOf(w)>-1;}).length,
sb=terms(q).filter(function(w){return norm(b2.t).indexOf(w)>-1;}).length;return sb-sa;});
box.innerHTML=hits.length?hits.slice(0,8).map(function(e){
return '<a href="'+root+e.u+'"><span class="r-title">'+esc(e.t)+'</span>'+
'<span class="r-snip">'+esc(e.h)+' — '+esc(snippet(e.x,q))+'</span></a>';}).join('')
:'<p class="r-none">لا نتيجة تطابق كل كلمات بحثك؛ جرّب كلمات أقل.</p>';
box.hidden=false;input.setAttribute('aria-expanded','true');}
input.addEventListener('input',function(){var q=input.value.trim();
if(terms(q).join('').length<2){closeBox();return;}
loadIndex(indexUrl).then(function(d){if(input.value.trim()===q)render(q,d);});});
input.addEventListener('keydown',function(ev){
if(ev.key==='Escape'){closeBox();}
if(ev.key==='ArrowDown'&&!box.hidden){var f=box.querySelector('a');if(f){ev.preventDefault();f.focus();}}});
box.addEventListener('keydown',function(ev){if(ev.key==='Escape'){closeBox();input.focus();}});
document.addEventListener('click',function(ev){if(!form.contains(ev.target))closeBox();});}
/* Lesson lists (home grouped + hub pages): section filter + multi-term body search. */
var listRoot=document.querySelector('[data-lesson-list]');
if(listRoot){var cards=[].slice.call(listRoot.querySelectorAll('.card[data-slug]')),
groups=[].slice.call(listRoot.querySelectorAll('[data-group]')),
qInput=document.getElementById('q'),cnt=document.getElementById('qcount'),
empty=document.getElementById('emptyState'),chips=[].slice.call(document.querySelectorAll('.filter-btn')),
state={hub:'all',q:''},bySlug=null;
function applyFilter(){var n=0;
cards.forEach(function(c){var okHub=state.hub==='all'||c.dataset.hub===state.hub;
var hay=c.dataset.title+' '+(bySlug&&bySlug[c.dataset.slug]?bySlug[c.dataset.slug]:'');
var ok=okHub&&matches(hay,state.q);c.hidden=!ok;if(ok)n++;});
groups.forEach(function(g){g.hidden=![].some.call(g.querySelectorAll('.card[data-slug]'),
function(c){return !c.hidden;});});
if(cnt)cnt.textContent=(state.q||state.hub!=='all')?
(n?('يظهر الآن '+n+' درسًا'):'لا درس يطابق المرشحات الحالية'):'';
if(empty)empty.hidden=n!==0;
chips.forEach(function(ch){ch.setAttribute('aria-pressed',ch.dataset.filter===state.hub?'true':'false');});
if(listRoot.hasAttribute('data-sync-url')){var p=new URLSearchParams();
if(state.q)p.set('q',state.q);if(state.hub!=='all')p.set('hub',state.hub);
history.replaceState(null,'',location.pathname+(p.toString()?'?'+p.toString():'')+location.hash);}}
function ensureIndex(){if(bySlug||!qInput)return Promise.resolve();
return loadIndex(qInput.getAttribute('data-index')).then(function(d){if(!d)return;
bySlug={};d.forEach(function(e){if(e.s)bySlug[e.s]=e.t+' '+e.h+' '+e.x;});});}
chips.forEach(function(ch){ch.addEventListener('click',function(){state.hub=ch.dataset.filter;applyFilter();});});
if(qInput)qInput.addEventListener('input',function(){state.q=qInput.value.trim();
ensureIndex().then(applyFilter);applyFilter();});
var clear=document.getElementById('clearFilters');
if(clear)clear.addEventListener('click',function(){state={hub:'all',q:''};
if(qInput)qInput.value='';applyFilter();if(qInput)qInput.focus();});
var params=new URLSearchParams(location.search);
if(params.get('hub'))state.hub=params.get('hub');
if(params.get('q')){state.q=params.get('q');if(qInput)qInput.value=state.q;}
if(state.q)ensureIndex().then(applyFilter);
applyFilter();}
/* Reading progress on lesson pages. */
var prog=document.querySelector('.progress');
if(prog){var tick=function(){var h=document.documentElement,
max=h.scrollHeight-h.clientHeight;prog.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';};
addEventListener('scroll',tick,{passive:true});tick();}
/* Honest action buttons from the cards. */
function feedback(btn,msg){var old=btn.textContent;btn.textContent=msg;
setTimeout(function(){btn.textContent=old;},2200);}
function copyText(v,btn,okMsg){if(navigator.clipboard&&navigator.clipboard.writeText)
navigator.clipboard.writeText(v).then(function(){feedback(btn,okMsg);},function(){feedback(btn,v);});
else feedback(btn,v);}
document.querySelectorAll('[data-copy]').forEach(function(btn){
btn.addEventListener('click',function(){copyText(btn.getAttribute('data-copy'),btn,'تم النسخ ✓');});});
document.querySelectorAll('[data-clone]').forEach(function(btn){
btn.addEventListener('click',function(){copyText(btn.getAttribute('data-clone'),btn,'نُسخ أمر الاستنساخ ✓');});});
document.querySelectorAll('[data-share]').forEach(function(btn){
btn.addEventListener('click',function(){var v=btn.getAttribute('data-share');
var art=document.querySelector('article');var clone=art?art.cloneNode(true):null;if(clone){clone.querySelectorAll('button,.lesson-tools,.prev-next,.toc,nav').forEach(function(e){e.remove();});}var text=(document.title+'\n'+v+'\n\n'+(clone?clone.innerText:''));
var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
a.download=(document.title||'درس').replace(/[\\/:*?"<>|]/g,'')+'.txt';document.body.appendChild(a);a.click();a.remove();
setTimeout(function(){URL.revokeObjectURL(a.href);},60000);feedback(btn,'نُزّل الدرس ✓');});});
document.querySelectorAll('[data-print]').forEach(function(btn){
btn.addEventListener('click',function(){window.print();});});
document.querySelectorAll('[data-expand]').forEach(function(btn){
btn.addEventListener('click',function(){var open=btn.getAttribute('data-expand')==='open';
document.querySelectorAll('details').forEach(function(d){d.open=open;});});});
/* Contact message builder (runs locally, sends nothing). */
var f=document.getElementById('mw-contact-form');
if(f){var kind=document.getElementById('mw-kind'),subject=document.getElementById('mw-subject'),
where=document.getElementById('mw-where'),bodyEl=document.getElementById('mw-body'),
preview=document.getElementById('mw-preview'),copyBtn=document.getElementById('mw-copy-msg');
var renderMsg=function(){var lines=['['+kind.value+'] '+(subject.value.trim()||'…'),''];
if(where.value.trim())lines.push('الموضع: '+where.value.trim());
lines.push('التفاصيل:',bodyEl.value.trim()||'…','',
'— أُرسلت عبر صفحة «اتصل بنا» في مدونة مُتقِن والوافي، دون أي بيانات شخصية.');
preview.value=lines.join('\n');};
f.addEventListener('input',renderMsg);f.addEventListener('change',renderMsg);renderMsg();
if(copyBtn)copyBtn.addEventListener('click',function(){
if(navigator.clipboard&&navigator.clipboard.writeText)
navigator.clipboard.writeText(preview.value).then(
function(){feedback(copyBtn,'تم النسخ ✓');},
function(){preview.focus();preview.select();feedback(copyBtn,'النص محدد، انسخه يدويًا');});
else{preview.focus();preview.select();}});}
})();
