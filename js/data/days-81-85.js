window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 81 ================= */
BOOK.days[81] = {
  title: "Record Results",
  time: "45–75 min",
  learn: [
    "List the fields every journal row needs",
    "Calculate gross result, costs, net result and R for a trade",
    "Record losers and skipped setups too",
    "Attach a screenshot and a one-line lesson"
  ],
  why: "A backtest is only as good as its record. If a trade is not written down, it did not happen. A full journal lets you calculate every statistic later without guessing.",
  see: { v: { table: { head: ["ID", "Symbol", "Entry", "Stop", "Exit", "Qty", "Risk ₹", "Gross ₹", "Costs ₹", "Net ₹", "R"], rows: [
    ["T1", "ABC Ltd.", "1,000", "950", "1,100", "100", "5,000", "+10,000", "300", "+9,700", "+1.94R"],
    ["T2", "XYZ Ltd.", "500", "480", "480", "250", "5,000", "−5,000", "250", "−5,250", "−1.05R"],
    ["T3", "PQR Ltd.", "250", "240", "262", "500", "5,000", "+6,000", "200", "+5,800", "+1.16R"],
    ["T4", "LMN Ltd.", "800", "760", "770", "125", "5,000", "−3,750", "180", "−3,930", "−0.79R"]
  ] } }, cap: "Example / Synthetic Data. Four backtest rows. Look at T2: the stop hit for −₹5,000, but the net R is −1.05R, not −1.00R." },
  ask: {
    q: "Trade T2 lost ₹5,000 at its stop, but the journal says −1.05R. Why?",
    options: ["A typing error", "Costs of ₹250 were added to the loss", "The stop was moved"],
    answer: 1,
    explain: "Risk was ₹5,000 (₹20 × 250 shares). Gross loss was −₹5,000, plus ₹250 costs = −₹5,250. −5,250 ÷ 5,000 = −1.05R. Costs make losses slightly larger and wins slightly smaller."
  },
  explain: [
    "Each row is one trade. Write: date, symbol, strategy version, market condition, entry, stop, exit, quantity, costs, net result, R, and a note.",
    "**R = net result ÷ initial risk.** Initial risk = (entry − stop) × quantity.",
    "Costs include brokerage, taxes, and slippage. Estimate them honestly. Use the same estimate for every trade.",
    "Add a screenshot before the entry and one after the exit. Add one line: what did this trade teach you?"
  ],
  terms: [{ t: "R multiple", d: "The result of a trade divided by the money risked at the start. +2R means you made twice your planned risk." }],
  ex1: {
    title: "One trade, calculated line by line",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 500000, riskPct: 1 } },
    text: "Example / Synthetic Data. Entry ₹1,000, stop ₹950, quantity 100. Risk = 50 × 100 = ₹5,000. Exit at ₹1,100: gross = 100 × 100 = ₹10,000. Costs ₹300, so net = ₹9,700. R = 9,700 ÷ 5,000 = +1.94R. Without costs it would be +2.00R.",
    points: ["Risk ₹5,000", "Net ₹9,700", "R = +1.94", "Costs lowered R from 2.00 to 1.94"]
  },
  ex2: {
    title: "A screenshot pair for the journal",
    v: { chart: "base-breakout" },
    text: "Hypothetical Example. The learner saved a BEFORE picture at the breakout bar, with entry, stop and target marked. Then an AFTER picture when the trade ended. Weeks later, the pictures show whether the rules were followed. Notes read: \"Followed rules. Volume spike on breakout day.\"",
    points: ["✓ Before picture", "✓ After picture", "✓ One-line note"]
  },
  bad: {
    title: "A journal that cannot be used",
    v: { table: { head: ["Row written", "What is missing"], rows: [
      ["\"ABC — won, good trade\"", "No entry, stop, exit, quantity or R"],
      ["\"XYZ — lost a bit\"", "How much? Was it the planned stop?"],
      ["(skipped setups not written)", "You cannot count missed trades or filters"],
      ["(no costs)", "Net results look better than real life"]
    ] }, cap: "Notes like these cannot produce a win rate or expectancy." },
    text: "Hypothetical Example. After 30 trades the learner wanted to calculate expectancy. Half the rows had no stop price, so R could not be calculated. The test had to start again. Record every field from trade one.",
    points: ["✕ Missing stop = no R", "✕ Missing losers = false results", "✕ Missing costs = optimistic results"]
  },
  failed: {
    title: "A valid trade that lost, recorded properly",
    v: { chart: "failed-breakout-stop" },
    text: "Example / Synthetic Data. Entry ₹121, stop ₹116, quantity 1,000. Risk = 5 × 1,000 = ₹5,000. Exit at the stop ₹116: gross −₹5,000. Costs ₹250. Net −₹5,250. R = −5,250 ÷ 5,000 = −1.05R. Note: \"Setup valid. Breakout reversed in 3 days. Rule followed.\" This row counts as normal data.",
    points: ["Net −₹5,250", "R = −1.05", "Rule violation: No"]
  },
  challenge: {
    v: { table: { head: ["Field", "Value"], rows: [
      ["Entry", "₹600"], ["Stop", "₹570"], ["Exit", "₹654"], ["Quantity", "200"], ["Costs", "₹400"]
    ] }, ans: true },
    q: "Find the initial risk, gross result, net result and net R.",
    steps: ["Risk = (entry − stop) × quantity", "Gross = (exit − entry) × quantity", "Net = gross − costs", "R = net ÷ risk"],
    answer: "Initial risk = (600 − 570) × 200 = ₹6,000. Gross = (654 − 600) × 200 = ₹10,800. Net = 10,800 − 400 = ₹10,400. R = 10,400 ÷ 6,000 = +1.73R."
  },
  practice: {
    task: "Calculate net result and net R for these three trades. (a) Entry ₹400, stop ₹380, exit ₹440, quantity 250, costs ₹200. (b) Entry ₹1,500, stop ₹1,440, exit ₹1,440, quantity 80, costs ₹150. (c) Entry ₹90, stop ₹85, exit ₹99, quantity 1,000, costs ₹250. Then create a journal sheet with the 12 columns from the lesson.",
    steps: ["Risk first", "Gross next", "Subtract costs", "Divide net by risk"],
    answer: "(a) Risk 5,000; gross 10,000; net 9,800; R +1.96. (b) Risk 4,800; gross −4,800; net −4,950; R −1.03. (c) Risk 5,000; gross 9,000; net 8,750; R +1.75. Your journal sheet should have: ID, date, symbol, strategy version, market condition, entry, stop, exit, quantity, costs, net result, R, plus a screenshot link and notes."
  },
  quiz: [
    { q: "What is R?", options: ["Net result ÷ initial risk", "Price ÷ quantity", "Win rate × loss rate"], answer: 0, explain: "R measures a result in units of the money you risked. It makes trades comparable." },
    { q: "Entry ₹100, stop ₹90, quantity 300. What is the initial risk?", options: ["₹3,000", "₹300", "₹30,000"], answer: 0, explain: "(100 − 90) × 300 = ₹3,000." },
    { q: "Should skipped setups be recorded?", options: ["No, only trades", "Yes, if the rules said to skip them, so you can see filters at work", "Only the good ones"], answer: 1, explain: "Recording skips shows whether a filter helped or whether you are missing too many trades." },
    { q: "Why include costs?", options: ["Brokers insist", "Net results are what you actually keep", "To lower the win rate"], answer: 1, explain: "Costs and slippage reduce wins and add to losses. Ignoring them makes a test look better than reality." }
  ],
  rule: "If it is not in the journal, it did not happen."
};

