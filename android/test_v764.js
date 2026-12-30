// v7.6.4 behavioral checks (round-5 expert fixes): run the real app.js
// functions in a stubbed DOM instead of grepping source text.
const fs = require("fs");
const vm = require("vm");
const assert = (c, m) => { if (!c) { console.error("FAIL:", m); process.exit(1); } };
const read = f => fs.readFileSync(__dirname + "/" + f, "utf8");

function makeEl() {
  return {
    style: { setProperty() {} }, dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {}, removeAttribute() {}, addEventListener() {},
    querySelector: () => makeEl(), querySelectorAll: () => [],
    appendChild() {}, insertBefore() {}, remove() {}, focus() {},
    scrollIntoView() {}, click() {},
    getBoundingClientRect: () => ({ width: 400, height: 300, left: 0, top: 0 }),
    setPointerCapture() {},
  };
}
const store = {};
const ctx = {
  console, setTimeout, clearTimeout, setInterval, clearInterval,
  navigator: { userAgent: "node" }, location: { protocol: "http:" },
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
  },
  document: {
    body: makeEl(), documentElement: makeEl(),
    querySelector: () => makeEl(), querySelectorAll: () => [],
    createElement: () => makeEl(), addEventListener() {},
    fullscreenElement: null, hidden: false,
  },
  prompt: () => null,
};
ctx.window = ctx;
ctx.addEventListener = () => {};
ctx.scrollTo = () => {};
vm.createContext(ctx);
for (const f of ["app/data.js", "app/lessons-deep.js", "app/maps-data.js",
  "app/book-data.js", "app/bank360.js", "app/lessons-extra.js",
  "app/questions-hist2.js", "app/questions-geo2.js", "app/boards-data.js",
  "app/app.js"])
  vm.runInContext(read(f), ctx, { filename: f });

const run = code => vm.runInContext(code, ctx);

// --- bank shape ---
const total = run("allQuestions().length");
assert(total >= 631 + 44, "bank grew with authored questions: " + total);
assert(run("DEEP_LESSONS.length") === 36, "36 deep lessons");

// --- every deep lesson: >=6 topical linked questions, rotation varies ---
const counts = run(`DEEP_LESSONS.map(l => {
  const seen = new Set(); let n = 0;
  for (const q of allQuestions())
    if ((q.lesson === l.id || (q.lessons && q.lessons.includes(l.id))) && !seen.has(q.id)) { seen.add(q.id); n++; }
  return [l.id, n];
})`);
for (const [id, n] of counts) assert(n >= 6, `lesson ${id} linked questions ${n} >= 6`);
const deepSets = run(`DEEP_LESSONS.map(l => deepQuestions(l).map(q => q.id))`);
for (const s of deepSets) {
  assert(s.length === 5, "deep assessment 5 questions");
  assert(new Set(s).size === 5, "deep assessment distinct");
}

// --- fifth option validity over the whole bank, many shuffles ---
const fifth = run(`(() => {
  let eCorrect4 = 0, eCorrect5 = 0, n5 = 0, violations = 0;
  for (let trial = 0; trial < 30; trial++)
    for (const q of allQuestions()) {
      const x = withFifthOption(q);
      if (x.opts.length !== 5 || x.opts[4] !== "جميع الاختيارات المقترحة خاطئة" ||
          new Set(x.opts).size !== 5 || x.a < 0 || x.a > 4) violations++;
      if (q.opts.length === 4 && x.a === 4) eCorrect4++;
      if (q.opts.length === 5) { n5++; if (x.a === 4) eCorrect5++; }
      // correct answer text preserved unless E is the correct one
      if (x.a !== 4 && x.opts[x.a] !== q.opts[q.a]) violations++;
    }
  return { eCorrect4, eRate5: eCorrect5 / n5, violations };
})()`);
assert(fifth.violations === 0, "fifth-option violations: " + fifth.violations);
assert(fifth.eCorrect4 === 0, "E never fabricated-correct for 4-option questions");
assert(fifth.eRate5 > 0.10 && fifth.eRate5 < 0.25,
  "E correct rate in 5-option bank near 18%: " + fifth.eRate5.toFixed(3));

