
// تنقل الريموت D-pad للتلفاز
document.addEventListener('keydown',e=>{const k=e.key;if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(k))return;
const els=[...document.querySelectorAll('button,a,[tabindex]')].filter(x=>x.offsetParent!==null);
if(!els.length)return;let i=els.indexOf(document.activeElement);
if(k==='Enter'){if(i>=0)els[i].click();return;}
e.preventDefault();const cols=innerWidth>=1200?3:innerWidth>=768?2:1;
i=i<0?0:Math.min(els.length-1,Math.max(0,i+({ArrowDown:cols,ArrowUp:-cols,ArrowLeft:1,ArrowRight:-1}[k])));
els[i].focus();els[i].scrollIntoView({block:'center'});});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
