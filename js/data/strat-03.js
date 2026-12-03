window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "strat-03",
  part: "Bonus: Strategy Playbook",
  title: "Strategy 3 — Breakout With Volume",
  order: 103,
  time: "60–90 min",
  pages: [
    {
      title: "What are we looking for?",
      blocks: [
        { p: "**The simple idea:** a stock rests under a clear price level (resistance). Then it closes above that level, and many more shares trade than usual. The extra volume is a sign that more people took part in the move." },
        { v: { chart: "base-breakout", lab: false, cap: "Hypothetical Example — ABC Ltd. Look at the shape: trend, rest, push through. Then look at the volume bars." } },
        { ask: { q: "Which part of this chart is the 'base'?", options: ["The sharp rise on the left", "The tight sideways rest under the level", "The breakout candle"], answer: 1, explain: "The base is the tight pause under resistance. The order is: trend, base, resistance, breakout. A tight base shows sellers are running out near the level." } },
        { list: ["**Existing uptrend or constructive structure**", "**Clear resistance** that price tested before", "**Close above resistance**, not just a wick", "**Volume expansion** versus the recent average", "**Acceptable stop distance and risk/reward**"] },
        { callout: { k: "a", t: "Volume does not guarantee follow-through", d: "A high-volume breakout can still fail. Volume improves the evidence. It does not remove the risk." } },
        { h: "Suitable market condition" },
        { p: "A steady or rising market helps. In a falling market breakouts fail more often. Test this yourself: record the market condition on every trade." }
      ]
    },
    {
      title: "Stock selection and the screener",
      blocks: [
        { code: "// Pseudo-code — platform syntax can change. Verify on your platform.\nClose > EMA(50)\nAND EMA(20) > EMA(50)\nAND Close >= highest High of the previous 20 days\nAND Volume > SMA(Volume, 20)\nAND 20-day average volume × Close > your minimum traded value" },
        { h: "Why does each condition exist?" },
        { kv: { "Close > EMA(50) and EMA(20) > EMA(50)": "We want breakouts that happen inside an uptrend, not against a falling one.", "Close >= prior 20-day high": "A simple, objective definition of 'at or above the recent high'. 20 is an example. Freeze the number before testing.", "Volume > 20-day average": "Shows more participation than normal. A stricter rule (like 1.5×) is also possible. Test one, not both.", "Traded value filter": "Thin stocks have gaps between buy and sell prices. Slippage can eat the edge." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. A screener cannot see a messy range, a long upper wick or a late entry." } },
        { h: "What the screener cannot check" },
        { list: ["Is the base tight and clear, or messy?", "Is the stop close enough?", "Is the market healthy?", "Has the stock already run too far?"] }
      ]
    },
    {
      title: "Good breakout vs weak breakout",
      blocks: [
        { v: { pair: [{ chart: "breakout-close" }, { chart: "breakout-wick" }], cap: "Hypothetical Examples. Left: GOOD. Right: WEAK. Compare the closes and the volume bars." } },
        { v: { table: { head: ["", "Good breakout", "Weak breakout"], rows: [["Level", "Clear resistance, tested before", "No clear level"], ["Base", "Tight, tidy", "Messy range"], ["Candle", "Strong close above the level", "Large upper wick, closes back inside"], ["Volume", "Expands strongly", "Low or normal"], ["Entry", "Close to the level", "Late, far above the stop"], ["Risk/Reward", "Manageable stop, room to run", "Poor"]] }, cap: "Good vs weak breakout checklist." } },
        { ask: { q: "A candle pokes above resistance but closes below it. Volume is low. What is it?", options: ["A strong breakout", "A weak attempt, wait for a close above", "A guaranteed sell signal"], answer: 1, explain: "A wick above a level is not a close above it. Without a close and volume it is only an attempt." } }
      ]
    },
    {
      title: "Failed trade and trade to skip",
      blocks: [
        { h: "A valid breakout that failed" },
        { v: { chart: "failed-breakout-stop", cap: "Hypothetical Example — ABC Ltd. Entry ₹121, stop ₹116. The breakout failed and the stop was hit." } },
        { p: "The trader waited for a close above resistance. Volume was higher than average. Entry ₹121, stop ₹116, risk ₹5. Price slipped back under the level in a few days and hit the stop. **−1R.** The setup met every rule. Breakouts fail often enough that the stop is part of the plan." },
        { reveal: { label: "Show: how can a trader reduce damage from failed breakouts?", text: "Keep the stop close and fixed. Size by the stop distance. Do not average down. Record every failure in the journal. A normal set of tests includes many failed breakouts. If you only remember the winners you will overestimate the edge." } },
        { h: "A trade to skip" },
        { v: { chart: "breakout-vol-weak", cap: "Hypothetical Example — breakout on weak volume that stalls. Skip or wait." } },
        { p: "Price crosses the level on low volume and then drifts. There is no strong close and no expansion. **Skip.** The rule needs volume expansion. This candidate does not meet it." }
      ]
    },
    {
      title: "Entry, stop, size, exit",
      blocks: [
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 960, target: 1080, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — risk ₹40 per share. Risk budget ₹5,000. Quantity 125. Position value ₹1,25,000." } },
        { steps: ["**Entry (example):** next session after the breakout close, buy when price trades above the breakout candle's high.", "**Stop / invalidation:** below the breakout candle's low or below the base low. Choose one rule and freeze it.", "**Position size:** ₹5,000 ÷ ₹40 = 125 shares.", "**Exit (example):** 2R target at ₹1,080, or a close back inside the base.", "**Management:** keep the stop; consider moving it to breakeven only after a defined gain, and test that choice separately."] },
        { v: { chart: "trade-plan-long", cap: "Plan on a chart: entry, stop, target." } },
        { callout: { k: "a", t: "Chasing is the usual mistake", d: "If price is already far above the level, the stop is far away and the risk per share is large. That means fewer shares, or a skip." } },
        { widget: "possize" }
      ]
    },
    {
      title: "How to backtest it: rules and process",
      blocks: [
        { p: "**The question:** If I had followed these exact rules in the past, what would have happened? Let us test whether these exact rules showed a useful historical edge." },
        { h: "Strategy Rule Card — v1 (freeze before testing)" },
        { kv: { "Universe": "20–30 liquid NSE stocks named in advance", "Timeframe": "Daily", "Market filter": "NIFTY 50 above its 50 EMA (example)", "Resistance": "Highest high of the previous 20 sessions", "Breakout close": "Close above that high", "Minimum volume": "Volume > 20-day average (test 1.5× as v2)", "Entry timing": "Next session, above the breakout candle's high", "Stop": "Below the breakout candle's low", "Exit": "2R or close back under the level", "Max holding": "15 sessions", "Costs": "0.05R per trade (example)" } },
        { h: "What invalidates the trade?" },
        { list: ["A close back below the old resistance within the stop distance.", "The stop is hit.", "No entry trigger next session means no trade. Do not enter late."] },
        { h: "Avoid look-ahead bias" },
        { steps: ["Go back in time and hide future candles.", "Decide using only information up to the breakout close.", "Write entry, stop, target, quantity BEFORE revealing the next bar.", "Move one bar at a time. Apply the exit rule.", "Do not skip breakouts that failed. They count."] }
      ]
    },
    {
      title: "How to backtest it: record and calculate",
      blocks: [
        { h: "How many examples?" },
        { list: ["First 20 trades to prove the journal works.", "Then at least 100 setups where practical.", "Cover strong, sideways and weak markets."] },
        { h: "Test these groups separately" },
        { list: ["High-volume breakouts vs low-volume breakouts", "Tight consolidations vs loose consolidations", "Strong-market breakouts vs weak-market breakouts"] },
        { v: { table: { head: ["Field", "What to write"], rows: [["Resistance level and lookback", "Price and days"], ["Base length and tightness", "Sessions, % range"], ["Breakout candle", "Close position, upper wick"], ["Volume vs 20-day average", "Ratio"], ["Entry / stop / exit", "Prices"], ["Quantity and costs", "Shares, brokerage, taxes, slippage"], ["Market regime", "Strong / sideways / weak"], ["Result in R", "After costs"], ["MFE / MAE and holding days", "Best and worst excursion, sessions"], ["Rule violation?", "Yes / No"]] }, cap: "Journal fields for breakout tests." } },
        { kv: { "Win rate": "Winners ÷ total trades × 100", "Average winner / loser": "Average R of winners / average absolute R of losers", "Expectancy": "(Win rate × avg win) − (loss rate × avg loss)", "Profit factor": "Gross profit ÷ gross loss", "Max drawdown": "Largest peak-to-trough fall (R)", "Longest losing streak": "Most losses in a row", "Costs and slippage": "Breakouts often have more slippage. Add it." } },
        { callout: { k: "b", t: "In-sample vs out-of-sample", d: "Freeze rules on one period. Test untouched data later. Do not prepare for the exam after seeing the answer sheet. Past results do not guarantee future profits." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Result analysis",
      blocks: [
        { v: { equity: [3, -1, -1, -1, 2.5, -1, 4, -1, -1, 1.2, -1, -1, 3.5, -1, -1, -1, 2, -1, 5, -1, -1, 1.5, -1, -1, 2.8, -1, -1, 0.6, -1, 3.1], cap: "Example / Synthetic Data — 30 made-up trades. NOT a real result. Notice the long losing runs." } },
        { kv: { "Trades": "30 (11 winners, 19 losers)", "Win rate": "36.7%", "Average winner": "+2.65R", "Average loser": "−1.00R", "Expectancy": "+0.34R per trade", "Profit factor": "1.54 (29.2R ÷ 19R)", "Max drawdown": "−3.0R", "Longest losing streak": "3", "After costs (0.05R per trade)": "Net +8.7R, expectancy +0.29R" } },
        { v: { bars: [{ l: "High-volume (18 trades)", v: 0.55, t: "+0.55R", k: "b" }, { l: "Low-volume (12 trades)", v: 0.03, t: "+0.03R", k: "a" }, { l: "Tight base (15 trades)", v: 0.6, t: "+0.60R", k: "b" }, { l: "Loose base (15 trades)", v: 0.08, t: "+0.08R", k: "a" }], note: "Example / Synthetic Data — average R per trade by group (rounded). Made up to show HOW to compare." } },
        { reveal: { label: "What would you do with a comparison like this?", text: "In this made-up example, low-volume and loose-base breakouts added little. A tester could write a NEW version (v2) that excludes them, then test v2 on fresh data. Changing v1 and re-reading the same trades would be cheating. Real data may look very different." } },
        { takeskip: { v: { chart: "challenge-breakout" }, facts: { "Market": "NIFTY 50 in an uptrend (hypothetical)", "Sector": "Strong", "Trend": "Uptrend", "Setup": "Close above resistance with a large volume spike", "Entry": "₹1,000", "Stop": "₹960", "Exit": "₹1,080", "Risk/Reward": "1:2" }, answer: "take", explain: "A clear level, a strong close, volume expansion and a close stop with 1:2 reward. It can still fail, but all written rules are met." } }
      ]
    },
    {
      title: "Checklist card and quiz",
      blocks: [
        { h: "Printable strategy card — Breakout With Volume" },
        { checklist: ["MARKET: Broad market condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Uptrend or constructive structure", "STOCK: Clear, tested resistance and a tight base", "SETUP: Close above resistance (not just a wick)", "SETUP: Volume above the frozen threshold", "RISK: Stop and risk per share calculated", "RISK: Quantity calculated; position value affordable", "RISK: Entry is not far above the level", "RISK: Exit defined; gap/event risk considered", "DECISION: TAKE or SKIP"] },
        { h: "Common mistakes" },
        { list: ["Buying a wick above resistance.", "Ignoring the stop distance on late entries.", "Counting a volume spike as proof.", "Testing only the breakouts that worked.", "Changing the volume rule after each failure."] },
        { quiz: [
          { q: "What is a strong breakout close?", options: ["A wick above the level", "A candle that closes clearly above the level", "Any green candle"], answer: 1, explain: "The close is the market's final vote for that day. A wick can be rejected." },
          { q: "Entry ₹1,000, stop ₹960, risk budget ₹5,000. Shares?", options: ["125", "50", "200"], answer: 0, explain: "₹5,000 ÷ ₹40 = 125 shares." },
          { q: "Why test high-volume and low-volume breakouts separately?", options: ["To see whether the volume rule adds value", "Because exchanges require it", "No reason"], answer: 0, explain: "Separate groups show whether the filter helps. Do not assume it does." },
          { q: "Your test shows a 37% win rate and positive expectancy. Is that possible?", options: ["No", "Yes, if winners are much bigger than losers", "Only with leverage"], answer: 1, explain: "Average winner +2.65R against −1R losers can give positive expectancy with a low win rate." }
        ] }
      ]
    }
  ]
});
