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
    id: "strat-09", part: "Bonus: Strategy Playbook", title: "Strategy 9 — Volatility Contraction Breakout", order: 109, time: "60–90 min",
    pages: [
      { title: "What are we looking for?", blocks: [
        { h: "The simple idea" },
        { p: "Large swings, then smaller swings, then a tight pause. After that, price tries to break out. We watch for the squeeze and a clear push out of it." },
        { v: { flow: ["Large swings", "Smaller swings", "Tight consolidation", "Breakout attempt"], cap: "The contraction path." } },
        { v: { chart: "vcp", cap: "Hypothetical Example — ABC Ltd. Each swing is smaller than the one before, volume dries up, then price breaks out." } },
        { ask: { q: "Does a tight contraction tell you which way price will break?", options: ["Yes, always up", "No. It can break up, break down, or fail", "Yes, always down"], answer: 1, explain: "Contraction means price has become quiet. It does not tell the direction. The break can go up, go down, or fake out and reverse. Your rules and stop must handle all three." } },
        { h: "Why it might make sense" },
        { list: ["A shrinking range can mean sellers are drying up.", "A tight pause gives a clear level and a small stop.", "Small stop distance can mean good risk/reward when it works."] },
        { h: "Suitable market condition" },
        { p: "Test it when NIFTY 50 is stable or rising. In very choppy markets, tight patterns can break in both directions. Measure this." },
        { h: "Stock-selection conditions" },
        { list: ["Liquid stock above a rising 50 EMA.", "Swings getting smaller: for example three pullbacks, each shallower than the last.", "Daily ranges getting smaller.", "Volume quieter during the tight part."] }
      ] },
      { title: "Screener", blocks: [
        { h: "Screener logic (pseudo-code)" },
        { code: "Close > 50 EMA\nAND average (High - Low) of last 10 days < 0.6 × average (High - Low) of last 50 days\nAND Close >= 0.95 × highest High of the last 20 days\nAND average Volume of last 5 days < 20-day average Volume\nAND 20-day average traded value > my minimum" },
        { callout: { k: "a", t: "Pseudo-code only", d: "Platform syntax changes. Check current TradingView and Chartink documentation. The 0.6 ratio and 5% closeness are examples to freeze and test. You must define contraction objectively BEFORE looking at outcomes." } },
        { h: "Why each condition exists" },
        { kv: { "Close > 50 EMA": "Starts with a stock in a healthy trend.", "10-day range < 0.6 × 50-day range": "An objective test that recent ranges shrank.", "Near the 20-day high": "Price is pressing against the top of the pause.", "Quiet recent volume": "Looks for sellers drying up.", "Traded value minimum": "Skips stocks that are hard to trade." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. A quiet chart is not a promise of a rise." } },
        { h: "Manual checks" },
        { list: ["Count the swings by eye. Are they really shrinking?", "Where is the top and bottom of the tight range?", "Is the stop small enough for good risk/reward?", "Is the broad market calm or very choppy?"] }
      ] },
      { title: "Good chart vs bad chart", blocks: [
        { v: { pair: [{ chart: "vcp" }, { chart: "false-breakout" }], cap: "Left: contraction and clean breakout. Right: a breakout attempt that failed. Hypothetical examples." } },
        { list: ["✓ Good: clear shrinking swings, quiet volume, close above the tight range on a volume jump.", "✕ Bad: random chop with no shrinking pattern, or a break that closes back inside within two days."] },
        { h: "Three outcomes — bullish, bearish and failed" },
        { v: { cards: [{ t: "Bullish expansion", d: "Closes above the tight range with volume. This is the long trade.", k: "g" }, { t: "Bearish expansion", d: "Breaks below the range. No long trade. Record it as 'no trade'.", k: "r" }, { t: "Failed expansion", d: "Breaks out, then closes back inside. The stop is hit.", k: "a" }], cap: "Record all three in your journal, not only the winners." } },
        { v: { chart: "breakdown", ans: true, cap: "Press Show answer after you decide." } },
        { ask: { q: "A tight range breaks DOWN on volume. What does a long-only strategy do?", options: ["Buy the dip", "Take no long trade and record it as a downside break", "Move the stop lower"], answer: 1, explain: "A long-only strategy needs an upward break. A downward break is still data. Record it so your sample includes failed contractions and not just winners." } }
      ] },
      { title: "Failed trade and trade to skip", blocks: [
        { h: "A valid setup that failed" },
        { v: { chart: "false-breakout", cap: "Hypothetical Example — ABC Ltd. Tight range, close above it, then a quick fall back inside. Stop hit for −1R." } },
        { p: "The range was tight, volume was fine, and the close was above the range. Price fell back the next day. The stop sat just below the range, so the loss was small and planned." },
        { reveal: { label: "Is a tight stop a free lunch?", text: "No. A tight stop gives a small loss, but it also gets hit more often by normal noise. Test the stop distance in the backtest. Do not tighten it after a loss." } },
        { h: "A trade to skip" },
        { v: { chart: "range-choppy", cap: "Hypothetical Example — XYZ Ltd. Wide, random swings with no shrinking pattern." } },
        { reveal: { label: "Why skip?", text: "There is no contraction and no clear level. The screener may flag it by accident, but the chart shows chop. No clear invalidation means no trade." } }
      ] },
      { title: "Entry, stop, position size, exit, management", blocks: [
        { h: "Written rules (example for testing)" },
        { kv: { "Entry": "Next day above the high of the day that closed above the tight range.", "Stop": "Below the low of the tight range.", "Exit": "2R target, stop, or 12 sessions. Test a 3R target separately.", "Skip rule": "Skip if the stop is more than 6% below the entry." } },
        { v: { trade: { name: "ABC Ltd.", entry: 344, stop: 328, target: 376, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — tight range ₹330 to ₹342. Entry ₹344, stop ₹328 (risk ₹16), 2R target ₹376." } },
        { p: "Risk = 1% of ₹5,00,000 = ₹5,000. Quantity = ₹5,000 ÷ ₹16 = 312 shares (rounded down). Position value = 312 × ₹344 = ₹1,07,328." },
        { widget: "possize" },
        { h: "Management options to test" },
        { list: ["Hold the stop until the target or stop.", "Move to breakeven after +1R, and measure whether it helps or hurts.", "Exit early if volume dies and price falls back into the range."] },
        { callout: { k: "a", t: "Real-life friction", d: "A tight stop sits close to normal noise. Slippage and an overnight gap can make a loss bigger than 1R." } }
      ] },
      bt({
        rules: { "Stock universe": "40–60 liquid NSE stocks, fixed list", "Market filter": "NIFTY 50 above its 50 EMA (test with and without)", "Timeframe": "Daily candles", "Contraction definition": "10-day average range < 0.6 × 50-day average range; swing depth shrinking. Frozen before testing.", "Setup": "Contraction + close within 5% of 20-day high", "Entry trigger": "Close above the tight range, then next day above that day's high", "Stop": "Below the tight range low", "Position size": "1% of capital ÷ risk per share", "Exit": "2R target, stop, or 12 sessions", "Costs": "Brokerage + taxes + 0.15% slippage (tight stops need a careful assumption)" },
        universe: "**Which stocks?** 40–60 liquid NSE stocks across sectors. Include every contraction your rule finds, not only those that went up.",
        timeframe: "**Which timeframe?** Daily candles. Define contraction objectively first (for example, ATR or price range shrinking by a set amount) and never change it during the test.",
        trade: ["**Entry:** next session above the breakout day's high.", "**Stop:** below the low of the tight range.", "**Exit:** 2R target, the stop, or 12 sessions.", "**Invalidated if:** price closes back inside the range before entry, or it breaks down instead of up."],
        track: ["Volatility before the contraction (ATR or range)", "Length of the contraction in sessions", "Breakout direction: up, down, or none", "Breakout volume vs average", "Entry, stop, and the expansion after entry", "Result in R", "Include FAILED contractions and downside breaks. Do not record only bullish examples."]
      }),
      res({
        R: [-1, -1, 3, -1, -1, 4.5, -1, 2.2, -1, -1, -1, 3.8, -1, -1, 2.6, -1, -1, -1, 5, -1, 2, -1, -1, 3.2, -1, -1, -1, 2.4, -1, -1],
        metrics: { "Trades": "30", "Winners / Losers": "9 / 21", "Win rate": "30.0%", "Average winner": "+3.19R", "Average loser": "−1.00R", "Expectancy": "+0.26R per trade  (0.30 × 3.19 − 0.70 × 1.00)", "Profit factor": "1.37  (28.7R ÷ 21.0R)", "Maximum drawdown": "−3.0R", "Longest losing streak": "3 trades" },
        explain: "Only 30% of trades won in this made-up data, but the big winners paid for many small losses. Expect long dry spells. Some traders cannot live with a 30% win rate even when the maths is positive.",
        bars: [{ l: "Upside break, took trade (30)", v: 0.26, t: "+0.26R", k: "b" }, { l: "Downside break (6)", v: 0, t: "no long trade", k: "a" }, { l: "No break in 10 sessions (4)", v: 0, t: "no trade", k: "a" }],
        ts: { v: { chart: "vcp" }, facts: { "Market": "NIFTY 50 stable", "Sector": "Neutral", "Trend": "Above rising 50 EMA", "Setup": "Three shrinking swings, quiet volume, close above the tight range on volume", "Entry": "₹344", "Stop": "₹328", "Exit": "2R target ₹376" }, answer: "take", explain: "The contraction is clear, the stop is just below the range, and risk per share is small. The rules are met. It can still be a failed expansion and lose 1R." },
        ask: { q: "Over 40 contractions, 30 broke up (long trades), 6 broke down and 4 did not break. Why record all 40?", options: ["To make the win rate look better", "To see the full picture, including contractions that did not lead to long trades", "Only the 30 matter, delete the rest"], answer: 1, explain: "A contraction does not guarantee an upward move. Recording downside breaks and no-breaks keeps the test honest and stops you from only remembering the winners." }
      }),
      { title: "Checklist card and quiz", blocks: [
        { h: "Printable strategy card — Volatility Contraction Breakout" },
        { checklist: ["MARKET: NIFTY 50 condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Above a rising 50 EMA", "STOCK: Contraction measured with my frozen rule", "SETUP: Swings and daily ranges shrinking", "SETUP: Close above the tight range with a volume jump", "SETUP: Entry and invalidation are clear", "RISK: Stop below the range and risk per share calculated", "RISK: Quantity and position value calculated", "RISK: Exit method defined", "RISK: Gap risk and slippage considered", "DECISION: TAKE or SKIP with a written reason"] },
        { h: "Common mistakes" },
        { list: ["Assuming a tight range must break up.", "Recording only the winners.", "Defining contraction after seeing the outcome.", "Moving the stop closer after a loss.", "Ignoring that tight stops get hit by noise."] },
        { quiz: [
          { q: "What does the contraction path look like?", options: ["Small swings → large swings", "Large swings → smaller swings → tight pause → breakout attempt", "One huge candle"], answer: 1, explain: "Volatility shrinks step by step before a possible expansion." },
          { q: "Entry ₹344, stop ₹328, risk ₹5,000. Quantity?", options: ["156", "312", "208"], answer: 1, explain: "Risk per share is ₹16. ₹5,000 ÷ ₹16 = 312.5, rounded down to 312 shares." },
          { q: "A tight range breaks downward. For a long-only rule you…", options: ["Buy more", "Take no long trade and record it", "Change the rule"], answer: 1, explain: "A downside break is not a long entry. Recording it keeps the data honest." },
          { q: "When should you define 'contraction'?", options: ["After you see which trades won", "Before testing, and keep it frozen", "Only after a loss"], answer: 1, explain: "Defining it after seeing outcomes lets you pick the shapes that happened to win. That is fitting the past." }
        ] }
      ] }
    ]
  });
})();
