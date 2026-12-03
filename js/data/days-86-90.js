window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 86 ================= */
BOOK.days[86] = {
  title: "Paper Trade: Market to Stock",
  time: "60–90 min",
  learn: [
    "Check the market, then the sector, then the stock, in that order",
    "Write a one-line verdict for each level",
    "Reduce risk or skip when the top levels are weak",
    "Log your first paper-trade candidates"
  ],
  why: "Most stocks move with their market and sector. A good chart in a weak market fails more often. Checking top-down saves you from trades that fight the tide.",
  see: { v: { flow: ["Market: NIFTY 50 trend", "Sector: NIFTY BANK / NIFTY IT / others", "Stock vs its sector", "Stock chart setup", "Plan or skip"] }, cap: "The top-down path. You only look at the stock chart after the first two checks." },
  ask: {
    q: "NIFTY 50 is below a falling 50 EMA. The sector index is weak. ABC Ltd. forms a breakout. What does the top-down check say?",
    options: ["Take it at double size, the stock is strong", "Be careful: weak market and sector raise failure risk, so skip or reduce size", "Ignore the market, only the stock matters"],
    answer: 1,
    explain: "When the market and sector are weak, many breakouts fail. A strong stock can still fall with the tide. Your written rules decide: skip, or take a smaller size if the rules allow it."
  },
  explain: [
    "**Market:** look at NIFTY 50 on the daily chart. Is it above a rising 50 EMA? Is it making higher highs and higher lows? Write: strong, neutral or weak.",
    "**Sector:** look at the sector index. NIFTY BANK for banks, NIFTY IT for IT stocks, and so on. Write: strong, neutral or weak.",
    "**Stock:** compare the stock with its sector. Is it holding up better? Then read its own chart for the setup.",
    "If the market and sector are weak, your rule card should say what to do: skip, or use a smaller size. Decide this before you start."
  ],
  terms: [{ t: "Top-down", d: "Starting with the big picture (market, sector) before looking at one stock." }],
  ex1: {
    title: "A top-down checklist filled in",
    v: { table: { head: ["Level", "What I look at", "Hypothetical reading for ABC Ltd.", "Verdict"], rows: [
      ["Market", "NIFTY 50 daily trend", "Above rising 50 EMA, higher highs and lows", "Strong"],
      ["Sector", "Sector index trend", "Above 20 EMA, flat 50 EMA", "Neutral"],
      ["Stock vs sector", "Stock return vs sector index over 3 months", "Stock stronger than sector", "Good"],
      ["Setup", "Rule card", "Pullback to 20 EMA with confirmation", "Valid"],
      ["Decision", "Rules", "Take with normal risk", "Take"]
    ] }, cap: "Hypothetical Example. The levels all agree, so risk is normal." },
    text: "Hypothetical Example. All levels agree. The market is strong, the sector is neutral and the stock is stronger than its sector. The setup is valid. The plan moves forward at normal size.",
    points: ["✓ Market strong", "✓ Stock outperforming", "✓ Setup valid"]
  },
  ex2: {
    title: "A stock that follows its market",
    v: { chart: "index-vs-stock" },
    text: "Hypothetical Example. The market sold off for a few days and the stock fell with it. It recovered when the market recovered. This is normal. Stocks often follow the market, so check the market before you enter.",
    points: ["✓ Stocks follow the tide", "✓ Check the market first"]
  },
  bad: {
    title: "A good-looking breakout in a falling market",
    v: { chart: "breakdown" },
    text: "Hypothetical Example. The learner liked a breakout on ABC Ltd. but never looked at the market. NIFTY 50 was in a clear downtrend and the sector was breaking down. Within days the market's support gave way and ABC Ltd. fell too. The stock chart alone was not the full picture.",
    points: ["✕ Market ignored", "✕ Sector ignored", "✕ Stock chart alone misleads"]
  },
  failed: {
    title: "All levels agreed, the trade still lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Market strong, sector neutral, stock strong, setup valid. The breakout still reversed and hit the stop for −1R. Top-down checks improve the odds, they do not remove losses. The learner logged the trade with the note: \"Process followed.\"",
    points: ["Checks passed", "Loss −1R", "Process followed"]
  },
  challenge: {
    v: { table: { head: ["Candidate", "Market", "Sector", "Stock vs sector", "Setup"], rows: [
      ["ABC Ltd.", "Strong", "Strong", "Stronger", "Valid pullback"],
      ["XYZ Ltd.", "Strong", "Weak", "Weaker", "Valid breakout"],
      ["PQR Ltd.", "Weak", "Weak", "Stronger", "Valid breakout"],
      ["LMN Ltd.", "Strong", "Neutral", "Similar", "No clear setup"]
    ] }, ans: true },
    q: "Rank the four candidates from best to worst fit for a paper trade today, and say which you would skip.",
    steps: ["Check market first", "Then sector", "Then stock strength", "Then setup"],
    answer: "ABC Ltd. is the best fit: every level agrees. XYZ Ltd. is weaker because the sector and the stock are weak, so be careful. PQR Ltd. has a valid breakout but a weak market and sector, so skip or use a smaller size if your rules allow. LMN Ltd. has no setup, so skip."
  },
  practice: {
    task: "Today, write the market, sector and stock verdicts (strong, neutral or weak) for NIFTY 50, one sector index and five stocks from your watchlist. Pick up to two paper-trade candidates. Write one line for each: why it passes top-down.",
    steps: ["NIFTY 50 verdict", "Sector verdict", "Five stock verdicts", "Pick up to two"],
    answer: "A good answer has a verdict for each level, written before any entry. Candidates should have a valid setup AND agreement from market and sector. If you find none today, write \"No trade\". That is a valid result."
  },
  quiz: [
    { q: "What does top-down mean?", options: ["Stock first, market last", "Market, sector, then stock", "Only the stock"], answer: 1, explain: "Start with the big picture and narrow down." },
    { q: "Why check the sector?", options: ["Stocks often move with their sector", "Sectors set your stop", "It is required"], answer: 0, explain: "A weak sector pulls its stocks down. A strong one supports them." },
    { q: "No setup meets your rules today. What do you do?", options: ["Take the closest one", "Write 'No trade' and wait", "Lower your standards"], answer: 1, explain: "Waiting is a decision. Forced trades break the process." },
    { q: "Can a trade pass all top-down checks and still lose?", options: ["No", "Yes, checks improve odds but never remove losses", "Only in weak markets"], answer: 1, explain: "Losses are part of every strategy." }
  ],
  rule: "Check the market, then the sector, then the stock."
};

