window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "strat-04",
  part: "Bonus: Strategy Playbook",
  title: "Strategy 4 — Breakout and Retest",
  order: 104,
  time: "60–90 min",
  pages: [
    {
      title: "What are we looking for?",
      blocks: [
        { p: "**The simple idea:** price closes above resistance. Then it comes back to the same area. If the old resistance now works as support, and buyers show up again, that is the entry. We trade the second look, not the first." },
        { v: { chart: "breakout-retest-good", lab: false, cap: "Hypothetical Example — ABC Ltd. Watch what price does after it breaks the level." } },
        { ask: { q: "What happened at the marked area after the breakout?", options: ["Price returned to the old resistance and held it as support", "Price crashed through support", "Price never came back"], answer: 0, explain: "This is called a breakout retest. Old resistance turned into support. Buyers entered again and price bounced." } },
        { steps: ["Resistance is established (tested before).", "Price closes above resistance.", "Price returns toward the old resistance.", "The old resistance may act as support.", "Price shows confirmation.", "Entry and invalidation are defined."] },
        { h: "Suitable market condition" },
        { p: "A trending or steady market where breakouts get tested and held. In weak markets many retests fail." },
        { callout: { k: "a", t: "The price of waiting", d: "If price breaks out and never comes back, you miss the trade. If it comes back and fails, you take a loss or stay out. Both are part of this strategy." } }
      ]
    },
    {
      title: "Stock selection and the screener",
      blocks: [
        { list: ["Clear, repeatedly tested resistance.", "A real breakout close above it.", "Price now back near the old level (within a set distance).", "Trend and market not against you.", "Enough liquidity."] },
        { code: "// Pseudo-code — platform syntax can change. Verify on your platform.\n// Step 1: breakout happened in the last 10 sessions\nHighest Close of last 10 days > highest High of the 20 days before that\n// Step 2: price is back near the old level\nAND Close <= old resistance × 1.03\nAND Close >= old resistance × 0.99\nAND Close > EMA(50)\nAND 20-day average volume × Close > your minimum traded value" },
        { h: "Why does each condition exist?" },
        { kv: { "Breakout in last 10 sessions": "Keeps the retest 'fresh'. An old breakout is a different setup.", "Close within +3% / −1% of the old level": "Finds stocks that came back to test the level. The band is an example. Freeze it before testing.", "Close > EMA(50)": "Avoids stocks that already lost the trend.", "Traded value filter": "Retest entries need a clean stop. Thin stocks often jump past it." } },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. A screener cannot tell whether the old level is holding as support." } }
      ]
    },
    {
      title: "Good chart vs bad chart",
      blocks: [
        { v: { pair: [{ chart: "breakout-retest-good" }, { chart: "retest-fail" }], cap: "Hypothetical Examples. Left: the retest holds. Right: the retest fails and price falls back through the level." } },
        { list: ["✓ Left: price comes back, touches the old level, holds, and a confirming candle forms.", "✕ Right: price comes back and closes below the old level. The idea is wrong. No entry.", "Compare the entry: on the left you can place the stop just below the retest low. The risk is small."] },
        { h: "Immediate entry vs retest entry" },
        { v: { table: { head: ["", "Immediate breakout entry", "Retest entry"], rows: [["Entry", "On the breakout", "After price returns and holds"], ["Stop distance", "Often larger", "Often smaller (below retest low)"], ["Missed-trade risk", "Low", "High: price may never return"], ["Failed-retest risk", "Not applicable", "Price may fail at the level"], ["Patience needed", "Little", "A lot"]] }, cap: "Neither is better. They have different costs. Test both." } },
        { ask: { q: "Price broke out and then rose for 20 days without ever coming back. What happened to a retest trader?", options: ["Nothing, they won", "They missed the trade, and that is a normal cost of waiting", "They lost money"], answer: 1, explain: "No retest means no entry. The trade is missed. Record it as a missed trade in your backtest so you see the full picture." } },
        { v: { chart: "breakout-no-retest", cap: "Hypothetical Example — breakout that never retests. Missed trade." } }
      ]
    },
    {
      title: "Failed trade and trade to skip",
      blocks: [
        { h: "A valid retest entry that failed" },
        { v: { chart: "retest-fail", cap: "Hypothetical Example — XYZ Ltd. The retest looked fine at first." } },
        { p: "Price returned to the old resistance. A strong candle closed above the previous day's high. The trader entered with a stop just below the retest low. Two days later price closed back under the level and hit the stop. **−1R.** The process was correct. Retests fail. That is the price of the strategy." },
        { reveal: { label: "Show: what did the trader do right?", text: "The stop was set BEFORE entry and was small. The position size matched the risk. The loss was recorded without changing the rules. A failed retest is information, not a reason to switch strategy after one trade." } },
        { h: "A trade to skip" },
        { v: { chart: "false-breakout", cap: "Hypothetical Example — breakout that closed back inside the range within two days." } },
        { p: "The 'breakout' was only a false breakout. There is no valid old resistance acting as support, because price never really left the range. A retest rule cannot apply. **Skip.**" }
      ]
    },
    {
      title: "Entry, stop, size, exit",
      blocks: [
        { v: { trade: { name: "ABC Ltd. (retest entry)", entry: 128, stop: 115.5, target: 153, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — entry ₹128, stop ₹115.5 below the retest low, target ₹153 (2R). Risk ₹12.5 a share. Budget ₹5,000. Quantity 400." } },
        { steps: ["**Entry (example):** after a retest that holds, buy when price closes above the previous day's high.", "**Stop / invalidation:** below the retest low. A close back below the old resistance cancels the idea.", "**Position size:** ₹5,000 ÷ ₹12.5 = 400 shares. Position value ₹51,200.", "**Exit (example):** 2R target, or exit if price closes below the old resistance.", "**Management:** keep the stop below the retest low. Move it up only under new swing lows."] },
        { callout: { k: "a", t: "Set a waiting limit", d: "Decide in advance how many sessions you will wait for a retest (for example 10). After that, the trade is cancelled. Do not chase later." } },
        { widget: "possize" }
      ]
    },
    {
      title: "How to backtest it: rules and process",
      blocks: [
        { p: "**The question:** If I had followed these exact rules in the past, what would have happened? Let us test whether these exact rules showed a useful historical edge." },
        { h: "Strategy Rule Card — v1 (freeze before testing)" },
        { kv: { "Universe": "20–30 liquid NSE stocks named in advance", "Timeframe": "Daily", "Market filter": "NIFTY 50 above its 50 EMA (example)", "Original resistance": "Highest high of the previous 20 sessions before the breakout", "Breakout": "Close above that level", "Retest window": "Within 10 sessions after the breakout", "Retest zone": "Low touches within 1% of the old level; no close below it", "Entry trigger": "Close above the previous day's high", "Stop": "Below the retest low", "Exit": "2R, or close below the old level", "Costs": "0.05R per trade (example)" } },
        { h: "What invalidates the trade?" },
        { list: ["A close below the old resistance before entry.", "No retest within the waiting window: record a MISSED trade.", "The stop is hit."] },
        { h: "Avoid look-ahead bias" },
        { steps: ["Hide the future with chart replay.", "Mark the old resistance using only older candles.", "After the breakout, advance bar by bar. Do not peek.", "Write entry, stop, target, quantity before the next bar.", "If no retest occurs inside the window, log the miss and move on."] }
      ]
    },
    {
      title: "How to backtest it: record and calculate",
      blocks: [
        { h: "How many examples?" },
        { list: ["First 20 trades to prove your rules and journal work.", "Then at least 100 breakouts where practical — including those that never retested.", "Cover strong, sideways and weak markets."] },
        { v: { table: { head: ["Field", "What to write"], rows: [["Original resistance", "Price"], ["Breakout date", "Date"], ["Retest occurred?", "Yes / No (missed trade)"], ["Sessions before retest", "Number"], ["Retest depth", "% below the old level"], ["Confirmation trigger", "Exact rule"], ["Stop below structure", "Price"], ["Entry / exit / quantity / costs", "Details"], ["Result in R", "After costs"], ["Rule violation?", "Yes / No"]] }, cap: "Journal fields. Missed trades are rows too." } },
        { p: "**Why record the misses?** If you only count the retests that worked, you will never see the cost of waiting. For every breakout, ask: what would an immediate entry have done? Keep that as a separate column." },
        { kv: { "Win rate": "Winners ÷ total trades × 100", "Average winner / loser": "Average R of winners / average absolute R of losers", "Expectancy": "(Win rate × avg win) − (loss rate × avg loss)", "Profit factor": "Gross profit ÷ gross loss", "Max drawdown": "Largest peak-to-trough fall (R)", "Longest losing streak": "Most losses in a row", "Costs and slippage": "Subtract before computing R" } },
        { callout: { k: "b", t: "In-sample vs out-of-sample", d: "Freeze the rules on one period. Test untouched data later. Do not prepare for the exam after seeing the answer sheet. Past results do not guarantee future profits." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Result analysis",
      blocks: [
        { v: { table: { head: ["Example / Synthetic Data", "Count", "Share"], rows: [["Breakouts found", "45", "100%"], ["Retest happened (trade taken)", "30", "67%"], ["Never retested (missed trade)", "15", "33%"]] }, cap: "Example / Synthetic Data — how many breakouts turned into trades. Made up." } },
        { v: { equity: [2, -1, -1, 1.8, -1, -1, 2.2, -1, -1, 3, -1, 1.5, -1, -1, 2, -1, 1.4, -1, -1, 2.6, -1, -1, 1.9, -1, -1, 2.4, -1, 1.6, -1, -1], cap: "Example / Synthetic Data — 30 made-up retest trades. NOT a real result." } },
        { kv: { "Trades": "30 (11 winners, 19 losers)", "Win rate": "36.7%", "Average winner": "+2.04R", "Average loser": "−1.00R", "Expectancy": "+0.11R per trade", "Profit factor": "1.18 (22.4R ÷ 19R)", "Max drawdown": "−2.2R", "Longest losing streak": "2", "After costs (0.05R per trade)": "Net +1.9R, expectancy +0.06R" } },
        { reveal: { label: "How should a tester read this thin result?", text: "After costs the edge is tiny. A different sample could show zero or negative expectancy. The missed trades also matter: 15 breakouts never retested, and the test must compare them with immediate entries. The honest answer is 'not enough evidence', so keep testing or change the rule as v2 on new data." } },
        { takeskip: { v: { chart: "retest-fail" }, facts: { "Market": "NIFTY 50 sideways (hypothetical)", "Sector": "Neutral", "Trend": "Breakout failed to hold", "Setup": "Retest of old level, price already closed below it", "Entry": "₹110", "Stop": "₹104", "Exit": "₹120", "Risk/Reward": "1:1.7" }, answer: "skip", explain: "The retest rule needs the old resistance to hold. Price has already closed below it. The setup is no longer valid, even though the reward looks acceptable." } }
      ]
    },
    {
      title: "Checklist card and quiz",
      blocks: [
        { h: "Printable strategy card — Breakout and Retest" },
        { checklist: ["MARKET: Broad market condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Resistance was clear and tested before", "STOCK: A real close above resistance happened", "SETUP: Price returned inside the waiting window", "SETUP: Old level holds (no close below it)", "SETUP: Confirmation rule met", "RISK: Stop below retest low; risk per share calculated", "RISK: Quantity calculated; position value affordable", "RISK: Exit defined; gap/event risk considered", "DECISION: TAKE or SKIP"] },
        { h: "Common mistakes" },
        { list: ["Buying the retest without confirmation.", "Waiting forever and then chasing.", "Not recording missed trades.", "Treating a false breakout as a real one.", "Ignoring the market trend."] },
        { quiz: [
          { q: "What is the main cost of waiting for a retest?", options: ["Higher brokerage", "Price may never return, so the trade is missed", "A bigger stop"], answer: 1, explain: "No retest, no trade. That is the trade-off." },
          { q: "Entry ₹128, stop ₹115.5, risk budget ₹5,000. Shares?", options: ["400", "250", "100"], answer: 0, explain: "₹5,000 ÷ ₹12.5 = 400 shares." },
          { q: "Price closes below the old resistance during the retest. What now?", options: ["Add more shares", "The retest has failed. Skip", "Lower the stop"], answer: 1, explain: "The idea needs the old level to hold. A close below it cancels the setup." },
          { q: "Why record missed trades in the backtest?", options: ["To see the real cost of waiting", "To increase the win rate", "It is not needed"], answer: 0, explain: "Ignoring misses makes the strategy look better than it is." }
        ] }
      ]
    }
  ]
});