/* ================= DAY 82 ================= */
BOOK.days[82] = {
  title: "Win Rate, Average Win, and Average Loss",
  time: "45–75 min",
  learn: [
    "Calculate win rate from a list of trades",
    "Calculate average winner and average loser in R",
    "Read a small dataset without being fooled by win rate alone",
    "See that a normal strategy has losing streaks"
  ],
  why: "These three numbers are the building blocks of every strategy test. Win rate tells how often you win. Average win and average loss tell how much. You need all three.",
  see: { v: { equity: [-1, 2, -1, -1, 3, -1, 1.5, -1, -1, 2.5, -1, 0.5, -1, 2, -1, -1, 1.8, -1, 2.2, -1] }, cap: "Example / Synthetic Data. 20 backtest trades in R. W = winner, L = loser. Count the W's before you read on." },
  ask: {
    q: "There are 8 winners out of 20 trades. What is the win rate?",
    options: ["8%", "40%", "60%"],
    answer: 1,
    explain: "Win rate = winners ÷ total trades × 100 = 8 ÷ 20 × 100 = 40%."
  },
  explain: [
    "**Win rate** = winners ÷ total trades. 8 winners in 20 trades is 40%.",
    "**Average winner** = the average R of winning trades. **Average loser** = the average size of losing trades, shown as a positive number.",
    "Here the winners were +2, +3, +1.5, +2.5, +0.5, +2, +1.8 and +2.2. They add up to 15.5R. 15.5 ÷ 8 = +1.94R. The 12 losers were all −1R.",
    "A 40% win rate sounds low. But with +1.94R winners and −1R losers, the trades together made +3.5R. Win rate must be read with the payoff."
  ],
  terms: [{ t: "Win rate", d: "The share of trades that finished with a profit, shown as a percent." }],
  ex1: {
    title: "The same 20 trades, as a table",
    v: { table: { head: ["Measure", "How to find it", "Result"], rows: [
      ["Trades", "Count all rows", "20"],
      ["Winners / Losers", "Count R above zero / at or below zero", "8 / 12"],
      ["Win rate", "8 ÷ 20", "40%"],
      ["Average winner", "15.5R ÷ 8", "+1.94R"],
      ["Average loser", "12R ÷ 12", "−1.00R"],
      ["Total", "15.5R − 12R", "+3.5R"]
    ] }, cap: "Example / Synthetic Data." },
    text: "Example / Synthetic Data. Every number comes straight from the trade list. Write the list first, then count. Do not guess.",
    points: ["Win rate 40%", "Avg winner +1.94R", "Avg loser −1.00R", "Total +3.5R"]
  },
  ex2: {
    title: "Win rate versus size of wins and losses",
    v: { bars: [
      { l: "Average winner (R)", v: 1.94, t: "+1.94R", k: "g" },
      { l: "Average loser (R)", v: 1, t: "−1.00R", k: "r" }
    ], cap: "Example / Synthetic Data. The average winner is almost double the average loser." },
    text: "Example / Synthetic Data. A winner is worth about 1.94 losers here. So the strategy can lose 6 times out of 10 and still make money. Another strategy could win 75% of trades but lose on size. You must compare both.",
    points: ["✓ Wins bigger than losses", "✓ 60% of trades lose, still positive"]
  },
  bad: {
    title: "Judging by win rate alone",
    v: { table: { head: ["", "Strategy A", "Strategy B"], rows: [
      ["Trades", "20", "20"],
      ["Win rate", "40%", "75%"],
      ["Average winner", "+1.94R", "+0.60R"],
      ["Average loser", "−1.00R", "−1.50R"],
      ["Total result", "+3.5R", "+1.5R"]
    ] }, cap: "Example / Synthetic Data." },
    text: "Example / Synthetic Data. Strategy B wins 75% of trades and feels great. But the average loser is 2.5 times the average winner. Strategy A wins only 40% yet earns more in total. Never judge by win rate alone.",
    points: ["✕ High win rate ≠ better", "✕ Ignoring loss size"]
  },
  failed: {
    title: "A positive strategy still has losing streaks",
    v: { equity: [-1, 2, -1, -1, 3, -1, 1.5, -1, -1, 2.5, -1, 0.5, -1, 2, -1, -1, 1.8, -1, 2.2, -1] },
    text: "Example / Synthetic Data. This list ended +3.5R. Yet it had two losses in a row more than once, and the curve fell 2R from its high. A trader who expected every trade to win would have stopped following the rules. Streaks of losses are normal, even when results are positive.",
    points: ["Longest losing streak: 2", "Largest fall from a high: 2R", "Rules still followed"]
  },
  challenge: {
    v: { table: { head: ["Trade", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
      ["R", "+2", "−1", "−1", "+3", "−1", "−1", "+1", "−1", "+2", "−1"]
    ] }, ans: true },
    q: "From these 10 trades find the win rate, average winner and average loser.",
    steps: ["Count winners and losers", "Add the winners and divide", "Add the losers and divide"],
    answer: "Winners: +2, +3, +1, +2 = 4 winners, total 8R, average +2.0R. Losers: six trades at −1R each, average −1.0R. Win rate = 4 ÷ 10 = 40%. Total = 8 − 6 = +2R over 10 trades."
  },
  practice: {
    task: "Take the first 10 rows of your Day 80 starter backtest. Count winners and losers, then calculate win rate, average winner in R and average loser in R. If you do not have 10 rows yet, use the 10 trades from the challenge and then repeat on your own data later.",
    steps: ["List the R values", "Win rate = winners ÷ 10", "Average winner = sum of winners ÷ number of winners", "Average loser = sum of losers ÷ number of losers"],
    answer: "Using the challenge data: win rate 40%, average winner +2.0R, average loser −1.0R. For your own data, check that winners plus losers equal your trade count and that you used the net R after costs."
  },
  quiz: [
    { q: "Win rate is…", options: ["Winners ÷ total trades", "Profit ÷ capital", "Winners ÷ losers"], answer: 0, explain: "It is the share of trades that were winners." },
    { q: "A strategy wins 30% with +3R winners and −1R losers. Is it automatically bad?", options: ["Yes", "No, its average payoff may make it positive", "Only if costs are zero"], answer: 1, explain: "30% × 3 = 0.9 per trade gained against 70% × 1 = 0.7 lost, so +0.2R before costs." },
    { q: "You have 6 winners totalling +9R. What is the average winner?", options: ["+1.5R", "+6R", "+9R"], answer: 0, explain: "Add the winners (+9R) and divide by the number of winners (6): 9R ÷ 6 = +1.5R." },
    { q: "A positive strategy has 6 losses in a row. What does that show?", options: ["It is broken", "Streaks happen even with positive expectancy", "Costs are too high"], answer: 1, explain: "Streaks are normal. Plan for them with small risk per trade." }
  ],
  rule: "Read win rate together with average win and average loss."
};

