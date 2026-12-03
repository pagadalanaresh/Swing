window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "capstone",
  part: "Final Capstone",
  title: "Capstone: A Complete Simulated Swing-Trading Exercise",
  order: 310,
  time: "90 min",
  pages: [
    {
      title: "The big picture",
      blocks: [
        { callout: { k: "a", t: "Hypothetical Example / Example / Synthetic Data", d: "Everything in this capstone is made up for learning. The stocks, sectors, counts and results are fictional. Nothing here is a recommendation." } },
        { p: "You will walk **one full swing-trading process** from 2,000+ stocks down to five trades. Then you will size them, manage them, journal them and analyse the results." },
        { v: { flow: ["2,000+ stocks", "Liquidity screener", "Market", "Sector", "Relative strength", "Technical screener", "20 candidates", "Chart review", "10 candidates", "Risk review", "5 watchlist", "Take / Skip"], cap: "Part 1: from a huge universe to a short watchlist." } },
        { v: { flow: ["Entry", "Stop", "Position size", "Portfolio risk", "Trade management", "Exit", "Journal", "Backtest", "Performance analysis"], cap: "Part 2: from a decision to a measured result." } },
        { p: "Our hypothetical account: **capital ₹10,00,000**. Planned risk per trade: **1% = ₹10,000**. These are educational numbers, not advice." },
        { ask: { q: "Which statement describes the screener's job in this process?", options: ["It tells me which stocks to buy", "It builds a shortlist for manual chart review", "It replaces the need for a stop"], answer: 1, explain: "A screener only shortlists. Every candidate still needs a manual chart review, a stop, a position size and a decision." } }
      ]
    },
    {
      title: "Stage 1: The universe and liquidity",
      blocks: [
        { p: "We start with a hypothetical list of **2,150 listed stocks**. Many trade too little. You may not be able to enter or leave them at a fair price." },
        { v: { table: { head: ["Liquidity filter (hypothetical rule)", "Why it exists"], rows: [["Average daily traded value above ₹5 crore (20 days)", "Large enough that your order does not move the price"], ["Price above ₹50", "Avoids very low-priced, jumpy stocks"], ["Traded on most days in the last 3 months", "Avoids stocks that sometimes do not trade at all"]] }, cap: "Liquidity rules are written down before we look at any chart." } },
        { v: { bars: [{ l: "All stocks", v: 2150, t: "2,150", k: "b" }, { l: "After liquidity filter", v: 640, t: "640", k: "g" }], note: "Example / Synthetic Data" }, },
        { reveal: { label: "Why filter for liquidity first?", text: "Low-liquidity stocks have wide bid/ask spreads and large slippage. Even a good chart can lose money if you cannot enter or exit near your planned price. Removing them first saves time and protects your results." } }
      ]
    },
    {
      title: "Stage 2: Market analysis",
      blocks: [
        { p: "Before looking at single stocks, check the **market**. In this exercise our NIFTY 50 view is hypothetical." },
        { v: { chart: "uptrend-hh-hl", cap: "Hypothetical NIFTY 50 daily chart: higher highs and higher lows." } },
        { v: { table: { head: ["Market check", "Hypothetical reading", "Verdict"], rows: [["Structure", "Higher highs and higher lows", "Up"], ["Price vs 50 EMA", "Above a rising 50 EMA", "Healthy"], ["Recent pullbacks", "Shallow, on lower volume", "Constructive"]] }, cap: "Market verdict: long setups are allowed. We still use stops." } },
        { ask: { q: "The market is in an uptrend. What does that change for our process?", options: ["Nothing. Skip the market check next time", "Long setups are allowed, and we still need stops", "We can skip risk limits"], answer: 1, explain: "A healthy market makes long setups more reasonable. It never removes risk. Stops and position sizing still apply to every trade." } }
      ]
    },
    {
      title: "Stage 3: Sector analysis",
      blocks: [
        { p: "Next, find the sectors that are doing better than the rest. Sector trends help the stock trends." },
        { v: { table: { head: ["Sector index (hypothetical)", "60-day move", "Trend", "Verdict"], rows: [["NIFTY IT", "+9%", "Up", "Strong ▲"], ["NIFTY BANK", "+6%", "Up", "Strong ▲"], ["Capital goods", "+5%", "Up", "Strong ▲"], ["Pharma", "+4%", "Gently up", "Neutral ●"], ["Auto", "+3%", "Gently up", "Neutral ●"], ["FMCG", "0%", "Sideways", "Neutral ●"], ["Energy", "−2%", "Sideways down", "Weak ▼"], ["Metals", "−5%", "Down", "Weak ▼"]] }, cap: "Example / Synthetic Data. Verdict uses text and symbols, not only colour." } },
        { v: { bars: [{ l: "After liquidity filter", v: 640, t: "640", k: "b" }, { l: "In strong or neutral sectors", v: 410, t: "410", k: "g" }], note: "Example / Synthetic Data" } },
        { reveal: { label: "What happened to the weak sectors?", text: "We drop stocks from weak sectors for this exercise. Going long against a falling sector means fighting both the sector and the market. We keep the pool 'where the wind is at our back'." } }
      ]
    },
    {
      title: "Stage 4: Relative strength",
      blocks: [
        { p: "**Relative strength** means a stock is doing better than its sector or the NIFTY over the same period. It is **not** the RSI indicator." },
        { v: { chart: "rs-compare", cap: "Hypothetical idea: a stock trending up faster than its index over the same weeks." } },
        { v: { cards: [{ t: "Relative strength (this stage)", d: "Stock return minus sector or index return over a fixed period, such as 60 days.", k: "g" }, { t: "RSI (a different tool)", d: "A momentum line from 0 to 100, built from the stock's own recent gains and losses.", k: "b" }], cap: "Two different ideas with a similar name." } },
        { v: { bars: [{ l: "In strong or neutral sectors", v: 410, t: "410", k: "b" }, { l: "Outperforming sector and NIFTY 50", v: 120, t: "120", k: "g" }], note: "Example / Synthetic Data" } },
        { ask: { q: "Hypothetical: NIFTY 50 is +4%. The sector is +8%. ABC Ltd. is +15% over 60 days. What can you say?", options: ["ABC is outperforming both the sector and the index", "ABC has an RSI above 70", "ABC must keep rising"], answer: 0, explain: "ABC beat the sector (+8%) and the index (+4%). That says nothing about its RSI, and it does not guarantee future gains." } }
      ]
    },
    {
      title: "Stage 5: The technical screener",
      blocks: [
        { p: "Now we shortlist **20 EMA pullbacks** among the 120 strong stocks. The rules are written before we look." },
        { code: "// Pseudo-code. Verify against your platform's current syntax.\nClose > EMA(50)\nAND EMA(20) > EMA(50)\nAND EMA(50) is rising\nAND Close is within 3% of EMA(20)\nAND Average traded value (20 days) > ₹5 crore" },
        { callout: { k: "r", t: "Screener result does not mean Buy", d: "Every candidate requires manual chart review. The screener only creates a list." } },
        { v: { bars: [{ l: "Outperforming stocks", v: 120, t: "120", k: "b" }, { l: "Pass technical screener", v: 20, t: "20 candidates", k: "g" }], note: "Example / Synthetic Data" } },
        { reveal: { label: "Why is there a '3% of EMA(20)' rule?", text: "It keeps only stocks that are close to the 20 EMA right now, so they are near a possible pullback entry. A stock far above the EMA is 'extended', which makes the stop distance larger and the risk/reward worse." } }
      ]
    },
    {
      title: "Stage 6: The 20 candidates",
      blocks: [
        { p: "Here are the 20 hypothetical names that passed the screener. Now we open each chart and review it by eye." },
        { v: { table: { head: ["#", "Stock (hypothetical)", "Sector", "Setup"], rows: [["1", "ABC Ltd.", "IT", "20 EMA pullback"], ["2", "XYZ Ltd.", "Banks", "Support bounce"], ["3", "PQR Ltd.", "Pharma", "Trend pullback"], ["4", "LMN Ltd.", "Auto", "Breakout (extended)"], ["5", "DEF Ltd.", "Capital goods", "Base breakout"], ["6", "GHI Ltd.", "Banks", "20 EMA pullback"], ["7", "JKL Ltd.", "IT", "Breakout"], ["8", "MNO Ltd.", "FMCG", "Tight base"], ["9", "STU Ltd.", "Auto", "Pullback"], ["10", "UVW Ltd.", "Capital goods", "Retest"], ["11", "RST Ltd.", "Banks", "Pullback"], ["12", "OPQ Ltd.", "IT", "Breakout"], ["13", "HIJ Ltd.", "Pharma", "Pullback"], ["14", "KLM Ltd.", "Banks", "Support bounce"], ["15", "NOP Ltd.", "Auto", "Breakout"], ["16", "TUV Ltd.", "FMCG", "Pullback"], ["17", "WXY Ltd.", "Capital goods", "Breakout"], ["18", "BCD Ltd.", "IT", "Pullback"], ["19", "EFG Ltd.", "Pharma", "Breakout"], ["20", "QRS Ltd.", "Banks", "Retest"]] }, cap: "Hypothetical Example. Fictional names and sectors." } },
        { ask: { q: "Does being on this list mean we should buy all 20?", options: ["Yes, they passed the rules", "No. They are only candidates for chart review", "Yes, but with half size"], answer: 1, explain: "Passing a screener says only that the numbers match. Charts can still be messy, extended, or near bad news. The review comes next." } }
      ]
    },
    {
      title: "Stage 7: Chart review (20 → 10)",
      blocks: [
        { p: "We review each chart for trend, structure, support, resistance, volume and a clear invalidation point. Here is how a good and a poor chart differ." },
        { v: { pair: [{ chart: "s-ema20-good" }, { chart: "s-ema20-whipsaw" }], cap: "Left: clean trend and pullback. Right: sideways whipsaw. The screener may list both." } },
        { v: { table: { head: ["#", "Stock", "Review result"], rows: [["11", "RST Ltd.", "Reject: pullback broke the last higher low"], ["12", "OPQ Ltd.", "Reject: wick above resistance, closed back inside, low volume"], ["13", "HIJ Ltd.", "Reject: choppy, averages tangled"], ["14", "KLM Ltd.", "Reject: falling fast into support in a downtrend"], ["15", "NOP Ltd.", "Reject: no clear resistance level"], ["16", "TUV Ltd.", "Reject: gappy, thin trading"], ["17", "WXY Ltd.", "Reject: stop too far, poor risk/reward"], ["18", "BCD Ltd.", "Reject: results due in two days (event risk)"], ["19", "EFG Ltd.", "Reject: vertical move, already extended"], ["20", "QRS Ltd.", "Reject: retest failed, closed below the zone"]] }, cap: "Ten rejected. Candidates 1 to 10 stay." } },
        { v: { bars: [{ l: "Screener candidates", v: 20, t: "20", k: "b" }, { l: "After chart review", v: 10, t: "10", k: "g" }], note: "Example / Synthetic Data" } },
        { reveal: { label: "Why reject a stock with a perfect screener match?", text: "Because the screener cannot see structure. It cannot see a failed retest, a wick-only breakout, a gap risk or upcoming results. The chart review is where judgement and your written rules meet." } }
      ]
    },
    {
      title: "Stage 8: Risk review (10 → 5)",
      blocks: [
        { p: "Now we ask about **risk** across the whole group. Do we have too many stocks from one sector? Is the stop too wide? Is there an event soon?" },
        { v: { table: { head: ["#", "Stock", "Sector", "Risk review", "Result"], rows: [["1", "ABC Ltd.", "IT", "Clear stop, 1:2 possible", "Keep"], ["2", "XYZ Ltd.", "Banks", "Tight stop below zone", "Keep"], ["3", "PQR Ltd.", "Pharma", "Healthy pullback, clear stop", "Keep"], ["4", "LMN Ltd.", "Auto", "Extended, watch only", "Keep (watchlist)"], ["5", "DEF Ltd.", "Capital goods", "Tight base, clear level", "Keep"], ["6", "GHI Ltd.", "Banks", "Same sector as XYZ", "Reject"], ["7", "JKL Ltd.", "IT", "Same sector as ABC", "Reject"], ["8", "MNO Ltd.", "FMCG", "Risk/reward only 1:1.2", "Reject"], ["9", "STU Ltd.", "Auto", "Results next week (event risk)", "Reject"], ["10", "UVW Ltd.", "Capital goods", "Same sector as DEF", "Reject"]] }, cap: "Example / Synthetic Data. Two names from one sector means one big sector bet." } },
        { v: { bars: [{ l: "After chart review", v: 10, t: "10", k: "b" }, { l: "Final watchlist", v: 5, t: "5", k: "g" }], note: "Example / Synthetic Data" } },
        { ask: { q: "GHI Ltd. has a good chart. Why was it rejected?", options: ["Its chart was bad", "It is a bank, and XYZ Ltd. already gives us bank exposure", "Banks never work"], answer: 1, explain: "Two bank stocks would react to the same sector news. That doubles one risk. A rule about sector exposure keeps the portfolio balanced." } }
      ]
    },
    {
      title: "The five-stock final watchlist",
      blocks: [
        { v: { flow: ["2,150", "640", "410", "120", "20", "10", "5"], cap: "The funnel in numbers: 2,150 → 640 → 410 → 120 → 20 → 10 → 5 (Example / Synthetic Data)." } },
        { v: { table: { head: ["Stock", "Sector", "Setup", "Planned entry", "Planned stop"], rows: [["ABC Ltd.", "IT", "20 EMA pullback", "₹1,000", "₹950"], ["XYZ Ltd.", "Banks", "Support bounce", "₹480", "₹460"], ["PQR Ltd.", "Pharma", "Healthy pullback", "₹2,400", "₹2,280"], ["LMN Ltd.", "Auto", "Extended breakout", "₹650", "₹590"], ["DEF Ltd.", "Capital goods", "Base breakout", "₹1,500", "₹1,440"]] }, cap: "Hypothetical Example. Five names, five different sectors." } },
        { p: "A name on the watchlist can still be a **SKIP** at decision time. The next two pages show the decisions." },
        { reveal: { label: "Why only five?", text: "Fewer names mean you can watch them closely and size them with care. Five trades with a 1% risk each is already ≈ 4–5% of your account at risk if all stops hit. Quality beats quantity." } }
      ]
    },
    {
      title: "Decisions A and B: ABC and XYZ",
      blocks: [
        { p: "For each stock, read the facts and the chart. Then choose **TAKE** or **SKIP**. Your answer is judged against the written rules." },
        { takeskip: { v: { chart: "s-ema20-good" }, facts: { Stock: "ABC Ltd. (Hypothetical Example)", Market: "NIFTY 50: higher highs, above rising 50 EMA", Sector: "IT: strong", Trend: "HH/HL, price above rising 20 and 50 EMA", Setup: "20 EMA pullback; entry on a close above the prior day's high", Entry: "₹1,000", Stop: "₹950 (below last higher low)", Exit: "Target ₹1,100 (2R)", "Risk/Reward": "1:2" }, answer: "take", explain: "All rules are met: market and sector support, clean trend, a pullback with confirmation, and a stop at a logical invalidation point. Risk/reward is 1:2. It can still lose, and then the loss is −1R." } },
        { takeskip: { v: { chart: "s-sr-bounce" }, facts: { Stock: "XYZ Ltd. (Hypothetical Example)", Market: "NIFTY 50: uptrend", Sector: "Banks: strong", Trend: "Uptrend with three earlier reactions at one zone", Setup: "Support bounce with a confirming candle", Entry: "₹480", Stop: "₹460 (below the support zone)", Exit: "Target ₹520 (2R)", "Risk/Reward": "1:2" }, answer: "take", explain: "A defined support zone, an uptrend, a clear confirmation and a stop just below the zone. Risk is ₹20 a share and reward is ₹40. The rules are met, so this is a TAKE." } }
      ]
    },
    {
      title: "Decisions C, D and E: PQR, LMN and DEF",
      blocks: [
        { takeskip: { v: { chart: "pullback-healthy" }, facts: { Stock: "PQR Ltd. (Hypothetical Example)", Market: "NIFTY 50: uptrend", Sector: "Pharma: neutral", Trend: "Uptrend, orderly pullback on low volume", Setup: "Trend pullback, entry on a close above the prior day's high", Entry: "₹2,400", Stop: "₹2,280 (below pullback low)", Exit: "Target ₹2,640 (2R)", "Risk/Reward": "1:2" }, answer: "take", explain: "Trend is intact, the pullback is quiet and the stop is logical. The sector is only neutral, so the trade is average rather than great, but the rules are met." } },
        { takeskip: { v: { chart: "fomo-chase" }, facts: { Stock: "LMN Ltd. (Hypothetical Example)", Market: "NIFTY 50: uptrend", Sector: "Auto: neutral", Trend: "Up, but +25% in six sessions", Setup: "Chasing an extended breakout", Entry: "₹650", Stop: "₹590 (nearest structure)", Exit: "Target ₹710", "Risk/Reward": "1:1" }, answer: "skip", explain: "The stop is far away and the target is close. Risk/reward is only 1:1, below our 1:2 rule. The move is vertical, so a pullback is likely. Skip. If price later pulls back to a proper setup, it can return to the list." } },
        { takeskip: { v: { chart: "base-breakout" }, facts: { Stock: "DEF Ltd. (Hypothetical Example)", Market: "NIFTY 50: uptrend", Sector: "Capital goods: strong", Trend: "Uptrend, then a tight base under resistance", Setup: "Breakout on higher volume, close above resistance", Entry: "₹1,500", Stop: "₹1,440 (below the base)", Exit: "Trail under higher swing lows, first target ₹1,620", "Risk/Reward": "1:2 or better" }, answer: "take", explain: "A clear level, a tight base, a strong close and volume. The stop is below the base. The rules are met. Note the earnings date check before entry, as with every trade." } },
        { reveal: { label: "Decision summary", text: "TAKE: ABC, XYZ, PQR, DEF. SKIP: LMN. The skip came from a written rule (minimum 1:2 risk/reward), not from a feeling. Four trades go forward to sizing." } }
      ]
    },
    {
      title: "Entry, stop and position size",
      blocks: [
        { p: "Position size = accepted trade risk ÷ risk per share. Accepted risk here is **₹10,000 (1% of ₹10,00,000)**. We round the quantity **down**." },
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 1000000, riskPct: 1 }, cap: "Hypothetical Example. Risk ₹50/share. Quantity = ₹10,000 ÷ ₹50 = 200 shares." } },
        { v: { table: { head: ["Stock", "Entry", "Stop", "Risk / share", "Quantity", "Position value", "Planned risk"], rows: [["ABC Ltd.", "₹1,000", "₹950", "₹50", "200", "₹2,00,000", "₹10,000"], ["XYZ Ltd.", "₹480", "₹460", "₹20", "500", "₹2,40,000", "₹10,000"], ["PQR Ltd.", "₹2,400", "₹2,280", "₹120", "83", "₹1,99,200", "₹9,960"], ["DEF Ltd.", "₹1,500", "₹1,440", "₹60", "166", "₹2,49,000", "₹9,960"]] }, cap: "PQR: ₹10,000 ÷ ₹120 = 83.3, rounded down to 83. DEF: ₹10,000 ÷ ₹60 = 166.7, rounded down to 166." } },
        { widget: "possize" },
        { ask: { q: "XYZ Ltd.: entry ₹480, stop ₹460. Planned risk ₹10,000. How many shares?", options: ["250", "500", "1,000"], answer: 1, explain: "Risk per share = ₹480 − ₹460 = ₹20. Quantity = ₹10,000 ÷ ₹20 = 500 shares. Position value = 500 × ₹480 = ₹2,40,000, which is affordable." } }
      ]
    },
    {
      title: "Portfolio risk",
      blocks: [
        { p: "A good trade is not enough. We also ask: **what if several stops hit together?**" },
        { v: { table: { head: ["Stock", "Sector", "Planned risk", "% of capital"], rows: [["ABC Ltd.", "IT", "₹10,000", "1.00%"], ["XYZ Ltd.", "Banks", "₹10,000", "1.00%"], ["PQR Ltd.", "Pharma", "₹9,960", "1.00%"], ["DEF Ltd.", "Capital goods", "₹9,960", "1.00%"], ["Total open risk", "4 sectors", "₹39,920", "≈ 3.99%"]] }, cap: "Example / Synthetic Data. Each sector carries about 1%." } },
        { kv: { "Capital deployed": "₹8,88,200 (≈ 88.8%)", "Cash left": "₹1,11,800", "Educational limit per trade": "1%", "Educational limit total open risk": "4%", "Educational limit per sector": "2%" } },
        { callout: { k: "a", t: "These limits are examples", d: "A 4% total open risk is an educational example, not a recommendation. Choose limits you can accept losing in a bad week." } },
        { ask: { q: "You want to add GHI Ltd. (Banks) with ₹10,000 risk. What happens to the limits?", options: ["All limits are still met", "Bank risk becomes 2% (at the limit) and total open risk goes to about 5%, above the 4% limit", "Nothing, since GHI has a good chart"], answer: 1, explain: "Bank sector risk would be ₹20,000 (2%), which is at the sector limit. Total open risk would be about ₹49,920 (≈ 5%), above the 4% total limit. The rule says skip or wait." } }
      ]
    },
    {
      title: "Trade management and exits",
      blocks: [
        { p: "Before entry, each trade gets an exit plan. We decide it **now**, so fear and greed cannot decide it later." },
        { v: { chart: "trade-trailing", cap: "Hypothetical Example. A trailing stop moves up under higher swing lows. It never moves down." } },
        { v: { table: { head: ["Stock", "Exit method (planned before entry)"], rows: [["ABC Ltd.", "Fixed target ₹1,100 (2R) or stop ₹950"], ["XYZ Ltd.", "Fixed target ₹520 (2R) or stop ₹460"], ["PQR Ltd.", "Move stop to breakeven (₹2,400) after +1R at ₹2,520; target ₹2,640"], ["DEF Ltd.", "Trail the stop under higher swing lows; first target ₹1,620"]] }, cap: "Four different but written exit plans." } },
        { reveal: { label: "What if a stock gaps below the stop overnight?", text: "Then the exit happens at the first available price, which can be worse than the stop. The loss is more than 1R. This is gap risk. It is one reason we avoid holding through known events such as results, and why we never risk more than we can accept." } }
      ]
    },
    {
      title: "Outcomes and the journal",
      blocks: [
        { p: "Here are the results, as a trading journal would record them. **Example / Synthetic Data.** We assume ₹500 total costs and slippage per trade." },
        { v: { table: { head: ["#", "Stock", "Decision", "Entry", "Exit", "Qty", "Gross ₹", "Costs ₹", "Net ₹", "Net R", "Note"], rows: [["1", "ABC Ltd.", "TAKE", "₹1,000", "₹1,100", "200", "+20,000", "500", "+19,500", "+1.95R", "Target hit"], ["2", "XYZ Ltd.", "TAKE", "₹480", "₹460", "500", "−10,000", "500", "−10,500", "−1.05R", "Valid setup, stop hit"], ["3", "PQR Ltd.", "TAKE", "₹2,400", "₹2,400", "83", "0", "500", "−500", "−0.05R", "Stopped at breakeven"], ["4", "LMN Ltd.", "SKIP", "—", "—", "—", "—", "—", "—", "—", "Rule: risk/reward below 1:2"], ["5", "DEF Ltd.", "TAKE", "₹1,500", "₹1,590", "166", "+14,940", "500", "+14,440", "+1.45R", "Trailing stop exit"]] }, cap: "Net R = net ₹ ÷ actual planned risk. Total net ₹22,940 on ₹10,00,000 = 2.29%." } },
        { v: { bars: [{ l: "ABC Ltd.", v: 1.95, t: "+1.95R", k: "g" }, { l: "XYZ Ltd.", v: -1.05, t: "−1.05R", k: "r" }, { l: "PQR Ltd.", v: -0.05, t: "−0.05R", k: "a" }, { l: "DEF Ltd.", v: 1.45, t: "+1.45R", k: "g" }], note: "Example / Synthetic Data. Net results after costs." } },
        { reveal: { label: "How do we judge the skipped LMN trade?", text: "We cannot know what would have happened, and we should not try. We judge the decision by the rules. The rule (minimum 1:2 risk/reward) said skip. A good process can include skipped trades that later went up." } },
        { ask: { q: "XYZ lost 1.05R but followed all the rules. Was this a bad trade?", options: ["Yes. Any loss is a mistake", "No. It was a valid setup that lost. The loss was planned and accepted", "Yes, the stop was too tight"], answer: 1, explain: "Losses are part of any rules-based method. The stop worked as planned and limited the loss to about 1R plus costs. Judge the process, not a single result." } }
      ]
    },
    {
      title: "How would we backtest this workflow?",
      blocks: [
        { p: "Four trades prove nothing. To learn whether these rules have a useful historical edge, we **test the exact rules** on many past setups." },
        { v: { steps: ["Freeze the rules: universe, market filter, sector filter, screener, entry, stop, size, exit", "Go to an old date. Hide future candles", "Run or simulate the screener. List candidates", "Review charts using only the information available on that date", "Write entry, stop, target and quantity BEFORE moving forward", "Advance bar by bar and apply the exit rules", "Record the result in R, after costs and slippage", "Repeat for at least 20 trades (journal check), then 100 where practical", "Analyse. Then confirm on an untouched out-of-sample period"], cap: "The backtest loop." } },
        { kv: { "Universe": "Liquid NSE stocks that pass the liquidity filter", "Timeframe": "Daily candles", "Market filter": "NIFTY 50 above a rising 50 EMA", "Setup": "20 EMA pullback with confirmation", "Stop": "Below last higher low", "Exit": "2R target or stop", "Costs": "Brokerage, taxes and slippage assumed per trade" } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } },
        { ask: { q: "Why must we write the entry, stop and quantity before revealing the next candles?", options: ["To make the journal look neat", "To avoid look-ahead bias, so we do not pick trades because we already know the result", "Because the exchange requires it"], answer: 1, explain: "If you decide after seeing the outcome, you will unconsciously pick winners. Writing the plan first keeps the test honest." } }
      ]
    },
    {
      title: "Performance analysis",
      blocks: [
        { p: "Here is an **Example / Synthetic Data** series of 30 trades from a pretend backtest of the same rules. All numbers are in R." },
        { v: { equity: [2, -1, -1, 1.8, -1, 2.5, -1, -1, -1, 3, -1, 1.2, 2, -1, -0.5, -1, 2.2, -1, -1, 1.6, -1, 3.1, -1, 0.4, -1, -1, 2, -1, 1.5, -1], cap: "Example / Synthetic Data. Cumulative R after 30 trades." } },
        { kv: { "Trades": "30", "Winners / Losers": "12 / 18", "Win rate": "40%", "Average winner": "+1.94R", "Average loser": "−0.97R", "Expectancy": "+0.19R per trade", "Profit factor": "23.3 ÷ 17.5 = 1.33", "Total": "+5.8R", "Maximum drawdown": "−3.0R", "Longest losing streak": "3 trades" } },
        { reveal: { label: "Check the expectancy", text: "Win rate 0.40 × average winner 1.94R = 0.777R. Loss rate 0.60 × average loser 0.97R = 0.583R. Expectancy = 0.777 − 0.583 = +0.19R per trade. Note that 18 of the 30 trades lost. A positive expectancy can still include long runs of losses." } },
        { ask: { q: "Does this synthetic result prove the strategy works in real markets?", options: ["Yes, expectancy is positive", "No. It is made-up data, the sample is small, and costs, regimes and out-of-sample tests are still needed", "Yes, because profit factor is above 1"], answer: 1, explain: "Never claim a strategy works from a small sample or from data you made up. Test on many real historical setups across market conditions, include costs, and then test on an untouched period." } }
      ]
    },
    {
      title: "Reflection and what to improve",
      blocks: [
        { callout: { k: "g", t: "The big lesson", d: "The screener finds possibilities. The chart provides context. Risk management protects the account. Backtesting tells you whether the rules deserve confidence. Discipline determines whether you follow those rules." } },
        { callout: { k: "r", t: "Do not claim a strategy works from five trades", d: "Four trades, one skip and a small synthetic test are exercises. Only many tested, costed and out-of-sample trades can tell you whether a method deserves confidence." } },
        { checklist: ["I wrote my universe and liquidity rules before looking at charts", "I checked the market, then the sector, then the stock", "I used the screener only as a shortlist", "I reviewed every chart manually and rejected weak ones", "I calculated risk per share and quantity for each trade", "I checked total and sector open risk", "I wrote the exit plan before entry", "I journaled every trade, including skips and losses", "I judged decisions by rules, not by outcomes", "I will backtest and paper trade before any real money"] },
        { quiz: [
          { q: "In the funnel, which step turns 20 screener candidates into 10?", options: ["Position sizing", "Manual chart review", "Journal review"], answer: 1, explain: "Chart review rejects names with weak structure, failed retests, extended moves or event risk that a screener cannot see." },
          { q: "Why did we skip LMN Ltd.?", options: ["It was a bad company", "Its risk/reward of 1:1 broke our written minimum of 1:2", "We dislike autos"], answer: 1, explain: "The skip came from a written rule about risk/reward and from an extended, vertical move. It was not based on opinion about the company." },
          { q: "Planned risk ₹10,000 and risk per share ₹120. What is the quantity (rounded down)?", options: ["83", "84", "120"], answer: 0, explain: "₹10,000 ÷ ₹120 = 83.33, so we round down to 83 shares. Rounding up would put more than ₹10,000 at risk." },
          { q: "What does a maximum drawdown of −3.0R mean in the synthetic test?", options: ["The strategy lost 3% of capital", "The biggest peak-to-trough fall in cumulative results was three R", "Three trades were skipped"], answer: 1, explain: "Maximum drawdown is the largest fall from a previous equity peak to a later low, measured here in R." }
        ] }
      ]
    }
  ]
});
