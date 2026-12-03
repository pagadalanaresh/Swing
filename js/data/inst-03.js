window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-03",
  part: "Bonus: How Large Institutions Trade",
  title: "Relative Strength and Cross-Sectional Momentum",
  order: 203,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea and chart",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Compare stocks with their benchmark or peers. Focus your research on those that were stronger over a chosen period." } },
        { v: { bars: [{ l: "NIFTY 50 (index)", v: 4, t: "+4%", k: "b" }, { l: "Sector index", v: 8, t: "+8%", k: "a" }, { l: "ABC Ltd. (stock)", v: 15, t: "+15%", k: "g" }], cap: "ABC Ltd. beat its sector and the index in this hypothetical period. (Hypothetical returns over the same period. Example / Synthetic Data.)" } },
        { ask: { q: "Which line shows relative strength?", options: ["ABC +15% vs sector +8% vs NIFTY +4%", "RSI above 70", "A green candle"], answer: 0, explain: "Relative strength compares returns of a stock with a benchmark. RSI is a different tool that measures momentum inside one price series." } },
        { callout: { k: "r", t: "Do not mix these up", d: "Relative strength (comparison) is NOT the same as the RSI indicator." } }
      ]
    },
    {
      title: "What institutions are trying to do",
      blocks: [
        { callout: { k: "b", t: "PUBLICLY DOCUMENTED FACT", d: "Academic research separates time-series momentum (an asset versus its own past) from cross-sectional momentum (assets ranked against each other). AQR's public pages on managed futures reference the time-series version (funds.aqr.com/Insights/Strategies/Managed-Futures)." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Many systematic investors rank a large universe by a predefined measure and then apply risk and portfolio rules." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "For an Indian equity learner the same idea can look like this:" } },
        { v: { flow: ["NIFTY 50 trend", "Sector strength", "Stocks outperforming sector or index", "Healthy chart structure", "Setup", "Risk-controlled entry"], cap: "Market → Sector → Stock → Chart → Setup → Risk." } },
        { p: "The ranking is only a **shortlist**. You still check the chart, volume, support and risk." }
      ]
    },
    {
      title: "Hypothetical Indian-market example",
      blocks: [
        { p: "**Hypothetical Example.** Look at four bank stocks and NIFTY BANK over the same 60 trading days." },
        { v: { table: { head: ["Name", "60-day return", "Rank"], rows: [["NIFTY BANK (benchmark)", "+6%", "—"], ["Bank A Ltd.", "+14%", "1"], ["Bank B Ltd.", "+9%", "2"], ["Bank C Ltd.", "+5%", "3"], ["Bank D Ltd.", "−2%", "4"]] }, cap: "Example / Synthetic Data. Not real returns." } },
        { p: "Bank A and Bank B beat the benchmark. They go on the **watch list**. Banks C and D do not." },
        { v: { chart: "rs-compare", cap: "A stock that trends up faster than its index over the same period." } },
        { reveal: { label: "Show: Does Bank A deserve a trade?", text: "Not automatically. First check the chart: trend, structure, support, volume, and where the stop would go. Relative strength only tells you where to look." } }
      ]
    },
    {
      title: "What a retail swing trader can learn",
      blocks: [
        { list: ["Fix the lookback (for example 60 trading days) BEFORE testing.", "Fix the benchmark (NIFTY 50, NIFTY BANK or NIFTY IT).", "Rank without looking ahead.", "Review the chart and risk for each top-ranked name.", "Do not chase a stock that already made a huge vertical move."] },
        { h: "What NOT to copy" },
        { list: ["Long/short portfolios with leverage", "Trading hundreds of names at once", "Changing the lookback after seeing results"] },
        { ask: { q: "A stock is up 30% in 10 days and ranks #1. What should you do?", options: ["Buy at once", "Check chart structure and risk. It may be an extended chase", "Ignore ranking forever"], answer: 1, explain: "Ranking is only a shortlist. A vertical move can be late, with a wide stop distance and poor risk/reward." } }
      ]
    },
    {
      title: "Backtest exercise",
      blocks: [
        { steps: ["Define the ranking lookback (example: 60 days).", "Define the benchmark.", "On each test date, rank the universe using only data up to that date.", "Take the top group and a similar weaker group.", "Apply the SAME entry, stop and exit rules to both groups.", "Record results in R.", "Compare groups. Do not assume the stronger group must win."] },
        { v: { bars: [{ l: "Stronger group — average R", v: 0.3, t: "+0.30R", k: "g" }, { l: "Weaker group — average R", v: 0.1, t: "+0.10R", k: "a" }], cap: "A demonstration of how you would compare groups. These are NOT real results. (Example / Synthetic Data — illustration only.)" } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Take or Skip, and quiz",
      blocks: [
        { takeskip: { v: { chart: "base-breakout" }, facts: { Market: "NIFTY 50 uptrend", Sector: "Outperforming NIFTY", Trend: "Stock leads its sector (relative strength)", Setup: "Breakout from a base on volume", Entry: "₹1,000 (Hypothetical)", Stop: "₹950", Exit: "₹1,100", "Risk/Reward": "1:2" }, answer: "take", explain: "Market, sector and stock agree. Structure is clean and the stop is close. It meets the written rules. It can still lose, and that loss would be −1R." } },
        { quiz: [
          { q: "Relative strength compares…", options: ["A stock with a benchmark or peers", "Volume with price", "Two moving averages"], answer: 0, explain: "It compares returns over a period. It is not the RSI indicator." },
          { q: "Why fix the lookback before testing?", options: ["To avoid fitting it to results", "To make it longer", "No reason"], answer: 0, explain: "Changing it after seeing results leads to overfitting." },
          { q: "Which benchmark suits an IT stock?", options: ["NIFTY BANK", "NIFTY IT", "A random index"], answer: 1, explain: "Compare a stock with the benchmark that matches its sector." }
        ] }
      ]
    }
  ]
});
