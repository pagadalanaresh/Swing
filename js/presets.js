/* Preset library of SYNTHETIC teaching charts. Every chart is hypothetical.
   Annotation types:  h hline | z zone | l line | m marker | t text | s span | o overlay-label
   Colour keys: g green, r red, b blue, a amber, v violet, x neutral */
(function (BC) {
  "use strict";
  var def = BC.def;
  function chan(n, b0, slope, amp, per) {
    var pts = [], k = 0, i = 0;
    while (i < n - 1) { i = Math.round(k * per / 2); if (i > n - 1) i = n - 1; pts.push([i, b0 + slope * i + (k % 2 ? amp : 0)]); k++; }
    return pts;
  }

  /* ===== 1. Candle anatomy ===== */
  def("candle-bull", { d: "ONE big bullish candle with Open/High/Low/Close lines labelled (O 100, H 112, L 96, C 110).", c: [[100, 112, 96, 110]], ann: [
    { t: "h", y: 112, tx: "High ₹112 (top of wick)", k: "b", lp: "l" }, { t: "h", y: 110, tx: "Close ₹110 (top of body)", k: "g", lp: "r" },
    { t: "h", y: 100, tx: "Open ₹100 (bottom of body)", k: "a", lp: "r" }, { t: "h", y: 96, tx: "Low ₹96 (bottom of wick)", k: "b", lp: "l", dy: 14 },
    { t: "t", i: 0, y: 105, dx: 54, tx: "← Body: open to close", k: "x" }] });
  def("candle-bear", { d: "ONE big bearish candle with O/H/L/C labelled (O 110, H 112, L 96, C 98).", c: [[110, 112, 96, 98]], ann: [
    { t: "h", y: 112, tx: "High ₹112", k: "b", lp: "l" }, { t: "h", y: 110, tx: "Open ₹110 (top of body)", k: "a", lp: "r" },
    { t: "h", y: 98, tx: "Close ₹98 (bottom of body)", k: "r", lp: "r" }, { t: "h", y: 96, tx: "Low ₹96", k: "b", lp: "l", dy: 14 },
    { t: "t", i: 0, y: 104, dx: 54, tx: "← Body: open to close", k: "x" }] });
  def("candle-compare", { d: "Two candles side by side: a bullish (close above open) and a bearish (close below open).", c: [[100, 112, 96, 110], [118, 120, 104, 106]], ann: [
    { t: "m", i: 0, at: "h", tx: "Bullish: close > open", k: "g" }, { t: "m", i: 1, at: "l", tx: "Bearish: close < open", k: "r" }] });
  def("chart-anatomy", { d: "Plain 28-day chart with volume: price axis, one candle = one day, volume bars, last five days.", n: 28, seed: 3, vol: true, path: [[0, 100], [6, 108], [12, 103], [20, 120], [27, 126]], vs: { 20: 2.1, 21: 1.5 }, ann: [
    { t: "m", i: 12, at: "l", tx: "One candle = one day", k: "b" }, { t: "m", i: 20, at: "h", tx: "High-volume day", k: "a" },
    { t: "s", i: 23, j: 27, tx: "Last 5 days", k: "v" }] });

  /* ===== 2. Single-candle patterns in context ===== */
  def("hammer-support", { d: "Downtrend into a support zone; a hammer (long lower wick) forms there and price bounces.", n: 26, seed: 11, noise: 0.7, path: [[0, 124], [14, 104], [16, 103], [19, 110], [25, 122]], set: { 15: [-1.5, 0.3, -7, 0.2] }, ann: [
    { t: "z", y1: 99, y2: 104, tx: "Support zone", k: "g" }, { t: "m", i: 15, at: "l", tx: "Hammer at support", k: "g" }, { t: "m", i: 21, at: "h", tx: "Bounce", k: "b" }] });
  def("hammer-fail", { d: "Same hammer shape in a strong downtrend with no support — it fails and price keeps falling.", n: 26, seed: 12, noise: 0.7, path: [[0, 130], [12, 112], [13, 111], [18, 100], [25, 88]], set: { 13: [-1.5, 0.3, -7, 0.2] }, ann: [
    { t: "m", i: 13, at: "l", tx: "Hammer shape, no support", k: "r" }, { t: "m", i: 22, at: "l", tx: "Downtrend continues", k: "r" }] });
  def("doji-range", { d: "A doji (open≈close) in the middle of a sideways range = indecision, not a signal.", n: 24, seed: 13, noise: 0.6, path: [[0, 100], [4, 110], [8, 101], [12, 105.5], [16, 110], [20, 101], [23, 105]], set: { 12: [0.2, 4, -4, 0] }, ann: [
    { t: "m", i: 12, at: "h", tx: "Doji: open ≈ close", k: "a" }, { t: "z", y1: 108.5, y2: 112, tx: "Top of range", k: "r" }, { t: "z", y1: 98.5, y2: 102, tx: "Bottom of range", k: "g" }] });
  def("shooting-star-resistance", { d: "Uptrend into resistance; shooting star (long upper wick) forms and price turns down.", n: 26, seed: 14, noise: 0.7, path: [[0, 100], [14, 122], [16, 123], [19, 114], [25, 104]], set: { 15: [1.5, 8, -0.3, -0.2] }, ann: [
    { t: "z", y1: 122, y2: 127, tx: "Resistance zone", k: "r" }, { t: "m", i: 15, at: "h", tx: "Shooting star at resistance", k: "r" }, { t: "m", i: 22, at: "l", tx: "Sellers took control", k: "x" }] });
  def("candle-same-three", { d: "The SAME hammer candle in three places: at support (works), mid-range (ignore), in a strong downtrend (fails). Three zones side by side.", n: 45, seed: 15, noise: 0.7,
    path: [[0, 118], [10, 104], [11, 103], [16, 112], [17, 112], [24, 112], [29, 112], [30, 110], [37, 96], [44, 84]],
    set: { 11: [-1.5, 0.3, -7, 0.2], 24: [-1, 0.3, -7, 0.2], 37: [-1, 0.3, -7, 0.2] }, ann: [
      { t: "s", i: 0, j: 14, tx: "A: at support", k: "g" }, { t: "s", i: 15, j: 29, tx: "B: mid-range", k: "a" }, { t: "s", i: 30, j: 44, tx: "C: strong downtrend", k: "r" },
      { t: "m", i: 11, at: "l", tx: "Works", k: "g" }, { t: "m", i: 24, at: "l", tx: "Ignore", k: "a" }, { t: "m", i: 37, at: "l", tx: "Fails", k: "r" }] });

  /* ===== 3. Two/three-candle patterns ===== */
  def("engulfing-support", { d: "Bullish engulfing candle at support after a pullback; price rises.", n: 26, seed: 16, noise: 0.6, path: [[0, 124], [13, 104], [14, 102.5], [15, 109], [25, 123]],
    set: { 14: [1.5, 2, -1.8, -1.5], 15: [-2, 8, -2.5, 6.5] }, ann: [{ t: "z", y1: 98.5, y2: 103, tx: "Support", k: "g" }, { t: "m", i: 15, at: "h", tx: "Bullish engulfing", k: "g" }] });
  def("engulfing-poor", { d: "Bullish engulfing in the MIDDLE of a downtrend with no support — fails.", n: 26, seed: 17, noise: 0.6, path: [[0, 130], [12, 112], [13, 111], [14, 115], [25, 90]],
    set: { 13: [1.5, 2, -1.8, -1.5], 14: [-2, 8, -2.5, 6.5] }, ann: [{ t: "m", i: 14, at: "h", tx: "Engulfing… but no support", k: "r" }, { t: "m", i: 22, at: "l", tx: "Fails", k: "r" }] });
  def("morning-star", { d: "Morning star: big red candle, small indecision candle, big green candle at support.", n: 24, seed: 18, noise: 0.5, path: [[0, 124], [10, 106], [11, 104], [12, 103.5], [13, 106], [23, 122]],
    set: { 11: [-0.5, 1, -2.8, -1.2], 12: [-2.5, -0.6, -4.5, -2.2], 13: [-1.5, 6, -2, 4.5] }, ann: [{ t: "z", y1: 97.5, y2: 102, tx: "Support", k: "g" },
      { t: "s", i: 11, j: 13, tx: "Morning star", k: "g" }] });
  def("evening-star", { d: "Evening star: big green candle, small indecision candle, big red candle at resistance.", n: 24, seed: 19, noise: 0.5, path: [[0, 100], [10, 118], [11, 120], [12, 120.5], [13, 118], [23, 102]],
    set: { 11: [0.5, 2.8, -1, 1.2], 12: [2.5, 4.5, 0.6, 2.2], 13: [1.5, 2, -6, -4.5] }, ann: [{ t: "z", y1: 121, y2: 126, tx: "Resistance", k: "r" },
      { t: "s", i: 11, j: 13, tx: "Evening star", k: "r" }] });

  /* ===== 4. Structure ===== */
  var swingPath = [[0, 100], [4, 112], [8, 103], [13, 122], [17, 110], [22, 130], [26, 118], [29, 128]];
  def("swing-points", { d: "Zig-zag chart with swing highs and swing lows marked.", n: 30, seed: 21, noise: 0.5, wick: 0.9, path: swingPath, ann: [
    { t: "m", i: 4, at: "h", tx: "Swing high", k: "r" }, { t: "m", i: 13, at: "h", tx: "Swing high", k: "r" }, { t: "m", i: 22, at: "h", tx: "Swing high", k: "r" },
    { t: "m", i: 8, at: "l", tx: "Swing low", k: "g" }, { t: "m", i: 17, at: "l", tx: "Swing low", k: "g" }, { t: "m", i: 26, at: "l", tx: "Swing low", k: "g" }] });
  def("uptrend-hh-hl", { d: "Clear uptrend: Higher Highs (HH) and Higher Lows (HL) marked; rising trend line under the lows.", n: 30, seed: 22, noise: 0.5, wick: 0.9,
    path: [[0, 100], [4, 112], [8, 105], [13, 123], [17, 115], [22, 135], [26, 127], [29, 139]], ann: [
      { t: "m", i: 4, at: "h", tx: "High", k: "x" }, { t: "m", i: 13, at: "h", tx: "HH", k: "g" }, { t: "m", i: 22, at: "h", tx: "HH", k: "g" }, { t: "m", i: 29, at: "h", tx: "HH", k: "g" },
      { t: "m", i: 8, at: "l", tx: "Low", k: "x" }, { t: "m", i: 17, at: "l", tx: "HL", k: "g" }, { t: "m", i: 26, at: "l", tx: "HL", k: "g" }] });
  def("downtrend-lh-ll", { d: "Clear downtrend: Lower Highs (LH) and Lower Lows (LL) marked.", n: 30, seed: 23, noise: 0.5, wick: 0.9,
    path: [[0, 140], [4, 128], [8, 135], [13, 117], [17, 125], [22, 105], [26, 113], [29, 101]], ann: [
      { t: "m", i: 8, at: "h", tx: "High", k: "x" }, { t: "m", i: 17, at: "h", tx: "LH", k: "r" }, { t: "m", i: 26, at: "h", tx: "LH", k: "r" },
      { t: "m", i: 4, at: "l", tx: "Low", k: "x" }, { t: "m", i: 13, at: "l", tx: "LL", k: "r" }, { t: "m", i: 22, at: "l", tx: "LL", k: "r" }, { t: "m", i: 29, at: "l", tx: "LL", k: "r" }] });
  def("range-base", { d: "Healthy sideways base: equal highs and equal lows, tidy, with clear top and bottom.", n: 34, seed: 24, noise: 0.45, wick: 0.8,
    path: [[0, 100], [5, 112], [9, 103], [14, 111.5], [18, 103.5], [23, 112], [27, 103.5], [33, 111]], ann: [
      { t: "z", y1: 110.5, y2: 114, tx: "Resistance (top)", k: "r" }, { t: "z", y1: 100.5, y2: 104.2, tx: "Support (bottom)", k: "g" }] });
  def("range-choppy", { d: "Random choppy movement with no clear levels — not a healthy base.", n: 34, seed: 25, noise: 1.8, wick: 1.5,
    path: [[0, 100], [3, 108], [6, 98], [9, 109], [12, 97], [15, 108], [18, 99], [21, 110], [24, 98], [27, 107], [30, 97], [33, 105]], ann: [
      { t: "s", i: 0, j: 33, tx: "No clear top or bottom: skip", k: "r" }] });

  /* ===== 5. Support / resistance ===== */
  def("support-bounces", { d: "Price bounces off the same support zone three times.", n: 36, seed: 31, noise: 0.5, wick: 0.8,
    path: [[0, 116], [5, 101], [9, 113], [14, 101], [18, 115], [23, 101], [27, 114], [35, 120]], ann: [
      { t: "z", y1: 98.8, y2: 102.5, tx: "Support zone", k: "g" }, { t: "m", i: 5, at: "l", tx: "Bounce 1", k: "g" }, { t: "m", i: 14, at: "l", tx: "Bounce 2", k: "g" }, { t: "m", i: 23, at: "l", tx: "Bounce 3", k: "g" }] });
  def("resistance-rejects", { d: "Price is rejected from the same resistance zone three times.", n: 36, seed: 32, noise: 0.5, wick: 0.8,
    path: [[0, 104], [5, 120], [9, 107], [14, 120], [18, 106], [23, 120], [27, 108], [35, 102]], ann: [
      { t: "z", y1: 118.5, y2: 122.5, tx: "Resistance zone", k: "r", lb: 1, lx: 26 }, { t: "m", i: 5, at: "h", tx: "Reject 1", k: "r" }, { t: "m", i: 14, at: "h", tx: "Reject 2", k: "r" }, { t: "m", i: 23, at: "h", tx: "Reject 3", k: "r" }] });
  def("zone-not-line", { d: "Support is a ZONE: lows land at slightly different prices (98–102), so one exact line misleads.", n: 34, seed: 33, noise: 0.4, wick: 1.4,
    path: [[0, 113], [5, 100], [9, 112], [14, 98.8], [18, 113], [23, 101.8], [27, 112], [31, 100.5], [33, 106]], ann: [
      { t: "z", y1: 96.5, y2: 103, tx: "Support ZONE", k: "g" }, { t: "h", y: 100, tx: "One exact line (₹100) is too precise", k: "r", d: 1, lp: "r" }] });
  def("role-reversal-up", { d: "Old resistance (~110) is broken, then becomes support on the retest.", n: 40, seed: 34, noise: 0.45, wick: 0.8,
    path: [[0, 100], [4, 110], [8, 102], [12, 110], [16, 103], [20, 110], [24, 124], [28, 128], [32, 113], [34, 111], [37, 122], [39, 127]], ann: [
      { t: "z", y1: 108.5, y2: 112, tx: "Old resistance → new support", k: "b" }, { t: "m", i: 24, at: "h", tx: "Breakout", k: "g" }, { t: "m", i: 34, at: "l", tx: "Retest holds", k: "g" }] });
  def("role-reversal-down", { d: "Old support (~100) is broken, then becomes resistance on the retest.", n: 40, seed: 35, noise: 0.45, wick: 0.8,
    path: [[0, 112], [4, 101], [8, 110], [12, 101], [16, 109], [20, 101], [24, 88], [28, 84], [32, 99], [34, 101], [37, 90], [39, 84]], ann: [
      { t: "z", y1: 98, y2: 102.5, tx: "Old support → new resistance", k: "b" }, { t: "m", i: 24, at: "l", tx: "Breakdown", k: "r" }, { t: "m", i: 34, at: "h", tx: "Retest rejected", k: "r" }] });
  def("breakout-close", { d: "Strong breakout: closes clearly above resistance with a big volume spike.", n: 32, seed: 36, noise: 0.5, wick: 0.7, vol: true, vs: { 24: 2.8, 25: 1.7 },
    path: [[0, 100], [4, 110], [8, 103], [12, 110], [16, 104], [20, 110], [23, 111], [24, 119], [28, 125], [31, 130]], ann: [
      { t: "z", y1: 108.7, y2: 112, tx: "Resistance", k: "r" }, { t: "m", i: 24, at: "c", tx: "Closes above + volume", k: "g", pos: "below", s: "dot", dy: -4 }] });
  def("breakout-wick", { d: "Weak 'breakout': a wick pokes above resistance but the candle CLOSES back below, volume low.", n: 32, seed: 37, noise: 0.5, wick: 0.7, vol: true, vs: { 24: 0.7 },
    path: [[0, 100], [4, 110], [8, 103], [12, 110], [16, 104], [20, 110], [24, 109], [28, 104], [31, 100]], set: { 24: [0.4, 8, -1.2, -0.4] }, ann: [
      { t: "z", y1: 108.7, y2: 112, tx: "Resistance", k: "r" }, { t: "m", i: 24, at: "h", tx: "Wick above, close below", k: "r" }] });
  def("breakdown", { d: "Breakdown: price closes clearly below support on a volume spike.", n: 32, seed: 38, noise: 0.5, wick: 0.7, vol: true, vs: { 24: 2.6, 25: 1.6 },
    path: [[0, 112], [4, 101], [8, 109], [12, 101], [16, 108], [20, 101], [23, 100], [24, 92], [28, 86], [31, 82]], ann: [
      { t: "z", y1: 98.5, y2: 102.5, tx: "Support", k: "g" }, { t: "m", i: 24, at: "l", tx: "Closes below + volume", k: "r" }] });
  def("false-breakout", { d: "Breakout above resistance that fails: closes back inside the range within two days and falls.", n: 34, seed: 39, noise: 0.5, wick: 0.7, vol: true, vs: { 24: 1.1, 25: 0.8 },
    path: [[0, 100], [4, 110], [8, 103], [12, 110], [16, 104], [20, 110], [24, 114], [26, 108], [30, 100], [33, 96]], ann: [
      { t: "z", y1: 108.7, y2: 112, tx: "Resistance", k: "r" }, { t: "m", i: 24, at: "h", tx: "Looks like a breakout", k: "a" }, { t: "m", i: 27, at: "l", tx: "Closes back inside: trap", k: "r" }] });

  /* ===== 6. Trendlines & channels ===== */
  def("trendline-up", { d: "Valid rising trendline with three clean touches on the lows.", n: 34, seed: 41, noise: 0.45, wick: 0.7,
    path: [[0, 100], [5, 104], [9, 116], [15, 112.5], [19, 126], [26, 122], [30, 136], [33, 133]], ann: [
      { t: "l", a: [5, "l"], b: [26, "l"], ext: true, tx: "Rising trendline", k: "b" }, { t: "m", i: 5, at: "l", tx: "Touch 1", k: "b" }, { t: "m", i: 15, at: "l", tx: "Touch 2", k: "b" }, { t: "m", i: 26, at: "l", tx: "Touch 3", k: "b" }] });
  def("trendline-forced", { d: "A forced trendline joining random lows in a choppy chart — price ignores it.", n: 34, seed: 42, noise: 1.3, wick: 1.2,
    path: [[0, 100], [4, 108], [7, 101], [11, 111], [14, 104], [18, 111], [22, 103], [26, 110], [30, 102], [33, 107]], ann: [
      { t: "l", a: [7, "l"], b: [22, "l"], ext: true, tx: "Forced line: price crosses it often", k: "r", d: 1 }] });
  def("channel-up", { d: "Rising channel: price moves between two parallel rising lines.", n: 40, seed: 43, noise: 0.4, wick: 0.7, path: chan(40, 100, 0.8, 14, 10), ann: [
    { t: "l", a: [0, 99.2], b: [39, 130.4], tx: "Lower line", k: "g", anchor: "end", dy: 16 }, { t: "l", a: [0, 113.8], b: [39, 145], tx: "Upper line", k: "r" }] });
  def("channel-down", { d: "Falling channel: price moves between two parallel falling lines.", n: 40, seed: 44, noise: 0.4, wick: 0.7, path: chan(40, 150, -0.8, 14, 10), ann: [
    { t: "l", a: [0, 149.2], b: [39, 118], tx: "Lower line", k: "g", dy: 16 }, { t: "l", a: [0, 163.8], b: [39, 132.6], tx: "Upper line", k: "r" }] });
  def("channel-side", { d: "Sideways channel (range): price moves between a flat top and a flat bottom.", n: 40, seed: 45, noise: 0.4, wick: 0.7, path: chan(40, 100, 0, 14, 10), ann: [
    { t: "h", y: 99.2, tx: "Bottom of channel", k: "g", d: 1, dy: 16 }, { t: "h", y: 115.2, tx: "Top of channel", k: "r", d: 1 }] });

  /* ===== 7. Dow theory ===== */
  def("dow-trend", { d: "Dow theory: the primary trend (up) contains smaller secondary pullbacks.", n: 40, seed: 46, noise: 0.5, wick: 0.8,
    path: [[0, 100], [6, 118], [10, 110], [18, 134], [22, 124], [30, 150], [34, 140], [39, 158]], ann: [
      { t: "s", i: 6, j: 10, tx: "Pullback", k: "a" }, { t: "s", i: 18, j: 22, tx: "Pullback", k: "a" }, { t: "s", i: 30, j: 34, tx: "Pullback", k: "a" },
      { t: "l", a: [0, 99], b: [39, 157], tx: "Primary trend: UP", k: "g", d: 1, dy: 18 }] });
  def("dow-reversal", { d: "Uptrend that stalls: last high is lower than the one before, then price breaks the last higher low.", n: 40, seed: 47, noise: 0.5, wick: 0.8,
    path: [[0, 100], [5, 114], [9, 107], [15, 128], [19, 119], [24, 125], [28, 112], [33, 100], [39, 92]], ann: [
      { t: "m", i: 15, at: "h", tx: "Last higher high", k: "g" }, { t: "m", i: 24, at: "h", tx: "Fails: lower high", k: "a" }, { t: "m", i: 33, at: "l", tx: "Breaks last higher low", k: "r" },
      { t: "h", y: "l19", from: 15, tx: "Last higher low", k: "b", lp: "r" }] });

  /* ===== 8. Patterns ===== */
  def("double-top", { d: "Double top: two equal highs, neckline break confirms; invalidation above the tops.", n: 30, seed: 51, noise: 0.5, wick: 0.8,
    path: [[0, 100], [6, 120], [11, 108], [17, 120], [22, 104], [26, 97], [29, 92]], ann: [
      { t: "m", i: 6, at: "h", tx: "Top 1", k: "r" }, { t: "m", i: 17, at: "h", tx: "Top 2", k: "r" }, { t: "h", y: "l11", tx: "Neckline", k: "b", d: 1 },
      { t: "m", i: 22, at: "c", tx: "Neckline breaks", k: "r", s: "dot", pos: "below" }, { t: "h", y: 125, tx: "Invalid above here", k: "a", d: 1 }] });
  def("double-bottom", { d: "Double bottom: two equal lows; breaking above the neckline confirms.", n: 30, seed: 52, noise: 0.5, wick: 0.8,
    path: [[0, 120], [6, 100], [11, 112], [17, 100], [22, 116], [26, 123], [29, 128]], ann: [
      { t: "m", i: 6, at: "l", tx: "Bottom 1", k: "g" }, { t: "m", i: 17, at: "l", tx: "Bottom 2", k: "g" }, { t: "h", y: "h11", tx: "Neckline", k: "b", d: 1 },
      { t: "m", i: 22, at: "c", tx: "Neckline breaks up", k: "g", s: "dot" }, { t: "h", y: 95, tx: "Invalid below here", k: "a", d: 1 }] });
  def("double-top-failed", { d: "A double top that FAILS: the neckline holds and price breaks above both tops.", n: 34, seed: 53, noise: 0.5, wick: 0.8,
    path: [[0, 100], [6, 120], [11, 108], [17, 120], [21, 109], [25, 116], [28, 126], [33, 134]], ann: [
      { t: "m", i: 6, at: "h", tx: "Top 1", k: "r" }, { t: "m", i: 17, at: "h", tx: "Top 2", k: "r" }, { t: "h", y: "l11", tx: "Neckline holds", k: "b", d: 1 }, { t: "m", i: 28, at: "h", tx: "Pattern failed", k: "g" }] });
  var hsPath = [[0, 100], [5, 112], [9, 104], [15, 124], [20, 104], [25, 113], [29, 105], [33, 98], [39, 86]];
  def("head-shoulders", { d: "Head and shoulders top with neckline and breakdown.", n: 40, seed: 54, noise: 0.5, wick: 0.8, path: hsPath, ann: [
    { t: "m", i: 5, at: "h", tx: "Left shoulder", k: "r" }, { t: "m", i: 15, at: "h", tx: "Head", k: "r" }, { t: "m", i: 25, at: "h", tx: "Right shoulder", k: "r" },
    { t: "h", y: "l9", tx: "Neckline", k: "b", d: 1 }, { t: "m", i: 33, at: "l", tx: "Neckline breaks", k: "r" }] });
  def("hs-failed", { d: "Head-and-shoulders-looking pattern that FAILS: neckline holds and price makes new highs.", n: 40, seed: 55, noise: 0.5, wick: 0.8,
    path: [[0, 100], [5, 112], [9, 104], [15, 124], [20, 104], [25, 113], [29, 106], [33, 114], [39, 132]], ann: [
      { t: "m", i: 15, at: "h", tx: "Head", k: "r" }, { t: "m", i: 25, at: "h", tx: "Right shoulder", k: "r" }, { t: "h", y: "l9", tx: "Neckline holds", k: "b", d: 1 }, { t: "m", i: 39, at: "h", tx: "Pattern failed", k: "g" }] });
  def("triangle-asc", { d: "Ascending triangle: flat resistance, rising lows, then breakout.", n: 36, seed: 56, noise: 0.4, wick: 0.7, vol: true, vs: { 30: 2.4 },
    path: [[0, 100], [4, 120], [8, 106], [12, 120], [16, 111], [20, 120], [24, 115], [28, 120], [30, 128], [35, 136]], ann: [
      { t: "h", y: 121.5, tx: "Flat resistance", k: "r", to: 30 }, { t: "l", a: [8, "l"], b: [24, "l"], ext: 29, tx: "Rising lows", k: "g", dy: 18 }, { t: "m", i: 30, at: "h", tx: "Breakout", k: "g" }] });
  def("triangle-desc", { d: "Descending triangle: flat support, lower highs, then breakdown.", n: 36, seed: 57, noise: 0.4, wick: 0.7, vol: true, vs: { 30: 2.4 },
    path: [[0, 140], [4, 120], [8, 134], [12, 120], [16, 129], [20, 120], [24, 125], [28, 120], [30, 112], [35, 104]], ann: [
      { t: "h", y: 118.8, tx: "Flat support", k: "g", to: 30, dy: 16 }, { t: "l", a: [8, "h"], b: [24, "h"], ext: 29, tx: "Lower highs", k: "r" }, { t: "m", i: 30, at: "l", tx: "Breakdown", k: "r" }] });
  def("triangle-sym", { d: "Symmetrical triangle: lower highs AND higher lows squeeze price; direction is unknown until the break.", n: 36, seed: 58, noise: 0.35, wick: 0.7,
    path: [[0, 100], [3, 120], [7, 101], [11, 116], [15, 104], [19, 112], [22, 106], [25, 109.5], [28, 107.5], [31, 116], [35, 124]], ann: [
      { t: "l", a: [3, "h"], b: [25, "h"], ext: 29, tx: "Falling highs", k: "r" }, { t: "l", a: [7, "l"], b: [28, "l"], ext: 29, tx: "Rising lows", k: "g", dy: 18 }, { t: "m", i: 31, at: "h", tx: "Break (up this time)", k: "b" }] });
  def("flag-bull", { d: "Bull flag: sharp rise (pole), small drift down (flag), then breakout.", n: 34, seed: 59, noise: 0.45, wick: 0.7, vol: true, vs: { 26: 2.2 },
    path: [[0, 100], [3, 101], [10, 128], [12, 127], [24, 118], [26, 126], [33, 140]], ann: [
      { t: "s", i: 3, j: 10, tx: "Pole", k: "g" }, { t: "s", i: 11, j: 24, tx: "Flag (pause)", k: "a" }, { t: "m", i: 26, at: "h", tx: "Breakout", k: "g" }] });
  def("pennant", { d: "Pennant: sharp rise then a small converging triangle, then breakout.", n: 32, seed: 60, noise: 0.3, wick: 0.6,
    path: [[0, 100], [8, 130], [10, 124], [12, 129], [14, 125.5], [16, 128], [18, 126.5], [20, 127.2], [23, 136], [31, 146]], ann: [
      { t: "s", i: 0, j: 8, tx: "Pole", k: "g" }, { t: "s", i: 9, j: 20, tx: "Pennant", k: "a" }, { t: "m", i: 23, at: "h", tx: "Breakout", k: "g" }] });
  def("rectangle", { d: "Rectangle continuation: sideways range after an uptrend, breaking upward.", n: 40, seed: 61, noise: 0.4, wick: 0.7,
    path: [[0, 100], [10, 125], [13, 118], [17, 125.2], [21, 118.5], [25, 125], [29, 118], [32, 133], [39, 141]], ann: [
      { t: "s", i: 10, j: 29, tx: "Rectangle", k: "a" }, { t: "m", i: 32, at: "h", tx: "Breakout", k: "g" }] });
  def("flag-failed", { d: "A flag that fails: instead of breaking up it breaks down through the flag low.", n: 34, seed: 62, noise: 0.45, wick: 0.7,
    path: [[0, 100], [3, 101], [10, 128], [12, 127], [22, 118], [26, 112], [33, 100]], ann: [
      { t: "s", i: 3, j: 10, tx: "Pole", k: "g" }, { t: "s", i: 11, j: 22, tx: "Flag", k: "a" }, { t: "m", i: 26, at: "l", tx: "Breaks DOWN: flag failed", k: "r" }] });

  /* ===== 9. Moving averages ===== */
  def("ma-sma-ema", { d: "Price with a 20 SMA and 20 EMA: the EMA reacts faster than the SMA.", n: 44, seed: 71, noise: 0.6, wick: 0.8, sma: [20], ema: [20],
    path: [[0, 100], [12, 120], [20, 125], [26, 112], [32, 108], [43, 124]], ann: [
      { t: "o", s: "ema20", i: 29, tx: "EMA 20 (faster)", k: "b", dy: -14 }, { t: "o", s: "sma20", i: 39, tx: "SMA 20 (slower)", k: "v", dy: 22 }] });
  def("ema20-trend", { d: "Uptrend riding a rising 20 EMA with pullbacks that bounce near it.", n: 50, seed: 72, noise: 0.5, wick: 0.8, ema: [20],
    path: [[0, 100], [8, 108], [13, 102], [22, 122], [27, 113], [35, 134], [40, 124], [49, 146]], ann: [
      { t: "m", i: 13, at: "l", tx: "Pullback near EMA", k: "g" }, { t: "m", i: 27, at: "l", tx: "Pullback near EMA", k: "g" }, { t: "m", i: 40, at: "l", tx: "Pullback near EMA", k: "g" }] });
  def("ema20-whipsaw", { d: "Sideways market: price crosses the 20 EMA again and again (whipsaw) — poor signals.", n: 50, seed: 73, noise: 1.3, wick: 1.2, ema: [20],
    path: [[0, 100], [4, 106], [8, 98], [12, 107], [16, 99], [20, 108], [24, 99], [28, 107], [32, 98], [36, 107], [40, 99], [44, 106], [49, 100]], ann: [
      { t: "s", i: 6, j: 46, tx: "Whipsaw: many false crosses", k: "r" }] });
  def("ma50-context", { d: "50-day SMA as trend context: price stays above it in an uptrend, then falls below when trend weakens.", n: 100, seed: 74, noise: 0.8, wick: 1, sma: [50],
    path: [[0, 100], [30, 124], [45, 118], [70, 156], [85, 140], [99, 122]], ann: [
      { t: "s", i: 55, j: 80, tx: "Above 50 SMA = healthy", k: "g" }, { t: "m", i: 94, at: "l", tx: "Below 50 SMA = caution", k: "r" }] });
  def("ma200-context", { d: "200-day SMA on a long line chart: long-term context, but it lags a lot.", n: 280, seed: 75, noise: 1.2, style: "line", sma: [200],
    path: [[0, 100], [60, 130], [120, 108], [200, 150], [240, 175], [279, 160]], ann: [
      { t: "s", i: 205, j: 270, tx: "Above 200 SMA", k: "g" }] });
  def("ma-aligned", { d: "Clean 20/50 EMA alignment in an uptrend: price > 20 EMA > 50 EMA, both rising.", n: 90, seed: 76, noise: 0.6, wick: 0.8, ema: [20, 50],
    path: [[0, 100], [20, 112], [30, 108], [60, 150], [70, 144], [89, 175]], ann: [
      { t: "o", s: "ema20", i: 80, tx: "EMA 20", k: "b", dy: 18, anchor: "end" }, { t: "o", s: "ema50", i: 82, tx: "EMA 50", k: "a", dy: 20, anchor: "end" }, { t: "s", i: 45, j: 89, tx: "Price > 20 > 50: aligned", k: "g" }] });
  def("ma-tangled", { d: "20/50 EMAs tangled together in a sideways market — no clear trend.", n: 90, seed: 77, noise: 1.1, wick: 1.1, ema: [20, 50],
    path: [[0, 100], [10, 108], [20, 98], [30, 109], [40, 99], [50, 108], [60, 98], [70, 109], [80, 99], [89, 105]], ann: [
      { t: "s", i: 30, j: 89, tx: "Averages tangled: no trend", k: "r" }] });

  /* ===== 10. RSI ===== */
  def("rsi-basics", { d: "Price swings with an RSI pane showing the 70, 50 and 30 levels.", n: 60, seed: 81, noise: 0.7, wick: 0.9, rsi: true,
    path: [[0, 100], [10, 112], [18, 100], [28, 128], [34, 118], [44, 100], [54, 120], [59, 126]], ann: [
      { t: "m", i: 28, at: "h", tx: "RSI high (not an auto-sell)", k: "a" }, { t: "m", i: 44, at: "l", tx: "RSI low (not an auto-buy)", k: "a" }] });
  def("rsi-trend-zone", { d: "In a strong uptrend RSI stays mostly between 40 and 80; pullbacks often hold near 40–50.", n: 70, seed: 82, noise: 0.5, wick: 0.8, rsi: true,
    path: [[0, 100], [15, 125], [22, 118], [40, 152], [47, 143], [69, 180]], ann: [{ t: "m", i: 22, at: "l", tx: "RSI dips, trend holds", k: "g" }, { t: "m", i: 47, at: "l", tx: "RSI dips, trend holds", k: "g" }] });
  def("rsi-range", { d: "In a sideways market RSI swings between roughly 30 and 70.", n: 70, seed: 83, noise: 0.8, wick: 0.9, rsi: true,
    path: [[0, 100], [8, 110], [16, 99], [24, 111], [32, 99], [40, 110], [48, 99], [56, 111], [64, 100], [69, 106]], ann: [{ t: "s", i: 20, j: 66, tx: "Range: RSI oscillates", k: "a" }] });
  def("rsi-divergence-bear", { d: "Bearish divergence: price makes a higher high, RSI makes a lower high — momentum is weakening.", n: 62, seed: 84, noise: 0.5, wick: 0.8, rsi: true,
    path: [[0, 100], [8, 104], [22, 134], [30, 118], [48, 138], [54, 126], [61, 118]], ann: [
      { t: "m", i: 22, at: "h", tx: "High 1 (RSI high)", k: "x" }, { t: "m", i: 48, at: "h", tx: "Higher high, lower RSI", k: "a" }, { t: "m", i: 61, at: "l", tx: "Then it fell", k: "r" }] });
  def("rsi-divergence-fail", { d: "Divergence that FAILS: RSI makes a lower high, but price keeps climbing anyway.", n: 66, seed: 85, noise: 0.5, wick: 0.8, rsi: true,
    path: [[0, 100], [8, 104], [22, 134], [30, 118], [48, 138], [54, 131], [65, 158]], ann: [{ t: "m", i: 48, at: "h", tx: "Divergence appears…", k: "a" }, { t: "m", i: 65, at: "h", tx: "…but price keeps rising", k: "g" }] });

  /* ===== 11. Volume ===== */
  def("volume-basics", { d: "Chart with volume bars and a dashed average-volume line; a few expansion days stand out.", n: 40, seed: 91, noise: 0.7, wick: 0.9, vol: true, vs: { 18: 2.8, 19: 1.8, 30: 2.2 },
    path: [[0, 100], [15, 110], [18, 108], [19, 118], [30, 122], [31, 130], [39, 128]], ann: [{ t: "m", i: 19, at: "h", tx: "Volume expansion", k: "a" }, { t: "m", i: 31, at: "h", tx: "Big volume day", k: "a" }] });
  def("breakout-vol-weak", { d: "Breakout with LOW volume that stalls and drifts back.", n: 32, seed: 92, noise: 0.5, wick: 0.7, vol: true, vs: { 24: 0.65, 25: 0.6 },
    path: [[0, 100], [4, 110], [8, 103], [12, 110], [16, 104], [20, 110], [24, 114], [27, 112], [31, 106]], ann: [
      { t: "z", y1: 108.7, y2: 112, tx: "Resistance", k: "r" }, { t: "m", i: 24, at: "h", tx: "Breakout on weak volume", k: "a" }] });
  def("vol-up-high", { d: "Price UP with HIGH volume (strong participation).", n: 24, seed: 93, noise: 0.5, vol: true, vsr: [[16, 23, 2.2]], path: [[0, 100], [14, 104], [23, 124]], ann: [{ t: "s", i: 16, j: 23, tx: "Up + high volume", k: "g" }] });
  def("vol-up-low", { d: "Price UP with LOW volume (weak conviction).", n: 24, seed: 94, noise: 0.5, vol: true, vsr: [[16, 23, 0.5]], path: [[0, 100], [14, 112], [23, 124]], ann: [{ t: "s", i: 16, j: 23, tx: "Up + low volume", k: "a" }] });
  def("vol-down-high", { d: "Price DOWN with HIGH volume (heavy selling).", n: 24, seed: 95, noise: 0.5, vol: true, vsr: [[16, 23, 2.2]], path: [[0, 124], [14, 120], [23, 100]], ann: [{ t: "s", i: 16, j: 23, tx: "Down + high volume", k: "r" }] });
  def("vol-down-low", { d: "Price DOWN with LOW volume (quiet pullback, often healthy in an uptrend).", n: 24, seed: 96, noise: 0.5, vol: true, vsr: [[16, 23, 0.5]], path: [[0, 100], [14, 124], [23, 114]], ann: [{ t: "s", i: 16, j: 23, tx: "Down + low volume", k: "b" }] });

  /* ===== 12. ATR, Bollinger, MACD ===== */
  def("atr-calm", { d: "Low-volatility stock: small daily ranges and low ATR.", n: 40, seed: 101, noise: 0.5, wick: 0.5, atr: true, path: [[0, 100], [39, 112]], ann: [{ t: "s", i: 14, j: 39, tx: "Small daily ranges", k: "g" }] });
  def("atr-wild", { d: "High-volatility stock: big daily ranges and high ATR.", n: 40, seed: 102, noise: 3, wick: 1.4, atr: true, path: [[0, 100], [39, 112]], ann: [{ t: "s", i: 14, j: 39, tx: "Big daily ranges", k: "r" }] });
  def("bb-squeeze", { d: "Bollinger Bands: wide → squeeze (contraction) → expansion with a breakout.", n: 70, seed: 103, wick: 0.9, bb: true,
    nz: [[0, 2.4], [20, 2.2], [32, 0.4], [48, 0.35], [52, 1.6], [69, 1.8]], path: [[0, 100], [18, 108], [30, 104], [49, 105], [53, 112], [69, 138]], ann: [
      { t: "s", i: 32, j: 50, tx: "Squeeze: calm", k: "a" }, { t: "m", i: 55, at: "h", tx: "Expansion (direction unknown in advance)", k: "b" }] });
  def("bb-walk", { d: "Strong trend 'walking the band': price hugs the upper Bollinger Band — not an automatic sell.", n: 60, seed: 104, wick: 0.7, bb: true, noise: 0.5,
    path: [[0, 100], [20, 103], [30, 120], [59, 168]], ann: [{ t: "s", i: 30, j: 59, tx: "Walking the upper band in a strong trend", k: "g" }] });
  def("macd-trend", { d: "MACD pane in a trend: MACD line above its signal line during the uptrend, crossing down when momentum fades.", n: 80, seed: 105, noise: 0.6, wick: 0.8, macd: true,
    path: [[0, 100], [20, 100.5], [45, 135], [60, 128], [79, 116]], ann: [{ t: "s", i: 28, j: 44, tx: "Momentum rising", k: "g" }, { t: "m", i: 49, at: "h", tx: "MACD crosses below signal: momentum fading", k: "a" }] });
  def("macd-lag", { d: "MACD lags: price peaks near candle 33 but the MACD line only drops below zero near candle 46, after much of the fall.", n: 80, seed: 106, noise: 0.5, wick: 0.8, macd: true,
    path: [[0, 100], [30, 140], [33, 140.5], [52, 112], [79, 108]], ann: [{ t: "m", i: 33, at: "h", tx: "Price turns here", k: "g" }, { t: "m", i: 46, at: "l", tx: "MACD below zero: confirms late", k: "r" }] });

  /* ===== 13. Setups ===== */
  def("base-breakout", { d: "Textbook structure: uptrend → tight base under resistance → breakout on volume.", n: 50, seed: 111, noise: 0.45, wick: 0.7, vol: true, vs: { 36: 3, 37: 1.8 },
    path: [[0, 100], [14, 126], [18, 119], [22, 125.5], [26, 119.5], [30, 125], [35, 124.5], [36, 135], [42, 142], [49, 150]], ann: [
      { t: "s", i: 0, j: 14, tx: "1 Trend", k: "g" }, { t: "s", i: 15, j: 35, tx: "2 Base", k: "a" }, { t: "z", y1: 125, y2: 128, tx: "3 Resistance", k: "r", from: 14, to: 36 }, { t: "m", i: 36, at: "h", tx: "4 Breakout", k: "g" }] });
  var rtBase = [[0, 100], [6, 118], [10, 110], [14, 118], [18, 111], [22, 118.2], [24, 128]];
  def("breakout-retest-good", { d: "Breakout above ~118, pullback retests the old resistance, holds, then rises. Entry/stop shown.", n: 46, seed: 112, noise: 0.45, wick: 0.7,
    path: rtBase.concat([[28, 134], [32, 124], [35, 119.5], [38, 128], [45, 142]]), ann: [
      { t: "z", y1: 116.8, y2: 120, tx: "Old resistance", k: "b" }, { t: "m", i: 24, at: "h", tx: "Breakout", k: "g" }, { t: "m", i: 35, at: "l", tx: "Retest holds", k: "g" },
      { t: "h", y: 128, from: 38, tx: "Entry ₹128", k: "b" }, { t: "h", y: 115.5, from: 35, tx: "Stop ₹115.5", k: "r", dy: 16 }] });
  def("breakout-no-retest", { d: "Breakout that NEVER retests: waiting for a retest means the trade was missed.", n: 46, seed: 113, noise: 0.45, wick: 0.7,
    path: rtBase.concat([[30, 142], [38, 155], [45, 164]]), ann: [{ t: "z", y1: 116.8, y2: 120, tx: "Old resistance", k: "b" }, { t: "m", i: 24, at: "h", tx: "Breakout", k: "g" }, { t: "m", i: 38, at: "h", tx: "No retest: trade missed", k: "a" }] });
  def("retest-fail", { d: "Retest FAILS: price returns to the old resistance and falls back through it.", n: 46, seed: 114, noise: 0.45, wick: 0.7,
    path: rtBase.concat([[28, 130], [33, 120], [36, 115], [40, 108], [45, 100]]), ann: [{ t: "z", y1: 116.8, y2: 120, tx: "Old resistance", k: "b" }, { t: "m", i: 24, at: "h", tx: "Breakout", k: "g" }, { t: "m", i: 40, at: "l", tx: "Retest failed", k: "r" }] });
  def("failed-breakout-stop", { d: "A reasonable breakout setup that LOSES: entry ₹121, stop ₹116, price reverses and the stop is hit (−1R).", n: 40, seed: 115, noise: 0.45, wick: 0.7, vol: true, vs: { 24: 1.9 },
    path: [[0, 100], [6, 118], [10, 110], [14, 118], [18, 111], [22, 118.2], [24, 122], [26, 119], [29, 113], [33, 108], [39, 104]], ann: [
      { t: "z", y1: 116.8, y2: 119.5, tx: "Resistance", k: "r", to: 24 }, { t: "h", y: 121, from: 24, tx: "Entry ₹121", k: "b" }, { t: "h", y: 116, from: 24, tx: "Stop ₹116", k: "r", dy: 16 }, { t: "m", i: 29, at: "l", tx: "Stop hit: −1R", k: "r" }] });
  def("pullback-healthy", { d: "Healthy pullback: orderly drift down on LOW volume inside an uptrend, then the trend resumes.", n: 44, seed: 116, noise: 0.5, wick: 0.7, vol: true, vsr: [[17, 27, 0.55]],
    path: [[0, 100], [16, 130], [24, 120], [28, 121], [32, 135], [43, 148]], ann: [
      { t: "s", i: 0, j: 16, tx: "Uptrend", k: "g" }, { t: "s", i: 17, j: 28, tx: "Pullback, low volume", k: "a" }, { t: "m", i: 32, at: "h", tx: "Trend resumes", k: "g" }] });
  def("pullback-ema20", { d: "Pullback touches the 20 EMA twice: the first touch fails, the second holds with a confirming candle.", n: 56, seed: 117, noise: 0.5, wick: 0.8, ema: [20],
    path: [[0, 100], [18, 124], [24, 112], [28, 114], [36, 134], [44, 124], [48, 128], [55, 144]], ann: [
      { t: "m", i: 24, at: "l", tx: "Touch ≠ buy signal", k: "a" }, { t: "m", i: 44, at: "l", tx: "Touch + confirmation", k: "g" }] });
  def("pullback-deep", { d: "Pullback so deep it erases most of the prior leg and breaks the last higher low — structure damaged.", n: 40, seed: 118, noise: 0.5, wick: 0.8,
    path: [[0, 100], [10, 112], [14, 106], [22, 130], [34, 104], [39, 98]], ann: [{ t: "h", y: "l14", tx: "Last higher low", k: "b", d: 1, to: 34 }, { t: "m", i: 34, at: "l", tx: "Breaks last HL: skip", k: "r" }] });
  def("pullback-fail", { d: "Pullback that turns into a reversal: lower high and lower low after the bounce attempt.", n: 40, seed: 119, noise: 0.5, wick: 0.8,
    path: [[0, 100], [12, 128], [18, 116], [22, 124], [30, 106], [39, 96]], ann: [{ t: "m", i: 22, at: "h", tx: "Lower high", k: "r" }, { t: "m", i: 30, at: "l", tx: "Lower low: trend changed", k: "r" }] });
  def("fib-pullback", { d: "Fibonacci context: 38.2%, 50% and 61.8% retracement of a rise from ₹100 to ₹140; price pauses near 50%.", n: 44, seed: 120, noise: 0.5, wick: 0.8,
    path: [[0, 100], [20, 140], [28, 121], [33, 125], [43, 152]], ann: [
      { t: "h", y: 124.7, tx: "38.2%", k: "b", d: 1, lp: "l" }, { t: "h", y: 120, tx: "50%", k: "a", d: 1, lp: "l" }, { t: "h", y: 115.3, tx: "61.8%", k: "r", d: 1, lp: "l" }, { t: "m", i: 28, at: "l", tx: "Pauses near 50%", k: "g" }] });
  def("confluence-setup", { d: "Several independent things line up: uptrend, support zone, 20 EMA, low-volume pullback.", n: 56, seed: 121, noise: 0.5, wick: 0.8, ema: [20], vol: true, vsr: [[36, 46, 0.55]],
    path: [[0, 100], [14, 124], [22, 116], [34, 146], [46, 126], [55, 148]], ann: [
      { t: "z", y1: 120, y2: 124.5, tx: "Old resistance = support", k: "b", from: 20, to: 55, lx: 19 }, { t: "m", i: 46, at: "l", tx: "Pullback: support + EMA", k: "g", dx: 24 }] });
  def("weekly-context", { d: "WEEKLY chart (1 candle = 1 week): long uptrend and a major resistance zone above.", n: 60, seed: 122, noise: 1, wick: 1, path: [[0, 100], [20, 140], [30, 125], [50, 165], [59, 172]], ann: [
    { t: "z", y1: 164, y2: 172, tx: "Major resistance", k: "r", from: 30 }, { t: "s", i: 0, j: 20, tx: "Weekly uptrend", k: "g" }] });
  def("h4-entry", { d: "4-HOUR chart: finer entry timing but much more noise than daily candles.", n: 60, seed: 123, noise: 2.2, wick: 1.4, path: [[0, 100], [20, 108], [30, 102], [59, 124]], ann: [
    { t: "m", i: 31, at: "l", tx: "Possible entry", k: "g" }, { t: "s", i: 0, j: 29, tx: "Noisy: many false moves", k: "a" }] });

  /* ===== 14. Trade plans & risk ===== */
  def("trade-plan-long", { d: "Complete long plan for HYPOTHETICAL ABC Ltd.: Entry ₹125, Stop ₹118 (risk ₹7), Target ₹139 (2R).", n: 40, seed: 131, noise: 0.45, wick: 0.7,
    path: [[0, 100], [10, 120], [16, 126], [20, 119], [24, 125], [32, 136], [39, 140]], ann: [
      { t: "h", y: 125, from: 24, tx: "Entry ₹125", k: "b" }, { t: "h", y: 118, from: 24, tx: "Stop ₹118", k: "r", dy: 16 }, { t: "h", y: 139, from: 24, tx: "Target ₹139 (2R)", k: "g" }, { t: "m", i: 20, at: "l", tx: "Last swing low", k: "x" }] });
  def("trade-stop-structural", { d: "Structural stop: placed just below the last swing low (where the idea is proven wrong).", n: 36, seed: 132, noise: 0.45, wick: 0.7,
    path: [[0, 100], [10, 122], [16, 112], [26, 134], [35, 140]], ann: [{ t: "m", i: 16, at: "l", tx: "Swing low ₹111", k: "g" }, { t: "h", y: 109.5, from: 16, tx: "Stop below the low", k: "r", dy: 16 }, { t: "h", y: 126, from: 22, tx: "Entry", k: "b" }] });
  def("stop-arbitrary", { d: "Arbitrary 3% stop sits INSIDE normal noise: price dips through it, then the trend continues without you.", n: 40, seed: 133, noise: 0.6, wick: 1.1,
    path: [[0, 100], [12, 118], [16, 112], [20, 119], [26, 114], [30, 122], [39, 138]], ann: [
      { t: "h", y: 115.5, from: 16, tx: "3% stop (arbitrary)", k: "r", dy: 16 }, { t: "m", i: 26, at: "l", tx: "Stopped out, then trend resumes", k: "a" }] });
  def("stop-atr", { d: "ATR stops: 1, 1.5 and 2 ATR below entry (ATR ≈ ₹2 here). Wider stops survive noise but cost more per share. (ATR ≈ ₹2)", n: 40, seed: 134, noise: 0.9, wick: 0.9, atr: true,
    path: [[0, 100], [20, 120], [28, 114], [34, 124], [39, 128]], ann: [
      { t: "h", y: 124, from: 34, tx: "Entry ₹124", k: "b" }, { t: "h", y: 122, from: 34, tx: "1 ATR", k: "a", dy: 14 }, { t: "h", y: 121, from: 34, tx: "1.5 ATR", k: "a", dy: 14, dx: -70 }, { t: "h", y: 120, from: 34, tx: "2 ATR", k: "r", dy: 14, dx: -140 }] });
  def("trade-trailing", { d: "Trailing stop ratchets up under higher swing lows and never moves down.", n: 46, seed: 135, noise: 0.45, wick: 0.7,
    path: [[0, 100], [10, 120], [15, 113], [24, 134], [29, 126], [38, 150], [42, 143], [45, 138]], ann: [
      { t: "h", y: 111, from: 15, to: 22, tx: "Stop 1", k: "r", dy: 16 }, { t: "h", y: 124, from: 29, to: 36, tx: "Stop 2", k: "r", dy: 16 }, { t: "h", y: 141, from: 42, to: 45, tx: "Stop 3", k: "r", dy: 16 }, { t: "m", i: 45, at: "l", tx: "Stopped out in profit", k: "g" }] });
  def("trade-partial", { d: "Partial exit at +1R then stop moved to breakeven; remainder runs to a bigger target.", n: 40, seed: 136, noise: 0.45, wick: 0.7,
    path: [[0, 100], [10, 120], [16, 112], [20, 120], [30, 134], [34, 128], [39, 140]], ann: [
      { t: "h", y: 120, from: 20, tx: "Entry ₹120", k: "b" }, { t: "h", y: 112, from: 20, to: 26, tx: "Initial stop ₹112", k: "r", dy: 16 }, { t: "h", y: 128, from: 24, to: 28, tx: "+1R: sell half", k: "g" }, { t: "h", y: 120, from: 26, tx: "Stop moved to breakeven", k: "a", dy: 22 }] });
  def("gap-risk", { d: "Overnight gap: price opens BELOW the stop, so the real loss is bigger than the planned 1R.", n: 30, seed: 137, noise: 0.45, wick: 0.7,
    path: [[0, 100], [10, 118], [16, 112], [20, 120], [24, 118], [29, 104]], set: { 25: [-9, -8, -12, -10] }, ann: [
      { t: "h", y: 112, from: 20, tx: "Stop ₹112", k: "r", dy: 16 }, { t: "m", i: 25, at: "h", tx: "Gap down below stop", k: "r" }, { t: "h", y: 120, from: 20, to: 24, tx: "Entry ₹120", k: "b" }] });
  def("fomo-chase", { d: "FOMO: price already rose 30% in 6 days; the chased entry at the top has a huge stop distance and then pulls back.", n: 36, seed: 138, noise: 0.5, wick: 0.8,
    path: [[0, 100], [16, 101], [24, 134], [27, 133], [35, 118]], ann: [
      { t: "m", i: 24, at: "h", tx: "Chased entry (late)", k: "r", dx: 70 }, { t: "s", i: 17, j: 24, tx: "Vertical move", k: "a" }, { t: "m", i: 35, at: "l", tx: "Pullback hurts", k: "r" }] });

  /* ===== 15. Relative strength & misc ===== */
  def("rs-compare", { d: "Normalised comparison idea: stock trending stronger than its index (see the stock line vs index line described in text).", n: 40, seed: 141, noise: 0.5, wick: 0.7, path: [[0, 100], [39, 130]], ann: [
    { t: "t", i: 4, y: 115, tx: "Stronger stocks trend up faster than the index in the same period", k: "g" }] });
  def("uptrend-52wk", { d: "Stock near its 52-week high after a tidy consolidation.", n: 60, seed: 142, noise: 0.5, wick: 0.8, vol: true, vs: { 52: 2.4 },
    path: [[0, 100], [20, 124], [30, 118], [45, 140], [51, 138], [52, 148], [59, 156]], ann: [{ t: "h", y: 141, tx: "Old 52-week high", k: "r", d: 1, to: 52 }, { t: "m", i: 52, at: "h", tx: "New high on volume", k: "g" }] });
  def("vcp", { d: "Volatility contraction: each swing is smaller than the last, then a breakout attempt.", n: 56, seed: 143, noise: 0.35, wick: 0.7, vol: true, vsr: [[40, 49, 0.55]], vs: { 52: 2.4 },
    path: [[0, 100], [8, 126], [14, 108], [20, 124], [26, 114], [31, 123], [35, 118], [39, 122], [42, 120], [49, 121.5], [52, 128], [55, 134]], ann: [
      { t: "m", i: 8, at: "h", tx: "Big swing", k: "a" }, { t: "m", i: 20, at: "h", tx: "Smaller", k: "a" }, { t: "m", i: 31, at: "h", tx: "Smaller", k: "a" }, { t: "m", i: 52, at: "h", tx: "Breakout attempt", k: "g" }] });
  def("mean-reversion", { d: "Price stretches far below its 20 SMA: case A snaps back, case B keeps falling.", n: 60, seed: 144, noise: 0.5, wick: 0.8, sma: [20],
    path: [[0, 120], [14, 120], [24, 98], [32, 112], [40, 118], [46, 96], [59, 78]], ann: [{ t: "m", i: 24, at: "l", tx: "A: reverts to average", k: "g" }, { t: "m", i: 59, at: "l", tx: "B: keeps collapsing", k: "r" }] });
  def("uptrend-simple", { d: "Plain uptrend without labels — good for 'what is the trend?' questions.", n: 30, seed: 151, noise: 0.5, wick: 0.9, path: [[0, 100], [5, 111], [9, 105], [14, 121], [18, 113], [23, 133], [27, 126], [29, 137]], ann: [] });
  def("downtrend-simple", { d: "Plain downtrend without labels.", n: 30, seed: 152, noise: 0.5, wick: 0.9, path: [[0, 140], [5, 129], [9, 135], [14, 119], [18, 127], [23, 107], [27, 114], [29, 103]], ann: [] });
  def("range-simple", { d: "Plain sideways range without labels.", n: 30, seed: 153, noise: 0.5, wick: 0.9, path: [[0, 100], [4, 110], [8, 101], [12, 110.5], [16, 101.5], [20, 110], [24, 101], [29, 109]], ann: [] });

  /* ===== 16. Unlabelled challenge charts: ann holds the ANSWER (hidden until Show Answer) ===== */
  def("challenge-hh-hl", { d: "CHALLENGE: find HH/HL and the trend (answer reveals markers).", n: 30, seed: 161, noise: 0.5, wick: 0.9,
    path: [[0, 100], [4, 109], [8, 103], [13, 119], [17, 111], [22, 130], [26, 121], [29, 134]], ann: [
      { t: "m", i: 13, at: "h", tx: "HH", k: "g" }, { t: "m", i: 22, at: "h", tx: "HH", k: "g" }, { t: "m", i: 29, at: "h", tx: "HH", k: "g" }, { t: "m", i: 17, at: "l", tx: "HL", k: "g" }, { t: "m", i: 26, at: "l", tx: "HL", k: "g" }] });
  def("challenge-lh-ll", { d: "CHALLENGE: find LH/LL (answer reveals markers).", n: 30, seed: 162, noise: 0.5, wick: 0.9,
    path: [[0, 140], [4, 131], [8, 137], [13, 121], [17, 129], [22, 110], [26, 118], [29, 104]], ann: [
      { t: "m", i: 17, at: "h", tx: "LH", k: "r" }, { t: "m", i: 26, at: "h", tx: "LH", k: "r" }, { t: "m", i: 13, at: "l", tx: "LL", k: "r" }, { t: "m", i: 22, at: "l", tx: "LL", k: "r" }, { t: "m", i: 29, at: "l", tx: "LL", k: "r" }] });
  def("challenge-support", { d: "CHALLENGE: where is support? (answer shows the zone)", n: 34, seed: 163, noise: 0.45, wick: 0.8,
    path: [[0, 118], [6, 101], [11, 116], [17, 101.5], [22, 117], [28, 100.8], [33, 112]], ann: [{ t: "z", y1: 98.5, y2: 103, tx: "Support zone ~₹99–103", k: "g" }] });
  def("challenge-resistance", { d: "CHALLENGE: where is resistance? (answer shows the zone)", n: 34, seed: 164, noise: 0.45, wick: 0.8,
    path: [[0, 102], [6, 120], [11, 105], [17, 119.5], [22, 104], [28, 120.2], [33, 110]], ann: [{ t: "z", y1: 118.5, y2: 123, tx: "Resistance zone ~₹118–123", k: "r" }] });
  def("challenge-breakout", { d: "CHALLENGE: is this breakout strong or weak? (answer: strong — close above + volume)", n: 32, seed: 165, noise: 0.5, wick: 0.7, vol: true, vs: { 25: 2.7, 26: 1.5 },
    path: [[0, 100], [5, 112], [9, 104], [13, 112], [17, 105], [21, 112], [24, 113], [25, 121], [31, 130]], ann: [{ t: "z", y1: 110.5, y2: 114.2, tx: "Resistance", k: "r" }, { t: "m", i: 25, at: "h", tx: "Strong: close + volume", k: "g" }] });
  def("challenge-breakout-weak", { d: "CHALLENGE: strong or weak breakout? (answer: weak — wick only, low volume)", n: 32, seed: 166, noise: 0.5, wick: 0.7, vol: true, vs: { 25: 0.6 },
    path: [[0, 100], [5, 112], [9, 104], [13, 112], [17, 105], [21, 112], [25, 111], [31, 104]], set: { 25: [0.3, 8, -1.2, -0.3] }, ann: [{ t: "z", y1: 110.5, y2: 114.2, tx: "Resistance", k: "r" }, { t: "m", i: 25, at: "h", tx: "Weak: closes back inside", k: "r" }] });
  def("challenge-invalid", { d: "CHALLENGE: where does the trade become invalid? (answer shows stop below the swing low)", n: 36, seed: 167, noise: 0.45, wick: 0.7,
    path: [[0, 100], [10, 122], [16, 113], [22, 126], [28, 118], [35, 134]], ann: [{ t: "m", i: 16, at: "l", tx: "Swing low", k: "g" }, { t: "h", y: "l16-1.5", from: 16, tx: "Invalidation: close below here", k: "r", dy: 16 }, { t: "h", y: "h28", from: 28, tx: "Entry idea", k: "b" }] });
  def("challenge-uptrend-pullback", { d: "CHALLENGE: take or skip? (answer: healthy pullback in uptrend with support = TAKE candidate)", n: 40, seed: 168, noise: 0.5, wick: 0.8, ema: [20],
    path: [[0, 100], [18, 126], [26, 117], [30, 119], [39, 134]], ann: [{ t: "m", i: 26, at: "l", tx: "Pullback to EMA, structure intact", k: "g" }] });

  /* ===== 17. Day-1 context charts: time horizons ===== */
  def("horizon-compare", { d: "ONE long uptrend with brackets for scalper (minutes), day trader (hours), swing trader (days–weeks), investor (years). Uses spans only.", n: 60, seed: 171, noise: 0.8, wick: 1, path: [[0, 100], [15, 112], [22, 106], [40, 136], [48, 126], [59, 150]], ann: [
    { t: "s", i: 22, j: 40, tx: "Swing: days–weeks", k: "g" }, { t: "s", i: 0, j: 59, tx: "", k: "b" }, { t: "m", i: 59, at: "h", tx: "Investing: years", k: "b" }] });
  def("index-vs-stock", { d: "Index context: a hypothetical stock in an uptrend that dips when the market dips (use with text explaining index vs stock).", n: 40, seed: 172, noise: 0.5, wick: 0.8,
    path: [[0, 100], [14, 122], [20, 112], [39, 140]], ann: [{ t: "s", i: 15, j: 20, tx: "Market sell-off", k: "r" }, { t: "m", i: 39, at: "h", tx: "Recovers with market", k: "g" }] });

  /* ===== 18. Long synthetic trade-result examples for lessons ===== */
  def("trade-win-2r", { d: "Winning 2R trade: entry ₹100, stop ₹95 (risk ₹5), target ₹110 reached.", n: 32, seed: 181, noise: 0.35, wick: 0.6,
    path: [[0, 90], [8, 99], [12, 96], [16, 100], [22, 105], [28, 110.5], [31, 111]], ann: [
      { t: "h", y: 100, from: 16, tx: "Entry ₹100", k: "b" }, { t: "h", y: 95, from: 16, tx: "Stop ₹95", k: "r", dy: 16 }, { t: "h", y: 110, from: 16, tx: "Target ₹110 = +2R", k: "g" }] });
  def("trade-loss-1r", { d: "Losing 1R trade: entry ₹100, stop ₹95 hit.", n: 32, seed: 182, noise: 0.35, wick: 0.6,
    path: [[0, 90], [8, 99], [12, 96], [16, 100], [20, 98], [25, 94], [31, 90]], ann: [
      { t: "h", y: 100, from: 16, tx: "Entry ₹100", k: "b" }, { t: "h", y: 95, from: 16, tx: "Stop ₹95", k: "r", dy: 16 }, { t: "m", i: 25, at: "l", tx: "Stop hit: −1R", k: "r" }] });

  /* ===== 19. Strategy-specific ===== */
  def("s-ema20-good", { d: "20 EMA pullback GOOD: HH/HL structure, price above rising 20 & 50 EMA, pullback holds, entry on confirmation.", n: 70, seed: 191, noise: 0.5, wick: 0.8, ema: [20, 50],
    path: [[0, 100], [20, 118], [26, 110], [40, 140], [50, 128], [54, 131], [69, 158]], ann: [
      { t: "m", i: 50, at: "l", tx: "Pullback to 20 EMA", k: "g" }, { t: "h", y: "h54", from: 54, tx: "Entry: close > prior day high", k: "b" }, { t: "h", y: "l50-1", from: 50, to: 62, tx: "Stop", k: "r", dy: 16 }] });
  def("s-ema20-deep", { d: "20 EMA pullback BAD: too deep, closes below the 50 EMA and breaks structure.", n: 70, seed: 192, noise: 0.5, wick: 0.8, ema: [20, 50],
    path: [[0, 100], [20, 118], [26, 110], [40, 140], [48, 124], [56, 108], [69, 100]], ann: [{ t: "m", i: 56, at: "l", tx: "Deep: structure broken → skip", k: "r" }] });
  def("s-ema20-whipsaw", { d: "20 EMA pullback BAD: sideways whipsaw — no trend, EMA touches mean nothing.", n: 70, seed: 193, noise: 1.2, wick: 1.1, ema: [20, 50],
    path: [[0, 100], [8, 108], [16, 98], [24, 108], [32, 98], [40, 108], [48, 98], [56, 108], [64, 99], [69, 105]], ann: [{ t: "s", i: 20, j: 69, tx: "No trend: skip", k: "r" }] });
  def("s-sr-bounce", { d: "Support bounce in an uptrend with confirmation candle and defined stop below the zone.", n: 50, seed: 194, noise: 0.45, wick: 0.8,
    path: [[0, 100], [8, 118], [14, 106], [20, 120], [26, 108], [32, 124], [40, 109], [43, 112], [49, 126]], ann: [
      { t: "z", y1: 103.5, y2: 108.5, tx: "Support zone (3 reactions)", k: "g" }, { t: "m", i: 40, at: "l", tx: "Bounce", k: "g" }, { t: "h", y: 102.5, from: 40, tx: "Stop below zone", k: "r", dy: 16 }] });
  def("s-sr-knife", { d: "Support bounce SKIP: stock falling fast in a strong downtrend into support — 'catching a falling knife'.", n: 40, seed: 195, noise: 0.5, wick: 0.8,
    path: [[0, 140], [20, 112], [28, 100], [34, 96], [39, 84]], ann: [{ t: "z", y1: 97, y2: 102, tx: "Support (weak)", k: "g" }, { t: "m", i: 34, at: "l", tx: "Support breaks", k: "r" }] });

  /* sanity export of ids */
  BC.ids = function () { return Object.keys(BC.PRESETS); };
})(typeof window !== "undefined" ? window.BookCharts : require("./charts.js"));
