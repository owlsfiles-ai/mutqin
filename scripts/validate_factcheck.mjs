import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const REPO = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const errors = [];
const fail = m => errors.push(m);
const read = f => fs.readFileSync(path.join(REPO, f), "utf8");

function parseCSV(text) {
  text = text.replace(/^﻿/, "");
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (quoted) fail("factcheck.csv: unterminated quoted field");
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function load(file, expr) {
  const c = { window: {}, console };
  c.window = c; c.self = c; c.globalThis = c;
  vm.createContext(c);
  vm.runInContext(read(file), c, { filename: file });
  return vm.runInContext(expr, c);
}

function platform(folder) {
  const lessons = [
    ...load(folder + "/lessons-gaps.js", "EXTRA_DEEP_LESSONS_GAPS"),
    ...load(folder + "/lessons-gaps2.js", "EXTRA_DEEP_LESSONS_GAPS2")
  ];
  const book = load(folder + "/book-data.js", "BOOK");
  const chapters = new Map();
  for (const part of book) {
    for (const ch of part.chapters || []) {
      if (String(ch.t || "").startsWith("فصل تكميلي")) {
        const key = part.title + " | " + ch.t;
        chapters.set(key, ch.b);
      }
    }
  }
  return { lessons, chapters, book };
}

const web = platform("web");
for (const folder of ["android/app", "desktop/content"]) {
  const other = platform(folder);
  if (JSON.stringify(web.lessons) !== JSON.stringify(other.lessons))
    fail(folder + ": gap lessons differ from web");
  if (web.chapters.size !== other.chapters.size)
    fail(folder + ": supplementary chapter count differs from web");
  for (const [key, body] of web.chapters) {
    if (other.chapters.get(key) !== body)
      fail(folder + ": supplementary chapter differs from web: " + key);
  }
}

for (let i = 0; i < web.book.length; i++) {
  const shard = read("web/book-part-" + i + ".js");
  for (const ch of web.book[i].chapters || []) {
    if (String(ch.t || "").startsWith("فصل تكميلي") &&
        !shard.includes(JSON.stringify(ch.b).slice(1, -1)))
      fail("web/book-part-" + i + ".js: supplementary chapter differs from book-data.js: " + ch.t);
  }
}

const banned = [
  "يُبنى ميناء الناظور غرب المتوسط",
  "أخذ بولبي فكرة فطرية التعلق",
  "ومثله وفد من الحركة الوطنية بصفة ملاحظ",
  "القانون الإطار 51.17، المادة المتعلقة بالتربية الدامجة"
];
const allText = [
  ...web.lessons.flatMap(l => [...l.body, ...l.key, l.source]),
  ...web.chapters.values()
].join("\n");
for (const phrase of banned) {
  if (allText.includes(phrase)) fail("Corrected statement reappeared: " + phrase);
}

const table = parseCSV(read("docs/factcheck.csv"));
const header = table.shift();
const required = ["id", "claim", "location", "verdict", "source URL", "type", "priority", "note"];
if (required.some(h => !header.includes(h))) fail("docs/factcheck.csv: missing required columns");

const lessons = new Map(web.lessons.map(l => [l.id, l]));
const ids = new Set();
for (const cells of table) {
  if (cells.length !== header.length) { fail("docs/factcheck.csv: malformed row " + cells[0]); continue; }
  const r = Object.fromEntries(header.map((h, i) => [h, cells[i]]));
  if (ids.has(r.id)) fail("docs/factcheck.csv: duplicate id " + r.id);
  ids.add(r.id);
  if (!r.verdict || r.verdict.includes("لم يُوثّق بمصدر ويب مستقل") || r.verdict === "قيد التدقيق")
    fail("docs/factcheck.csv row " + r.id + ": unresolved verdict");

  const needsURL = r.verdict.startsWith("متوافق مع مصدر ويب") ||
    r.verdict === "متوافق جزئيًا" || (r.verdict === "صُحّح أو دُقّق" && r.note.includes("مراجعة التدقيق الصارم 2026-12-30"));
  if (needsURL && !r["source URL"])
    fail("docs/factcheck.csv row " + r.id + ": source URL required");
  if (r["source URL"]) {
    for (const u of r["source URL"].split(" | ")) {
      try {
        const parsed = new URL(u);
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("protocol");
      } catch { fail("docs/factcheck.csv row " + r.id + ": invalid source URL"); }
    }
  }

  if (!r.note.includes("مراجعة التدقيق الصارم 2026-12-30")) continue;
  if (r.verdict === "محذوف لعدم التحقق") continue;
  const lesson = lessons.get(r.location.split(" ")[0]);
  if (!lesson) { fail("docs/factcheck.csv row " + r.id + ": unknown lesson"); continue; }
  const text = [...lesson.body, ...lesson.key, lesson.source].join("\n");
  if (!text.includes(r.claim))
    fail("docs/factcheck.csv row " + r.id + ": claim not found in lesson");
  const chapterLabel = r.location.split(" | ")[1] || "";
  const m = chapterLabel.match(/الوافي: (فصل تكميلي \d+) — (.+)$/);
  if (m) {
    const chapter = [...web.chapters.values()].find(body => body.includes(r.claim));
    if (!chapter)
      fail("docs/factcheck.csv row " + r.id + ": claim not found in al-Wafi chapter");
  }

  if (r.verdict === "غير مؤكد — مذكور ذلك في النص" && !r.claim.includes("(غير مؤكد)"))
    fail("docs/factcheck.csv row " + r.id + ": missing uncertainty note");
}

if (errors.length) {
  console.error("Fact-check validation errors:", errors.length);
  for (const e of errors) console.error("  ERROR:", e);
  process.exit(1);
}
console.log("Fact-check validation passed: " + table.length + " rows, " + web.chapters.size + " supplementary chapters synchronized.");
