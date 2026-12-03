window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "strat-01",
  part: "Bonus: Strategy Playbook",
  title: "Strategy 1 — 20 EMA Pullback",
  order: 101,
  time: "60–90 min",
  pages: [
    {
      title: "What are we looking for?",
      blocks: [
        { p: "**The simple idea:** a stock is in a clear uptrend. It takes a short rest and moves back toward its **20 EMA** (a fast moving average of the last 20 closes). If buyers step in again, the trend may continue. We want to join the trend after the rest, not at the top." },
        { v: { chart: "pullback-ema20", lab: false, cap: "Hypothetical Example — ABC Ltd. Look at the two times price comes down to the 20 EMA. Read the chart before you read the labels." } },
        { ask: { q: "On the FIRST touch of the 20 EMA (left side), what should a rule-based trader do?", options: ["Buy at once, because price touched the EMA", "Wait: check structure and look for the written confirmation rule", "Sell short, because price is falling"], answer: 1, explain: "A touch is not a signal. On the first touch price kept falling and there was no confirming candle. On the second touch a confirming candle appeared. The rule decides, not the line." } },
        { callout: { k: "a", t: "Touching the 20 EMA is NOT a buy signal", d: "The EMA is only a place to look. You still need a valid uptrend, a pullback that keeps structure, and a confirmation candle." } },
        { h: "Why might it make sense?" },
        { list: ["Trends often move in waves: push up, rest, push up again.", "A pullback can give a closer stop than buying after a big run.", "A fast average like the 20 EMA gives a simple reference for 'normal' rests."] },
        { h: "Suitable market condition" },
        { p: "The strategy needs a trending market. A calm or rising NIFTY 50 helps. In a sideways market the price crosses the EMA again and again (a whipsaw), and the setup fails often." }
      ]
    },
    {
      title: "Stock selection and the screener",
      blocks: [
        { h: "Stock-selection conditions" },
        { list: ["Price is above the 50 EMA.", "20 EMA is above the 50 EMA, and the 50 EMA is rising.", "Higher highs and higher lows are visible on the chart.", "Price is close to the 20 EMA or a nearby support.", "Enough daily traded value, so you can enter and exit without moving the price."] },
        { h: "Example screener (pseudo-code)" },
        { code: "// Pseudo-code — platform syntax can change. Verify on your platform.\nClose > EMA(50)\nAND EMA(20) > EMA(50)\nAND EMA(50) today > EMA(50) 5 days ago\nAND Close is within 3% of EMA(20)\nAND 20-day average volume × Close > your minimum traded value (example: ₹5 crore)" },
        { h: "Why does each condition exist?" },
        { kv: { "Close > EMA(50)": "Keeps us on the side of the medium-term trend.", "EMA(20) > EMA(50)": "Fast average above slow average means recent prices are stronger.", "EMA(50) is rising": "Avoids stocks where the slow average is flat or falling.", "Within 3% of EMA(20)": "Finds stocks that are resting near the average right now. The 3% is an example. Freeze your number before testing.", "Traded value filter": "Thin stocks have wide gaps between buy and sell prices. That raises slippage." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. The screener only builds a shortlist." } }
      ]
    },
    {
      title: "Good chart vs bad chart",
      blocks: [
        { v: { pair: [{ chart: "s-ema20-good" }, { chart: "s-ema20-deep" }], cap: "Left: healthy pullback that holds. Right: pullback that is too deep and damages the structure. Both are Hypothetical Examples." } },
        { list: ["✓ Left: HH and HL, price above rising 20 and 50 EMA, pullback stays above the last swing low.", "✓ Left: entry only after a confirming candle closes above the prior day's high.", "✕ Right: price falls through the 50 EMA and breaks the last higher low. The uptrend idea is gone. Skip.", "✕ Right: a deep pullback needs a bigger stop or has no valid stop. Risk grows."] },
        { ask: { q: "Look at the sideways chart. Is this a valid 20 EMA pullback setup?", options: ["Yes, price touches the EMA many times", "No, there is no uptrend. The EMA touches mean nothing here"], answer: 1, explain: "In a range the price crosses the EMA both ways. Touches are random. There are no HH and HL and the 50 EMA is not rising. Skip." } },
        { v: { chart: "s-ema20-whipsaw", cap: "Hypothetical Example — sideways whipsaw. Many EMA touches, no trend." } }
      ]
    },
    {
      title: "Failed trade and trade to skip",
      blocks: [
        { h: "A valid setup that still lost" },
        { v: { chart: "pullback-fail", cap: "Hypothetical Example — ABC Ltd. On entry day every rule was met. The trend then turned." } },
        { p: "All rules were true on the entry day: price above rising 20 and 50 EMA, pullback near the EMA, confirming candle. The next days brought a lower high and a lower low. The stop was hit. Loss: **−1R**. The trader followed the plan, so this is an **acceptable loss**, not a mistake." },
        { reveal: { label: "Show: what should the trader do after this loss?", text: "Write it in the journal with the screenshot. Mark 'Rule violation: No'. Do NOT change the rule because of one loss. If you want a different rule, create Strategy v2 and test it separately." } },
        { h: "A trade to skip: late entry, poor risk/reward" },
        { v: { trade: { name: "XYZ Ltd. (late entry)", entry: 1000, stop: 920, target: 1060 }, cap: "Hypothetical Example — the stop is far away because price ran up before entry." } },
        { p: "Risk is ₹80 a share. Reward to the next resistance is only ₹60. That is a risk/reward of about 1:0.75. The setup looks fine on the chart, but the **trade** is poor. Skip, or wait for a better entry." }
      ]
    },
    {
      title: "Entry, stop, size, exit",
      blocks: [
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — risk 1% of ₹5,00,000 = ₹5,000. Risk per share ₹50. Quantity 100." } },
        { v: { chart: "trade-plan-long", cap: "Hypothetical plan on a pullback chart: Entry, Stop below the last swing low, Target at 2R." } },
        { steps: ["**Entry rule (example):** after price pulls back near the 20 EMA, enter when a candle closes above the previous day's high.", "**Stop / invalidation:** just below the pullback low (the last higher low). If price closes below it, the idea is wrong.", "**Position size:** quantity = accepted risk ÷ risk per share = ₹5,000 ÷ ₹50 = 100 shares.", "**Exit rule (example):** sell at 2R (₹1,100), or exit if price closes below the 20 EMA twice in a row. Freeze one rule before testing.", "**Management:** move the stop up only under new higher lows. Never move it down."] },
        { callout: { k: "a", t: "Real life is messier", d: "Brokerage, taxes, slippage and overnight gaps make a real loss bigger than 1R. A stock can open below your stop. Include costs in every test." } },
        { widget: "possize" }
      ]
    },
    {
      title: "How to backtest it: rules and process",
      blocks: [
        { p: "**The question:** If I had followed these exact rules in the past, what would have happened? Let us test whether these exact rules showed a useful historical edge. We do not claim the strategy works until the test says so." },
        { h: "Strategy Rule Card — v1 (freeze before testing)" },
        { kv: { "Universe": "20–30 liquid NSE stocks you can name in advance (e.g. NIFTY 50 members)", "Timeframe": "Daily candles", "Market filter": "NIFTY 50 close above its 50 EMA (example)", "Setup": "Close > 50 EMA; 20 EMA > 50 EMA; 50 EMA rising; HH/HL intact", "Pullback zone": "Price within 3% of the 20 EMA", "Entry": "Close above previous day's high after the pullback", "Stop": "Below the pullback low", "Exit": "2R target, or two closes below the 20 EMA", "Max holding": "20 sessions", "Costs": "Assume 0.05R per trade (example)" } },
        { h: "What invalidates the trade?" },
        { list: ["Price closes below the pullback low (stop).", "Price closes below the 50 EMA before entry. Setup is dead.", "Rules change after you see the result. That is a new version (v2)."] },
        { h: "Avoid look-ahead bias" },
        { steps: ["Go to an older date on a chart-replay tool.", "Hide the future candles.", "Decide using only information that existed that day.", "Write entry, stop, target and quantity BEFORE you reveal more bars.", "Move forward one bar at a time and apply the exit rule.", "Never pick a setup because you already see it won."] }
      ]
    },
    {
      title: "How to backtest it: record and calculate",
      blocks: [
        { h: "How many examples?" },
        { list: ["Start with **20 trades** only to check that your rules and journal are usable.", "Then aim for **at least 100 setups** where practical. 100 is a learning benchmark, not proof.", "Test different markets: strong uptrend, sideways, bearish, high and low volatility."] },
        { h: "What to record for every trade" },
        { v: { table: { head: ["Field", "What to write"], rows: [["Trade ID / date / symbol", "Unique number, setup date, stock"], ["Market regime", "Bullish / sideways / bearish"], ["Distance to 20 EMA", "% between close and EMA"], ["Pullback depth", "% from swing high to pullback low"], ["Volume in pullback", "Low / normal / high"], ["Entry / stop / exit", "Prices"], ["Quantity and costs", "Shares, brokerage, taxes, slippage"], ["Result in R", "Net result ÷ initial risk"], ["MFE / MAE", "Best and worst price during the trade"], ["Holding days", "Sessions held"], ["Rule violation?", "Yes / No"], ["Screenshot and notes", "Before and after"]] }, cap: "Compare shallow vs deep pullbacks and strong vs sideways markets. Do not tune the EMA distance after every loss." } },
        { h: "Formulas" },
        { kv: { "Win rate": "Winning trades ÷ total trades × 100", "Average winner / loser": "Average R of winners / average absolute R of losers", "Expectancy": "(Win rate × avg win) − (loss rate × avg loss)", "Profit factor": "Gross profit ÷ gross loss", "Max drawdown": "Largest fall from a peak of the equity curve (in R)", "Longest losing streak": "Most losses in a row", "Costs and slippage": "Subtract them from every trade before you compute R" } },
        { p: "**Worked example (Hypothetical):** 100 trades, 45 winners at +2R, 55 losers at −1R. Expectancy = (0.45 × 2) − (0.55 × 1) = **+0.35R** per trade. Profit factor = 90 ÷ 55 = 1.64." },
        { callout: { k: "b", t: "In-sample vs out-of-sample", d: "In-sample = the period where you build and freeze the rules. Out-of-sample = a period you never touched. Test the final rules there. Do not prepare for the exam after seeing the answer sheet. Good history does not guarantee future profits." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Result analysis",
      blocks: [
        { v: { equity: [2, -1, -1, 1.5, -1, 2.5, -1, -1, 3, -1, 1, -1, 2, -1, -1, 2, 1.8, -1, -1, 2.2, -1, 0.5, -1, 3.2, -1, -1, 2, -1, 1.4, -1], cap: "Example / Synthetic Data — 30 made-up trades to practise reading results. NOT a real result. These numbers do not compare strategies." } },
        { kv: { "Trades": "30 (13 winners, 17 losers)", "Win rate": "43.3%", "Average winner": "+1.93R", "Average loser": "−1.00R", "Expectancy": "+0.27R per trade (0.433 × 1.93 − 0.567 × 1.00)", "Profit factor": "1.48 (25.1R gross profit ÷ 17R gross loss)", "Max drawdown": "−2.0R", "Longest losing streak": "2", "After costs (0.05R per trade)": "Net +6.6R, expectancy +0.22R" } },
        { reveal: { label: "What do these numbers NOT tell us?", text: "Thirty trades is a small sample. The result may change with more data or another market period. The test period was not checked out-of-sample. Drawdown can be deeper in real life. So we cannot say the strategy works. We can say: keep testing." } },
        { ask: { q: "A win rate of 43% sounds low. Is the strategy automatically bad?", options: ["Yes, below 50% always loses", "No. What matters is win rate together with the size of wins and losses"], answer: 1, explain: "Winners average +1.93R and losers −1R, so the expectancy is positive in this example. Win rate alone does not decide anything." } },
        { takeskip: { v: { chart: "challenge-uptrend-pullback", ans: false }, facts: { "Market": "NIFTY 50 above a rising 50 EMA (hypothetical)", "Sector": "Neutral to positive", "Trend": "HH/HL, 20 EMA above 50 EMA", "Setup": "Pullback to rising 20 EMA, confirming candle closes above previous high", "Entry": "₹1,000", "Stop": "₹950 (below pullback low)", "Exit": "₹1,100 (2R)", "Risk/Reward": "1:2" }, answer: "take", explain: "Every written rule is met: trend, structure, pullback to the EMA zone, confirmation, a logical stop and 1:2 risk/reward. It can still lose. Taking it is a decision about the process, not about the result." } }
      ]
    },
    {
      title: "Checklist card and quiz",
      blocks: [
        { h: "Printable strategy card — 20 EMA Pullback" },
        { checklist: ["MARKET: Broad market condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Close > 50 EMA; 20 EMA > 50 EMA; 50 EMA rising", "STOCK: HH/HL structure is intact", "SETUP: Pullback is near the 20 EMA zone and keeps structure", "SETUP: Confirmation candle rule is met (not just a touch)", "RISK: Stop below pullback low; risk per share calculated", "RISK: Quantity calculated; position value affordable", "RISK: Exit method defined; gap/event risk considered", "DECISION: TAKE or SKIP"] },
        { h: "Common mistakes" },
        { list: ["Buying every touch of the 20 EMA.", "Trading it in a sideways market.", "Using a pullback that has already broken the last higher low.", "Moving the stop down when price drops.", "Changing the EMA distance after each loss.", "Forgetting costs and gaps."] },
        { quiz: [
          { q: "What makes the 20 EMA pullback a setup, not just a touch?", options: ["The line is blue", "A valid uptrend plus structure that holds plus a confirmation rule", "The stock is cheap"], answer: 1, explain: "The EMA only marks where to look. Trend, structure and confirmation make it a setup." },
          { q: "ABC Ltd.: entry ₹1,000, stop ₹950, 1% risk of ₹5,00,000. What is the quantity?", options: ["50", "100", "500"], answer: 1, explain: "Risk ₹5,000 ÷ ₹50 per share = 100 shares." },
          { q: "A valid setup is stopped out for −1R. What is the right next step?", options: ["Widen the stop rules immediately", "Record it, mark no rule violation, keep testing the same rules", "Stop using any rules"], answer: 1, explain: "One loss is normal. Change rules only as a new version and test it separately." },
          { q: "Which result tells us the most about an edge?", options: ["One big winner", "Expectancy over a large, honest sample after costs", "A high win rate on 5 trades"], answer: 1, explain: "Expectancy after costs on many trades is the best summary. Five trades or one big win prove nothing." }
        ] }
      ]
    }
  ]
});
