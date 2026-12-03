window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "strat-05",
  part: "Bonus: Strategy Playbook",
  title: "Strategy 5 — Support Bounce",
  order: 105,
  time: "60–90 min",
  pages: [
    {
      title: "What are we looking for?",
      blocks: [
        { p: "**The simple idea:** price falls to a support zone where buyers stepped in before. If buyers step in again, price may bounce. The stop goes just below the zone. If the zone breaks, we are out with a small loss." },
        { v: { chart: "support-bounces", lab: false, cap: "Hypothetical Example — ABC Ltd. Look at the low points. What do they have in common?" } },
        { ask: { q: "What do the three dips have in common?", options: ["They all stop in the same price area", "They are all on Mondays", "They are all in a downtrend"], answer: 0, explain: "Three reactions in the same area make a support ZONE. Buyers showed up there more than once." } },
        { list: ["**Established support zone** with several earlier reactions", "**A clear reaction** now (a candle that shows buyers)", "**Suitable broader market**", "**Logical invalidation** just below the zone", "**Room to move up** before the next resistance"] },
        { callout: { k: "a", t: "Support is a zone, not an exact line", d: "Lows land at slightly different prices. Draw a band. Put the stop under the band, not under a single number." } },
        { v: { chart: "zone-not-line", cap: "Hypothetical Example — the lows differ by a few rupees. A band is more honest than one exact line." } }
      ]
    },
    {
      title: "Stock selection and the screener",
      blocks: [
        { p: "A screener cannot count how many times a zone held. It can only find stocks that are near an old low. You must count the reactions by eye." },
        { code: "// Pseudo-code — platform syntax can change. Verify on your platform.\nClose <= lowest Low of the last 60 days × 1.03     // near the 60-day low area\nAND Close > lowest Low of the last 60 days          // not yet broken\nAND Close > SMA(Close, 200)                         // optional: long-term uptrend filter\nAND 20-day average volume × Close > your minimum traded value" },
        { h: "Why does each condition exist?" },
        { kv: { "Near the 60-day low": "Finds stocks sitting near an old low. 60 days and 3% are examples. Freeze them before testing.", "Not yet broken": "A close below the old low means support failed.", "Close above the 200-day average (optional)": "Tests whether bouncing inside an uptrend works better. Test with and without.", "Traded value filter": "Keeps slippage lower." } },
        { h: "Manual checks the screener cannot do" },
        { list: ["Count the earlier reactions (aim for 2 or more).", "Measure the zone width.", "Check the trend into the zone.", "Check room up to the next resistance."] },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. Many 'near-support' stocks are falling knives." } }
      ]
    },
    {
      title: "Good chart vs bad chart",
      blocks: [
        { v: { pair: [{ chart: "s-sr-bounce" }, { chart: "s-sr-knife" }], cap: "Hypothetical Examples. Left: bounce inside an uptrend. Right: a stock falling fast in a strong downtrend." } },
        { list: ["✓ Left: three earlier reactions, uptrend, clear bounce, stop below the zone.", "✕ Right: a straight fall into support. No reaction. Support breaks. Catching a falling knife.", "A hammer or bullish candle at support helps only when the zone and the context are right."] },
        { v: { chart: "hammer-fail", cap: "Hypothetical Example — a hammer shape in a strong downtrend with no support. It failed." } },
        { ask: { q: "Price drops straight into a support zone with several big red candles. Should you buy at the zone?", options: ["Yes, support always holds", "No. Wait for a clear reaction. Falling fast into support may break it"], answer: 1, explain: "Support does not always hold. Strong selling can push through it. The rule asks for a clear price reaction first." } }
      ]
    },
    {
      title: "Failed trade and trade to skip",
      blocks: [
        { h: "A valid bounce that failed" },
        { v: { chart: "hammer-support", cap: "Hypothetical Example — a hammer at support. Imagine the bounce did not follow through." } },
        { p: "A trader saw support with three prior reactions, an uptrend, and a hammer at the zone. Entry ₹500, stop ₹480 below the zone. The next day price gapped below the stop at ₹472 and kept falling. The planned loss was ₹20 a share. The real loss was ₹28 a share. That is **−1.4R** because of the gap. This is why gap risk is part of the plan." },
        { reveal: { label: "Show: how can a trader plan for gaps?", text: "Use smaller size when news is due, avoid entries just before events, and accept that real losses can be bigger than 1R. In the backtest, record the true exit price (the gap open), not the stop price." } },
        { h: "A trade to skip" },
        { v: { chart: "s-sr-knife", cap: "Hypothetical Example — falling quickly into support in a strong downtrend." } },
        { p: "There is no reaction yet. The trend is down. The support is weak and the next resistance is close. **Skip.** Wait for a clear reaction, or wait for another stock." }
      ]
    },
    {
      title: "Entry, stop, size, exit",
      blocks: [
        { v: { trade: { name: "ABC Ltd.", entry: 500, stop: 480, target: 560, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — risk ₹20 a share, reward ₹60. Risk/Reward 1:3. Budget ₹5,000. Quantity 250. Position value ₹1,25,000." } },
        { steps: ["**Entry (example):** after a clear reaction at the zone, buy when a candle closes above the previous day's high.", "**Stop / invalidation:** below the bottom of the support zone. A close under the zone cancels the idea.", "**Position size:** ₹5,000 ÷ ₹20 = 250 shares.", "**Exit (example):** next resistance, or 2R–3R if there is room. If the room up is smaller than 1.5× your risk, skip.", "**Management:** keep the stop below the zone. Exit if the bounce stalls and price closes back in the zone."] },
        { callout: { k: "a", t: "Check the room to move", d: "A bounce into a nearby resistance gives little reward. Measure the distance to the next resistance before you enter." } },
        { widget: "possize" }
      ]
    },
    {
      title: "How to backtest it: rules and process",
      blocks: [
        { p: "**The question:** If I had followed these exact rules in the past, what would have happened? Let us test whether these exact rules showed a useful historical edge." },
        { h: "Strategy Rule Card — v1 (freeze before testing)" },
        { kv: { "Universe": "20–30 liquid NSE stocks named in advance", "Timeframe": "Daily", "Support definition": "A zone where price turned up at least 2 times within 90 sessions; zone width ≤ 3% of price", "Setup": "Price returns into the zone", "Entry": "Close above the previous day's high after the reaction candle", "Stop": "Below the bottom of the zone", "Exit": "Next resistance or 2R, whichever comes first", "Room rule": "Distance to resistance ≥ 1.5 × risk", "Costs": "0.05R per trade (example)" } },
        { h: "What invalidates the trade?" },
        { list: ["A close below the zone.", "No reaction within 3 sessions: cancel the trade.", "Stop hit."] },
        { h: "Avoid look-ahead bias" },
        { steps: ["Define each zone using only older candles.", "Hide the future with chart replay.", "Wait for the reaction candle before writing the plan.", "Write entry, stop, target and quantity first.", "Advance one bar at a time.", "Record failures and gaps with the real exit price."] }
      ]
    },
    {
      title: "How to backtest it: record and calculate",
      blocks: [
        { h: "How many examples?" },
        { list: ["Start with 20 trades to test your journal.", "Then at least 100 where practical.", "Compare the three situations below. Do not mix them."] },
        { v: { table: { head: ["Group to compare", "Why"], rows: [["Support bounce in an uptrend", "Buyers already in control"], ["Support bounce in a range", "Bounce between two levels"], ["Attempted bounce in a strong downtrend", "Often fails; test it, do not assume"]] }, cap: "Compare these groups separately." } },
        { v: { table: { head: ["Field", "What to write"], rows: [["Number of prior reactions", "Count"], ["Width of the zone", "% of price"], ["Trend into the zone", "Up / range / down"], ["Entry confirmation", "Exact rule"], ["Stop below zone", "Price"], ["Space to resistance", "In R"], ["Result in R", "After costs and real gap exit"], ["Rule violation?", "Yes / No"]] }, cap: "Journal fields for support tests." } },
        { kv: { "Win rate": "Winners ÷ total trades × 100", "Average winner / loser": "Average R of winners / average absolute R of losers", "Expectancy": "(Win rate × avg win) − (loss rate × avg loss)", "Profit factor": "Gross profit ÷ gross loss", "Max drawdown": "Largest peak-to-trough fall (R)", "Longest losing streak": "Most losses in a row", "Costs and slippage": "Subtract before computing R" } },
        { callout: { k: "b", t: "In-sample vs out-of-sample", d: "Freeze the rules on one period. Test untouched data later. Do not prepare for the exam after seeing the answer sheet. Past results do not guarantee future profits." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Result analysis",
      blocks: [
        { v: { equity: [1.2, -1, 1.5, -1, -1, 2, 1, -1, 1.8, -1, -1, 2.5, -1, 1.1, -1, 1.6, -1, -1, 2.2, -1, 1.3, -1, -1, 1.9, -1, 2.1, -1, -1, 1.4, -1], cap: "Example / Synthetic Data — 30 made-up trades. NOT a real result." } },
        { kv: { "Trades": "30 (13 winners, 17 losers)", "Win rate": "43.3%", "Average winner": "+1.66R", "Average loser": "−1.00R", "Expectancy": "+0.15R per trade", "Profit factor": "1.27 (21.6R ÷ 17R)", "Max drawdown": "−2.0R", "Longest losing streak": "2", "After costs (0.05R per trade)": "Net +3.1R, expectancy +0.10R" } },
        { v: { bars: [{ l: "Bounce in uptrend (12)", v: 0.3, t: "+0.30R", k: "b" }, { l: "Bounce in range (10)", v: 0.1, t: "+0.10R", k: "a" }, { l: "Bounce in downtrend (8)", v: 0.0, t: "0.00R", k: "r" }], note: "Example / Synthetic Data — average R per trade by market situation. Made up to show how to compare." } },
        { reveal: { label: "What could a tester learn from this made-up split?", text: "In this example, attempts in a strong downtrend added nothing. A tester could write v2: 'no bounce trades in a strong downtrend' and test it on fresh data. Real data can look very different, so no conclusion is safe until you test." } },
        { takeskip: { v: { chart: "challenge-support" }, facts: { "Market": "NIFTY 50 steady (hypothetical)", "Sector": "Neutral", "Trend": "Range with repeated reactions at the zone", "Setup": "Third touch of support with a bullish close", "Entry": "₹500", "Stop": "₹480", "Exit": "₹560", "Risk/Reward": "1:3" }, answer: "take", explain: "A zone with several reactions, a clear reaction candle, a stop just below the zone and room to the next resistance. It can still fail." } }
      ]
    },
    {
      title: "Checklist card and quiz",
      blocks: [
        { h: "Printable strategy card — Support Bounce" },
        { checklist: ["MARKET: Broad market condition is acceptable", "MARKET: Sector condition is acceptable", "STOCK: Liquidity requirement is met", "STOCK: Support zone has 2+ clear prior reactions", "STOCK: Trend into the zone is not a straight collapse", "SETUP: Clear reaction candle at the zone", "SETUP: Entry confirmation rule met", "RISK: Stop below the zone; risk per share calculated", "RISK: Room to resistance is at least 1.5 × risk", "RISK: Quantity calculated; position value affordable", "RISK: Gap/event risk considered", "DECISION: TAKE or SKIP"] },
        { h: "Common mistakes" },
        { list: ["Buying because 'it is at support' with no reaction.", "Drawing one exact line instead of a zone.", "Using the strategy in a strong downtrend without testing it.", "Ignoring the next resistance.", "Moving the stop lower after the zone breaks."] },
        { quiz: [
          { q: "What makes a support zone more believable?", options: ["A name on the chart", "Several earlier reactions in the same area", "A round number"], answer: 1, explain: "Repeated reactions show many buyers used the area before." },
          { q: "Entry ₹500, stop ₹480, risk budget ₹5,000. Shares?", options: ["250", "100", "500"], answer: 0, explain: "₹5,000 ÷ ₹20 = 250 shares." },
          { q: "A gap opens below your stop. What is the real loss?", options: ["Exactly 1R", "More than 1R", "Zero"], answer: 1, explain: "You exit at the open, below the stop. The real loss is bigger than planned." },
          { q: "Why compare uptrend, range and downtrend bounces separately?", options: ["Results may differ a lot by context", "To get more trades", "It is a legal rule"], answer: 0, explain: "A single mixed average can hide the situations where the setup fails." }
        ] }
      ]
    }
  ]
});