// determinism: same 5-option question keeps E-correctness across attempts
const det = run(`(() => {
  const q = BANK360.find(x => x.opts.length === 5);
  const first = withFifthOption(q).a === 4;
  for (let i = 0; i < 50; i++) if ((withFifthOption(q).a === 4) !== first) return false;
  return true;
})()`);
assert(det, "E-correctness deterministic per question");

// --- import sanitizer: expert payloads rejected, valid state accepted ---
const san = payload => run(`sanitizeState(${JSON.stringify(payload)})`);
assert(san({ bookPage: "<img src=x onerror=alert(1)>" }) === null, "bookPage HTML rejected");
assert(san({ bookPage: 99999 }) === null, "bookPage out of range rejected");
assert(san({ bookPage: 250 }).bookPage === 250, "bookPage valid accepted");
assert(san({ bookmarks: [null] }) === null, "bookmarks [null] rejected");
assert(san({ bookPos: "x" }) === null, "bookPos string rejected");
assert(san({ examDate: '2027-01-01" onfocus="alert(1)' }) === null, "examDate injection rejected");
assert(san({ readSize: 1e7 }) === null, "readSize huge rejected");
assert(san({ readSize: 20 }).readSize === 20, "readSize valid accepted");
assert(san({ xp: null }) === null, "xp null rejected");
assert(san({ srs: { a: {} } }) === null, "srs card without due rejected");
const migrated = san({ srs: { a: { due: 1767225600000, front: "f", back: "b" } } });
assert(migrated && migrated.srs.a.due === "2026-01-01", "legacy numeric due migrated");
assert(san({ done: { ["x".repeat(10000)]: 1 } }) === null, "giant key rejected");
assert(run(`sanitizeState(JSON.parse('{"srs":{"__proto__":{"front":"f","back":"b","due":"2026-01-01"}}}'))`) === null,
  "__proto__ card id rejected");
assert(san({ mistakes: { q1: { t: "", axis: "x" } } }) !== null, "empty mistake date round-trips");
const okState = san({ xp: 120, hearts: 9, bookPage: 12, bookmarks: [[0, 0]],
  examDate: "2027-06-01", readSize: 18, theme: "dark",
  srs: { a: { front: "f", back: "b", step: 1, due: "2026-12-20" } } });
assert(okState && okState.xp === 120 && okState.hearts === 9, "valid state accepted");

// --- paper overlap numbers are computed, papers are 60 distinct ---
const papers = run(`Object.keys(PAPERS).map(k => [0,1,2].map(v => buildPaper(k, v).map(q => q.id)))`);
for (const models of papers)
  for (const m of models) {
    assert(m.length === 60, "paper 60 questions");
    assert(new Set(m).size === 60, "paper questions distinct");
  }

// --- length balance per authored batch (no inverse leak) ---
for (const name of ["EXTRA_QUESTIONS", "EXTRA_QUESTIONS_HIST", "EXTRA_QUESTIONS_GEO"]) {
  const stats = run(`(() => {
    const qs = ${name};
    const rank = q => q.opts.map(o => o.length).filter(L => L > q.opts[q.a].length).length;
    const longest = qs.filter(q => rank(q) === 0 &&
      q.opts.filter(o => o.length === q.opts[q.a].length).length === 1).length;
    const second = qs.filter(q => rank(q) === 1).length;
    return { n: qs.length, longest: longest / qs.length, second: second / qs.length };
  })()`);
  assert(stats.longest < 0.45, `${name} correct-longest ${(stats.longest * 100).toFixed(1)}%`);
  assert(stats.second < 0.5, `${name} correct-second-longest ${(stats.second * 100).toFixed(1)}%`);
  console.log(name, stats.n, "longest", (stats.longest * 100).toFixed(1) + "%",
    "second", (stats.second * 100).toFixed(1) + "%");
}
// first 60 of EXTRA_QUESTIONS separately (the inverse-leak batch)
const first60 = run(`(() => {
  const qs = EXTRA_QUESTIONS.slice(0, 60);
  const rank = q => q.opts.map(o => o.length).filter(L => L > q.opts[q.a].length).length;
  return { longest: qs.filter(q => rank(q) === 0).length / 60,
           second: qs.filter(q => rank(q) === 1).length / 60 };
})()`);
assert(first60.longest > 0.10 && first60.longest < 0.45,
  "q01-60 longest near chance: " + first60.longest.toFixed(3));
