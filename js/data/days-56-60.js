window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ---------- DAY 56 ---------- */
BOOK.days[56] = {
  title: "Weekly Chart Context",
  time: "45–60 min",
  learn: [
    "Read the big trend on a weekly chart",
    "Find major resistance and support zones above and below price",
    "Check the weekly chart BEFORE planning a daily trade",
    "Skip trades that run straight into a major ceiling"
  ],
  why: "A daily chart shows the leaves. A weekly chart shows the forest. A daily setup under a big weekly ceiling has little room to move. A daily setup with a clear path above is easier to plan.",
  see: { v: { chart: "weekly-context", lab: false }, cap: "Hypothetical Example — ABC Ltd. WEEKLY chart (one candle = one week). Look at the long trend and the price area on the right." },
  ask: {
    q: "What does this weekly chart tell you?",
    options: ["A long-term uptrend, with a big resistance zone near the top", "A long-term downtrend", "A flat, tradeless range"],
    answer: 0,
    explain: "The weekly candles rise over many months (higher highs and higher lows). Near the top there is a zone where price was rejected before. That zone is the weekly resistance."
  },
  explain: [
    "A **weekly chart** has one candle per week. Moves on it matter more than moves on a daily chart.",
    "Start from the top: look at the weekly chart first, then the daily. Ask: what is the **big trend**? Where are the big **levels**?",
    "A daily buy setup just below a **major weekly resistance** has little room. A setup with open space above has more.",
    "Swing trades last days to weeks, so weekly context is the map you carry."
  ],
  terms: [{ t: "Higher timeframe", d: "A chart with longer candles (weekly) that shows bigger trends and levels." }],
  ex1: {
    title: "Weekly map first",
    v: { chart: "weekly-context" },
    text: "Hypothetical Example. The weekly trend is up. The marked zone near ₹164–₹172 is where price was rejected before. A daily trade planned far below the zone has room. A trade planned right under it does not.",
    points: ["✓ Weekly uptrend", "✓ Major resistance zone marked", "✓ Room to the zone is checked"]
  },
  ex2: {
    title: "Weekly map, daily plan",
    v: { pair: [{ chart: "weekly-context" }, { chart: "trade-plan-long" }], cap: "Left: weekly map. Right: daily trade plan (Entry ₹125, Stop ₹118, Target ₹139)." },
    text: "Hypothetical Example. On the weekly chart the next ceiling is far above ₹139, so the 2R target is reasonable. If the weekly ceiling were at ₹130, the target would be unrealistic and the trade would be skipped or re-planned.",
    points: ["Target must fit inside the open space", "Weekly ceiling beats daily wish"]
  },
  bad: {
    title: "Bad: buying right under a major ceiling",
    v: { chart: "resistance-rejects" },
    text: "Hypothetical Example. Price is rejected from the same zone again and again. A buyer just below it risks ₹7 to make ₹3 before the ceiling. The Risk/Reward is poor, and rejection is likely. Wait for a clean close above, or skip.",
    points: ["✕ Little room to the ceiling", "✕ Rejected many times", "✕ Reward smaller than risk"]
  },
  failed: {
    title: "Failed: breakout into a weekly ceiling",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The daily breakout looked valid. It ran straight into a major weekly ceiling and reversed. The stop was hit for −1R. A weekly check could have warned about limited room, but it still would not have predicted the result. Weekly context improves your plan, not your certainty.",
    points: ["Valid daily setup", "Ceiling was close above", "Loss −1R accepted"]
  },
  challenge: {
    v: { chart: "challenge-resistance", ans: true },
    q: "Mark the resistance zone on this chart. Would you plan a long trade just below it?",
    steps: ["Find the highs that line up.", "Draw a band, not a line.", "Check how far price is from the band."],
    answer: "Resistance is a zone about ₹118–₹123. Price was rejected there three times. A long trade planned just below it has little room, so it should be skipped or planned only after a strong close above the zone."
  },
  takeskip: {
    v: { chart: "weekly-context" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Strong", "Weekly trend": "Up", "Weekly resistance": "₹164–₹172 right above price", Entry: "₹165", Stop: "₹158", Exit: "₹168 (below the zone)", "Risk/Reward": "1:0.4" },
    answer: "skip",
    explain: "Risk is ₹7 and room to the weekly ceiling is only about ₹3. Risk/Reward is about 1:0.4, which is poor. The weekly trend is up, but this entry is too close to resistance. Skip, or wait for a close above the zone."
  },
  practice: {
    task: "Open a weekly chart of any stock you know. Mark the long trend (up, down, sideways). Mark the nearest major resistance above and support below. Write the distance to each as a percentage of price.",
    steps: ["Weekly trend", "Nearest resistance zone", "Nearest support zone", "Distance in % each"],
    answer: "Distance % = (level − price) ÷ price × 100. Example: price ₹150, resistance ₹165 → +10%; support ₹135 → −10%. If a daily trade would risk 5% to make 3% before the ceiling, skip it. Your answer should name both zones and give two percentages."
  },
  quiz: [
    { q: "What does one candle on a weekly chart show?", options: ["One week", "One day", "One hour"], answer: 0, explain: "A weekly candle summarises a full week of trading." },
    { q: "Which order is better?", options: ["Weekly first, then daily", "Daily only", "Hourly only"], answer: 0, explain: "The weekly map sets the big picture, then the daily chart plans the trade." },
    { q: "A daily setup is just below a major weekly ceiling. What is the problem?", options: ["Little room for reward", "Too much room", "Volume too high"], answer: 0, explain: "Price may stall at the ceiling. Reward is limited." },
    { q: "Entry ₹165, stop ₹158, exit ₹168. Risk/Reward?", options: ["About 1:0.4", "1:2", "1:3"], answer: 0, explain: "Risk ₹7, reward ₹3. 3 ÷ 7 ≈ 0.43." }
  ],
  rule: "Check the weekly map before you plan the daily trade."
};

/* ---------- DAY 57 ---------- */
BOOK.days[57] = {
  title: "Daily Chart Setup",
  time: "45–60 min",
  learn: [
    "Use the daily chart as your main swing-trading workspace",
    "Follow a simple daily routine after market close",
    "Write a complete plan: entry, stop, target, size",
    "Know why the daily close is the main signal"
  ],
  why: "A daily candle summarises a full session. It filters much of the intraday noise. With a full-time job, you can review it once after market close and set alerts for the next day.",
  see: { v: { chart: "trade-plan-long", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart with a trade plan. Three horizontal lines mark the plan. Which line is which?" },
  ask: {
    q: "The line BELOW the entry is…",
    options: ["The stop (where the idea is wrong)", "The target", "The average price"],
    answer: 0,
    explain: "The lower line is the stop at ₹118. The line above the entry is the target at ₹139. The middle line is the entry at ₹125."
  },
  explain: [
    "On a **daily chart**, each candle is one session. The **close** is the most important price of the day.",
    "A simple routine: after the close, scan your watchlist, review a few charts, write a plan, set alerts, and place orders before the next session.",
    "The plan has five numbers: **entry, stop, target, risk per share, quantity**. If any is missing, there is no plan.",
    "Check Risk/Reward. Here risk is ₹7 and reward is ₹14, so 1:2."
  ],
  ex1: {
    title: "A full daily plan",
    v: { chart: "trade-plan-long" },
    text: "Hypothetical Example. ABC Ltd. Entry ₹125 after a confirming close. Stop ₹118 under the last swing low. Target ₹139. Risk ₹7. Reward ₹14. Risk/Reward 1:2. With ₹5,00,000 and 1% risk (₹5,000), quantity = 5,000 ÷ 7 = 714 shares (rounded down). Position value = ₹89,250.",
    points: ["Risk ₹7/share", "Reward ₹14/share", "714 shares", "Position value ₹89,250"]
  },
  ex2: {
    title: "The after-market routine",
    v: { flow: ["Market closes", "Check NIFTY 50", "Check sector", "Scan watchlist", "Review 3–5 charts", "Write the plan", "Set alerts"], cap: "Hypothetical routine: about 45–60 minutes after market close." },
    text: "Hypothetical Example. This routine fits a full-time job. You do the thinking when the market is closed. Decisions made in a calm hour are better than rushed decisions at 9:20 am.",
    points: ["Think after close", "Act on the plan", "Journal the result"]
  },
  bad: {
    title: "Bad: no clear structure to plan around",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. The daily chart is choppy and has no clear level or trend. You cannot place a logical stop here. If you cannot write the plan, you do not have a trade.",
    points: ["✕ No logical stop", "✕ No clear level", "✕ Skip"]
  },
  failed: {
    title: "Failed: complete plan, stop hit",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, target ₹110. The plan was complete. Price fell and hit the stop. The result was −1R. The plan was followed. It simply lost.",
    points: ["Every number was written first", "Stop respected", "−1R"]
  },
  challenge: {
    v: { chart: "challenge-breakout", ans: true },
    q: "Write a plan for this chart: where is the level, what is the entry idea, and what makes it invalid?",
    steps: ["Find the ceiling zone.", "Where does the strong close happen?", "Where is the idea wrong?"],
    answer: "The ceiling is about ₹110.5–₹114. The strong close above it with a volume spike is the entry signal. The idea is wrong if price closes back inside the zone, so the stop goes below the zone."
  },
  takeskip: {
    v: { chart: "trade-plan-long" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Neutral", Trend: "Uptrend", Setup: "Pullback bounce above last swing low", Entry: "₹125", Stop: "₹118", Exit: "₹139 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "Structure is clean, all five numbers are written, and Risk/Reward is 1:2. If the rules are met, take it and accept that it may lose."
  },
  practice: {
    task: "Choose one chart from your watchlist. Write the five numbers: entry, stop, target, risk per share, quantity (use ₹5,00,000 capital and 1% risk). Then check: is Risk/Reward at least 1:2?",
    steps: ["Entry", "Stop", "Target", "Risk per share", "Quantity"],
    answer: "Quantity = (capital × 1%) ÷ (entry − stop). Example: entry 250, stop 235 → risk 15 → 5,000 ÷ 15 = 333 shares. If the target is 280, reward = 30, so Risk/Reward = 1:2. Check also that 333 × 250 = ₹83,250 does not exceed your capital."
  },
  quiz: [
    { q: "Which candle price matters most on a daily chart?", options: ["The close", "The open", "The low"], answer: 0, explain: "The close is the final vote of the session." },
    { q: "Which five numbers must a plan have?", options: ["Entry, stop, target, risk per share, quantity", "RSI, MACD, volume, EMA, ATR", "Open, high, low, close, volume"], answer: 0, explain: "Without all five, the trade is not planned." },
    { q: "Entry ₹125, stop ₹118, capital ₹5,00,000, 1% risk. Quantity?", options: ["714", "1,000", "500"], answer: 0, explain: "₹5,000 ÷ ₹7 = 714.3, rounded down to 714." },
    { q: "When is the best time to plan trades?", options: ["After market close, calmly", "In the first minute of trading", "During news shocks"], answer: 0, explain: "Calm planning avoids rushed, emotional decisions." }
  ],
  rule: "No five numbers, no trade."
};

/* ---------- DAY 58 ---------- */
BOOK.days[58] = {
  title: "Four-Hour Entry Refinement",
  time: "45–60 min",
  learn: [
    "Explain what a four-hour (4H) chart adds to a daily setup",
    "List the benefits and the noise risks",
    "Keep the stop on the structure, not on the noise",
    "Include overnight gap risk in the plan"
  ],
  why: "A 4H chart can show a cleaner entry inside a daily setup. But it has more candles and more noise. Used badly, it makes you trade too often.",
  see: { v: { chart: "h4-entry", lab: false }, cap: "Hypothetical Example — XYZ Ltd. 4-HOUR chart (one candle = 4 hours). Compare how jumpy the candles are." },
  ask: {
    q: "Compared with a daily chart, this 4H chart is…",
    options: ["Noisier, with more small false moves", "Smoother, with fewer candles", "Exactly the same"],
    answer: 0,
    explain: "A 4H chart has about two candles per session in Indian markets, so it shows more small swings. More candles mean more noise and more false signals."
  },
  explain: [
    "A **4H candle** covers 4 hours. The daily setup stays the boss. The 4H chart only helps you choose the **entry**.",
    "**Benefit:** a smaller, closer stop and a better Risk/Reward in some cases.",
    "**Risk:** noise. Small stops get hit by normal wiggles. You may overtrade. Overnight gaps can still jump past any stop.",
    "Rule of thumb: decide on the daily chart, refine on the 4H chart, and keep the stop at a logical structure."
  ],
  ex1: {
    title: "4H refinement of a daily setup",
    v: { chart: "h4-entry" },
    text: "Hypothetical Example. The daily chart shows an uptrend pullback. On the 4H chart a possible entry appears after a small higher low. The entry is earlier, but the chart is noisy. Each 4H signal still needs the daily structure to be intact.",
    points: ["✓ Daily trend decides", "✓ 4H helps timing", "✕ More noise"]
  },
  ex2: {
    title: "Stop on structure",
    v: { pair: [{ chart: "h4-entry" }, { chart: "trade-stop-structural" }], cap: "Left: noisy 4H chart. Right: stop placed below a real swing low." },
    text: "Hypothetical Example. A tiny stop just under the last 4H candle is hit by normal noise. A stop below a real swing low stays out of the noise. Smaller stop gives a bigger quantity, but also a higher chance of being stopped.",
    points: ["Structure stop survives noise", "Tiny stops get hit", "Check quantity limits"]
  },
  bad: {
    title: "Bad: an arbitrary tight stop",
    v: { chart: "stop-arbitrary" },
    text: "Hypothetical Example. A 3% stop sits inside the normal wiggle. Price dips through it, then goes up without you. A stop must be where the idea is wrong, not where it feels comfortable.",
    points: ["✕ Stop inside the noise", "✕ Stopped out, then missed the move", "✓ Use a structure level"]
  },
  failed: {
    title: "Failed: gap past the stop",
    v: { chart: "gap-risk" },
    text: "Hypothetical Example. Entry ₹120, stop ₹112. The next morning price opened well below ₹112 after bad news. The exit happened near the open, so the loss was larger than 1R. No chart refinement removes gap risk. Size the trade so a bigger loss is survivable.",
    points: ["Gap opened below the stop", "Loss was bigger than planned 1R", "Plan for gap risk"]
  },
  challenge: {
    v: { chart: "challenge-uptrend-pullback", ans: true },
    q: "The daily chart shows a pullback. Where is the pullback area? What would you look for on the 4H chart?",
    steps: ["Find the pullback low.", "Check the structure.", "What small pattern would confirm a bounce?"],
    answer: "The marked low near the rising 20 EMA is the pullback area. On the 4H chart you would look for a small higher low and a candle closing above the previous 4H high. The stop stays below the daily pullback low."
  },
  takeskip: {
    v: { chart: "h4-entry" },
    facts: { Market: "NIFTY 50 sideways", Sector: "Neutral", Trend: "Daily: unclear", Setup: "4H bounce, tiny stop", Entry: "₹103", Stop: "₹102 (1 candle low)", Exit: "₹105", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "The daily trend is unclear and the stop is inside the noise. A 4H signal alone does not make a trade. The daily chart must support it. Skip."
  },
  practice: {
    task: "Compare one stock on the daily and 4H charts. Write: (1) daily trend, (2) a possible 4H entry, (3) the stop on structure, (4) how many 4H false signals you saw in the last 20 candles.",
    steps: ["Daily trend", "4H entry idea", "Structure stop", "Count false signals"],
    answer: "You should see more 4H false signals than daily ones. A good answer keeps the stop on a daily swing low and notes that smaller stops raise quantity but also the chance of being stopped. Also mention overnight gap risk."
  },
  quiz: [
    { q: "What is the main job of the 4H chart in this lesson?", options: ["Refine entry timing", "Replace the daily trend", "Predict gaps"], answer: 0, explain: "The daily chart decides. The 4H chart helps with timing." },
    { q: "What is the main danger of the 4H chart?", options: ["Noise and overtrading", "No volume", "It is slower"], answer: 0, explain: "More candles mean more false signals." },
    { q: "Where should a stop go?", options: ["At a logical structure level", "At a random 1%", "Just under the last candle"], answer: 0, explain: "A stop must sit where the idea is proven wrong." },
    { q: "Can a stop prevent a gap loss?", options: ["No, price can open beyond it", "Yes, always", "Only on Mondays"], answer: 0, explain: "A stop order triggers after the open. If price opens beyond it, the loss is bigger." }
  ],
  rule: "Daily decides. Four-hour times. Structure holds the stop."
};

/* ---------- DAY 59 ---------- */
BOOK.days[59] = {
  title: "Build One Setup",
  time: "60–90 min",
  learn: [
    "Turn an idea into exact, yes-or-no rules",
    "Write the setup, entry, stop, target and size on one card",
    "Spot vague words and replace them with numbers",
    "Freeze the rules before testing"
  ],
  why: "A vague idea like ‘buy strong stocks on dips’ cannot be tested. An exact rule can. Building one clear setup is the base of every system.",
  see: { v: { chart: "pullback-ema20", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Two touches of the 20 EMA. Which one would your rules accept?" },
  ask: {
    q: "How can rules decide between the two touches?",
    options: ["By a yes/no test such as ‘confirmation candle closed above the previous high’", "By how nervous you feel", "By choosing the one that worked"],
    answer: 0,
    explain: "A rule must give the same answer for anyone who reads it. ‘Close above the previous day’s high’ is clear. ‘Looks strong’ is not."
  },
  explain: [
    "A **setup** is a set of conditions that must all be true. Each condition is a yes/no question.",
    "Replace vague words with numbers. ‘Strong trend’ becomes ‘close above a rising 50 EMA and 20 EMA above 50 EMA’.",
    "Write it all on one card: **market, trend, setup, entry, stop, target, size, exit.**",
    "Freeze the card. If you change a rule later, call it **v2** and test again."
  ],
  terms: [{ t: "Frozen rules", d: "Rules you do not change during a test, so results are honest." }],
  ex1: {
    title: "One setup written as a rule card",
    v: { table: { head: ["Item", "Rule (Example, v1)"], rows: [
      ["Universe", "Liquid NSE stocks you chose in advance"],
      ["Market filter", "NIFTY 50 close above its 50 EMA"],
      ["Trend", "Close > 50 EMA, 20 EMA > 50 EMA, 50 EMA rising"],
      ["Structure", "Higher highs and higher lows"],
      ["Pullback", "Low within 3% of the 20 EMA"],
      ["Entry", "Close above the previous day’s high"],
      ["Stop", "Below the pullback low"],
      ["Target", "2R, or the next major resistance if closer"],
      ["Size", "1% account risk ÷ risk per share"]
    ] }, cap: "Example rule card. These numbers are teaching examples, not recommendations." },
    text: "Hypothetical Example. Every line can be answered with yes or no. Another person reading this card would take the same trades as you.",
    points: ["✓ Every line is testable", "✓ Stop and size included", "✓ Target included"]
  },
  ex2: {
    title: "The rules applied to a chart",
    v: { chart: "s-ema20-good" },
    text: "Hypothetical Example. Check: close above 50 EMA? Yes. 20 above 50 and both rising? Yes. HH and HL? Yes. Low within 3% of the 20 EMA? Yes. Close above the previous high after the dip? Yes. All yes, so the setup is valid.",
    points: ["Trend yes", "Structure yes", "Pullback yes", "Entry trigger yes"]
  },
  bad: {
    title: "Bad: vague rules vs exact rules",
    v: { table: { head: ["Vague (do not use)", "Exact (testable)"], rows: [
      ["Buy strong stocks", "Close above rising 50 EMA and 20 EMA above 50 EMA"],
      ["Wait for a dip", "Low within 3% of the 20 EMA"],
      ["Enter when it looks good", "Enter on a close above the previous day’s high"],
      ["Use a sensible stop", "Stop just below the pullback low"],
      ["Take profit at a good level", "Exit at 2R or the next major resistance"]
    ] } },
    text: "Hypothetical Example. The left column cannot be backtested, because two people will read it differently. The right column can.",
    points: ["✕ ‘Looks good’ is not a rule", "✓ Numbers and yes/no"]
  },
  failed: {
    title: "Failed: rules met, trade lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Every line of the card was yes. Entry ₹100, stop ₹95, and the stop hit for −1R. That does not mean the rules are wrong. One loss proves nothing. Only a larger test can say whether the rules had a useful edge.",
    points: ["Rules met", "Loss −1R", "One result proves nothing"]
  },
  challenge: {
    v: { chart: "challenge-hh-hl", ans: true },
    q: "Apply the structure rule from the card: does this chart show higher highs and higher lows?",
    steps: ["Mark the swing highs.", "Mark the swing lows.", "Is each one higher than the last?"],
    answer: "Yes. Three higher highs and two higher lows are marked after you press Show Answer. The structure rule is ‘yes’. You still need to test the other rules before a trade."
  },
  takeskip: {
    v: { chart: "s-ema20-good" },
    facts: { Market: "NIFTY 50 above rising 50 EMA", Sector: "Neutral to strong", Trend: "20 EMA > 50 EMA, both rising", Setup: "Pullback to 20 EMA + close above previous high", Entry: "₹131", Stop: "₹127", Exit: "₹139 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "Every line of the rule card is ‘yes’. Stop and size are defined and Risk/Reward is 1:2. Under the written rules, the answer is take. That is what a rule card is for."
  },
  practice: {
    task: "Write your own one-page rule card for ONE setup (use the table in Example 1 as a model). Then test it on three charts by writing yes/no for each line.",
    steps: ["Pick one setup", "Write 9 lines", "Replace vague words with numbers", "Test on three charts", "Freeze it as v1"],
    answer: "Check that no line contains words like ‘strong’, ‘good’ or ‘nice’ without a number. Each chart should end with ‘valid’ or ‘not valid’ based only on yes/no answers. Save the card as v1 and do not edit it during testing."
  },
  quiz: [
    { q: "Which is a testable rule?", options: ["Close above the previous day’s high", "Looks strong", "Feels right"], answer: 0, explain: "A testable rule gives the same yes/no answer to anyone." },
    { q: "You change a rule after seeing a loss. What should you call the result?", options: ["Strategy v2, tested separately", "The same strategy", "A guaranteed fix"], answer: 0, explain: "Changing rules after seeing results creates a new version that needs its own test." },
    { q: "Why include stop and size on the rule card?", options: ["Because a setup without risk rules is incomplete", "To look professional", "They are optional"], answer: 0, explain: "Entry without stop and size is only an idea." },
    { q: "Does one loss prove the rules are wrong?", options: ["No", "Yes", "Only on Fridays"], answer: 0, explain: "One result is only one sample. You need many trades." }
  ],
  rule: "If you cannot answer it yes or no, it is not a rule."
};

/* ---------- DAY 60 ---------- */
BOOK.days[60] = {
  title: "Setup Assessment",
  time: "60–90 min",
  learn: [
    "Review many past occurrences of one setup with FROZEN rules",
    "Record every valid setup, including losers",
    "Summarise results in R",
    "Resist the urge to change rules after seeing results"
  ],
  why: "Phase 4 ends here. You have learned several setups. Now you check one of them honestly on past charts, without changing the rules halfway. This builds the habit that Phase 6 expands into full backtesting.",
  see: { v: { chart: "s-ema20-good", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Does this chart meet your frozen 20 EMA pullback rules? Decide before you read on." },
  ask: {
    q: "Using the rule card from Day 59, is this a valid setup?",
    options: ["Yes: trend, structure, pullback and trigger are all present", "No: price is below the 50 EMA", "No: there is no uptrend"],
    answer: 0,
    explain: "Price is above rising 20 and 50 EMAs, structure shows higher highs and higher lows, the dip reached the 20 EMA, and a trigger candle closed above the prior high. All lines are yes."
  },
  explain: [
    "Take your frozen rule card. Go back in time on a chart. Move forward **one bar at a time**.",
    "Whenever **all rules are yes**, record a trade: entry, stop, exit and result in R. Do this even when you suspect the result is a loss.",
    "Do **not** skip losing trades. Do **not** change a rule halfway.",
    "After 30 occurrences, summarise: winners, losers, average win and loss in R, and expectancy."
  ],
  ex1: {
    title: "Summary of 30 occurrences (Example / Synthetic Data)",
    v: { table: { head: ["Metric", "Value"], rows: [
      ["Occurrences", "30"], ["Winners", "12 (+2R each)"], ["Losers", "18 (−1R each)"], ["Win rate", "40%"],
      ["Net result", "+6R (24R − 18R)"], ["Expectancy", "+0.20R per trade"], ["Profit factor", "1.33 (24 ÷ 18)"], ["Longest losing streak", "3"], ["Max drawdown", "−3R"]
    ] }, cap: "Example / Synthetic Data — taught for practice only." },
    text: "Example / Synthetic Data. Expectancy = (0.40 × 2) − (0.60 × 1) = +0.20R. A 40% win rate can still be positive when winners are twice the size of losers. But 30 trades is a small sample. Costs, slippage and gaps are not included here.",
    points: ["Win rate 40%", "Expectancy +0.20R", "Sample is small", "Costs not included"]
  },
  ex2: {
    title: "The same 30 trades as an equity curve (Example / Synthetic Data)",
    v: { equity: [-1, -1, 2, -1, 2, -1, -1, -1, 2, 2, -1, 2, -1, 2, -1, -1, 2, -1, 2, -1, -1, -1, 2, -1, 2, -1, -1, 2, -1, 2], cap: "Example / Synthetic Data. Blue line = cumulative R. Red shade = drawdown." },
    text: "Example / Synthetic Data. The curve is bumpy. It falls early, recovers and ends at +6R. The deepest drop is −3R. Expect streaks of losses even when expectancy is positive.",
    points: ["Equity ends +6R", "Max drawdown −3R", "Losing streak of 3"]
  },
  bad: {
    title: "Bad: changing rules mid-test",
    v: { cards: [
      { t: "Dropping a losing trade", d: "‘That one did not count.’ This hides the truth.", k: "r" },
      { t: "Moving the stop after peeking", d: "Looking ahead and adjusting the stop is cheating.", k: "r" },
      { t: "Adding a filter after losses", d: "That is a new version (v2). Start a fresh test.", k: "r" },
      { t: "Record every valid setup", d: "Wins, losses and failures all go in the journal.", k: "g" }
    ] },
    text: "Hypothetical Example. Test results are only useful if the rules were frozen and every valid setup was recorded.",
    points: ["✕ Cherry-picking", "✕ Looking ahead", "✓ Frozen rules, full record"]
  },
  failed: {
    title: "Failed: a valid occurrence that lost",
    v: { chart: "s-ema20-deep" },
    text: "Hypothetical Example. Rules were all yes. The trade stopped out at −1R when structure broke. It goes in the record as −1R. A good tester writes it down without comment such as ‘unlucky’.",
    points: ["Valid occurrence", "−1R recorded", "No excuses in the journal"]
  },
  challenge: {
    v: { chart: "challenge-uptrend-pullback", ans: true },
    q: "Record this occurrence: does it meet the rules? If yes, where is the entry idea and the invalidation?",
    steps: ["Trend rule?", "Structure rule?", "Pullback rule?", "Where is the stop?"],
    answer: "Yes: the trend is up, structure intact, the dip is near the rising 20 EMA. The entry trigger would be a close above the previous high, and the stop goes below the marked pullback low."
  },
  takeskip: {
    v: { chart: "s-ema20-whipsaw" },
    facts: { Market: "NIFTY 50 sideways", Sector: "Neutral", Trend: "Flat, tangled EMAs", Setup: "20 EMA touch in a range", Entry: "₹104", Stop: "₹99", Exit: "₹114", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "The trend rule fails because the EMAs are flat and tangled. The occurrence is not valid under the frozen rules, so it is not recorded as a trade."
  },
  identify: [
    { v: { chart: "s-ema20-good" }, q: "Does this chart meet the 20 EMA pullback rules (trend, structure, pullback, trigger)?", options: ["Yes, all four are present", "No, trend rule fails", "No, there is no pullback"], answer: 0, explain: "The averages are aligned and rising, higher highs and lows are visible, the dip reaches the 20 EMA and a trigger candle follows." },
    { v: { chart: "s-ema20-whipsaw" }, q: "Why is this occurrence rejected?", options: ["Volume is too high", "There is no trend: the EMAs are flat and tangled", "The stop is too wide"], answer: 1, explain: "A pullback setup needs a trend. Flat, tangled EMAs show a range." },
    { v: { chart: "s-sr-knife" }, q: "A support bounce idea at the marked zone. Valid?", options: ["Yes, support will hold", "No, it falls fast in a strong downtrend and breaks the zone", "Yes, it is cheap"], answer: 1, explain: "Support alone is not enough. The trend is strongly down and price breaks the zone." },
    { v: { chart: "breakout-wick" }, q: "Is the breakout valid under ‘close above resistance’?", options: ["Yes, price went above", "No, it closed back inside", "Yes, volume was high"], answer: 1, explain: "The wick went above the zone but the close was inside it." },
    { v: { chart: "pullback-deep" }, q: "What is wrong with this pullback?", options: ["It broke the last higher low", "It is too shallow", "Volume is too low"], answer: 0, explain: "Breaking the last higher low damages the uptrend structure." },
    { v: { chart: "breakout-retest-good" }, q: "Which entry follows the retest rule best?", options: ["Buy the moment price touches the old ceiling", "Buy after the bounce candle confirms the hold", "Buy at the highest point"], answer: 1, explain: "A touch is not a signal. Wait for confirmation after the retest." }
  ],
  practice: {
    task: "Run a mini test: choose one frozen setup. Find 10 occurrences on past charts. For each, record entry, stop, exit and R. Then compute win rate, average win, average loss and expectancy. Do not change any rule.",
    steps: ["Freeze the rule card", "Find 10 occurrences", "Record every one", "Compute win rate and expectancy", "Write what you learned"],
    answer: "Example method: with 4 winners (+2R each) and 6 losers (−1R each), win rate = 40%, net = 8 − 6 = +2R, expectancy = +0.2R. Remember 10 trades is only a starter sample to check that your rules and journal work. Aim for 100 trades later."
  },
  quiz: [
    { q: "12 winners at +2R and 18 losers at −1R. Net result?", options: ["+6R", "+12R", "−6R"], answer: 0, explain: "12 × 2 = 24. 18 × 1 = 18. 24 − 18 = +6R." },
    { q: "Same data. What is expectancy per trade?", options: ["+0.20R", "+0.40R", "+2.00R"], answer: 0, explain: "6R ÷ 30 trades = +0.20R. Also (0.4 × 2) − (0.6 × 1) = 0.2." },
    { q: "You see a valid setup that you suspect will lose. What do you do?", options: ["Record it", "Skip it", "Change the rule"], answer: 0, explain: "Every valid setup is recorded, including losers." },
    { q: "After 30 trades, can you say the strategy works?", options: ["No, the sample is small and costs are not included", "Yes, always", "Yes, if it made money once"], answer: 0, explain: "30 is a learning sample. More trades, costs and different market regimes are needed." },
    { q: "If you add a new filter after the test, what is it?", options: ["A new version to test again", "The same test", "Proof"], answer: 0, explain: "Changing rules creates a new version and needs a new test." }
  ],
  rule: "Freeze the rules, record every valid setup, and let the results speak."
};

/* ---------- CHECKPOINT WEEK 8 ---------- */
BOOK.checkpoints[8] = {
  week: 8,
  after: 56,
  title: "Week 8 Checkpoint",
  topics: ["Trend pullback", "20 EMA pullback", "Previous resistance becomes support", "Failed pullback", "Fibonacci retracement", "Confluence", "Weekly chart context"],
  review: [
    { day: 50, why: "Review the signs of a healthy pullback" },
    { day: 51, why: "Review why a 20 EMA touch is not a buy signal" },
    { day: 52, why: "Review role reversal and zone-based stops" },
    { day: 53, why: "Review lower highs and lower lows after a dip" },
    { day: 54, why: "Review how to calculate retracement levels" },
    { day: 55, why: "Review the difference between confluence and clutter" },
    { day: 56, why: "Review why the weekly map comes first" }
  ],
  quiz: [
    { q: "A swing runs from ₹200 to ₹260. Where is the 50% retracement?", options: ["₹230", "₹240", "₹220"], answer: 0, explain: "Range ₹60. 260 − 0.5 × 60 = ₹230." },
    { q: "Price touches the 20 EMA in a sideways, flat market. What should you do?", options: ["Skip: no trend", "Buy", "Short"], answer: 0, explain: "A 20 EMA pullback needs a trend. In a range the touch is noise." },
    { q: "Which pair is real confluence?", options: ["Support zone + rising 20 EMA + low-volume dip", "20 EMA + 21 EMA + 25 EMA", "RSI + Stochastic + MACD"], answer: 0, explain: "Different types of evidence agree. The others are the same type repeated." },
    { q: "A pullback bounce makes a lower high. What is the warning?", options: ["The trend may be reversing", "Price must go up", "Volume will stop"], answer: 0, explain: "A lower high is the first sign that buyers are weaker." },
    { q: "Entry ₹165, stop ₹158, nearest weekly ceiling at ₹168. Is the Risk/Reward good?", options: ["No: about 1:0.4", "Yes: 1:2", "Yes: 1:3"], answer: 0, explain: "Risk ₹7, room to the ceiling ₹3. The trade has too little room." }
  ],
  identify: [
    { v: { chart: "pullback-healthy" }, q: "What kind of dip is this?", options: ["A healthy pullback on low volume", "A crash on heavy volume", "A range"], answer: 0, explain: "Price drifts down slowly on low volume and the structure holds." },
    { v: { chart: "fib-pullback" }, q: "Roughly where did the dip pause?", options: ["Near the 50% level", "Near the 100% level", "Above the high"], answer: 0, explain: "The dip stopped near ₹120, the 50% retracement of the ₹100–₹140 rise." },
    { v: { chart: "weekly-context" }, q: "What is the key feature on the right side of this weekly chart?", options: ["A major resistance zone above price", "A broken support", "No trend"], answer: 0, explain: "Price is approaching the zone where it was rejected before." }
  ],
  takeskip: {
    v: { chart: "weekly-context" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Strong", "Weekly trend": "Up", "Weekly resistance": "₹164–₹172 right above", Entry: "₹165", Stop: "₹158", Exit: "₹168", "Risk/Reward": "1:0.4" },
    answer: "skip",
    explain: "The entry is almost under the weekly ceiling. Risk is ₹7 and reward only about ₹3. Poor Risk/Reward means skip."
  }
};
