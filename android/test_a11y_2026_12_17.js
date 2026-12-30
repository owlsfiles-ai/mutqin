// Static a11y invariants from 2026-12-17 expert review (source only;
// TalkBack on Hamza's phone still required).
const fs=require("fs");const assert=(c,m)=>{if(!c){console.error("FAIL:",m);process.exit(1)}};
const m=fs.readFileSync(__dirname+"/app/app.js","utf8");
assert(m.includes('live.id="liveStatus"')&&m.includes('aria-live","polite"'),"persistent live region");
assert(m.includes('id="flagBtn" aria-pressed='),"flag aria-pressed initial");
assert(m.includes('سرعة القراءة الحالية'),"voice rate label");
const q=fs.readFileSync(__dirname+"/../quran-bazzi-app/app/app.js","utf8");
const qi=fs.readFileSync(__dirname+"/../quran-bazzi-app/app/index.html","utf8");
const qd=fs.readFileSync(__dirname+"/../quran-bazzi-app/app/data.js","utf8");
assert(q.includes("grow.dataset.kind='grow'"),"surah grow focus kind");
assert(q.includes("المدة '+fmt(s.dur)"),"surah label has duration");
assert(qi.includes('id="empty" class="empty hidden" role="status"'),"empty live");
assert(qd.includes("أحمد ديبان"),"yusuf exception metadata");
// 2026-12-19 expert round
const main=fs.readFileSync(__dirname+"/android/src/ma/mubarati/app/MainActivity.java","utf8");
assert(main.includes("Math.min(200,"),"mutqin textZoom cap 200");
assert(m.includes('announceLive("تبقّت دقيقة واحدة")'),"quiz timer 60s announce");
assert(m.includes('announceLive(name+": انتهى الوقت")'),"oral timer end announce");
assert(!m.includes('aria-label="كتاب مفتوح تزهر منه نباتات"'),"mascot decorative hidden");
assert(qi.includes('id="reader" class="reader hidden" role="dialog" aria-modal="true"'),"reader dialog semantics");
assert(q.includes("playing?'إيقاف مؤقت':'استئناف'"),"row play state label");
console.log("a11y 2026-12-17 static checks OK (TalkBack device still required)");
// 2026-12-20 expert round (appended after OK print; failures still exit 1)
assert(m.includes('replace(/<[^>]*>/g,"")'),"sheet aria-label strips HTML tags");
assert(m.includes('id="timer" aria-hidden="true"'),"timer hidden from a11y tree");
assert(m.includes('announceLive("تبقّت 30 ثانية")')&&m.includes('announceLive("تبقّت 10 ثوانٍ")'),"timer 30/10 announces");
assert(m.includes('class="map-num" aria-hidden="true"')&&m.includes('class="map-label" aria-hidden="true"'),"map text layers hidden");
assert(!m.includes("موثق المصدر"),"no unproven documented-source claim");
assert(q.includes("e.key!=='Escape'"),"quran Escape closes top layer");
assert(!qi.includes('role="tablist"')&&qi.includes('aria-current="page"'),"quran nav aria-current (tab roles removed 2026-12-22)");
assert(qi.includes('class="times" dir="ltr"')&&qi.includes('class="mini-prog" aria-hidden="true"'),"quran times/mini-prog");
assert(q.includes("cur.n===12?'عكاشة كميني عدا الآية 48: أحمد ديبان'"),"yusuf reciter in player meta");
console.log("a11y 2026-12-20 static checks OK");
// 2026-12-21 expert round
assert(!/<button data-tab=[^>]*aria-pressed/.test(qi),"quran tabs no aria-pressed");
assert(q.includes("removeAttribute('aria-pressed')"),"quran hifz/tab aria-pressed sync");
assert(q.includes("setAttribute('aria-valuetext',fmt(t)"),"seek aria-valuetext on input");
assert(qi.includes("إلا إذا صدّرتها بنفسك"),"quran in-app privacy export exception");
console.log("a11y 2026-12-21 static checks OK");

// 2026-12-22 expert round
assert((m.match(/role="radiogroup"/g)||[]).length>=5,"mutqin radiogroups for options/TF/onboarding");
assert(m.includes('role="radio" aria-checked="false"')&&m.includes("function radioKeys"),"mutqin radio semantics + arrow keys");
assert(!m.includes('class="opt" aria-pressed'),"mutqin options no longer toggle buttons");
assert(m.includes('qEl.focus({preventScroll:true})'),"map test question focus");
assert(q.includes("arNum(s.verses.length)+' في سورة"),"verse label has surah total");
assert(q.includes("document.activeElement!==$('seek')"),"seek valuetext not updated while focused");
assert(qi.includes('aria-label="الوقت المتبقي"')&&q.includes("الوقت الحالي '+fmt"),"player time labels");
const mm=require("fs").readFileSync(__dirname+"/android/AndroidManifest.xml","utf8");
const mg=require("fs").readFileSync(__dirname+"/android/AndroidManifest-gradle.xml","utf8");
const qm=require("fs").readFileSync(__dirname+"/../quran-bazzi-app/android/AndroidManifest.xml","utf8");
const qg=require("fs").readFileSync(__dirname+"/../quran-bazzi-app/android/AndroidManifest-gradle.xml","utf8");
for(const [n,x] of [["mutqin manual",mm],["mutqin gradle",mg],["quran manual",qm],["quran gradle",qg]])
  assert(x.includes('android:enableOnBackInvokedCallback="true"'),n+" predictive back");
