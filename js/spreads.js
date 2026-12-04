/* Turns lessons / checkpoints / chapters into book SPREADS: {t, l, r, tone}
   l = HTML for the left page, r = HTML for the right page (usually the chart or visual).
   One idea per spread: look first, then read, then try. Pure functions (testable in Node). */
(function (root) {
  "use strict";
  var R = root.BookRender, md = R.md, visual = R.visual, esc = root.BookCharts.esc;

  function words(h) { return String(h).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length; }
  function lbl(icon, text, tone) { return '<div class="lbl ' + (tone || "") + '"><span class="ic">' + icon + "</span>" + text + "</div>"; }
  function pts(a, cls) { return a && a.length ? '<ul class="pts ' + (cls || "") + '">' + a.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>" : ""; }
  function steps(a) { return a && a.length ? '<ol class="vsteps">' + a.map(function (s, i) { return '<li style="--i:' + i + '">' + md(s) + "</li>"; }).join("") + "</ol>" : ""; }
  var ART = '<svg class="art" viewBox="0 0 220 90" aria-hidden="true"><g stroke-width="2"><line x1="14" x2="14" y1="38" y2="80" stroke="var(--c-g)"/><rect x="8" y="50" width="12" height="22" fill="var(--c-g)" stroke="var(--c-g)"/><line x1="44" x2="44" y1="30" y2="70" stroke="var(--c-r)"/><rect x="38" y="36" width="12" height="26" fill="var(--c-r)" stroke="var(--c-r)"/><line x1="74" x2="74" y1="24" y2="62" stroke="var(--c-g)"/><rect x="68" y="30" width="12" height="24" fill="var(--c-g)" stroke="var(--c-g)"/><line x1="104" x2="104" y1="14" y2="54" stroke="var(--c-g)"/><rect x="98" y="20" width="12" height="28" fill="var(--c-g)" stroke="var(--c-g)"/><line x1="134" x2="134" y1="20" y2="52" stroke="var(--c-r)"/><rect x="128" y="26" width="12" height="18" fill="var(--c-r)" stroke="var(--c-r)"/><line x1="164" x2="164" y1="8" y2="46" stroke="var(--c-g)"/><rect x="158" y="12" width="12" height="26" fill="var(--c-g)" stroke="var(--c-g)"/><line x1="194" x2="194" y1="2" y2="38" stroke="var(--c-g)"/><rect x="188" y="6" width="12" height="24" fill="var(--c-g)" stroke="var(--c-g)"/></g></svg>';
  function decor(title, sub, icon) {
    return '<div class="decor"><div class="dglyph">' + (icon || "📈") + '</div><div class="dtitle">' + md(title) + "</div>" + (sub ? '<div class="dsub">' + md(sub) + "</div>" : "") + ART + "</div>";
  }
  function tsLeft(t, key) {
    var facts = Object.keys(t.facts || {}).map(function (k) { return "<div><b>" + esc(k) + "</b>" + md(t.facts[k]) + "</div>"; }).join("");
    return '<div class="tsx" data-ans="' + t.answer + '" data-key="' + esc(key || "") + '"><div class="ts-facts">' + facts + "</div>" +
      '<div class="ts-act"><button class="btn take" data-act="ts" data-pick="take">✓ TAKE</button><button class="btn skip" data-act="ts" data-pick="skip">✕ SKIP</button></div>' +
      '<div class="ts-res" hidden></div><template class="expl-t">' + md(t.explain) + "</template></div>";
  }
  function tsSpread(t, key, title) { return { t: title || "Take or skip", tone: "ts", l: lbl("⚖️", "Take or skip?") + '<p class="big">Read the facts. Look at the chart. Decide.</p>' + tsLeft(t, key), r: visual(t.v) }; }
  function mcqSpread(q, key, i, n, label, icon, o) {
    return { t: label, tone: "q", l: lbl(icon, label + (n > 1 ? " · " + (i + 1) + "/" + n : "")) + R.mcq(q, o), r: q.v ? visual(q.v) : null };
  }
  function quizSide(i, n) {
    var dots = ""; for (var k = 0; k < n; k++) dots += '<i class="' + (k === i ? "on" : k < i ? "past" : "") + '"></i>';
    return '<div class="qside"><div class="qbig">' + (i + 1) + '</div><div class="qof">of ' + n + '</div><div class="qdots">' + dots + '</div><p class="hint">Pick an answer. Then read why. Wrong answers teach too.</p>' + ART + "</div>";
  }
  function quizSpreads(qs, qk) {
    return qs.map(function (q, i) { var s = mcqSpread(q, qk, i, qs.length, "Quick quiz", "🧠", { qk: qk, qi: i, qt: qs.length }); s.r = quizSide(i, qs.length); return s; });
  }
  function exSpread(label, icon, o, tone, extra) {
    return { t: label, tone: tone, l: lbl(icon, label, tone) + (o.title ? "<h2>" + md(o.title) + "</h2>" : "") + "<p>" + md(o.text) + "</p>" + pts(o.points) + (extra || ""), r: visual(o.v) };
  }

  /* ---------- DAY ---------- */
  function daySpreads(d, n, part) {
    var key = "day-" + n, S = [];
    S.push({
      t: "Start", tone: "open",
      l: '<div class="opener"><div class="eyebrow">DAY</div><div class="dayno">' + n + '</div><div class="of">of 90</div><h1>' + md(d.title) + '</h1><div class="meta"><span class="chip">' + esc(part || "") + '</span><span class="chip">⏱ ' + esc(d.time) + '</span></div><div data-slot="dprog"></div><p class="hint">Turn the page → or press the right arrow key</p></div>',
      r: lbl("🎯", "Today you will learn") + '<ul class="learn">' + d.learn.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>" + lbl("💡", "Why this matters") + "<p>" + md(d.why) + "</p>" +
        '<div class="callout b"><b>How this lesson works</b>Look → Understand → Practice → Decide → Check answer → Repeat. Charts first. Explanations second.</div>'
    });
    S.push({ t: "See it first", tone: "see", l: lbl("👁️", "See it first") + '<p class="big">' + md(d.see.cap) + "</p>" + lbl("❓", "What do you see?") + R.mcq(d.ask, { unlock: true }), r: visual(d.see.v) });
    var terms = d.terms && d.terms.length ? '<div class="kv">' + d.terms.map(function (t) { return "<div>" + md(t.t) + "</div><div>" + md(t.d) + "</div>"; }).join("") + "</div>" : "";
    var sv = d.see.v;
    S.push({
      t: "Simple explanation", tone: "explain",
      l: lbl("📝", "Simple explanation") + d.explain.map(function (p, i) { return '<p class="' + (i === 0 ? "dropcap" : "") + '">' + md(p) + "</p>"; }).join("") + terms,
      r: sv && sv.chart ? visual({ chart: sv.chart, cap: "Same chart, now with labels. Read it again." }) : decor(d.title, "Explained in short, simple sentences", "📝")
    });
    var deep = root.BOOK && root.BOOK.deep && root.BOOK.deep[n];
    if (deep) {
      var N = deep.sections.length;
      deep.sections.forEach(function (s, i) {
        S.push({
          t: s.h, tone: "explain",
          l: lbl("📖", "Go deeper · " + (i + 1) + " of " + N) + "<h2>" + md(s.h) + "</h2>" + s.p.map(function (p, j) { return '<p class="' + (i === 0 && j === 0 ? "dropcap" : "") + '">' + md(p) + "</p>"; }).join("") +
            (s.tip ? '<div class="callout g"><b>💡 ' + md(s.tipT || "Think of it like this") + "</b>" + md(s.tip) + "</div>" : ""),
          r: visual(s.v)
        });
      });
      S.push({ t: "Mistakes and recap", tone: "fail", l: lbl("⚠️", "Common mistakes") + pts(deep.mistakes, "bad"), r: lbl("✅", "Recap — remember this") + pts(deep.recap, "good") + ART });
    }
    S.push(exSpread("Example 1", "✅", d.ex1, "good"));
    S.push(exSpread("Example 2", "🔄", d.ex2, "good"));
    S.push(exSpread("Bad example", "🚫", d.bad, "bad"));
    if (d.failed) S.push(exSpread("Failed example", "📉", d.failed, "fail", '<div class="callout a"><b>Failed does not mean wrong</b>A good setup can still lose. The stop did its job. Accept the 1R loss and move on.</div>'));
    var ch = d.challenge;
    S.push({ t: "Chart challenge", tone: "challenge", l: lbl("🧩", "Chart challenge") + '<p class="big"><strong>' + md(ch.q) + "</strong></p>" + steps(ch.steps) + '<div class="reveal-box"><button class="btn sec2" data-act="rvch">👁 Show answer</button><div class="rv" hidden>' + md(ch.answer) + "</div></div>", r: visual(ch.v) });
    (d.identify || []).forEach(function (q, i) { S.push(mcqSpread(q, key, i, d.identify.length, "Now you try", "🔎")); });
    if (d.takeskip) S.push(tsSpread(d.takeskip, key + "-ts"));
    var pr = d.practice;
    S.push({
      t: "Practice", tone: "practice",
      l: lbl("🛠️", "Practice") + "<p>" + md(pr.task) + "</p>" + steps(pr.steps) + '<div class="reveal-box"><button class="btn sec2" data-act="rv">👁 Show answer</button><div class="rv" hidden>' + md(pr.answer) + "</div></div>",
      r: (d.widget ? lbl("🧮", "Try the calculator") + R.widget(d.widget) : "") + lbl("🗒️", "My notes") + '<div data-slot="notes"></div>'
    });
    quizSpreads(d.quiz, key + "-quiz").forEach(function (s) { S.push(s); });
    S.push({
      t: "Today’s rule", tone: "rule",
      l: lbl("📌", "Today’s rule") + '<div class="rule"><small>Remember this</small>' + md(d.rule) + "</div>",
      r: lbl("🏁", "Lesson complete") + '<div class="score" data-qk="' + key + '-quiz" hidden></div><div class="complete" data-slot="complete"></div><div data-slot="nextup"></div><p class="disc">Education only. Not financial advice. Examples are hypothetical or synthetic and are not recommendations to buy or sell any security.</p>'
    });
    return S;
  }

  /* ---------- CHECKPOINT ---------- */
  function cpSpreads(c) {
    var key = "cp-" + c.week, S = [];
    var rev = c.review.map(function (r) { return '<a class="row" href="#/day/' + r.day + '/1"><div><b>Day ' + r.day + "</b><small>" + md(r.why) + '</small></div><span class="go">Review →</span></a>'; }).join("");
    S.push({
      t: "Overview", tone: "open",
      l: '<div class="opener"><div class="eyebrow">WEEKLY CHECKPOINT · AFTER DAY ' + c.after + "</div><h1>" + md(c.title) + '</h1><div class="meta"><span class="chip">⏱ 20–30 min</span><span class="chip">5 questions · 3 charts · 1 Take/Skip</span></div><p class="hint">Turn the page to begin →</p></div>',
      r: lbl("📚", "Topics completed") + '<ul class="learn">' + c.topics.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>" + lbl("🔁", "If you miss a question, review") + '<div class="list">' + rev + "</div>"
    });
    quizSpreads(c.quiz, key + "-quiz").forEach(function (s) { S.push(s); });
    c.identify.forEach(function (q, i) { S.push(mcqSpread(q, key, i, c.identify.length, "Chart identification", "🔎")); });
    S.push(tsSpread(c.takeskip, key + "-ts", "Take or skip"));
    S.push({ t: "Done", tone: "rule", l: lbl("🏁", "Checkpoint finished") + "<p class=\"big\">Read the explanation after every answer. Review any lesson linked on the first page.</p>" + '<div class="score" data-qk="' + key + '-quiz" hidden></div>', r: '<div class="complete" data-slot="complete"></div><p class="disc">Education only. Not financial advice.</p>' + ART });
    return S;
  }

  /* ---------- CHAPTER (generic blocks) ---------- */
  function isText(b) { return b.p != null || b.h != null || b.list || b.steps || b.callout || b.kv || b.code || b.link || b.reveal || b.checklist || b.widget || b.ask; }
  function chapSpreads(c) {
    var key = "chap-" + c.id, S = [];
    var toc = '<ol class="chapcontents">' + c.pages.map(function (p) { return "<li>" + md(p.title) + "</li>"; }).join("") + "</ol>";
    S.push({
      t: "Opener", tone: "open",
      l: '<div class="opener"><div class="eyebrow">' + esc(c.part) + "</div><h1>" + md(c.title) + '</h1><div class="meta"><span class="chip">⏱ ' + esc(c.time || "45–60 min") + '</span><span class="chip">Hypothetical &amp; synthetic examples</span></div><p class="hint">Turn the page → or press the right arrow key</p></div>',
      r: lbl("📑", "In this chapter") + toc + '<div class="callout b"><b>How to read this</b>Look at the picture first. Try the question. Then check the answer.</div>'
    });
    c.pages.forEach(function (p, pi) {
      var cur = { l: [], r: null }, first = true, bn = 0;
      function head() { var h = first ? "<h2 class=\"ph\">" + md(p.title) + "</h2>" : '<div class="cont">' + md(p.title) + " · continued</div>"; first = false; return h; }
      function flush() {
        if (!cur.l.length && cur.r == null) return;
        var l = cur.l.slice(), r = cur.r;
        if (r == null) {
          if (l.length >= 2) {
            var tot = l.reduce(function (a, x) { return a + words(x); }, 0), acc = 0, cut = 1;
            for (var i = 0; i < l.length; i++) { acc += words(l[i]); if (acc >= tot / 2) { cut = i + 1; break; } }
            if (cut >= l.length) cut = l.length - 1;
            r = '<div class="cont">' + md(p.title) + "</div>" + l.slice(cut).join(""); l = l.slice(0, cut);
          } else r = decor(p.title, c.title, "📈");
        }
        if (!l.length) l = ['<p class="big">Study the picture. What do you notice? Then turn the page.</p>'];
        S.push({ t: p.title, tone: "chap", l: head() + l.join(""), r: r });
        cur = { l: [], r: null };
      }
      p.blocks.forEach(function (b) {
        bn++;
        if (b.v) { if (cur.r != null) flush(); cur.r = visual(b.v); return; }
        if (b.takeskip) { if (cur.r != null || cur.l.length) flush(); cur.r = visual(b.takeskip.v); cur.l.push(lbl("⚖️", "Take or skip?") + tsLeft(b.takeskip, key + "-" + pi + "-ts" + bn)); flush(); return; }
        if (b.quiz) { flush(); quizSpreads(b.quiz, key + "-" + pi + "-q" + bn).forEach(function (s) { S.push(s); }); return; }
        var html = R.block(b, { key: key + "-" + pi, n: bn });
        var w = words(html), cw = cur.l.reduce(function (a, x) { return a + words(x); }, 0);
        if (cur.l.length && cw + w > 230) flush();
        cur.l.push(html);
        if (b.ask) flush();
      });
      flush();
    });
    var sm = /^strat-(\d+)$/.exec(c.id);
    if (sm) S.push({ t: "Backtest this strategy", tone: "challenge", l: lbl("🧪", "Backtest this strategy") + '<p class="big">Run these exact rules on data and read the results.</p><p>The simulator applies the frozen rules to every stock and records each trade. You get win rate, average win and loss in R, expectancy, profit factor, drawdown and an in-sample vs out-of-sample check.</p><p><button class="btn" data-act="btrun" data-s="' + (+sm[1] - 1) + '">▶ Open the Backtest Simulator</button></p><div class="callout a"><b>Be careful</b>Results on synthetic data only teach the method. Use your own CSV history for a real test. Never change the rules after seeing a loss — make a new version.</div>', r: visual({ flow: ["Frozen rules", "Data", "Simulate every trade", "Record R", "Stats", "Out-of-sample check"], cap: "The same steps you learned in Days 79–84." }) + ART });
    S.push({ t: "Chapter complete", tone: "rule", l: lbl("🏁", "Chapter finished") + "<p class=\"big\">Well done. Mark it complete, then continue.</p>" + ART, r: '<div class="complete" data-slot="complete"></div><div data-slot="nextup"></div><p class="disc">Education only. Not financial advice. Examples are hypothetical or synthetic and are not recommendations to buy or sell any security.</p>' });
    return S;
  }

  R.daySpreads = daySpreads; R.cpSpreads = cpSpreads; R.chapSpreads = chapSpreads; R.decor = decor; R.ART = ART; R.tsLeft = tsLeft;
  if (typeof module !== "undefined") module.exports = R;
})(typeof window !== "undefined" ? window : globalThis);
