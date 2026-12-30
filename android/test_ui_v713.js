// v7.13 UI-only light checks (no build, no DOM): HUD declutter, library
// search/results adjacency + aria-live, no headings inside buttons, dark
// contrast pairs, overflow fixed at source (no clip/100vw), book sheet cap,
// zoom buttons clear of the sheet, large-font scale applied app-wide.
// Static invariants only; phone/TalkBack rendering still required.
const fs = require("fs");
const assert = (c, m) => { if (!c) { console.error("FAIL:", m); process.exit(1); } };
const read = f => fs.readFileSync(__dirname + "/" + f, "utf8");
const html = read("app/index.html"), app = read("app/app.js"), css = read("app/style.css");

// --- HUD: 4 pills, XP/gems folded into streak sheet, no dangling refs ---
const pills = [...html.matchAll(/class="hud-pill/g)].length;
assert(pills === 4, "HUD has 4 pills, got " + pills);
for (const gone of ["xpPill", "gemPill", 'id="xp"', 'id="gems"'])
  assert(!html.includes(gone) && !app.includes(gone), "no dangling " + gone);
assert(app.includes("نقاط الخبرة ⚡ <b>${state.xp}</b>"), "XP in streak sheet");
assert(app.includes("الجواهر ◆ <b>${state.gems}</b>"), "gems in streak sheet");
assert(app.includes('onclick="buyFreeze()"'), "freeze purchase reachable");
assert(app.includes('$("#streakPill").click()'), "buyFreeze reopens streak sheet");
assert(app.includes("const fmtHud="), "huge balances formatted, not clipped");

// --- Library: results adjacent to search, live count, no layout jump ---
const iSearch = app.indexOf('id="librarySearch"');
const iResults = app.indexOf('id="libraryResults"');
const iBook = app.indexOf('class="card library-book"');
assert(iSearch > 0 && iResults > iSearch && iBook > iResults,
  "library results directly after search, before book section");
assert(app.includes('id="libraryStatus" role="status" aria-live="polite"'),
  "library search has aria-live status");
assert(app.includes('aria-controls="libraryResults"'), "search controls results");
assert(app.includes("function updateLibraryStatus()"), "status updater exists");
assert(!css.includes("content-visibility"), "no content-visibility layout jump");
assert(css.includes(".library-hero .mascot{width:84px"), "compact library hero");

// --- No headings/paragraphs inside buttons (card-title/card-sub spans) ---
for (const bad of ['<span class="grow"><h3>', '<span><h3>', "plate-head\"><span class=\"plate-subject\">${p[2]}</span><h3>"])
  assert(!app.includes(bad), "heading-in-button removed: " + bad);
assert((app.match(/class="card-title"/g) || []).length >= 12, "card-title spans used");
assert(css.includes(".card-title{display:block"), "card-title styled");
assert(css.includes(".card-sub{display:block"), "card-sub styled");

// --- Map labels toggle stays in place (never exits fullscreen) ---
const toggle = app.slice(app.indexOf("function toggleMapLabels"),
  app.indexOf("function maps()"));
assert(!/maps\(\)|innerHTML|requestFullscreen|exitFullscreen/.test(toggle),
  "toggleMapLabels is in-place only");
assert(app.includes("if(lb)lb.disabled=true"), "labels btn disabled during map test");

// --- Overflow fixed at source, not hidden ---
assert(!css.includes("overflow-x:clip"), "no overflow-x:clip masking");
assert(!css.includes("100vw"), "no 100vw overflow source");
assert(css.includes(".viewer{width:100%;"), "viewer width 100%");
assert(css.includes("img{width:100%;height:100%") ||
  css.includes(".viewer-plate .viewer-body img{width:100%;"),
  "book/plate image fills viewer width");

// --- Book sheet + zoom buttons ---
assert(css.includes(".book-sheet.open{max-height:34dvh"),
  "book sheet capped at 34dvh, not half the page");
assert(css.includes(".viewer-pinch .pinch-zoom.zin{top:10px"),
  "zoom-in clear of book sheet");
assert(css.includes(".viewer-pinch .pinch-zoom.zout{top:66px"),
  "zoom-out clear of book sheet");

// --- Large font applies app-wide via --ui-scale ---
assert(app.includes('setProperty("--ui-scale"'), "applySettings sets --ui-scale");
for (const sel of ["body{font-size:calc(17px*var(--ui-scale))}",
  ".meta{font-size:calc(14.5px*var(--ui-scale))}",
  ".btn{font-size:calc(17.5px*var(--ui-scale))}",
  "#bottomNav button{font-size:calc(12.5px*var(--ui-scale));"])
  assert(css.includes(sel), "ui-scale applied: " + sel);

// --- Dark contrast: state colours on near-black >= 4.5:1 ---
function lum(h) {
  const rgb = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
for (const [name, fg, bg] of [
  ["dark weak/timer/hearts", "#ff9a9e", "#161616"],
  ["dark strong", "#8fe3c0", "#161616"],
  ["dark mid", "#ffd23f", "#161616"],
  ["dark disabled btn", "#c9c9c2", "#333333"],
]) {
  const r = ratio(fg, bg);
  console.log(name + ": " + r.toFixed(2) + ":1");
  assert(r >= 4.5, name + " contrast " + r.toFixed(2) + " < 4.5");
}
for (const tok of ["body.dark .weak,body.dark .timer{color:#ff9a9e}",
  "body.dark .strong{color:#8fe3c0}", "body.dark .mid{color:#ffd23f}",
  "body.dark .hud-pill.hearts b{color:#ff9a9e}"])
  assert(css.includes(tok), "dark override present: " + tok);

console.log("UI v7.13 light checks OK (static only; phone/TalkBack still required)");
