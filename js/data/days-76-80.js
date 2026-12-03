window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 76 ================= */
BOOK.days[76] = {
  title: "Define the Market and Universe",
  time: "45–60 min",
  learn: [
    "Say exactly which market and timeframe you will trade",
    "Build a universe of liquid stocks with written selection rules",
    "Spot stocks that do NOT belong in a beginner universe",
    "Keep the list small enough to review every week"
  ],
  why: "A screener only finds ideas inside the list you give it. A bad list gives bad ideas. A clear universe also makes backtesting fair, because you test the same kind of stocks every time.",
  see: { v: { flow: ["All NSE/BSE stocks", "Liquidity filter", "Price and history filter", "Sector spread check", "Watchlist of 30–50 stocks"] }, cap: "Hypothetical Example. The universe is a funnel. You start wide and remove stocks with written rules. Read the funnel left to right." },
  ask: {
    q: "Which stock fits a beginner swing-trading universe?",
    options: [
      "XYZ Ltd.: trades ₹3 crore a day, jumps 8% on random days",
      "ABC Ltd.: trades ₹150 crore a day, three years of clean daily history",
      "PQR Ltd.: new listing, 10 days of history, a friend sent a tip"
    ],
    answer: 1,
    explain: "ABC Ltd. fits. It is liquid, so you can enter and exit near the price you planned. It has enough history to read trends and to backtest. XYZ is thin and jumpy. PQR has too little history and the only reason to hold it is a tip, not a rule."
  },
  explain: [
    "Your **market** is where you trade. In this book it is Indian cash equities on NSE and BSE. Your **timeframe** is the daily chart.",
    "Your **universe** is the list of stocks you are allowed to trade. Write the rules for the list first. Then fill the list.",
    "Good rules are simple: enough **liquidity** (many shares trade every day), enough history, and a spread of sectors. Use the NIFTY 50, NIFTY BANK and NIFTY IT as benchmarks to judge market context.",
    "Keep the list short. Thirty to fifty stocks is enough. You cannot review five hundred charts with care."
  ],
  terms: [
    { t: "Universe", d: "The list of stocks you allow yourself to trade. Written rules decide who is on it." },
    { t: "Liquidity", d: "How easily you can buy or sell without moving the price. High daily traded value means high liquidity." }
  ],
  ex1: {
    title: "A written universe rule card",
    v: { table: { head: ["Rule", "Example setting (you choose your own)", "Why it exists"], rows: [
      ["Market", "NSE cash equities only", "No futures, options or leverage while learning"],
      ["Timeframe", "Daily chart, hold days to weeks", "Fits a full-time job"],
      ["Liquidity", "Average daily traded value above ₹50 crore", "Small slippage when you enter or exit"],
      ["History", "At least 2 years of daily data", "Enough swings to read trends and backtest"],
      ["Spread", "No more than 5 stocks per sector", "Avoids one big sector bet"],
      ["Size", "30–50 stocks, reviewed every month", "Small enough to study properly"]
    ] }, cap: "Example thresholds only. They are illustrations, not advice. Set limits that fit your own capital." },
    text: "Hypothetical Example. Every rule on this card can be checked with a yes or no. ABC Ltd. trades ₹150 crore a day, so it passes the liquidity rule. XYZ Ltd. trades ₹3 crore, so it fails.",
    points: ["✓ Each rule is a yes/no check", "✓ Each rule has a reason", "✓ The list is small"]
  },
  ex2: {
    title: "A universe spread across sectors",
    v: { bars: [
      { l: "Banks and finance", v: 5, t: "5 stocks", k: "b" },
      { l: "IT", v: 5, t: "5 stocks", k: "b" },
      { l: "Autos", v: 4, t: "4 stocks", k: "b" },
      { l: "Pharma", v: 4, t: "4 stocks", k: "b" },
      { l: "Energy and metals", v: 5, t: "5 stocks", k: "b" },
      { l: "FMCG and others", v: 5, t: "5 stocks", k: "b" }
    ], cap: "Example / Synthetic Data. A 28-stock universe. No sector holds more than five stocks." },
    text: "Hypothetical Example. This learner kept five bank stocks at most. If banks fall together, only one part of the list is hurt. A universe of 20 banks would behave like one big bet.",
    points: ["✓ Six sectors", "✓ Maximum five stocks in any sector"]
  },
  bad: {
    title: "A universe built from tips",
    v: { table: { head: ["What the list says", "What is wrong"], rows: [
      ["Stocks my friend likes", "No written rule. You cannot test it."],
      ["Anything that went up 20% this week", "Chasing. You enter late with a wide stop."],
      ["Stocks under ₹20", "Cheap price is not the same as liquid. Many are thinly traded."],
      ["Every stock on NSE", "Too many to review. You will skim and make mistakes."]
    ] }, cap: "These lists look easy. They give weak, untestable ideas." },
    text: "Hypothetical Example. A learner kept adding stocks they saw on social media. The list grew to 400 names. They could not review them, so they traded the ones that looked exciting that day. Excitement is not a selection rule.",
    points: ["✕ No written rule", "✕ Impossible to backtest", "✕ Too long to review"]
  },
  failed: {
    title: "A good universe still has gap risk",
    v: { chart: "gap-risk" },
    text: "Hypothetical Example. ABC Ltd. passed every universe rule. The learner entered at ₹120 with a stop at ₹112. Overnight, bad news arrived and the stock opened below the stop. The loss was bigger than 1R. The universe was fine. Even liquid stocks can gap. This is why risk per trade must stay small.",
    points: ["Liquid stocks can still gap", "Small risk per trade protects you", "Check results dates before entering"]
  },
  challenge: {
    v: { table: { head: ["Stock", "Avg daily traded value", "History", "Sector count already held"], rows: [
      ["ABC Ltd.", "₹120 crore", "4 years", "2 of 5 banks"],
      ["XYZ Ltd.", "₹4 crore", "3 years", "0 of 5"],
      ["PQR Ltd.", "₹90 crore", "6 months", "1 of 5"],
      ["LMN Ltd.", "₹75 crore", "5 years", "5 of 5 banks"],
      ["DEF Ltd.", "₹60 crore", "3 years", "1 of 5"]
    ] }, ans: true },
    q: "Use the rule card from Example 1 (liquidity above ₹50 crore, 2 years of history, max 5 per sector). Which stocks pass?",
    steps: ["Check liquidity first.", "Then check history.", "Then check the sector limit."],
    answer: "ABC Ltd. passes all three rules. DEF Ltd. passes all three. XYZ Ltd. fails liquidity (₹4 crore). PQR Ltd. fails history (6 months). LMN Ltd. passes liquidity and history but the bank limit of 5 is already full, so it fails the spread rule."
  },
  practice: {
    task: "Write your own one-page universe card. Choose a market, timeframe, a liquidity limit, a history limit, a sector limit and a list size. Then pick 30 stocks that pass and write the sector next to each.",
    steps: ["Write 6 rules", "Check each stock with yes/no", "Count stocks per sector", "Remove extra stocks until the list is 30–50"],
    answer: "Check yourself: every rule is a yes/no test. No sector has more than your limit. The list is 30–50 names. You can explain in one sentence why each stock is on it. If a stock is on the list only because it \"looks good\", remove it."
  },
  quiz: [
    { q: "What is a trading universe?", options: ["Your best stock tips", "The written list of stocks you allow yourself to trade", "All stocks on the exchange"], answer: 1, explain: "A universe is the list chosen by written rules. It is not a tip list and not the whole exchange." },
    { q: "Why does liquidity matter for a swing trader?", options: ["It makes the stock go up", "You can enter and exit near the planned price", "It removes gap risk"], answer: 1, explain: "Liquid stocks have many buyers and sellers, so slippage is small. It does not stop gaps or guarantee profit." },
    { q: "Why limit the number of stocks per sector?", options: ["To avoid one hidden sector bet", "To get higher returns", "Because the exchange asks for it"], answer: 0, explain: "Stocks in one sector often fall together. A sector limit spreads risk across different drivers." },
    { q: "How big should a beginner universe be?", options: ["10,000 names", "30–50 names you can really review", "Only one stock"], answer: 1, explain: "A list of 30–50 names is wide enough for ideas and small enough to study with care." }
  ],
  rule: "Write the universe rules first, then pick stocks that pass them."
};

