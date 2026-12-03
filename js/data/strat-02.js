window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "strat-02",
  part: "Bonus: Strategy Playbook",
  title: "Strategy 2 — 20/50 EMA Trend Pullback",
  order: 102,
  time: "60–90 min",
  pages: [
    {
      title: "What are we looking for?",
      blocks: [
        { p: "**The simple idea:** both the 20 EMA and the 50 EMA slope up, and price is above them. Price pulls back into the area between the two averages, near support, without breaking the trend structure. We look for a defined sign that buyers are back." },
        { v: { chart: "ma-aligned", lab: false, cap: "Hypothetical Example — ABC Ltd. Price above a rising 20 EMA, which is above a rising 50 EMA. Look at the order of the lines first." } },
        { ask: { q: "What does this order of lines tell you? (price on top, then 20 EMA, then 50 EMA, all rising)", options: ["Buyers have been in control for a while", "Sellers are in control", "The market is sideways"], answer: 0, explain: "Price > 20 EMA > 50 EMA with both lines rising is a clean uptrend alignment. It does not predict the next candle, but it is the kind of background this strategy needs." } },
        { h: "How is this different from Strategy 1?" },
        { list: ["It cares about BOTH averages sloping up, not only the 50 EMA.", "The pullback may go deeper, into the zone between the 20 and the 50 EMA.", "A nearby support or old breakout area adds a second reason to look."] },
        { h: "Suitable market condition" },
        { p: "Trending markets. When the 20 and 50 EMA are tangled together, the strategy has no clean trend to join. Skip those periods." },
        { callout: { k: "a", t: "No ranking", d: "This strategy is not better or worse than the others. Different strategies fit different markets. Only your own honest testing can tell you how these exact rules behaved." } }
      ]
    },
    {
      title: "Stock selection and the screener",
      blocks: [
        { h: "Stock-selection conditions" },
        { list: ["Close above the 20 EMA before the pullback started.", "20 EMA above 50 EMA, and both slope up.", "Pullback stays above the last swing low (structure intact).", "Support or a former breakout area sits near the 20–50 EMA zone.", "Enough liquidity."] },
        { code: "// Pseudo-code — platform syntax can change. Verify on your platform.\nEMA(20) > EMA(50)\nAND EMA(20) today > EMA(20) 5 days ago\nAND EMA(50) today > EMA(50) 10 days ago\nAND Low <= EMA(20) × 1.02           // price reached the zone\nAND Close >= EMA(50)                  // but did not close under the slow average\nAND 20-day average volume × Close > your minimum traded value" },
        { h: "Why does each condition exist?" },
        { kv: { "EMA(20) > EMA(50)": "Fast average above slow means the recent trend is up.", "Both averages rising": "A flat average often means a range. Rising averages show a real slope.", "Low <= EMA(20) × 1.02": "Finds stocks that came back to the zone. 2% is an example. Freeze your number before testing.", "Close >= EMA(50)": "A close under the 50 EMA is the first sign that the pullback is turning into something deeper.", "Traded value filter": "Keeps slippage lower." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. The screener cannot see support, structure or the market." } }
      ]
    },
    {
      title: "Two good charts and one bad chart",
      blocks: [
        { v: { pair: [{ chart: "s-ema20-good" }, { chart: "pullback-healthy" }], cap: "Two Hypothetical Examples of good pullbacks. Left: pullback holds near the EMAs and price resumes. Right: low-volume pullback, trend resumes." } },
        { list: ["✓ Good 1: the pullback respects the 50 EMA and the last swing low.", "✓ Good 2: volume dries up while price drifts down, then trend resumes.", "✓ Both: a clear confirmation candle appears before entry."] },
        { v: { chart: "ma-tangled", cap: "Hypothetical Example — BAD: the 20 and 50 EMA are tangled. There is no clean trend. Skip." } },
        { ask: { q: "Why is the chart above a bad candidate?", options: ["The averages are tangled and flat, so there is no trend to join", "It has too many candles", "Volume is too low"], answer: 0, explain: "The strategy needs rising averages in a clean order. A tangle means sideways, noisy price. Touches of either line mean little." } }
      ]
    },
    {
      title: "Failed trade and trade to skip",
      blocks: [
        { h: "A valid setup that lost" },
        { v: { chart: "pullback-fail", cap: "Hypothetical Example — XYZ Ltd. All rules were met. The bounce failed." } },
        { p: "Price was above both rising averages. It pulled back into the zone, held support, and a confirming candle closed above the prior high. The entry was taken. Two days later price made a lower high and fell through the stop. **Loss: −1R.** The process was right. The result was a loss." },
        { reveal: { label: "Show: what should be written in the journal?", text: "Entry, stop, exit, −1R, costs, screenshots. Rule violation: No. Lesson: even clean setups lose. Do not remove the support rule or add new indicators because of this one trade." } },
        { h: "A trade to skip" },
        { v: { chart: "s-ema20-deep", cap: "Hypothetical Example — the pullback is too deep. Price closed under the 50 EMA and broke the last higher low." } },
        { p: "This stock was a good candidate last week. Now price is below the 50 EMA and the last higher low is broken. **Skip.** A rule-based trader does not hold on to a setup that no longer exists." }
      ]
    },
    {
      title: "Entry, stop, size, exit",
      blocks: [
        { v: { trade: { name: "ABC Ltd.", entry: 1200, stop: 1140, target: 1320, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — risk 1% of ₹5,00,000 = ₹5,000. Risk ₹60 per share. Quantity ₹5,000 ÷ ₹60 = 83 (rounded down). Position value ₹99,600." } },
        { steps: ["**Entry (example):** price has pulled back into the 20–50 EMA zone near support. Enter when a candle closes above the previous day's high.", "**Stop:** below the pullback low AND below the 50 EMA zone. Pick one wording and freeze it.", "**Position size:** accepted risk ÷ risk per share = ₹5,000 ÷ ₹60 = 83 shares.", "**Exit (example):** 2R target (₹1,320) or a close below the 50 EMA.", "**Management:** raise the stop only under new higher lows. Do not hold through bad news just because the chart looks good."] },
        { v: { chart: "trade-stop-structural", cap: "Stop placed under the last swing low: the place where the idea is proven wrong." } },
        { callout: { k: "a", t: "Costs, slippage, gaps", d: "A stock can open below your stop after bad news. Then the loss is larger than 1R. Put costs and gap risk into your test." } },
        { widget: "possize" }
      ]
    },
    {
      title: "How to backtest it: rules and process",
      blocks: [
        { p: "**The question:** If I had followed these exact rules in the past, what would have happened? Let us test whether these exact rules showed a useful historical edge." },
        { h: "Strategy Rule Card — v1 (freeze before testing)" },
        { kv: { "Universe": "20–30 liquid NSE stocks named in advance", "Timeframe": "Daily", "Market filter": "NIFTY 50 above its 50 EMA (example)", "Setup": "20 EMA > 50 EMA; both rising; price above 20 EMA before pullback; structure intact", "Pullback zone": "Low reaches within 2% of the 20 EMA; close not below 50 EMA", "Entry": "Close above previous day's high", "Stop": "Below the pullback low", "Exit": "2R or close below 50 EMA", "Max holding": "25 sessions", "Costs": "0.05R per trade (example)" } },
        { h: "What invalidates the trade?" },
        { list: ["A close below the 50 EMA before entry.", "A close below the last higher low.", "Stop hit after entry.", "Any change of rule after seeing a result means a new version (v2)."] },
        { h: "Avoid look-ahead bias" },
        { steps: ["Pick an old date and hide future candles with chart replay.", "Check the rules using only candles up to that day.", "Write entry, stop, target and quantity first.", "Reveal one bar at a time.", "Apply the exit rule exactly. No 'I would have sold here'.", "Record the trade even if it loses."] }
      ]
    },
    {
      title: "How to backtest it: record and calculate",
      blocks: [
        { h: "How many examples?" },
        { list: ["First 20 trades: check that your rules and journal work.", "Then at least 100 setups where practical.", "Compare trending markets with sideways markets. The strategy may behave very differently."] },
        { h: "What to track for this strategy" },
        { v: { table: { head: ["Field", "What to write"], rows: [["Price vs 20 and 50 EMA", "Above / between / below"], ["Slope of 20 and 50 EMA", "Rising / flat"], ["Structure before pullback", "HH/HL clear or not"], ["Pullback location", "Near 20 / between / near 50 / at support"], ["Entry trigger", "Exact rule used"], ["Initial stop", "Price and distance"], ["Market regime", "Trending / sideways"], ["Final result in R", "After costs"], ["Rule violation?", "Yes / No"], ["Screenshots and notes", "Before and after"]] }, cap: "Compare trending-market trades with sideways-market trades." } },
        { kv: { "Win rate": "Winners ÷ total trades × 100", "Average winner / loser (R)": "Average R of winners / average absolute R of losers", "Expectancy": "(Win rate × avg win) − (loss rate × avg loss)", "Profit factor": "Gross profit ÷ gross loss", "Max drawdown": "Largest peak-to-trough fall in the equity curve (R)", "Longest losing streak": "Most losses in a row", "Costs and slippage": "Subtract from every trade before computing R" } },
        { p: "**Worked example (Hypothetical):** 100 trades, 45 winners at +2R, 55 losers at −1R → expectancy (0.45 × 2) − (0.55 × 1) = **+0.35R**." },
        { callout: { k: "b", t: "In-sample vs out-of-sample", d: "Build and freeze rules on one period (in-sample). Then test untouched data (out-of-sample). Do not prepare for the exam after seeing the answer sheet. Good history does not guarantee future profits." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Result analysis",
      blocks: [
        { v: { equity: [1.5, -1, 2, -1, 1.2, 2.4, -1, -1, 1.8, -1, 2.6, -1, -1, 1.6, -1, 2, -1, -1, 3, -1, 1.3, -1, 2.2, -1, -1, 1.7, -1, 2.5, -1, 1], cap: "Example / Synthetic Data — 30 made-up trades. NOT a real result and NOT a comparison with other strategies." } },
        { kv: { "Trades": "30 (14 winners, 16 losers)", "Win rate": "46.7%", "Average winner": "+1.91R", "Average loser": "−1.00R", "Expectancy": "+0.36R per trade", "Profit factor": "1.68 (26.8R ÷ 16R)", "Max drawdown": "−2.0R", "Longest losing streak": "2", "After costs (0.05R per trade)": "Net +9.3R, expectancy +0.31R" } },
        { reveal: { label: "What can we NOT say from this table?", text: "We cannot say the strategy works. 30 trades is small, there is no out-of-sample test, and the market type was not separated. The honest next step is more trades, separate results for trending and sideways markets, and a test on untouched data." } },
        { takeskip: { v: { chart: "s-ema20-deep" }, facts: { "Market": "NIFTY 50 weakening, closes below its 50 EMA (hypothetical)", "Sector": "Neutral", "Trend": "Price closed below the 50 EMA; last higher low broken", "Setup": "Bounce attempt from the 50 EMA", "Entry": "₹1,000", "Stop": "₹930", "Exit": "₹1,040 (next resistance)", "Risk/Reward": "1:0.57" }, answer: "skip", explain: "The structure is damaged, the market is weak and the reward is smaller than the risk. Several rules are broken. Skip." } }
      ]
    },
    {
      title: "Checklist card and quiz",
      blocks: [
        { h: "Printable strategy card — 20/50 EMA Trend Pullback" },
        { checklist: ["MARKET: Broad market condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: 20 EMA > 50 EMA and both rising", "STOCK: Structure intact (no break of last higher low)", "SETUP: Pullback is in the 20–50 EMA zone near support", "SETUP: Confirmation rule met", "RISK: Stop and risk per share calculated", "RISK: Quantity calculated; position value affordable", "RISK: Exit defined; gap/event risk considered", "DECISION: TAKE or SKIP"] },
        { h: "Common mistakes" },
        { list: ["Using it when the EMAs are tangled.", "Ignoring a close below the 50 EMA.", "Skipping the confirmation rule.", "Changing the zone after each loss.", "Counting two similar averages as two separate reasons."] },
        { quiz: [
          { q: "Which background fits this strategy best?", options: ["20 EMA and 50 EMA tangled and flat", "Price above a rising 20 EMA which is above a rising 50 EMA", "Price far below the 50 EMA"], answer: 1, explain: "Clean alignment with rising averages is the base condition." },
          { q: "Entry ₹1,200, stop ₹1,140, risk budget ₹5,000. How many shares?", options: ["83", "100", "60"], answer: 0, explain: "₹5,000 ÷ ₹60 = 83.33, rounded down to 83 shares." },
          { q: "Price closes below the 50 EMA before your entry. What now?", options: ["Enter anyway, it is cheaper", "Skip: the setup no longer exists", "Move the stop lower"], answer: 1, explain: "The rule said a close under the 50 EMA invalidates the setup. Follow it." },
          { q: "Why separate trending and sideways markets in the backtest?", options: ["Because the strategy may behave differently in each", "To make the result look better", "It does not matter"], answer: 0, explain: "A strategy that needs trends can lose in ranges. Splitting the results shows where it fits." }
        ] }
      ]
    }
  ]
});