assert(qg.includes("fontScale|smallestScreenSize|screenLayout|density"),"quran gradle configChanges synced");
console.log("a11y 2026-12-22 static checks OK");

// 2026-12-23 expert round
const qj=require("fs").readFileSync(__dirname+"/../quran-bazzi-app/android/src/ma/quranbazzi/app/MainActivity.java","utf8");
assert(!qj.includes("catch(Exception e){ startService(i); }"),"quran no startService fallback crash path");
assert(mm.includes("fontScale|density")&&mg.includes("fontScale|density"),"mutqin configChanges density parity");
assert(!m.includes("محتوى أصلي مبني"),"mutqin footer no unproven originality claim");
assert((m.match(/data-choice=/g)||[]).length>=4&&!m.includes('data-choice="theme" data-val="light" aria-pressed'),"mutqin settings choices are radio");
assert(m.includes('aria-label="سرعة القراءة"')&&m.includes('aria-label="الهدف اليومي"'),"mutqin settings radiogroup labels");
assert(qi.includes('role="radiogroup" aria-label="حجم خط الواجهة"')&&!qi.includes('data-font="1" aria-pressed'),"quran font choice is radio");
const qs=require("fs").readFileSync(__dirname+"/../quran-bazzi-app/app/style.css","utf8");
assert(qs.includes("#wirdGoal{min-height:48px")&&qs.includes(".row input[type=checkbox]{width:24px"),"quran 48px targets wirdGoal/checkbox");
const mp=require("fs").readFileSync(__dirname+"/PRIVACY-POLICY.md","utf8");
assert(mp.includes("Current versions contain no advertising components")&&mp.includes("لا تحتوي النسخ الحالية أي مكوّنات إعلانية")&&!mp.includes("ads SDK"),"mutqin privacy no-ads parity AR/EN");
const qbg=require("fs").readFileSync(__dirname+"/../quran-bazzi-app/app/build.gradle","utf8");
assert(qbg.includes("release{debuggable false"),"quran release debuggable false explicit");
console.log("a11y/play/rights 2026-12-23 static checks OK");

// 2026-12-24 checks
const fs24=require('fs');
const m24=fs24.readFileSync(__dirname+'/app/app.js','utf8');
const q24=fs24.readFileSync(__dirname+'/../quran-bazzi-app/app/app.js','utf8');
const qi24=fs24.readFileSync(__dirname+'/../quran-bazzi-app/app/index.html','utf8');
const assert24=require('assert');
assert24(m24.includes('id="qHitsStatus"')&&m24.includes('role="radiogroup" aria-label="الهدف اليومي'));
assert24(!/ad[m]ob/i.test(m24));
assert24(q24.includes("$('searchCount')")&&qi24.includes('id="searchCount"'));
assert24(q24.includes("say('حجم خط المصحف '"));
assert24(fs24.readFileSync(__dirname+'/app/build.gradle','utf8').includes("syncWebAssets',Sync"));
assert24(fs24.readFileSync(__dirname+'/../quran-bazzi-app/app/build.gradle','utf8').includes('keystore.properties missing'));
console.log('a11y/play/rights 2026-12-24 static checks OK');

// 2026-12-25 expert round
const fs25=require('fs'),assert25=require('assert');
const mi25=fs25.readFileSync(__dirname+'/app/index.html','utf8');
const q25=fs25.readFileSync(__dirname+'/../quran-bazzi-app/app/app.js','utf8');
const qi25=fs25.readFileSync(__dirname+'/../quran-bazzi-app/app/index.html','utf8');
assert25(mi25.includes('id="liveStatus" class="sr-only" role="status" aria-live="polite"'),'mutqin static live region');
assert25(q25.includes("$('miniExpand').setAttribute('aria-label','فتح المشغّل — سورة '+cur.name)"),'quran mini player names surah');
assert25(qi25.includes('id="seek" type="range" min="0" max="10000" step="100"'),'quran seek step 1%');
assert25(q25.includes("setAttribute('aria-invalid','true')")&&qi25.includes('id="goAyahErr"'),'quran goAyah error linked');
assert25(q25.includes('UthmanicBazzi V20'),'quran attribution names V20');
for(const f of ['RewardedAds.java','AppOpenAds.java']){
  assert25(!fs25.existsSync(__dirname+'/android/src/ma/mubarati/app/'+f),f+' deleted (no ads)');
}
assert25(!fs25.readFileSync(__dirname+'/android/AndroidManifest.xml','utf8').includes('AD_ID'),'manifest no AD_ID');
assert25(fs25.readFileSync(__dirname+'/GOOGLE-PLAY-2027.md','utf8').includes('حالة محدثة 2026-12-25'),'play doc synced 24Dec');
console.log('a11y/play/rights 2026-12-25 static checks OK');