/* ================= DAY 77 ================= */
BOOK.days[77] = {
  title: "Define Setup, Entry, and Invalidation",
  time: "45–75 min",
  learn: [
    "Turn a vague idea into a rule that a stranger could test",
    "Write the setup, the entry trigger and the invalidation point",
    "Tell a testable rule from a feeling",
    "Fill in a setup rule card"
  ],
  why: "If a rule is vague, you will bend it in the moment. If it is exact, you can test it and follow it. Invalidation tells you in advance where your idea is wrong, so the loss is planned.",
  see: { v: { table: { head: ["Vague idea", "Testable rule"], rows: [
    ["Buy strong stocks", "Close above the highest high of the last 20 days"],
    ["Buy a pullback", "Price is above a rising 50 EMA and closes within 2% of the 20 EMA"],
    ["Use a stop somewhere below", "Stop = just below the last swing low"],
    ["Get out if it looks bad", "Exit if price closes below the stop level"]
  ] } }, cap: "Hypothetical Example. Left side: feelings. Right side: yes/no checks. Notice that every right-hand rule can be tested on a chart." },
  ask: {
    q: "Which sentence is a testable rule?",
    options: [
      "Buy when the stock looks strong",
      "Buy when the close is above the highest high of the last 20 days and volume is above its 20-day average",
      "Buy when I feel good about the market"
    ],
    answer: 1,
    explain: "Only the second sentence can be answered with yes or no on any chart. \"Looks strong\" and \"feel good\" change from person to person and from day to day."
  },
  explain: [
    "A **setup** is the situation you wait for. Example: a stock in an uptrend pulls back to a support zone.",
    "An **entry trigger** is the exact event that makes you buy. Example: the next close above the previous day's high.",
    "**Invalidation** is the price where your idea is wrong. If price reaches it, you exit. Your stop goes there.",
    "Write all three in simple words. If you cannot write it, you cannot test it."
  ],
  terms: [
    { t: "Invalidation", d: "The price level where your trade idea is proven wrong. The stop goes there." },
    { t: "Entry trigger", d: "The exact event that tells you to buy, written as a yes/no rule." }
  ],
  ex1: {
    title: "Rules applied to a pullback chart",
    v: { chart: "s-ema20-good" },
    text: "Hypothetical Example. Setup: price above a rising 50 EMA and a rising 20 EMA, with higher highs and higher lows. Trigger: after a pullback to the 20 EMA, enter when price closes above the previous day's high. Invalidation: a close below the pullback low. On this chart all three conditions appear in order.",
    points: ["✓ Setup is checkable", "✓ Trigger is a single event", "✓ Invalidation is a price"]
  },
  ex2: {
    title: "The same rules as a trade plan",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 } },
    text: "Hypothetical Example. Entry ₹1,000 on the trigger. Invalidation and stop at ₹950, just below the pullback low. Risk is ₹50 a share. Target ₹1,100 gives ₹100 of reward. Risk/Reward is 1:2.",
    points: ["Risk ₹50/share", "Reward ₹100/share", "Risk/Reward 1:2"]
  },
  bad: {
    title: "A setup that cannot be tested",
    v: { table: { head: ["Rule as written", "Problem"], rows: [
      ["Buy when it looks like it wants to go up", "Opinion. Two people will answer differently."],
      ["Stop: 5% below, but I will decide later", "Stop is not fixed. You may move it."],
      ["Exit when I get nervous", "Fear is not a rule."],
      ["Take profit when it feels enough", "No target. Winners are cut short."]
    ] }, cap: "Four rules that feel natural but give no way to test or repeat." },
    text: "Hypothetical Example. A learner tested \"buy when it looks strong\" on 30 charts. Looking back, almost every winner looked strong, because they already knew the future. This is look-ahead bias. A vague rule lets hindsight in.",
    points: ["✕ Feelings change", "✕ Rules left open", "✕ Hindsight sneaks in"]
  },
  failed: {
    title: "A clear rule can still lose",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The rule was exact: close above the 20-day high, enter at ₹121, stop at ₹116. All conditions were met. Price reversed and the stop was hit. The loss was −1R, as planned. The rule was followed. One loss does not prove the rule wrong. Only a larger test can.",
    points: ["Rules met, trade lost", "Loss was −1R as planned", "One trade proves nothing"]
  },
  challenge: {
    v: { table: { head: ["#", "Statement"], rows: [
      ["1", "Buy when RSI feels low"],
      ["2", "Buy at the next open after a close above the 20-day high"],
      ["3", "Stop below the last swing low"],
      ["4", "Sell when I see something scary"],
      ["5", "Exit if the close is below the stop price"]
    ] }, ans: true },
    q: "Which statements are testable rules? List the numbers.",
    steps: ["Ask: can I answer yes or no on any chart?", "Is any word an opinion or a feeling?"],
    answer: "Statements 2, 3 and 5 are testable. Statement 1 uses \"feels\" and no number. Statement 4 uses \"scary\", a feeling. A rule must give the same answer for anyone looking at the same chart."
  },
  practice: {
    task: "Write a Setup Rule Card for one idea you like. Use these headings: Universe, Setup, Entry trigger, Invalidation (stop), and Exit. Each must be a yes/no rule. Then ask a friend to read it and mark any word that is an opinion.",
    steps: ["Write the setup in one sentence", "Write the trigger as one event", "Write invalidation as a price location", "Remove opinion words"],
    answer: "Model answer: Setup: price above rising 50 EMA, pullback toward 20 EMA. Trigger: close above previous day's high. Invalidation: close below the pullback low. Exit: target at 2R or close below stop. If your card has words like \"strong\", \"looks\" or \"feels\", replace them with a number or an exact event."
  },
  quiz: [
    { q: "What is invalidation?", options: ["The price where the idea is wrong", "The price where you hope to sell", "The first candle of the day"], answer: 0, explain: "Invalidation is the point where the reason for the trade no longer holds. The stop is placed there." },
    { q: "Which part of a rule says WHEN to buy?", options: ["Universe", "Entry trigger", "Target"], answer: 1, explain: "The trigger is the single event that tells you to buy." },
    { q: "Why does a vague rule cause look-ahead bias?", options: ["It makes the chart bigger", "You judge it after seeing the future", "It uses too many indicators"], answer: 1, explain: "When a rule is loose, you can fit it to what you already know happened, so the test looks better than reality." },
    { q: "A trade follows the rules and loses. What should you do?", options: ["Change the rule immediately", "Record it and judge the rule on many trades", "Skip the next three signals"], answer: 1, explain: "One loss is normal. A rule needs many recorded trades before you judge it." }
  ],
  rule: "If a rule is not a yes/no check, it is not a rule yet."
};

