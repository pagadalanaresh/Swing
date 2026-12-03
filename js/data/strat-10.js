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
    id: "strat-10", part: "Bonus: Strategy Playbook", title: "Strategy 10 — Moving Average and Support Confluence", order: 110, time: "60–90 min",
    pages: [
      { title: "What are we looking for?", blocks: [
        { h: "The simple idea" },
        { p: "In an uptrend, a pullback may stop where **two different things** meet: a support zone from the chart, and a rising 20 EMA. One piece of evidence is a hint. Two independent pieces are stronger. They are still not a promise." },
        { v: { chart: "confluence-setup", cap: "Hypothetical Example — ABC Ltd. Uptrend, old resistance turned support, 20 EMA nearby, quiet-volume pullback." } },
        { ask: { q: "Which pair is truly INDEPENDENT evidence?", options: ["20 EMA and 21 EMA", "A support zone from past swings and the 20 EMA", "20 SMA and 20 EMA"], answer: 1, explain: "The 20 EMA, 21 EMA and 20 SMA are built from the same prices, so they say nearly the same thing. A support zone comes from past turning points on the chart. That is a different kind of information." } },
        { h: "Why it might make sense" },
        { list: ["The support zone shows where buyers acted before.", "The rising 20 EMA shows the short-term trend is up.", "A quiet-volume pullback can show sellers are not pushing hard."] },
        { callout: { k: "r", t: "Warning: do not double-count", d: "Do not add indicators that measure the same thing. Do not keep adding indicators after losing trades just to justify a trade." } },
        { h: "Suitable market condition" },
        { p: "Test it when NIFTY 50 is rising or stable. In a falling market, supports often break. Measure this." },
        { h: "Stock-selection conditions" },
        { list: ["Established uptrend: higher highs and higher lows, above a rising 50 EMA.", "A support zone with 2+ earlier reactions.", "20 EMA inside or within 1% of that zone.", "A pullback on lighter volume.", "Not weaker than NIFTY 50."] }
      ] },
      { title: "Screener", blocks: [
        { h: "Screener logic (pseudo-code)" },
        { code: "Close > 50 EMA AND 20 EMA > 50 EMA AND 50 EMA is rising\nAND Low <= 20 EMA × 1.01\nAND Close >= 20 EMA × 0.99\nAND average Volume of last 3 days < 20-day average Volume\nAND 20-day average traded value > my minimum" },
        { callout: { k: "a", t: "A screener cannot draw support", d: "The scan finds pullbacks to the 20 EMA. YOU must check by eye whether a real support zone sits there. That manual step is the confluence. Platform syntax changes, so check TradingView and Chartink documentation." } },
        { h: "Why each condition exists" },
        { kv: { "Close > 50 EMA, 20 > 50, rising": "Confirms an uptrend.", "Low within 1% of 20 EMA": "Finds a pullback to the average.", "Close not far below the 20 EMA": "Skips pullbacks that are breaking down.", "Quieter volume": "A calm pullback is less worrying than a heavy sell-off.", "Traded value minimum": "Avoids hard-to-trade stocks." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. Touching an EMA is not a buy signal." } },
        { h: "Manual checks (the confluence itself)" },
        { list: ["Is there a support zone with 2+ earlier reactions?", "Does the 20 EMA sit in or very near the zone?", "Is the structure still HH/HL?", "Is there a confirming candle before entry?"] }
      ] },
      { title: "Good chart vs bad chart", blocks: [
        { v: { pair: [{ chart: "s-sr-bounce" }, { chart: "pullback-deep" }], cap: "Left: bounce from a support zone in an uptrend. Right: pullback so deep it breaks the last higher low. Hypothetical examples." } },
        { list: ["✓ Good: uptrend, zone with several reactions, 20 EMA close by, calm volume, confirming candle.", "✕ Bad: the pullback breaks the last higher low, or no real support zone exists and only the EMA is touched."] },
        { v: { chart: "challenge-uptrend-pullback", ans: true, cap: "Press Show answer after you decide." } },
        { ask: { q: "Price touches the 20 EMA in a sideways, choppy market. Is this confluence?", options: ["Yes, it touched the EMA", "No. Without a trend and a real support zone, the EMA touch alone is weak", "Yes, if RSI is below 30"], answer: 1, explain: "Confluence needs several independent things lining up: trend, support, and a healthy pullback. An EMA touch in a choppy range is just noise." } }
      ] },
      { title: "Failed trade and trade to skip", blocks: [
        { h: "A valid setup that failed" },
        { v: { chart: "pullback-ema20", cap: "Hypothetical Example — ABC Ltd. The first touch of the 20 EMA failed. Entry ₹633, stop ₹603 was hit." } },
        { p: "The trend was up, the zone was real, and the 20 EMA was in it. A market sell-off pushed price below the zone. The stop took a loss of **−1R**. This is normal even for good-looking setups." },
        { reveal: { label: "What should NOT happen next?", text: "Do not add a new indicator because of this loss. Record the trade. If you want to test a new filter, write it down as v2 and run a fresh test." } },
        { h: "A trade to skip" },
        { v: { chart: "pullback-deep", cap: "Hypothetical Example — XYZ Ltd. The pullback has broken the last higher low." } },
        { reveal: { label: "Why skip?", text: "The uptrend structure is damaged. An EMA or old support level does not matter if the last higher low has already broken. Wait for a new structure." } }
      ] },
      { title: "Entry, stop, position size, exit, management", blocks: [
        { h: "Written rules (example for testing)" },
        { kv: { "Entry": "After the touch, buy when price trades above the previous day's high (a confirming up move).", "Stop": "Below the support zone's low.", "Exit": "2R target, or the next resistance, or the stop. Maximum 15 sessions.", "Skip rule": "Skip if the pullback closes below the zone, or if the last higher low breaks." } },
        { v: { trade: { name: "ABC Ltd.", entry: 633, stop: 603, target: 693, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — support zone ₹610 to ₹620, 20 EMA ₹618. Entry ₹633, stop ₹603 (risk ₹30), 2R target ₹693." } },
        { p: "Risk = 1% of ₹5,00,000 = ₹5,000. Quantity = ₹5,000 ÷ ₹30 = 166 shares (rounded down). Position value = 166 × ₹633 = ₹1,05,078." },
        { widget: "possize" },
        { h: "Management options to test" },
        { list: ["Hold the stop until the target or stop.", "Trail under higher swing lows after +1R.", "Stay out if results are due soon. Gaps can jump over the zone."] },
        { callout: { k: "a", t: "Real-life friction", d: "Costs, slippage and overnight gaps still apply. Support zones are zones, not exact lines." } }
      ] },
      bt({
        rules: { "Stock universe": "40–60 liquid NSE stocks, fixed list", "Market filter": "NIFTY 50 above its 50 EMA (test with and without)", "Timeframe": "Daily candles", "What counts as confluence (frozen)": "Uptrend (above rising 50 EMA, HH/HL) AND support zone with 2+ prior reactions AND 20 EMA inside or within 1% of the zone AND confirming candle", "Entry trigger": "Next day above the confirming day's high", "Stop": "Below the support zone low", "Position size": "1% of capital ÷ risk per share", "Exit": "2R target, stop, or 15 sessions", "Costs": "Brokerage + taxes + 0.1% slippage" },
        universe: "**Which stocks?** 40–60 liquid NSE stocks. Include every setup that meets the frozen definition, even ones you dislike.",
        timeframe: "**Which timeframe?** Daily candles. Define what counts as 'support zone' in numbers (for example, 2+ reactions within a 3% band) before testing.",
        trade: ["**Entry:** next session above the confirming day's high.", "**Stop:** below the support zone low.", "**Exit:** 2R target, the stop, or 15 sessions.", "**Invalidated if:** price closes below the zone, or the last higher low breaks."],
        track: ["For each factor, write down whether it was truly present BEFORE entry: trend, support zone, 20 EMA, pullback volume, relative strength", "Number of earlier reactions at the zone", "Distance between the 20 EMA and the zone", "Pullback depth", "Entry, stop, result in R", "Count how many factors were present and compare groups. Do not keep adding indicators after losing trades."]
      }),
      res({
        R: [1.8, -1, 2.2, -1, 1.5, 2, -1, -1, 2.6, -1, 1.7, -1, 2.1, -1, -1, 1.9, 2.4, -1, -1, 1.6, -1, 2.8, -1, 2, -1, -1, 1.8, -1, 2.3, -1],
        metrics: { "Trades": "30", "Winners / Losers": "14 / 16", "Win rate": "46.7%", "Average winner": "+2.05R", "Average loser": "−1.00R", "Expectancy": "+0.42R per trade  (0.467 × 2.05 − 0.533 × 1.00)", "Profit factor": "1.79  (28.7R ÷ 16.0R)", "Maximum drawdown": "−2.0R", "Longest losing streak": "2 trades" },
        explain: "In this made-up sample a higher win rate came with smaller average winners. The numbers look comfortable. Treat them with care: a small sample, no costs beyond the stated assumptions, and no out-of-sample test yet.",
        bars: [{ l: "All 3 core factors present (22 trades)", v: 0.55, t: "+0.55R", k: "g" }, { l: "Only 2 of 3 present (8 trades)", v: 0.08, t: "+0.08R", k: "b" }, { l: "All 30 trades", v: 0.42, t: "+0.42R", k: "b" }],
        ts: { v: { chart: "confluence-setup" }, facts: { "Market": "NIFTY 50 above rising 50 EMA", "Sector": "Neutral", "Trend": "HH/HL intact, above rising 50 EMA", "Setup": "Pullback to support zone ₹610–₹620 with the 20 EMA at ₹618, quiet volume, confirming candle", "Entry": "₹633", "Stop": "₹603", "Exit": "2R target ₹693" }, answer: "take", explain: "Trend, support, 20 EMA and quiet volume all line up as written, the entry is just above a confirming candle, and the stop is below the zone. The rules are met. The trade can still lose 1R." },
        ask: { q: "The synthetic data shows 3-factor setups at +0.55R and 2-factor setups at +0.08R. What is the right response?", options: ["Add five more indicators", "Freeze the 3-factor definition as v2 and test it on new data", "Delete the 2-factor trades"], answer: 1, explain: "The comparison suggests a rule worth testing. Do not pile on indicators and do not delete data. Write v2 and run a fresh test, then an out-of-sample test." }
      }),
      { title: "Checklist card and quiz", blocks: [
        { h: "Printable strategy card — Moving Average and Support Confluence" },
        { checklist: ["MARKET: NIFTY 50 condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Uptrend with HH/HL and a rising 50 EMA", "STOCK: Support zone with 2+ earlier reactions", "SETUP: 20 EMA is inside or within 1% of the zone", "SETUP: Pullback on quieter volume", "SETUP: Confirming candle and clear invalidation", "RISK: Stop below the zone and risk per share calculated", "RISK: Quantity and position value calculated", "RISK: Exit method defined", "RISK: Gap and event risk considered", "DECISION: TAKE or SKIP with a written reason"] },
        { h: "Common mistakes" },
        { list: ["Double-counting similar indicators (20 EMA, 21 EMA, 20 SMA).", "Adding indicators after losing trades.", "Calling a touch of the EMA a buy signal.", "Treating the support zone as an exact line.", "Entering after the last higher low has broken."] },
        { quiz: [
          { q: "Which pair counts as independent evidence?", options: ["20 EMA and 20 SMA", "A support zone and the 20 EMA", "Two different moving averages with almost the same period"], answer: 1, explain: "Support comes from past swing points. The EMA comes from averaged prices. They are different kinds of information." },
          { q: "Entry ₹633, stop ₹603, risk ₹5,000. Quantity?", options: ["166", "250", "83"], answer: 0, explain: "Risk per share is ₹30. ₹5,000 ÷ ₹30 = 166.7, rounded down to 166 shares." },
          { q: "What should you do after a few losing trades?", options: ["Add another indicator", "Record them honestly and, if you want a change, test it as v2", "Stop journaling"], answer: 1, explain: "Changing rules after losses fits the past. A clean v2 test shows whether the change helps." },
          { q: "A pullback closes below the support zone and breaks the last higher low. Decision?", options: ["Take it, the EMA is near", "Skip. The structure is damaged", "Double the size"], answer: 1, explain: "Once the last higher low breaks, the uptrend is in question. The setup is invalid under the written rules." }
        ] }
      ] }
    ]
  });
})();