/* ================= DAY 87 ================= */
BOOK.days[87] = {
  title: "Paper Trade: Entry and Risk",
  time: "60–90 min",
  learn: [
    "Write entry, invalidation and stop before the trade",
    "Calculate quantity and position value",
    "Check portfolio risk before adding a trade",
    "Record the plan in the journal"
  ],
  why: "This is where the plan becomes numbers. Entry, stop and quantity set what a wrong trade will cost. Writing them first protects you from guessing under pressure.",
  see: { v: { chart: "trade-stop-structural", lab: false }, cap: "Hypothetical Example. A swing low sits below the entry area. Where would you put the stop? Think before you answer." },
  ask: {
    q: "Where does a structural stop belong on this chart?",
    options: ["A fixed 3% below entry", "Just below the last swing low", "At the previous high"],
    answer: 1,
    explain: "The swing low is where buyers last defended the price. If price falls below it, the idea is wrong. A fixed percentage ignores the chart and may sit inside normal noise."
  },
  explain: [
    "**Entry:** the exact price or event from the rule card. Example: a close above the previous day's high.",
    "**Invalidation and stop:** the price below which the idea is wrong. Place the stop just below it, not on it.",
    "**Quantity:** accepted risk ÷ risk per share. Round down. Check the position value is not more than the capital you have.",
    "**Portfolio risk:** add the risk of all open trades. Keep the total inside the limit you wrote on Day 85."
  ],
  terms: [{ t: "Risk per share", d: "Entry price minus stop price for a long trade. It is the loss per share if the stop hits." }],
  ex1: {
    title: "A complete entry-and-risk plan",
    v: { trade: { name: "ABC Ltd.", entry: 250, stop: 240, target: 275, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. Capital ₹5,00,000, risk 1% = ₹5,000. Entry ₹250, stop ₹240, so risk per share is ₹10. Quantity = 5,000 ÷ 10 = 500 shares. Position value = 500 × ₹250 = ₹1,25,000. Target ₹275 gives ₹25 reward per share, so risk/reward is 1:2.5.",
    points: ["Risk/share ₹10", "Quantity 500", "Position ₹1,25,000", "Risk/Reward 1:2.5"]
  },
  ex2: {
    title: "Stop below structure",
    v: { chart: "trade-stop-structural" },
    text: "Hypothetical Example. The swing low is about ₹111. The stop is placed just below it at about ₹109.5. If price closes there, the structure is broken. The trader exits and accepts the planned loss. The stop distance came from the chart, and the quantity came from the stop distance.",
    points: ["✓ Stop from structure", "✓ Quantity from the stop distance"]
  },
  bad: {
    title: "A stop placed by percentage",
    v: { chart: "stop-arbitrary" },
    text: "Hypothetical Example. The learner used a flat 3% stop. Price dipped through it during a normal pullback, then recovered and rose. The trader was out before the trend resumed. A stop inside normal noise is a stop placed without reading the chart.",
    points: ["✕ Stop inside noise", "✕ Not tied to structure"]
  },
  failed: {
    title: "A well-planned trade that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, quantity from the ₹5,000 risk rule. Stop hit. Loss −1R. Entry, stop and quantity were all as planned. The loss is the price of taking valid trades.",
    points: ["Loss = planned 1R", "Plan followed"]
  },
  challenge: {
    v: { table: { head: ["Item", "Value"], rows: [
      ["Capital", "₹8,00,000"], ["Risk per trade", "0.5%"], ["Entry", "₹450"], ["Stop", "₹430"], ["Target", "₹500"], ["Other open trades risk", "₹6,000"]
    ] }, ans: true },
    q: "Find the maximum risk, risk per share, quantity, position value, reward-to-risk, and the total portfolio risk if the trade is added.",
    steps: ["Risk = capital × 0.5%", "Risk per share = entry − stop", "Quantity = risk ÷ risk per share", "Total risk = this trade + other open trades"],
    answer: "Max risk = 0.5% of ₹8,00,000 = ₹4,000. Risk per share = ₹450 − ₹430 = ₹20. Quantity = 4,000 ÷ 20 = 200 shares. Position value = 200 × ₹450 = ₹90,000. Reward per share = ₹50 against ₹20 risk, so reward-to-risk is 2.5 (1:2.5). Total portfolio risk = ₹4,000 + ₹6,000 = ₹10,000, which is 1.25% of capital."
  },
  widget: "possize",
  practice: {
    task: "For each paper-trade candidate from Day 86, write entry, invalidation, stop, risk per share, quantity, position value and reward-to-risk. Use the calculator below. Then add the total open risk.",
    steps: ["Entry and stop from the chart", "Quantity from the calculator", "Check position value vs capital", "Add up open risk"],
    answer: "Check yourself: every quantity is rounded down; position value is below your capital; reward-to-risk meets your rule (for example at least 1:2); total open risk is inside the limit from your plan. If a candidate fails any check, mark it Skip."
  },
  quiz: [
    { q: "Capital ₹5,00,000, risk 1%, entry ₹250, stop ₹240. What is the quantity?", options: ["200", "500", "1,000"], answer: 1, explain: "Risk is ₹5,000. Risk per share is ₹10. 5,000 ÷ 10 = 500." },
    { q: "Where does the stop go?", options: ["At a round percentage", "Just beyond the invalidation point", "At the target"], answer: 1, explain: "The stop sits where the idea is proven wrong." },
    { q: "What if the position value is more than your capital?", options: ["Buy anyway", "Reduce the quantity or skip", "Increase risk"], answer: 1, explain: "You cannot buy more than you can pay for. Reduce the size or skip." },
    { q: "Why add up open-trade risk?", options: ["To see total exposure", "To raise the target", "To set the entry"], answer: 0, explain: "Several small risks can add to a large one. Keep the total inside your limit." }
  ],
  rule: "Entry, stop and quantity are written before the order is placed."
};

/* ================= DAY 88 ================= */
BOOK.days[88] = {
  title: "Paper Trade: Management",
  time: "45–75 min",
  learn: [
    "Follow the exit plan you wrote before entry",
    "Apply a trailing stop and a partial exit",
    "Avoid moving a stop down or exiting from fear",
    "Record management decisions in the journal"
  ],
  why: "Many trades are decided after entry, not at entry. Fear and hope push you to break your plan. A written management plan lets you act calmly.",
  see: { v: { chart: "trade-trailing", lab: false }, cap: "Hypothetical Example. Look at the red steps under price. They only move up. What are they?" },
  ask: {
    q: "What are the rising red steps under price?",
    options: ["Profit targets", "A trailing stop that only moves up", "Support zones"],
    answer: 1,
    explain: "It is a trailing stop. It moves up behind price as higher swing lows form and never moves down. It protects open profit while the trade can run."
  },
  explain: [
    "Before entry, you chose how to exit. Options: a fixed target such as 2R, a trailing stop under swing lows, a partial exit, or a mix.",
    "After entry, do only what the plan says. If price reaches +1R and the plan says sell half and move the stop to breakeven, do exactly that.",
    "Never move a stop **down** to give a trade more room. That turns a planned loss into an open-ended one.",
    "Write each action in the journal with the date and the reason."
  ],
  terms: [{ t: "Trailing stop", d: "A stop that moves up behind price as the trade makes progress, and never moves down." }],
  ex1: {
    title: "A trailing stop at work",
    v: { chart: "trade-trailing" },
    text: "Hypothetical Example. The stop moved up three times, each time under a higher swing low. Price finally fell back and hit the last stop. The trade closed in profit. The plan decided the exit, not fear.",
    points: ["✓ Stop only moves up", "✓ Exit by rule", "✓ Closed in profit"]
  },
  ex2: {
    title: "Partial exit and breakeven stop",
    v: { chart: "trade-partial" },
    text: "Hypothetical Example. Entry ₹120, stop ₹112. At +1R (₹128) the plan sold half and moved the stop to breakeven (₹120). The remaining shares could run for a bigger target. If price dropped back to ₹120, the loss on that half was zero.",
    points: ["✓ Half sold at +1R", "✓ Stop moved to entry", "✓ Remaining half runs"]
  },
  bad: {
    title: "Exiting during a normal pullback",
    v: { chart: "pullback-healthy" },
    text: "Hypothetical Example. The trader entered during an uptrend. Price made a quiet pullback on low volume, which is normal. They felt nervous and sold, though their stop was still far away. Price then resumed higher. Selling from fear gave up the plan and the profit.",
    points: ["✕ Fear overrode the plan", "✕ Stop not reached", "✕ Missed the move"]
  },
  failed: {
    title: "A gap through the stop",
    v: { chart: "gap-risk" },
    text: "Hypothetical Example. Entry ₹120, stop ₹112. Overnight news made the stock open far below the stop, so the exit happened at the opening price. The loss was larger than 1R. The plan was followed. Gap risk cannot be removed. It can be reduced by small risk per trade and by checking event dates.",
    points: ["Loss > 1R", "Plan followed", "Small risk per trade limits the damage"]
  },
  challenge: {
    v: { table: { head: ["Item", "Value"], rows: [
      ["Entry", "₹500"], ["Stop", "₹480"], ["Quantity", "100"], ["Plan", "At ₹520 (+1R) sell 50 shares and move the stop on the rest to ₹500"], ["Case A", "Price falls back to ₹500 and the rest is stopped"], ["Case B", "Price runs to ₹560 and the rest is sold"]
    ] }, ans: true },
    q: "Ignoring costs, find the total result in ₹ and in R for Case A and Case B.",
    steps: ["Initial risk = (500 − 480) × 100", "First half = 50 × (520 − 500)", "Case A rest = 50 × (500 − 500)", "Case B rest = 50 × (560 − 500)"],
    answer: "Initial risk = ₹2,000 (1R). First half: 50 × 20 = ₹1,000. Case A: rest stopped at ₹500 gives ₹0, total ₹1,000 = +0.5R. Case B: rest 50 × 60 = ₹3,000, total ₹4,000 = +2.0R. The partial exit locks in +0.5R but caps some of the upside."
  },
  practice: {
    task: "Write the management plan for each paper trade: when the stop moves, when to sell part, and what ends the trade. Then update the journal after each trading day with any action taken and the reason. Mark any action that broke the plan as a Rule Violation.",
    steps: ["Write the management plan before entry", "Update daily", "Mark violations honestly"],
    answer: "A good plan has no open choices left: for example, \"Sell half at +1R. Move the stop to breakeven. Trail below each higher swing low. Exit fully on a close below the trail.\" Violations marked honestly are more useful than a perfect-looking journal."
  },
  quiz: [
    { q: "May a stop be moved down to give the trade room?", options: ["Yes, if you feel sure", "No, it turns a planned loss into an open-ended loss", "Only on Fridays"], answer: 1, explain: "Stops move up with the trade, never down." },
    { q: "What does a breakeven stop do?", options: ["Guarantees profit", "Removes loss on the remaining shares if price returns to entry", "Doubles the target"], answer: 1, explain: "It protects capital but may stop you out before a normal pullback ends." },
    { q: "Who decides the exit?", options: ["Your mood on the day", "The plan written before entry", "A friend"], answer: 1, explain: "The written plan protects you from fear and greed." },
    { q: "A gap opens below your stop. Which is correct?", options: ["The stop guarantees a 1R loss", "The loss can be larger than 1R", "The trade is cancelled"], answer: 1, explain: "A stop is not a guarantee. Gaps can jump past it." }
  ],
  rule: "Manage the trade by the plan you wrote, not by the feeling you have."
};

/* ================= DAY 89 ================= */
BOOK.days[89] = {
  title: "Paper-Trade Review",
  time: "60–90 min",
  learn: [
    "Score each trade for process quality, not only profit or loss",
    "Separate good process from lucky results",
    "Calculate the metrics for your paper trades",
    "Write three lessons and one improvement"
  ],
  why: "A winning trade can come from a bad decision, and a losing trade can come from a good one. Reviewing process stops you from learning the wrong lesson from luck.",
  see: { v: { cards: [
    { t: "Good process, good result", d: "Follow it again.", k: "g" },
    { t: "Good process, bad result", d: "Accept it. This is normal variance.", k: "b" },
    { t: "Bad process, good result", d: "Dangerous luck. Fix the habit.", k: "a" },
    { t: "Bad process, bad result", d: "Expected. Learn and repair.", k: "r" }
  ] }, cap: "The four boxes of trade review. Profit and loss decide only the second word. Process decides the first." },
  ask: {
    q: "A trade broke your rules (bought without a valid setup) but made +2R. Which box is it?",
    options: ["Good process, good result", "Bad process, good result", "Bad process, bad result"],
    answer: 1,
    explain: "The result was good but the process was bad. If you repeat it, you rely on luck. Mark it as a rule violation and do not copy it."
  },
  explain: [
    "For each trade ask five yes/no questions: Was the setup valid? Was the entry per the rule? Was the stop per the rule? Was the size correct? Was the exit per the plan?",
    "Score one point for each yes. Five out of five is a perfect process. Profit or loss is recorded separately.",
    "Then calculate your usual numbers: win rate, average win and loss in R, expectancy, profit factor, drawdown and losing streak. Include costs.",
    "Write three lessons and one single improvement for next time. One at a time."
  ],
  terms: [{ t: "Process score", d: "How many of your rules you followed on a trade, independent of profit or loss." }],
  ex1: {
    title: "A process scorecard",
    v: { table: { head: ["Trade", "Valid setup", "Entry", "Stop", "Size", "Exit", "Process", "Result"], rows: [
      ["P1", "Yes", "Yes", "Yes", "Yes", "Yes", "5/5", "+1.9R"],
      ["P2", "Yes", "Yes", "Yes", "Yes", "Yes", "5/5", "−1.0R"],
      ["P3", "No", "Yes", "Yes", "Yes", "Yes", "4/5", "+2.1R"],
      ["P4", "Yes", "No (chased)", "Yes", "No", "Yes", "3/5", "−1.8R"],
      ["P5", "Yes", "Yes", "Yes", "Yes", "No (sold early)", "4/5", "+0.4R"]
    ] }, cap: "Example / Synthetic Data. Five paper trades." },
    text: "Example / Synthetic Data. P2 lost but scored 5/5: good process, bad result. P3 won but had no valid setup: bad process, good result. P4 lost because of chasing and wrong size: bad process, bad result. Reading only the result column would hide all of this.",
    points: ["P2: accept the loss", "P3: do not copy", "P4: fix the habit"]
  },
  ex2: {
    title: "Process score beside P&L",
    v: { bars: [
      { l: "P1 process score", v: 5, t: "5/5", k: "g" },
      { l: "P2 process score", v: 5, t: "5/5", k: "g" },
      { l: "P3 process score", v: 4, t: "4/5", k: "a" },
      { l: "P4 process score", v: 3, t: "3/5", k: "r" },
      { l: "P5 process score", v: 4, t: "4/5", k: "a" }
    ], cap: "Example / Synthetic Data. Process scores for the five paper trades." },
    text: "Example / Synthetic Data. The average process score is (5 + 5 + 4 + 3 + 4) ÷ 5 = 4.2 out of 5. The goal before real money is a steady score near 5, not a high P&L from a few paper trades.",
    points: ["Average process 4.2/5", "Target: near 5"]
  },
  bad: {
    title: "Reviewing only profit and loss",
    v: { chart: "fomo-chase" },
    text: "Hypothetical Example. The trader chased a vertical move and the paper trade closed with a small profit. The review said only \"+0.8R, good\". But the entry was late and the stop distance huge. Repeating this would eventually produce a large loss. A process score would have flagged it.",
    points: ["✕ Profit hid a bad entry", "✕ Chasing is a rule violation"]
  },
  failed: {
    title: "A valid trade that lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Setup valid, entry on the rule, stop where planned, size correct. The breakout reversed and the stop hit, net −1.05R. Process score 5/5. The review note: \"Nothing to fix. This is the cost of doing business.\"",
    points: ["Process 5/5", "Result −1.05R", "Nothing to fix"]
  },
  challenge: {
    v: { equity: [1.9, -1, 2.1, -1.8, 0.4, -1, 1.5, -1, -1, 2.2, -1.05, 1.1] },
    q: "These are 12 paper-trade results in R. Calculate the number of winners, win rate, total R and expectancy. Then name what else you must review before real money.",
    steps: ["Count winners: results above zero", "Add all the R values", "Expectancy = total R ÷ 12"],
    answer: "Winners: 1.9, 2.1, 0.4, 1.5, 2.2 and 1.1 = 6 winners, so the win rate is 50%. The winners add up to +9.2R and the losers to −6.85R, so the total is +2.35R. Expectancy = 2.35 ÷ 12 = about +0.20R per trade. Before real money also review the process score, costs, drawdown, losing streak, and whether any rule violations drove results."
  },
  practice: {
    task: "Review your paper trades so far (or the five in Example 1 if you have none yet). Fill in a process scorecard. Calculate win rate, expectancy and average process score. Write three lessons and one improvement.",
    steps: ["Score each trade 0–5", "Calculate the metrics", "List three lessons", "Choose one improvement"],
    answer: "A good review has a scorecard with every trade, metrics with costs included, and a single next-step improvement, such as \"Stop chasing: enter only on the rule trigger\". Avoid listing ten fixes at once. One change per review is easier to follow."
  },
  quiz: [
    { q: "What does a process score measure?", options: ["Profit", "How many rules you followed", "Luck"], answer: 1, explain: "It is independent of profit or loss." },
    { q: "A rule-following trade loses. How should you treat it?", options: ["Change the rule", "Accept it as normal variance", "Delete it"], answer: 1, explain: "Good process can still lose. One loss does not prove the rule wrong." },
    { q: "A rule-breaking trade wins. What is the risk?", options: ["None", "You may repeat the bad habit because it paid once", "Costs are higher"], answer: 1, explain: "Luck rewards bad habits for a while. Eventually the habit loses large." },
    { q: "How many improvements should one review create?", options: ["As many as possible", "One clear improvement", "Zero"], answer: 1, explain: "One change at a time is easier to follow and to measure." }
  ],
  rule: "Judge the process first, the profit second."
};

/* ================= DAY 90 ================= */
BOOK.days[90] = {
  title: "Final Assessment",
  time: "75–90 min",
  learn: [
    "Run a new chart through the full framework",
    "Decide Take or Skip and explain why",
    "Calculate entry, stop, quantity and risk/reward",
    "Know what to do next: more paper trading, testing and review"
  ],
  why: "You have learned the pieces. Today you use them together on charts you have not seen. The goal is not a perfect score. The goal is to see how a calm, written process leads to a decision.",
  see: { v: { flow: ["Market", "Sector", "Stock", "Trend", "Support / Resistance", "Setup", "Entry", "Stop", "Position size", "Exit", "Journal", "Review"] }, cap: "The Final Framework. Work through it left to right on every chart today." },
  ask: {
    q: "A stock has a valid setup but the market is weak and risk/reward is only 1:1. What does the framework say?",
    options: ["Take it, the setup is valid", "Skip or wait: the market and the reward do not fit the rules", "Double the size to make up for 1:1"],
    answer: 1,
    explain: "A valid setup is only one step. The market context and the reward-to-risk must also meet your written rules. Missing steps mean Skip."
  },
  explain: [
    "Work in order: Market → Sector → Stock → Trend → Support/Resistance → Setup → Entry → Stop → Position Size → Exit → Journal → Review.",
    "If any step fails your rules, the answer is Skip. Skipping is a decision, not a failure.",
    "Calculate numbers by hand: risk per share, quantity, position value, reward-to-risk. The calculators check you.",
    "The screener finds possibilities. The chart provides context. Risk management protects the account. Backtesting tells you whether the rules deserve confidence. Discipline determines whether you follow those rules."
  ],
  ex1: {
    title: "The full framework on one hypothetical trade",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 1000000, riskPct: 1 } },
    text: "Hypothetical Example. Market: NIFTY 50 above a rising 50 EMA. Sector: neutral. Stock: higher highs and higher lows. Setup: pullback to support with a confirming close. Entry ₹1,000, stop ₹950 below the swing low. Capital ₹10,00,000 and risk 1% = ₹10,000. Risk per share ₹50, so quantity = 10,000 ÷ 50 = 200 shares. Position value = ₹2,00,000. Target ₹1,100 gives 1:2. Decision: Take, if the confirming close happens. Then journal and review.",
    points: ["Quantity 200", "Position value ₹2,00,000", "Risk/Reward 1:2", "Decision: Take (if confirmed)"]
  },
  ex2: {
    title: "A pullback that passes the framework",
    v: { chart: "challenge-uptrend-pullback" },
    text: "Hypothetical Example. The trend is up. The pullback stays above the last higher low and reaches the 20 EMA area. The structure is intact. If the market and sector are acceptable and risk/reward is at least 1:2, this is a Take candidate. If the next candles break the pullback low, the idea is invalid.",
    points: ["✓ Trend up", "✓ Structure intact", "✓ Clear invalidation"]
  },
  bad: {
    title: "A support bounce that should be skipped",
    v: { chart: "s-sr-knife" },
    text: "Hypothetical Example. Price falls fast in a strong downtrend toward a support zone. It looks cheap, so a beginner buys. The support breaks and the fall continues. The framework says: trend is down, no confirmation, so Skip. Waiting for a base and a higher low would be the rule.",
    points: ["✕ Strong downtrend", "✕ No confirmation", "✕ Support weak"]
  },
  failed: {
    title: "A valid Take that lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Every framework step passed, and the trade was taken. The breakout reversed and the stop hit for −1R. Review note: \"Process followed. Loss accepted.\" Good frameworks lose sometimes. The skill is repeating the process.",
    points: ["Process followed", "Loss −1R", "Journal updated"]
  },
  challenge: {
    v: { chart: "challenge-invalid", ans: true },
    q: "Look at this unlabelled uptrend. Where does the trade idea become invalid? Then press Show Answer.",
    steps: ["Find the last swing low", "Place the stop just below it", "Note where an entry idea would sit"],
    answer: "The idea becomes invalid on a close below the last swing low. The stop goes just under it. An entry idea sits near the high of the latest pullback bounce. If price breaks that swing low, the higher-low structure is gone."
  },
  takeskip: {
    v: { chart: "s-ema20-good" },
    facts: { Market: "NIFTY 50: above rising 50 EMA", Sector: "Strong", Trend: "Higher highs and higher lows; price above rising 20 and 50 EMAs", Setup: "Pullback to the 20 EMA, structure intact, confirmation candle", Entry: "Close above the previous day's high", Stop: "Below the pullback low", Exit: "2R target or close below the stop", "Risk/Reward": "1:2 or better" },
    answer: "take",
    explain: "Every level agrees: market, sector, trend and structure. The setup matches the written rules, entry is a defined trigger, and the stop sits at invalidation. Risk/reward meets the 1:2 minimum. Under these rules the answer is Take. It can still lose, and a loss of 1R would be accepted."
  },
  identify: [
    { v: { chart: "challenge-hh-hl", lab: false }, q: "What is the stock trend?", options: ["Uptrend", "Downtrend", "Sideways"], answer: 0, explain: "Each peak and each dip is higher than the one before, so the trend is up." },
    { v: { chart: "challenge-support", lab: false }, q: "Where is the best support area?", options: ["Near ₹117, where the peaks are", "Near ₹100, where price bounced three times", "There is no support"], answer: 1, explain: "Three lows land near ₹100. That repeated buyer reaction marks a support zone." },
    { v: { chart: "challenge-resistance", lab: false }, q: "Where is the resistance zone?", options: ["Near ₹120, where three peaks stopped", "Near ₹105, the dips", "Near ₹130"], answer: 0, explain: "Three peaks stopped near ₹120. Sellers kept appearing there." },
    { v: { chart: "challenge-breakout-weak", lab: false }, q: "A candle pokes above resistance. Is the breakout strong or weak?", options: ["Strong", "Weak: it closes back inside the range on low volume", "Cannot tell"], answer: 1, explain: "The close is back below resistance and volume is low. This is not a confirmed breakout." },
    { v: { chart: "challenge-invalid", lab: false }, q: "Where is the invalidation point?", options: ["Just below the last swing low", "At the latest high", "At the start of the chart"], answer: 0, explain: "Below the last swing low the higher-low structure fails." },
    { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1060 } }, q: "Your rule needs reward-to-risk of at least 1:2. Does this plan qualify?", options: ["Yes", "No: reward ₹60 against risk ₹50 is only 1:1.2", "Yes, if volume is high"], answer: 1, explain: "Reward is ₹60 and risk is ₹50, so the ratio is 1:1.2. It does not meet the 1:2 rule. Skip or find a better entry." },
    { v: { trade: { name: "ABC Ltd.", entry: 500, stop: 480, target: 540, capital: 1000000, riskPct: 0.5 } }, q: "Capital ₹10,00,000, risk 0.5%. Entry ₹500, stop ₹480. What quantity fits the risk limit?", options: ["250", "500", "2,500"], answer: 0, explain: "Risk is ₹5,000. Risk per share is ₹20. 5,000 ÷ 20 = 250 shares. Position value is ₹1,25,000." },
    { v: { chart: "challenge-uptrend-pullback", lab: false }, q: "What is the setup on this chart?", options: ["A pullback in an uptrend near the 20 EMA", "A double top", "A falling channel"], answer: 0, explain: "The trend is up and price has pulled back toward the EMA while structure holds." }
  ],
  practice: {
    task: "Choose one chart from your watchlist today. Write answers to all twelve framework steps on one page. Calculate quantity and reward-to-risk. Decide Take or Skip. Then write a three-line plan for what you will do next: how many paper trades to finish, which backtest to run next, and when you will review.",
    steps: ["Answer the 12 steps", "Calculate numbers", "Decide Take or Skip", "Write the next-steps plan"],
    answer: "A complete page has an answer for every step and a clear Take or Skip with a reason. A good next-steps plan says: finish at least 20 paper trades, complete a larger backtest of one setup with an out-of-sample test, and review your process score every week. Do not move to real money until the evidence supports it, and then start with very small risk."
  },
  quiz: [
    { q: "Which step comes right after Setup in the framework?", options: ["Entry", "Market", "Review"], answer: 0, explain: "The order is Market, Sector, Stock, Trend, Support/Resistance, Setup, Entry, Stop, Position Size, Exit, Journal, Review." },
    { q: "If one framework step fails the rules, the answer is…", options: ["Take with half size", "Skip", "Take anyway"], answer: 1, explain: "A rule-based system skips when the rules are not met." },
    { q: "Entry ₹200, stop ₹190, risk ₹4,000. Quantity?", options: ["400", "40", "4,000"], answer: 0, explain: "Risk per share is ₹10. 4,000 ÷ 10 = 400 shares." },
    { q: "What do screeners do?", options: ["Tell you what to buy", "Find possibilities that still need chart review", "Set your stop"], answer: 1, explain: "A screener is a shortlist tool. Every candidate needs a manual chart review." },
    { q: "Does finishing this book mean you are ready for real money?", options: ["Yes", "No: first paper trade, backtest with out-of-sample data, and review", "Only with options"], answer: 1, explain: "Learning is the start. Evidence from testing and paper trading comes before real capital." }
  ],
  rule: "The screener finds possibilities. The chart provides context. Risk management protects the account. Backtesting tells you whether the rules deserve confidence. Discipline determines whether you follow those rules."
};