/* ================= DAY 78 ================= */
BOOK.days[78] = {
  title: "Define Position Size and Exit",
  time: "45–75 min",
  learn: [
    "Set position size from the stop distance, not from a feeling",
    "Choose how you will exit: target, trailing stop, or both",
    "Put the whole plan on one page",
    "Check the plan before you click buy"
  ],
  why: "The size of your position decides how much one wrong trade costs. The exit decides how you take profit. When both are written down in advance, you trade the plan instead of your mood.",
  see: { v: { chart: "trade-plan-long", lab: false }, cap: "Hypothetical Example — ABC Ltd. Look at the three horizontal lines to the right of the entry. Which one limits your loss?" },
  ask: {
    q: "Which part of the plan limits how much you can lose?",
    options: ["The target", "The quantity, set from the stop distance", "The name of the stock"],
    answer: 1,
    explain: "The stop says where you exit. The quantity decides how many rupees you lose when the stop is hit. Both together cap the loss. The target only affects the profit."
  },
  explain: [
    "Start with the money you accept to lose on one trade. Example: 1% of ₹5,00,000 = ₹5,000. This is only an educational example, not advice.",
    "Risk per share = entry − stop. Quantity = accepted risk ÷ risk per share. Round down.",
    "Choose an exit before you enter. Options: a fixed target such as 2R, a trailing stop under swing lows, or a mix.",
    "Put it all on one page. A short plan is easier to follow when you feel stress."
  ],
  terms: [{ t: "Position size", d: "The number of shares you buy. It comes from accepted risk divided by risk per share." }],
  ex1: {
    title: "Worked example, step by step",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. Capital ₹5,00,000. Risk 1% = ₹5,000. Entry ₹1,000, stop ₹950, so risk per share = ₹50. Quantity = 5,000 ÷ 50 = 100 shares. Position value = 100 × ₹1,000 = ₹1,00,000. If the stop hits, you lose about ₹5,000, which is 1R.",
    points: ["Max risk ₹5,000", "Risk/share ₹50", "Quantity 100", "Position value ₹1,00,000"]
  },
  ex2: {
    title: "A different stop gives a different quantity",
    v: { chart: "trade-plan-long" },
    text: "Hypothetical Example. ABC Ltd. entry ₹125, stop ₹118, so risk per share = ₹7. With the same ₹5,000 risk, quantity = 5,000 ÷ 7 = 714 shares (rounded down). Position value = 714 × 125 = ₹89,250. Target ₹139 is 2R, because ₹14 reward is twice the ₹7 risk. The stop distance is different, so the quantity is different. The risk in rupees stays the same.",
    points: ["Risk/share ₹7", "Quantity 714", "Position value ₹89,250", "Target ₹139 = 2R"]
  },
  bad: {
    title: "Sizing by feeling",
    v: { table: { head: ["What the learner did", "What happened"], rows: [
      ["\"I like this one, buy 500 shares\"", "Risk was ₹25,000 on a ₹5,00,000 account (5%)"],
      ["Same quantity on every trade", "A wide-stop trade risked far more than a tight-stop trade"],
      ["Doubled size after two wins", "One loss erased both wins"]
    ] }, cap: "Hypothetical Example. Quantity must come from the stop distance." },
    text: "Hypothetical Example. The learner bought 500 shares at ₹1,000 with a stop at ₹950. Risk was 500 × 50 = ₹25,000, five times the planned ₹5,000. One stop-out cost 5R. Feeling-based sizing makes one loss very large.",
    points: ["✕ Quantity chosen by feeling", "✕ Risk not capped", "✕ Size grew after wins"]
  },
  failed: {
    title: "A well-sized trade that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, risk ₹5 a share, quantity 1,000 for ₹5,000 risk. The stop was hit and the loss was about ₹5,000, plus costs. That is −1R, as planned. The account lost 1% and the plan was followed. This is what a controlled loss looks like.",
    points: ["Loss = planned 1R", "Plan followed", "Next trade is a fresh trade"]
  },
  challenge: {
    v: { table: { head: ["Item", "Value"], rows: [
      ["Capital", "₹4,00,000"],
      ["Risk per trade", "0.5%"],
      ["Entry", "₹800"],
      ["Stop", "₹760"],
      ["Target", "₹880"]
    ] }, ans: true },
    q: "Find the maximum risk in ₹, risk per share, quantity, position value, and the reward-to-risk ratio.",
    steps: ["Risk = capital × risk %", "Risk per share = entry − stop", "Quantity = risk ÷ risk per share (round down)", "Position value = quantity × entry"],
    answer: "Max risk = 0.5% of ₹4,00,000 = ₹2,000. Risk per share = ₹800 − ₹760 = ₹40. Quantity = 2,000 ÷ 40 = 50 shares. Position value = 50 × ₹800 = ₹40,000. Reward per share = ₹880 − ₹800 = ₹80, so reward-to-risk is 80 ÷ 40 = 1:2."
  },
  widget: "possize",
  practice: {
    task: "Use the calculator below. First type the Day 78 challenge numbers and check your answer. Then write a one-page trading plan with: universe, setup, entry, stop, risk %, position size rule, exit rule, and the maximum number of open trades.",
    steps: ["Check the challenge in the calculator", "Write the plan on one page", "Add a maximum open-risk limit"],
    answer: "The calculator should show ₹2,000 risk, ₹40 risk per share, 50 shares and ₹40,000 position value. A good one-page plan names each item as a rule, for example: risk 0.5% per trade, no more than 4 open trades, exit at 2R or on a close below the stop."
  },
  quiz: [
    { q: "How do you find quantity?", options: ["Accepted risk ÷ risk per share", "Capital ÷ price", "Target − entry"], answer: 0, explain: "Quantity comes from the money you accept to lose divided by the loss per share if the stop is hit." },
    { q: "Capital ₹5,00,000, risk 1%, risk per share ₹20. What is the quantity?", options: ["100", "250", "500"], answer: 1, explain: "Risk is ₹5,000. 5,000 ÷ 20 = 250 shares." },
    { q: "Two trades have different stop distances. If you want the same rupee risk, what must change?", options: ["The stock", "The quantity", "The target"], answer: 1, explain: "A wider stop needs fewer shares. A tighter stop allows more shares for the same rupee risk." },
    { q: "Why decide the exit before entering?", options: ["To avoid deciding under stress", "Because brokers ask", "Exits never change"], answer: 0, explain: "A written exit protects you from fear and greed once the trade is live." }
  ],
  rule: "Size from the stop, then write the exit before you enter."
};

