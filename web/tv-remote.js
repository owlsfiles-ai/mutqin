// تنقل D-pad للتلفاز فقط: لا يختطف أسهم الهاتف/الحاسوب ولا حقول النص ولا الراديو
(function(){
 const tvMode=()=>/[?&]tv=1\b/.test(location.search)||/SmartTV|Tizen|Web0S|Android TV/i.test(navigator.userAgent);
 document.addEventListener('keydown',e=>{
  if(!tvMode()||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
  const t=e.target;
  if(t.closest&&t.closest('input,textarea,select,[contenteditable],[role=radio],.map-region'))return;
  const els=[...document.querySelectorAll('button,a,[tabindex]')].filter(x=>x.offsetParent!==null&&!x.disabled);
  if(!els.length)return;
  e.preventDefault();
  let i=els.indexOf(document.activeElement);
  const cols=innerWidth>=1200?3:innerWidth>=768?2:1;
  i=i<0?0:Math.min(els.length-1,Math.max(0,i+({ArrowDown:cols,ArrowUp:-cols,ArrowLeft:1,ArrowRight:-1}[e.key])));
  els[i].focus();els[i].scrollIntoView({block:'center'});
 });
})();
