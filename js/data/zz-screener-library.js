/* Builds the Screener Library as a BOOK chapter (two-page spreads) from BOOK.screeners.
   Must load after screeners.js. */
(function () {
  "use strict";
  var B = window.BOOK, S = B && B.screeners;
  if (!S || !S.length) return;
  var pages = [];

  pages.push({
    title: "How to use this library",
    blocks: [
      { p: "A **screener** is a filter. It scans many stocks and shows only the ones that match your rules. It saves time." },
      { callout: { k: "r", t: "Screener result does not mean Buy", d: "A screener only makes a shortlist. Every candidate still needs a manual chart review: market, sector, trend, structure, levels, volume, entry, stop and position size." } },
      { p: "This library has **10 screeners**. Each one has the same four pages. **Overview** shows what it looks for and a chart. **Rules** shows every condition and why it exists. **Cautions** shows false positives and manual checks. **Code** shows pseudo-code for TradingView and Chartink." },
      { v: { flow: ["Run screener", "Shortlist", "Open charts", "Check market + sector", "Check structure", "Define stop + size", "Take or Skip"], cap: "The screener is only step one." } },
      { callout: { k: "a", t: "Syntax changes", d: "The code is pseudo-code to teach the logic. TradingView and Chartink change their syntax from time to time. Check their current documentation before you use any line." } },
      { list: S.map(function (s, i) { return "**" + (i + 1) + ". " + s.name + "** — " + s.purpose; }) }
    ]
  });

  S.forEach(function (s, i) {
    var n = i + 1, t = n + ". " + s.name;
    pages.push({
      title: t + " — Overview",
      blocks: [
        { p: "**What it looks for:** " + s.purpose },
        { p: "**Suitable market:** " + s.market },
        { callout: { k: "b", t: "Example candidate (Hypothetical Example)", d: s.example } },
        { v: { chart: s.chart, cap: "Hypothetical Example — what a candidate from this screener may look like." } }
      ]
    });
    pages.push({
      title: t + " — Rules and why",
      blocks: [
        { h: "Every rule has a reason" },
        { list: s.conditions.map(function (c, k) { return "**Rule " + (k + 1) + ":** " + c.rule + " — *why:* " + c.why; }) },
        { v: { steps: s.conditions.map(function (c) { return c.rule; }), cap: "All rules must be true together for a stock to appear." } }
      ]
    });
    pages.push({
      title: t + " — Cautions",
      blocks: [
        { h: "Frequent false positives" },
        { list: s.falsePositives },
        { h: "Manual checks required" },
        { list: s.manualChecks },
        { callout: { k: "r", t: "Remember", d: "Screener result does not mean Buy. Every candidate requires manual chart review." } }
      ]
    });
    pages.push({
      title: t + " — Code",
      blocks: [
        { callout: { k: "a", t: "Verification note", d: s.verify } },
        { h: "TradingView (pseudo-code)" },
        { code: s.tradingview },
        { h: "Chartink (pseudo-code)" },
        { code: s.chartink }
      ]
    });
  });

  pages.push({
    title: "Check yourself",
    blocks: [
      {
        quiz: [
          { q: "A stock appears in your screener results. What does that mean?", options: ["It is a good buy.", "It matches your rules and deserves a chart review.", "The price will rise tomorrow."], answer: 1, explain: "A screener only shortlists. It cannot see support, resistance, market context, gap risk or whether the risk/reward is acceptable." },
          { q: "Why does every screener condition need a written reason?", options: ["It looks more professional.", "So you can test it, explain it and avoid adding rules just to justify a trade.", "Platforms require it."], answer: 1, explain: "A rule you cannot explain is a rule you cannot test. Reasons also stop you from adding indicators after a losing trade." },
          { q: "A “Volume Expansion” screener lists a stock with huge volume. Which is a likely false positive?", options: ["News or an event spike that is not a clean setup.", "A stock in a steady uptrend.", "A stock with tight consolidation."], answer: 0, explain: "Volume can jump for news, results or index events. You must check whether the chart structure is also clean." },
          { q: "You copy screener code from this book into a platform and it fails. What is the most likely reason?", options: ["The book’s logic is wrong.", "The code is pseudo-code and platform syntax can change or differ.", "Screeners do not work on Indian stocks."], answer: 1, explain: "The code teaches the logic. Always check the platform’s current documentation and rewrite the rule in its own syntax." }
        ]
      }
    ]
  });

  B.chapters.push({ id: "screener-library", part: "Bonus: Strategy Playbook", title: "Screener Library", order: 150, time: "60–90 min", pages: pages });
})();
