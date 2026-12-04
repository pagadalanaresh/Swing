/* Swing Book reader: library + immersive two-page reader (Apple Books / Kindle style), XP, bookmarks, search, tools. */
(function () {
  "use strict";
  var BC = window.BookCharts, R = window.BookRender, B = window.BOOK, esc = BC.esc, md = R.md;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var sysReduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reduce = sysReduce;

  /* ---------------- state (localStorage with in-memory fallback) ---------------- */
  var KEY = "swingbook.v2", S = { done: {}, bm: {}, quiz: {}, notes: {}, tos: {}, lab: {}, journal: [], last: "", seen: {}, xp: 0, streak: { last: "", n: 0 }, qp: {}, xpd: {}, set: { theme: "paper", fs: 1.1, font: "serif", anim: true, v: 4 }, hint: 0 };
  try { var raw = localStorage.getItem(KEY) || localStorage.getItem("swingbook.v1"); if (raw) { var o = JSON.parse(raw); S = Object.assign(S, o); S.set = Object.assign({ theme: "paper", fs: 1.1, font: "serif", anim: true }, o.set || {}); if (!S.set.v || S.set.v < 4) { S.set.fs = 1.1; S.set.v = 4; } if (o.theme && !(o.set && o.set.theme)) S.set.theme = o.theme === "dark" ? "night" : "paper"; } } catch (e) { /* storage blocked: stay in memory */ }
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
    { id: "builder", title: "Screener Builder", part: "Bonus: Strategy Playbook", order: 152 },
    { id: "tos", title: "Take-or-Skip Lab (30+)", part: "Practice Labs", order: 270 },
    { id: "backtest", title: "Backtest Simulator (run a strategy)", part: "Practice Labs", order: 275 },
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
  function words(h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<template[\s\S]*?<\/template>/g, " ").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length; }
  function toast(msg) { var t = $("#toast"); if (!t) return; t.textContent = msg; t.hidden = false; t.classList.remove("show"); void t.offsetWidth; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 3200); }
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

  /* ---------------- appearance settings (Apple Books style) ---------------- */
  var THEMES = [["paper", "Paper", "#fffdf6", "#1c2233"], ["sepia", "Sepia", "#f3e8cf", "#3b2f1e"], ["gray", "Gray", "#4a4e57", "#ececf0"], ["night", "Night", "#161d33", "#eaeefb"]];
  function applySettings() {
    var set = S.set, root = document.documentElement;
    root.setAttribute("data-theme", set.theme); root.setAttribute("data-font", set.font); root.style.setProperty("--fs", set.fs);
    reduce = sysReduce || !set.anim; document.body.classList.toggle("reduce", reduce);
    var tb = $("#themeBtn"); if (tb) tb.textContent = set.theme === "night" ? "☀️" : set.theme === "paper" ? "🌙" : "🎨";
    $$("#themeRow button").forEach(function (b) { b.classList.toggle("on", b.dataset.t === set.theme); });
    $$("[data-font]").forEach(function (b) { b.classList.toggle("on", b.dataset.font === set.font); });
    var fr = $("#fsRange"); if (fr) fr.value = set.fs;
    var ab = $("#animBtn"); if (ab) ab.textContent = "Page turn: " + (set.anim ? "on" : "off");
  }
  function buildThemeRow() {
    $("#themeRow").innerHTML = THEMES.map(function (t) { return '<button class="sw" data-t="' + t[0] + '" style="background:' + t[2] + ";color:" + t[3] + '" aria-label="' + t[1] + ' theme"><b>Aa</b><small>' + t[1] + "</small></button>"; }).join("");
  }

  /* ---------------- modes, chrome, fullscreen ---------------- */
  var chromeT = null;
  function inFS() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFS() {
    var el = document.documentElement;
    try {
      if (inFS()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      else if (el.requestFullscreen) { var p = el.requestFullscreen(); if (p && p.catch) p.catch(function () { toast("Full screen is blocked here. Use your browser’s full-screen shortcut."); }); }
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      else { document.body.classList.toggle("immersive"); toast("Immersive mode toggled (this browser has no full-screen API)."); }
    } catch (e) { toast("Full screen is not available in this browser."); }
  }
  function pinned() { return cur.kind === "util" || (cur.kind === "item" && cur.spreads[cur.page] && cur.spreads[cur.page].wide != null); }
  function showChrome(stay) {
    if (document.body.classList.contains("library")) return;
    document.body.classList.add("chrome"); clearTimeout(chromeT);
    if (!stay && !pinned()) chromeT = setTimeout(hideChrome, 3600);
  }
  function hideChrome() {
    if (pinned() || !$("#aaPop").hidden || $("#toc").classList.contains("open") || document.activeElement === $("#rq")) return;
    document.body.classList.remove("chrome");
  }
  function toggleChrome() { if (document.body.classList.contains("chrome")) { clearTimeout(chromeT); document.body.classList.remove("chrome"); $("#aaPop").hidden = true; } else showChrome(); }
  function setMode(mode) {
    var b = document.body; b.classList.toggle("library", mode === "library"); b.classList.toggle("reading", mode === "reading");
    if (mode === "library") { b.classList.remove("chrome"); $("#aaPop").hidden = true; } else showChrome();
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
      var pos = r.it.idx * 1000 + r.page, wasLib = cur.kind === "cover";
      dir = cur.kind === "item" ? (pos > cur.pos ? "next" : pos < cur.pos ? "prev" : "fade") : "fade";
      cur = { kind: "item", it: r.it, page: r.page, pos: pos, spreads: sp };
      S.last = hashFor(r.it, r.page); (S.seen[r.it.key] = S.seen[r.it.key] || []); if (S.seen[r.it.key].indexOf(r.page) < 0) S.seen[r.it.key].push(r.page); save(); touchStreak();
      setMode("reading");
      present(spreadEl(sp[r.page], { key: r.it.key, short: r.it.short, bm: r.it.type !== "tool" }, r.page), dir);
      if (wasLib && !S.hint) { S.hint = 1; save(); setTimeout(function () { toast("Tap the middle of the page for the menu · tap the edges or use ← → to turn · press F for full screen"); }, 900); }
    } else if (r.kind === "util") {
      cur = { kind: "util", it: null, page: 0, pos: -1, name: r.name };
      setMode("reading");
      present(spreadEl({ wide: utilHTML(r.name, r.q) }, { key: "u-" + r.name, short: "", bm: false }, 0), "fade");
    } else { cur = { kind: "cover", it: null, page: 0, pos: -1 }; showLibrary(); setMode("library"); }
    updateChrome();
  }
  function present(nel, dir) {
    var book = $("#book"), spreads = $$(".spread", book), old = spreads[0];
    spreads.slice(1).forEach(function (x) { x.remove(); });
    $$(".flipper", book).forEach(function (x) { x.remove(); });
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
  function stepLesson(delta) { if (cur.kind !== "item") return; var ni = cur.it.idx + delta; if (ni >= 0 && ni < SEQ.length) go(SEQ[ni].hash); }

  /* ---------------- library (home screen) ---------------- */
  function groups() {
    var g = [], last = null;
    SEQ.forEach(function (it) { if (!last || last.name !== it.part) { last = { name: it.part, items: [] }; g.push(last); } last.items.push(it); });
    return g;
  }
  var GLYPH = { "Part 1": "🚀", "Part 2": "📊", "Part 3": "📐", "Part 4": "📈", "Part 5": "🎯", "Part 6": "🛡️", "Part 7": "⚙️", "Part 8": "🧠", "Part 9": "🧱", "Part 10": "🔬", "Part 11": "🧪", "Part 12": "🏁", "Bonus: S": "📚", "Bonus: H": "🏛️", "Practice": "🕹️", "Final 90": "📝", "Final Ca": "🎓" };
  function glyphFor(name) { var k = Object.keys(GLYPH).filter(function (x) { return name.indexOf(x) === 0; })[0]; return k ? GLYPH[k] : "📘"; }
  function lastItem() { var m = (S.last || "").match(/#\/(day|cp|chap|tool)\/([^/]+)/); return m ? BYKEY[m[1] + "-" + m[2]] : null; }
  function coverCard(g, i) {
    var done = g.items.filter(function (x) { return S.done[x.key]; }).length, tot = g.items.length, first = g.items.filter(function (x) { return !S.done[x.key]; })[0] || g.items[0];
    var m = g.name.match(/^Part (\d+)/), num = m ? m[1] : "★", title = g.name.replace(/^Part \d+ · /, "");
    return '<a class="cover" href="' + first.hash + '" style="--h:' + ((i * 47 + 205) % 360) + '"><div class="cv"><span class="cn">' + num + '</span><span class="cg">' + glyphFor(g.name) + "</span>" + R.ART.replace('class="art"', 'class="art cvart"') + '</div><div class="ct">' + esc(title) + '</div><div class="cm">' + tot + (tot === 1 ? " lesson" : " lessons") + " · " + done + ' done</div><div class="pbar2"><i style="width:' + Math.round(done / tot * 100) + '%"></i></div></a>';
  }
  function libraryHTML() {
    var g = groups(), n = pct(), it = lastItem() || SEQ[0], started = !!S.last;
    var course = g.filter(function (x) { return /^Part /.test(x.name); }), more = g.filter(function (x) { return !/^Part /.test(x.name); });
    var nextUndone = SEQ.filter(function (x) { return x.type === "day" && !S.done[x.key]; })[0];
    var tiles = [["📊", "Dashboard", "#/u/dash"], ["★", "Bookmarks", "#/u/bookmarks"], ["📖", "Glossary", "#/u/glossary"], ["🧮", "Calculators", "#/u/calc"], ["🧪", "Backtest Simulator", "#/tool/backtest"], ["📒", "Backtest Journal", "#/tool/journal"], ["⚖️", "Take-or-Skip Lab", "#/tool/tos"], ["🔎", "Screener Library", "#/chap/screener-library"], ["🧩", "Screener Builder", "#/tool/builder"]];
    return '<div class="lib-wrap"><div class="lib-head"><div><h1>Library</h1><p>Your 90-day swing trading course</p></div></div>' +
      '<div class="hero"><div class="bk" id="heroBook"><div class="bkin"><small>An interactive 90-day book</small><b>Swing Trading</b><em>From Zero to Confident</em>' + R.ART.replace('class="art"', 'class="art"') + '</div></div>' +
      '<div class="hinfo"><div class="eyebrow">' + (started ? "CONTINUE READING" : "START READING") + "</div><h2>" + esc(it.title) + "</h2><p>" + esc(it.part) + "</p>" +
      '<div class="pbar2"><i style="width:' + Math.round(n / 90 * 100) + '%"></i></div><small class="expl">' + n + " of 90 lessons complete · " + S.xp + " XP · Level " + level() + " · 🔥 " + S.streak.n + " day streak</small>" +
      '<div class="hbtns"><button class="btn" data-open="1">' + (started ? "▶ Continue" : "▶ Open the book") + '</button>' + (nextUndone && it !== nextUndone ? '<a class="btn sec2" href="' + nextUndone.hash + '">Next unfinished: Day ' + nextUndone.id + "</a>" : "") + '<button class="btn sec2" data-act="toc">☰ Contents</button><button class="btn sec2" data-act="fs">⛶ Full screen</button></div></div></div>' +
      '<h3 class="shelf-t">The 90-Day Course</h3><div class="shelf">' + course.map(function (x, i) { return coverCard(x, i); }).join("") + "</div>" +
      '<h3 class="shelf-t">Playbook, Labs &amp; Exams</h3><div class="shelf">' + more.map(function (x, i) { return coverCard(x, i + 12); }).join("") + "</div>" +
      '<h3 class="shelf-t">Tools</h3><div class="tiles">' + tiles.map(function (t) { return '<a class="tile2" href="' + t[2] + '"><span>' + t[0] + "</span>" + t[1] + "</a>"; }).join("") + "</div>" +
      '<p class="lib-foot">Education only. Not financial advice. All prices in this book are hypothetical or synthetic.</p></div>';
  }
  function showLibrary() {
    var book = $("#book"); $$(".spread,.flipper", book).forEach(function (x) { x.remove(); });
    var lib = $("#library"); lib.innerHTML = libraryHTML(); lib.scrollTop = 0;
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]"); if (!o) return;
    var hb = $("#heroBook");
    if (hb && !reduce) { document.body.classList.add("opening"); setTimeout(function () { document.body.classList.remove("opening"); go(S.last || "#/day/1"); }, 650); } else go(S.last || "#/day/1");
  });

  /* ---------------- chrome: toc, reader bars, progress ---------------- */
  function buildTOC() {
    var toc = $("#toc"), html = '<h4>📖 Contents</h4><div class="tabs" style="padding:0 6px"><a href="#/">🏠 Library</a><a href="#/u/dash">📊 Dashboard</a><a href="#/u/bookmarks">★ Bookmarks</a><a href="#/u/glossary">📖 Glossary</a><a href="#/u/calc">🧮 Calculators</a></div>';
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
  function minutesLeft() {
    var w = 0, inter = 0; for (var i = cur.page; i < cur.spreads.length; i++) { var s = cur.spreads[i]; w += words((s.l || "") + (s.r || "") + (s.wide || "")); if (/data-act="opt"|data-act="ts"|<textarea|data-slot="notes"/.test((s.l || "") + (s.r || ""))) inter++; }
    return Math.max(1, Math.round(w / 170 + inter * 0.35));
  }
  function updateChrome() {
    buildTOC(); chips(); applySettings();
    $("#pbar").style.width = (pct() / 90 * 100) + "%";
    var eL = $("#edgeL"), eR = $("#edgeR"), sc = $("#scrub");
    if (cur.kind === "item") {
      var n = cur.spreads.length, first = cur.it.idx === 0 && cur.page === 0, last = cur.it.idx === SEQ.length - 1 && cur.page === n - 1;
      eL.hidden = first || cur.spreads[cur.page].wide != null; eR.hidden = last || cur.spreads[cur.page].wide != null;
      sc.max = n; sc.value = cur.page + 1; sc.disabled = n < 2;
      sc.style.setProperty("--pct", n > 1 ? ((cur.page) / (n - 1) * 100) + "%" : "100%");
      $("#fLabel").textContent = (cur.it.type === "day" ? "Day " + cur.it.id + " of 90 · " : "") + "Page " + (cur.page + 1) + " of " + n + " · " + minutesLeft() + " min left";
      $("#rTitle").innerHTML = "<b>" + esc(cur.it.title) + "</b><small>" + esc(cur.it.part) + "</small>";
      var bm = $("#rBm"); bm.textContent = S.bm[cur.it.key] ? "★" : "☆"; bm.classList.toggle("on", !!S.bm[cur.it.key]); bm.disabled = cur.it.type === "tool";
      $("#prevL").disabled = cur.it.idx === 0; $("#nextL").disabled = cur.it.idx === SEQ.length - 1;
    } else if (cur.kind === "util") {
      eL.hidden = true; eR.hidden = true; sc.max = 1; sc.value = 1; sc.disabled = true; $("#fLabel").textContent = "";
      $("#rTitle").innerHTML = "<b>" + ({ dash: "Dashboard", bookmarks: "My Bookmarks", glossary: "Glossary", calc: "Calculators", search: "Search" }[cur.name] || "") + "</b>"; $("#rBm").disabled = true; $("#prevL").disabled = true; $("#nextL").disabled = true;
    }
    if (document.body.classList.contains("reading")) { if (pinned()) showChrome(true); }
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
      (nx ? '<a class="btn" href="' + nx.hash + '">Next: ' + esc(nx.short) + " →</a>" : "") + '<button class="btn sec2" data-act="toc">☰ Contents</button>';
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
    if (open) { $("#aaPop").hidden = true; clearTimeout(chromeT); } else if (document.body.classList.contains("reading")) showChrome();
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
          if (sc === tot) { confetti(); addXP(25, "perfect|" + qk); toast("Perfect quiz! +25 XP"); } else { addXP(5, "quizdone|" + qk); toast("Quiz complete: " + sc + "/" + tot); }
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
    else if (act === "bm") { var key = b.closest("[data-key]").dataset.key; toggleBookmark(key); b.classList.toggle("on", !!S.bm[key]); }
    else if (act === "complete") {
      var k2 = b.closest("[data-key]").dataset.key;
      if (S.done[k2]) delete S.done[k2]; else { S.done[k2] = Date.now(); confetti(); var rr = b.getBoundingClientRect(); addXP(50, "done|" + k2, rr.left + 40, rr.top); toast("Lesson complete! 🎉"); }
      save(); renderComplete(b.parentNode, k2); updateChrome();
    }
    else if (act === "part") b.parentNode.classList.toggle("open");
    else if (act === "toc") openTOC(true);
    else if (act === "fs") toggleFS();
    else if (act === "btrun") { var bs = btState(); bs.strat = +b.dataset.s; save(); go("#/tool/backtest"); }
    else if (act === "print") window.print();
    else if (act === "jtab") { journalTab = b.dataset.t; refreshTool(); }
  });
  function toggleBookmark(key) { if (S.bm[key]) delete S.bm[key]; else S.bm[key] = Date.now(); save(); buildTOC(); updateChrome(); toast(S.bm[key] ? "Bookmarked ★" : "Bookmark removed"); }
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
    if (e.key === "ArrowRight" || e.key === "PageDown") step(1); else if (e.key === "ArrowLeft" || e.key === "PageUp") step(-1);
    else if (e.key === "f" || e.key === "F") toggleFS();
    else if (e.key === "Escape") { openTOC(false); $("#aaPop").hidden = true; }
    else if (e.key === "m" || e.key === "M") toggleChrome();
    else if (e.key === "b" || e.key === "B") { if (cur.kind === "item" && cur.it.type !== "tool") toggleBookmark(cur.it.key); }
  });
  /* touch swipe + tap zones (Apple Books / Kindle behaviour): edges turn pages, centre shows the menu */
  var tx = null, ty = null, bookEl = $("#book");
  bookEl.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  bookEl.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null; if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 1.5 && cur.kind === "item") step(dx < 0 ? 1 : -1); });
  bookEl.addEventListener("click", function (e) {
    if (cur.kind !== "item" || cur.spreads[cur.page].wide != null) return;
    if (e.target.closest("button,a,input,textarea,select,label,summary,.opt,.mcq,.cbox,.widget,.reveal-box,.gl,.ts-act,.tbl,.list,.score,.complete,.ribbon,.edge,.tsx,.flipper")) return;
    var r = bookEl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x < 0.1) step(-1); else if (x > 0.9) step(1); else toggleChrome();
  });
  document.addEventListener("mousemove", function (e) {
    if (!document.body.classList.contains("reading")) return;
    if (e.clientY < 70 || e.clientY > window.innerHeight - 90) showChrome();
  });
  document.addEventListener("fullscreenchange", function () { document.body.classList.toggle("is-fs", inFS()); if (inFS()) { document.body.classList.remove("chrome"); toast("Full screen · move the mouse to the top or bottom for the menu · Esc to exit"); } });
  document.addEventListener("webkitfullscreenchange", function () { document.body.classList.toggle("is-fs", inFS()); });
  $("#edgeL").onclick = function () { step(-1); }; $("#edgeR").onclick = function () { step(1); };
  $("#idxBtn").onclick = function () { openTOC(); }; $("#rToc").onclick = function () { openTOC(); }; $("#scrim").onclick = function () { openTOC(false); };
  $("#rBack").onclick = function () { go("#/"); };
  $("#prevL").onclick = function () { stepLesson(-1); }; $("#nextL").onclick = function () { stepLesson(1); };
  $("#rBm").onclick = function () { if (cur.kind === "item" && cur.it.type !== "tool") toggleBookmark(cur.it.key); };
  $("#rFs").onclick = toggleFS; $("#fsBtn0").onclick = toggleFS; $("#fsBtn2").onclick = function () { $("#aaPop").hidden = true; toggleFS(); };
  $("#rAa").onclick = function (e) { e.stopPropagation(); var p = $("#aaPop"); p.hidden = !p.hidden; if (!p.hidden) showChrome(true); };
  document.addEventListener("click", function (e) { var p = $("#aaPop"); if (!p.hidden && !e.target.closest("#aaPop,#rAa")) { p.hidden = true; showChrome(); } });
  $("#rSearch").onclick = function () { var b = $("#rbar"); b.classList.toggle("searching"); if (b.classList.contains("searching")) { $("#rq").focus(); showChrome(true); } else showChrome(); };
  $("#rq").addEventListener("keydown", function (e) { if (e.key === "Enter" && this.value.trim()) { go("#/u/search/" + encodeURIComponent(this.value.trim())); $("#rbar").classList.remove("searching"); } });
  var scrub = $("#scrub");
  scrub.addEventListener("input", function () { var n = +scrub.max; $("#fLabel").textContent = "Go to page " + scrub.value + " of " + n; scrub.style.setProperty("--pct", n > 1 ? ((scrub.value - 1) / (n - 1) * 100) + "%" : "100%"); });
  scrub.addEventListener("change", function () { if (cur.kind === "item") go(hashFor(cur.it, +scrub.value - 1)); });
  $("#fsRange").addEventListener("input", function () { S.set.fs = +this.value; save(); applySettings(); });
  $("#fsDown").onclick = function () { S.set.fs = Math.max(0.85, Math.round((S.set.fs - 0.1) * 100) / 100); save(); applySettings(); };
  $("#fsUp").onclick = function () { S.set.fs = Math.min(2, Math.round((S.set.fs + 0.1) * 100) / 100); save(); applySettings(); };
  $("#themeRow").addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (b) { S.set.theme = b.dataset.t; save(); applySettings(); } });
  $$("[data-font]").forEach(function (b) { b.addEventListener("click", function () { S.set.font = b.dataset.font; save(); applySettings(); }); });
  $("#animBtn").onclick = function () { S.set.anim = !S.set.anim; save(); applySettings(); };
  $("#themeBtn").onclick = function () { var order = ["paper", "sepia", "gray", "night"]; S.set.theme = order[(order.indexOf(S.set.theme) + 1) % 4]; save(); applySettings(); };
  [["dashBtn", "dash"], ["bmBtn", "bookmarks"], ["glBtn", "glossary"], ["calcBtn", "calc"]].forEach(function (p) { $("#" + p[0]).onclick = function () { go("#/u/" + p[1]); }; });
  $("#q").addEventListener("keydown", function (e) { if (e.key === "Enter" && this.value.trim()) go("#/u/search/" + encodeURIComponent(this.value.trim())); });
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
  document.addEventListener("click", function (e) { if (e.target.id === "resetBtn" && confirm("Delete all saved progress, bookmarks, notes and journal records on this device?")) { S = { done: {}, bm: {}, quiz: {}, notes: {}, tos: {}, lab: {}, journal: [], last: "", seen: {}, xp: 0, streak: { last: "", n: 0 }, qp: {}, xpd: {}, set: S.set, hint: 1 }; save(); go("#/"); updateChrome(); } });
  function bmHTML() {
    var ks = Object.keys(S.bm).sort(function (a, b) { return S.bm[b] - S.bm[a]; }), its = ks.map(function (k) { return BYKEY[k]; }).filter(Boolean);
    return '<div class="eyebrow">Saved</div><h1>My Bookmarks</h1>' + (its.length ? '<div class="list">' + its.map(function (i) { return rowLink(i, esc(i.part)); }).join("") + "</div>" : '<div class="callout b"><b>No bookmarks yet</b>Click the ☆ in the top bar (or the red ribbon) while reading to save it here.</div>');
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
    if (id === "backtest") return '<div data-tool="backtest">' + hd("Practice Lab", "Backtest Simulator", "Pick one of the 10 strategies, choose data, and see the results: trades, win rate, R, expectancy, profit factor, drawdown, in-sample vs out-of-sample. Same rules for every trade.") + btHTML() + "</div>";
    if (id === "journal") return '<div data-tool="journal">' + hd("Practice Lab", "Backtest Journal & Performance Dashboard", "Record historical test trades. Calculate R automatically. Saved on this device only. Export to CSV any time.") + '<div id="jBody"></div></div>';
    return "";
  }
  function toolInit(id, el) {
    if (id === "tos") labInit();
    if (id === "journal") refreshTool();
    if (id === "backtest") btInit();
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


  /* ---------------- backtest simulator ---------------- */
  var BTE = window.BookBT, btLast = null, btCSV = { stocks: null, bench: null }, btCache = {};
  function btState() { S.bt = Object.assign({ strat: 0, src: "synthetic", mode: "regimes", stocks: 20, bars: 800, seed: 7, capital: 1000000, riskPct: 1, targetR: 2, trailATR: 0, maxHold: 25, costPct: 0.1, slipPct: 0.1, split: 70 }, S.bt || {}); return S.bt; }
  var MODES = { regimes: "Trending & ranging stretches (has patterns built in)", random: "Random walk (no pattern at all)", choppy: "Choppy / mean-reverting (trends fail)" };
  function btHTML() {
    var st = btState();
    function opt(list, cur) { return list.map(function (x) { return "<option value=\"" + x[0] + "\"" + (String(x[0]) === String(cur) ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join(""); }
    function f(id, label, v, step) { return '<div class="fld"><label for="bt_' + id + '">' + label + '</label><input id="bt_' + id + '" type="number" step="' + (step || "any") + '" value="' + v + '"></div>'; }
    return '<div class="callout a"><b>Read this first</b>This simulator runs the book’s <em>frozen</em> example rules. On <strong>Example / Synthetic Data</strong> the numbers show how backtesting works. They do <strong>not</strong> show that a strategy works in real markets. For real tests, load your own daily CSV history below. Past results never guarantee future profits.</div>' +
      '<div class="widget"><h4>1 · Choose the strategy</h4><div class="fld"><select id="bt_strat" aria-label="Strategy">' + opt(BTE.STRATS.map(function (s, k) { return [k, (k + 1) + ". " + s.name]; }), st.strat) + '</select></div><div id="btRules"></div></div>' +
      '<div class="widget"><h4>2 · Choose the data</h4><div class="tabs"><button data-bt-src="synthetic" class="' + (st.src === "synthetic" ? "on" : "") + '">Example / Synthetic Data</button><button data-bt-src="csv" class="' + (st.src === "csv" ? "on" : "") + '">My own CSV history</button></div>' +
      '<div id="btSyn" ' + (st.src === "synthetic" ? "" : "hidden") + '><div class="grid3"><div class="fld"><label for="bt_mode">Market type</label><select id="bt_mode">' + opt(Object.keys(MODES).map(function (k) { return [k, MODES[k]]; }), st.mode) + '</select></div><div class="fld"><label for="bt_stocks">Stocks</label><select id="bt_stocks">' + opt([[10, "10 stocks"], [20, "20 stocks"], [40, "40 stocks"]], st.stocks) + '</select></div><div class="fld"><label for="bt_bars">History</label><select id="bt_bars">' + opt([[500, "500 days"], [800, "800 days"], [1200, "1,200 days"]], st.bars) + '</select></div></div>' + f("seed", "Random seed (same seed = same data)", st.seed, 1) + '<button class="mini" id="btSeed">🎲 New random data</button><p class="expl">Synthetic stocks are named SYN01, SYN02… Their prices are made up. Try “Random walk”: a pattern-free market should give about zero edge, and costs push it below zero.</p></div>' +
      '<div id="btCsv" ' + (st.src === "csv" ? "" : "hidden") + '><p class="expl">Upload daily OHLC history (from NSE, your broker or any data vendor). One file per stock, or one file with a <code>symbol</code> column. Needed columns: <code>date, open, high, low, close</code> (and <code>volume</code>). 250+ days per stock is better. Use 5+ stocks and a long period.</p><div class="fld"><label for="btFiles">Stock CSV file(s)</label><input id="btFiles" type="file" multiple accept=".csv,.txt,text/csv"></div><div class="fld"><label for="btBench">Benchmark CSV (optional: NIFTY 50 date, close)</label><input id="btBench" type="file" accept=".csv,.txt,text/csv"></div><p class="expl" id="btCsvInfo"></p></div></div>' +
      '<div class="widget"><h4>3 · Trading rules (same for every trade)</h4><div class="grid3">' + f("capital", "Capital ₹", st.capital) + f("riskPct", "Risk per trade %", st.riskPct, "0.1") + f("targetR", "Target in R (0 = no target)", st.targetR, "0.5") + f("trailATR", "Trailing stop × ATR (0 = off)", st.trailATR, "0.5") + f("maxHold", "Max holding days", st.maxHold, "1") + f("costPct", "Costs % per side", st.costPct, "0.01") + f("slipPct", "Slippage % per side", st.slipPct, "0.01") + f("split", "In-sample % of history", st.split, "5") + '</div><p class="expl">Entry is the next day’s open. If a day touches both stop and target, the stop is assumed to hit first (conservative). Gaps through the stop exit at the open.</p></div>' +
      '<div class="complete"><button class="btn" id="btRun">▶ Run backtest</button><button class="btn sec2" id="btAll">⚖️ Compare all 10 strategies</button><button class="btn sec2" id="btJournal">➕ Send these trades to my Journal</button></div><div id="btOut" aria-live="polite"></div>';
  }
  function btRead() {
    var st = btState(), g = function (id) { var e = document.getElementById("bt_" + id); return e ? e.value : ""; };
    st.strat = +g("strat"); st.mode = g("mode") || st.mode; st.stocks = +g("stocks") || st.stocks; st.bars = +g("bars") || st.bars; st.seed = +g("seed") || 1;
    ["capital", "riskPct", "targetR", "trailATR", "maxHold", "costPct", "slipPct", "split"].forEach(function (k) { var v = parseFloat(g(k)); if (isFinite(v)) st[k] = v; });
    st.split = Math.max(30, Math.min(90, st.split)); save(); return st;
  }
  function btRules() { var el = $("#btRules"); if (!el) return; var s = BTE.STRATS[+$("#bt_strat").value]; el.innerHTML = '<div class="callout b"><b>Frozen rules for “' + esc(s.name) + '”</b><ul class="pts" style="margin-top:8px">' + s.rules.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul></div>"; }
  function readFileList(files, cb) {
    var out = [], n = files.length, done = 0; if (!n) return cb(out);
    Array.prototype.forEach.call(files, function (fl, i) { var rd = new FileReader(); rd.onload = function () { out[i] = { name: fl.name.replace(/\.[^.]+$/, ""), text: String(rd.result) }; if (++done === n) cb(out); }; rd.onerror = function () { out[i] = { name: fl.name, text: "" }; if (++done === n) cb(out); }; rd.readAsText(fl); });
  }
  function btMarket(st, cb) {
    if (st.src === "synthetic") {
      var key = [st.mode, st.stocks, st.bars, st.seed].join("|");
      if (!btCache[key]) btCache = {}, btCache[key] = BTE.genMarket({ stocks: st.stocks, bars: st.bars, mode: st.mode, seed: st.seed });
      return cb(null, btCache[key], null);
    }
    var files = $("#btFiles").files, bf = $("#btBench").files;
    if (!files.length) return cb("Choose at least one stock CSV file first.");
    readFileList(files, function (docs) {
      try {
        var stocks = []; docs.forEach(function (dc) { stocks = stocks.concat(BTE.parseCSV(dc.text, dc.name).stocks); });
        if (!stocks.length) throw new Error("No usable stock data found.");
        var mk = { stocks: stocks };
        if (bf.length) readFileList(bf, function (bd) { try { cb(null, mk, BTE.parseCSV(bd[0].text, "BENCH").stocks[0]); } catch (e) { cb("Benchmark file: " + e.message); } });
        else cb(null, mk, null);
      } catch (e) { cb(e.message); }
    });
  }
  function distBars(rs, note) {
    var bk = { "≤ −2R": 0, "−2R to −1R": 0, "−1R to 0": 0, "0 to +1R": 0, "+1R to +2R": 0, "+2R to +3R": 0, "> +3R": 0 };
    rs.forEach(function (x) { bk[x <= -2 ? "≤ −2R" : x <= -1 ? "−2R to −1R" : x <= 0 ? "−1R to 0" : x <= 1 ? "0 to +1R" : x <= 2 ? "+1R to +2R" : x <= 3 ? "+2R to +3R" : "> +3R"]++; });
    return BC.bars(Object.keys(bk).map(function (k) { return { l: k, v: bk[k], t: bk[k], k: k.indexOf("−") === 0 || k.indexOf("≤") === 0 ? "r" : "g" }; }), { note: note });
  }
  function sRow(label, s) { return s.n ? [label, s.n, fmtN(s.winRate * 100, 0) + "%", (s.expectancy >= 0 ? "+" : "") + fmtN(s.expectancy) + "R", s.pf === Infinity ? "∞" : fmtN(s.pf), fmtN(s.maxDD) + "R"] : [label, 0, "–", "–", "–", "–"]; }
  function btResultHTML(res, market, st) {
    var syn = !!market.synthetic, tag = syn ? "Example / Synthetic Data" : "Your CSV data", s = R.stats(res.trades), ins = R.stats(res.inSample), oos = R.stats(res.outSample);
    var nS = market.stocks.length, h = '<h3 class="sh" style="margin-top:16px">Results — ' + esc(res.strat.name) + '</h3><div class="callout ' + (syn ? "a" : "b") + '"><b>' + tag + '</b>' + (syn ? "Market type: " + esc(MODES[market.mode]) + ". " : "") + nS + " stocks · " + res.bars + " days · risk " + res.params.riskPct + "% · target " + (res.params.targetR || "none") + "R · costs " + res.params.costPct + "% + slippage " + res.params.slipPct + "% per side.</div>";
    if (!s.n) return h + '<div class="callout r"><b>No trades found</b>These exact rules did not fire on this data. Try more stocks, more history, or a different strategy. (Some strategies need 250+ days.)</div>';
    var tiles = [["Trades", s.n], ["Winners / losers", s.wins + " / " + s.losses], ["Win rate", fmtN(s.winRate * 100, 1) + "%"], ["Avg winner", "+" + fmtN(s.avgWin) + "R"], ["Avg loser", "−" + fmtN(s.avgLoss) + "R"], ["Expectancy", (s.expectancy >= 0 ? "+" : "") + fmtN(s.expectancy) + "R"], ["Profit factor", s.pf === Infinity ? "∞" : fmtN(s.pf)], ["Max drawdown", fmtN(s.maxDD) + "R"], ["Longest losing streak", s.streak], ["Avg holding days", fmtN(s.avgDays, 1)], ["Net P&L after costs", "₹" + Math.round(s.net).toLocaleString("en-IN")], ["Total R", (s.totalR >= 0 ? "+" : "") + fmtN(s.totalR, 1) + "R"]];
    h += '<div class="dash">' + tiles.map(function (t) { return '<div class="tile"><b style="font-size:1.2rem">' + t[1] + "</b><small>" + t[0] + "</small></div>"; }).join("") + "</div>";
    var notes = [];
    if (s.n < 30) notes.push("Only " + s.n + " trades. Too few to learn anything. Use it only to check your rules and journal work.");
    else if (s.n < 100) notes.push(s.n + " trades is a starter sample. Aim for 100+ across different market conditions.");
    else notes.push(s.n + " trades is a useful learning sample, but still not proof.");
    if (syn && st.mode === "random") notes.push("This market is a pure random walk. Any profit here is luck, and costs make real edge impossible. Compare with “Trending & ranging”.");
    if (syn && st.mode === "regimes") notes.push("This synthetic market has trends built into it, so trend rules can look good here. Real markets may not behave this way.");
    if (s.streak >= 6) notes.push("Longest losing streak: " + s.streak + " in a row. Could you keep following the rules through that?");
    if (oos.n >= 15 && ins.n >= 15 && (oos.expectancy <= 0 && ins.expectancy > 0 || oos.expectancy < ins.expectancy - 0.15)) notes.push("Out-of-sample is weaker than in-sample. That is a warning sign of luck or over-fitting. Do not tweak the rules to fix it — create a new version and test again.");
    h += '<div class="callout b"><b>How to read this</b><ul class="pts" style="margin-top:6px">' + notes.map(function (x) { return "<li>" + md(x) + "</li>"; }).join("") + "</ul></div>";
    h += '<h3 class="sh" style="margin-top:14px">In-sample vs out-of-sample (rules were never changed)</h3>' + R.visual({ table: { head: ["Period", "Trades", "Win rate", "Expectancy", "Profit factor", "Max drawdown"], rows: [sRow("In-sample (first " + res.params.split + "%, days 1–" + res.cut + ")", ins), sRow("Out-of-sample (last " + (100 - res.params.split) + "%)", oos), sRow("All", s)] }, cap: "“Do not prepare for the exam after seeing the answer sheet.”" });
    h += '<h3 class="sh" style="margin-top:14px">Equity curve in R and win/loss sequence</h3>' + BC.equity(s.rs);
    h += '<h3 class="sh" style="margin-top:14px">R-multiple distribution (number of trades)</h3>' + distBars(s.rs, tag);
    var regs = ["Bullish", "Sideways", "Bearish"].map(function (rg) { var s2 = R.stats(res.trades.filter(function (t) { return t.reg === rg; })); return s2.n ? { l: rg + " market (" + s2.n + " trades)", v: s2.expectancy, t: (s2.expectancy >= 0 ? "+" : "") + fmtN(s2.expectancy) + "R", k: s2.expectancy >= 0 ? "g" : "r" } : null; }).filter(Boolean);
    if (regs.length) h += '<h3 class="sh" style="margin-top:14px">Expectancy by market regime (benchmark trend at entry)</h3>' + BC.bars(regs, { note: tag });
    h += '<h3 class="sh" style="margin-top:14px">First ' + Math.min(60, res.trades.length) + " trades</h3>" + '<div style="overflow:auto;max-height:340px"><table class="jtable"><thead><tr><th>#</th><th>Stock</th><th>Date</th><th>Entry</th><th>Stop</th><th>Exit</th><th>Qty</th><th>Days</th><th>Regime</th><th>R</th><th>Net ₹</th></tr></thead><tbody>' + res.trades.slice(0, 60).map(function (t, i) { var c = R.tradeCalc(t); return "<tr><td>" + (i + 1) + "</td><td>" + esc(t.sym) + "</td><td>" + esc(t.date) + "</td><td>" + fmtN(t.entry) + "</td><td>" + fmtN(t.stop) + "</td><td>" + fmtN(t.exit) + "</td><td>" + t.qty + "</td><td>" + t.days + "</td><td>" + t.reg + '</td><td class="' + (c.R > 0 ? "w-pos" : "w-neg") + '">' + fmtN(c.R) + "R</td><td>" + Math.round(c.net).toLocaleString("en-IN") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    h += '<div class="callout a"><b>Remember</b>Good historical results do not guarantee future profits. Check costs, slippage, gaps and drawdown. Run an out-of-sample test. Paper trade before any real money.</div>';
    return h;
  }
  function btAllHTML(all, market) {
    var syn = !!market.synthetic, rows = all.map(function (r) { var s = R.stats(r.trades), o = R.stats(r.outSample); return s.n ? [r.strat.name, s.n, fmtN(s.winRate * 100, 0) + "%", "+" + fmtN(s.avgWin), "−" + fmtN(s.avgLoss), (s.expectancy >= 0 ? "+" : "") + fmtN(s.expectancy) + "R", s.pf === Infinity ? "∞" : fmtN(s.pf), fmtN(s.maxDD) + "R", s.streak, o.n ? (o.expectancy >= 0 ? "+" : "") + fmtN(o.expectancy) + "R" : "–"] : [r.strat.name, 0, "–", "–", "–", "–", "–", "–", "–", "–"]; });
    return '<h3 class="sh" style="margin-top:16px">All 10 strategies on the same data' + (syn ? " — Example / Synthetic Data" : "") + "</h3>" + R.visual({ table: { head: ["Strategy", "Trades", "Win rate", "Avg win R", "Avg loss R", "Expectancy", "Profit factor", "Max drawdown", "Losing streak", "Out-of-sample expectancy"], rows: rows } }) +
      '<div class="callout a"><b>Do not pick the strategy with the highest number</b>Compare drawdown, losing streaks, number of trades, holding time and how much each result depends on the market. Choosing the winner on one data set is over-fitting. Test on unseen data. ' + (syn ? "These are synthetic results, so they only show how comparison works." : "") + '</div><p class="expl">Select a strategy above and press “Run backtest” to see its full results.</p>';
  }
  function btInit() {
    var st = btState(), out = $("#btOut");
    btRules();
    $("#bt_strat").onchange = function () { btRules(); st.strat = +this.value; save(); };
    $$("[data-bt-src]").forEach(function (b) { b.onclick = function () { st.src = b.dataset.btSrc; save(); $$("[data-bt-src]").forEach(function (x) { x.classList.toggle("on", x === b); }); $("#btSyn").hidden = st.src !== "synthetic"; $("#btCsv").hidden = st.src !== "csv"; }; });
    $("#btSeed").onclick = function () { $("#bt_seed").value = Math.floor(Math.random() * 9000) + 1; };
    function run(all) {
      var s = btRead(); out.innerHTML = '<p class="expl">Running…</p>';
      btMarket(s, function (err, mk, bench) {
        if (err) { out.innerHTML = '<div class="callout r"><b>Cannot run</b>' + esc(err) + "</div>"; return; }
        setTimeout(function () {
          try {
            var P = { capital: s.capital, riskPct: s.riskPct, targetR: s.targetR, trailATR: s.trailATR, maxHold: s.maxHold, costPct: s.costPct, slipPct: s.slipPct, split: s.split };
            if (all) { var rs = BTE.runAll(mk, P, bench); btLast = { res: rs[s.strat], market: mk }; out.innerHTML = btAllHTML(rs, mk); }
            else { var r = BTE.run(mk, s.strat, P, bench); btLast = { res: r, market: mk }; out.innerHTML = btResultHTML(r, mk, s); }
            linkGlossary(out); out.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
          } catch (e) { out.innerHTML = '<div class="callout r"><b>Something went wrong</b>' + esc(e.message) + "</div>"; }
        }, 30);
      });
    }
    $("#btRun").onclick = function () { run(false); }; $("#btAll").onclick = function () { run(true); };
    $("#btJournal").onclick = function () {
      if (!btLast || !btLast.res.trades.length) { toast("Run a backtest with trades first."); return; }
      var syn = !!btLast.market.synthetic, add = btLast.res.trades.slice(0, 300).map(function (t, i) { return { id: "bt" + Date.now() + "_" + i, demo: syn, strat: btLast.res.strat.name, date: t.date, sym: t.sym, reg: t.reg, entry: +fmtN(t.entry), stop: +fmtN(t.stop), exit: +fmtN(t.exit), qty: t.qty, costs: Math.round(t.costs), days: t.days, viol: "No", notes: syn ? "Example / Synthetic Data (simulator)" : "Backtest simulator" }; });
      S.journal = S.journal.concat(add); save(); toast(add.length + " trades added to your Journal" + (syn ? " (marked as synthetic)" : "") + ".");
    };
  }

  /* ---------------- init ---------------- */
  buildSeq(); buildThemeRow(); applySettings();
  if (!location.hash && S.last) { /* stay on cover; Continue button resumes */ }
  route();
  window.__book = { SEQ: SEQ, S: function () { return S; }, test: { utilHTML: utilHTML, toolHTML: toolHTML, journalHTML: journalHTML, setTab: function (t) { journalTab = t; }, pagesOf: spreadsOf, groups: groups, coverHTML: libraryHTML, scrList: scrList, demo: demoTrades, setJournal: function (j) { S.journal = j; }, builderUpdate: builderUpdate, btResultHTML: btResultHTML, btAllHTML: btAllHTML, btState: btState } };
})();
