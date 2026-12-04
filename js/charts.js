/* Swing Book chart engine — pure functions, no DOM needed (testable in Node).
   All prices are SYNTHETIC / HYPOTHETICAL and generated from waypoint "paths". */
(function (root) {
  "use strict";
  var PRESETS = {};

  function def(id, o) { PRESETS[id] = o; }

  /* ---------- math helpers ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function interp(path, i) {
    if (i <= path[0][0]) return path[0][1];
    for (var k = 1; k < path.length; k++) {
      if (i <= path[k][0]) {
        var a = path[k - 1], b = path[k];
        return a[1] + (b[1] - a[1]) * (i - a[0]) / ((b[0] - a[0]) || 1);
      }
    }
    return path[path.length - 1][1];
  }
  function emaArr(arr, p) {
    var k = 2 / (p + 1), out = [], e = arr[0];
    for (var i = 0; i < arr.length; i++) { e = i === 0 ? arr[0] : arr[i] * k + e * (1 - k); out.push(e); }
    return out;
  }
  function smaArr(arr, p) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      if (i < p - 1) { out.push(null); continue; }
      var s = 0; for (var j = i - p + 1; j <= i; j++) s += arr[j];
      out.push(s / p);
    }
    return out;
  }
  function rsiArr(c, p) {
    p = p || 14; var out = [], g = 0, l = 0;
    for (var i = 0; i < c.length; i++) {
      if (i === 0) { out.push(null); continue; }
      var ch = c[i] - c[i - 1], up = Math.max(ch, 0), dn = Math.max(-ch, 0);
      if (i <= p) {
        g += up; l += dn;
        if (i === p) { g /= p; l /= p; out.push(l === 0 ? 100 : 100 - 100 / (1 + g / l)); } else out.push(null);
      } else {
        g = (g * (p - 1) + up) / p; l = (l * (p - 1) + dn) / p;
        out.push(l === 0 ? 100 : 100 - 100 / (1 + g / l));
      }
    }
    return out;
  }
  function atrArr(cs, p) {
    p = p || 14; var tr = [], out = [];
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i], pc = i ? cs[i - 1].c : c.o;
      tr.push(Math.max(c.h - c.l, Math.abs(c.h - pc), Math.abs(c.l - pc)));
    }
    var a = null;
    for (i = 0; i < tr.length; i++) {
      if (i < p - 1) { out.push(null); continue; }
      if (i === p - 1) { var s = 0; for (var j = 0; j < p; j++) s += tr[j]; a = s / p; }
      else a = (a * (p - 1) + tr[i]) / p;
      out.push(a);
    }
    return out;
  }

  /* ---------- build candles + series from a preset ---------- */
  function build(p) {
    var cs = [], r = rng(p.seed || 7), i;
    if (p.c) {
      p.c.forEach(function (a) { cs.push({ o: a[0], h: a[1], l: a[2], c: a[3] }); });
    } else {
      var n = p.n, noise = p.noise == null ? 1 : p.noise, wick = p.wick == null ? 1.2 : p.wick;
      var prev = interp(p.path, 0);
      for (i = 0; i < n; i++) {
        var nz = p.nz ? interp(p.nz, i) : noise;
        var base = interp(p.path, i);
        var o, h, l, c;
        if (p.set && p.set[i]) {
          var s = p.set[i];
          o = base + s[0]; h = base + s[1]; l = base + s[2]; c = base + s[3];
        } else {
          c = base + (r() - 0.5) * 2 * nz;
          o = i === 0 ? c - (r() - 0.5) * nz : prev;
          var ws = Math.max(0.5, nz);
          h = Math.max(o, c) + r() * wick * ws;
          l = Math.min(o, c) - r() * wick * ws;
        }
        cs.push({ o: o, h: h, l: l, c: c });
        prev = c;
      }
    }
    var closes = cs.map(function (x) { return x.c; });
    var S = {};
    (p.ema || []).forEach(function (k) { S["ema" + k] = emaArr(closes, k); });
    (p.sma || []).forEach(function (k) { S["sma" + k] = smaArr(closes, k); });
    if (p.bb) {
      var m = smaArr(closes, 20), u = [], lo = [];
      for (i = 0; i < closes.length; i++) {
        if (m[i] == null) { u.push(null); lo.push(null); continue; }
        var sd = 0; for (var j = i - 19; j <= i; j++) sd += Math.pow(closes[j] - m[i], 2);
        sd = Math.sqrt(sd / 20); u.push(m[i] + 2 * sd); lo.push(m[i] - 2 * sd);
      }
      S.bbu = u; S.bbm = m; S.bbl = lo;
    }
    var out = { cs: cs, S: S };
    if (p.vol) {
      var rr = rng((p.seed || 7) + 99), v = [], avgRange = 0;
      cs.forEach(function (x) { avgRange += (x.h - x.l); }); avgRange = (avgRange / cs.length) || 1;
      cs.forEach(function (x, k) {
        var mult = (p.vs && p.vs[k] != null) ? p.vs[k] : 1;
        if (p.vsr) p.vsr.forEach(function (q) { if (k >= q[0] && k <= q[1]) mult *= q[2]; });
        v.push(100 * (0.55 + rr() * 0.45 + Math.abs(x.c - x.o) / avgRange * 0.35) * mult);
      });
      out.vol = v; out.volAvg = smaArr(v, 20);
    }
    if (p.rsi) out.rsi = rsiArr(closes, 14);
    if (p.atr) out.atr = atrArr(cs, 14);
    if (p.macd) {
      var e12 = emaArr(closes, 12), e26 = emaArr(closes, 26), mc = [];
      for (i = 0; i < closes.length; i++) mc.push(e12[i] - e26[i]);
      var sg = emaArr(mc, 9), hist = mc.map(function (x, k) { return x - sg[k]; });
      out.macd = { line: mc, sig: sg, hist: hist };
    }
    return out;
  }

  /* ---------- rendering ---------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function col(k) { return "var(--c-" + (k || "x") + ")"; }
  function f(n) { return Math.round(n * 10) / 10; }
  function ref(cs, v) {
    if (typeof v === "number") return v;
    var m = /^([ohlc])(\d+)([+-]\d+(?:\.\d+)?)?$/.exec(v);
    if (!m) throw new Error("bad ref " + v);
    var c = cs[+m[2]];
    if (!c) throw new Error("candle index out of range in ref " + v);
    return c[m[1]] + (m[3] ? parseFloat(m[3]) : 0);
  }
  function niceStep(raw) {
    var e = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f0 = raw / e;
    var m = f0 < 1.5 ? 1 : f0 < 3 ? 2 : f0 < 7 ? 5 : 10;
    return m * e;
  }

  function render(idOrPreset, opt) {
    opt = opt || {};
    var id = typeof idOrPreset === "string" ? idOrPreset : null;
    var p = id ? PRESETS[id] : idOrPreset;
    if (!p) return '<div class="chart-missing">Chart not found: ' + esc(id) + "</div>";
    var d = build(p), cs = d.cs, n = cs.length;
    var W = 680, padL = 10, padR = 56, padT = 28;
    var mainH = p.h || (n <= 3 ? 250 : 270), paneH = 58, gap = 24;
    var panes = [];
    if (p.vol) panes.push("vol"); if (p.rsi) panes.push("rsi"); if (p.macd) panes.push("macd"); if (p.atr) panes.push("atr");
    var H = padT + mainH + panes.length * (paneH + gap) + 38;
    var plotW = W - padL - padR;
    var cw = Math.min(plotW / n, n <= 3 ? 90 : n <= 12 ? 44 : 38);
    var offX = padL + (plotW - cw * n) / 2;
    var X = function (i) { return offX + (i + 0.5) * cw; };
    var ann = p.ann || [];

    /* price range */
    var hi = -Infinity, lo = Infinity;
    cs.forEach(function (c) { hi = Math.max(hi, c.h); lo = Math.min(lo, c.l); });
    Object.keys(d.S).forEach(function (k) { d.S[k].forEach(function (v) { if (v != null) { hi = Math.max(hi, v); lo = Math.min(lo, v); } }); });
    ann.forEach(function (a) {
      try {
        if (a.t === "h" && a.y != null) { var y = ref(cs, a.y); hi = Math.max(hi, y); lo = Math.min(lo, y); }
        if (a.t === "z") { var y1 = ref(cs, a.y1), y2 = ref(cs, a.y2); hi = Math.max(hi, y1, y2); lo = Math.min(lo, y1, y2); }
      } catch (e) { /* surfaced in validate */ }
    });
    var span = (hi - lo) || 1;
    var hiP = hi + span * 0.16, loP = lo - span * 0.08;
    var Y = function (v) { return padT + (hiP - v) / (hiP - loP) * mainH; };

    var o = [];
    o.push('<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(p.alt || p.d || "Synthetic candlestick chart") + '" preserveAspectRatio="xMidYMid meet">');

    /* grid + ticks */
    var step = niceStep((hiP - loP) / 5), t0 = Math.ceil(loP / step) * step;
    for (var tv = t0; tv < hiP; tv += step) {
      o.push('<line class="grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + f(Y(tv)) + '" y2="' + f(Y(tv)) + '"/>');
      o.push('<text class="axis" x="' + (W - padR + 6) + '" y="' + f(Y(tv) + 3) + '">₹' + Math.round(tv) + "</text>");
    }

    /* zones + spans first (behind candles) */
    ann.forEach(function (a) {
      var g = "";
      if (a.t === "z") {
        var x1 = X(a.from == null ? 0 : a.from) - cw / 2, x2 = X(a.to == null ? n - 1 : a.to) + cw / 2;
        var ya = Y(ref(cs, a.y1)), yb = Y(ref(cs, a.y2));
        g += '<rect x="' + f(x1) + '" y="' + f(Math.min(ya, yb)) + '" width="' + f(x2 - x1) + '" height="' + f(Math.abs(ya - yb)) + '" style="fill:' + col(a.k) + ';stroke:' + col(a.k) + '" class="zone"/>';
        if (a.tx) g += '<text class="t a-txt" x="' + f(a.lx == null ? x1 + 6 : X(a.lx)) + '" y="' + f(a.lb ? Math.max(ya, yb) - 5 : Math.min(ya, yb) + 12) + '" style="fill:' + col(a.k) + '">' + esc(a.tx) + "</text>";
        o.push('<g class="a-ann">' + g + "</g>");
      }
      if (a.t === "s") {
        var sx1 = X(a.i) - cw / 2, sx2 = X(a.j) + cw / 2;
        g += '<rect x="' + f(sx1) + '" y="' + padT + '" width="' + f(sx2 - sx1) + '" height="' + mainH + '" style="fill:' + col(a.k) + '" class="span"/>';
        if (a.tx) g += '<text class="t a-txt" text-anchor="middle" x="' + f((sx1 + sx2) / 2) + '" y="' + (padT + 12) + '" style="fill:' + col(a.k) + '">' + esc(a.tx) + "</text>";
        o.push('<g class="a-ann">' + g + "</g>");
      }
    });

    /* overlays */
    var ovStyle = { ema20: ["b", ""], ema50: ["a", "7 4"], ema10: ["g", ""], sma20: ["v", ""], sma50: ["a", "7 4"], sma200: ["v", "2 4"], sma100: ["v", "2 4"], ema200: ["v", "2 4"], bbu: ["v", "5 3"], bbl: ["v", "5 3"], bbm: ["x", "2 3"] };
    Object.keys(d.S).forEach(function (k) {
      var st = ovStyle[k] || ["b", ""], pts = [];
      d.S[k].forEach(function (v, i) { if (v != null) pts.push(f(X(i)) + "," + f(Y(v))); });
      if (pts.length > 1) o.push('<polyline class="ov" points="' + pts.join(" ") + '" style="stroke:' + col(st[0]) + '" ' + (st[1] ? 'stroke-dasharray="' + st[1] + '"' : "") + "/>");
    });

    /* candles or line */
    if (p.style === "line") {
      var lp = cs.map(function (c, i) { return f(X(i)) + "," + f(Y(c.c)); });
      o.push('<polyline class="px" points="' + lp.join(" ") + '"/>');
    } else {
      var bw = Math.max(2, cw * 0.62);
      cs.forEach(function (c, i) {
        var up = c.c >= c.o, x = X(i), yt = Y(Math.max(c.o, c.c)), yb2 = Y(Math.min(c.o, c.c));
        var bh = Math.max(2, yb2 - yt), clr = up ? col("g") : col("r");
        o.push('<line x1="' + f(x) + '" x2="' + f(x) + '" y1="' + f(Y(c.h)) + '" y2="' + f(Y(c.l)) + '" style="stroke:' + clr + ';--i:' + i + '" class="wk cd"/>');
        o.push('<rect x="' + f(x - bw / 2) + '" y="' + f(yt) + '" width="' + f(bw) + '" height="' + f(bh) + '" rx="1" class="cd ' + (up ? "cup" : "cdn") + '" style="' + (up ? "" : "fill:" + clr + ";stroke:" + clr + ";") + "--i:" + i + '"/>');
      });
    }

    /* line + marker + text annotations (on top) */
    function txt(x, y, s, k, anchor, extra) {
      var w = s.length * 6.3, ax = anchor || "middle";
      if (ax === "middle") { x = Math.min(Math.max(x, w / 2 + 4), W - padR - w / 2 + 40); }
      return '<text class="t a-txt" text-anchor="' + ax + '" x="' + f(x) + '" y="' + f(y) + '" style="fill:' + col(k) + '"' + (extra || "") + ">" + esc(s) + "</text>";
    }
    ann.forEach(function (a) {
      var g = "", k = a.k || "x";
      if (a.t === "h") {
        var y = Y(ref(cs, a.y)), xa = a.from == null ? padL : X(a.from) - cw / 2, xb = a.to == null ? W - padR : X(a.to) + cw / 2;
        g += '<line x1="' + f(xa) + '" x2="' + f(xb) + '" y1="' + f(y) + '" y2="' + f(y) + '" class="hl" style="stroke:' + col(k) + '"' + (a.d === 0 ? "" : ' stroke-dasharray="7 5"') + "/>";
        if (a.tx) {
          if (a.lp === "l") g += txt(xa + 4 + (a.dx || 0), y - 5 + (a.dy || 0), a.tx, k, "start");
          else g += txt(xb - 4 + (a.dx || 0), y - 5 + (a.dy || 0), a.tx, k, "end");
        }
      } else if (a.t === "l") {
        var ax = X(a.a[0]), ay = Y(ref(cs, a.a[1] === "h" || a.a[1] === "l" || a.a[1] === "c" || a.a[1] === "o" ? a.a[1] + a.a[0] : a.a[1]));
        var bx = X(a.b[0]), by = Y(ref(cs, a.b[1] === "h" || a.b[1] === "l" || a.b[1] === "c" || a.b[1] === "o" ? a.b[1] + a.b[0] : a.b[1]));
        var ex = bx, ey = by;
        if (a.ext) { var ti = a.ext === true ? n - 1 : a.ext; ex = X(ti); ey = by + (by - ay) / (bx - ax || 1) * (ex - bx); }
        g += '<line x1="' + f(ax) + '" y1="' + f(ay) + '" x2="' + f(ex) + '" y2="' + f(ey) + '" class="tl' + (a.d ? "" : " draw") + '" ' + (a.d ? 'stroke-dasharray="6 4"' : 'pathLength="1"') + ' style="stroke:' + col(k) + '"/>';
        if (a.tx) g += txt(ex - 4 + (a.dx || 0), ey + (a.dy == null ? -8 : a.dy), a.tx, k, a.anchor || "end");
      } else if (a.t === "m") {
        var c = cs[a.i]; if (!c) return;
        var at = a.at || "h", v = c[at] , mx = X(a.i), my = Y(v);
        var pos = a.pos || (at === "l" ? "below" : "above");
        var shape = a.s || (pos === "below" ? "up" : "down");
        if (shape === "up") g += '<path class="mk" d="M' + f(mx) + "," + f(my + (pos === "below" ? 4 : -4)) + " l-5,9 h10 z\" style=\"fill:" + col(k) + '"/>';
        else if (shape === "down") g += '<path class="mk" d="M' + f(mx) + "," + f(my + (pos === "above" ? -4 : 4)) + " l-5,-9 h10 z\" style=\"fill:" + col(k) + '"/>';
        else g += '<circle class="mk" cx="' + f(mx) + '" cy="' + f(my) + '" r="4.5" style="fill:' + col(k) + '"/>';
        if (a.tx) {
          var ty = pos === "below" ? my + 26 : my - 17;
          g += txt(mx + (a.dx || 0), ty + (a.dy || 0), a.tx, k);
        }
      } else if (a.t === "t") {
        g += txt(X(a.i) + (a.dx || 0), Y(ref(cs, a.y)) + (a.dy || 0), a.tx, k, a.anchor || "start");
      } else if (a.t === "o") {
        var arr = d.S[a.s]; if (!arr || arr[a.i] == null) return;
        g += txt(X(a.i) + (a.dx || 0), Y(arr[a.i]) + (a.dy == null ? -8 : a.dy), a.tx, k, a.anchor || "middle");
      } else return;
      o.push('<g class="a-ann">' + g + "</g>");
    });

    /* panes */
    panes.forEach(function (name, pi) {
      var y0 = padT + mainH + gap + pi * (paneH + gap);
      var title = { vol: "Volume", rsi: "RSI (14)", macd: "MACD (12, 26, 9)", atr: "ATR (14)" }[name];
      o.push('<text class="axis ttl" x="' + padL + '" y="' + (y0 - 7) + '">' + title + "</text>");
      o.push('<rect class="pane" x="' + padL + '" y="' + y0 + '" width="' + plotW + '" height="' + paneH + '"/>');
      var PY, i;
      if (name === "vol") {
        var vm = Math.max.apply(null, d.vol) * 1.08;
        PY = function (v) { return y0 + paneH - v / vm * paneH; };
        d.vol.forEach(function (v, k) {
          var up = cs[k].c >= cs[k].o;
          o.push('<rect x="' + f(X(k) - cw * 0.3) + '" y="' + f(PY(v)) + '" width="' + f(cw * 0.6) + '" height="' + f(y0 + paneH - PY(v)) + '" style="fill:' + col(up ? "g" : "r") + '" class="vbar"/>');
        });
        var pts = []; d.volAvg.forEach(function (v, k) { if (v != null) pts.push(f(X(k)) + "," + f(PY(v))); });
        if (pts.length > 1) o.push('<polyline class="ov" points="' + pts.join(" ") + '" style="stroke:var(--c-x)" stroke-dasharray="4 3"/>');
        if (pts.length > 1) o.push('<text class="axis" x="' + (W - padR + 6) + '" y="' + (y0 + 10) + '">Avg (dashed)</text>');
      } else if (name === "rsi") {
        PY = function (v) { return y0 + paneH - v / 100 * paneH; };
        [70, 50, 30].forEach(function (lv) {
          o.push('<line class="grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + f(PY(lv)) + '" y2="' + f(PY(lv)) + '"/>');
          o.push('<text class="axis" x="' + (W - padR + 6) + '" y="' + f(PY(lv) + 3) + '">' + lv + "</text>");
        });
        var rp = []; d.rsi.forEach(function (v, k) { if (v != null) rp.push(f(X(k)) + "," + f(PY(v))); });
        if (rp.length > 1) o.push('<polyline class="ov" points="' + rp.join(" ") + '" style="stroke:var(--c-v)"/>');
      } else if (name === "macd") {
        var mx2 = 0; d.macd.line.concat(d.macd.sig, d.macd.hist).forEach(function (v) { mx2 = Math.max(mx2, Math.abs(v)); });
        mx2 = mx2 * 1.15 || 1;
        PY = function (v) { return y0 + paneH / 2 - v / mx2 * (paneH / 2); };
        o.push('<line class="grid" x1="' + padL + '" x2="' + (W - padR) + '" y1="' + f(PY(0)) + '" y2="' + f(PY(0)) + '"/>');
        d.macd.hist.forEach(function (v, k) {
          o.push('<rect x="' + f(X(k) - cw * 0.3) + '" y="' + f(Math.min(PY(v), PY(0))) + '" width="' + f(cw * 0.6) + '" height="' + f(Math.abs(PY(v) - PY(0))) + '" style="fill:' + col(v >= 0 ? "g" : "r") + '" class="vbar"/>');
        });
        var l1 = [], l2 = [];
        d.macd.line.forEach(function (v, k) { l1.push(f(X(k)) + "," + f(PY(v))); l2.push(f(X(k)) + "," + f(PY(d.macd.sig[k]))); });
        o.push('<polyline class="ov" points="' + l1.join(" ") + '" style="stroke:var(--c-b)"/>');
        o.push('<polyline class="ov" points="' + l2.join(" ") + '" style="stroke:var(--c-a)" stroke-dasharray="6 3"/>');
        o.push('<text class="axis" x="' + (W - padR + 6) + '" y="' + (y0 + 10) + '">MACD (solid)</text>');
        o.push('<text class="axis" x="' + (W - padR + 6) + '" y="' + (y0 + 22) + '">Signal (dashed)</text>');
      } else if (name === "atr") {
        var av = d.atr.filter(function (v) { return v != null; });
        var amax = Math.max.apply(null, av) * 1.15, amin = Math.min.apply(null, av) * 0.85;
        PY = function (v) { return y0 + paneH - (v - amin) / ((amax - amin) || 1) * paneH; };
        var ap = []; d.atr.forEach(function (v, k) { if (v != null) ap.push(f(X(k)) + "," + f(PY(v))); });
        if (ap.length > 1) o.push('<polyline class="ov" points="' + ap.join(" ") + '" style="stroke:var(--c-a)"/>');
        if (av.length) o.push('<text class="axis" x="' + (W - padR + 6) + '" y="' + (y0 + 12) + '">' + av[av.length - 1].toFixed(1) + "</text>");
      }
    });

    /* legend + synthetic note */
    var ly = H - 12, lx = padL;
    if (p.style === "line") { o.push('<line x1="' + lx + '" x2="' + (lx + 16) + '" y1="' + (ly - 3) + '" y2="' + (ly - 3) + '" class="px"/><text class="axis" x="' + (lx + 20) + '" y="' + ly + '">Closing price</text>'); lx += 100; }
    else {
      o.push('<rect x="' + lx + '" y="' + (ly - 10) + '" width="9" height="11" class="cup"/><text class="axis" x="' + (lx + 13) + '" y="' + ly + '">Up candle</text>'); lx += 76;
      o.push('<rect x="' + lx + '" y="' + (ly - 10) + '" width="9" height="11" style="fill:var(--c-r);stroke:var(--c-r)"/><text class="axis" x="' + (lx + 13) + '" y="' + ly + '">Down candle</text>'); lx += 90;
    }
    Object.keys(d.S).forEach(function (k) {
      var st = ovStyle[k] || ["b", ""], nm = k.replace("ema", "EMA ").replace("sma", "SMA ").replace("bbu", "Upper band").replace("bbl", "Lower band").replace("bbm", "Middle band");
      o.push('<line x1="' + lx + '" x2="' + (lx + 16) + '" y1="' + (ly - 3) + '" y2="' + (ly - 3) + '" class="ov" style="stroke:' + col(st[0]) + '"' + (st[1] ? ' stroke-dasharray="' + st[1] + '"' : "") + '/><text class="axis" x="' + (lx + 20) + '" y="' + ly + '">' + nm + "</text>");
      lx += 22 + nm.length * 6;
    });
    o.push('<text class="axis" text-anchor="end" x="' + (W - 6) + '" y="' + ly + '">Hypothetical · synthetic data</text>');
    o.push("</svg>");
    return o.join("");
  }

  /* ---------- non-candle visuals ---------- */
  function equity(rs, opt) {
    opt = opt || {};
    var W = 680, H = 250, pl = 44, pr = 16, pt = 20, ph = 150, pw = W - pl - pr;
    var eq = [0], peak = 0, dd = [0], maxdd = 0;
    rs.forEach(function (r) { var v = eq[eq.length - 1] + r; eq.push(v); peak = Math.max(peak, v); dd.push(v - peak); maxdd = Math.min(maxdd, v - peak); });
    var hi = Math.max.apply(null, eq), lo = Math.min.apply(null, eq.concat(maxdd, 0)), sp = (hi - lo) || 1;
    var X = function (i) { return pl + i / (eq.length - 1 || 1) * pw; }, Y = function (v) { return pt + (hi - v) / sp * ph; };
    var o = ['<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Equity curve in R multiples">'];
    o.push('<line class="grid" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + f(Y(0)) + '" y2="' + f(Y(0)) + '"/><text class="axis" x="6" y="' + f(Y(0) + 3) + '">0R</text>');
    o.push('<text class="axis" x="6" y="' + f(Y(hi) + 3) + '">' + f(hi) + "R</text>");
    var area = "M" + f(X(0)) + "," + f(Y(0)); var pts = [];
    eq.forEach(function (v, i) { pts.push(f(X(i)) + "," + f(Y(v))); });
    // drawdown shading: between running peak and equity
    var pk = 0, top = [], bot = [];
    eq.forEach(function (v, i) { pk = Math.max(pk, v); top.push(f(X(i)) + "," + f(Y(pk))); bot.push(f(X(i)) + "," + f(Y(v))); });
    o.push('<polygon points="' + top.join(" ") + " " + bot.reverse().join(" ") + '" style="fill:var(--c-r)" class="ddfill"/>');
    o.push('<polyline class="ov" points="' + pts.join(" ") + '" style="stroke:var(--c-b);stroke-width:2.4"/>');
    if (rs.length <= 80) rs.forEach(function (r, i) { o.push('<circle cx="' + f(X(i + 1)) + '" cy="' + f(Y(eq[i + 1])) + '" r="3" style="fill:' + col(r >= 0 ? "g" : "r") + '"/>'); });
    o.push('<text class="axis" x="' + pl + '" y="' + (H - 58) + '">Trade 1 → Trade ' + rs.length + "  (blue = cumulative R, red shade = drawdown)</text>");
    // win/loss strip
    var sw = Math.min(18, pw / Math.max(rs.length, 1));
    if (rs.length <= 60) rs.forEach(function (r, i) { o.push('<text x="' + f(pl + i * sw + sw / 2) + '" y="' + (H - 30) + '" text-anchor="middle" style="font:700 11px sans-serif;fill:' + col(r >= 0 ? "g" : "r") + '">' + (r >= 0 ? "W" : "L") + "</text>"); });
    o.push('<text class="axis" x="' + pl + '" y="' + (H - 10) + '">Final: ' + f(eq[eq.length - 1]) + "R · Max drawdown: " + f(maxdd) + "R · Example / Synthetic Data</text>");
    o.push("</svg>");
    return o.join("");
  }
  function bars(items, opt) {
    opt = opt || {};
    var W = 680, rowH = 34, H = 20 + items.length * rowH + 22, lw = 190, pw = W - lw - 90;
    var mx = Math.max.apply(null, items.map(function (x) { return Math.abs(x.v); })) || 1;
    var o = ['<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Bar comparison">'];
    items.forEach(function (it, i) {
      var y = 14 + i * rowH, w = Math.abs(it.v) / mx * pw, k = it.k || (it.v >= 0 ? "b" : "r");
      o.push('<text class="t" x="6" y="' + (y + 16) + '" style="fill:var(--ink)">' + esc(it.l) + "</text>");
      o.push('<rect x="' + lw + '" y="' + y + '" height="22" rx="5" width="0" style="fill:' + col(k) + '"><animate attributeName="width" from="0" to="' + f(w) + '" dur="0.9s" fill="freeze"/></rect>');
      o.push('<text class="t" x="' + f(lw + w + 8) + '" y="' + (y + 16) + '" style="fill:var(--ink)">' + esc(it.t != null ? it.t : it.v) + "</text>");
    });
    o.push('<text class="axis" x="6" y="' + (H - 6) + '">' + esc(opt.note || "Hypothetical Example / Synthetic Data") + "</text></svg>");
    return o.join("");
  }

  root.BookCharts = { PRESETS: PRESETS, def: def, build: build, render: render, equity: equity, bars: bars, ref: ref, esc: esc };
  if (typeof module !== "undefined") module.exports = root.BookCharts;
})(typeof window !== "undefined" ? window : globalThis);
