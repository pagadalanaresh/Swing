#!/usr/bin/env node
/* Usage: node tools/validate.js js/data/days-01-15.js [more files...]
   Loads each data file in a sandbox and checks it against the schema in tools/SCHEMA.md.
   Exit code 1 when problems are found. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const BC = require("../js/charts.js");
require("../js/presets.js");

const errs = [], warns = [];
let cur = "";
const E = (m) => errs.push(cur + ": " + m);
const W = (m) => warns.push(cur + ": " + m);
const BAD = /TODO|TBD|coming soon|goes here|lorem|placeholder|add content|complete later|omitted|generate remaining|\[insert/i;

function str(x, where, min) {
  if (typeof x !== "string" || x.trim().length < (min || 1)) { E(where + " must be a non-empty string"); return false; }
  if (BAD.test(x)) E(where + " contains placeholder-like text: " + x.slice(0, 60));
  return true;
}
function checkMcq(q, where) {
  if (!q || typeof q !== "object") return E(where + " missing");
  str(q.q, where + ".q");
  if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5) E(where + ".options needs 2-5 strings");
  else q.options.forEach((o, i) => str(o, where + ".options[" + i + "]"));
  if (!Number.isInteger(q.answer) || !q.options || q.answer < 0 || q.answer >= q.options.length) E(where + ".answer must be a valid option index");
  str(q.explain, where + ".explain", 20);
}
function checkVisual(v, where) {
  if (!v || typeof v !== "object") return E(where + " visual missing");
  const kinds = ["chart", "flow", "table", "cards", "equity", "bars", "pair", "trade", "text", "steps"].filter(k => k in v);
  if (kinds.length !== 1) return E(where + " visual must have exactly one of chart/flow/table/cards/equity/bars/pair/trade/text/steps (found " + kinds.join(",") + ")");
  const k = kinds[0];
  if (k === "chart") { if (!BC.PRESETS[v.chart]) E(where + " unknown chart id '" + v.chart + "' (run: node tools/test-charts.js catalog)"); }
  else if (k === "flow" || k === "steps") { if (!Array.isArray(v[k]) || v[k].length < 2) E(where + "." + k + " needs 2+ strings"); else v[k].forEach((s, i) => str(s, where + "." + k + "[" + i + "]")); }
  else if (k === "table") { const t = v.table; if (!t || !Array.isArray(t.head) || !Array.isArray(t.rows) || !t.rows.length) E(where + ".table needs head[] and rows[][]"); else t.rows.forEach((r, i) => { if (!Array.isArray(r) || r.length !== t.head.length) E(where + ".table.rows[" + i + "] length must equal head length"); }); }
  else if (k === "cards") { if (!Array.isArray(v.cards) || v.cards.length < 2) E(where + ".cards needs 2+ items"); else v.cards.forEach((c, i) => { str(c.t, where + ".cards[" + i + "].t"); str(c.d, where + ".cards[" + i + "].d"); if (c.k && !"grabv".includes(c.k)) E(where + ".cards[" + i + "].k invalid"); }); }
  else if (k === "equity") { if (!Array.isArray(v.equity) || v.equity.length < 5 || v.equity.some(x => typeof x !== "number")) E(where + ".equity needs 5+ numbers (R multiples)"); }
  else if (k === "bars") { if (!Array.isArray(v.bars) || v.bars.length < 2) E(where + ".bars needs 2+ {l,v}"); else v.bars.forEach((b, i) => { str(b.l, where + ".bars[" + i + "].l"); if (typeof b.v !== "number") E(where + ".bars[" + i + "].v must be a number"); }); }
  else if (k === "pair") { if (!Array.isArray(v.pair) || v.pair.length !== 2) E(where + ".pair needs exactly 2 visuals"); else v.pair.forEach((p, i) => checkVisual(p, where + ".pair[" + i + "]")); }
  else if (k === "trade") { const t = v.trade; if (!t || ["entry", "stop", "target"].some(f => typeof t[f] !== "number")) E(where + ".trade needs numeric entry, stop, target (+ name)"); else if (!(t.entry > t.stop && t.target > t.entry)) E(where + ".trade must be a long: stop < entry < target"); else str(t.name, where + ".trade.name"); }
  else if (k === "text") str(v.text, where + ".text");
  if (v.cap != null) str(v.cap, where + ".cap");
}
function checkPoints(o, where) { if (o.points != null) { if (!Array.isArray(o.points)) E(where + ".points must be an array"); else o.points.forEach((p, i) => str(p, where + ".points[" + i + "]")); } }
function checkEx(o, where, req) {
  if (!o) { if (req) E(where + " missing"); return; }
  str(o.title, where + ".title"); str(o.text, where + ".text", 30); checkVisual(o.v, where + ".v"); checkPoints(o, where);
}
function checkTakeSkip(t, where) {
  if (!t) return;
  checkVisual(t.v, where + ".v");
  if (!t.facts || typeof t.facts !== "object" || Object.keys(t.facts).length < 3) E(where + ".facts needs 3+ key/value pairs (Market, Sector, Trend, Setup, Entry, Stop, Exit, Risk/Reward...)");
  if (t.answer !== "take" && t.answer !== "skip") E(where + ".answer must be 'take' or 'skip'");
  str(t.explain, where + ".explain", 30);
}
function wordCount(s) { return String(s).trim().split(/\s+/).length; }

function checkDay(n, d) {
  cur = "Day " + n;
  if (!d) return E("missing");
  str(d.title, "title"); str(d.time, "time");
  if (!Array.isArray(d.learn) || d.learn.length < 3 || d.learn.length > 5) E("learn needs 3-5 outcomes"); else d.learn.forEach((x, i) => str(x, "learn[" + i + "]"));
  str(d.why, "why", 30);
  if (!d.see) E("see missing"); else { checkVisual(d.see.v, "see.v"); str(d.see.cap, "see.cap"); }
  checkMcq(d.ask, "ask");
  if (!Array.isArray(d.explain) || d.explain.length < 2 || d.explain.length > 6) E("explain needs 2-6 short paragraphs"); else d.explain.forEach((x, i) => { str(x, "explain[" + i + "]"); if (wordCount(x) > 70) W("explain[" + i + "] is long (" + wordCount(x) + " words): use short sentences"); });
  if (d.terms) d.terms.forEach((t, i) => { str(t.t, "terms[" + i + "].t"); str(t.d, "terms[" + i + "].d"); });
  checkEx(d.ex1, "ex1", true); checkEx(d.ex2, "ex2", true); checkEx(d.bad, "bad", true);
  if (d.failed === undefined) E("failed missing (use an object, or null only if truly not applicable)"); else if (d.failed) checkEx(d.failed, "failed", true);
  if (!d.challenge) E("challenge missing"); else { checkVisual(d.challenge.v, "challenge.v"); str(d.challenge.q, "challenge.q"); str(d.challenge.answer, "challenge.answer", 20); if (d.challenge.v && d.challenge.v.chart && !d.challenge.v.ans) W("challenge chart should set ans:true so annotations stay hidden until Show Answer"); }
  if (d.takeskip) checkTakeSkip(d.takeskip, "takeskip");
  if (d.identify) { if (!Array.isArray(d.identify)) E("identify must be an array"); else d.identify.forEach((q, i) => { checkVisual(q.v, "identify[" + i + "].v"); checkMcq(q, "identify[" + i + "]"); }); }
  if (!d.practice) E("practice missing"); else { str(d.practice.task, "practice.task", 20); str(d.practice.answer, "practice.answer", 20); if (d.practice.steps) d.practice.steps.forEach((s, i) => str(s, "practice.steps[" + i + "]")); }
  if (d.widget && !["possize", "rr", "expectancy"].includes(d.widget)) E("widget must be possize|rr|expectancy");
  if (!Array.isArray(d.quiz) || d.quiz.length < 3 || d.quiz.length > 5) E("quiz needs 3-5 questions"); else d.quiz.forEach((q, i) => checkMcq(q, "quiz[" + i + "]"));
  str(d.rule, "rule", 10);
  const charts = [d.see && d.see.v, d.ex1 && d.ex1.v, d.ex2 && d.ex2.v, d.bad && d.bad.v, d.failed && d.failed.v, d.challenge && d.challenge.v].filter(v => v && v.chart).length;
  if (charts < 3) W("only " + charts + " chart visuals (aim for 4+ on chart lessons; non-chart days should use flows/tables/cards/trade visuals)");
}
function checkCheckpoint(w, c) {
  cur = "Checkpoint week " + w;
  if (!c) return E("missing");
  str(c.title, "title");
  if (!Number.isInteger(c.after)) E("after (day number) required");
  if (!Array.isArray(c.topics) || c.topics.length < 3) E("topics needs 3+ strings");
  if (!Array.isArray(c.review) || c.review.length < 3) E("review needs 3+ {day, why}"); else c.review.forEach((r, i) => { if (!Number.isInteger(r.day)) E("review[" + i + "].day"); str(r.why, "review[" + i + "].why"); });
  if (!Array.isArray(c.quiz) || c.quiz.length !== 5) E("quiz needs exactly 5 questions"); else c.quiz.forEach((q, i) => checkMcq(q, "quiz[" + i + "]"));
  if (!Array.isArray(c.identify) || c.identify.length !== 3) E("identify needs exactly 3 chart questions"); else c.identify.forEach((q, i) => { checkVisual(q.v, "identify[" + i + "].v"); checkMcq(q, "identify[" + i + "]"); });
  if (!c.takeskip) E("takeskip missing"); else checkTakeSkip(c.takeskip, "takeskip");
}
function checkDeep(n, x) {
  cur = "Deep " + n;
  if (!x) return E("missing");
  if (!Array.isArray(x.sections) || x.sections.length < 3 || x.sections.length > 5) E("sections needs 3-5 items");
  else x.sections.forEach((s, i) => {
    str(s.h, "sections[" + i + "].h");
    if (!Array.isArray(s.p) || s.p.length < 2 || s.p.length > 4) E("sections[" + i + "].p needs 2-4 paragraphs"); else s.p.forEach((p, j) => { str(p, "sections[" + i + "].p[" + j + "]", 40); if (wordCount(p) > 75) W("sections[" + i + "].p[" + j + "] is long (" + wordCount(p) + " words)"); });
    checkVisual(s.v, "sections[" + i + "].v");
    if (s.tip != null) str(s.tip, "sections[" + i + "].tip", 20);
  });
  if (!Array.isArray(x.mistakes) || x.mistakes.length < 3 || x.mistakes.length > 5) E("mistakes needs 3-5 strings"); else x.mistakes.forEach((m, i) => str(m, "mistakes[" + i + "]", 15));
  if (!Array.isArray(x.recap) || x.recap.length < 4 || x.recap.length > 6) E("recap needs 4-6 strings"); else x.recap.forEach((m, i) => str(m, "recap[" + i + "]", 10));
  const tw = (x.sections || []).reduce((a, s) => a + (s.p || []).join(" ").split(/\s+/).length, 0);
  if (tw < 330) E("deep explanation too short: " + tw + " words in section paragraphs (need 330+)");
}
const BLOCKS = ["p", "h", "list", "steps", "v", "ask", "reveal", "takeskip", "callout", "checklist", "widget", "quiz", "code", "link", "kv"];
function checkBlock(b, where) {
  const ks = Object.keys(b).filter(k => BLOCKS.includes(k));
  if (ks.length !== 1) return E(where + " block must have exactly one of " + BLOCKS.join("/") + " (found " + ks.join(",") + ")");
  const k = ks[0];
  if (k === "p" || k === "h") str(b[k], where + "." + k);
  else if (k === "list" || k === "steps" || k === "checklist") { if (!Array.isArray(b[k]) || !b[k].length) E(where + "." + k + " needs strings"); else b[k].forEach((s, i) => str(s, where + "." + k + "[" + i + "]")); }
  else if (k === "v") checkVisual(b.v, where + ".v");
  else if (k === "ask") checkMcq(b.ask, where + ".ask");
  else if (k === "reveal") { str(b.reveal.label, where + ".reveal.label"); str(b.reveal.text, where + ".reveal.text", 10); if (b.reveal.v) checkVisual(b.reveal.v, where + ".reveal.v"); }
  else if (k === "takeskip") checkTakeSkip(b.takeskip, where + ".takeskip");
  else if (k === "callout") { str(b.callout.t, where + ".callout.t"); str(b.callout.d, where + ".callout.d"); if (!"grabv".includes(b.callout.k || "b")) E(where + ".callout.k invalid"); }
  else if (k === "widget") { if (!["possize", "rr", "expectancy"].includes(b.widget)) E(where + ".widget invalid"); }
  else if (k === "quiz") { if (!Array.isArray(b.quiz) || !b.quiz.length) E(where + ".quiz needs questions"); else b.quiz.forEach((q, i) => checkMcq(q, where + ".quiz[" + i + "]")); }
  else if (k === "code") str(b.code, where + ".code");
  else if (k === "link") { str(b.link.label, where + ".link.label"); str(b.link.to, where + ".link.to"); }
  else if (k === "kv") { if (!b.kv || typeof b.kv !== "object" || !Object.keys(b.kv).length) E(where + ".kv needs an object of label:value"); }
}
function checkChapter(c) {
  cur = "Chapter " + (c && c.id);
  if (!c) return E("missing");
  str(c.id, "id"); str(c.part, "part"); str(c.title, "title"); if (typeof c.order !== "number") E("order (number) required");
  if (!Array.isArray(c.pages) || c.pages.length < 2) { E("pages needs 2+ pages"); return; }
  c.pages.forEach((p, i) => { str(p.title, "pages[" + i + "].title"); if (!Array.isArray(p.blocks) || !p.blocks.length) E("pages[" + i + "].blocks needs blocks"); else p.blocks.forEach((b, j) => checkBlock(b, "pages[" + i + "].blocks[" + j + "]")); });
}
function checkScreener(s, i) {
  cur = "Screener " + (s && s.name);
  ["name", "purpose", "market", "verify"].forEach(f => str(s[f], f));
  if (!Array.isArray(s.conditions) || s.conditions.length < 3) E("conditions needs 3+ {rule, why}"); else s.conditions.forEach((c, j) => { str(c.rule, "conditions[" + j + "].rule"); str(c.why, "conditions[" + j + "].why"); });
  ["falsePositives", "manualChecks"].forEach(f => { if (!Array.isArray(s[f]) || s[f].length < 2) E(f + " needs 2+ strings"); });
  str(s.example, "example"); if (!BC.PRESETS[s.chart]) E("unknown chart id " + s.chart); str(s.tradingview, "tradingview"); str(s.chartink, "chartink");
}
function checkTS(t, i) {
  cur = "TakeSkip #" + (i + 1);
  ["market", "sector", "stock", "trend", "volume", "setup", "entry", "stop", "exit", "rr"].forEach(f => str(t[f], f));
  checkVisual(t.v, "v");
  if (t.answer !== "take" && t.answer !== "skip") E("answer must be take|skip");
  ["good", "weak", "rule", "risk"].forEach(f => str(t[f], f, 10));
  if (t.tricky !== undefined && typeof t.tricky !== "boolean") E("tricky must be boolean");
}

const files = process.argv.slice(2);
if (!files.length) { console.log("usage: node tools/validate.js <data files>"); process.exit(2); }
files.forEach(f => {
  const sandbox = { console }; sandbox.window = sandbox;
  vm.createContext(sandbox);
  try { vm.runInContext(fs.readFileSync(path.resolve(f), "utf8"), sandbox, { filename: f }); }
  catch (e) { cur = f; E("failed to load: " + e.message); return; }
  const B = sandbox.window.BOOK; if (!B) { cur = f; return E("file did not create window.BOOK"); }
  Object.keys(B.days || {}).sort((a, b) => a - b).forEach(n => checkDay(+n, B.days[n]));
  Object.keys(B.checkpoints || {}).sort((a, b) => a - b).forEach(w => checkCheckpoint(+w, B.checkpoints[w]));
  Object.keys(B.deep || {}).sort((a, b) => a - b).forEach(n => checkDeep(+n, B.deep[n]));
  (B.chapters || []).forEach(checkChapter);
  (B.screeners || []).forEach(checkScreener);
  (B.takeskip || []).forEach(checkTS);
  console.log(path.basename(f) + ": deep=" + Object.keys(B.deep || {}).length + " days=" + Object.keys(B.days || {}).length + " checkpoints=" + Object.keys(B.checkpoints || {}).length + " chapters=" + (B.chapters || []).length + " screeners=" + (B.screeners || []).length + " takeskip=" + (B.takeskip || []).length);
});
warns.slice(0, 40).forEach(w => console.log("WARN  " + w));
errs.slice(0, 80).forEach(e => console.log("ERROR " + e));
console.log(errs.length ? errs.length + " error(s)" : "OK — no errors", warns.length ? "(" + warns.length + " warnings)" : "");
process.exit(errs.length ? 1 : 0);
