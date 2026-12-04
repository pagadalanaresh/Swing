#!/usr/bin/env node
/* Smoke test for js/app.js with a permissive stub DOM (no browser). Executes the init path and every
   pure HTML builder (dashboard, search, glossary, journal tabs, screener library, lab, cover, TOC grouping).
   It cannot verify layout or animation — open index.html in a browser for that. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "..");

function stub() {
  const f = function () { };
  return new Proxy(f, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return () => "";
      if (k === "length") return 0;
      if (k === "then") return undefined;
      if (["innerHTML", "textContent", "value", "hash", "nodeValue", "href"].includes(k)) return "";
      if (k === "classList") return { add() { }, remove() { }, toggle() { return false; }, contains() { return false; } };
      if (k === "dataset") return {}; if (k === "style") return { setProperty() { } };
      if (k === "nextNode") return () => null;
      return stub();
    },
    set() { return true; }, apply() { return stub(); }, construct() { return stub(); }
  });
}
const store = {};
const sb = {
  console, setTimeout: () => 0, clearTimeout() { }, Date, Math, JSON, Array, Object, String, Number, RegExp, Blob: function () { }, URL: { createObjectURL: () => "" },
  matchMedia: () => ({ matches: false }), innerWidth: 1200, confirm: () => false, alert() { },
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } },
  location: { hash: "" }, history: { back() { } }, NodeFilter: { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 }, FileReader: function () { },
  addEventListener() { }, history2: null
};
sb.window = sb;
const doc = stub(); sb.document = doc;
vm.createContext(sb);
sb.BOOK = { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
["js/charts.js", "js/presets.js", "js/render.js", "js/spreads.js", "js/backtest.js"].forEach(run);
fs.readdirSync(path.join(root, "js/data")).forEach(f => run("js/data/" + f));
let problems = 0;
const bad = m => { console.log("PROBLEM", m); problems++; };
try { run("js/app.js"); } catch (e) { bad("app.js init threw: " + e.stack.split("\n").slice(0, 4).join(" | ")); process.exit(1); }
const T = sb.__book.test, SEQ = sb.__book.SEQ;
const clean = h => h.replace(/<script[\s\S]*?<\/script>/g, "");
const chk = (label, fn) => { try { const h = String(fn()); if (/undefined|\[object|NaN/.test(clean(h))) { const m = h.match(/.{40}(undefined|\[object|NaN).{40}/); bad(label + " → " + (m ? m[0] : "bad token")); } return h; } catch (e) { bad(label + " threw: " + e.message); return ""; } };

chk("cover", () => T.coverHTML());
["dash", "bookmarks", "glossary", "calc"].forEach(n => chk("util " + n, () => T.utilHTML(n, "")));
chk("search", () => T.utilHTML("search", "support"));
chk("search2", () => T.utilHTML("search", "position size"));
["builder", "tos", "journal", "backtest"].forEach(t => chk("tool " + t, () => T.toolHTML(t)));
chk("scrList", () => T.scrList("breakout"));
sb.__book.test.setJournal(T.demo());
["add", "log", "dash", "cmp"].forEach(t => { T.setTab(t); chk("journal " + t, () => T.journalHTML()); });
T.builderUpdate();
{ const BT = sb.BookBT; const st = T.btState();
  ["regimes", "random", "choppy"].forEach(mode => { const mk = BT.genMarket({ stocks: 12, bars: 700, mode, seed: 5 }); st.mode = mode;
    BT.STRATS.forEach((_, k) => chk("bt result " + mode + " s" + k, () => T.btResultHTML(BT.run(mk, k, {}), mk, st)));
    chk("bt all " + mode, () => T.btAllHTML(BT.runAll(mk, {}), mk)); }); }
let nPages = 0;
SEQ.forEach(it => chk("pagesOf " + it.key, () => { const p = T.pagesOf(it); nPages += p.length; return p.map(x => (x.l || "") + (x.r || "") + (x.wide || "")).join(""); }));
const g = T.groups(); console.log("TOC groups:", g.length, "·", g.map(x => x.name + " (" + x.items.length + ")").join(" | "));
console.log("items in reading order:", SEQ.length, "· pages:", nPages);
console.log(problems ? problems + " problem(s)" : "APP SMOKE TEST PASSED");
process.exit(problems ? 1 : 0);