/* ================= DAY 83 ================= */
BOOK.days[83] = {
  title: "Expectancy, Profit Factor, and Drawdown",
  time: "60–90 min",
  learn: [
    "Calculate expectancy in R",
    "Calculate profit factor",
    "Find maximum drawdown and the longest losing streak",
    "Understand each number in plain English"
  ],
  why: "Win rate alone is not enough. Expectancy tells the average result per trade. Profit factor compares total wins to total losses. Drawdown tells how much pain the curve gave on the way. You need to see all of them.",
  see: { v: { equity: [-1, 2, -1, -1, 3, -1, 1.5, -1, -1, 2.5, -1, 0.5, -1, 2, -1, -1, 1.8, -1, 2.2, -1] }, cap: "Example / Synthetic Data. The same 20 trades from Day 82. The red shade is drawdown: how far the curve sits below its previous high." },
  ask: {
    q: "Profit factor is 1.29. What does this mean?",
    options: ["Win rate is 29%", "For every ₹1 lost in total, ₹1.29 was won in total", "Risk/Reward is 1:1.29"],
    answer: 1,
    explain: "Profit factor = gross profit ÷ gross loss. Here 15.5R ÷ 12R = 1.29. Above 1 means winners outweighed losers in this sample. Below 1 means losers outweighed winners."
  },
  explain: [
    "**Expectancy** = (win rate × average win) − (loss rate × average loss). Here (0.40 × 1.94) − (0.60 × 1.00) = +0.175R per trade, before costs.",
    "**Profit factor** = gross profit ÷ gross loss = 15.5 ÷ 12 = 1.29.",
    "**Maximum drawdown** is the largest fall from a high point of the equity curve. In this list it was −2R.",
    "**Longest losing streak** is the most losses in a row. Here it was 2. A positive strategy still has bad runs."
  ],
  terms: [
    { t: "Expectancy", d: "The average result per trade in R. It combines win rate, average win and average loss." },
    { t: "Profit factor", d: "Total profit divided by total loss. Above 1 means more won than lost." },
    { t: "Drawdown", d: "The fall from a previous high point of the equity curve." }
  ],
  ex1: {
    title: "All the metrics for the 20 trades",
    v: { table: { head: ["Metric", "Calculation", "Result"], rows: [
      ["Expectancy", "(0.40 × 1.94) − (0.60 × 1.00)", "+0.175R"],
      ["Profit factor", "15.5R ÷ 12R", "1.29"],
      ["Max drawdown", "Largest fall from a high", "−2R"],
      ["Longest losing streak", "Most losses in a row", "2 trades"],
      ["Expectancy after costs of 0.10R per trade", "0.175 − 0.10", "+0.075R"]
    ] }, cap: "Example / Synthetic Data. Costs matter: they cut expectancy by more than half here." },
    text: "Example / Synthetic Data. The strategy shows a small positive result. After costs, it nearly vanishes. This is why we include costs and slippage in every backtest. It also shows why 20 trades prove very little.",
    points: ["Expectancy +0.175R", "After costs +0.075R", "Sample is small"]
  },
  ex2: {
    title: "Two strategies, different shapes",
    v: { table: { head: ["", "Strategy A", "Strategy B"], rows: [
      ["Win rate", "40%", "75%"],
      ["Average winner / loser", "+1.94R / −1.00R", "+0.60R / −1.50R"],
      ["Expectancy", "+0.175R", "+0.075R"],
      ["Profit factor", "1.29", "1.20"],
      ["Max drawdown", "−2.0R", "−1.8R"],
      ["Longest losing streak", "2", "1"]
    ] }, cap: "Example / Synthetic Data." },
    text: "Example / Synthetic Data. B feels smoother because it wins often and has fewer losing streaks. A pays more per trade. Neither is \"best\". They suit different people. Compare all the numbers, not just one.",
    points: ["✓ A: lower win rate, bigger payoff", "✓ B: higher win rate, small payoff"]
  },
  bad: {
    title: "Ignoring drawdown",
    v: { bars: [
      { l: "Account after 5 straight losses at 1% risk", v: 95.1, t: "₹95.10 of ₹100", k: "b" },
      { l: "Account after 5 straight losses at 10% risk", v: 59.05, t: "₹59.05 of ₹100", k: "r" }
    ], cap: "Example / Synthetic Data. Starting at 100." },
    text: "Example / Synthetic Data. A learner saw a positive expectancy and decided to risk 10% a trade. Five losses in a row cost about 41% of the account. At 1% risk the same five losses cost under 5%. Good expectancy does not protect you from a bad run. Small risk does.",
    points: ["✕ Big risk, big drawdown", "✓ Small risk survives streaks"]
  },
  failed: {
    title: "Positive expectancy, painful streak",
    v: { equity: [1.5, -1, -1, -1, -1, -1, -1, 2, 2, -1, 3, -1, -1, 2.5, -1, 2, -1, -1, 2, -1] },
    text: "Example / Synthetic Data. This list ends at +2R with expectancy +0.10R. But the first seven trades produced six losses in a row. The curve fell 6R from its high. A trader who gave up after the sixth loss would have missed the later wins. Rules need to be followed through the streak, and risk per trade needs to be small enough to survive it.",
    points: ["Expectancy +0.10R", "Max drawdown −6R", "Longest losing streak 6"]
  },
  challenge: {
    v: { table: { head: ["Trade", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], rows: [
      ["R", "+1", "−1", "−1", "+2", "−1", "−1", "+1", "−1", "+2", "−1"]
    ] }, ans: true },
    q: "Calculate the expectancy and the profit factor. Then say what happens if costs are 0.10R per trade.",
    steps: ["Winners: +1, +2, +1, +2", "Losers: six at −1R", "Expectancy = total R ÷ trades"],
    answer: "Winners total +6R (4 winners, average +1.5R). Losers total −6R (6 losers). Win rate 40%. Expectancy = (0.40 × 1.5) − (0.60 × 1.0) = 0.6 − 0.6 = 0R. Profit factor = 6 ÷ 6 = 1.0. With costs of 0.10R per trade, expectancy becomes −0.10R, so this strategy would lose money after costs."
  },
  widget: "expectancy",
  practice: {
    task: "Use the expectancy calculator below. Enter win rate 40%, average win 1.94R and average loss 1.00R. Then change the average win to 1.5R and see what happens. Then take your own Day 82 numbers and work out expectancy, profit factor, maximum drawdown and the longest losing streak by hand.",
    steps: ["Expectancy first", "Profit factor second", "Draw the cumulative R line", "Mark the biggest fall"],
    answer: "With 40%, 1.94R and 1.00R the expectancy is about +0.18R. With 1.5R it is 0R. For your own data: write each trade's R, add them in order to get the equity line, find the highest point then the lowest point after it for the drawdown, and count the longest run of losses."
  },
  quiz: [
    { q: "Expectancy tells you…", options: ["The best trade", "The average result per trade in R", "The next trade's outcome"], answer: 1, explain: "It is an average over many trades, not a forecast of one trade." },
    { q: "Profit factor below 1 means…", options: ["Losers outweighed winners", "Winners outweighed losers", "Win rate is under 50%"], answer: 0, explain: "Gross loss was larger than gross profit." },
    { q: "Win rate 50%, average win 1.0R, average loss 1.0R. Expectancy?", options: ["+0.5R", "0R", "−0.5R"], answer: 1, explain: "(0.5 × 1) − (0.5 × 1) = 0. Costs would turn it negative." },
    { q: "Maximum drawdown is…", options: ["The biggest losing trade", "The largest fall from a previous high on the equity curve", "The number of losing trades"], answer: 1, explain: "It measures the worst peak-to-trough fall in the history." },
    { q: "Why is a small risk per trade helpful?", options: ["It increases win rate", "It keeps drawdowns survivable", "It removes costs"], answer: 1, explain: "Losing streaks will happen. Small risk means they do not wipe you out." }
  ],
  rule: "Judge a strategy by expectancy, profit factor and drawdown together, after costs."
};

