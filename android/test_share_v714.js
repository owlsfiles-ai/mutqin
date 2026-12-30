// اختبار مشاركة الخرائط واللوحات v7.14: أزرار لكل خريطة/لوحة، تصدير
// بالأسماء ودونها بعنوان ومصدر وحقوق، جسر أندرويد أصلي للصورة.
const fs=require("fs"),path=require("path");
const root=__dirname;
const app=fs.readFileSync(path.join(root,"app/app.js"),"utf8");
const java=fs.readFileSync(path.join(root,"android/src/ma/mubarati/app/MainActivity.java"),"utf8");
const prov=fs.readFileSync(path.join(root,"android/src/ma/mubarati/app/ShareProvider.java"),"utf8");
let pass=0,fail=0;
const t=(name,ok)=>{ok?pass++:fail++;console.log((ok?"PASS ":"FAIL ")+name);};
t("زر مشاركة بالأسماء في بطاقة كل خريطة",app.includes('onclick="shareMap(${i},true)"')&&app.includes("مشاركة بالأسماء"));
t("زر مشاركة دون أسماء في بطاقة كل خريطة",app.includes('onclick="shareMap(${i},false)"')&&app.includes("مشاركة دون أسماء"));
t("زر مشاركة اللوحة في عارض كل لوحة",app.includes('onclick="sharePlate(${i})"')&&app.includes("مشاركة اللوحة صورة"));
t("دون أسماء يخفي التسميات وأسماء البحار",app.includes('labels.style.display=withNames?"":"none"')&&app.includes('extra.style.display=withNames?"":"none"'));
t("التصدير يحمل العنوان والمصدر والحقوق",app.includes("المصدر: ")&&app.includes("SHARE_RIGHTS")&&app.includes("الحقوق محفوظة لأصحابها بما يكفله لهم القانون"));
t("مفتاح مرقّم بالأسماء في الصورة",app.includes("MAP_COLORS[j%MAP_COLORS.length]")&&app.includes("esc(r.name)"));
t("صورة عالية الوضوح 1600px",app.includes("const W=1600"));
t("لوحة من النسخة عالية الوضوح",app.includes('img.src="plates-hires/"+p[0]+".webp"'));
t("جسر أندرويد بمقاطع base64",app.includes("shareimg:begin:")&&app.includes("shareimg:chunk:")&&app.includes("shareimg:end:"));
t("مشاركة أصلية ACTION_SEND صورة",java.includes("shareimg:")&&java.includes('send.setType("image/png")')&&java.includes("FLAG_GRANT_READ_URI_PERMISSION"));
t("سقف حجم الصورة في الجسر",java.includes("14L * 1024 * 1024"));
t("مزود يخدم share.png فقط",prov.includes('"share.png".equals')&&prov.includes("MODE_READ_ONLY"));
for(const mf of["android/AndroidManifest.xml","android/AndroidManifest-gradle.xml"]){
 const s=fs.readFileSync(path.join(root,mf),"utf8");
 t("إعلان المزود في "+mf,s.includes("ShareProvider")&&s.includes("ma.mubarati.app.share")&&s.includes('android:exported="false"'));}
t("بديل ويب: مشاركة ملف أو حفظ",app.includes("navigator.canShare")&&app.includes("a.download=file.name"));
t("لا كسر اختبار الموقع: المشاركة لا تمس mapTest",!/shareMap[\s\S]{0,400}mapTest/.test(app.slice(app.indexOf("async function shareMap"),app.indexOf("async function shareMap")+400)));
console.log(`\n${pass}/${pass+fail}`);
process.exit(fail?1:0);
