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
    id: "strat-06", part: "Bonus: Strategy Playbook", title: "Strategy 6 — Resistance Breakout", order: 106, time: "60–90 min",
    pages: [
      { title: "What are we looking for?", blocks: [
        { h: "The simple idea" },
        { p: "Price pushes up into the same ceiling again and again. Then it **closes above** the ceiling. This is a resistance breakout." },
        { v: { chart: "breakout-close", cap: "Hypothetical Example — ABC Ltd. Price tested the same level several times, then closed above it with a volume spike." } },
        { ask: { q: "Which detail makes this breakout look stronger?", options: ["The candle closes clearly above resistance and volume jumps", "A thin wick pokes above the level and falls back", "The stock is making new lows"], answer: 0, explain: "A close above the level shows buyers held the price there at the end of the day. A volume jump shows many people took part. A wick that falls back, or a falling stock, shows no such strength." } },
        { h: "Why it might make sense" },
        { list: ["Many people sold at this level before. After repeated tests, fewer sellers may be left.", "Buyers who waited now pay more to get in.", "A close above the level is a stronger sign than a wick."] },
        { callout: { k: "b", t: "Not a promise", d: "Breakouts can fail. That is why every trade has a stop and the rules get a backtest." } },
        { h: "Suitable market condition" },
        { p: "Study it when NIFTY 50 is rising, or moving sideways near its highs. Many breakouts fail when the market is falling. Test this idea. Do not assume it." },
        { h: "Stock-selection conditions" },
        { list: ["Liquid stock. You can buy and sell without moving the price.", "Already in an uptrend, or at least a tidy base.", "Resistance tested **three or more times**.", "A base of two weeks or more with tight candles.", "Not already far above the level."] }
      ] },
      { title: "Screener", blocks: [
        { h: "Screener logic (pseudo-code)" },
        { code: "Close > 50 EMA\nAND 20 EMA > 50 EMA\nAND Close >= highest High of the last 20 days (not counting today)\nAND Volume > 1.5 × 20-day average volume\nAND 20-day average traded value > your minimum (for example ₹5 crore)" },
        { callout: { k: "a", t: "Pseudo-code only", d: "Platform syntax changes. Check the current TradingView and Chartink documentation before you copy anything. The exact numbers here are examples to test, not settings to trust." } },
        { h: "Why each condition exists" },
        { kv: { "Close > 50 EMA": "Keeps you on the side of the bigger trend.", "20 EMA > 50 EMA": "Shows the short-term trend is stronger than the medium-term trend.", "Close ≥ 20-day high": "Finds price that is pushing through a recent ceiling.", "Volume > 1.5 × average": "Asks whether many traders joined the move.", "Traded value minimum": "Skips stocks that are hard to buy and sell." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. The screener only makes a shortlist." } },
        { h: "Manual checks after the screener" },
        { list: ["Can you draw a clear resistance zone with 3+ tests?", "Was the base tight, or messy?", "Is NIFTY 50 helping or hurting?", "Is the entry close to the level, so the stop stays small?"] }
      ] },
      { title: "Good chart vs bad chart", blocks: [
        { v: { pair: [{ chart: "breakout-close" }, { chart: "breakout-wick" }], cap: "Left: good breakout. Right: weak breakout. Hypothetical examples." } },
        { list: ["✓ Good: clear level, tight base, strong close, volume spike, small stop distance.", "✕ Weak: wick above the level, close back inside, low volume, messy base."] },
        { h: "Your turn" },
        { v: { chart: "challenge-breakout-weak", ans: true, cap: "Press Show answer after you decide." } },
        { ask: { q: "Is this a strong or a weak breakout?", options: ["Strong — it closes above resistance on volume", "Weak — it only pokes above and closes back inside, on low volume", "Cannot tell without an indicator"], answer: 1, explain: "The candle closed back inside the range and volume was low. That is a wick-only breakout. A rule that requires a close above the level skips it." } }
      ] },
      { title: "Failed trade and trade to skip", blocks: [
        { h: "A valid setup that still lost" },
        { v: { chart: "failed-breakout-stop", cap: "Hypothetical Example — ABC Ltd. Entry ₹121, stop ₹116. Price reversed and the stop was hit." } },
        { p: "All the rules were met: tested level, close above it, volume up. Price still reversed. The stop took the loss at **−1R**. The trader followed the plan. That is a good process with a bad result." },
        { reveal: { label: "Was this a mistake?", text: "No. The trade met every written rule and the loss was the size that was planned. Losses like this will happen in any strategy. A mistake would be moving the stop lower to avoid the loss." } },
        { h: "A trade to skip" },
        { v: { chart: "fomo-chase", cap: "Hypothetical Example — XYZ Ltd. Price already rose about 30% in a week." } },
        { reveal: { label: "Why skip?", text: "Price is far above the level. The stop would have to be very far away to sit below the base, so risk per share is huge, or the stop would sit inside normal noise. Missing this trade costs nothing. Chasing it can cost a lot." } }
      ] },
      { title: "Entry, stop, position size, exit, management", blocks: [
        { h: "Written rules (example for testing)" },
        { kv: { "Entry": "Next day, buy when price trades above the breakout day's high. Skip if entry is more than 3% above the resistance level.", "Stop": "Below the last swing low of the base. If the close falls below it, the idea is wrong.", "Target": "A fixed 2R, or the next visible resistance, whichever comes first. Test both.", "Position size": "Accepted risk ÷ risk per share." } },
        { v: { trade: { name: "ABC Ltd.", entry: 514, stop: 488, target: 566, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — resistance ₹500, breakout close ₹512, entry ₹514 (2.8% above resistance). Risk ₹26 a share, 2R target ₹566." } },
        { p: "Capital ₹5,00,000 and risk 1% = ₹5,000. Quantity = ₹5,000 ÷ ₹26 = 192 shares (rounded down). Position value = 192 × ₹514 = ₹98,688." },
        { widget: "possize" },
        { h: "What chasing does to the numbers" },
        { v: { table: { head: ["Entry", "Stop", "Risk per share", "Quantity (₹5,000 risk)", "Distance above ₹500 level"], rows: [["₹514 (on time)", "₹488", "₹26", "192", "2.8%"], ["₹540 (chased)", "₹488", "₹52", "96", "8.0%"]] }, cap: "Same stop, later entry: risk per share doubles and the reward to the same target shrinks." } },
        { h: "Trade management options to test" },
        { list: ["Hold the original stop until the target or the stop is hit.", "Move the stop to breakeven after +1R. This can protect you but may also stop you out on a normal pullback.", "Sell half at +1R and trail the rest under higher swing lows."] },
        { callout: { k: "a", t: "Real-life friction", d: "Include brokerage, taxes and slippage. A stock can also gap below your stop overnight, so the real loss can be more than 1R." } }
      ] },
      bt({
        rules: { "Stock universe": "Liquid NSE stocks on your watchlist (for example 40 names)", "Market filter": "NIFTY 50 above its 50 EMA (test with and without)", "Sector filter": "Optional: sector index above its 50 EMA", "Timeframe": "Daily candles", "Setup": "Close ≥ highest high of the last 20 days after a base of 10+ sessions with 3+ tests", "Screener": "The screener on the previous page", "Entry trigger": "Next day, price above the breakout day's high", "Stop": "Below the base's last swing low", "Position size": "1% of capital ÷ risk per share", "Exit": "2R target, or stop. Maximum 15 sessions.", "Event handling": "Skip trades with results due within 5 sessions", "Costs": "Fixed brokerage + taxes + 0.1% slippage assumption" },
        universe: "**Which stocks?** Use 30–50 liquid NSE stocks that you could really trade, across several sectors. Do not choose names because you already know they went up.",
        timeframe: "**Which timeframe?** Daily candles. One candle is one session. Use the same timeframe for the whole test.",
        trade: ["**Entry:** next session, price trades above the breakout day's high.", "**Stop:** below the last swing low of the base.", "**Exit:** 2R target, the stop, or 15 sessions, whichever comes first.", "**Invalidated if:** the candle closes back below the resistance zone before entry, or the entry is more than 3% above resistance."],
        track: ["Number of resistance tests", "Length of the consolidation in sessions", "Breakout candle: close location, upper wick size", "Volume vs 20-day average", "How far above resistance you entered", "Stop distance in %", "Result in R, split by on-time entry vs chased entry (late entries change expectancy and drawdown, so measure them)"]
      }),
      res({
        R: [-1, 2.5, -1, -1, 3, -1, 1.8, -1, -1, 2.2, -1, 3.4, -1, -1, -1, 2, -1, 2.6, -1, 1.5, -1, -1, 3.1, -1, 2, -1, -1, 1.9, -1, 2.4],
        metrics: { "Trades": "30", "Winners / Losers": "12 / 18", "Win rate": "40.0%", "Average winner": "+2.37R", "Average loser": "−1.00R", "Expectancy": "+0.35R per trade  (0.40 × 2.37 − 0.60 × 1.00)", "Profit factor": "1.58  (28.4R ÷ 18.0R)", "Maximum drawdown": "−3.0R", "Longest losing streak": "3 trades" },
        explain: "A win rate of 40% sounds low. The winners are about 2.4 times bigger than the losers, so expectancy is positive in this made-up data. A losing streak of three is normal. Plan for it.",
        bars: [{ l: "On-time entries (20 trades)", v: 0.54, t: "+0.54R", k: "g" }, { l: "Chased entries (10 trades)", v: -0.04, t: "−0.04R", k: "r" }, { l: "All 30 trades", v: 0.35, t: "+0.35R", k: "b" }],
        ts: { v: { chart: "breakout-retest-good" }, facts: { "Market": "NIFTY 50 above rising 50 EMA", "Sector": "Neutral", "Setup": "Close above 3-test resistance, volume 1.8× average", "Entry": "₹128 (2.5% above the level)", "Stop": "₹115.5 (below base low)", "Exit": "2R target ₹153", "Risk/Reward": "1:2" }, answer: "take", explain: "All written rules are met: tested resistance, close above it, volume, entry within 3% and a stop below the base. It can still lose. If it does, the loss is 1R and the plan was followed." },
        ask: { q: "In the synthetic data, chased entries had −0.04R and on-time entries had +0.54R. What is the best lesson?", options: ["Chasing is always a loss", "Measure late entries separately and make a rule about how far above the level you may buy", "Ignore the difference, 30 trades is enough"], answer: 1, explain: "One small made-up sample proves nothing. But it shows what to measure. Write an entry-distance rule, test it, then check it on new data." }
      }),
      { title: "Checklist card and quiz", blocks: [
        { h: "Printable strategy card — Resistance Breakout" },
        { checklist: ["MARKET: NIFTY 50 condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Uptrend or tidy base", "STOCK: Resistance tested 3+ times", "SETUP: Close above the zone, not just a wick", "SETUP: Volume above average", "SETUP: Entry within 3% of the level", "RISK: Stop below the base is set and risk per share is calculated", "RISK: Quantity is calculated and position value is affordable", "RISK: Target or exit method is defined", "RISK: Gap and event risk considered (results dates)", "DECISION: TAKE or SKIP written down with a reason"] },
        { h: "Common mistakes" },
        { list: ["Buying a wick as if it were a close.", "Chasing far above the level.", "Ignoring volume.", "Moving the stop lower after entry.", "Changing rules after a loss instead of creating v2."] },
        { quiz: [
          { q: "What counts as a breakout in this strategy?", options: ["Any wick above resistance", "A close above the resistance zone", "A gap in the market"], answer: 1, explain: "The rule asks for a close above the zone. A wick can fall back and trap buyers." },
          { q: "Entry ₹514, stop ₹488, risk ₹5,000. How many shares?", options: ["96", "192", "250"], answer: 1, explain: "Risk per share is ₹26. ₹5,000 ÷ ₹26 = 192.3, rounded down to 192 shares." },
          { q: "A chased entry has the same stop but is much higher. What changes?", options: ["Risk per share grows and quantity must fall", "Nothing changes", "The stop moves up automatically"], answer: 0, explain: "A higher entry with the same stop gives a bigger risk per share, so the same ₹ risk buys fewer shares and the reward target is further away." },
          { q: "Why do we run an out-of-sample test?", options: ["To change the rules after seeing results", "To check frozen rules on data we have not looked at", "To get a higher win rate"], answer: 1, explain: "Rules tuned on old data can just fit the past. Fresh untouched data is a fairer check." }
        ] }
      ] }
    ]
  });
})();