/* ================= DAY 84 ================= */
BOOK.days[84] = {
  title: "Review the Backtest",
  time: "60–90 min",
  learn: [
    "Find rule problems without overfitting",
    "Explain in-sample and out-of-sample tests",
    "Separate a rule fix from a fit to the past",
    "Decide whether a strategy moves on to paper trading"
  ],
  why: "A backtest that looks great can fall apart on new data. A review checks whether the result is stable. The out-of-sample test is the main way to find out.",
  see: { v: { flow: ["Develop rules on Period 1 (in-sample)", "Freeze the rules", "Test on Period 2 (out-of-sample)", "Compare results", "Decide: paper trade, redesign, or drop"] }, cap: "Do not prepare for the exam after seeing the answer sheet." },
  ask: {
    q: "The in-sample expectancy was +0.29R. The out-of-sample expectancy was −0.125R. What does that suggest?",
    options: ["The strategy is better than expected", "The rules may be fitted to the first period", "Nothing, the samples are different"],
    answer: 1,
    explain: "A large drop on fresh data is a warning of overfitting: the rules matched the past period but not new data. It is not final proof, but it should stop you from trading real money."
  },
  explain: [
    "**In-sample** data is the period you use to build and adjust rules. **Out-of-sample** data is a period you keep untouched until the rules are frozen.",
    "Run the final rules on the untouched period one time. Compare the numbers. If results hold up roughly, confidence grows. If they collapse, the rules were likely fitted to the past.",
    "**Overfitting** means adding filters until the past looks perfect. Every new filter removes trades and makes the result look better, but fewer trades means less proof.",
    "A good review asks: Did I follow the rules? Did costs hurt? Did one market phase carry the result? Then decide: paper trade, redesign as v2, or drop."
  ],
  terms: [
    { t: "Out-of-sample", d: "Data kept untouched during rule development and used once to test the final rules." },
    { t: "Overfitting", d: "Tuning rules until they match past data too closely, so they fail on new data." }
  ],
  ex1: {
    title: "In-sample versus out-of-sample",
    v: { table: { head: ["Measure", "In-sample (20 trades)", "Out-of-sample (20 trades)"], rows: [
      ["Win rate", "40%", "35%"],
      ["Average winner", "+2.23R", "+1.50R"],
      ["Average loser", "−1.00R", "−1.00R"],
      ["Expectancy", "+0.29R", "−0.125R"],
      ["Profit factor", "1.48", "0.81"],
      ["Max drawdown", "−2.0R", "−3.6R"]
    ] }, cap: "Example / Synthetic Data." },
    text: "Example / Synthetic Data. The first period looked fine. The untouched period lost money. The learner decided not to paper trade this version. They wrote down what they learned and planned a v2 with a fresh test.",
    points: ["Expectancy fell from +0.29R to −0.125R", "Drawdown grew", "Do not trade this version"]
  },
  ex2: {
    title: "A strategy built in one kind of market",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. The rules were built in a rising market. In a sideways, choppy market like this, many signals fail. The review found that 70% of the out-of-sample losses came from sideways months. A market filter might help, but it must be added as v2 and tested on new data.",
    points: ["✓ Check results by market condition", "✓ Fix goes into v2, tested fresh"]
  },
  bad: {
    title: "Overfitting after every loss",
    v: { cards: [
      { t: "Loss 1", d: "\"I will skip Mondays.\" Trades drop from 40 to 33.", k: "r" },
      { t: "Loss 2", d: "\"Only stocks above ₹500.\" Trades drop to 21.", k: "r" },
      { t: "Loss 3", d: "\"Only if RSI is 53–58.\" Trades drop to 9.", k: "r" },
      { t: "Result", d: "Past result is perfect. Nine trades prove nothing.", k: "r" }
    ], cap: "Hypothetical Example. Each extra filter fits the past better and shrinks the sample." },
    text: "Hypothetical Example. After each losing trade, the learner added a new rule. The final rules matched the old data perfectly. On new data they failed, because the rules had memorised the past. This is overfitting.",
    points: ["✕ Rules added after seeing losses", "✕ Sample shrinks to a handful", "✕ No fresh data test"]
  },
  failed: {
    title: "An honest out-of-sample test that failed",
    v: { equity: [-1, 1.5, -1, -1, 2, -1, -1, 1, -1, 2.4, -1, -1, -1, 1.6, -1, 0.8, -1, -1, 1.2, -1] },
    text: "Example / Synthetic Data. The out-of-sample curve ended at −2.5R after 20 trades. The learner followed the process correctly. The rules did not hold up. That is a good outcome, because it cost no money and it saved them from risking real capital on a weak idea.",
    points: ["Total −2.5R", "Max drawdown −3.6R", "Process worked, strategy did not"]
  },
  challenge: {
    v: { cards: [
      { t: "Case 1", d: "In-sample +0.30R, out-of-sample +0.22R, similar drawdown.", k: "b" },
      { t: "Case 2", d: "In-sample +0.50R after 12 filters (14 trades). No out-of-sample test.", k: "b" },
      { t: "Case 3", d: "In-sample +0.25R, out-of-sample −0.20R, 60 trades each.", k: "b" }
    ], ans: true },
    q: "For each case decide: paper trade, redesign (v2), or not enough evidence.",
    steps: ["Is there an out-of-sample test?", "Are results similar?", "Is the sample big enough?"],
    answer: "Case 1: results are close, so it can move on to paper trading. Case 2: 14 trades and 12 filters with no untouched test is classic overfitting. Not enough evidence. Case 3: results collapsed on 60 fresh trades, so redesign as v2 and start a new test."
  },
  practice: {
    task: "Take a strategy you backtested in Days 80–83. Split your trades into an older half and a newer half. Calculate win rate and expectancy for each half. Write one sentence: do the halves agree? If not, write one possible reason, and do NOT change the rule yet. Write v2 as a separate idea.",
    steps: ["Split by date", "Calculate both halves", "Compare", "Write the lesson"],
    answer: "If the numbers are close, the rule looks steadier. If one half is much weaker, look for a reason such as a different market condition. Write the reason and plan a separate v2 test on new data. Do not edit the old test."
  },
  quiz: [
    { q: "What is out-of-sample data?", options: ["Data used to build rules", "Untouched data used once to test the final rules", "Data from another country"], answer: 1, explain: "It is a fair exam: not seen while the rules were built." },
    { q: "What is overfitting?", options: ["Using too few indicators", "Tuning rules until they fit the past but fail on new data", "Using a big chart"], answer: 1, explain: "The rules memorise old data instead of capturing a lasting pattern." },
    { q: "A test shows +0.25R in-sample and −0.20R out-of-sample. Best next step?", options: ["Trade real money", "Redesign as v2 and test again", "Remove the losing trades"], answer: 1, explain: "A big drop out-of-sample is a warning. Fix goes into a new version with fresh data." },
    { q: "Does a good backtest guarantee future profit?", options: ["Yes", "No", "Yes, if costs are included"], answer: 1, explain: "Markets change. Good backtests only add evidence." }
  ],
  rule: "Test the final rules once on data you have not touched."
};

