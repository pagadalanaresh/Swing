window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-05",
  part: "Bonus: How Large Institutions Trade",
  title: "Mean Reversion",
  order: 205,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea and chart",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Test whether unusually stretched prices tend to move back toward a predefined reference level." } },
        { v: { chart: "mean-reversion", lab: false, cap: "Hypothetical Example — price falls far below its 20 SMA. Two things then happen." } },
        { ask: { q: "After a big drop below the average, what always happens next?", options: ["Price always snaps back", "It can snap back OR keep falling", "Price stops moving"], answer: 1, explain: "Both can happen. This chart shows a snap-back (case A) and a continued collapse (case B). Oversold does not mean the price must rise." } },
        { callout: { k: "r", t: "Beginner warning", d: "Oversold does not mean the price must rise. A stock can look oversold and keep falling." } }
      ]
    },
    {
      title: "What institutions are trying to do",
      blocks: [
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Mean-reversion strategies assume prices can overshoot and later move back toward a reference. They differ from trend following, which assumes direction can persist. Both ideas are discussed in public finance research, and they often need strict risk limits." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "ABC Ltd. normally trades near ₹1,000. It falls to ₹880 in three weeks. A tester asks: in the past, when price was this far below the 20-day average, what happened next? Define 'this far' in writing BEFORE looking." } },
        { v: { table: { head: ["", "Trend following", "Mean reversion"], rows: [["Core belief", "Direction can persist", "Overshoots can fade"], ["Buys…", "Strength", "Weakness (stretched below average)"], ["Main danger", "Whipsaw in ranges", "Catching a falling stock that keeps falling"], ["Stop idea", "Below structure", "Below a clear invalidation point; position kept small"]] }, cap: "Two opposite ideas. Neither is 'best'." } },
        { p: "Do **not** teach 'RSI below 30 = buy'. RSI below 30 can stay low for a long time in a falling trend." }
      ]
    },
    {
      title: "Worked example: two outcomes",
      blocks: [
        { p: "**Hypothetical Example.** Two stocks both fall 15% below their 20-day average. Same rule, different result." },
        { v: { cards: [{ t: "A — reverted", d: "Price came back toward the average. +1.5R if exited at the average.", k: "g" }, { t: "B — kept falling", d: "Price never came back. Stop hit. −1R.", k: "r" }], cap: "Example / Synthetic Data. Both outcomes are possible." } },
        { v: { chart: "rsi-basics", cap: "RSI low is NOT an automatic buy signal. The tester must define 'stretched' and the stop first." } },
        { reveal: { label: "Show: What decides whether this strategy is any good?", text: "Only testing many occurrences with fixed rules. You need the average R, win rate, drawdown and losing streaks after costs. A few good-looking examples prove nothing." } }
      ]
    },
    {
      title: "What a retail swing trader can learn",
      blocks: [
        { list: ["Define 'extended' with numbers before you look (for example: close more than X% below the 20-day average).", "Check the broader trend. A stretched stock in a strong downtrend is risky.", "Use a hard stop and a small size.", "Plan the exit (for example: return to the average).", "Expect a lower win rate to be offset by size and discipline, or a higher win rate with occasional large losses. Test which one you have."] },
        { h: "What NOT to copy" },
        { list: ["Averaging down without a limit", "Using leverage to 'win it back'", "Treating RSI < 30 as an automatic buy", "Ignoring a broken support level"] },
        { ask: { q: "A stock keeps making lower lows and drops below support. A 'cheap' signal appears. What is the safe approach?", options: ["Buy more as it falls", "Skip: the structure says the sellers are in control", "Remove the stop"], answer: 1, explain: "Support broke and lower lows continue. Written rules would say skip. Adding more or removing the stop turns a small loss into a large one." } }
      ]
    },
    {
      title: "Backtest exercise",
      blocks: [
        { steps: ["Define 'extended' objectively (distance from the 20-day average in %).", "Define the entry trigger (for example: first close above the previous day's high).", "Define the stop and the exit.", "Test bullish, sideways and bearish periods separately.", "Record both reversion successes and continued collapses.", "Include costs and slippage.", "Keep an untouched period for an out-of-sample test."] },
        { v: { equity: [1.2, 1.1, -1, 1.0, 1.3, -1, 0.9, 1.1, -1, -1, 1.2, 0.8, -1, -3, 1.0], cap: "Example / Synthetic Data — notice the single −3R loss (a gap through the stop). Small wins can hide large losses." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Take or Skip, and quiz",
      blocks: [
        { takeskip: { v: { chart: "pullback-fail" }, facts: { Market: "NIFTY 50 weak", Sector: "Weak", Trend: "Lower highs and lower lows", Setup: "Stretched below 20 SMA, 'oversold' bounce idea", Entry: "₹1,000 (Hypothetical)", Stop: "₹950", Exit: "₹1,100" }, answer: "skip", explain: "Market, sector and trend all point down. A 'stretched' reading does not override a falling structure. Skip." } },
        { quiz: [
          { q: "Which statement is correct?", options: ["Oversold means price must rise", "Oversold prices can keep falling", "RSI under 30 is a guaranteed buy"], answer: 1, explain: "Oversold only describes a past move. It does not promise a bounce." },
          { q: "Mean reversion differs from trend following because it…", options: ["Assumes overshoots can fade", "Never uses stops", "Ignores risk"], answer: 0, explain: "It tests whether stretched prices move back toward a reference." },
          { q: "Before testing you must define 'extended'…", options: ["After seeing outcomes", "Objectively and before inspecting outcomes", "Never"], answer: 1, explain: "Defining it after seeing results is fitting the rules to the past." }
        ] }
      ]
    }
  ]
});
