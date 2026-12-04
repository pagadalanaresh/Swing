/* Sanity test for the backtest engine. Usage: node tools/test-backtest.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "..");
const sb = { console }; sb.window = sb; vm.createContext(sb);
sb.BOOK = { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
["js/charts.js", "js/presets.js", "js/render.js", "js/backtest.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb));
const BT = sb.BookBT, R = sb.BookRender;
let bad = 0;
["regimes", "random", "choppy"].forEach(mode => {
  const m = BT.genMarket({ stocks: 25, bars: 900, mode, seed: 7 });
  const res = BT.runAll(m, {});
  console.log("\n" + mode.toUpperCase() + "  (25 stocks × 900 bars)");
  res.forEach((r, k) => {
    const s = R.stats(r.trades);
    if (!s.n) { console.log("  " + String(k + 1).padStart(2) + " " + BT.STRATS[k].name.padEnd(32) + " 0 trades"); if (mode === "regimes") { /* ok but note */ } return; }
    const nan = [s.winRate, s.expectancy, s.avgWin, s.avgLoss, s.maxDD].some(x => !isFinite(x));
    if (nan) { bad++; console.log("NaN in", BT.STRATS[k].name); }
    const oos = R.stats(r.outSample), ins = R.stats(r.inSample);
    console.log("  " + String(k + 1).padStart(2) + " " + BT.STRATS[k].name.padEnd(32) + String(s.n).padStart(5) + " trades  win " + (s.winRate * 100).toFixed(0).padStart(3) + "%  exp " + s.expectancy.toFixed(2).padStart(6) + "R  PF " + (s.pf === Infinity ? "inf" : s.pf.toFixed(2)).padStart(4) + "  maxDD " + s.maxDD.toFixed(1).padStart(6) + "R  IS/OOS " + ins.n + "/" + oos.n);
  });
});
// CSV round trip
const m = BT.genMarket({ stocks: 2, bars: 300, mode: "regimes", seed: 3 });
let csv = "symbol,date,open,high,low,close,volume\n";
m.stocks.forEach(s => s.c.forEach((_, i) => { csv += [s.sym, "2020-" + String(i).padStart(4, "0"), s.o[i], s.h[i], s.l[i], s.c[i], s.v[i]].join(",") + "\n"; }));
const parsed = BT.parseCSV(csv);
console.log("\nCSV parsed stocks:", parsed.stocks.length, "bars:", parsed.stocks[0].c.length);
const rr = BT.run(parsed, 0, {});
console.log("CSV run trades:", rr.trades.length);
console.log(bad ? bad + " problem(s)" : "BACKTEST ENGINE OK");
process.exit(bad ? 1 : 0);
