#!/usr/bin/env node
/* Loads the whole book in a Node sandbox and renders every page: catches missing content and render bugs. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "..");
const sb = { console }; sb.window = sb; vm.createContext(sb);
sb.BOOK = { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
["js/charts.js", "js/presets.js", "js/render.js", "js/spreads.js"].forEach(run);
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="(js\/data\/[^"]+)"/g)].map(m => m[1]);
const missing = [];
scripts.forEach(f => { if (!fs.existsSync(path.join(root, f))) missing.push(f); else run(f); });
const B = sb.BOOK, R = sb.BookRender;
let problems = 0, pages = 0, words = 0;
const bad = (m) => { console.log("PROBLEM", m); problems++; };
const chk = (label, h) => { pages++; words += h.replace(/<[^>]+>/g, " ").split(/\s+/).length; if (/undefined|\[object|NaN|null<|>null/.test(h.replace(/<script[\s\S]*?<\/script>/g, ""))) { const m = h.match(/.{30}(undefined|\[object|NaN).{30}/); bad(label + " → " + (m ? m[0].replace(/<[^>]+>/g, "") : "bad token")); } };
const partOf = n => "p";
for (let d = 1; d <= 90; d++) {
  if (!B.days[d]) { bad("Day " + d + " missing"); continue; }
  try { R.daySpreads(B.days[d], d, partOf(d)).forEach((p, i) => chk("Day " + d + " s" + (i + 1), p.l + p.r)); } catch (e) { bad("Day " + d + ": " + e.message); }
}
for (let d = 1; d <= 90; d++) if (!(B.deep && B.deep[d])) bad("Day " + d + " has no deep explanation");
for (let w = 2; w <= 12; w++) {
  if (!B.checkpoints[w]) { bad("Checkpoint week " + w + " missing"); continue; }
  try { R.cpSpreads(B.checkpoints[w]).forEach((p, i) => chk("CP" + w + " s" + (i + 1), p.l + p.r)); } catch (e) { bad("CP " + w + ": " + e.message); }
}
B.chapters.forEach(c => { try { R.chapSpreads(c).forEach((p, i) => { chk(c.id + " s" + (i + 1), p.l + p.r); if (!p.r || p.r.length < 20) bad(c.id + " s" + (i + 1) + " has an empty right page"); }); } catch (e) { bad(c.id + ": " + e.message); } });
const need = ["strat-01", "strat-02", "strat-03", "strat-04", "strat-05", "strat-06", "strat-07", "strat-08", "strat-09", "strat-10", "screen-workflow", "screener-library", "build-a-trade", "final-exam", "final-framework", "capstone"].concat(Array.from({ length: 13 }, (_, i) => "inst-" + String(i + 1).padStart(2, "0")));
need.forEach(id => { if (!B.chapters.some(c => c.id === id)) bad("chapter missing: " + id); });
if (B.screeners.length !== 10) bad("screeners: " + B.screeners.length + "/10");
if (B.takeskip.length < 30) bad("takeskip: " + B.takeskip.length + "/30");
console.log("script files missing on disk:", missing.length ? missing.join(", ") : "none");
console.log("days:", Object.keys(B.days).length, "checkpoints:", Object.keys(B.checkpoints).length, "chapters:", B.chapters.length, "screeners:", B.screeners.length, "takeskip:", B.takeskip.length, "glossary:", (B.glossary || []).length);
console.log("pages rendered:", pages, "· approx words:", words);
console.log(problems ? problems + " problem(s)" : "ALL GOOD");
process.exit(problems ? 1 : 0);
