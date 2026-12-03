window.BOOK = window.BOOK || { days: {}, chapters: [], checkpoints: {}, screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-07",
  part: "Bonus: How Large Institutions Trade",
  title: "Volatility-Based Position Sizing",
  order: 207,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea and chart",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "A more volatile position usually needs a smaller quantity if you want planned account risk to stay comparable." } },
        { p: "Stock A moves about 1% a day. Stock B moves about 4% a day. Putting ₹1 lakh in each does **not** mean the same price risk." },
        { v: { pair: [{ chart: "atr-calm", cap: "Calm stock: small daily ranges, low ATR" }, { chart: "atr-wild", cap: "Wild stock: big daily ranges, high ATR" }], cap: "Hypothetical Example — same time period, very different volatility." } },
        { ask: { q: "Which stock needs a smaller quantity for the same rupee risk?", options: ["The calm stock", "The wild stock", "Both the same"], answer: 1, explain: "A wild stock needs a wider stop, so risk per share is bigger. A bigger risk per share means fewer shares for the same planned risk." } }
      ]
    },
    {
      title: "What institutions are trying to do",
      blocks: [
        { callout: { k: "b", t: "PUBLICLY DOCUMENTED FACT", d: "AQR's public pages describe constant-volatility or risk-based position sizing for trend strategies, reducing positions when risk rises (funds.aqr.com/Insights/Strategies/Managed-Futures). Man Group says its models size positions with risk control in mind (man.com/capabilities/trend-following)." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Professional teams often think about how much portfolio risk each position adds, instead of giving every position the same rupee or dollar amount." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "ATR (Average True Range) is a simple retail volatility measure. It helps you place a stop and size a position. It does **not** reproduce any institutional risk model." } },
        { p: "Public information does not give any firm's exact sizing formula. Do not guess it." }
      ]
    },
    {
      title: "Worked example: same risk, different quantity",
      blocks: [
        { p: "**Hypothetical Example.** Educational risk budget: ₹6,000 per trade. Both stocks trade at ₹1,000." },
        { v: { pair: [{ trade: { name: "Stock A", entry: 1000, stop: 960, target: 1080, capital: 600000, riskPct: 1 }, cap: "Risk ₹40 per share" }, { trade: { name: "Stock B", entry: 1000, stop: 880, target: 1240, capital: 600000, riskPct: 1 }, cap: "Risk ₹120 per share" }] } },
        { v: { table: { head: ["", "Stock A", "Stock B"], rows: [["Entry", "₹1,000", "₹1,000"], ["Stop", "₹960", "₹880"], ["Risk per share", "₹40", "₹120"], ["Risk budget", "₹6,000", "₹6,000"], ["Quantity", "6,000 ÷ 40 = 150", "6,000 ÷ 120 = 50"], ["Position value", "₹1,50,000", "₹50,000"]] }, cap: "Same planned risk. Very different quantity and position value." } },
        { v: { table: { head: ["Equal ₹1,00,000 in each", "Quantity", "Risk if stop hits"], rows: [["Stock A (risk ₹40)", "100 shares", "₹4,000"], ["Stock B (risk ₹120)", "100 shares", "₹12,000"]] }, cap: "Equal rupees did not give equal risk. B risks three times more." } }
      ]
    },
    {
      title: "Try it and connect to ATR",
      blocks: [
        { widget: "possize" },
        { v: { chart: "stop-atr", cap: "Hypothetical Example — ATR stops at 1, 1.5 and 2 ATR. Wider stop = more risk per share = fewer shares." } },
        { reveal: { label: "Show: Does a 2 ATR stop mean you should always use 2 ATR?", text: "No. There is no universal setting. Choose a stop where the idea is wrong, check that it is not inside normal noise, and then size the quantity from it." } },
        { ask: { q: "Capital ₹5,00,000, risk 1%, entry ₹800, stop ₹760. What quantity?", options: ["125 shares", "62 shares", "250 shares"], answer: 0, explain: "Risk = ₹5,000. Risk per share = ₹40. Quantity = 5,000 ÷ 40 = 125 shares. Position value = ₹1,00,000, which fits the capital." } }
      ]
    },
    {
      title: "Backtest and Take-or-Skip",
      blocks: [
        { h: "What a retail swing trader can learn" },
        { list: ["Size every trade from risk per share, not from rupees.", "Volatile stocks get smaller quantities.", "A wider stop is not free. It lowers the quantity or the reward you can aim for.", "Check that position value fits your capital."] },
        { h: "What NOT to copy" },
        { list: ["Leverage to restore size", "Skipping the stop to keep a big quantity", "Treating ATR as an institutional model"] },
        { steps: ["Test the same entry rules with fixed-rupee sizing and with risk-based sizing.", "Record results in R and in rupees.", "Compare drawdown and the worst losing streak.", "Include costs and slippage."] },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } },
        { takeskip: { v: { chart: "gap-risk" }, facts: { Market: "NIFTY 50 uptrend", Sector: "Neutral", Trend: "Uptrend", Setup: "Pullback entry ₹1,000 (Hypothetical)", Stop: "₹950", Exit: "₹1,100", Event: "Results announcement tonight" }, answer: "skip", explain: "A results event creates gap risk. Price can open below the stop, so the loss can be larger than planned. A careful rule set would skip or reduce size." } },
        { quiz: [
          { q: "Equal rupee amounts in two stocks give…", options: ["Equal risk", "Not necessarily equal risk", "No risk"], answer: 1, explain: "Risk depends on how far the stop is from entry, which relates to volatility." },
          { q: "Entry ₹500, stop ₹470, risk budget ₹3,000. Quantity?", options: ["60", "100", "30"], answer: 1, explain: "Risk per share ₹30. 3,000 ÷ 30 = 100 shares." },
          { q: "ATR in this book is…", options: ["A simple volatility tool", "An institutional risk model", "A buy signal"], answer: 0, explain: "ATR measures average daily range. It is a simple tool and not an institutional model." }
        ] }
      ]
    }
  ]
});