/* ================= DAY 85 ================= */
BOOK.days[85] = {
  title: "Paper-Trading Setup",
  time: "45–75 min",
  learn: [
    "Set up a watchlist, alerts and a journal for paper trading",
    "Write the paper-trading rules before you start",
    "Pick a realistic starting balance and risk",
    "Know what paper trading cannot teach"
  ],
  why: "Paper trading means following your plan with pretend money in real time. It shows if you can follow the rules when the next candle is unknown. It is the step between backtesting and real money.",
  see: { v: { flow: ["Universe list", "Daily scan", "Watchlist", "Alerts at key levels", "Written plan", "Journal entry"] }, cap: "The daily paper-trading loop. Read left to right. Each step has a written rule." },
  ask: {
    q: "What does paper trading test that a backtest cannot?",
    options: ["Whether the strategy is profitable forever", "Whether you can follow the rules in real time without hindsight", "How the stock market works"],
    answer: 1,
    explain: "In a backtest you see old charts. In paper trading the next candle is truly unknown, so you test your discipline and execution. It cannot test the emotion of real money fully."
  },
  explain: [
    "Choose a realistic starting balance. Use the amount you might really trade, such as ₹5,00,000, not ₹1 crore.",
    "Write the risk rule: for example 0.5% to 1% per trade and a maximum of four open trades. These are teaching examples, not advice.",
    "Prepare your tools: a watchlist of 10–20 stocks from your universe, price alerts at resistance and support levels, and your journal sheet from Day 81.",
    "Paper trade for at least 20 trades or four to eight weeks. Follow the same rules every day."
  ],
  terms: [{ t: "Paper trading", d: "Following a trading plan with pretend money and real market prices, then recording the results." }],
  ex1: {
    title: "A paper-trading rule sheet",
    v: { table: { head: ["Item", "Example rule"], rows: [
      ["Starting balance", "₹5,00,000 (pretend)"],
      ["Risk per trade", "1% = ₹5,000"],
      ["Open trades", "Maximum 4"],
      ["Watchlist", "10–20 stocks from my universe"],
      ["Scan time", "Once per day after market close"],
      ["Entry", "Only if the setup rule card is met"],
      ["Journal", "Same day, every trade and every skip"],
      ["Costs", "Assume 0.10R per trade for brokerage and slippage"]
    ] }, cap: "Example only. Set your own numbers." },
    text: "Hypothetical Example. The sheet fits on one page. Every item can be checked with yes or no. Because costs are included, results are not too rosy.",
    points: ["✓ One page", "✓ Costs included", "✓ Skips are recorded too"]
  },
  ex2: {
    title: "Alerts that save screen time",
    v: { chart: "breakout-retest-good" },
    text: "Hypothetical Example. The learner set an alert at the resistance zone near ₹118 and another near the retest area. When the first alert fired, they opened the chart, checked the rule card and wrote the plan. They did not stare at the screen all day. A full-time worker can paper trade with a daily review.",
    points: ["✓ Alerts at key levels", "✓ Review after the close", "✓ Plan written before entry"]
  },
  bad: {
    title: "Paper trading with fantasy rules",
    v: { table: { head: ["What was done", "Why it spoils the test"], rows: [
      ["Pretend balance ₹1 crore", "Position sizes are unrealistic for your real account"],
      ["Risk 10% per trade", "You would never do this with real money"],
      ["Skipping losing trades from the journal", "Results are fake"],
      ["Trading all day on intraday charts", "Not your plan, so nothing is learned"]
    ] }, cap: "Four ways paper trading becomes a game." },
    text: "Hypothetical Example. The learner doubled their paper account twice in a month by using 10% risk. They then felt ready for real trading. But the result came from huge risk, not from skill. Real money with that risk would have wiped them out in a normal streak.",
    points: ["✕ Unrealistic size", "✕ Unrealistic risk", "✕ Missing journal rows"]
  },
  failed: {
    title: "A paper trade that lost, handled correctly",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Paper trade: entry ₹121, stop ₹116, quantity 1,000 (₹5,000 risk). The breakout reversed and the stop hit. Net −1.05R after costs. The learner wrote: \"Valid setup. Followed the plan. Loss accepted.\" That is a successful paper trade in process terms, even though it lost.",
    points: ["Loss −1.05R", "Rule followed", "Process score: pass"]
  },
  challenge: {
    v: { table: { head: ["Setup item", "Status"], rows: [
      ["Watchlist of 15 stocks", "Done"],
      ["Alerts at resistance levels", "Done"],
      ["Journal sheet with all columns", "Done"],
      ["Risk per trade", "Not decided"],
      ["Maximum open trades", "Not decided"],
      ["Costs assumption", "Done"]
    ] }, ans: true },
    q: "The learner wants to start paper trading tomorrow. What is still missing?",
    steps: ["Read each row", "Look for undecided items"],
    answer: "Risk per trade and maximum open trades are not decided. Without them, position sizes and portfolio risk will be set by mood. Decide both before the first paper trade, for example 1% per trade and a maximum of four open trades."
  },
  practice: {
    task: "Create your paper-trading kit: (1) a watchlist of 10–20 stocks from your Day 76 universe, (2) price alerts on the key levels of five of them, (3) a rule sheet like Example 1, and (4) your journal. Write the date of your first paper trade day.",
    steps: ["List stocks", "Set five alerts", "Write the rule sheet", "Copy the journal sheet"],
    answer: "Check yourself: the rule sheet has balance, risk per trade, open-trade limit, scan time, entry rule, journal rule and costs. Every watchlist stock passes the universe rules. Five alerts are set at objective levels, not at random prices."
  },
  quiz: [
    { q: "What is paper trading?", options: ["Trading only on paper charts", "Following the plan with pretend money in real time", "Trading with borrowed money"], answer: 1, explain: "Real prices, pretend money, real rules." },
    { q: "Why use a realistic starting balance?", options: ["Position sizes match your real account", "It makes profits larger", "Brokers require it"], answer: 0, explain: "Unrealistic balance gives unrealistic quantities and results." },
    { q: "What should you do with skipped setups?", options: ["Ignore them", "Record them with the reason", "Pretend you took them"], answer: 1, explain: "Skips show how your filters work." },
    { q: "How long should you paper trade?", options: ["One day", "At least about 20 trades or four to eight weeks", "Until you win once"], answer: 1, explain: "You need enough trades and enough time to see how you behave." }
  ],
  rule: "Paper trade with real rules, real costs and a real journal."
};

