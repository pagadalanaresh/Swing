/* Swing Book reader: two-page flipbook, bite-sized spreads, XP, bookmarks, search, tools. */
(function () {
  "use strict";
  var BC = window.BookCharts, R = window.BookRender, B = window.BOOK, esc = BC.esc, md = R.md;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) document.body.classList.add("reduce");

  /* ---------------- state (localStorage with in-memory fallback) ---------------- */
  var KEY = "swingbook.v2", S = { done: {}, bm: {}, quiz: {}, notes: {}, tos: {}, lab: {}, journal: [], theme: "light", last: "", seen: {}, xp: 0, streak: { last: "", n: 0 }, qp: {}, xpd: {} };
  try { var raw = localStorage.getItem(KEY) || localStorage.getItem("swingbook.v1"); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) { /* storage blocked: stay in memory */ }
  var saveT;
  function save() { clearTimeout(saveT); saveT = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }, 120); }

  /* ---------------- book structure ---------------- */
  var PARTS = [
    ["Part 1 · Getting Started", 1, 4], ["Part 2 · Reading Charts", 5, 15], ["Part 3 · Price Action", 16, 30], ["Part 4 · Indicators", 31, 45],
    ["Part 5 · Swing Trading Setups", 46, 60], ["Part 6 · Risk Management", 61, 68], ["Part 7 · Trade Management", 69, 72], ["Part 8 · Trading Psychology", 73, 75],
    ["Part 9 · Building My Trading System", 76, 78], ["Part 10 · Backtesting", 79, 84], ["Part 11 · Paper Trading", 85, 89], ["Part 12 · Final Trading Framework", 90, 90]
  ];
  function partOfDay(n) { for (var i = 0; i < PARTS.length; i++) if (n >= PARTS[i][1] && n <= PARTS[i][2]) return PARTS[i][0]; return ""; }
  var TOOLS = [
    { id: "screeners", title: "Screener Library", part: "Bonus: Strategy Playbook", order: 150 },
    { id: "builder", title: "Screener Builder", part: "Bonus: Strategy Playbook", order: 152 },
    { id: "tos", title: "Take-or-Skip Lab (30+)", part: "Practice Labs", order: 270 },
    { id: "journal", title: "Backtest Journal & Dashboard", part: "Practice Labs", order: 280 }
  ];
  var SEQ = [], BYKEY = {};
  function buildSeq() {
    SEQ = []; BYKEY = {};
    function add(it) { it.idx = SEQ.length; SEQ.push(it); BYKEY[it.key] = it; }
    for (var d = 1; d <= 90; d++) {
      add({ key: "day-" + d, type: "day", id: d, title: "Day " + d + " — " + (B.days[d] ? B.days[d].title : "(missing)"), short: "Day " + d + " · " + (B.days[d] ? B.days[d].title : ""), part: partOfDay(d), hash: "#/day/" + d });
      if (d >= 14 && d % 7 === 0 && B.checkpoints[d / 7]) add({ key: "cp-" + d / 7, type: "cp", id: d / 7, title: B.checkpoints[d / 7].title, short: B.checkpoints[d / 7].title, part: partOfDay(d), hash: "#/cp/" + d / 7 });
    }
    var extra = [];
    B.chapters.forEach(function (c) { extra.push({ key: "chap-" + c.id, type: "chap", id: c.id, title: c.title, short: c.title, part: c.part, order: c.order, hash: "#/chap/" + c.id }); });
    TOOLS.forEach(function (t) { extra.push({ key: "tool-" + t.id, type: "tool", id: t.id, title: t.title, short: t.title, part: t.part, order: t.order, hash: "#/tool/" + t.id }); });
    extra.sort(function (a, b) { return a.order - b.order; }).forEach(add);
  }
  var cache = { key: "", sp: null };
  function spreadsOf(it) {
    if (cache.key === it.key) return cache.sp;
    var sp;
    if (it.type === "day") { var d = B.days[it.id]; sp = d ? R.daySpreads(d, it.id, it.part) : [{ t: "Missing", l: "<h1>Lesson not found</h1>", r: "" }]; }
    else if (it.type === "cp") sp = R.cpSpreads(B.checkpoints[it.id]);
    else if (it.type === "chap") sp = R.chapSpreads(B.chapters.filter(function (c) { return c.id === it.id; })[0]);
    else sp = [{ t: it.title, wide: toolHTML(it.id) }];
    cache = { key: it.key, sp: sp }; return sp;
  }

  /* ---------------- helpers ---------------- */
  function fmtN(n, d) { var p = Math.pow(10, d == null ? 2 : d); return (Math.round(n * p) / p).toString(); }
  function pct() { var c = 0; for (var d = 1; d <= 90; d++) if (S.done["day-" + d]) c++; return c; }
  function single() { return window.innerWidth < 900; }
  function hs(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
  function confetti() {
    if (reduce) return;
    var cols = ["#2fd68a", "#5aa8ff", "#ffbf47", "#ff6a7e", "#a98bff"];
    for (var i = 0; i < 50; i++) { var e = document.createElement("i"); e.className = "confetti"; e.style.left = Math.random() * 100 + "vw"; e.style.background = cols[i % 5]; e.style.animationDelay = Math.random() * .6 + "s"; e.style.transform = "rotate(" + Math.random() * 360 + "deg)"; document.body.appendChild(e); setTimeout(function (x) { x.remove(); }, 3200, e); }
  }
  function today() { return new Date().toISOString().slice(0, 10); }
  function touchStreak() {
    var t = today(); if (S.streak.last === t) return;
    var y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    S.streak.n = S.streak.last === y ? S.streak.n + 1 : 1; S.streak.last = t; save();
  }
  function level() { return Math.floor(S.xp / 150) + 1; }
  function chips() { var x = $("#xpChip"), s = $("#streakChip"); if (x) x.textContent = "⭐ " + S.xp + " XP · Lv " + level(); if (s) s.textContent = "🔥 " + S.streak.n + (S.streak.n === 1 ? " day" : " days"); }
  function addXP(n, id, x, y) {
    if (id) { if (S.xpd[id]) return; S.xpd[id] = 1; }
    S.xp += n; save(); chips();
    var c = $("#xpChip"); if (c) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
    if (reduce || x == null) return;
    var p = document.createElement("div"); p.className = "xp-pop"; p.textContent = "+" + n + " XP"; p.style.left = x + "px"; p.style.top = y + "px"; document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1300);
  }

  /* ---------------- routing ---------------- */
  var cur = { kind: "cover", it: null, page: 0, pos: -1 };
  function parse() {
    var h = (location.hash || "").replace(/^#\/?/, ""), p = h.split("/");
    if (!h) return { kind: "cover" };
    if (p[0] === "u") return { kind: "util", name: p[1] || "dash", q: decodeURIComponent(p.slice(2).join("/") || "") };
    var key = p[0] === "day" ? "day-" + p[1] : p[0] === "cp" ? "cp-" + p[1] : p[0] === "chap" ? "chap-" + p[1] : p[0] === "tool" ? "tool-" + p[1] : "";
    var it = BYKEY[key]; if (!it) return { kind: "cover" };
    return { kind: "item", it: it, page: Math.max(0, (parseInt(p[2], 10) || 1) - 1) };
  }
  function hashFor(it, page) { return it.hash + (page > 0 ? "/" + (page + 1) : ""); }
  function pgHTML(side, inner, meta, num) {
    var head = side === "L" ? "<span>Swing Trading · From Zero to Confident</span>" : "<span>" + esc(meta.short || "") + "</span>";
    return '<div class="pg ' + side + '" data-key="' + esc(meta.key) + '"><div class="rh">' + head + '</div><div class="pbody">' + inner + '</div><div class="pn">' + num + "</div>" +
      (side === "R" && meta.bm ? '<button class="ribbon" data-slot="bm" data-act="bm" aria-label="Bookmark this lesson" title="Bookmark this lesson">★</button>' : "") + "</div>";
  }
  function spreadEl(sp, meta, i) {
    var el = document.createElement("div"); el.className = "spread" + (sp.wide != null ? " wide" : ""); el.dataset.tone = sp.tone || "";
    if (sp.wide != null) el.innerHTML = '<div class="pg W" data-key="' + esc(meta.key) + '"><div class="pbody"><div class="wrapw">' + sp.wide + "</div></div></div>";
    else el.innerHTML = pgHTML("L", sp.l, meta, 2 * i + 1) + pgHTML("R", sp.r || "", meta, 2 * i + 2);
    return el;
  }
  function route() {
    var r = parse(), dir = "fade", book = $("#book");
    book.classList.toggle("single", single());
    if (r.kind === "item") {
      var sp = spreadsOf(r.it); if (r.page >= sp.length) r.page = sp.length - 1;
      var pos = r.it.idx * 1000 + r.page;
      dir = cur.kind === "item" ? (pos > cur.pos ? "next" : pos < cur.pos ? "prev" : "fade") : "fade";
      cur = { kind: "item", it: r.it, page: r.page, pos: pos, spreads: sp };
      S.last = hashFor(r.it, r.page); (S.seen[r.it.key] = S.seen[r.it.key] || []); if (S.seen[r.it.key].indexOf(r.page) < 0) S.seen[r.it.key].push(r.page); save(); touchStreak();
      present(spreadEl(sp[r.page], { key: r.it.key, short: r.it.short, bm: r.it.type !== "tool" }, r.page), dir);
    } else if (r.kind === "util") {
      cur = { kind: "util", it: null, page: 0, pos: -1, name: r.name };
      present(spreadEl({ wide: utilHTML(r.name, r.q) }, { key: "u-" + r.name, short: "", bm: false }, 0), "fade");
    } else { cur = { kind: "cover", it: null, page: 0, pos: -1 }; showCover(); }
    updateChrome();
  }
  function present(nel, dir) {
    var book = $("#book"), spreads = $$(".spread", book), old = spreads[0];
    spreads.slice(1).forEach(function (x) { x.remove(); });
    $$(".flipper,.coverwrap", book).forEach(function (x) { x.remove(); });
    if (old && !reduce && !single() && (dir === "next" || dir === "prev") && !old.classList.contains("wide") && !nel.classList.contains("wide")) { flip(old, nel, dir); return; }
    if (old && !reduce && single() && dir === "next" && !nel.classList.contains("wide")) {
      book.insertBefore(nel, old); old.classList.add("single-out"); setTimeout(function () { old.remove(); }, 580); postRender(nel); return;
    }
    if (old) old.remove();
    nel.classList.add("sheetfx"); book.appendChild(nel); postRender(nel);
  }
  function flip(old, nel, dir) {
    var book = $("#book"), oL = $(".pg.L", old), oR = $(".pg.R", old), nL = $(".pg.L", nel), nR = $(".pg.R", nel);
    var fl = document.createElement("div"), fr = document.createElement("div"), bk = document.createElement("div");
    fl.className = "flipper go-" + dir; fr.className = "face front"; bk.className = "face back";
    var finished = false, done;
    if (dir === "next") {
      fr.appendChild(oR.cloneNode(true)); bk.appendChild(nL.cloneNode(true));
      old.replaceChild(nR, oR); postRender(nR);
      done = function () { if (finished) return; finished = true; old.replaceChild(nL, oL); old.dataset.tone = nel.dataset.tone; fl.remove(); postRender(nL); };
    } else {
      fr.appendChild(oL.cloneNode(true)); bk.appendChild(nR.cloneNode(true));
      old.replaceChild(nL, oL); old.dataset.tone = nel.dataset.tone; postRender(nL);
      done = function () { if (finished) return; finished = true; old.replaceChild(nR, oR); fl.remove(); postRender(nR); };
    }
    fl.appendChild(fr); fl.appendChild(bk); book.appendChild(fl);
    fl.addEventListener("animationend", done); setTimeout(done, 1300);
  }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function step(delta) {
    if (cur.kind === "util" && delta < 0) { history.back(); return; }
    if (cur.kind !== "item") { go(S.last || "#/day/1"); return; }
    var p = cur.page + delta;
    if (p >= 0 && p < cur.spreads.length) { go(hashFor(cur.it, p)); return; }
    var ni = cur.it.idx + delta; if (ni < 0 || ni >= SEQ.length) return;
    var it = SEQ[ni]; go(delta > 0 ? it.hash : hashFor(it, spreadsOf(it).length - 1));
  }

  /* ---------------- hardcover ---------------- */
  function coverHTML() {
    var started = !!S.last;
    return '<div class="hardcover" id="hardcover"><div class="front"><small>An interactive 90-day book</small><h1>Swing Trading<em>From Zero to Confident</em></h1>' + R.ART.replace('class="art"', 'class="art emb"') +
      '<p>Charts, examples, failed trades and practice for the Indian equity market. 45–90 minutes a day.</p><button class="btn" data-open="1">📖 ' + (started ? "Continue reading" : "Open the book") + '</button><div class="warnbox"><b>Education only. Not financial advice.</b> All prices are hypothetical or synthetic.</div></div><div class="inside"></div></div>' +
      '<div class="cover-meta">' + pct() + " of 90 lessons complete · ← → turns pages</div>";
  }
  function showCover() {
    var book = $("#book"); $$(".spread,.flipper,.coverwrap", book).forEach(function (x) { x.remove(); });
    var w = document.createElement("div"); w.className = "coverwrap"; w.innerHTML = coverHTML(); book.appendChild(w);
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]"); if (!o) return;
    var hc = $("#hardcover");
    if (hc && !reduce) { hc.classList.add("open"); setTimeout(function () { go(S.last || "#/day/1"); }, 1000); } else go(S.last || "#/day/1");
  });

  /* ---------------- chrome: toc, controls, progress ---------------- */
  function groups() {
    var g = [], last = null;
    SEQ.forEach(function (it) { if (!last || last.name !== it.part) { last = { name: it.part, items: [] }; g.push(last); } last.items.push(it); });
    return g;
  }
  function buildTOC() {
    var toc = $("#toc"), html = '<h4>📖 Contents</h4><div class="tabs" style="padding:0 6px"><a href="#/u/dash">📊 Dashboard</a><a href="#/u/bookmarks">★ Bookmarks</a><a href="#/u/glossary">📖 Glossary</a><a href="#/u/calc">🧮 Calculators</a></div>';
    groups().forEach(function (g) {
      var done = g.items.filter(function (i) { return S.done[i.key]; }).length, open = cur.it && g.items.indexOf(cur.it) > -1;
      html += '<div class="part' + (open ? " open" : "") + '"><button data-act="part">' + esc(g.name) + "<small>" + done + "/" + g.items.length + "</small></button><ul>" +
        g.items.map(function (i) {
          var st = S.done[i.key] ? "✓" : (cur.it === i ? "▶" : i.type === "cp" ? "◆" : i.type === "day" ? "○" : "•");
          return '<li><a href="' + i.hash + '" class="' + (cur.it === i ? "cur" : "") + '" data-key="' + i.key + '"><span class="st">' + st + "</span>" + esc(i.title) + (S.bm[i.key] ? '<span class="bm">★</span>' : "") + "</a></li>";
        }).join("") + "</ul></div>";
    });
    toc.innerHTML = html;
    var c = $(".part.open a.cur", toc); if (c) c.scrollIntoView({ block: "center" });
  }
  function updateChrome() {
    buildTOC(); chips();
    $("#pbar").style.width = (pct() / 90 * 100) + "%";
    var ctrl = $("#ctrl"), eL = $("#edgeL"), eR = $("#edgeR");
    if (cur.kind === "item") {
      var n = cur.spreads.length, first = cur.it.idx === 0 && cur.page === 0, last = cur.it.idx === SEQ.length - 1 && cur.page === n - 1, seen = S.seen[cur.it.key] || [];
      ctrl.hidden = false;
      $("#prev").disabled = first; $("#next").disabled = last; eL.hidden = first; eR.hidden = last;
      $("#prev").querySelector(".t").textContent = cur.page === 0 ? "Previous lesson" : "Previous page";
      $("#next").querySelector(".t").textContent = cur.page === n - 1 ? "Next lesson" : "Next page";
      var s = ""; for (var i = 0; i < n; i++) s += '<button class="' + (i === cur.page ? "on" : seen.indexOf(i) > -1 ? "seen" : "") + '" data-act="seg" data-p="' + i + '" aria-label="Go to page ' + (i + 1) + '" title="' + esc(cur.spreads[i].t || "") + '"></button>';
      $("#segs").innerHTML = n > 1 ? s : "";
      $("#pgno").textContent = "Page " + (cur.page + 1) + " / " + n;
    } else {
      ctrl.hidden = cur.kind === "cover"; eL.hidden = true; eR.hidden = cur.kind !== "util"; $("#segs").innerHTML = ""; $("#pgno").textContent = "";
      $("#prev").disabled = false; $("#next").disabled = false; $("#prev").querySelector(".t").textContent = "Back"; $("#next").querySelector(".t").textContent = "Continue reading";
      eR.hidden = true;
    }
    document.title = (cur.it ? cur.it.title + " · " : "") + "Swing Trading: From Zero to Confident";
  }

  /* ---------------- post-render: slots, glossary ---------------- */
  function postRender(root) {
    var pgs = root.classList && root.classList.contains("pg") ? [root] : $$(".pg", root);
    pgs.forEach(fill);
  }
  function fill(pg) {
    var key = pg.dataset.key;
    $$('[data-slot="bm"]', pg).forEach(function (el) { el.classList.toggle("on", !!S.bm[key]); el.title = S.bm[key] ? "Bookmarked — click to remove" : "Bookmark this lesson"; });
    $$('[data-slot="dprog"]', pg).forEach(function (el) { var n = pct(); el.innerHTML = '<div class="pbar2"><i style="width:0"></i></div><small class="expl">Course progress: ' + n + " of 90 lessons complete (" + Math.round(n / 90 * 100) + "%)</small>"; setTimeout(function () { var i = $("i", el); if (i) i.style.width = (n / 90 * 100) + "%"; }, 80); });
    $$('[data-slot="complete"]', pg).forEach(function (el) { renderComplete(el, key); });
    $$('[data-slot="notes"]', pg).forEach(function (el) { el.innerHTML = '<textarea class="note" placeholder="Write what you learned, or a question for later…" aria-label="My notes">' + esc(S.notes[key] || "") + "</textarea>"; });
    $$(".widget[data-w]", pg).forEach(function (w) { R.calcWidget(w); });
    $$(".score[data-qk]", pg).forEach(function (sc) { var s = S.quiz[sc.dataset.qk]; if (s) showScore(sc, s.s, s.t, true); });
    $$(".tsx", pg).forEach(function (t) { var s = S.tos[t.dataset.key]; if (s) tsAnswer(t, s.pick, true); });
    linkGlossary(pg);
    var jt = $("[data-tool]", pg); if (jt) toolInit(jt.dataset.tool, jt);
  }
  function renderComplete(el, key) {
    var done = !!S.done[key], it = BYKEY[key], nx = it && SEQ[it.idx + 1];
    el.innerHTML = (done ? '<span class="stamp">✓ COMPLETED</span> ' : "") + '<button class="btn ' + (done ? "sec2" : "done") + '" data-act="complete">' + (done ? "↩ Mark as incomplete" : "✓ Mark as complete (+50 XP)") + "</button>" +
      (nx ? '<a class="btn" href="' + nx.hash + '">Next: ' + esc(nx.short) + " →</a>" : "") + '<a class="btn sec2" href="#" data-act="idx">☰ Index</a>';
    $('[data-act="idx"]', el).onclick = function (e) { e.preventDefault(); openTOC(true); };
  }
  var GL = null;
  function linkGlossary(pg) {
    if (!GL) GL = (B.glossary || []).slice().sort(function (a, b) { return b.t.length - a.t.length; }).map(function (g) { return { g: g, re: new RegExp("(^|[^A-Za-z0-9])(" + g.t.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&") + ")(?![A-Za-z0-9])", "i") }; });
    var used = {}, walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentElement; if (!p || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT; if (p.closest("button,svg,pre,code,textarea,h1,h2,h3,figcaption,.gl,.eyebrow,template,.opt,input,label,th,.lbl,.rh,.pn,.kv > div:nth-child(odd)")) return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; } }), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (tn) {
      for (var i = 0; i < GL.length; i++) {
        var e = GL[i]; if (used[e.g.t]) continue;
        var m = e.re.exec(tn.nodeValue); if (!m) continue;
        var start = m.index + m[1].length, word = m[2], after = tn.splitText(start); var rest = after.splitText(word.length);
        var sp = document.createElement("span"); sp.className = "gl"; sp.tabIndex = 0; sp.dataset.d = e.g.d; sp.textContent = after.nodeValue; after.parentNode.replaceChild(sp, after);
        used[e.g.t] = 1; tn = rest; i = -1; if (!tn.nodeValue.trim()) break;
      }
    });
  }

  /* ---------------- interactions (event delegation) ---------------- */
  function showScore(el, s, t, quiet) {
    el.hidden = false; var p = Math.round(s / t * 100);
    el.innerHTML = '<div class="ring" style="--p:' + p + '"><span>' + s + "/" + t + "</span></div><div><b>" + (s === t ? "Perfect score! 🎉" : p >= 60 ? "Good work." : "Keep practising.") + "</b><br><small>" + (s === t ? "You got every question right the first time." : "Scores count your first answer. Re-read the explanations to improve.") + "</small></div>";
    if (!quiet && s === t) confetti();
  }
  function tsAnswer(t, pick, quiet) {
    var ans = t.dataset.ans, ok = pick === ans, res = $(".ts-res", t);
    res.hidden = false; res.className = "ts-res " + (ok ? "ok" : "no");
    res.innerHTML = "<b>" + (ok ? "✓ Good decision. " : "✕ Not quite. ") + "Preferred educational answer: " + ans.toUpperCase() + ".</b><br>" + $(".expl-t", t).innerHTML;
    $$('[data-act="ts"]', t).forEach(function (b) { b.disabled = true; b.style.opacity = b.dataset.pick === ans ? 1 : .45; });
    if (!quiet) { S.tos[t.dataset.key] = { pick: pick, ok: ok }; save(); if (ok) { var r = t.getBoundingClientRect(); addXP(15, "ts|" + t.dataset.key, r.left + 60, r.top + 40); } }
  }
  function openTOC(on) {
    var t = $("#toc"), open = on == null ? !t.classList.contains("open") : on;
    t.classList.toggle("open", open); $("#scrim").classList.toggle("on", open);
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-act]");
    if (!b) { var a = ev.target.closest(".toc a"); if (a) openTOC(false); return; }
    var act = b.dataset.act, sp = b.closest(".spread");
    if (act === "opt") {
      var m = b.closest(".mcq"); if (m.dataset.done) return; m.dataset.done = "1";
      var i = +b.dataset.i, ans = +m.dataset.ans, ok = i === ans;
      $$(".opt", m).forEach(function (o, k) { o.disabled = true; if (k === ans) o.classList.add("ok"); });
      if (!ok) b.classList.add("no");
      m.dataset.ok = ok ? "1" : "0";
      var mx = $(".mx", m); mx.hidden = false; mx.innerHTML = '<b class="' + (ok ? "v-ok" : "v-no") + '">' + (ok ? "✓ Correct." : "✕ Not quite.") + "</b> " + $(".expl-t", m).innerHTML;
      $(".retry", m).hidden = false;
      if (m.dataset.unlock && sp) $$(".cbox.lock", sp).forEach(function (c) { c.classList.remove("nolabels"); var bt = $('[data-act="labels"]', c); if (bt) bt.textContent = "Hide labels"; });
      var pgk = (b.closest("[data-key]") || { dataset: {} }).dataset.key, qid = pgk + "|" + hs($(".q", m).textContent);
      if (ok) { var rc = b.getBoundingClientRect(); addXP(10, qid, rc.left + rc.width / 2, rc.top); }
      var qk = m.dataset.qk;
      if (qk) {
        var qp = S.qp[qk] = S.qp[qk] || {}; if (qp[m.dataset.qi] == null) { qp[m.dataset.qi] = ok ? 1 : 0; save(); }
        var tot = +m.dataset.qt;
        if (Object.keys(qp).length >= tot) {
          var sc = 0; Object.keys(qp).forEach(function (k) { sc += qp[k]; });
          S.quiz[qk] = { s: sc, t: tot, ts: Date.now() }; save();
          $$('.score[data-qk="' + qk + '"]').forEach(function (el) { showScore(el, sc, tot, true); });
          if (sc === tot) { confetti(); addXP(25, "perfect|" + qk); } else addXP(5, "quizdone|" + qk);
        }
      }
    } else if (act === "retry") {
      var mm = b.closest(".mcq"); delete mm.dataset.done; delete mm.dataset.ok; $$(".opt", mm).forEach(function (o) { o.disabled = false; o.classList.remove("ok", "no"); });
      $(".mx", mm).hidden = true; b.hidden = true;
    } else if (act === "labels") { var c = b.closest(".cbox"), h = c.classList.toggle("nolabels"); b.textContent = h ? "Show labels" : "Hide labels"; }
    else if (act === "ann") { var c2 = b.closest(".cbox"), h2 = c2.classList.toggle("noann"); b.textContent = h2 ? "Show answer on chart" : "Hide answer"; }
    else if (act === "rv") { var rv = $(".rv", b.parentNode); rv.hidden = !rv.hidden; b.textContent = rv.hidden ? "👁 Show answer" : "🙈 Hide answer"; }
    else if (act === "rvch") {
      var r2 = $(".rv", b.parentNode); r2.hidden = !r2.hidden; b.textContent = r2.hidden ? "👁 Show answer" : "🙈 Hide answer";
      var ch = sp && $$(".cbox", sp).filter(function (x) { return x.querySelector('[data-act="ann"]'); })[0]; if (ch) ch.classList.toggle("noann", r2.hidden);
    }
    else if (act === "ts") tsAnswer(b.closest(".tsx"), b.dataset.pick);
    else if (act === "bm") { var key = b.closest("[data-key]").dataset.key; if (S.bm[key]) delete S.bm[key]; else S.bm[key] = Date.now(); save(); b.classList.toggle("on", !!S.bm[key]); buildTOC(); }
    else if (act === "complete") {
      var k2 = b.closest("[data-key]").dataset.key;
      if (S.done[k2]) delete S.done[k2]; else { S.done[k2] = Date.now(); confetti(); var rr = b.getBoundingClientRect(); addXP(50, "done|" + k2, rr.left + 40, rr.top); }
      save(); renderComplete(b.parentNode, k2); updateChrome();
    }
    else if (act === "part") b.parentNode.classList.toggle("open");
    else if (act === "seg") go(hashFor(cur.it, +b.dataset.p));
    else if (act === "print") window.print();
    else if (act === "jtab") { journalTab = b.dataset.t; refreshTool(); }
  });
  document.addEventListener("input", function (ev) {
    var w = ev.target.closest(".widget[data-w]"); if (w) R.calcWidget(w);
    var ta = ev.target.closest("textarea.note"); if (ta) { S.notes[ta.closest("[data-key]").dataset.key] = ta.value; save(); }
    var gs = ev.target.closest("#glossSearch"); if (gs) glossFilter(gs.value);
    var sc = ev.target.closest("#scrSearch"); if (sc) scrFilter(sc.value);
    if (ev.target.closest("[data-builder]")) builderUpdate();
  });
  document.addEventListener("change", function (ev) { if (ev.target.closest("[data-builder]")) builderUpdate(); if (ev.target.id === "jStrat") { jFilter = ev.target.value; refreshTool(); } });
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase(); if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "Escape") openTOC(false);
  });
  var tx = null, bookEl = $("#book");
  bookEl.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  bookEl.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 80 && cur.kind === "item") step(dx < 0 ? 1 : -1); });
  $("#next").onclick = function () { step(1); }; $("#prev").onclick = function () { step(-1); };
  $("#edgeL").onclick = function () { step(-1); }; $("#edgeR").onclick = function () { step(1); };
  $("#idxBtn").onclick = function () { openTOC(); }; $("#scrim").onclick = function () { openTOC(false); };
  $("#toIndex").onclick = function () { openTOC(true); };
  $("#themeBtn").onclick = function () { S.theme = S.theme === "dark" ? "light" : "dark"; applyTheme(); save(); };
  function applyTheme() { document.documentElement.setAttribute("data-theme", S.theme); $("#themeBtn").textContent = S.theme === "dark" ? "☀️" : "🌙"; }
  [["dashBtn", "dash"], ["bmBtn", "bookmarks"], ["glBtn", "glossary"], ["calcBtn", "calc"]].forEach(function (p) { $("#" + p[0]).onclick = function () { go("#/u/" + p[1]); }; });
  $("#q").addEventListener("keydown", function (e) { if (e.key === "Enter" && this.value.trim()) go("#/u/search/" + encodeURIComponent(this.value.trim())); });
  $("#q").addEventListener("input", function () { var v = this.value.trim(); if (v.length > 2) go("#/u/search/" + encodeURIComponent(v)); });
  window.addEventListener("hashchange", route);
  var wasSingle = single();
  window.addEventListener("resize", function () { if (single() !== wasSingle) { wasSingle = single(); route(); } });

  /* ---------------- utility pages ---------------- */
  function utilHTML(name, q) {
    if (name === "dash") return dashHTML();
    if (name === "bookmarks") return bmHTML();
    if (name === "glossary") return glossHTML();
    if (name === "calc") return '<div class="eyebrow">Tools</div><h1>Calculators</h1><p>Plan the trade before you place it. Defaults show the book’s worked example.</p>' + R.widget("possize") + R.widget("rr") + R.widget("expectancy");
    if (name === "search") return searchHTML(q);
    return "";
  }
  function rowLink(it, sub) { return '<a class="row" href="' + it.hash + '"><div><b>' + esc(it.title) + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + '</div><span class="go">→</span></a>'; }
  function dashHTML() {
    var n = pct(), cpDone = SEQ.filter(function (i) { return i.type === "cp" && S.done[i.key]; }).length, cpAll = SEQ.filter(function (i) { return i.type === "cp"; }).length;
    var rec = SEQ.filter(function (i) { return i.type === "day" && !S.done[i.key]; })[0];
    var lastQ = null; Object.keys(S.quiz).forEach(function (k) { if (!lastQ || S.quiz[k].ts > lastQ.ts) lastQ = Object.assign({ k: k }, S.quiz[k]); });
    var curDay = rec ? rec.id : 90, recent = BYKEY[(S.last.match(/#\/(day|cp|chap|tool)\/([^/]+)/) || []).slice(1, 3).join("-")];
    var tiles = [["Current day", curDay], ["Lessons completed", n + "/90"], ["Overall progress", Math.round(n / 90 * 100) + "%"], ["XP · Level", S.xp + " · Lv " + level()], ["Reading streak", S.streak.n + (S.streak.n === 1 ? " day" : " days")], ["Checkpoints done", cpDone + "/" + cpAll], ["Latest quiz", lastQ ? lastQ.s + "/" + lastQ.t : "–"], ["Bookmarks", Object.keys(S.bm).length]];
    var parts = PARTS.map(function (p) { var tot = p[2] - p[1] + 1, d = 0; for (var i = p[1]; i <= p[2]; i++) if (S.done["day-" + i]) d++; return '<div style="margin:8px 0"><b style="font-size:.88rem">' + esc(p[0]) + '</b> <small class="expl">' + d + "/" + tot + '</small><div class="pbar2"><i data-w="' + Math.round(d / tot * 100) + '" style="width:0"></i></div></div>'; }).join("");
    setTimeout(function () { $$(".pbar2 i[data-w]").forEach(function (i) { i.style.width = i.dataset.w + "%"; }); }, 80);
    return '<div class="eyebrow">Your progress</div><h1>Dashboard</h1><div class="dash">' + tiles.map(function (t, i) { return '<div class="tile" style="animation-delay:' + i * 60 + 'ms"><b>' + t[1] + "</b><small>" + t[0] + "</small></div>"; }).join("") + "</div>" +
      '<div class="pbar2"><i data-w="' + Math.round(n / 90 * 100) + '" style="width:0"></i></div>' +
      '<h2 style="margin-top:18px">Continue</h2><div class="list">' + (rec ? rowLink(rec, "Recommended next lesson") : "<p>🎉 All 90 days complete!</p>") + (recent ? rowLink(recent, "Most recent lesson") : "") + "</div>" +
      "<h2 style='margin-top:18px'>Completion by part</h2>" + parts +
      '<button class="mini" id="resetBtn" style="margin-top:16px">Reset my progress…</button>';
  }
  document.addEventListener("click", function (e) { if (e.target.id === "resetBtn" && confirm("Delete all saved progress, bookmarks, notes and journal records on this device?")) { S = { done: {}, bm: {}, quiz: {}, notes: {}, tos: {}, lab: {}, journal: [], theme: S.theme, last: "", seen: {}, xp: 0, streak: { last: "", n: 0 }, qp: {}, xpd: {} }; save(); go("#/"); updateChrome(); } });
  function bmHTML() {
    var ks = Object.keys(S.bm).sort(function (a, b) { return S.bm[b] - S.bm[a]; }), its = ks.map(function (k) { return BYKEY[k]; }).filter(Boolean);
    return '<div class="eyebrow">Saved</div><h1>My Bookmarks</h1>' + (its.length ? '<div class="list">' + its.map(function (i) { return rowLink(i, esc(i.part)); }).join("") + "</div>" : '<div class="callout b"><b>No bookmarks yet</b>Click the red ribbon at the top of any right-hand page to save it here.</div>');
  }
  function glossHTML() {
    return '<div class="eyebrow">Reference</div><h1>Glossary</h1><div class="fld"><input id="glossSearch" placeholder="Search terms…" aria-label="Search glossary" autocomplete="off"></div><div id="glossList">' + glossList("") + "</div>";
  }
  function glossList(q) {
    q = q.toLowerCase();
    var l = B.glossary.filter(function (g) { return !q || g.t.toLowerCase().indexOf(q) > -1 || g.d.toLowerCase().indexOf(q) > -1; });
    return l.length ? '<div class="kv">' + l.map(function (g) { return "<div>" + esc(g.t) + "</div><div>" + esc(g.d) + "</div>"; }).join("") + "</div>" : "<p>No matching term.</p>";
  }
  function glossFilter(v) { $("#glossList").innerHTML = glossList(v); }
  var IDX = null;
  function searchHTML(q) {
    if (!IDX) {
      IDX = SEQ.filter(function (i) { return i.type !== "tool"; }).map(function (i) {
        var src = i.type === "day" ? B.days[i.id] : i.type === "cp" ? B.checkpoints[i.id] : B.chapters.filter(function (c) { return c.id === i.id; })[0];
        var txt = JSON.stringify(src || {}).replace(/[{}\[\]"\\]/g, " ").replace(/\s+/g, " ");
        return { it: i, txt: txt, low: (i.title + " " + txt).toLowerCase() };
      });
    }
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean), out = [];
    IDX.forEach(function (r) { var sc = 0; toks.forEach(function (t) { var c = r.low.split(t).length - 1; sc += c + (r.it.title.toLowerCase().indexOf(t) > -1 ? 8 : 0); if (!c) sc = -999; }); if (sc > 0) out.push({ r: r, sc: sc }); });
    out.sort(function (a, b) { return b.sc - a.sc; });
    var gl = B.glossary.filter(function (g) { return toks.every(function (t) { return (g.t + " " + g.d).toLowerCase().indexOf(t) > -1; }); });
    return '<div class="eyebrow">Search</div><h1>Results for “' + esc(q) + '”</h1>' + (gl.length ? "<h2>Glossary</h2><div class=\"kv\">" + gl.slice(0, 4).map(function (g) { return "<div>" + esc(g.t) + "</div><div>" + esc(g.d) + "</div>"; }).join("") + "</div>" : "") +
      "<h2>Lessons</h2>" + (out.length ? '<div class="list">' + out.slice(0, 25).map(function (o) {
        var i = o.r.txt.toLowerCase().indexOf(toks[0]), snip = i > -1 ? "…" + esc(o.r.txt.slice(Math.max(0, i - 50), i + 90)) + "…" : "";
        return rowLink(o.r.it, snip);
      }).join("") + "</div>" : "<p>No lessons matched. Try a simpler word like “support” or “stop”.</p>");
  }

  /* ---------------- built-in tools ---------------- */
  function toolHTML(id) {
    var hd = function (e, t, p) { return '<div class="eyebrow">' + e + "</div><h1>" + t + "</h1><p>" + p + "</p>"; };
    if (id === "screeners") return '<div data-tool="screeners">' + hd("Bonus · Strategy Playbook", "Screener Library", "A screener is only a shortlist tool. <strong>Screener result does not mean Buy.</strong> Every candidate needs manual chart review.") +
      '<div class="callout a"><b>Syntax can change</b>Platform code below is pseudo-code. Check current TradingView / Chartink documentation before using it.</div><div class="fld"><input id="scrSearch" placeholder="Search screeners…" aria-label="Search screeners" autocomplete="off"></div><div id="scrList">' + scrList("") + "</div></div>";
    if (id === "builder") return '<div data-tool="builder">' + hd("Bonus · Strategy Playbook", "Screener Builder", "Tick the rules you want. See them in plain English and as pseudo-code. No live data — this is for learning.") + builderHTML() + "</div>";
    if (id === "tos") return '<div data-tool="tos">' + hd("Practice Lab", "Take-or-Skip Lab", "Decide using the stated rules. Then check the answer. Some examples are tricky. Some valid trades still lose.") + '<div id="labBody"></div></div>';
    if (id === "journal") return '<div data-tool="journal">' + hd("Practice Lab", "Backtest Journal & Performance Dashboard", "Record historical test trades. Calculate R automatically. Saved on this device only. Export to CSV any time.") + '<div id="jBody"></div></div>';
    return "";
  }
  function toolInit(id, el) {
    if (id === "tos") labInit();
    if (id === "journal") refreshTool();
    if (id === "builder") builderUpdate();
  }
  function refreshTool() { var el = $("[data-tool=journal] #jBody"); if (el) { el.innerHTML = journalHTML(); journalBind(); } }

  /* screener library */
  function scrCard(s) {
    return '<details class="widget"><summary><b>' + esc(s.name) + "</b> — " + esc(s.purpose) + "</summary><div style='margin-top:10px'>" +
      "<p><strong>Suitable market:</strong> " + md(s.market) + "</p><h4>Conditions and why they exist</h4><div class='kv'>" + s.conditions.map(function (c) { return "<div>" + md(c.rule) + "</div><div>" + md(c.why) + "</div>"; }).join("") + "</div>" +
      "<h4 style='margin-top:10px'>Example candidate</h4><p>" + md(s.example) + "</p>" + R.visual({ chart: s.chart }) +
      "<h4>Frequent false positives</h4><ul class='pts'>" + s.falsePositives.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul><h4 style='margin-top:10px'>Manual checks required</h4><ul class='pts'>" + s.manualChecks.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul>" +
      "<h4 style='margin-top:10px'>TradingView (pseudo-code)</h4><pre class='code'>" + esc(s.tradingview) + "</pre><h4>Chartink (pseudo-code)</h4><pre class='code'>" + esc(s.chartink) + "</pre><div class='callout a'><b>Verification note</b>" + md(s.verify) + "</div></div></details>";
  }
  function scrList(q) { q = q.toLowerCase(); var l = B.screeners.filter(function (s) { return !q || JSON.stringify(s).toLowerCase().indexOf(q) > -1; }); return l.length ? l.map(scrCard).join("") : "<p>No screener matched.</p>"; }
  function scrFilter(v) { $("#scrList").innerHTML = scrList(v); }

  /* screener builder */
  var BUILD = [
    ["Trend", [["p20", "Price > 20 EMA", "close > ema(close,20)"], ["p50", "Price > 50 EMA", "close > ema(close,50)"], ["p200", "Price > 200 EMA", "close > ema(close,200)"], ["e2050", "20 EMA > 50 EMA", "ema(close,20) > ema(close,50)"], ["e50200", "50 EMA > 200 EMA", "ema(close,50) > ema(close,200)"]]],
    ["Momentum", [["h20", "Near 20-day high", "close >= 0.98 * highest(high,20)"], ["h52", "Near 52-week high", "close >= 0.90 * highest(high,252)"], ["rs", "Outperforming benchmark", "return(close,60) > return(NIFTY50,60)"]]],
    ["Volume", [["v20", "Volume > 20-day average", "volume > sma(volume,20)"], ["rv", "Relative volume above threshold", "volume / sma(volume,20) > 1.5"]]],
    ["Structure", [["cons", "Consolidation", "(highest(high,15) - lowest(low,15)) / close < 0.08"], ["pull", "Pullback", "close < highest(close,10) AND close > ema(close,20) * 0.97"], ["brk", "Breakout", "close > highest(high,20)[1]"]]]
  ];
  function builderHTML() {
    return '<div data-builder="1">' + BUILD.map(function (g) { return "<h4 style='margin-top:10px'>" + g[0] + "</h4>" + g[1].map(function (r) { return '<label class="chk" style="display:flex;gap:8px;padding:5px 0;cursor:pointer"><input type="checkbox" data-r="' + r[0] + '"> <span>' + r[1] + "</span></label>"; }).join(""); }).join("") +
      '</div><h4 style="margin-top:14px">In plain English</h4><div id="bPlain" class="callout b"></div><h4>Pseudo-screener syntax</h4><pre class="code" id="bCode"></pre><div class="callout a"><b>Remember</b>Screener result does not mean Buy. Every candidate requires manual chart review. Syntax is pseudo-code — verify against your platform.</div>';
  }
  function builderUpdate() {
    var sel = $$("[data-builder] input:checked").map(function (i) { return i.dataset.r; }), rules = [];
    BUILD.forEach(function (g) { g[1].forEach(function (r) { if (sel.indexOf(r[0]) > -1) rules.push(r); }); });
    var p = $("#bPlain"), c = $("#bCode"); if (!p) return;
    p.innerHTML = rules.length ? "Show me stocks where:<br>" + rules.map(function (r, i) { return (i + 1) + ". " + r[1]; }).join("<br>") : "Tick one or more rules above.";
    c.textContent = rules.length ? "// Pseudo-code — verify platform syntax before use\n" + rules.map(function (r) { return r[2]; }).join("\nAND ") + "\nAND average_volume(20) > your_liquidity_minimum" : "";
  }

  /* take-or-skip lab */
  var labState = { i: 0, order: null };
  function labInit() {
    var n = B.takeskip.length; if (!n) { $("#labBody").innerHTML = "<p>No examples loaded.</p>"; return; }
    if (!labState.order) labState.order = B.takeskip.map(function (_, i) { return i; });
    labShow();
  }
  function labShow() {
    var body = $("#labBody"), n = labState.order.length, i = labState.i;
    var answered = Object.keys(S.lab).length, right = Object.keys(S.lab).filter(function (k) { return S.lab[k].ok; }).length;
    if (i >= n) { body.innerHTML = '<div class="score"><div class="ring" style="--p:' + Math.round(right / Math.max(1, answered) * 100) + '"><span>' + right + "/" + answered + '</span></div><div><b>Lab complete</b><br><small>Review the examples you missed. A valid trade can still lose — judge the process.</small></div></div><button class="btn" id="labAgain">Restart lab</button>'; $("#labAgain").onclick = function () { labState.i = 0; labShow(); }; return; }
    var t = B.takeskip[labState.order[i]], id = "L" + labState.order[i];
    var facts = { Market: t.market, Sector: t.sector, Stock: t.stock, Trend: t.trend, Volume: t.volume, Setup: t.setup, "Proposed entry": t.entry, "Proposed stop": t.stop, "Potential exit": t.exit, "Risk/Reward": t.rr };
    var done = S.lab[id];
    body.innerHTML = '<div class="pbar2"><i style="width:' + (i / n * 100) + '%"></i></div><p class="expl">Example ' + (i + 1) + " of " + n + (t.tricky ? " · ⚠ tricky" : "") + " · Score so far " + right + "/" + answered + "</p>" + R.takeskip({ v: t.v, facts: facts, answer: t.answer, explain: "**What was good:** " + t.good + "\n**What was weak:** " + t.weak + "\n**Rule satisfied or broken:** " + t.rule + "\n**Risk possibly missed:** " + t.risk }, id) +
      '<div class="ctrl2" style="display:flex;gap:8px;margin-top:10px"><button class="btn sec2" id="labPrev"' + (i ? "" : " disabled") + '>◀ Previous</button><button class="btn" id="labNext">' + (i === n - 1 ? "Finish" : "Next example ▶") + "</button></div>";
    var tsx = $(".tsx", body); if (done) tsAnswer(tsx, done.pick, true);
    linkGlossary(body);
    $("#labNext").onclick = function () { labState.i++; labShow(); }; $("#labPrev").onclick = function () { labState.i = Math.max(0, labState.i - 1); labShow(); };
  }
  var origTs = tsAnswer;
  tsAnswer = function (t, pick, quiet) { origTs(t, pick, quiet); if (!quiet && /^L\d+$/.test(t.dataset.key)) { S.lab[t.dataset.key] = { pick: pick, ok: pick === t.dataset.ans }; save(); } };

  /* journal */
  var STRATS = ["20 EMA Pullback", "20/50 EMA Trend Pullback", "Breakout With Volume", "Breakout and Retest", "Support Bounce", "Resistance Breakout", "Relative Strength Breakout", "52-Week High Momentum", "Volatility Contraction Breakout", "MA + Support Confluence", "Other / custom"];
  var journalTab = "add", jFilter = "All";
  function journalHTML() {
    var tabs = [["add", "➕ Add trade"], ["log", "📒 Journal"], ["dash", "📊 Dashboard"], ["cmp", "⚖️ Compare strategies"]];
    var h = '<div class="tabs">' + tabs.map(function (t) { return '<button data-act="jtab" data-t="' + t[0] + '" class="' + (journalTab === t[0] ? "on" : "") + '">' + t[1] + "</button>"; }).join("") + "</div>";
    var demoCount = S.journal.filter(function (r) { return r.demo; }).length;
    if (journalTab === "add") {
      h += '<form id="jForm" class="widget"><div class="grid3">' + sel("strat", "Strategy", STRATS) + fld("date", "Setup date", "date", "") + fld("sym", "Stock (e.g. ABC Ltd.)", "text", "ABC Ltd.") + sel("reg", "Market regime", ["Bullish", "Sideways", "Bearish"]) +
        fld("entry", "Entry ₹", "number", 1000) + fld("stop", "Stop ₹", "number", 950) + fld("exit", "Exit ₹", "number", 1100) + fld("qty", "Quantity", "number", 100) + fld("costs", "Costs + slippage ₹ (est.)", "number", 300) + fld("days", "Holding days", "number", 5) +
        sel("viol", "Rule violation?", ["No", "Yes"]) + fld("notes", "Notes", "text", "") + '</div><div class="out" id="jPrev"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" type="submit">Save trade</button><button class="btn sec2" type="button" id="jDemo">Load Example / Synthetic Data (40 trades)</button>' + (demoCount ? '<button class="btn sec2" type="button" id="jClearDemo">Remove demo data</button>' : "") + '</div><p class="expl">Long trades. R = net P&amp;L ÷ (risk per share × quantity). Never change rules after seeing a result — create a new strategy version and test again.</p></form>';
    } else if (journalTab === "log") {
      var rs = S.journal.filter(function (r) { return jFilter === "All" || r.strat === jFilter; });
      h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">' + sel("jStrat", "Filter", ["All"].concat(STRATS), jFilter, true) + '<button class="btn sec2" id="jExport">⬇ Export CSV</button><label class="btn sec2" style="cursor:pointer">⬆ Import CSV<input type="file" id="jImport" accept=".csv,text/csv" hidden></label></div>';
      h += rs.length ? '<div style="overflow:auto;max-height:60vh"><table class="jtable"><thead><tr><th>#</th><th>Date</th><th>Strategy</th><th>Stock</th><th>Regime</th><th>Entry</th><th>Stop</th><th>Exit</th><th>Qty</th><th>Risk/sh</th><th>Gross</th><th>Costs</th><th>Net</th><th>R</th><th>W/L</th><th>Viol.</th><th></th></tr></thead><tbody>' + rs.map(function (r, i) {
        var c = R.tradeCalc(r); return "<tr><td>" + (i + 1) + (r.demo ? " ᴰ" : "") + "</td><td>" + esc(r.date || "") + "</td><td>" + esc(r.strat) + "</td><td>" + esc(r.sym) + "</td><td>" + esc(r.reg) + "</td><td>" + r.entry + "</td><td>" + r.stop + "</td><td>" + r.exit + "</td><td>" + r.qty + "</td><td>" + fmtN(c.risk) + "</td><td>" + fmtN(c.gross, 0) + "</td><td>" + (r.costs || 0) + '</td><td class="' + (c.net > 0 ? "w-pos" : "w-neg") + '">' + fmtN(c.net, 0) + '</td><td class="' + (c.R > 0 ? "w-pos" : "w-neg") + '">' + fmtN(c.R) + "R</td><td>" + (c.win ? "▲ W" : "▼ L") + "</td><td>" + esc(r.viol || "No") + '</td><td><button class="mini" data-del="' + r.id + '">✕</button></td></tr>';
      }).join("") + "</tbody></table></div>" + (S.journal.some(function (r) { return r.demo; }) ? '<p class="expl">ᴰ = Example / Synthetic Data (not real results).</p>' : "") : '<div class="callout b"><b>No trades yet</b>Add a trade, or load the synthetic demo data to see how the dashboard works.</div>';
    } else if (journalTab === "dash") {
      var recs = S.journal.filter(function (r) { return jFilter === "All" || r.strat === jFilter; }), st = R.stats(recs);
      h += '<div class="fld">' + sel("jStrat", "Strategy", ["All"].concat(STRATS), jFilter, true) + "</div>";
      if (!st.n) h += '<div class="callout b"><b>No data for this selection</b>Add trades first.</div>';
      else {
        var demo = recs.some(function (r) { return r.demo; });
        h += (demo ? '<div class="callout a"><b>Example / Synthetic Data</b>Some trades shown are demonstration data, not real results.</div>' : "") + '<div class="dash">' + [["Trades", st.n], ["Winners", st.wins], ["Losers", st.losses], ["Win rate", fmtN(st.winRate * 100, 1) + "%"], ["Avg winner", "+" + fmtN(st.avgWin) + "R"], ["Avg loser", "−" + fmtN(st.avgLoss) + "R"], ["Expectancy", (st.expectancy >= 0 ? "+" : "") + fmtN(st.expectancy) + "R"], ["Profit factor", st.pf === Infinity ? "∞" : fmtN(st.pf)], ["Max drawdown", fmtN(st.maxDD) + "R"], ["Longest losing streak", st.streak], ["Avg holding days", fmtN(st.avgDays, 1)], ["Net P&L after costs", "₹" + Math.round(st.net).toLocaleString("en-IN")], ["Median R", fmtN(st.median) + "R"], ["Best / worst", "+" + fmtN(st.best) + "R / " + fmtN(st.worst) + "R"]].map(function (t) { return '<div class="tile"><b style="font-size:1.25rem">' + t[1] + "</b><small>" + t[0] + "</small></div>"; }).join("") + "</div>";
        h += "<h3 class='sh' style='margin-top:14px'>Equity curve (R) and win/loss sequence</h3>" + BC.equity(st.rs);
        var bk = { "≤ −2R": 0, "−2R to −1R": 0, "−1R to 0": 0, "0 to +1R": 0, "+1R to +2R": 0, "+2R to +3R": 0, "> +3R": 0 };
        st.rs.forEach(function (x) { bk[x <= -2 ? "≤ −2R" : x <= -1 ? "−2R to −1R" : x <= 0 ? "−1R to 0" : x <= 1 ? "0 to +1R" : x <= 2 ? "+1R to +2R" : x <= 3 ? "+2R to +3R" : "> +3R"]++; });
        h += "<h3 class='sh' style='margin-top:14px'>R-multiple distribution (number of trades)</h3>" + BC.bars(Object.keys(bk).map(function (k) { return { l: k, v: bk[k], t: bk[k], k: k.indexOf("−") === 0 || k.indexOf("≤") === 0 ? "r" : "g" }; }), { note: demo ? "Example / Synthetic Data" : "Your data" });
        var regs = ["Bullish", "Sideways", "Bearish"].map(function (rg) { var s2 = R.stats(recs.filter(function (r) { return r.reg === rg; })); return s2.n ? { l: rg + " (" + s2.n + " trades)", v: s2.expectancy, t: (s2.expectancy >= 0 ? "+" : "") + fmtN(s2.expectancy) + "R", k: s2.expectancy >= 0 ? "g" : "r" } : null; }).filter(Boolean);
        if (regs.length) h += "<h3 class='sh' style='margin-top:14px'>Expectancy by market regime</h3>" + BC.bars(regs, { note: demo ? "Example / Synthetic Data" : "Your data" });
        h += '<div class="callout b"><b>Read with care</b>Few trades give noisy numbers. 20 trades only test your process. Aim for 100+ across different market conditions, include costs and slippage, then test on an untouched out-of-sample period. Good past results do not guarantee future profits.</div>';
      }
    } else {
      var rows = STRATS.map(function (s) { var st2 = R.stats(S.journal.filter(function (r) { return r.strat === s; })); return st2.n ? [s, st2.n, fmtN(st2.winRate * 100, 0) + "%", "+" + fmtN(st2.avgWin) + "R", "−" + fmtN(st2.avgLoss) + "R", (st2.expectancy >= 0 ? "+" : "") + fmtN(st2.expectancy) + "R", st2.pf === Infinity ? "∞" : fmtN(st2.pf), fmtN(st2.maxDD) + "R"] : [s, "User Data", "User Data", "User Data", "User Data", "User Data", "User Data", "User Data"]; });
      h += R.visual({ table: { head: ["Strategy", "Trades", "Win rate", "Avg win", "Avg loss", "Expectancy", "Profit factor", "Max drawdown"], rows: rows } }) + '<div class="callout a"><b>Do not pick the strategy with the highest return alone</b>Compare drawdown, losing streaks, number of opportunities, holding time, market dependence, execution difficulty and trading costs. A strategy you cannot follow through a losing streak is not the right strategy for you.</div>';
    }
    return h;
    function fld(id, label, type, v) { return '<div class="fld"><label for="j_' + id + '">' + label + '</label><input id="j_' + id + '" type="' + type + '" value="' + v + '"' + (type === "number" ? ' step="any"' : "") + "></div>"; }
    function sel(id, label, opts, cur2, bare) { var s = '<select id="' + (bare ? id : "j_" + id) + '" aria-label="' + label + '">' + opts.map(function (o) { return "<option" + (o === cur2 ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>"; return bare ? s : '<div class="fld"><label for="j_' + id + '">' + label + "</label>" + s + "</div>"; }
  }
  function journalBind() {
    var f = $("#jForm"), body = $("#jBody");
    if (f) {
      var prev = function () { var r = readRec(); var c = R.tradeCalc(r); $("#jPrev").innerHTML = [["Risk per share", R.inr(c.risk)], ["Gross P&L", R.inr(c.gross)], ["Net P&L", R.inr(c.net)], ["Result", fmtN(c.R) + "R " + (c.win ? "▲ Win" : "▼ Loss")]].map(function (x) { return "<div><small>" + x[0] + "</small><b>" + x[1] + "</b></div>"; }).join(""); };
      f.addEventListener("input", prev); prev();
      f.addEventListener("submit", function (e) { e.preventDefault(); var r = readRec(); if (!(r.entry > r.stop) || !(r.qty > 0)) { alert("Long trade: entry must be above the stop, and quantity above zero."); return; } r.id = Date.now() + Math.random(); S.journal.push(r); save(); journalTab = "log"; refreshTool(); });
      $("#jDemo").onclick = function () { S.journal = S.journal.concat(demoTrades()); save(); journalTab = "dash"; refreshTool(); };
      var cd = $("#jClearDemo"); if (cd) cd.onclick = function () { S.journal = S.journal.filter(function (r) { return !r.demo; }); save(); refreshTool(); };
    }
    $$("[data-del]", body).forEach(function (b) { b.onclick = function () { S.journal = S.journal.filter(function (r) { return String(r.id) !== b.dataset.del; }); save(); refreshTool(); }; });
    var ex = $("#jExport"); if (ex) ex.onclick = exportCSV;
    var im = $("#jImport"); if (im) im.onchange = function () { var fl = im.files[0]; if (!fl) return; var rd = new FileReader(); rd.onload = function () { importCSV(String(rd.result)); }; rd.readAsText(fl); };
  }
  function readRec() { var g = function (k) { return $("#j_" + k).value; }; return { strat: g("strat"), date: g("date"), sym: g("sym"), reg: g("reg"), entry: +g("entry"), stop: +g("stop"), exit: +g("exit"), qty: +g("qty"), costs: +g("costs") || 0, days: +g("days") || 0, viol: g("viol"), notes: g("notes") }; }
  var CSVH = ["strat", "date", "sym", "reg", "entry", "stop", "exit", "qty", "costs", "days", "viol", "notes"];
  function exportCSV() {
    var lines = [CSVH.join(",")].concat(S.journal.filter(function (r) { return !r.demo; }).map(function (r) { return CSVH.map(function (k) { return '"' + String(r[k] == null ? "" : r[k]).replace(/"/g, '""') + '"'; }).join(","); }));
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" })); a.download = "swing-backtest-journal.csv"; a.click();
  }
  function parseCSVLine(l) { var out = [], cur2 = "", q = false; for (var i = 0; i < l.length; i++) { var c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { cur2 += '"'; i++; } else if (c === '"') q = false; else cur2 += c; } else if (c === '"') q = true; else if (c === ",") { out.push(cur2); cur2 = ""; } else cur2 += c; } out.push(cur2); return out; }
  function importCSV(txt) {
    var lines = txt.split(/\r?\n/).filter(Boolean), head = parseCSVLine(lines[0]), n = 0;
    lines.slice(1).forEach(function (l) { var c = parseCSVLine(l), r = {}; head.forEach(function (h, i) { r[h.trim()] = c[i]; }); ["entry", "stop", "exit", "qty", "costs", "days"].forEach(function (k) { r[k] = +r[k] || 0; }); if (r.entry > r.stop && r.qty > 0) { r.id = Date.now() + Math.random(); S.journal.push(r); n++; } });
    save(); alert(n + " trades imported."); journalTab = "log"; refreshTool();
  }
  function demoTrades() {
    var rs = [1.8, -1, -1, 2.2, -1, 0.9, -1, 3.1, -1, -1, 2.0, 1.4, -1, -1, -1, 2.6, 1.1, -1, 2.3, -1, -1, 1.9, 0.6, -1, 2.8, -1, -1, 1.5, -1, 2.1, -1, -1, 3.4, -1, 1.2, -1, 2.4, -1, -1, 1.7], out = [];
    rs.forEach(function (R_, i) { var entry = 1000, stop = 950, qty = 100, exit = Math.round(entry + R_ * 50 + 0), strat = STRATS[i % 3], reg = ["Bullish", "Bullish", "Sideways", "Bearish"][i % 4]; if (R_ === -1) exit = 950; out.push({ id: "demo" + i, demo: true, strat: strat, date: "2020-01-" + String(1 + i % 28).padStart(2, "0"), sym: "ABC Ltd.", reg: reg, entry: entry, stop: stop, exit: exit, qty: qty, costs: 200, days: 3 + (i % 9), viol: "No", notes: "Example / Synthetic Data" }); });
    return out;
  }

  /* ---------------- init ---------------- */
  buildSeq(); applyTheme();
  if (!location.hash && S.last) { /* stay on cover; Continue button resumes */ }
  route();
  window.__book = { SEQ: SEQ, S: function () { return S; }, test: { utilHTML: utilHTML, toolHTML: toolHTML, journalHTML: journalHTML, setTab: function (t) { journalTab = t; }, pagesOf: spreadsOf, groups: groups, coverHTML: coverHTML, scrList: scrList, demo: demoTrades, setJournal: function (j) { S.journal = j; }, builderUpdate: builderUpdate } };
})();