/* ================= DAY 79 ================= */
BOOK.days[79] = {
  title: "Backtesting Basics",
  time: "45–75 min",
  learn: [
    "Explain what a backtest asks and what it cannot tell you",
    "Understand why sample size matters",
    "Name the common biases: look-ahead, cherry-picking, overfitting",
    "Keep execution consistent from trade to trade"
  ],
  why: "A strategy that sounds good is only an idea. A backtest shows what would have happened if you followed the exact rules in the past. It does not promise the future, but it stops you from trusting stories.",
  see: { v: { steps: ["Write exact rules", "Choose a historical period", "Move to the start of the chart", "Do not look ahead", "Record every valid setup", "Calculate results in R", "Analyse the results"] }, cap: "The backtest path. Read the steps in order. Each step stops a bias from entering." },
  ask: {
    q: "A strategy won 8 of its last 10 trades. What can you say?",
    options: ["It works and will keep working", "Ten trades are too few to know", "Its win rate is always 80%"],
    answer: 1,
    explain: "Ten trades is a very small sample. Luck can produce 8 wins easily. You need many more trades, across different market conditions, before you learn anything useful."
  },
  explain: [
    "A **backtest** asks: if I had followed these exact rules in the past, what would have happened? It tests rules, not feelings.",
    "**Sample size** is the number of trades. Start with 20 to check that your rules and journal work. Then aim for 100 where practical. This is a learning goal, not a magic number.",
    "**Look-ahead bias** means using information that was not available on that day. **Cherry-picking** means choosing only the good periods. **Overfitting** means tuning rules until they fit the past perfectly.",
    "Execute the same way every time. Same entry rule, same stop rule, same exit rule."
  ],
  terms: [
    { t: "Backtest", d: "A test of exact trading rules on past data to see what would have happened." },
    { t: "Look-ahead bias", d: "Using information from the future when deciding a past trade." }
  ],
  ex1: {
    title: "Why small samples fool us",
    v: { bars: [
      { l: "Win rate after 10 trades", v: 80, t: "80%", k: "a" },
      { l: "Win rate after 50 trades", v: 56, t: "56%", k: "b" },
      { l: "Win rate after 100 trades", v: 46, t: "46%", k: "b" },
      { l: "Win rate after 300 trades", v: 44, t: "44%", k: "b" }
    ], cap: "Example / Synthetic Data. The win rate settles as trades grow." },
    text: "Example / Synthetic Data. The first ten trades looked great at 80%. As more trades were added, the win rate settled near 44%. Early luck faded. More trades give a steadier picture.",
    points: ["✓ Small samples swing wildly", "✓ Large samples settle", "✓ Judge only after many trades"]
  },
  ex2: {
    title: "A clear rule on a chart",
    v: { chart: "base-breakout" },
    text: "Hypothetical Example. Rule: buy a close above the 20-day base high with volume above average. Stop below the base low. Every time the rule triggers on any chart, you record the trade, win or lose. The rule never changes mid-test.",
    points: ["✓ Exact trigger", "✓ Exact stop", "✓ Every trigger is recorded"]
  },
  bad: {
    title: "Cherry-picking the best examples",
    v: { cards: [
      { t: "Only showing winners", d: "You screenshot the 10 charts that worked. The 30 that failed are not in the test.", k: "r" },
      { t: "Only testing a bull run", d: "A rule can look perfect in a rising market and fail in a falling one.", k: "r" },
      { t: "Tuning until it fits", d: "You change the rule after each loss until the past looks great. This is overfitting.", k: "r" }
    ], cap: "Three ways a backtest lies." },
    text: "Hypothetical Example. A learner tested a breakout rule only on the six months when the market rose. The result looked strong. When the market turned sideways, the same rule lost money. The test did not include different conditions.",
    points: ["✕ Missing losses", "✕ One market type only", "✕ Rules changed after seeing results"]
  },
  failed: {
    title: "A fair test that still showed a poor result",
    v: { equity: [-1, 2, -1, -1, -1, 1.5, -1, -1, 2, -1, -1, -1, 1, -1, -1, 1.2, -1, -1, -1, 1.5] },
    text: "Example / Synthetic Data. The rules were frozen. All 20 trades were recorded. The curve ended below zero, so the rules showed no useful edge in this sample. That is a useful answer. The learner saved real money by learning this on paper.",
    points: ["✓ Honest test", "✓ Negative result is still information", "✓ Rules stay frozen; a new version gets a new test"]
  },
  challenge: {
    v: { cards: [
      { t: "A", d: "I tested only the stocks that later became winners.", k: "r" },
      { t: "B", d: "I recorded every valid setup, including losers.", k: "g" },
      { t: "C", d: "I changed the stop after seeing three losses, then re-tested the same trades.", k: "r" },
      { t: "D", d: "I wrote the entry and stop before moving to the next candle.", k: "g" }
    ], ans: true },
    q: "Which of A, B, C, D follow good backtesting practice?",
    steps: ["Ask: was information from the future used?", "Ask: were all valid setups recorded?", "Ask: were rules changed after seeing results?"],
    answer: "B and D are good practice. A uses future knowledge (survivorship and look-ahead bias). C changes rules after seeing results, which is overfitting. If a rule is changed, create Strategy v2 and run a fresh test."
  },
  practice: {
    task: "Write down the minimum plan for a 20-trade starter backtest of one setup: the stock list, the period, the exact entry, stop and exit, the columns of your journal, and how you will avoid looking at future candles.",
    steps: ["List 6 columns for the journal", "Pick one period of 1–2 years", "State the first 20 trades are for checking the process"],
    answer: "A good plan has: the universe from Day 76, a period such as 1–2 years, the exact rules from Day 77, journal columns such as date, symbol, entry, stop, exit, quantity, costs and R, and a note to cover or hide future candles. It also says the first 20 trades only test the process, not the strategy."
  },
  quiz: [
    { q: "What does a backtest ask?", options: ["Will the stock rise tomorrow?", "What would have happened if I followed these exact rules?", "Which stock is best?"], answer: 1, explain: "A backtest checks rules against the past. It does not predict the future." },
    { q: "What is look-ahead bias?", options: ["Using future information in a past decision", "Using too many indicators", "Looking at a bigger chart"], answer: 0, explain: "You may only use information that existed on that day." },
    { q: "Why is a 10-trade win rate unreliable?", options: ["Brokers hide data", "The sample is small and luck dominates", "Win rate has no meaning"], answer: 1, explain: "Small samples swing a lot. More trades give a steadier picture." },
    { q: "You change a stop rule after losses. What is the right move?", options: ["Keep editing the same test", "Create Strategy v2 and test it separately", "Delete the losing trades"], answer: 1, explain: "Changing rules inside one test is overfitting. A changed rule needs its own new test." },
    { q: "Does a good backtest guarantee future profit?", options: ["Yes", "No, it only shows what happened under those rules", "Only with 100 trades"], answer: 1, explain: "Markets change. A backtest is evidence, not a promise." }
  ],
  rule: "Freeze the rules, record every trade, and never peek at the future."
};

