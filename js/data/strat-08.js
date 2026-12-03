window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
(function () {
  var JOURNAL = { head: ["Column", "What to write"], rows: [
    ["Trade ID", "A unique number"], ["Date", "Setup date and entry date"], ["Symbol", "The stock"], ["Strategy + version", "Name and v1, v2…"],
    ["Market regime", "Bullish, sideways or bearish"], ["Sector condition", "Strong, neutral or weak"], ["Entry / Stop / Target", "Planned and actual prices"],
    ["Quantity", "From your position-size rule"], ["Exit", "Simulated exit price and reason"], ["Costs + slippage", "Brokerage, taxes, fill gap"],
    ["Result in R", "Net result ÷ initial risk"], ["MFE / MAE", "Best and worst point during the trade"], ["Holding days", "Sessions held"],
    ["Rule violation", "Yes or No"], ["Screenshot", "Before and after"], ["Notes", "One lesson from the trade"]] };
  function bt(c) {
    return { title: "How to Backtest This Strategy", blocks: [
      { callout: { k: "b", t: "The question we are answering", d: "If I had followed these exact rules in the past, what would have happened? Let us test whether these exact rules showed a useful historical edge. Do not say a strategy works until you have evidence." } },
      { h: "Step 1 — Freeze the rules (Strategy Rule Card)" },
      { p: "Write every rule BEFORE you look at old charts. If you change a rule after seeing a win or a loss, save it as **v2** and start a new test. Never edit v1." },
      { kv: c.rules },
      { h: "Step 2 — Which stocks? Which timeframe?" },
      { p: c.universe }, { p: c.timeframe },
      { h: "Step 3 — Entry, stop, exit and what invalidates the trade" },
      { list: c.trade },
      { h: "Step 4 — Avoid look-ahead bias" },
      { steps: ["Go back to an older date on the chart.", "Hide the future candles (use a chart-replay tool if you have one).", "Decide using only what was visible that day.", "Write entry, stop, target and quantity BEFORE you reveal the next candle.", "Advance one bar at a time.", "Apply the exit rule exactly as written.", "Record the result in R. Record losers too.", "Never delete a trade you do not like."] },
      { h: "Step 5 — How many examples?" },
      { list: ["Start with **20 trades**. This only proves that your rules and journal are usable.", "Then test **at least 100 setups** where practical.", "Spread them over strong uptrends, sideways markets, bearish markets, high volatility and low volatility. Do not pick only the good years.", "100 trades is a learning benchmark. It is not proof."] },
      { h: "Step 6 — Record every valid setup" },
      { v: { table: JOURNAL, cap: "Backtest journal columns. The Backtest Journal tool has these fields." } },
      { h: "Strategy-specific items to track" },
      { list: c.track },
      { h: "Step 7 — Calculate the results" },
      { kv: { "R multiple": "(Exit − Entry) ÷ (Entry − Stop) for a long trade, after costs", "Win rate": "Winning trades ÷ total trades × 100", "Average winner": "Average R of the winning trades", "Average loser": "Average R of the losing trades, shown as a positive number", "Expectancy": "(win rate × average win) − (loss rate × average loss)", "Profit factor": "Gross profit ÷ gross loss", "Maximum drawdown": "Biggest fall from an equity peak to the next low, in R", "Longest losing streak": "Most losing trades in a row", "Costs and slippage": "Subtract brokerage, taxes and the gap between your planned price and your fill from every trade BEFORE you calculate R" } },
      { p: "**Tiny worked example.** Entry ₹100, stop ₹95, so risk is ₹5 a share. Costs and slippage are ₹0.40 a share. A winner that exits at ₹110 earns (₹10 − ₹0.40) ÷ ₹5 = **+1.92R**. A loser that exits at ₹95 loses (₹5 + ₹0.40) ÷ ₹5 = **−1.08R**. Costs make every trade a little worse." },
      { h: "Step 8 — In-sample vs out-of-sample" },
      { callout: { k: "a", t: "Do not prepare for the exam after seeing the answer sheet", d: "In-sample: the older period where you build and freeze the rules. Out-of-sample: a newer period you have NOT looked at. Test the frozen rules on it once and compare. Good history does not guarantee future profit." } },
      { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
    ] };
  }
  function res(c) {
    return { title: "Result analysis", blocks: [
      { callout: { k: "a", t: "Example / Synthetic Data", d: "These 30 trades are made up to teach the maths. They are not real results and do not show that the strategy works." } },
      { v: { equity: c.R, cap: "Example / Synthetic Data — equity curve in R for 30 trades. Red shade is drawdown." } },
      { kv: c.metrics },
      { p: c.explain },
      { v: { bars: c.bars, cap: "Example / Synthetic Data — expectancy in R by group." } },
      { callout: { k: "r", t: "What the numbers do not tell you", d: "They do not predict the next 30 trades. A small sample can look good by luck. Costs, slippage and gaps can make real results worse. Always test on more trades and on untouched data." } },
      { takeskip: c.ts },
      { ask: c.ask }
    ] };
  }

  BOOK.chapters.push({
    id: "strat-08", part: "Bonus: Strategy Playbook", title: "Strategy 8 — 52-Week High Momentum Setup", order: 108, time: "60–90 min",
    pages: [
      { title: "What are we looking for?", blocks: [
        { h: "The simple idea" },
        { p: "A stock near its **52-week high** is not automatically too expensive. It may simply be a strong stock that many buyers want. We look for a strong trend, a tidy pause near the high, and a clean push through it." },
        { v: { chart: "uptrend-52wk", cap: "Hypothetical Example — ABC Ltd. paused below its old 52-week high, then closed above it on a volume jump." } },
        { ask: { q: "A stock is 3% below its 52-week high after a tight, quiet pause. Is it 'too expensive to look at'?", options: ["Yes, never look at stocks near highs", "No. Price level alone does not say much. Check trend, base, volume and risk", "Yes, because it must fall soon"], answer: 1, explain: "A high price is not a signal to avoid or to buy. A stock near its high has no old buyers 'trapped' above it, but it can still fail. Judge the structure and the risk, not the number." } },
        { h: "Why it might make sense" },
        { list: ["Holders from lower prices are in profit. They may not rush to sell.", "Above the old high there is no recent heavy selling area on the chart.", "Strong stocks tend to attract attention. Test whether that helped in the past."] },
        { h: "Suitable market condition" },
        { p: "Test it when NIFTY 50 is near its own highs or trending up. In a weak market, new highs in single stocks often fail more quickly. Measure this. Do not assume it." },
        { h: "Stock-selection conditions" },
        { list: ["Strong trend: above a rising 50 EMA.", "Price within 5% of the 52-week high.", "A healthy pause: tight candles for 2+ weeks.", "Stronger than NIFTY 50 over your chosen lookback.", "Liquid stock with normal-or-better volume."] },
        { callout: { k: "r", t: "Danger: chasing a vertical move", d: "A stock that jumped 30% in a week is a different case from a tidy base. Late buyers face big risk per share." } }
      ] },
      { title: "Screener", blocks: [
        { h: "Screener logic (pseudo-code)" },
        { code: "Close >= 0.95 × highest High of the last 252 days\nAND Close > 50 EMA AND 20 EMA > 50 EMA\nAND (highest High - lowest Low of the last 10 days) / Close < 8%\nAND (stock 60-day return) - (NIFTY 50 60-day return) > 0\nAND 20-day average traded value > my minimum" },
        { callout: { k: "a", t: "Pseudo-code only", d: "252 sessions is a common approximation of a year. Platform syntax changes. Check current TradingView and Chartink documentation. The 5% and 8% numbers are examples to freeze and test." } },
        { h: "Why each condition exists" },
        { kv: { "Close within 5% of 52-week high": "Finds stocks that are close to a new high.", "Close > 50 EMA and 20 EMA > 50 EMA": "Keeps you in strong trends only.", "10-day range under 8%": "Looks for a tight pause, not a wild one.", "Beating NIFTY 50": "Adds relative strength. Strong stocks lead.", "Traded value minimum": "Avoids stocks that are hard to buy and sell." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. Some will be vertical spikes, not pauses." } },
        { h: "Manual checks" },
        { list: ["Is the pause orderly, or did the stock just spike?", "How far is the stop? Is the risk per share small enough?", "Is the sector helping?", "Are results due soon? Gaps can jump over stops."] }
      ] },
      { title: "Good chart vs bad chart", blocks: [
        { v: { pair: [{ chart: "uptrend-52wk" }, { chart: "fomo-chase" }], cap: "Left: tidy pause then new high on volume. Right: vertical move, late entry. Hypothetical examples." } },
        { list: ["✓ Good: strong trend, tight pause, breakout through the high with volume, small stop distance.", "✕ Bad: vertical move, no base, entry far above any logical stop, high risk per share."] },
        { v: { chart: "challenge-breakout", ans: true, cap: "Press Show answer after you decide." } },
        { ask: { q: "This stock is breaking out near its high. What would you check before buying?", options: ["Only the news", "Trend, base tightness, volume, stop distance and risk/reward", "Whether the price is a round number"], answer: 1, explain: "A new high is only a starting point. A tight base, volume and a small stop distance decide whether the trade is worth the risk." } }
      ] },
      { title: "Failed trade and trade to skip", blocks: [
        { h: "A valid setup that failed" },
        { v: { chart: "failed-breakout-stop", cap: "Hypothetical Example — ABC Ltd. made a new high on volume, then reversed. The stop was hit for −1R." } },
        { p: "Every rule was met. The market then turned, and price fell back through the base. The trader exited at the stop. The plan worked as designed." },
        { reveal: { label: "What would make this a mistake?", text: "Moving the stop down, adding more shares to 'average', or ignoring the exit. A loss of 1R that follows the plan is normal." } },
        { h: "A trade to skip" },
        { v: { chart: "fomo-chase", cap: "Hypothetical Example — XYZ Ltd. up about 30% in six sessions. It is near a 52-week high." } },
        { reveal: { label: "Why skip?", text: "There is no base. A logical stop would be very far below the entry. If you put the stop close, normal noise will hit it. Wait for a new pause." } }
      ] },
      { title: "Entry, stop, position size, exit, management", blocks: [
        { h: "Written rules (example for testing)" },
        { kv: { "Entry": "Next day above the high of the day that closed above the 52-week high (and above the base high).", "Stop": "Below the low of the tight pause.", "Exit": "2R target, the stop, or a close below the 20 EMA after +1R. Test them separately.", "Skip rule": "Skip if entry is more than 4% above the pause high." } },
        { v: { trade: { name: "ABC Ltd.", entry: 1244, stop: 1196, target: 1340, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — 52-week high ₹1,240, pause low ₹1,205. Entry ₹1,244, stop ₹1,196 (risk ₹48), 2R target ₹1,340." } },
        { p: "Risk = 1% of ₹5,00,000 = ₹5,000. Quantity = ₹5,000 ÷ ₹48 = 104 shares (rounded down). Position value = 104 × ₹1,244 = ₹1,29,376." },
        { widget: "possize" },
        { h: "What chasing does to the numbers" },
        { v: { table: { head: ["Entry", "Stop", "Risk per share", "Quantity (₹5,000 risk)", "Stop distance"], rows: [["₹1,244 (after tidy pause)", "₹1,196", "₹48", "104", "3.9%"], ["₹1,420 (after 30% spike)", "₹1,196", "₹224", "22", "15.8%"]] }, cap: "A far entry makes the stop far or the position tiny. Neither is good." } },
        { h: "Management options to test" },
        { list: ["Hold the stop until the target or stop.", "After +1R, trail under the 20 EMA or under higher swing lows.", "Be careful before results. A gap can pass through your stop."] },
        { callout: { k: "a", t: "Real-life friction", d: "Stocks at new highs can move fast. Slippage and costs matter more when the move is quick." } }
      ] },
      bt({
        rules: { "Stock universe": "40–60 liquid NSE stocks, list fixed before testing", "Market filter": "NIFTY 50 above its 50 EMA (test with and without)", "Timeframe": "Daily candles", "Setup": "Within 5% of the 252-session high, 10-day range under 8%, above rising 50 EMA", "Relative strength": "60-session return minus NIFTY 50 return, above zero. Frozen.", "Entry trigger": "Next day above the breakout day's high", "Stop": "Below the pause low", "Skip rule": "Entry more than 4% above pause high", "Position size": "1% of capital ÷ risk per share", "Exit": "2R target, stop, or 20 sessions", "Costs": "Brokerage + taxes + 0.1% slippage" },
        universe: "**Which stocks?** 40–60 liquid NSE stocks. Use the list that existed on the test date. Do not pick only famous winners.",
        timeframe: "**Which timeframe?** Daily candles. The 52-week high uses about 252 sessions of data, so you need more than a year of history for each test date.",
        trade: ["**Entry:** next session above the breakout day's high.", "**Stop:** below the low of the tight pause.", "**Exit:** 2R target, the stop, or 20 sessions.", "**Invalidated if:** the close falls back below the pause high before entry, or the entry is more than 4% above the pause high."],
        track: ["Distance from the 52-week high before entry (in %)", "Trend: above the rising 50 EMA?", "Length of the consolidation", "Relative strength vs NIFTY 50", "Volume on the breakout day", "Entry, stop and result in R", "Split results: clean consolidations near the high vs large vertical moves that are already extended"]
      }),
      res({
        R: [-1, -1, 2.4, -1, 3.6, -1, -1, 2, -1, -1, -1, 4.2, -1, 1.8, -1, -1, 2.8, -1, -1, 2.2, -1, -1, 3, -1, -1, 1.6, -1, 2.5, -1, -1],
        metrics: { "Trades": "30", "Winners / Losers": "10 / 20", "Win rate": "33.3%", "Average winner": "+2.61R", "Average loser": "−1.00R", "Expectancy": "+0.20R per trade  (0.333 × 2.61 − 0.667 × 1.00)", "Profit factor": "1.31  (26.1R ÷ 20.0R)", "Maximum drawdown": "−3.0R", "Longest losing streak": "3 trades" },
        explain: "Only one trade in three won, yet expectancy is slightly positive because winners were bigger. The edge is small. After costs and slippage it may vanish. This is why you measure carefully.",
        bars: [{ l: "Clean pause near high (18 trades)", v: 0.45, t: "+0.45R", k: "g" }, { l: "Extended / vertical (12 trades)", v: -0.17, t: "−0.17R", k: "r" }, { l: "All 30 trades", v: 0.2, t: "+0.20R", k: "b" }],
        ts: { v: { chart: "uptrend-52wk" }, facts: { "Market": "NIFTY 50 near highs", "Sector": "Neutral to strong", "Trend": "Above rising 50 EMA", "Setup": "Tight pause below 52-week high, then close above it on volume", "Entry": "₹1,244 (0.3% above the high)", "Stop": "₹1,196", "Exit": "2R target ₹1,340" }, answer: "take", explain: "The entry is right at the level, so the stop distance is small. Volume confirms. All rules are met. Take is the answer under the written rules, and the loss risk is still 1R." },
        ask: { q: "The synthetic data shows clean pauses at +0.45R and extended entries at −0.17R. What is a sensible rule?", options: ["Write a clear distance and tightness rule, then test it on new data", "Buy every new high", "Ignore the extended group"], answer: 0, explain: "The comparison suggests a rule to test. One synthetic sample is not proof. Freeze the rule as v2 and check it on untouched data." }
      }),
      { title: "Checklist card and quiz", blocks: [
        { h: "Printable strategy card — 52-Week High Momentum" },
        { checklist: ["MARKET: NIFTY 50 condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Above rising 50 EMA, within 5% of the 52-week high", "STOCK: Relative strength vs NIFTY 50 is positive", "SETUP: Tight pause (not a vertical spike)", "SETUP: Volume confirms the breakout", "SETUP: Entry within 4% of pause high", "RISK: Stop below pause low, risk per share calculated", "RISK: Quantity and position value calculated", "RISK: Exit method defined", "RISK: Gap and results-date risk checked", "DECISION: TAKE or SKIP with a written reason"] },
        { h: "Common mistakes" },
        { list: ["Skipping every stock near a high because it 'looks expensive'.", "Buying after a vertical move.", "Forgetting results dates and gaps.", "Judging the setup only by the price level.", "Not measuring clean pauses and extended moves separately."] },
        { quiz: [
          { q: "Is a stock near its 52-week high automatically too expensive?", options: ["Yes", "No. Check structure and risk instead", "Only if it is a bank stock"], answer: 1, explain: "A price level alone says little. Trend, pause quality, volume and stop distance matter more." },
          { q: "Entry ₹1,244, stop ₹1,196, risk ₹5,000. Quantity?", options: ["104", "52", "208"], answer: 0, explain: "Risk per share is ₹48. ₹5,000 ÷ ₹48 = 104.17, rounded down to 104 shares." },
          { q: "Entry ₹1,420 and stop ₹1,196 means risk per share of…", options: ["₹48", "₹224", "₹120"], answer: 1, explain: "₹1,420 − ₹1,196 = ₹224. That is almost 16% of the price. A late entry makes the stop far away." },
          { q: "Why track clean pauses and vertical moves separately?", options: ["To hide the weaker group", "Because they may behave very differently and change expectancy and drawdown", "Because vertical moves always win"], answer: 1, explain: "Mixing them can hide a problem. Separate groups show which conditions are worth taking." }
        ] }
      ] }
    ]
  });
})();
