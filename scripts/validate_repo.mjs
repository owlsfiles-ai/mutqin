#!/usr/bin/env node
/**
 * Comprehensive repository validator for Mutqin wal-Wafi.
 * Checks: JS syntax, 1566-question bank integrity, book/map shards & plates,
 * PWA manifests, sitemaps, HTML RTL/a11y/security, version sync, and Capacitor webDir.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const WEB = path.join(REPO, "web");
const errors = [];
const warnings = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

const normAr = t => String(t || "")
  .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
  .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
  .replace(/[إأآٱا]/g, "ا")
  .replace(/ة/g, "ه")
  .replace(/ى/g, "ي")
  .replace(/ؤ/g, "و")
  .replace(/ئ/g, "ي")
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, " ")
  .trim();

// 1. JS syntax check
const jsFiles = [
  ...fs.readdirSync(WEB).filter(f => f.endsWith(".js")).map(f => path.join(WEB, f)),
  ...(fs.existsSync(path.join(REPO, "blog/assets"))
    ? fs.readdirSync(path.join(REPO, "blog/assets")).filter(f => f.endsWith(".js")).map(f => path.join(REPO, "blog/assets", f))
    : [])
];
for (const f of jsFiles) {
  try {
    new vm.Script(fs.readFileSync(f, "utf8"), { filename: f });
  } catch (e) {
    fail(`JS syntax error in ${path.relative(REPO, f)}: ${e.message}`);
  }
}

// 2. Question bank integrity
const sandbox = { window: {}, console };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const loadJs = rel => vm.runInContext(fs.readFileSync(path.join(WEB, rel), "utf8"), sandbox, { filename: rel });
const getVar = name => vm.runInContext(`typeof ${name} !== "undefined" ? ${name} : undefined`, sandbox);

loadJs("data.js");
loadJs("bank360.js");
const qFiles = [
  ["questions-extra.js", "EXTRA_QUESTIONS"],
  ["questions-hist2.js", "EXTRA_QUESTIONS_HIST"],
  ["questions-geo2.js", "EXTRA_QUESTIONS_GEO"],
  ["questions-did2.js", "EXTRA_QUESTIONS_DID"],
  ["questions-wa-edu.js", "EXTRA_QUESTIONS_WA_EDU"],
  ["questions-wa-spec.js", "EXTRA_QUESTIONS_WA_SPEC"],
  ["questions-wa-audio.js", "EXTRA_QUESTIONS_WA_AUDIO"],
  ["questions-gap-did.js", "EXTRA_QUESTIONS_GAP_DID"],
  ["questions-gap-edu.js", "EXTRA_QUESTIONS_GAP_EDU"],
  ["questions-gap-spec.js", "EXTRA_QUESTIONS_GAP_SPEC"],
  ["questions-non-mcq.js", "EXTRA_QUESTIONS_DOC"],
  ["questions-spec-details.js", "EXTRA_QUESTIONS_SPEC_DET"],
  ["questions-edu-gaps.js", "EXTRA_QUESTIONS_EDU_GAPS"],
  ["questions-did-rebalance.js", "EXTRA_QUESTIONS_DID_REB"],
  ["questions-did-pma.js", "EXTRA_QUESTIONS_DID_PMA"],
  ["questions-reform.js", "EXTRA_QUESTIONS_REFORM"],
  ["questions-world-geo.js", "EXTRA_QUESTIONS_WORLD_GEO"],
  ["questions-identity.js", "EXTRA_QUESTIONS_IDENTITY"],
  ["questions-islamic.js", "EXTRA_QUESTIONS_ISLAMIC"],
  ["questions-arch.js", "EXTRA_QUESTIONS_ARCH"],
];

const tagged = [];
(getVar("QUESTIONS") || []).forEach((q, idx) => tagged.push({ file: "data.js", idx, q }));
(getVar("BANK360") || []).forEach((q, idx) => tagged.push({ file: "bank360.js", idx, q }));
for (const [file, varName] of qFiles) {
  loadJs(file);
  const arr = getVar(varName);
  if (!Array.isArray(arr) || arr.length === 0) {
    fail(`Question file ${file} did not define non-empty ${varName}`);
    continue;
  }
  arr.forEach((q, idx) => tagged.push({ file, idx, q }));
}

const seenIds = new Set();
const seenNormQ = new Map();
for (const { file, idx, q } of tagged) {
  const loc = `${file}#${idx}`;
  if (!q || typeof q !== "object") { fail(`${loc}: not an object`); continue; }
  if (q.id !== undefined) {
    if (seenIds.has(q.id)) fail(`${loc}: duplicate id "${q.id}"`);
    seenIds.add(q.id);
  }
  if (!q.q || String(q.q).trim().length < 5) fail(`${loc}: missing or too short question text`);
  if (!Array.isArray(q.opts) || q.opts.length < 2) { fail(`${loc}: invalid opts`); continue; }
  if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.opts.length) fail(`${loc}: answer index ${q.a} out of range (len=${q.opts.length})`);
  if (!q.why || String(q.why).trim().length < 5) fail(`${loc}: missing or too short explanation (why)`);

  const optSet = new Set();
  for (const o of q.opts) {
    if (!o || !String(o).trim()) fail(`${loc}: empty option`);
    const no = normAr(o);
    if (optSet.has(no)) fail(`${loc}: duplicate option "${o}"`);
    optSet.add(no);
  }

  const nq = normAr(q.q);
  if (seenNormQ.has(nq)) fail(`${loc}: exact normalized duplicate of ${seenNormQ.get(nq)}`);
  else seenNormQ.set(nq, loc);

  const ansYears = String(q.opts[q.a] || "").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g);
  const whyYears = String(q.why || "").match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g);
  if (ansYears && ansYears.length === 1 && whyYears && !whyYears.includes(ansYears[0])) {
    const otherMatch = q.opts.findIndex((o, j) => j !== q.a && whyYears.some(y => String(o).includes(y)));
    if (otherMatch !== -1) fail(`${loc}: year mismatch between ans="${q.opts[q.a]}" and why`);
  }
}

// 3. Book shards, Map shards, and Plates
loadJs("book-index.js");
const BOOK = getVar("BOOK");
if (!Array.isArray(BOOK) || BOOK.length === 0) fail("book-index.js: BOOK missing or empty");
else {
  for (let i = 0; i < BOOK.length; i++) {
    const f = `book-part-${i}.js`;
    if (!fs.existsSync(path.join(WEB, f))) fail(`Missing ${f}`);
    else loadJs(f);
  }
}

loadJs("maps-index.js");
const MAPS = getVar("MAPS");
if (!Array.isArray(MAPS) || MAPS.length === 0) fail("maps-index.js: MAPS missing or empty");
else {
  for (let i = 0; i < MAPS.length; i++) {
    const f = `maps-map-${i}.js`;
    if (!fs.existsSync(path.join(WEB, f))) fail(`Missing ${f}`);
    else loadJs(f);
  }
}

const appJs = fs.readFileSync(path.join(WEB, "app.js"), "utf8");
const plateMatch = appJs.match(/const PLATE_LIST=\[([\s\S]*?)\];/);
if (plateMatch) {
  for (const m of plateMatch[1].matchAll(/\["([^"]+)"/g)) {
    const id = m[1];
    if (!fs.existsSync(path.join(WEB, "plates", id + ".webp")) && !fs.existsSync(path.join(WEB, "plates", id + ".png"))) {
      fail(`Missing plate image for id "${id}"`);
    }
  }
}

// 4. Asset version sync (?v=) between web/index.html, web/sw.js, web/app.js
const webIndex = fs.readFileSync(path.join(WEB, "index.html"), "utf8");
const swJs = fs.readFileSync(path.join(WEB, "sw.js"), "utf8");
const swV = (swJs.match(/const\s+V\s*=\s*['"]([^'"]+)['"]/) || [])[1];
const idxVs = new Set([...webIndex.matchAll(/\?v=([A-Za-z0-9_-]+)/g)].map(m => m[1]));
const appVs = new Set([...appJs.matchAll(/\?v=([A-Za-z0-9_-]+)/g)].map(m => m[1]));
if (!swV) fail("web/sw.js: missing const V");
for (const v of [...idxVs, ...appVs]) {
  if (swV && v !== swV) fail(`Version mismatch: sw.js V=${swV}, found ?v=${v}`);
}

// 5. Manifests & sitemaps
for (const [mRel, baseDir] of [["web/manifest.webmanifest", WEB], ["blog/site.webmanifest", path.join(REPO, "blog")]]) {
  const m = JSON.parse(fs.readFileSync(path.join(REPO, mRel), "utf8"));
  for (const item of [...(m.icons || []), ...(m.screenshots || [])]) {
    if (!fs.existsSync(path.join(baseDir, item.src))) fail(`${mRel}: missing asset ${item.src}`);
  }
}

for (const smRel of ["web/sitemap.xml", "blog/sitemap.xml"]) {
  const xml = fs.readFileSync(path.join(REPO, smRel), "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const rel = m[1].replace("https://owlsfiles-ai.github.io/mutqin/", "");
    const localPath = rel.endsWith("/") ? path.join(REPO, rel, "index.html") : path.join(REPO, rel);
    if (!fs.existsSync(localPath)) fail(`${smRel}: missing target ${rel}`);
  }
}

// 6. HTML RTL, accessibility, and target=_blank security
function walkHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "__pycache__", "node_modules"].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, out);
    else if (ent.name.endsWith(".html")) out.push(p);
  }
  return out;
}

for (const hf of walkHtml(REPO)) {
  const rel = path.relative(REPO, hf);
  const txt = fs.readFileSync(hf, "utf8");
  if (!rel.startsWith("assets/") && txt.includes("<html")) {
    if (!/dir=["']rtl["']/i.test(txt) || !/lang=["']ar/i.test(txt)) {
      fail(`${rel}: missing lang="ar*" or dir="rtl"`);
    }
    if ((txt.match(/<main\b/gi) || []).length > 1) fail(`${rel}: multiple <main> landmarks`);
  }
  for (const m of txt.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
    if (!/noopener/i.test(m[0])) fail(`${rel}: target="_blank" without rel="noopener"`);
  }
  for (const m of txt.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(m[0])) fail(`${rel}: <img> missing alt attribute`);
  }
}

// 7. Capacitor webDir check
const capCfgPath = path.join(REPO, "mutqin-ios-capacitor/capacitor.config.json");
if (fs.existsSync(capCfgPath)) {
  const cap = JSON.parse(fs.readFileSync(capCfgPath, "utf8"));
  const resolved = path.resolve(path.dirname(capCfgPath), cap.webDir || "");
  if (!fs.existsSync(resolved)) fail(`mutqin-ios-capacitor/capacitor.config.json: webDir "${cap.webDir}" does not exist`);
}

console.log(`Validated ${jsFiles.length} JS files, ${tagged.length} questions, ${BOOK?.length || 0} book parts, ${MAPS?.length || 0} maps.`);
if (warnings.length) {
  console.warn("Warnings:", warnings.length);
  for (const w of warnings) console.warn("  WARN:", w);
}

// Validate non-MCQ ESSAY_PROMPTS and CASE_STUDIES
const essays = getVar("ESSAY_PROMPTS") || [];
const cases = getVar("CASE_STUDIES") || [];
if (essays.length < 20) fail(`Expected >=20 ESSAY_PROMPTS, got ${essays.length}`);
for (const e of essays) {
  if (!e.id || !e.title || !e.prompt || !Array.isArray(e.rubric) || !e.modelAnswer || !e.source)
    fail(`Invalid essay prompt: ${e && e.id}`);
}
if (cases.length < 15) fail(`Expected >=15 CASE_STUDIES, got ${cases.length}`);
for (const c of cases) {
  if (!c.id || !c.title || !c.scenario || !Array.isArray(c.tasks) || !c.modelAnalysis || !c.source)
    fail(`Invalid case study: ${c && c.id}`);
}


// Validate ORAL_SITUATIONS and ORAL_RAEZ counts
const oralSits = getVar("ORAL_SITUATIONS") || [];
const oralRaez = getVar("ORAL_RAEZ") || [];
if (oralSits.length < 37) fail(`Expected >=37 ORAL_SITUATIONS, got ${oralSits.length}`);
if (oralRaez.length < 55) fail(`Expected >=55 ORAL_RAEZ, got ${oralRaez.length}`);

// Verify fact-check records and synchronization of supplementary content.
const factcheck = spawnSync(process.execPath, [path.join(REPO, "scripts", "validate_factcheck.mjs")], { encoding: "utf8" });
if (factcheck.status !== 0) fail("Fact-check validation failed:\n" + (factcheck.stderr || factcheck.stdout || factcheck.error));
else console.log(factcheck.stdout.trim());

if (errors.length) {
  console.error("Errors:", errors.length);
  for (const e of errors) console.error("  ERROR:", e);
  process.exit(1);
}
console.log("ALL CHECKS PASSED.");
