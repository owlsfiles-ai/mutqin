// v7.6 checks: hearts uncapped, book page jump/search, schematic boards,
// ancient-civilization lessons, past-exam questions, zoom only on pinch surfaces.
const fs = require("fs");
const assert = (c, m) => { if (!c) { console.error("FAIL:", m); process.exit(1); } };
const read = f => fs.readFileSync(__dirname + "/" + f, "utf8");

// data integrity via concatenation (const scope)
const bundle = ["app/data.js","app/lessons-deep.js","app/maps-data.js",
  "app/lessons-extra.js","app/boards-data.js"].map(read).join("\n");
const data = new Function(bundle + `
  return {QUESTIONS, DEEP_LESSONS, MAPS, EXTRA_DEEP_LESSONS, EXTRA_QUESTIONS, EXTRA_MAPS};`)();
assert(data.EXTRA_DEEP_LESSONS.length >= 12, "extra lessons >=12");
const civ = data.EXTRA_DEEP_LESSONS.filter(l => /الفرعونية|الرافدين|اليونان|المغرب القديم/.test(l.title));
assert(civ.length >= 4, "ancient civilization lessons >=4");
for (const l of data.EXTRA_DEEP_LESSONS) {
  assert(l.id && l.title && l.track && l.body.length >= 5 && l.key.length >= 4 && l.source,
    "lesson fields " + l.id);
  assert(l.body.join(" ").length > 3200, "lesson depth " + l.id);
}
assert(data.EXTRA_QUESTIONS.length >= 60, "extra questions >=60");
const units = {};
for (const q of data.EXTRA_QUESTIONS) {
  units[q.unit] = (units[q.unit] || 0) + 1;
  assert(q.opts.length >= 4 && q.a >= 0 && q.a < q.opts.length && q.why && q.src,
    "question fields " + q.id);
  assert(new Set(q.opts).size === q.opts.length, "distinct opts " + q.id);
}
for (const u of ["hist","geo","cit","did","psy"]) assert(units[u] >= 5, "unit coverage " + u);
const longest = data.EXTRA_QUESTIONS.filter(q =>
  q.opts[q.a].length === Math.max(...q.opts.map(o => o.length)) &&
  q.opts.filter(o => o.length === q.opts[q.a].length).length === 1).length;
assert(longest / data.EXTRA_QUESTIONS.length < 0.45, "correct not uniquely longest: " + longest);
assert(data.EXTRA_MAPS.length === 6, "6 boards");
for (const m of data.EXTRA_MAPS) {
  assert(m.regions.length >= 6 && m.source && m.desc, "board " + m.id);
  for (const r of m.regions)
    assert(r.name && r.path && typeof r.x === "number" && typeof r.y === "number" &&
      r.info && r.info.length > 150, "region " + m.id + "/" + r.name);
}
const subjects = data.EXTRA_MAPS.map(m => m.id).join(" ");
for (const k of ["ancient", "timeline", "world", "didactics", "theories", "institutions"])
  assert(subjects.includes(k), "board subject " + k);

// app.js behaviour hooks
const app = read("app/app.js");
assert(app.includes("function addHearts"), "addHearts exists");
assert(!/hearts<5\)state\.hearts\+\+/.test(app), "hearts not capped at 5");
assert((app.match(/addHearts\(/g) || []).length >= 4, "hearts awarded in lessons/deep/maps/review");
assert(app.includes("bookPageInput") && app.includes("viewerPageInput"), "book page jump inputs");
assert(app.includes("viewerBookSearch"), "book search inside viewer");
assert(app.includes("fs-fallback"), "fullscreen fallback");
assert(app.includes("EXTRA_DEEP_LESSONS") && app.includes("EXTRA_MAPS"), "extra content merged");
assert(app.includes("m.schematic"), "schematic boards handled (no compass)");

// index script order: extra data before app.js
const idx = read("app/index.html");
assert(idx.indexOf("lessons-extra.js") > -1 &&
  idx.indexOf("lessons-extra.js") < idx.indexOf("app.js"), "lessons-extra before app.js");
assert(idx.indexOf("boards-data.js") < idx.indexOf("app.js"), "boards before app.js");

// native: no global zoom, fullscreen custom view present
const java = read("android/src/ma/mubarati/app/MainActivity.java");
assert(java.includes("setSupportZoom(false)"), "global zoom off");
assert(!java.includes("setSupportZoom(true)"), "global zoom not on");
assert(java.includes("onShowCustomView") && java.includes("onHideCustomView"),
  "fullscreen custom view");

console.log("v7.6 checks ok: hearts uncapped, book jump/search, 14 lessons,",
  data.EXTRA_QUESTIONS.length, "questions, 6 boards, zoom pinch-only");

// --- round 2 expert fixes ---
const app2 = read("app/app.js");
assert(app2.includes('"did-general","الديداكتيك العام",15,9'), "didactics paper 60");
assert(app2.includes('"psycho","علم النفس التربوي",40,24'), "education paper 60");
assert(app2.includes('q.unit==="did"||q.track==="didactics"'), "did classified by unit/track");
assert(app2.includes('q.unit==="psy"||q.track==="education"'), "psy classified by unit/track");
assert(app2.includes("opts:[...x.opts,fifth0]"), "fifth option always last (E)");
assert(app2.includes("passed=acc0>=.6"), "lesson mastery gate 60%");
assert(app2.includes('document.querySelector(".fs-fallback")'), "back closes fs fallback");
assert(app2.includes("viewer-pinch"), "pinch wraps image only, body scrolls");
assert(app2.includes("normAr"), "Arabic-normalized book search");
assert(app2.includes("exportProgress") && app2.includes("importProgress"), "progress export/import");
assert(app2.includes("pinch-zoom"), "+/- zoom buttons");
for (const q of data.EXTRA_QUESTIONS) {
  assert(q.track && q.lesson, "extra question track+lesson " + q.id);
}
console.log("round2 checks ok");

// --- round 3/4 expert fixes ---
assert(app2.includes("calibrateFifth(qs)"), "E conversion wired for all questions");
assert(app2.includes('kind==="good"||kind==="bad"'), "back advances feedback sheets only");
assert(app2.includes("_pinchReset"), "pinch state reset exposed");
assert(app2.includes('pushNav("quiz"'), "quiz on nav stack");
assert(app2.includes("Number.isFinite"), "import finite-number validation");
assert(app2.includes("LESSON_LINKS"), "lesson links applied");
const java2 = read("android/src/ma/mubarati/app/MainActivity.java");
assert(java2.includes("abandonAudioFocus"), "audio focus released");
assert(java2.includes("stopSpeechAndFocus"), "focus released on pause/destroy");
console.log("round3/4 checks ok");