/* ================= CHECKPOINT 12 (after Day 84) ================= */
BOOK.checkpoints[12] = {
  week: 12,
  after: 84,
  title: "Week 12 Checkpoint",
  topics: ["Define setup, entry and invalidation", "Position size and exit", "Backtesting basics and manual backtesting", "Recording results in R", "Win rate, average win and average loss", "Expectancy, profit factor and drawdown", "Reviewing a backtest"],
  review: [
    { day: 78, why: "Review position-size maths if question 1 was hard" },
    { day: 79, why: "Review biases if you missed the look-ahead question" },
    { day: 80, why: "Review the plan-before-reveal habit" },
    { day: 81, why: "Review how to calculate R after costs" },
    { day: 82, why: "Review win rate and average win/loss" },
    { day: 83, why: "Review expectancy, profit factor and drawdown" },
    { day: 84, why: "Review in-sample versus out-of-sample" }
  ],
  quiz: [
    { q: "Capital ₹6,00,000, risk 0.5%, entry ₹300, stop ₹285. What is the quantity?", options: ["100", "200", "2,000"], answer: 1, explain: "Risk = ₹3,000. Risk per share = ₹15. 3,000 ÷ 15 = 200 shares." },
    { q: "A test shows 40% win rate, +1.5R average winner, −1.0R average loser. What is the expectancy?", options: ["+0.6R", "0R", "−0.6R"], answer: 1, explain: "(0.4 × 1.5) − (0.6 × 1.0) = 0.6 − 0.6 = 0R. After costs it would be negative." },
    { q: "Which action is look-ahead bias?", options: ["Hiding future candles", "Deciding entry after seeing how the chart ended", "Writing the plan first"], answer: 1, explain: "Using the future to make a past decision breaks the test." },
    { q: "A strategy's out-of-sample results collapse. What is the right step?", options: ["Delete those trades", "Redesign as v2 and test on fresh data", "Trade it anyway"], answer: 1, explain: "A collapse suggests overfitting. Never fix it by hiding results." },
    { q: "Entry ₹500, stop ₹480, exit ₹540, quantity 100, costs ₹200. What is net R?", options: ["+1.90R", "+2.00R", "+1.80R"], answer: 0, explain: "Risk = 20 × 100 = ₹2,000. Gross = 40 × 100 = ₹4,000. Net = 3,800. 3,800 ÷ 2,000 = +1.90R." }
  ],
  identify: [
    { v: { equity: [-1, 2, -1, -1, 3, -1, 1.5, -1, -1, 2.5, -1, 0.5, -1, 2, -1, -1, 1.8, -1, 2.2, -1] }, q: "What is the maximum drawdown of this equity curve?", options: ["−1R", "−2R", "−3R"], answer: 1, explain: "The curve peaks at +1R after trade 2 and falls to −1R after trade 4: a fall of 2R. No later fall is bigger." },
    { v: { chart: "trade-plan-long", lab: false }, q: "Entry ₹125, stop ₹118, target ₹139. What is the reward-to-risk?", options: ["1:1", "1:2", "1:3"], answer: 1, explain: "Risk is ₹7. Reward is ₹14. 14 ÷ 7 = 2, so 1:2." },
    { v: { chart: "base-breakout", lab: false }, q: "In a backtest of a base breakout, which candle is the first valid entry candle?", options: ["Any candle inside the base", "The breakout candle that closes above resistance on higher volume", "The last candle of the chart"], answer: 1, explain: "The rule needs a close above resistance with extra volume. Candles inside the base do not meet it." }
  ],
  takeskip: {
    v: { chart: "breakout-wick" },
    facts: { Market: "NIFTY 50: sideways", Sector: "Neutral", Trend: "Range", Setup: "Rule: close above resistance with volume above average", Entry: "On a close above ₹112", Stop: "₹104", Exit: "2R", Volume: "Low on the breakout day" },
    answer: "skip",
    explain: "The candle poked above resistance but closed back inside the range, and volume was low. The rule requires a close above resistance with higher volume. It was not met, so the rule says skip."
  }
};