/* ================= DAY 80 ================= */
BOOK.days[80] = {
  title: "Manual Backtesting",
  time: "60–90 min",
  learn: [
    "Move through a chart bar by bar without looking ahead",
    "Write entry, stop, target and quantity before revealing the next candle",
    "Use a chart replay tool or a covered screen",
    "Test across different market conditions"
  ],
  why: "Manual backtesting trains your eyes and your discipline. It is slow, but it shows you exactly how the rules feel in real time. You also learn how often a good-looking setup fails.",
  see: { v: { chart: "breakout-close", lab: false }, cap: "Hypothetical Example. Imagine the chart ends at the candle just before the breakout. You cannot see the future. What do you do next?" },
  ask: {
    q: "The chart ends just before the possible breakout. What should you do BEFORE you reveal the next candle?",
    options: ["Reveal it and decide after", "Write down entry, stop, target and quantity", "Skip this chart"],
    answer: 1,
    explain: "Decide first, then reveal. If you reveal the next candle first, you are choosing with future knowledge. Writing the plan down stops that."
  },
  explain: [
    "Go back to an old date. Hide the future with a replay tool, or cover the right side with a sheet of paper.",
    "Check if your rule is met using only what you can see. If yes, write the entry, stop, target and quantity on your sheet.",
    "Now move forward **one bar at a time**. Apply the exit rule exactly. Write the result in R.",
    "Repeat. Test strong markets, sideways markets and weak markets. Record skipped setups too."
  ],
  terms: [{ t: "Replay", d: "A chart tool feature that shows candles one at a time, hiding the future." }],
  ex1: {
    title: "A winning trade, step by step",
    v: { chart: "trade-win-2r" },
    text: "Hypothetical Example. The plan was written first: entry ₹100, stop ₹95, target ₹110. Candles were revealed one by one. Price rose and hit the target. Result: +2R. Because the plan was written first, the result is honest.",
    points: ["✓ Plan written before reveal", "✓ Exit rule applied exactly", "✓ Result: +2R"]
  },
  ex2: {
    title: "A losing trade handled the same way",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Same rules, different chart. Entry ₹100, stop ₹95. Price fell and the stop was hit. Result: −1R. The learner wrote it in the journal with the screenshot. A loss recorded honestly is as valuable as a win.",
    points: ["✓ Loss recorded", "✓ No rule change", "✓ Result: −1R"]
  },
  bad: {
    title: "Peeking at the future",
    v: { chart: "breakout-wick" },
    text: "Hypothetical Example. The learner saw the full chart first. They noticed the breakout candle had a long upper wick and skipped it. Of course! Looking back, it is easy to skip the failures. In real time, the same candle looked like a normal breakout until the close. Skipping with hindsight makes the backtest unfair.",
    points: ["✕ Future known", "✕ Losers skipped by hindsight", "✕ Results look better than reality"]
  },
  failed: {
    title: "Rules followed, trade failed",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. The rule said: buy a close above resistance with volume above average. All conditions were met and the trade was recorded. Price closed back inside the range in two days and the stop was hit for −1R. A valid setup that lost. It stays in the journal.",
    points: ["✓ Valid setup", "✓ Loss recorded", "✓ Lesson: false breakouts happen"]
  },
  challenge: {
    v: { chart: "challenge-breakout", ans: true },
    q: "Pretend the chart stops one candle before the breakout bar. Which items must you write down before you reveal the next candle? Then press Show Answer to see whether the breakout was strong.",
    steps: ["Entry level", "Stop level", "Target level", "Quantity from your risk rule"],
    answer: "Write entry (above the resistance zone), stop (below the base or below the breakout candle low), target (for example 2R) and quantity (risk ÷ risk per share) before revealing. After reveal, this breakout closes above the resistance zone on a volume spike, so it was a strong breakout. Even so, the plan decides the result, not the reveal."
  },
  practice: {
    task: "Run a starter backtest of 10 setups on any chart tool with replay. Use your Day 77 rule card. Record entry, stop, exit, quantity, costs and R for each. Write the date and market condition (rising, sideways or falling) next to each trade.",
    steps: ["Pick 10 charts or dates", "Hide the future", "Write the plan before revealing", "Record the result in R"],
    answer: "Check yourself: all 10 rows have a plan written before the result, a market condition, and an R value. If you changed a rule halfway, mark the trades before and after as v1 and v2 and keep them separate. The first 10 trades only test the process."
  },
  quiz: [
    { q: "When do you write entry, stop and target in a manual backtest?", options: ["After seeing the result", "Before revealing the future candles", "Only for winners"], answer: 1, explain: "Writing first removes look-ahead bias." },
    { q: "How should you move through the chart?", options: ["All at once", "One bar at a time", "From the end backwards"], answer: 1, explain: "One bar at a time keeps decisions in real time." },
    { q: "Why test different market conditions?", options: ["To find the best month", "A rule can behave very differently in rising, sideways and falling markets", "To use more charts"], answer: 1, explain: "Testing only one condition hides weaknesses." },
    { q: "A valid setup loses. What do you do?", options: ["Delete it", "Record it as a normal −1R trade", "Change the rule"], answer: 1, explain: "Losers are part of the data. Delete them and the test lies." }
  ],
  rule: "Plan first, reveal second, record everything."
};

