const fs=require('fs');const src=fs.readFileSync(__dirname+'/app/data.js','utf8');
eval(src+';globalThis.Q=QUESTIONS;globalThis.T=TRACKS;globalThis.C=COVERAGE;globalThis.O=ORAL_SITUATIONS;');
let err=[];const seen=new Set();
Q.forEach((q,i)=>{if(!q.q||!q.why||!q.src||!q.axis)err.push(i+' missing');if(q.opts.length<4||q.opts.length>5)err.push(i+' opts');if(q.a<0||q.a>=q.opts.length)err.push(i+' answer');if(new Set(q.opts).size!==q.opts.length)err.push(i+' dup opts');if(seen.has(q.q))err.push(i+' dup q');seen.add(q.q);});
const lessons=T.flatMap(t=>t.units.flatMap(u=>u.lessons));
if(new Set(lessons.map(l=>l.id)).size!==lessons.length)err.push('dup lesson id');
console.log(JSON.stringify({questions:Q.length,lessons:lessons.length,oral:O.length,coverage:C.length,fiveOpt:Q.filter(q=>q.opts.length===5).length,doc:Q.filter(q=>q.doc).length,errors:err},null,1));
process.exit(err.length?1:0);
