const fs=require("fs"),assert=require("assert");
const app=fs.readFileSync("app/app.js","utf8"),css=fs.readFileSync("app/style.css","utf8"),
java=fs.readFileSync("android/src/ma/mubarati/app/MainActivity.java","utf8");
for(const t of ["autoSpeak(questionText","voiceAuto","visibilitychange","pagehide","bindPinch","data-pinch","plate-head","plate-thumb","setVoiceAuto"])assert(app.includes(t),t);
assert(!app.includes("zoomMap(${i},1.25)"),"no map +- buttons");
assert(!app.includes("zoomViewer(.8)"),"no viewer +- buttons");
for(const t of ["body.dark .opt.sel","body.dark .match-item.paired","color-scheme:dark",".plate-thumb",".pinch-surface"])assert(css.includes(t),t);
for(const t of ["pickDistinctArabicVoice","onPause","onStop","tts.stop()"])assert(java.includes(t),t);
assert((app.match(/autoSpeak\(questionText/g)||[]).length>=4,"auto speak all question types");
console.log("v7.4 checks ok: auto-voice, stop-on-exit, pinch, contrast, plates");
