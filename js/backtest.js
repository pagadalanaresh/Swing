/* Backtest simulator engine (pure functions; runs in the browser or Node).
   It runs the book's 10 example strategies with FROZEN rules on (a) synthetic OHLCV data generated in the
   browser or (b) OHLCV data the learner supplies as CSV. Results are educational: synthetic data proves nothing
   about real markets, and even real-data results are not predictions. Long, cash-equity trades only. */
(function (root) {
  "use strict";
  var BT = {};

  /* ---------- random helpers ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { var u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  /* ---------- indicators ---------- */
  function ema(a, p) { var k = 2 / (p + 1), o = [], e = a[0]; for (var i = 0; i < a.length; i++) { e = i === 0 ? a[0] : a[i] * k + e * (1 - k); o.push(e); } return o; }
  function sma(a, p) { var o = [], s = 0; for (var i = 0; i < a.length; i++) { s += a[i]; if (i >= p) s -= a[i - p]; o.push(i >= p - 1 ? s / p : a[i]); } return o; }
  function atr(h, l, c, p) {
    var o = [], a = null;
    for (var i = 0; i < c.length; i++) {
      var tr = i === 0 ? h[i] - l[i] : Math.max(h[i] - l[i], Math.abs(h[i] - c[i - 1]), Math.abs(l[i] - c[i - 1]));
      a = i === 0 ? tr : (a * (p - 1) + tr) / p; o.push(a);
    }
    return o;
  }
  function hiPrev(a, i, n) { var m = -Infinity; for (var j = Math.max(0, i - n); j < i; j++) if (a[j] > m) m = a[j]; return m; }   // highest of the n bars BEFORE i
  function hiIn(a, i, n) { var m = -Infinity; for (var j = Math.max(0, i - n + 1); j <= i; j++) if (a[j] > m) m = a[j]; return m; }  // highest of n bars ending at i
  function loIn(a, i, n) { var m = Infinity; for (var j = Math.max(0, i - n + 1); j <= i; j++) if (a[j] < m) m = a[j]; return m; }

  function prep(d, bm) {
    d.n = d.c.length;
    d.ema20 = ema(d.c, 20); d.ema50 = ema(d.c, 50); d.atr = atr(d.h, d.l, d.c, 14); d.vavg = sma(d.v, 20);
    d.bm = bm || null;
    return d;
  }
  function retN(a, i, n) { return i >= n && a[i - n] > 0 ? a[i] / a[i - n] - 1 : 0; }

  /* ---------- the 10 strategies (rules frozen; see "rules" text shown to the learner) ---------- */
  function touchesNear(arr, from, to, level, tol, gap, useLow) {
    var cnt = 0, last = -99;
    for (var j = from; j <= to; j++) {
      var near = useLow ? arr[j] <= level * (1 + tol) && arr[j] >= level * (1 - tol * 2) : arr[j] >= level * (1 - tol);
      if (near && j - last >= gap) { cnt++; last = j; }
    }
    return cnt;
  }
  var STRATS = [
    {
      name: "20 EMA Pullback", warm: 60,
      rules: ["Uptrend: close > 50 EMA, 20 EMA > 50 EMA, 50 EMA rising over 5 days.", "Structure: lowest low of the last 10 days is above the lowest low of the 20 days before that (higher-low).", "Pullback: within the last 3 days a low came within 0.35 ATR of the 20 EMA.", "Confirmation: close > yesterday’s high, close > open, close > 20 EMA.", "Entry: next day’s open. Stop: lowest low of last 5 days − 0.25 ATR."],
      sig: function (d, i) {
        var c = d.c, l = d.l, e20 = d.ema20, e50 = d.ema50, a = d.atr[i];
        if (!(c[i] > e50[i] && e20[i] > e50[i] && e50[i] > e50[i - 5])) return null;
        if (loIn(l, i, 10) < loIn(l, i - 10, 20)) return null;
        var touched = false; for (var j = i - 2; j <= i; j++) if (l[j] <= e20[j] + 0.35 * a) touched = true;
        if (!touched) return null;
        if (!(c[i] > d.h[i - 1] && c[i] > d.o[i] && c[i] > e20[i])) return null;
        return { stop: loIn(l, i, 5) - 0.25 * a };
      }
    },
    {
      name: "20/50 EMA Trend Pullback", warm: 60,
      rules: ["Trend: 20 EMA > 50 EMA, both rising over 5 days, close > 50 EMA.", "Pullback: in the last 5 days a low reached the 20 EMA but stayed above 50 EMA − 0.5 ATR.", "Confirmation: close > 20 EMA, close > yesterday’s high, close > open.", "Entry: next open. Stop: lowest low of last 10 days − 0.25 ATR."],
      sig: function (d, i) {
        var c = d.c, l = d.l, e20 = d.ema20, e50 = d.ema50, a = d.atr[i];
        if (!(e20[i] > e50[i] && e20[i] > e20[i - 5] && e50[i] > e50[i - 5] && c[i] > e50[i])) return null;
        var ok = false; for (var j = i - 4; j <= i; j++) if (l[j] <= e20[j] && l[j] >= e50[j] - 0.5 * a) ok = true;
        if (!ok) return null;
        if (!(c[i] > e20[i] && c[i] > d.h[i - 1] && c[i] > d.o[i])) return null;
        return { stop: loIn(l, i, 10) - 0.25 * a };
      }
    },
    {
      name: "Breakout With Volume", warm: 60,
      rules: ["Trend: close > 50 EMA and 20 EMA > 50 EMA.", "Breakout: close ≥ highest high of the previous 20 days.", "Volume: today’s volume > 1.5 × its 20-day average.", "Strong close: close in the top 40% of the day’s range.", "Entry: next open. Stop: higher of (lowest low of 10 days − 0.25 ATR) and (close − 3 ATR)."],
      sig: function (d, i) {
        var c = d.c, a = d.atr[i];
        if (!(c[i] > d.ema50[i] && d.ema20[i] > d.ema50[i])) return null;
        if (!(c[i] >= hiPrev(d.h, i, 20))) return null;
        if (!(d.v[i] > 1.5 * d.vavg[i])) return null;
        var rg = d.h[i] - d.l[i]; if (!(rg > 0 && (c[i] - d.l[i]) / rg >= 0.6)) return null;
        return { stop: Math.max(loIn(d.l, i, 10) - 0.25 * a, c[i] - 3 * a) };
      }
    },
    {
      name: "Breakout and Retest", warm: 60,
      rules: ["Breakout (3–12 days ago): close > highest high of the 20 days before it, on volume > 1.2 × average.", "Retest (today): low within −3%/+1% of the broken level, then close above the level.", "Confirmation: close > open and close > yesterday’s high; no close below 98% of the level in between.", "Entry: next open. Stop: lowest low of last 3 days − 0.25 ATR."],
      sig: function (d, i) {
        var c = d.c, a = d.atr[i];
        for (var b = i - 12; b <= i - 3; b++) {
          if (b < 25) continue;
          var lv = hiPrev(d.h, b, 20);
          if (!(c[b] > lv && d.v[b] > 1.2 * d.vavg[b])) continue;
          var broke = false; for (var k = b + 1; k < i; k++) if (c[k] < lv * 0.98) broke = true;
          if (broke) continue;
          if (d.l[i] <= lv * 1.01 && d.l[i] >= lv * 0.97 && c[i] > lv && c[i] > d.o[i] && c[i] > d.h[i - 1]) return { stop: loIn(d.l, i, 3) - 0.25 * a };
        }
        return null;
      }
    },
    {
      name: "Support Bounce", warm: 70,
      rules: ["Support = lowest low of the days 6–60 ago; it needs ≥ 2 separate touches (within 1.5%, ≥ 5 days apart).", "Today: low within the support zone (no more than 3% below it) and close above support.", "Trend filter: 50 EMA not more than 2% below its level 10 days ago.", "Confirmation: close > open and close > yesterday’s high.", "Entry: next open. Stop: lower of today’s/3-day low and support, − 0.25 ATR."],
      sig: function (d, i) {
        var l = d.l, c = d.c, a = d.atr[i], sup = loIn(l, i - 6, 55);
        if (!isFinite(sup)) return null;
        if (touchesNear(l, i - 60, i - 6, sup, 0.015, 5, true) < 2) return null;
        if (!(l[i] <= sup * 1.015 && l[i] >= sup * 0.97 && c[i] > sup)) return null;
        if (d.ema50[i] < d.ema50[i - 10] * 0.98) return null;
        if (!(c[i] > d.o[i] && c[i] > d.h[i - 1])) return null;
        return { stop: Math.min(loIn(l, i, 3), sup) - 0.25 * a };
      }
    },
    {
      name: "Resistance Breakout", warm: 60,
      rules: ["Resistance = highest high of the previous 30 days, tested ≥ 2 separate times (within 1.5%).", "Consolidation: the previous 10 days’ range is under 10% of price.", "Breakout: close > resistance, volume > its 20-day average.", "Entry: next open. Stop: lowest low of last 10 days − 0.25 ATR."],
      sig: function (d, i) {
        var h = d.h, c = d.c, a = d.atr[i], res = hiPrev(h, i, 30);
        if (touchesNear(h, i - 30, i - 1, res, 0.015, 4, false) < 2) return null;
        if (!((hiIn(h, i - 1, 10) - loIn(d.l, i - 1, 10)) / c[i] < 0.10)) return null;
        if (!(c[i] > res && d.v[i] > d.vavg[i])) return null;
        return { stop: loIn(d.l, i, 10) - 0.25 * a };
      }
    },
    {
      name: "Relative Strength Breakout", warm: 70,
      rules: ["Relative strength: stock’s 60-day return beats the benchmark’s 60-day return by more than 5 percentage points.", "Trend: close > 50 EMA.", "Breakout: close ≥ highest high of the previous 20 days, volume > 1.2 × average.", "Entry: next open. Stop: lowest low of last 10 days − 0.25 ATR."],
      sig: function (d, i) {
        if (!d.bm) return null;
        var c = d.c, a = d.atr[i];
        if (!(retN(c, i, 60) - retN(d.bm, i, 60) > 0.05)) return null;
        if (!(c[i] > d.ema50[i] && c[i] >= hiPrev(d.h, i, 20) && d.v[i] > 1.2 * d.vavg[i])) return null;
        return { stop: loIn(d.l, i, 10) - 0.25 * a };
      }
    },
    {
      name: "52-Week High Momentum", warm: 260,
      rules: ["Needs 252+ days of history.", "Location: close within 5% of the highest high of the previous 252 days.", "Consolidation: the previous 10 days’ range is under 9% of price.", "Relative strength: 60-day return beats the benchmark’s.", "Trend: close > 50 EMA. Trigger: close > highest high of the previous 10 days.", "Entry: next open. Stop: lowest low of last 10 days − 0.25 ATR."],
      sig: function (d, i) {
        var c = d.c, a = d.atr[i], hh = hiPrev(d.h, i, 252);
        if (!(c[i] >= 0.95 * hh && c[i] > d.ema50[i])) return null;
        if (!((hiIn(d.h, i - 1, 10) - loIn(d.l, i - 1, 10)) / c[i] < 0.09)) return null;
        if (d.bm && !(retN(c, i, 60) > retN(d.bm, i, 60))) return null;
        if (!(c[i] > hiPrev(d.h, i, 10))) return null;
        return { stop: loIn(d.l, i, 10) - 0.25 * a };
      }
    },
    {
      name: "Volatility Contraction Breakout", warm: 70,
      rules: ["Three consecutive 6-day price ranges each smaller than the one before (range ÷ price).", "The latest range is under 60% of the oldest range.", "Trend: close > 50 EMA.", "Trigger: close > highest high of the last 6 days, volume > its 20-day average.", "Entry: next open. Stop: lowest low of the last 6 days − 0.25 ATR."],
      sig: function (d, i) {
        var c = d.c, a = d.atr[i];
        function rg(end) { return (hiIn(d.h, end, 6) - loIn(d.l, end, 6)) / c[end]; }
        var r0 = rg(i - 1), r1 = rg(i - 7), r2 = rg(i - 13);
        if (!(r2 > r1 && r1 > r0 && r0 < 0.6 * r2)) return null;
        if (!(c[i] > d.ema50[i] && c[i] > hiIn(d.h, i - 1, 6) && d.v[i] > d.vavg[i])) return null;
        return { stop: loIn(d.l, i - 1, 6) - 0.25 * a };
      }
    },
    {
      name: "MA + Support Confluence", warm: 80,
      rules: ["Uptrend: close > 50 EMA, 20 EMA > 50 EMA, 50 EMA rising over 5 days.", "Support zone = highest high of the days 15–60 ago (old resistance).", "Confluence: the 20 EMA is within 2% of that zone.", "Pullback: today’s low is at or below 20 EMA + 0.5%.", "Confirmation: close > open and close > yesterday’s high.", "Entry: next open. Stop: lower of 3-day low and the zone, − 0.25 ATR."],
      sig: function (d, i) {
        var c = d.c, a = d.atr[i], e20 = d.ema20[i];
        if (!(c[i] > d.ema50[i] && e20 > d.ema50[i] && d.ema50[i] > d.ema50[i - 5])) return null;
        var zone = hiIn(d.h, i - 15, 45);
        if (!(Math.abs(e20 - zone) / zone < 0.02)) return null;
        if (!(d.l[i] <= e20 * 1.005)) return null;
        if (!(c[i] > d.o[i] && c[i] > d.h[i - 1])) return null;
        return { stop: Math.min(loIn(d.l, i, 3), zone) - 0.25 * a };
      }
    }
  ];
  BT.STRATS = STRATS;

  /* ---------- synthetic market generator ---------- */
  // mode: "random" (no pattern: i.i.d. returns), "regimes" (trending & ranging stretches), "choppy" (mean-reverting noise)
  BT.genMarket = function (o) {
    var nS = o.stocks || 20, bars = o.bars || 700, mode = o.mode || "regimes", r = rng(o.seed || 1), sig = 0.009;
    var rb = [], reg = mode === "random" || mode === "choppy" ? null : [], i, j;
    var cursor = 0, mu = 0;
    for (i = 0; i < bars; i++) {
      if (mode === "regimes" && i === cursor) { var pick = r(); mu = pick < 0.45 ? 0.0007 : pick < 0.75 ? 0 : -0.0006; cursor = i + 50 + Math.floor(r() * 120); }
      var ret = (mode === "regimes" ? mu : 0.0002) + sig * gauss(r);
      if (mode === "choppy" && i > 0) ret = -0.35 * rb[i - 1] + sig * gauss(r);
      rb.push(ret);
    }
    var bmClose = [1000]; for (i = 1; i < bars; i++) bmClose.push(bmClose[i - 1] * (1 + rb[i]));
    var stocks = [];
    for (j = 0; j < nS; j++) {
      var beta = 0.6 + r() * 0.9, idio = 0.010 + r() * 0.010, price = 100 + r() * 1400, seg = 0, smu = 0;
      var d = { sym: "SYN" + String(j + 1).padStart(2, "0"), o: [], h: [], l: [], c: [], v: [], dates: [] };
      var prevC = price, prevRet = 0, vbase = 200000 + r() * 800000;
      for (i = 0; i < bars; i++) {
        if (mode === "regimes" && i === seg) { var p = r(); smu = p < 0.35 ? 0.0016 : p < 0.7 ? 0 : -0.0012; seg = i + 30 + Math.floor(r() * 90); }
        var rr = beta * rb[i] + (mode === "regimes" ? smu : 0) + idio * gauss(r);
        if (mode === "choppy") rr = beta * rb[i] - 0.3 * prevRet + idio * gauss(r);
        rr = Math.max(-0.09, Math.min(0.09, rr)); prevRet = rr;
        var gap = 0.003 * gauss(r), op = prevC * (1 + gap), cl = prevC * (1 + rr);
        var hi = Math.max(op, cl) * (1 + Math.abs(gauss(r)) * 0.006), lo = Math.min(op, cl) * (1 - Math.abs(gauss(r)) * 0.006);
        var vol = vbase * (0.7 + r() * 0.6 + 20 * Math.abs(rr)) * (r() < 0.05 ? 1.8 + r() * 1.5 : 1);
        d.o.push(op); d.h.push(hi); d.l.push(lo); d.c.push(cl); d.v.push(Math.round(vol)); d.dates.push("D" + (i + 1)); prevC = cl;
      }
      stocks.push(d);
    }
    return { stocks: stocks, bench: bmClose, synthetic: true, mode: mode, bars: bars };
  };

  /* ---------- CSV import ---------- */
  function splitLine(l, sep) { var out = [], cur = "", q = false; for (var i = 0; i < l.length; i++) { var ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === sep) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out; }
  function num(s) { var x = parseFloat(String(s == null ? "" : s).replace(/[,₹\s]/g, "")); return isFinite(x) ? x : NaN; }
  // returns {stocks:[{sym,dates,o,h,l,c,v}]} ; text may hold one stock (no symbol column) or many (symbol column)
  BT.parseCSV = function (text, defaultSym) {
    var lines = String(text).replace(/\r/g, "").split("\n").filter(function (x) { return x.trim(); });
    if (lines.length < 3) throw new Error("The CSV needs a header row and at least 2 data rows.");
    var sep = lines[0].indexOf("\t") > -1 ? "\t" : lines[0].indexOf(";") > -1 && lines[0].indexOf(",") < 0 ? ";" : ",";
    var head = splitLine(lines[0], sep).map(function (h) { return h.trim().toLowerCase().replace(/[^a-z]/g, ""); });
    function col(names) { for (var k = 0; k < names.length; k++) { var ix = head.indexOf(names[k]); if (ix > -1) return ix; } return -1; }
    var ci = { sym: col(["symbol", "ticker", "name", "series"]), date: col(["date", "timestamp", "time"]), o: col(["open"]), h: col(["high"]), l: col(["low"]), c: col(["close", "ltp", "last"]), v: col(["volume", "vol", "totaltradedquantity", "ttlqty"]) };
    if (ci.o < 0 || ci.h < 0 || ci.l < 0 || ci.c < 0) throw new Error("Columns needed: date, open, high, low, close (volume optional; symbol optional).");
    var map = {}, order = [];
    for (var i = 1; i < lines.length; i++) {
      var p = splitLine(lines[i], sep), sym = ci.sym > -1 ? (p[ci.sym] || "").trim() : (defaultSym || "STOCK");
      var o = num(p[ci.o]), h = num(p[ci.h]), l = num(p[ci.l]), c = num(p[ci.c]);
      if (!(o > 0 && h > 0 && l > 0 && c > 0)) continue;
      var v = ci.v > -1 ? num(p[ci.v]) : 1; if (!isFinite(v)) v = 1;
      if (!map[sym]) { map[sym] = { sym: sym, rows: [] }; order.push(sym); }
      map[sym].rows.push({ date: ci.date > -1 ? (p[ci.date] || "").trim() : "", o: o, h: h, l: l, c: c, v: v });
    }
    var stocks = order.map(function (s) {
      var rows = map[s].rows; if (ci.date > -1 && rows.length > 1) { var asc = rows[0].date <= rows[rows.length - 1].date; if (!asc) rows.reverse(); }
      return { sym: s, dates: rows.map(function (x) { return x.date || ""; }), o: rows.map(function (x) { return x.o; }), h: rows.map(function (x) { return x.h; }), l: rows.map(function (x) { return x.l; }), c: rows.map(function (x) { return x.c; }), v: rows.map(function (x) { return x.v; }) };
    }).filter(function (s) { return s.c.length >= 80; });
    if (!stocks.length) throw new Error("No stock had 80+ valid daily rows.");
    return { stocks: stocks };
  };
  // benchmark file: date, close (or any csv with close)
  BT.parseBench = function (text) { var r = BT.parseCSV(text.replace(/^([^\n]*)/, function (h) { return h; }), "BENCH"); return r.stocks[0]; };

  /* ---------- benchmark alignment ---------- */
  function buildBench(market, benchStock) {
    var stocks = market.stocks;
    if (market.bench && market.bench.length) { stocks.forEach(function (s) { s.benchArr = market.bench.slice(0, s.c.length); }); return; }
    var look = {}, dates = [];
    var src = benchStock ? [benchStock] : stocks;
    if (benchStock) { benchStock.dates.forEach(function (dt, k) { look[dt] = benchStock.c[k]; }); dates = benchStock.dates.slice(); }
    else {
      var rets = {}; src.forEach(function (s) { for (var k = 1; k < s.c.length; k++) { var dt = s.dates[k]; (rets[dt] = rets[dt] || []).push(s.c[k] / s.c[k - 1] - 1); } });
      dates = Object.keys(rets).sort(); var lvl = 1000; dates.forEach(function (dt) { var a = rets[dt]; lvl *= 1 + a.reduce(function (x, y) { return x + y; }, 0) / a.length; look[dt] = lvl; });
    }
    stocks.forEach(function (s) { var last = null; s.benchArr = s.dates.map(function (dt) { if (look[dt] != null) last = look[dt]; return last == null ? 1000 : last; }); });
  }

  /* ---------- simulation ---------- */
  BT.defaults = { capital: 1000000, riskPct: 1, targetR: 2, trailATR: 0, maxHold: 25, costPct: 0.1, slipPct: 0.1, split: 70 };
  function regimeOf(bm, ema50b, i) { if (i < 55) return "Sideways"; var up = bm[i] > ema50b[i] && ema50b[i] > ema50b[i - 5], dn = bm[i] < ema50b[i] && ema50b[i] < ema50b[i - 5]; return up ? "Bullish" : dn ? "Bearish" : "Sideways"; }
  function simulate(d, strat, P) {
    var trades = [], n = d.n, pos = null, pending = null, slip = P.slipPct / 100, i;
    var bmE = d.bm ? ema(d.bm, 50) : null;
    for (i = Math.max(strat.warm, 2); i < n; i++) {
      if (pending) {
        var entry = d.o[i] * (1 + slip), stop = pending.stop, risk = entry - stop;
        pending = null;
        if (risk > 0 && risk / entry >= 0.003 && risk / entry <= 0.15) {
          var qty = Math.floor(P.capital * P.riskPct / 100 / risk); if (qty * entry > P.capital) qty = Math.floor(P.capital / entry);
          if (qty >= 1) pos = { ei: i, entry: entry, stop: stop, risk: risk, target: P.targetR > 0 ? entry + risk * P.targetR : Infinity, qty: qty, reg: bmE ? regimeOf(d.bm, bmE, i - 1) : "Sideways" };
        }
      }
      if (pos) {
        var ex = null;
        if (d.o[i] <= pos.stop) ex = d.o[i] * (1 - slip);
        else if (d.l[i] <= pos.stop) ex = pos.stop * (1 - slip);
        else if (d.h[i] >= pos.target) ex = pos.target;
        else if (i - pos.ei >= P.maxHold) ex = d.c[i] * (1 - slip);
        else if (i === n - 1) ex = d.c[i];
        if (ex != null) {
          trades.push({ sym: d.sym, date: d.dates[pos.ei] || "bar " + pos.ei, idx: pos.ei, entry: pos.entry, stop: pos.stop, exit: ex, qty: pos.qty, costs: (pos.entry + ex) * pos.qty * P.costPct / 100, days: i - pos.ei + 1, reg: pos.reg });
          pos = null; continue;
        }
        if (P.trailATR > 0) { var ns = d.c[i] - P.trailATR * d.atr[i]; if (ns > pos.stop) pos.stop = ns; }
      } else if (i < n - 1) {
        var s = strat.sig(d, i); if (s && isFinite(s.stop)) pending = { stop: s.stop };
      }
    }
    return trades;
  }

  BT.run = function (market, stratIdx, params, benchStock) {
    var P = Object.assign({}, BT.defaults, params || {});
    if (!market.stocks[0].benchArr) buildBench(market, benchStock);
    var strat = STRATS[stratIdx], all = [];
    market.stocks.forEach(function (s) {
      var d = prep({ sym: s.sym, dates: s.dates, o: s.o, h: s.h, l: s.l, c: s.c, v: s.v }, s.benchArr);
      simulate(d, strat, P).forEach(function (t) { t.strat = strat.name; all.push(t); });
    });
    all.sort(function (a, b) { return a.idx - b.idx || (a.sym < b.sym ? -1 : 1); });
    var maxBars = Math.max.apply(null, market.stocks.map(function (s) { return s.c.length; })), cut = Math.floor(maxBars * P.split / 100);
    return { trades: all, inSample: all.filter(function (t) { return t.idx < cut; }), outSample: all.filter(function (t) { return t.idx >= cut; }), cut: cut, bars: maxBars, params: P, strat: strat };
  };
  BT.runAll = function (market, params, benchStock) { return STRATS.map(function (s, k) { return BT.run(market, k, params, benchStock); }); };

  root.BookBT = BT;
  if (typeof module !== "undefined") module.exports = BT;
})(typeof window !== "undefined" ? window : globalThis);