assert(first60.second < 0.5, "q01-60 second not leaking: " + first60.second.toFixed(3));

// --- sanitizer round-6 payloads ---
assert(san({ srs: { a: { front: "f", back: "b", due: "2020-01-01", step: -5 } } }) === null,
  "srs negative step rejected");
assert(san({ srs: { a: { front: "f", back: "b", due: "2020-01-01", step: 1.5 } } }) === null,
  "srs fractional step rejected");
assert(san({ badges: Array(100000).fill("x") }) === null, "badge flood rejected");
assert(san({ history: Array(100000).fill({ d: "2026-12-14", kind: "paper", score: 50, n: 60 }) }) === null,
  "history flood rejected");
assert(san({ bookmarks: Array(100000).fill([0, 0]) }) === null, "bookmark flood rejected");
assert(san({ srs: { a: { front: "x".repeat(5000000), back: "b", due: "2020-01-01" } } }) === null,
  "giant card text rejected");
assert(san({ goal: 0 }) === null, "goal zero rejected");
assert(san({ xp: 1.5 }) === null, "fractional xp rejected");
assert(san({ diag: { score: -50, advice: "x" } }) === null, "diag score range");
assert(san({ examDate: "2027-02-31" }) === null, "impossible examDate rejected");
assert(san({ examDate: "9999-99-99" }) === null, "nonsense examDate rejected");
const dedup = san({ bookmarks: [[0, 0], [0, 0], [0, 1]] });
assert(dedup && dedup.bookmarks.length === 2, "bookmarks deduped");

// --- displayed-length leak + E calibration per paper model ---
const paperStats = run(`Object.keys(PAPERS).flatMap(k => [0,1,2].map(v => {
  const qs = calibrateFifth(buildPaper(k, v));
  const e = qs.filter(q => q.a === 4).length;
  const exp = pick => qs.reduce((sum, q) => {
    if (q.a === 4) return sum;
    const lens = q.opts.slice(0, 4).map(o => o.length), ext = pick(lens);
    return sum + (lens[q.a] === ext ? 1 / lens.filter(L => L === ext).length : 0);
  }, 0) / 60;
  return { paper: k, model: v, e,
    longestPick: exp(l => Math.max(...l)) * 60,
    shortestPick: exp(l => Math.min(...l)) * 60 };
}))`);
for (const s of paperStats) {
  assert(s.e === 11, `${s.paper} model ${s.model} E count ${s.e}/60`);
  assert(s.longestPick / 60 <= 0.25,
    `${s.paper} model ${s.model} longest-pick ${(s.longestPick / 60 * 100).toFixed(1)}%`);
  assert(s.shortestPick / 60 <= 0.25,
    `${s.paper} model ${s.model} shortest-pick ${(s.shortestPick / 60 * 100).toFixed(1)}%`);
  console.log(s.paper, "model", s.model, "E", s.e + "/60",
    "longest-pick", (s.longestPick / 60 * 100).toFixed(1) + "%",
    "shortest-pick", (s.shortestPick / 60 * 100).toFixed(1) + "%");
}

// --- nav stack: self re-entry does not stack dead back presses ---
const nav = run(`(() => {
  navStack.length = 0;
  for (let i = 0; i < 5; i++) pushNav("chapter", () => {});
  for (let i = 0; i < 10; i++) pushNav("review", () => {});
  pushNav("quiz", () => {});
  return navStack.map(x => x.label);
})()`);
assert(JSON.stringify(nav) === JSON.stringify(["chapter", "review", "quiz"]),
  "nav dedupe: " + nav.join(","));

console.log("v7.6.4 behavioral checks ok: bank", total,
  "| lesson links min", Math.min(...counts.map(c => c[1])),
  "| E-rate5", fifth.eRate5.toFixed(3));
process.exit(0);