/* ================= CHECKPOINT 11 (after Day 77) ================= */
BOOK.checkpoints[11] = {
  week: 11,
  after: 77,
  title: "Week 11 Checkpoint",
  topics: ["Fixed target and trailing stop", "Partial exit and breakeven stop", "FOMO and overtrading", "Revenge trading and biases", "Trading journal", "Defining the universe", "Defining setup, entry and invalidation"],
  review: [
    { day: 71, why: "Review if you mixed up fixed targets and trailing stops" },
    { day: 72, why: "Review if the breakeven stop question was hard" },
    { day: 73, why: "Review if you missed the FOMO chart" },
    { day: 74, why: "Review the four biases and what each one does" },
    { day: 75, why: "Review the journal fields and weekly review" },
    { day: 76, why: "Review liquidity and universe rules" },
    { day: 77, why: "Review the difference between a feeling and a testable rule" }
  ],
  quiz: [
    { q: "A trailing stop is moved…", options: ["Down after each loss", "Up behind price as swing lows rise", "To the entry on day one"], answer: 1, explain: "A trailing stop ratchets up and never moves down. It protects open profit while letting the trade run." },
    { q: "Which is the best sign of revenge trading?", options: ["Trading smaller after a loss", "Taking an unplanned larger trade right after a loss to win it back", "Writing a journal entry"], answer: 1, explain: "Revenge trading is an emotional trade made to recover a loss. It ignores the plan." },
    { q: "Which universe rule is testable?", options: ["Stocks that feel strong", "Average daily traded value above ₹50 crore", "Stocks my friend likes"], answer: 1, explain: "Only the traded-value rule is a yes/no check." },
    { q: "Moving the stop to breakeven after +1R can…", options: ["Never hurt", "Protect capital but also stop you out before a normal pullback", "Guarantee profit"], answer: 1, explain: "Breakeven stops reduce loss risk but may exit trades that would have recovered. It is a trade-off." },
    { q: "What is invalidation?", options: ["A hoped-for target", "The price where the trade idea is wrong", "The day volume peaks"], answer: 1, explain: "Invalidation is the exit price where the setup reason no longer holds." }
  ],
  identify: [
    { v: { chart: "trade-trailing", lab: false }, q: "What do the red steps rising under price represent?", options: ["Targets", "A trailing stop moving up", "Support zones"], answer: 1, explain: "The stop steps up under higher swing lows and never moves down." },
    { v: { chart: "fomo-chase", lab: false }, q: "Price rose sharply for several days. What is the trap?", options: ["A chased entry far from the stop", "A support bounce", "A healthy pullback"], answer: 0, explain: "Entering after a vertical move leaves a wide stop distance and little room, so risk is high." },
    { v: { chart: "trade-partial", lab: false }, q: "After price rises about +1R, what does the amber line show?", options: ["A stop moved to breakeven", "A new target", "The entry price"], answer: 0, explain: "After half the position was sold at +1R, the stop moved up to the entry price." }
  ],
  takeskip: {
    v: { chart: "challenge-uptrend-pullback" },
    facts: { Market: "NIFTY 50: above a rising 50 EMA", Sector: "Neutral to strong", Trend: "Higher highs and higher lows", Setup: "Pullback to 20 EMA; rule requires a confirming close", Entry: "Above previous day's high", Stop: "Below the pullback low", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "The trend is intact, the pullback holds near the 20 EMA, and the written rule gives an entry, a stop and a 1:2 reward. If the confirming close does not occur, the answer changes to wait. With all rule conditions met, this is a take under the stated rules. It can still lose."
  }
};
