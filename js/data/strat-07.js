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
    id: "strat-07", part: "Bonus: Strategy Playbook", title: "Strategy 7 — Relative Strength Breakout", order: 107, time: "60–90 min",
    pages: [
      { title: "What are we looking for?", blocks: [
        { h: "The simple idea" },
        { p: "Some stocks rise faster than the market. We call this **relative strength**. We look for such a stock, wait for a tidy base, and then look for a breakout." },
        { v: { bars: [{ l: "NIFTY 50 (60 days)", v: 4, t: "+4%", k: "b" }, { l: "Sector index (60 days)", v: 8, t: "+8%", k: "b" }, { l: "ABC Ltd. (60 days)", v: 15, t: "+15%", k: "g" }], cap: "Hypothetical Example / Synthetic Data — ABC Ltd. beat its sector and the index." }, },
        { ask: { q: "ABC Ltd. rose 15%. NIFTY 50 rose 4%. How much did ABC outperform NIFTY 50 over the period?", options: ["11 percentage points", "19 percentage points", "3.75 times only"], answer: 0, explain: "15% − 4% = 11 percentage points. Relative strength here means the stock did better than its benchmark over the same period." } },
        { callout: { k: "a", t: "Relative strength is NOT the RSI indicator", d: "RSI is a momentum line calculated from the stock's own price. Relative strength compares the stock with something else, like NIFTY 50. They have similar names and different jobs." } },
        { v: { table: { head: ["Item", "Relative strength", "RSI indicator"], rows: [["Compares", "Stock vs benchmark or peers", "Stock vs its own past moves"], ["Answers", "Who is stronger?", "How fast has price moved lately?"], ["Needs", "Two price series", "One price series"]] }, cap: "Two different ideas with similar names." } },
        { h: "Which benchmark?" },
        { v: { table: { head: ["Stock type", "Compare with", "Hypothetical 60-day result"], rows: [["Any large stock", "NIFTY 50", "Stock +15% vs index +4% → +11 points"], ["Bank stock (BANK-A Ltd.)", "NIFTY BANK", "Stock +12% vs index +7% → +5 points"], ["IT stock (IT-B Ltd.)", "NIFTY IT", "Stock +9% vs index +11% → −2 points (weaker)"]] }, cap: "Hypothetical Example — all numbers made up for practice." } },
        { h: "Suitable market and stock conditions" },
        { list: ["NIFTY 50 and the sector are trending up or holding firm.", "The stock is liquid and above a rising 50 EMA.", "It has been stronger than its benchmark over a lookback you chose before testing (for example 60 sessions).", "It forms a tidy base near its highs and then breaks out with volume."] }
      ] },
      { title: "Screener", blocks: [
        { h: "Screener logic (pseudo-code)" },
        { code: "Close > 50 EMA AND 50 EMA is rising\nAND (stock 60-day return) - (NIFTY 50 60-day return) > 0\nAND stock 60-day return is in the top 30% of my watchlist\nAND Close >= highest High of the last 20 days (not counting today)\nAND Volume > 20-day average volume\nAND 20-day average traded value > my minimum" },
        { callout: { k: "a", t: "Pseudo-code only", d: "Many platforms cannot rank a watchlist in a simple scan. You may need a spreadsheet for the ranking step. Check current TradingView and Chartink documentation. The 60-day lookback and top-30% cut are examples to freeze and test." } },
        { h: "Why each condition exists" },
        { kv: { "Close > rising 50 EMA": "Starts with a stock in a healthy trend.", "Return minus NIFTY return > 0": "Shows the stock beat the market. This is the relative-strength test.", "Top 30% of watchlist": "Focuses on the strongest names instead of the whole list.", "Close ≥ 20-day high": "Looks for a breakout, not just strength.", "Volume above average": "Checks that participation rose.", "Traded value minimum": "Avoids stocks that are hard to trade." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. A strong stock can still have a messy base." } },
        { h: "Manual checks" },
        { list: ["Is the benchmark comparison fair (bank vs NIFTY BANK, IT vs NIFTY IT)?", "Is the base tight and clear?", "Is the stock already far above the breakout level?", "Is the sector itself breaking down?"] }
      ] },
      { title: "Good chart vs bad chart", blocks: [
        { v: { pair: [{ chart: "base-breakout" }, { chart: "breakout-wick" }], cap: "Left: leader with a tidy base and a volume breakout. Right: weak breakout. Hypothetical examples." } },
        { list: ["✓ Good: stronger than its benchmark, tight base, close above resistance, volume up, small stop.", "✕ Bad: strong in the past but the base is messy, or price is already stretched, or the sector is turning down."] },
        { ask: { q: "Stock A has the best 60-day return in your list, but it rose 40% in 5 days and now sits far above its base. What do you do?", options: ["Buy at once, it is the strongest", "Skip or wait. Strength alone does not give a good entry or a small stop", "Add more indicators"], answer: 1, explain: "Relative strength finds candidates. It does not fix a bad entry. If the stop would be far away, the trade has poor risk/reward." } },
        { v: { chart: "uptrend-simple", ans: true, cap: "Hypothetical — a plain stock chart. Picture this stock vs NIFTY 50 over the same days." } },
        { reveal: { label: "How would you check relative strength?", text: "Take the stock's return over the same lookback as the index (for example 60 sessions). Subtract the index return. If the answer is above zero, the stock beat the index. Then compare it with other stocks on your list." } }
      ] },
      { title: "Failed trade and trade to skip", blocks: [
        { h: "A strong stock whose breakout failed" },
        { v: { chart: "failed-breakout-stop", cap: "Hypothetical Example — ABC Ltd. led NIFTY 50, then the breakout failed. Entry ₹121, stop ₹116." } },
        { p: "The stock was a clear leader. Rules were met. The next days sellers took control and the stop was hit for **−1R**. Strength in the past is not a promise for tomorrow." },
        { reveal: { label: "What should the trader do now?", text: "Record the trade as a valid loss. Do not remove the relative-strength rule just because of one loss. Check whether the loss followed a pattern across many trades, then create v2 if you want to test a change." } },
        { h: "A trade to skip" },
        { v: { chart: "fomo-chase", cap: "Hypothetical Example — XYZ Ltd. is the top-ranked name, but price has run far and fast." } },
        { reveal: { label: "Why skip?", text: "The stock fails the entry-distance rule. A great rank cannot repair a late entry. Put it on a watchlist and wait for a new base." } }
      ] },
      { title: "Entry, stop, position size, exit, management", blocks: [
        { h: "Written rules (example for testing)" },
        { kv: { "Entry": "Next day, buy when price trades above the breakout day's high. Skip if more than 3% above the base high.", "Stop": "Below the base's last swing low.", "Exit": "2R target, or the stop, or 15 sessions.", "Extra exit": "Exit if the stock's 60-day relative strength turns negative and the close is below the 20 EMA (test this separately)." } },
        { v: { trade: { name: "ABC Ltd.", entry: 822, stop: 790, target: 886, capital: 1000000, riskPct: 0.5 }, cap: "Hypothetical Example — entry ₹822, stop ₹790 (risk ₹32), 2R target ₹886. Capital ₹10,00,000, risk 0.5% (an educational example)." } },
        { p: "Risk = 0.5% of ₹10,00,000 = ₹5,000. Quantity = ₹5,000 ÷ ₹32 = 156 shares (rounded down). Position value = 156 × ₹822 = ₹1,28,232." },
        { widget: "possize" },
        { h: "Management options to test" },
        { list: ["Hold the original stop until the target or the stop.", "Trail the stop under higher swing lows once the trade is above +1R.", "Review sector risk: three leaders from the same sector are not three separate trades."] },
        { callout: { k: "a", t: "Real-life friction", d: "Slippage, brokerage, taxes and overnight gaps all make real results worse than a clean chart suggests." } }
      ] },
      bt({
        rules: { "Stock universe": "40–60 liquid NSE stocks across sectors (keep the list fixed)", "Benchmarks": "NIFTY 50 for all; NIFTY BANK for bank stocks; NIFTY IT for IT stocks", "Relative-strength measure": "60-session stock return minus benchmark return. Freeze it. Never change it after a loss.", "Rank rule": "Top 30% of the list on the day of the breakout", "Timeframe": "Daily candles", "Setup": "Close ≥ highest high of 20 sessions after a base of 10+ sessions", "Entry trigger": "Next day above the breakout day's high", "Stop": "Below the last swing low of the base", "Position size": "0.5% to 1% of capital ÷ risk per share", "Exit": "2R target, stop, or 15 sessions", "Costs": "Brokerage + taxes + 0.1% slippage assumption" },
        universe: "**Which stocks?** Use 40–60 liquid NSE stocks that existed on the test dates. Use the list as it was then, so you do not only test stocks you know became winners.",
        timeframe: "**Which timeframe?** Daily candles for the setup. The relative-strength lookback (for example 60 sessions) is set once and never changed during the test.",
        trade: ["**Entry:** next session above the breakout day's high.", "**Stop:** below the last swing low of the base.", "**Exit:** 2R target, the stop, or 15 sessions.", "**Invalidated if:** the relative strength turns negative before entry, the candle closes back below resistance, or entry is more than 3% above the base high."],
        track: ["Stock return over the lookback", "Benchmark return over the same lookback (NIFTY 50, NIFTY BANK or NIFTY IT)", "Relative performance before the breakout", "Rank of the stock in your list that day", "Breakout volume vs average", "Result in R", "Compare strong relative performers with similar weaker candidates in the same test. Do not assume one group must win."]
      }),
      res({
        R: [2, -1, 2.8, -1, -1, 3.2, -1, 1.6, 2.4, -1, -1, 2, -1, 3, -1, -1, 2.2, -1, 1.4, -1, 2.7, -1, -1, 2, -1, 3.5, -1, 1.8, -1, -1],
        metrics: { "Trades": "30", "Winners / Losers": "13 / 17", "Win rate": "43.3%", "Average winner": "+2.35R", "Average loser": "−1.00R", "Expectancy": "+0.45R per trade  (0.433 × 2.35 − 0.567 × 1.00)", "Profit factor": "1.80  (30.6R ÷ 17.0R)", "Maximum drawdown": "−2.0R", "Longest losing streak": "2 trades" },
        explain: "In this made-up data the stronger-ranked group did better than the weaker-ranked group. Real data may show something else. That is why you test both groups with the same entry and exit rules.",
        bars: [{ l: "Top-ranked RS (18 trades)", v: 0.6, t: "+0.60R", k: "g" }, { l: "Weaker RS (12 trades)", v: 0.23, t: "+0.23R", k: "b" }, { l: "All 30 trades", v: 0.45, t: "+0.45R", k: "b" }],
        ts: { v: { chart: "base-breakout" }, facts: { "Market": "NIFTY 50 above rising 50 EMA", "Sector": "Sector index stronger than NIFTY 50", "Stock": "60-day return 11 points above NIFTY 50", "Setup": "Tight base, close above resistance, volume 2× average", "Entry": "₹822 (1.5% above base high)", "Stop": "₹790", "Exit": "2R target ₹886" }, answer: "take", explain: "The stock leads the index and the sector, the base is tight, the breakout has volume, and the entry is close to the level. The rules are met, so the answer is Take. It may still lose 1R." },
        ask: { q: "The synthetic top-ranked group had +0.60R and the weaker group had +0.23R. What is the right next step?", options: ["Conclude the strategy always works", "Repeat the test on more trades and on untouched data", "Drop the weaker group's results from the journal"], answer: 1, explain: "30 made-up trades are only a teaching example. More trades and an out-of-sample test come next. Never delete the group that looks worse." }
      }),
      { title: "Checklist card and quiz", blocks: [
        { h: "Printable strategy card — Relative Strength Breakout" },
        { checklist: ["MARKET: NIFTY 50 trend is acceptable", "MARKET: Sector index is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Stock beat its benchmark over my frozen lookback", "STOCK: Stock is in my top-ranked group", "SETUP: Tight base and a close above resistance", "SETUP: Volume above average", "SETUP: Entry within 3% of base high", "RISK: Stop is below the base low and risk per share is calculated", "RISK: Quantity and position value calculated", "RISK: Exit method defined", "RISK: Sector concentration and gap risk checked", "DECISION: TAKE or SKIP with a written reason"] },
        { h: "Common mistakes" },
        { list: ["Mixing up relative strength and the RSI indicator.", "Comparing a bank stock with NIFTY IT.", "Buying a leader far above its base.", "Changing the lookback after a loss.", "Holding three leaders from one sector and calling them diversified."] },
        { quiz: [
          { q: "Relative strength compares…", options: ["A stock with its own past RSI", "A stock with a benchmark or peers", "Volume with price"], answer: 1, explain: "It asks whether the stock did better than something else over the same period. RSI is a different tool." },
          { q: "Which benchmark fits an IT stock best?", options: ["NIFTY BANK", "NIFTY IT", "Any index"], answer: 1, explain: "Compare like with like. A sector index shows whether the stock beat its own sector." },
          { q: "Entry ₹822, stop ₹790, risk ₹5,000. How many shares?", options: ["156", "250", "100"], answer: 0, explain: "Risk per share is ₹32. ₹5,000 ÷ ₹32 = 156.25, rounded down to 156 shares." },
          { q: "Why is the relative-strength lookback frozen before testing?", options: ["So you can adjust it after each loss", "So the test is not shaped by what you already saw", "Because a longer lookback is always better"], answer: 1, explain: "Changing it after seeing results is a form of fitting the past. Make a v2 and start a new test instead." }
        ] }
      ] }
    ]
  });
})();
