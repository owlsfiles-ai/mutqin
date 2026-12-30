const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/app/app.js','utf8');
let n=0;const t=(name,fn)=>{fn();n++;console.log('ok',name);};
t('لا خصم على الأخطاء',()=>assert.ok(src.includes('return {errors:Math.max(0,Math.floor(errors||0)),pct:0,deduct:0};')));
t('نطاق التدريب الصريح',()=>assert.ok(src.includes('new Set(["unit","mistakes","flagged","focus"])')));
t('إفصاح قبل التدريب',()=>assert.ok(src.includes('قبل بدء التدريب')));
t('النقاط تحفيزية لا تقفل التعلم',()=>assert.ok(src.includes('النقاط تحفيزية فقط')));
t('لا بطاقة مكافأة في الرئيسية',()=>assert.ok(!src.includes('adCard')));
console.log(n+'/'+n+' PASS');
