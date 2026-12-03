/* Pure HTML-string renderers for lessons, chapters and visuals (testable in Node). */
(function (root) {
  "use strict";
  var BC = root.BookCharts, esc = BC.esc;
  var uid = 0;

  function md(s) {
    s = esc(s == null ? "" : s);
    return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\n/g, "<br>");
  }
  function inr(n) { return "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 }); }
  var L = "ABCDE";
  var ICON = { g: "✓", r: "✕", a: "!", b: "i", v: "★" };

  /* ---------- visuals ---------- */
  function cap(v) { return v.cap ? "<figcaption>" + md(v.cap) + "</figcaption>" : ""; }
  function visual(v, o) {
    o = o || {};
    if (!v) return "";
    var inner = "";
    if (v.chart) {
      var cls = "cbox" + (v.lab === false ? " nolabels lock" : "") + (v.ans ? " noann" : "");
      var ctl = v.ans ? '<button class="mini" data-act="ann">Show answer on chart</button>' : '<button class="mini" data-act="labels">' + (v.lab === false ? "Show labels" : "Hide labels") + "</button>";
      inner = '<div class="' + cls + '">' + BC.render(v.chart) + '<div class="cctl">' + ctl + "</div></div>";
    } else if (v.flow) {
      inner = '<div class="flow">' + v.flow.map(function (s, i) { return '<span class="n" style="--i:' + (i * 2) + '">' + md(s) + "</span>" + (i < v.flow.length - 1 ? '<span class="ar" style="--i:' + (i * 2 + 1) + '">→</span>' : ""); }).join("") + "</div>";
    } else if (v.steps) {
      inner = '<ol class="vsteps">' + v.steps.map(function (s, i) { return '<li style="--i:' + i + '">' + md(s) + "</li>"; }).join("") + "</ol>";
    } else if (v.table) {
      inner = '<div class="tbl"><table><thead><tr>' + v.table.head.map(function (h) { return "<th>" + md(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        v.table.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + md(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    } else if (v.cards) {
      inner = '<div class="cards">' + v.cards.map(function (c, i) { var k = c.k || "b"; return '<div class="card ' + k + '" style="animation-delay:' + (i * 70) + 'ms"><span class="ico">' + ICON[k] + "</span> <b>" + md(c.t) + "</b><p>" + md(c.d) + "</p></div>"; }).join("") + "</div>";
    } else if (v.equity) {
      inner = BC.equity(v.equity);
    } else if (v.bars) {
      inner = BC.bars(v.bars, { note: v.note });
    } else if (v.pair) {
      return '<div class="pair">' + v.pair.map(function (p) { return visual(p, o); }).join("") + "</div>" + (v.cap ? '<p class="expl">' + md(v.cap) + "</p>" : "");
    } else if (v.trade) {
      inner = tradeCard(v.trade);
    } else if (v.text) {
      inner = '<div class="callout b">' + md(v.text) + "</div>";
    }
    return '<figure class="vis">' + inner + cap(v) + "</figure>";
  }

  function tradeCard(t) {
    var risk = t.entry - t.stop, rew = t.target - t.entry, rr = rew / risk;
    var tot = rew + risk, gh = rew / tot * 100;
    var rows = [["Entry", inr(t.entry)], ["Stop (invalidation)", inr(t.stop)], ["Target", inr(t.target)], ["Risk per share", inr(risk)], ["Reward per share", inr(rew)], ["Risk / Reward", "1 : " + (Math.round(rr * 100) / 100)]];
    if (t.capital && t.riskPct) {
      var maxRisk = t.capital * t.riskPct / 100, qty = Math.floor(maxRisk / risk);
      rows.push(["Max planned risk (" + t.riskPct + "% of " + inr(t.capital) + ")", inr(maxRisk)], ["Quantity", qty.toLocaleString("en-IN") + " shares"], ["Position value", inr(qty * t.entry)]);
    }
    return '<div class="trade"><div class="ladder" role="img" aria-label="Risk reward ladder"><div class="zone-g" style="height:' + gh.toFixed(1) + '%"></div><div class="zone-r" style="height:' + (100 - gh).toFixed(1) + '%"></div>' +
      '<div class="ln t" style="top:6%"><span>▲ Target ' + inr(t.target) + '</span></div><div class="ln e" style="top:' + gh.toFixed(1) + '%"><span>● Entry ' + inr(t.entry) + '</span></div><div class="ln s" style="top:94%"><span>▼ Stop ' + inr(t.stop) + "</span></div></div>" +
      '<div><b>' + esc(t.name || "ABC Ltd.") + ' <span class="chip">HYPOTHETICAL EXAMPLE</span></b><div class="tstats" style="margin-top:8px">' + rows.map(function (r) { return "<div><span>" + esc(r[0]) + "</span><b>" + r[1] + "</b></div>"; }).join("") + "</div></div></div>";
  }

  /* ---------- interactive blocks ---------- */
  function mcq(q, o) {
    o = o || {};
    return '<div class="mcq"' + (o.unlock ? ' data-unlock="1"' : "") + (o.qk ? ' data-qk="' + esc(o.qk) + '" data-qi="' + o.qi + '" data-qt="' + o.qt + '"' : "") + ' data-ans="' + q.answer + '"><div class="q">' + md(q.q) + '</div><div class="opts">' +
      q.options.map(function (t, i) { return '<button class="opt" data-act="opt" data-i="' + i + '"><b>' + L[i] + "</b><span>" + md(t) + "</span></button>"; }).join("") +
      '</div><div class="mx" hidden></div><template class="expl-t">' + md(q.explain) + '</template><button class="mini retry" data-act="retry" hidden>↺ Try again</button></div>';
  }
  function quizGroup(qs, key) {
    return '<div class="quiz" data-qkey="' + esc(key) + '" data-total="' + qs.length + '">' + qs.map(function (q) { return mcq(q); }).join("") + '<div class="score" hidden></div></div>';
  }
  function takeskip(t, key) {
    var facts = Object.keys(t.facts || {}).map(function (k) { return "<div><b>" + esc(k) + "</b>" + md(t.facts[k]) + "</div>"; }).join("");
    return '<div class="tsx" data-ans="' + t.answer + '" data-key="' + esc(key || "") + '">' + visual(t.v) + '<div class="ts-facts">' + facts + "</div>" +
      '<div class="ts-act"><button class="btn take" data-act="ts" data-pick="take">✓ TAKE</button><button class="btn skip" data-act="ts" data-pick="skip">✕ SKIP</button></div>' +
      '<div class="ts-res" hidden></div><template class="expl-t">' + md(t.explain) + "</template></div>";
  }
  function reveal(r) {
    return '<div class="reveal-box"><button class="btn sec2" data-act="rv">👁 ' + md(r.label) + '</button><div class="rv" hidden>' + md(r.text) + (r.v ? visual(r.v) : "") + "</div></div>";
  }
  function widget(name) {
    var id = "w" + (++uid);
    if (name === "possize") return '<div class="widget" data-w="possize" id="' + id + '"><h4>📐 Position-Size Calculator</h4><div class="grid2">' +
      f("cap", "Trading capital (₹)", 500000) + f("rp", "Risk per trade (%)", 1, "0.1") + f("en", "Entry price (₹)", 1000) + f("sl", "Stop price (₹)", 950) + '</div><div class="out">' +
      o("o1", "Max planned risk") + o("o2", "Risk per share") + o("o3", "Quantity") + o("o4", "Position value") + '</div><div class="warn" role="status"></div><p class="expl"></p></div>';
    if (name === "rr") return '<div class="widget" data-w="rr" id="' + id + '"><h4>⚖️ Risk / Reward Calculator</h4><div class="grid3">' + f("re", "Entry (₹)", 1000) + f("rs", "Stop (₹)", 950) + f("rt", "Target (₹)", 1100) +
      '</div><div class="out">' + o("o1", "Risk per share") + o("o2", "Reward per share") + o("o3", "Risk : Reward") + o("o4", "Result if target hit") + '</div><div class="warn" role="status"></div><p class="expl"></p></div>';
    if (name === "expectancy") return '<div class="widget" data-w="expectancy" id="' + id + '"><h4>🎯 Expectancy Calculator</h4><div class="grid3">' + f("wr", "Win rate (%)", 45) + f("aw", "Average win (R)", 2, "0.1") + f("al", "Average loss (R)", 1, "0.1") +
      '</div><div class="out">' + o("o1", "Expectancy per trade") + o("o2", "Per 100 trades") + o("o3", "Break-even win rate") + o("o4", "Verdict") + '</div><p class="expl">Expectancy = (win rate × average win) − (loss rate × average loss). Example / Synthetic numbers only.</p></div>';
    return "";
    function f(k, label, v, step) { return '<div class="fld"><label for="' + id + k + '">' + label + '</label><input id="' + id + k + '" data-f="' + k + '" type="number" inputmode="decimal" value="' + v + '"' + (step ? ' step="' + step + '"' : "") + "></div>"; }
    function o(k, label) { return '<div><small>' + label + '</small><b data-o="' + k + '">–</b></div>'; }
  }
  function calcWidget(el) {
    var g = function (k) { return parseFloat(el.querySelector('[data-f="' + k + '"]').value); };
    var set = function (k, v) { el.querySelector('[data-o="' + k + '"]').textContent = v; };
    var warn = el.querySelector(".warn"), ex = el.querySelector(".expl"), w = el.dataset.w;
    if (w === "possize") {
      var cap = g("cap"), rp = g("rp"), en = g("en"), sl = g("sl"), risk = cap * rp / 100, rps = en - sl;
      if (!(rps > 0)) { ["o1", "o2", "o3", "o4"].forEach(function (k) { set(k, "–"); }); warn.textContent = "⚠ For a long trade the stop must be below the entry price."; ex.textContent = ""; return; }
      var q = Math.floor(risk / rps), val = q * en;
      set("o1", inr(risk)); set("o2", inr(rps)); set("o3", q.toLocaleString("en-IN") + " shares"); set("o4", inr(val));
      warn.textContent = val > cap ? "⚠ Position value is more than your capital. Reduce quantity or skip the trade." : "";
      ex.textContent = "You accept losing " + inr(risk) + " if the stop is hit. Each share risks " + inr(rps) + ". So " + inr(risk) + " ÷ " + inr(rps) + " = " + q + " shares (rounded down). Gaps and slippage can make a real loss bigger.";
    } else if (w === "rr") {
      var e = g("re"), s = g("rs"), t = g("rt"), rk = e - s, rw = t - e;
      if (!(rk > 0) || !(rw > 0)) { ["o1", "o2", "o3", "o4"].forEach(function (k) { set(k, "–"); }); warn.textContent = "⚠ Long trade: stop < entry < target."; ex.textContent = ""; return; }
      var r = rw / rk; warn.textContent = "";
      set("o1", inr(rk)); set("o2", inr(rw)); set("o3", "1 : " + r.toFixed(2)); set("o4", "+" + r.toFixed(2) + "R");
      ex.textContent = "You risk " + inr(rk) + " to try to make " + inr(rw) + ". A good ratio does not make a bad setup good.";
    } else if (w === "expectancy") {
      var wr = g("wr") / 100, aw = g("aw"), al = g("al"), ev = wr * aw - (1 - wr) * al;
      set("o1", (ev >= 0 ? "+" : "") + ev.toFixed(2) + "R"); set("o2", (ev * 100 >= 0 ? "+" : "") + (ev * 100).toFixed(0) + "R");
      set("o3", (al / (aw + al) * 100).toFixed(1) + "%"); set("o4", ev > 0 ? "Positive" : ev < 0 ? "Negative" : "Break-even");
    }
  }

  /* ---------- generic block renderer ---------- */
  function sec(icon, title, html, cls) { return '<section class="sec ' + (cls || "") + '"><h3 class="sh"><span class="ic">' + icon + "</span>" + title + "</h3>" + html + "</section>"; }
  function block(b, ctx) {
    ctx = ctx || {};
    if (b.p != null) return "<p>" + md(b.p) + "</p>";
    if (b.h != null) return "<h2>" + md(b.h) + "</h2>";
    if (b.list) return '<ul class="pts">' + b.list.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>";
    if (b.steps) return visual({ steps: b.steps });
    if (b.v) return visual(b.v);
    if (b.ask) return mcq(b.ask);
    if (b.reveal) return reveal(b.reveal);
    if (b.takeskip) return takeskip(b.takeskip, ctx.key + "-ts" + (ctx.n || 0));
    if (b.callout) return '<div class="callout ' + (b.callout.k || "b") + '"><b>' + md(b.callout.t) + "</b>" + md(b.callout.d) + "</div>";
    if (b.checklist) return '<div class="widget"><h4>☑ Printable checklist</h4>' + b.checklist.map(function (x) { return '<label class="chk" style="display:flex;gap:8px;padding:5px 0"><input type="checkbox"> <span>' + md(x) + "</span></label>"; }).join("") + '<button class="mini" data-act="print" style="margin-top:8px">🖨 Print / Save as PDF</button></div>';
    if (b.widget) return widget(b.widget);
    if (b.quiz) return quizGroup(b.quiz, ctx.key + "-q" + (ctx.n || 0));
    if (b.code) return '<pre class="code">' + esc(b.code) + "</pre>";
    if (b.link) return '<p><a class="btn" href="' + esc(b.link.to) + '">' + md(b.link.label) + " →</a></p>";
    if (b.kv) return '<div class="kv">' + Object.keys(b.kv).map(function (k) { return "<div>" + md(k) + "</div><div>" + md(b.kv[k]) + "</div>"; }).join("") + "</div>";
    return "";
  }

  /* ---------- lesson pages ---------- */
  function exSec(icon, label, o, cls) {
    if (!o) return "";
    var pts = o.points && o.points.length ? '<ul class="pts">' + o.points.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>" : "";
    return sec(icon, label + (o.title ? " — " + md(o.title) : ""), visual(o.v) + "<p>" + md(o.text) + "</p>" + pts, cls);
  }
  function dayPages(d, n, partName) {
    var key = "day-" + n, pages = [];
    var learn = '<ul class="learn">' + d.learn.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>";
    pages.push({ t: "Start", h: '<div class="eyebrow">Day ' + n + " of 90 · " + esc(partName || "") + "</div><h1>" + md(d.title) + '</h1><div class="meta"><span class="chip">⏱ ' + esc(d.time) + '</span><span class="chip">Hypothetical &amp; synthetic examples</span></div><div data-slot="dprog"></div>' +
      sec("🎯", "Today you will learn", learn) + sec("💡", "Why this matters", "<p>" + md(d.why) + "</p>") +
      '<div class="callout b"><b>How this lesson works</b>Look → Understand → Practice → Decide → Check answer → Repeat. Charts first. Explanations second.</div>' });
    var terms = d.terms && d.terms.length ? '<div class="kv">' + d.terms.map(function (t) { return "<div>" + md(t.t) + "</div><div>" + md(t.d) + "</div>"; }).join("") + "</div>" : "";
    pages.push({ t: "See it first", h: sec("👁️", "See it first", visual(d.see.v) + "<p>" + md(d.see.cap) + "</p>") + sec("❓", "What do you see?", mcq(d.ask, { unlock: true })) +
      sec("📝", "Simple explanation", d.explain.map(function (p) { return "<p>" + md(p) + "</p>"; }).join("") + terms) });
    pages.push({ t: "Examples", h: exSec("✅", "Example 1", d.ex1, "good") + exSec("🔄", "Example 2", d.ex2, "good") });
    var bf = exSec("🚫", "Bad example", d.bad, "bad") + (d.failed ? exSec("📉", "Failed example", d.failed, "fail") + '<div class="callout a"><b>Failed ≠ wrong</b>A good setup can still lose. The stop did its job. Accept 1R loss and move on.</div>' : "");
    pages.push({ t: "Bad & failed", h: bf });
    var ch = d.challenge, chh = sec("🧩", "Chart challenge", visual(ch.v) + "<p><strong>" + md(ch.q) + "</strong></p>" +
      (ch.steps ? '<ol class="vsteps">' + ch.steps.map(function (s, i) { return '<li style="--i:' + i + '">' + md(s) + "</li>"; }).join("") + "</ol>" : "") +
      '<div class="reveal-box"><button class="btn sec2" data-act="rvch">👁 Show answer</button><div class="rv" hidden>' + md(ch.answer) + "</div></div>");
    if (d.identify && d.identify.length) chh += sec("🔎", "Now you try — identify", d.identify.map(function (q) { return visual(q.v) + mcq(q); }).join(""));
    if (d.takeskip) chh += sec("⚖️", "Take or skip?", takeskip(d.takeskip, key + "-ts"));
    pages.push({ t: "Challenge", h: chh });
    var pr = d.practice;
    pages.push({ t: "Practice", h: sec("🛠️", "Practice", "<p>" + md(pr.task) + "</p>" + (pr.steps ? '<ol class="vsteps">' + pr.steps.map(function (s, i) { return '<li style="--i:' + i + '">' + md(s) + "</li>"; }).join("") + "</ol>" : "") +
      '<div class="reveal-box"><button class="btn sec2" data-act="rv">👁 Show answer</button><div class="rv" hidden>' + md(pr.answer) + "</div></div>") +
      (d.widget ? sec("🧮", "Try the calculator", widget(d.widget)) : "") + sec("🗒️", "My notes", '<div data-slot="notes"></div>') });
    pages.push({ t: "Quiz & rule", h: sec("🧠", "Quick quiz", quizGroup(d.quiz, key + "-quiz")) + '<div class="rule"><small>Today’s rule</small>' + md(d.rule) + '</div><div class="complete" data-slot="complete"></div>' +
      '<p class="disc">Education only. Not financial advice. Examples are hypothetical or synthetic and are not recommendations to buy or sell any security.</p>' });
    return pages;
  }

  function cpPages(c) {
    var key = "cp-" + c.week;
    var rev = c.review.map(function (r) { return '<a class="row" href="#/day/' + r.day + '/1"><div><b>Day ' + r.day + '</b><small>' + md(r.why) + '</small></div><span class="go">Review →</span></a>'; }).join("");
    return [
      { t: "Overview", h: '<div class="eyebrow">Weekly checkpoint · after Day ' + c.after + "</div><h1>" + md(c.title) + '</h1><div class="meta"><span class="chip">⏱ 20–30 min</span><span class="chip">5 questions · 3 charts · 1 Take/Skip</span></div>' +
        sec("📚", "Topics completed", '<ul class="learn">' + c.topics.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>") +
        sec("🔁", "If you miss a question, review", '<div class="list">' + rev + "</div>") },
      { t: "Quiz", h: sec("🧠", "Five-question quiz", quizGroup(c.quiz, key + "-quiz")) },
      { t: "Chart ID", h: sec("🔎", "Three chart-identification exercises", c.identify.map(function (q) { return visual(q.v) + mcq(q); }).join("")) },
      { t: "Take or Skip", h: sec("⚖️", "Take or skip challenge", takeskip(c.takeskip, key + "-ts")) + '<div class="complete" data-slot="complete"></div><p class="disc">Education only. Not financial advice.</p>' }
    ];
  }

  function chapPages(c) {
    var key = "chap-" + c.id;
    return c.pages.map(function (p, i) {
      var n = 0, body = p.blocks.map(function (b) { n++; return block(b, { key: key + "-" + i, n: n }); }).join("");
      var head = i === 0 ? '<div class="eyebrow">' + esc(c.part) + "</div><h1>" + md(c.title) + '</h1><div class="meta"><span class="chip">⏱ ' + esc(c.time || "45–60 min") + '</span><span class="chip">Hypothetical &amp; synthetic examples</span></div>' : '<div class="eyebrow">' + esc(c.title) + "</div>";
      var tail = i === c.pages.length - 1 ? '<div class="complete" data-slot="complete"></div><p class="disc">Education only. Not financial advice. Examples are hypothetical or synthetic and are not recommendations to buy or sell any security.</p>' : "";
      return { t: p.title, h: head + (i === 0 ? "" : "<h2>" + md(p.title) + "</h2>") + (i === 0 ? "<h2>" + md(p.title) + "</h2>" : "") + body + tail };
    });
  }

  /* ---------- journal statistics ---------- */
  function tradeCalc(t) {
    var risk = t.entry - t.stop, gross = (t.exit - t.entry) * t.qty, net = gross - (t.costs || 0);
    var R = risk > 0 && t.qty > 0 ? net / (risk * t.qty) : 0;
    return { risk: risk, gross: gross, net: net, R: R, win: net > 0 };
  }
  function stats(recs) {
    var s = { n: recs.length };
    if (!recs.length) return s;
    var cs = recs.map(function (r) { return Object.assign({}, r, tradeCalc(r)); });
    var wins = cs.filter(function (c) { return c.R > 0; }), loss = cs.filter(function (c) { return c.R <= 0; });
    s.wins = wins.length; s.losses = loss.length; s.winRate = wins.length / cs.length;
    s.avgWin = wins.length ? wins.reduce(function (a, c) { return a + c.R; }, 0) / wins.length : 0;
    s.avgLoss = loss.length ? Math.abs(loss.reduce(function (a, c) { return a + c.R; }, 0) / loss.length) : 0;
    s.expectancy = s.winRate * s.avgWin - (1 - s.winRate) * s.avgLoss;
    var gp = wins.reduce(function (a, c) { return a + c.R; }, 0), gl = Math.abs(loss.reduce(function (a, c) { return a + c.R; }, 0));
    s.pf = gl === 0 ? (gp > 0 ? Infinity : 0) : gp / gl;
    var eq = 0, peak = 0, dd = 0, streak = 0, ms = 0;
    cs.forEach(function (c) { eq += c.R; peak = Math.max(peak, eq); dd = Math.min(dd, eq - peak); if (c.R <= 0) { streak++; ms = Math.max(ms, streak); } else streak = 0; });
    s.maxDD = dd; s.streak = ms; s.totalR = eq;
    s.net = cs.reduce(function (a, c) { return a + c.net; }, 0);
    s.avgDays = cs.reduce(function (a, c) { return a + (c.days || 0); }, 0) / cs.length;
    var sr = cs.map(function (c) { return c.R; }).sort(function (a, b) { return a - b; });
    s.median = sr.length % 2 ? sr[(sr.length - 1) / 2] : (sr[sr.length / 2 - 1] + sr[sr.length / 2]) / 2;
    s.best = sr[sr.length - 1]; s.worst = sr[0];
    s.rs = cs.map(function (c) { return c.R; });
    return s;
  }

  root.BookRender = { md: md, visual: visual, mcq: mcq, takeskip: takeskip, block: block, dayPages: dayPages, cpPages: cpPages, chapPages: chapPages, widget: widget, calcWidget: calcWidget, stats: stats, tradeCalc: tradeCalc, inr: inr, sec: sec, quizGroup: quizGroup };
  if (typeof module !== "undefined") module.exports = root.BookRender;
})(typeof window !== "undefined" ? window : globalThis);
