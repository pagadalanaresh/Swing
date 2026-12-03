window.BOOK = window.BOOK || { days: {}, chapters: [], checkpoints: {}, screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-06",
  part: "Bonus: How Large Institutions Trade",
  title: "Factor-Based Investing",
  order: 206,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea and picture",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Professional systems often combine several measurable features of stocks, called factors, instead of relying on one chart indicator." } },
        { v: { cards: [
          { t: "Momentum", d: "Stocks that have been relatively strong.", k: "g" },
          { t: "Quality", d: "Stronger business and financial traits by defined measures.", k: "b" },
          { t: "Value", d: "Lower price compared with defined fundamentals.", k: "a" },
          { t: "Size", d: "Company-size exposure (smaller or larger companies).", k: "v" },
          { t: "Low volatility", d: "Stocks that were historically less volatile under a chosen definition.", k: "b" }
        ], cap: "Five common factors in simple English." } },
        { ask: { q: "Which factor is closest to what a swing trader does with charts?", options: ["Value", "Momentum", "Size"], answer: 1, explain: "Momentum is about stocks showing relative strength, which is close to relative-strength and trend ideas used in swing trading." } },
        { p: "This is **not** a fundamental-analysis course. The lesson is about the style: measurable rules, not one magic indicator." }
      ]
    },
    {
      title: "What institutions are trying to do",
      blocks: [
        { callout: { k: "b", t: "PUBLICLY DOCUMENTED FACT", d: "BlackRock publicly describes factor investing around factors such as momentum, quality, value, size and minimum volatility, and publishes research on how factor performance varies across market conditions. Some products rotate factor exposure as conditions change (blackrock.com/us/financial-professionals/investments/systematic-investing). BlackRock also states that factor exposure can detract from performance in some environments, possibly for long periods." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Factor portfolios usually hold many stocks, follow strict rules, are diversified, and are reviewed regularly. They are usually not short-term trading systems." } },
        { callout: { k: "r", t: "Do not misread", d: "Factor investing is not a short-term swing-trading recommendation. Do not assume any factor is currently attractive. Public information does not tell you what any fund holds today or will do next." } },
        { v: { table: { head: ["Factor", "A very simple retail check", "Risk to know"], rows: [["Momentum", "Stock beat its benchmark over a fixed lookback", "Can reverse sharply"], ["Quality", "Stable profits, manageable debt (defined metrics)", "May lag in some phases"], ["Value", "Cheap versus defined fundamentals", "Cheap can get cheaper"], ["Size", "Prefer or avoid small companies", "Small stocks can be illiquid"], ["Low volatility", "Smaller historical price swings", "Can lag in strong rallies"]] } } }
      ]
    },
    {
      title: "The learner-friendly filter funnel",
      blocks: [
        { p: "A beginner can use the *same spirit*: filter step by step, then review the chart." },
        { v: { steps: ["Liquid universe", "Market context", "Sector", "Relative strength / momentum", "Chart setup", "Risk and position size"], cap: "Each step removes weaker candidates." } },
        { p: "**Hypothetical Example.** 500 liquid stocks → 300 in a sector that beats the NIFTY 50 → 60 with strong relative strength → 12 with a clean chart base → 4 with acceptable risk/reward. The final decision is still Take or Skip." },
        { v: { bars: [{ l: "Start: liquid universe", v: 500, t: "500", k: "b" }, { l: "Strong sectors", v: 300, t: "300", k: "b" }, { l: "Relative strength", v: 60, t: "60", k: "a" }, { l: "Clean chart base", v: 12, t: "12", k: "a" }, { l: "Acceptable risk", v: 4, t: "4", k: "g" }], cap: "A funnel in numbers. (Hypothetical Example / Synthetic counts.)" } },
        { reveal: { label: "Show: Why is the funnel last step 'Risk'?", text: "Because a good-looking stock can still be a bad trade if the stop is too far, the gap risk is high or the position would be too large for your risk limit." } }
      ]
    },
    {
      title: "What a retail swing trader can learn",
      blocks: [
        { list: ["Use more than one measurable fact, not just one indicator.", "Write each filter as a rule you can test.", "Prefer liquid stocks.", "Do not double-count similar things (two momentum measures are one idea).", "Review your list on a schedule instead of reacting to news."] },
        { h: "What NOT to copy" },
        { list: ["Leverage", "Dozens of positions you cannot monitor", "Claims that one factor always works", "Fundamental data you do not understand"] },
        { v: { chart: "confluence-setup", cap: "Hypothetical Example — several independent things line up. Still needs a stop and a size." } },
        { ask: { q: "You use RSI, Stochastic and Williams %R together. Is that three independent signals?", options: ["Yes, three confirmations", "No, they all measure similar momentum", "Yes, because the names differ"], answer: 1, explain: "Similar tools often measure the same thing. Counting them separately gives false confidence." } }
      ]
    },
    {
      title: "Backtest and Take-or-Skip",
      blocks: [
        { steps: ["Pick two or three simple, measurable filters (for example relative strength and 50 EMA slope).", "Write the lookback and thresholds before testing.", "Build a shortlist on each test date using only past data.", "Apply one fixed set of entry, stop and exit rules.", "Compare shortlisted stocks with similar stocks that did not pass the filters.", "Record results in R and review after costs."] },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } },
        { takeskip: { v: { chart: "uptrend-52wk" }, facts: { Market: "NIFTY 50 uptrend", Sector: "Strong", Trend: "Near highs, tidy consolidation", Setup: "Momentum + base breakout", Entry: "₹1,000 (Hypothetical)", Stop: "₹950", Exit: "₹1,100", "Risk/Reward": "1:2" }, answer: "take", explain: "Filters and chart agree, and the stop is close. It meets the written rules. A loss would still be possible, and that is acceptable at 1R." } },
        { quiz: [
          { q: "Which is NOT a common factor named by public sources?", options: ["Momentum", "Quality", "Candlestick colour"], answer: 2, explain: "Candlestick colour is not a factor. The common ones are momentum, quality, value, size and low volatility." },
          { q: "Factor investing is usually…", options: ["A short-term day-trading tool", "A diversified, rules-based approach to many stocks", "A promise of returns"], answer: 1, explain: "It is typically rules-based and diversified, not a promise." },
          { q: "Why avoid double-counting indicators?", options: ["They look similar on the chart", "They may measure the same thing", "It is illegal"], answer: 1, explain: "Counting similar signals as separate evidence overstates confidence." }
        ] }
      ]
    }
  ]
});
