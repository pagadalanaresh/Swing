window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-09",
  part: "Bonus: How Large Institutions Trade",
  title: "Diversification and Correlation",
  order: 209,
  time: "40–55 min",
  pages: [
    {
      title: "Simple idea: different tickers, same risk?",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Different ticker symbols do not always mean different risks. Stocks that move together are called **correlated**." } },
        { v: { chart: "index-vs-stock", lab: false, cap: "Hypothetical Example — when the market falls, many stocks fall with it." } },
        { ask: { q: "You hold HDFC Bank, ICICI Bank, Axis Bank, SBI and Kotak Mahindra Bank. How many independent sector bets is that, roughly?", options: ["Five", "About one — the banking sector", "Zero"], answer: 1, explain: "All five are banks. News about interest rates, credit quality or banking rules can move them together. Names are used here only to show concentration, not as advice or a view on any stock." } },
        { callout: { k: "g", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Portfolio managers study how holdings move together. They try to understand where one shock could hurt many positions at once." } }
      ]
    },
    {
      title: "Chart: concentrated vs spread",
      blocks: [
        { callout: { k: "a", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Hypothetical Example / Synthetic Data. Share of open risk by sector in two made-up portfolios." } },
        { v: { pair: [
          { bars: [{ l: "Banking / finance", v: 70, t: "70%", k: "r" }, { l: "IT", v: 10, t: "10%", k: "b" }, { l: "Auto", v: 10, t: "10%", k: "b" }, { l: "Pharma", v: 10, t: "10%", k: "b" }], cap: "Portfolio 1: concentrated" },
          { bars: [{ l: "Banking / finance", v: 20, t: "20%", k: "b" }, { l: "IT", v: 20, t: "20%", k: "b" }, { l: "Auto", v: 20, t: "20%", k: "b" }, { l: "Pharma", v: 20, t: "20%", k: "b" }, { l: "FMCG", v: 20, t: "20%", k: "b" }], cap: "Portfolio 2: spread across sectors" }
        ], cap: "Both portfolios have the same number of trades. Only one has a hidden concentration." } },
        { reveal: { label: "Show answer: which one is riskier in a banking shock?", text: "Portfolio 1. If banking falls sharply, 70% of its open risk is exposed to that one shock. Portfolio 2 has only 20% in banking. Remember: spread is not automatically safe. Any sector can fall. The goal is to **see** where your risk is concentrated." } },
        { callout: { k: "r", t: "WHAT NOT TO COPY", d: "Do not buy a stock only to 'diversify'. A weak chart in a new sector is still a weak chart." } }
      ]
    },
    {
      title: "Five ways to measure exposure",
      blocks: [
        { p: "Look at your open trades from five angles. A portfolio can look spread out from one angle and concentrated from another." },
        { v: { cards: [
          { t: "By stock", d: "How much risk is in each single name?", k: "b" },
          { t: "By sector", d: "How much is in banking, IT, auto, pharma?", k: "a" },
          { t: "By theme", d: "Do several stocks depend on the same story, like exports or rate cuts?", k: "v" },
          { t: "By market direction", d: "Are all trades long? A falling NIFTY 50 can hurt them all.", k: "r" },
          { t: "By volatility", d: "Do wild stocks make up most of your risk?", k: "g" }
        ], cap: "Check all five before you add the next trade." } },
        { ask: { q: "Your five trades are in five sectors. All are long. NIFTY 50 falls hard. Which exposure was ignored?", options: ["Stock exposure", "Market-direction exposure", "Sector exposure"], answer: 1, explain: "All trades are long, so one broad market fall can hit all of them. This is market-direction exposure. Different sectors helped only a little." } }
      ]
    },
    {
      title: "Backtest exercise",
      blocks: [
        { p: "Test a simple rule: **no more than two open trades in the same sector**." },
        { steps: ["Freeze the entry, stop and exit rules of one setup.", "Run the backtest twice on the same dates: once with no sector rule, once with the two-per-sector rule.", "Record sector for every trade.", "Compare max drawdown and longest losing streak in R.", "Count the good trades the rule skipped. Were they worth the extra risk?"] },
        { callout: { k: "a", t: "Be honest", d: "One test on one period does not prove a rule helps. Repeat in different market conditions and keep an untouched period for an out-of-sample test." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Take or Skip, and quiz",
      blocks: [
        { takeskip: {
          v: { chart: "pullback-healthy", cap: "Hypothetical Example — a valid pullback in ABC Bank Ltd." },
          facts: { Market: "NIFTY 50 in an uptrend", Sector: "NIFTY BANK strong", Setup: "Healthy pullback, low volume", "Open trades": "2 other banks already open", Rule: "Max 2 trades per sector", Entry: "₹1,000", Stop: "₹950", "Risk/Reward": "1:2" },
          answer: "skip",
          explain: "The chart is fine. The portfolio rule is not. Two banks are open and the limit is two per sector. A third bank would be another bet on the same sector. Skip it, or wait until one bank trade is closed."
        } },
        { quiz: [
          { q: "What does 'correlated' mean in simple words?", options: ["Prices tend to move together", "Prices never change", "Volume is high"], answer: 0, explain: "Correlated stocks often rise and fall at similar times. Holding many of them can feel like holding one big position." },
          { q: "Does a spread-out portfolio guarantee safety?", options: ["Yes, always", "No — it only helps you avoid hidden concentration", "Yes, if it has ten stocks"], answer: 1, explain: "Any market or sector can fall. Spreading out helps you see and limit one source of risk. It does not remove risk." },
          { q: "Which of these is a market-direction exposure check?", options: ["Are all my trades long?", "Is the stock liquid?", "What is the RSI?"], answer: 0, explain: "If every trade is long, a broad market drop can hit them together. Check direction as well as sector." },
          { q: "Why does the sample in this chapter name five banks?", options: ["To recommend them", "To show concentration with familiar names", "To predict prices"], answer: 1, explain: "The names show how one sector can dominate a portfolio. They are not advice and no prices or views are given." }
        ] }
      ]
    }
  ]
});
