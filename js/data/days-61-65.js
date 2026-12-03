window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 61 ================= */
BOOK.days[61] = {
  title: "Stop-Loss Basics",
  time: "45–60 min",
  learn: [
    "Say what a stop-loss is: the price where your trade idea is proven wrong",
    "Separate a planned loss from a surprise loss",
    "Understand why an overnight gap can make a loss bigger than planned",
    "Write a stop BEFORE you enter, never after"
  ],
  why: "Every trade can lose. A stop-loss decides how much you lose before the emotion starts. Without a stop, one bad trade can wipe out ten good ones.",
  see: { v: { chart: "trade-loss-1r", lab: false }, cap: "Hypothetical Example — ABC Ltd. Look at the two lines after the entry. One is above price, one is below. Which one protects you?" },
  ask: {
    q: "Price falls to the lower line and the trade is closed. What happened?",
    options: ["The plan failed and the loss was accepted at the planned size", "The broker made a mistake", "The trader should have waited without a stop"],
    answer: 0,
    explain: "A stop is a planned exit. Entry ₹100, stop ₹95 means ₹5 per share was accepted in advance. The loss is small, planned and finished. That is the job of a stop."
  },
  explain: [
    "A **stop-loss** is a price where you exit because your idea is wrong. It is not a guess. It is a decision made before you buy.",
    "The distance from entry to stop is your **risk per share**. In the chart, entry ₹100 and stop ₹95 gives ₹5 of risk per share.",
    "Put the stop at the **invalidation point**: the price where the setup no longer makes sense. Not where you feel pain.",
    "Stops are not perfect. If a stock **gaps** (opens far below the stop after the market closes), you exit at the worse open price. This is called gap risk."
  ],
  terms: [
    { t: "Stop-Loss", d: "A planned exit price that limits the loss on a trade." },
    { t: "Gap", d: "When the next day opens far away from the last close, skipping the prices in between." }
  ],
  ex1: {
    title: "A clear plan with a stop",
    v: { chart: "trade-plan-long" },
    text: "Hypothetical Example. ABC Ltd. pulled back to a swing low and bounced. The trader wrote Entry ₹125, Stop ₹118, Target ₹139 before buying. Risk is ₹7 a share. Reward is ₹14 a share. The stop sits just below the swing low, where the idea breaks.",
    points: ["✓ Stop written before entry", "✓ Stop is below a real swing low", "✓ Reward is twice the risk (1:2)"]
  },
  ex2: {
    title: "When a gap beats the stop",
    v: { chart: "gap-risk" },
    text: "Hypothetical Example. Entry ₹120, stop ₹112, so risk is ₹8 a share. Overnight, bad news arrives. The next day opens near ₹106, far below the stop. The stop order cannot fill at ₹112. The exit is near ₹106, a loss of about ₹14 a share. That is roughly −1.7R, not −1R.",
    points: ["▼ Gap opened below the stop", "▼ Loss was bigger than planned", "✓ Smaller position size makes gaps survivable"]
  },
  bad: {
    title: "Moving the stop lower",
    v: { bars: [{ l: "Planned loss", v: 1, t: "−1R", k: "g" }, { l: "Stop moved once", v: 2, t: "−2R", k: "a" }, { l: "No stop at all", v: 4, t: "−4R and still falling", k: "r" }], cap: "Example / Synthetic Data: how a loss grows when the stop moves." },
    text: "Hypothetical Example. A trader buys at ₹500 with a stop at ₹475. Price touches ₹476, the trader gets nervous and moves the stop to ₹450 'to give it room'. The loss now doubles. Moving a stop away from price turns a small planned loss into a big one.",
    points: ["✕ Stop moved after entry", "✕ Hope replaced the plan", "✕ One trade can now damage the account"]
  },
  failed: {
    title: "A good setup that still hit the stop",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The breakout was above clear resistance with a volume rise. Entry ₹121, stop ₹116. Price reversed and the stop was hit. The setup was reasonable. The loss was −1R, exactly as planned. The trader wrote it in the journal and moved on. This is the stop doing its job.",
    points: ["✓ Rules were followed", "✓ Loss was −1R, not worse", "✓ No revenge trade after the loss"]
  },
  challenge: {
    v: { chart: "challenge-invalid", ans: true },
    q: "The trader wants to buy near the latest high on this chart. Where does the trade idea become INVALID? Mark the stop.",
    steps: ["Find the last swing low (the dip in the middle).", "Ask: if price closes below it, is the uptrend idea still true?", "Place the stop just under that low."],
    answer: "The invalidation is just below the last swing low (the dip in the middle of the chart). If price closes below it, the higher-low structure is broken, so the idea is wrong and the trader exits. Placing the stop only a small distance under the low avoids being knocked out by normal wicks."
  },
  practice: {
    task: "You buy 100 shares of ABC Ltd. at ₹800 with a stop at ₹760. (a) What is the planned loss in ₹? (b) The next day the stock gaps and opens at ₹740. What is your loss in ₹ and in R? Then write one sentence on how you could reduce gap damage.",
    steps: ["Risk per share = entry − stop", "Planned loss = risk per share × quantity", "Gap loss = (entry − gap open) × quantity", "R = loss ÷ planned loss"],
    answer: "(a) Risk per share = ₹800 − ₹760 = ₹40. Planned loss = ₹40 × 100 = ₹4,000. (b) Gap loss = (₹800 − ₹740) × 100 = ₹6,000. That is ₹6,000 ÷ ₹4,000 = 1.5R. To reduce gap damage: use a smaller quantity, avoid holding through known events such as results, or choose a stock with less gap history."
  },
  quiz: [
    { q: "When should you decide your stop?", options: ["After the trade moves against you", "Before you enter", "Only if the loss feels big"], answer: 1, explain: "The stop must be decided before entry, when your mind is calm. Deciding afterwards lets fear and hope choose the number." },
    { q: "Entry ₹300, stop ₹285, quantity 200. What is the planned loss?", options: ["₹3,000", "₹15", "₹30,000"], answer: 0, explain: "Risk per share is ₹15. Planned loss = ₹15 × 200 = ₹3,000." },
    { q: "A stock gaps below your stop at the open. What usually happens?", options: ["You exit exactly at the stop price", "You exit near the open price, a bigger loss", "The trade is cancelled"], answer: 1, explain: "A gap skips the stop price. The exit happens near the new, lower open. Gap risk is why position size must stay modest." },
    { q: "Which is the best place for a stop on a long trade?", options: ["At a round number you like", "Just below the level that proves the idea wrong", "As close as possible to entry"], answer: 1, explain: "A good stop sits at the invalidation point, for example just below a swing low. Random or too-tight stops get hit by normal noise." }
  ],
  rule: "Decide the stop before you buy, and never move it further away."
};

/* ================= DAY 62 ================= */
BOOK.days[62] = {
  title: "Structural Stops",
  time: "45–60 min",
  learn: [
    "Place a stop where the chart structure breaks",
    "Compare a structural stop with an arbitrary percentage stop",
    "See why a stop that is too tight gets hit by normal noise",
    "Work out risk per share and quantity from a structural stop"
  ],
  why: "A stop placed by a percentage ignores what the chart is saying. A stop placed under a real swing low or support zone has a reason. A reason is easier to follow than a random number.",
  see: { v: { chart: "trade-stop-structural", lab: false }, cap: "Hypothetical Example — ABC Ltd. Find the last dip before the entry. Where would you put a stop? Look first, then answer." },
  ask: {
    q: "Where is the most logical stop on this chart?",
    options: ["Just below the last swing low", "Exactly at the entry price", "Anywhere 3% below the high"],
    answer: 0,
    explain: "A structural stop sits just below the last swing low. If price falls below it, the higher-low structure is broken and the idea is wrong."
  },
  explain: [
    "A **structural stop** uses the chart itself. For a long trade, use the last swing low or the bottom of a support zone.",
    "Leave a small buffer. Price often wicks a little below a level before it turns. A buffer keeps you out of tiny noise.",
    "A **percentage stop** (for example always 3%) ignores the chart. It may sit in the middle of normal noise, or too far away to be sensible.",
    "The structure sets the stop. Then **position size** is adjusted to fit your risk. You do not widen the risk to fit the stop."
  ],
  terms: [{ t: "Invalidation", d: "The price level where your trade idea is proven wrong." }],
  ex1: {
    title: "Stop just below the swing low",
    v: { chart: "trade-stop-structural" },
    text: "Hypothetical Example. ABC Ltd. made a swing low near ₹111. The trader enters at ₹126 and puts the stop at ₹109.5, just under the low. Risk per share is ₹16.50. With ₹5,000 of accepted risk, quantity is ₹5,000 ÷ ₹16.50 = 303 shares (rounded down). Position value is 303 × ₹126 = ₹38,178.",
    points: ["✓ Stop has a chart reason", "✓ Buffer under the low", "✓ Quantity fits the ₹5,000 risk limit"]
  },
  ex2: {
    title: "Structural stop vs percentage stop",
    v: { table: { head: ["", "Structural stop", "3% stop"], rows: [["Entry", "₹126", "₹126"], ["Stop", "₹109.50 (below swing low)", "₹122.22 (126 × 0.97)"], ["Risk per share", "₹16.50", "₹3.78"], ["Quantity at ₹5,000 risk", "303 shares", "1,322 shares"], ["Position value", "₹38,178", "₹1,66,572"], ["Chance normal noise hits it", "Lower", "Higher"]] }, cap: "Hypothetical Example, same entry, different stop logic." },
    text: "Hypothetical Example. The 3% stop looks safe because the risk per share is small. But it needs 1,322 shares, a much larger position, and the stop sits inside everyday price swings. The structural stop is wider, so the quantity is smaller. Same ₹5,000 risk, very different trade.",
    points: ["✓ Wider stop → smaller quantity", "✕ Tight stop → huge position", "✕ Tight stop → knocked out by noise"]
  },
  bad: {
    title: "Arbitrary 3% stop inside the noise",
    v: { chart: "stop-arbitrary" },
    text: "Hypothetical Example. The trader always uses a 3% stop. On this chart price dips through the stop, the trader is out, and then the uptrend continues without them. The trend was fine. The stop was in the wrong place.",
    points: ["✕ Stop ignores the swing low", "✕ Normal noise took the trader out", "✕ Re-entering later costs more"]
  },
  failed: {
    title: "A structural stop that was hit",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, just under a swing low. Price dropped below the low and the stop was hit. The structure broke, so the idea was wrong. The loss was −1R. A structural stop does not prevent losses. It makes each loss small and logical.",
    points: ["✓ Stop was structural", "✓ Loss limited to 1R", "✓ No second-guessing"]
  },
  challenge: {
    v: { chart: "challenge-support", ans: true },
    q: "A long trade is planned after the next bounce from the support area. Where is the support zone, and where should the stop go?",
    steps: ["Find where price bounced three times.", "Mark the zone, not one exact line.", "Place the stop just below the zone."],
    answer: "Support zone is roughly ₹99–103, where price bounced three times. The stop belongs just below the bottom of the zone, for example near ₹98. If price closes under the zone, the support has failed and the idea is wrong."
  },
  practice: {
    task: "ABC Ltd. has a swing low at ₹480. You plan to enter at ₹520 with a ₹5 buffer under the low. Accepted risk is ₹4,000. Find the stop, the risk per share, the quantity and the position value.",
    steps: ["Stop = swing low − buffer", "Risk per share = entry − stop", "Quantity = risk ÷ risk per share (round down)", "Position value = quantity × entry"],
    answer: "Stop = ₹480 − ₹5 = ₹475. Risk per share = ₹520 − ₹475 = ₹45. Quantity = ₹4,000 ÷ ₹45 = 88.9, so 88 shares. Position value = 88 × ₹520 = ₹45,760. Planned loss if stopped = 88 × ₹45 = ₹3,960, which is inside the ₹4,000 limit."
  },
  quiz: [
    { q: "What is a structural stop?", options: ["A stop at a fixed 5%", "A stop placed where the chart structure breaks", "A stop at the day's close"], answer: 1, explain: "It uses a swing low or support zone. If that level fails, the idea is wrong, so the stop has a reason." },
    { q: "A stop is hit by a quick wick, then the trend continues. What was likely wrong?", options: ["The stop was inside normal noise", "The market was rigged", "The quantity was too small"], answer: 0, explain: "A stop that sits inside everyday swings gets hit often. Placing it below a real level, with a buffer, helps avoid this." },
    { q: "The structural stop is far from entry. What should you change?", options: ["Move the stop closer", "Reduce the quantity", "Skip the stop"], answer: 1, explain: "A wide stop means a larger risk per share. Reduce quantity so the total risk stays within your limit." },
    { q: "Entry ₹200, stop ₹190, risk limit ₹3,000. How many shares?", options: ["150", "300", "30"], answer: 1, explain: "Risk per share ₹10. Quantity = ₹3,000 ÷ ₹10 = 300 shares." }
  ],
  rule: "The chart picks the stop. Your risk limit picks the quantity."
};

/* ================= DAY 63 ================= */
BOOK.days[63] = {
  title: "ATR Stops",
  time: "45–60 min",
  learn: [
    "Use ATR to measure how far a stock normally moves in a day",
    "Place stops at 1, 1.5 and 2 ATR below entry",
    "See how a wider stop changes quantity",
    "Know there is no universal ATR setting"
  ],
  why: "A calm stock and a wild stock need different stop distances. ATR gives you a simple number for 'normal daily movement' so your stop is not smaller than the noise.",
  see: { v: { chart: "stop-atr", lab: false }, cap: "Hypothetical Example — ABC Ltd. with the ATR pane below the chart. Notice the three horizontal lines under the entry. Look first." },
  ask: {
    q: "What do the three lines below the entry show?",
    options: ["Stops placed 1, 1.5 and 2 ATR below the entry", "Three different targets", "Three separate trades"],
    answer: 0,
    explain: "Each line is a possible stop: 1 ATR (₹122), 1.5 ATR (₹121) and 2 ATR (₹120) below an entry of ₹124. ATR is about ₹2 here. Wider lines survive more noise but cost more risk per share."
  },
  explain: [
    "**ATR** means Average True Range. It is the average size of a stock's daily move over about 14 days.",
    "A stock with ATR ₹2 normally moves about ₹2 a day. A stop only ₹1 away will be hit by ordinary noise.",
    "A common teaching idea is a stop 1 to 2 ATR below entry. These are examples, not rules. The right number depends on structure, your risk limit and the stock.",
    "Wider ATR stops mean a bigger risk per share. So your quantity must be smaller to keep the same rupee risk."
  ],
  terms: [{ t: "ATR", d: "Average True Range: the average daily price movement over a set number of days (often 14)." }],
  ex1: {
    title: "1, 1.5 and 2 ATR stops",
    v: { chart: "stop-atr" },
    text: "Hypothetical Example. Entry ₹124, ATR about ₹2. The stops are ₹122, ₹121 and ₹120. With ₹5,000 risk the quantities are 2,500, 1,666 and 1,250 shares. The wide stop gives a smaller position. None of these is 'the best'. You compare them with the chart structure.",
    points: ["1 ATR → risk ₹2 → 2,500 shares", "1.5 ATR → risk ₹3 → 1,666 shares", "2 ATR → risk ₹4 → 1,250 shares"]
  },
  ex2: {
    title: "Calm stock vs wild stock",
    v: { pair: [{ chart: "atr-calm" }, { chart: "atr-wild" }], cap: "Left: low ATR. Right: high ATR. Both hypothetical." },
    text: "Hypothetical Example. The left stock moves a little each day, so its ATR is low and a ₹2 stop may be fine. The right stock swings much more each day, so the same ₹2 stop would be hit all the time. The wild stock needs a wider stop and a smaller quantity.",
    points: ["✓ Low ATR → tighter stop possible", "✓ High ATR → wider stop, smaller size", "✓ Same ₹ risk, different quantity"]
  },
  bad: {
    title: "Copying '2 ATR' without checking structure",
    v: { table: { head: ["Situation", "ATR-only stop", "What to check"], rows: [["Stop lands in the middle of a support zone", "Likely to be hit", "Move it below the zone"], ["Stop lands far below the swing low", "Risk too big", "Reduce quantity or skip"], ["Stock has a big result event tomorrow", "ATR ignores gap risk", "Skip or reduce size"]] }, cap: "ATR is a measuring stick. It does not read the chart." },
    text: "Hypothetical Example. A trader sets every stop at exactly 2 ATR. On one stock the stop falls inside a support zone and is hit by a wick. On another it is far below structure and the quantity becomes tiny. ATR is useful, but it must agree with structure.",
    points: ["✕ One setting for all stocks", "✕ Ignoring the chart", "✓ Use ATR to compare, structure to decide"]
  },
  failed: {
    title: "A sensible ATR stop that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader used a structural stop that was also about 1.5 ATR away. Price fell through it and the loss was −1R. Nothing was wrong with the process. Some trades simply fail. The ATR stop did not stop the loss. It kept the loss to the planned size.",
    points: ["✓ Stop followed structure and ATR", "✓ Loss was exactly 1R", "✓ Journal note: valid trade, normal loss"]
  },
  challenge: {
    v: { chart: "atr-wild", ans: true },
    q: "Look at the candles and the ATR pane. Is this stock calm or wild? What does that mean for the stop distance and the quantity?",
    steps: ["Compare candle sizes with a calm chart.", "Read the ATR pane: is it high?", "Decide: tighter or wider stop?"],
    answer: "This is a WILD stock: the daily ranges are big and ATR is high. A tight stop would be hit by normal moves, so the stop must be wider. A wider stop means a larger risk per share, so for the same rupee risk the quantity must be smaller."
  },
  practice: {
    task: "ABC Ltd. trades at ₹400 with ATR ₹10. Accepted risk is ₹5,000. Work out the stop and quantity for a 1 ATR, 1.5 ATR and 2 ATR stop. Then say which one you would reject if the chart shows a swing low at ₹388.",
    steps: ["Stop = entry − (multiple × ATR)", "Quantity = ₹5,000 ÷ risk per share", "Compare each stop with the swing low"],
    answer: "1 ATR: stop ₹390, risk ₹10, quantity 500. 1.5 ATR: stop ₹385, risk ₹15, quantity 333. 2 ATR: stop ₹380, risk ₹20, quantity 250. The swing low is ₹388. The 1 ATR stop (₹390) is above the low, so it is inside the structure and would be hit before the idea is wrong. Reject it. The 1.5 ATR (₹385) and 2 ATR (₹380) stops sit below the low and make sense."
  },
  quiz: [
    { q: "What does ATR measure?", options: ["The direction of the trend", "How much a stock normally moves each day", "Volume"], answer: 1, explain: "ATR measures typical daily movement, not direction. It helps you set stops that are bigger than normal noise." },
    { q: "Same ₹ risk. Stock A needs a ₹2 stop, Stock B a ₹6 stop. Which gets the larger quantity?", options: ["Stock A", "Stock B", "They are equal"], answer: 0, explain: "Quantity = risk ÷ risk per share. ₹2 gives three times more shares than ₹6 for the same rupee risk." },
    { q: "Is '2 ATR' the correct stop for every stock?", options: ["Yes, always", "No, it is only an example setting", "Only on weekly charts"], answer: 1, explain: "There is no universal ATR setting. Structure, volatility and risk limit all matter." },
    { q: "Why can ATR stops fail to protect against gaps?", options: ["ATR measures normal days, not overnight surprises", "ATR is always wrong", "Gaps never happen"], answer: 0, explain: "ATR describes typical moves. A news-driven gap can be far bigger than ATR, so position size must still be modest." }
  ],
  rule: "ATR measures the noise. Structure decides the stop."
};

/* ================= DAY 64 ================= */
BOOK.days[64] = {
  title: "Account Risk",
  time: "45–60 min",
  learn: [
    "Define account risk: the share of your capital you accept losing on one trade",
    "Compare 0.5% and 1% as educational examples",
    "See how a losing streak hurts at different risk levels",
    "Understand why a 50% loss needs a 100% gain to recover"
  ],
  why: "You can be right on a strategy and still quit because losses piled up. Small risk per trade lets you survive losing streaks, which every strategy has.",
  see: { v: { equity: [-1, -1, 2, -1, -1, -1, 3, -1, -1, -1, -1, 2] }, cap: "Example / Synthetic Data: twelve trades measured in R. Look at the losing streak." },
  ask: {
    q: "Four losses in a row, each at 1% of the account. About how much of the account is lost in that streak?",
    options: ["About 1%", "About 4%", "About 20%"],
    answer: 1,
    explain: "Four losses of 1% each is about 3.9% in total (the account shrinks a little each time). Small risk per trade keeps even a losing streak survivable."
  },
  explain: [
    "**Account risk** is the part of your capital you accept losing if the stop is hit. Example: capital ₹5,00,000 and risk 1% means a maximum planned loss of ₹5,000.",
    "In this book 0.5% and 1% are **educational examples**. They are not advice. Your own number depends on your experience and comfort.",
    "Losing streaks are normal. Even a good method can lose several trades in a row.",
    "Big losses are hard to repair. A 10% loss needs +11.1% to recover. A 50% loss needs +100%."
  ],
  terms: [{ t: "Drawdown", d: "The fall from a peak value of your account to a later low." }],
  ex1: {
    title: "Ten losses in a row at different risk levels",
    v: { table: { head: ["Risk per trade", "Loss each time (on ₹5,00,000)", "Account after 10 losses", "Change"], rows: [["0.5%", "about ₹2,500", "₹4,75,555", "−4.9%"], ["1%", "about ₹5,000", "₹4,52,191", "−9.6%"], ["2%", "about ₹10,000", "₹4,08,536", "−18.3%"], ["5%", "about ₹25,000", "₹2,99,368", "−40.1%"], ["10%", "about ₹50,000", "₹1,74,339", "−65.1%"]] }, cap: "Example / Synthetic Data: an extreme but possible streak." },
    text: "Example / Synthetic Data. Ten losses in a row is rare but possible. At 0.5% or 1% risk the account is bruised but alive. At 5% or 10% it is badly damaged. Risk per trade controls how much a bad streak hurts.",
    points: ["✓ 0.5%: −4.9%", "✓ 1%: −9.6%", "✕ 10%: −65.1%"]
  },
  ex2: {
    title: "The recovery problem",
    v: { bars: [{ l: "After −10%", v: 11.1, t: "need +11.1%", k: "g" }, { l: "After −20%", v: 25, t: "need +25%", k: "a" }, { l: "After −30%", v: 42.9, t: "need +42.9%", k: "a" }, { l: "After −50%", v: 100, t: "need +100%", k: "r" }], cap: "Gain needed to get back to the starting capital." },
    text: "Example / Synthetic Data. The deeper the loss, the harder the climb back. Losing 50% means you must double what is left just to break even. Protecting the account from deep losses is more important than chasing large wins.",
    points: ["−20% needs +25%", "−50% needs +100%", "Small losses are easy to repair"]
  },
  bad: {
    title: "Risking 10% on a 'sure thing'",
    v: { bars: [{ l: "0.5% risk", v: 97.5, t: "97.5% left", k: "g" }, { l: "1% risk", v: 95.1, t: "95.1% left", k: "g" }, { l: "2% risk", v: 90.4, t: "90.4% left", k: "a" }, { l: "5% risk", v: 77.4, t: "77.4% left", k: "r" }, { l: "10% risk", v: 59, t: "59.0% left", k: "r" }], cap: "Share of the account left after 5 losses in a row." },
    text: "Hypothetical Example. A trader feels very sure about one stock and risks 10% of the account. If the stop is hit, ₹50,000 of a ₹5,00,000 account is gone in one trade. No setup is a sure thing. After five such losses only about 59% of the account would remain.",
    points: ["✕ 'Sure thing' thinking", "✕ One trade can hurt the account", "✓ Keep every trade's risk small"]
  },
  failed: {
    title: "Five valid losses in a row",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. A trader follows the plan exactly: entry ₹100, stop ₹95, 1% risk each time. Five similar trades in a row hit their stops. The account falls from ₹5,00,000 to about ₹4,75,495, a drop of 4.9%. It hurts, but the trader is still able to trade the sixth setup calmly.",
    points: ["✓ Rules followed each time", "✓ Loss limited to about 4.9%", "✓ Account still healthy"]
  },
  challenge: {
    v: { table: { head: ["Trader", "Risk per trade", "Plan"], rows: [["A", "0.5%", "Same method, 8 losses in a row possible"], ["B", "2%", "Same method, 8 losses in a row possible"], ["C", "10%", "Same method, 8 losses in a row possible"]] }, cap: "All three start with ₹5,00,000 and follow the same method." },
    q: "All three traders suffer eight losses in a row. Who is in the best shape, and who may quit trading?",
    steps: ["Remember each loss shrinks the account a little.", "Work out roughly: capital × (1 − risk)^8.", "Compare the three results."],
    answer: "After eight losses: A (0.5%) has about ₹4,80,347 (−3.9%). B (2%) has about ₹4,25,382 (−14.9%). C (10%) has about ₹2,15,234 (−57%). Trader A is calm and can continue. Trader C probably quits or takes bigger risks to recover, which is dangerous. Small risk keeps you in the game."
  },
  practice: {
    task: "Your capital is ₹3,00,000. Calculate the maximum planned loss for each trade at 0.5% and at 1%. Then find the account value after 6 losses in a row at 1% (multiply by 0.99 six times, or use a calculator).",
    steps: ["Max planned loss = capital × risk%", "After 6 losses = capital × 0.99^6"],
    answer: "0.5% of ₹3,00,000 = ₹1,500. 1% of ₹3,00,000 = ₹3,000. After 6 losses at 1%: 0.99^6 = 0.9415, so ₹3,00,000 × 0.9415 = about ₹2,82,444 (a fall of roughly 5.9%). The streak hurts but the account survives."
  },
  quiz: [
    { q: "Capital ₹5,00,000, risk 1%. What is the maximum planned loss?", options: ["₹500", "₹5,000", "₹50,000"], answer: 1, explain: "1% of ₹5,00,000 = ₹5,000." },
    { q: "After a 50% loss, what gain is needed to get back to the starting capital?", options: ["50%", "75%", "100%"], answer: 2, explain: "If ₹100 falls to ₹50, you must double ₹50 to get back to ₹100, a 100% gain." },
    { q: "Why do traders keep risk per trade small?", options: ["To guarantee profits", "To survive losing streaks", "Because brokers require it"], answer: 1, explain: "Every method has losing streaks. Small risk keeps losses survivable. It does not guarantee profits." },
    { q: "Is 1% the right risk for everyone?", options: ["Yes, it is a rule", "No, it is an educational example", "Only for NIFTY stocks"], answer: 1, explain: "0.5% and 1% are examples to learn the maths. Your own risk level depends on experience, capital and comfort." }
  ],
  rule: "Risk a small, fixed share of the account on every trade."
};

/* ================= DAY 65 ================= */
BOOK.days[65] = {
  title: "Position Sizing",
  time: "60–75 min",
  learn: [
    "Use the formula: position size = accepted trade risk ÷ risk per share",
    "Work out quantity, position value and planned loss",
    "Spot when the position value is bigger than your capital",
    "Explain every number in plain English"
  ],
  why: "Position sizing is where risk becomes real. It turns 'I am willing to lose ₹5,000' into an exact number of shares to buy.",
  see: { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 500000, riskPct: 1 } }, cap: "Hypothetical Example — risk ladder for ABC Ltd. with capital ₹5,00,000 and 1% risk." },
  ask: {
    q: "Capital ₹5,00,000, risk 1%, entry ₹1,000, stop ₹950. How many shares fit the risk?",
    options: ["50 shares", "100 shares", "500 shares"],
    answer: 1,
    explain: "Maximum risk = 1% of ₹5,00,000 = ₹5,000. Risk per share = ₹1,000 − ₹950 = ₹50. Quantity = ₹5,000 ÷ ₹50 = 100 shares."
  },
  explain: [
    "Step 1: **Accepted risk** = capital × risk %. For ₹5,00,000 and 1% that is ₹5,000.",
    "Step 2: **Risk per share** = entry − stop. Here ₹1,000 − ₹950 = ₹50.",
    "Step 3: **Quantity** = accepted risk ÷ risk per share = ₹5,000 ÷ ₹50 = 100. Always round DOWN.",
    "Step 4: **Position value** = quantity × entry = 100 × ₹1,000 = ₹1,00,000. Check it is not bigger than your capital."
  ],
  terms: [{ t: "Position Size", d: "How many shares you buy, set so a stop-out loses only the accepted risk." }],
  ex1: {
    title: "The worked example, line by line",
    v: { table: { head: ["Item", "Value", "Plain English"], rows: [["Capital", "₹5,00,000", "Money set aside for trading"], ["Risk %", "1%", "Educational example only"], ["Accepted risk", "₹5,000", "Most you accept losing"], ["Entry", "₹1,000", "Planned buy price"], ["Stop", "₹950", "Exit if the idea fails"], ["Risk per share", "₹50", "Entry − stop"], ["Quantity", "100 shares", "₹5,000 ÷ ₹50"], ["Position value", "₹1,00,000", "100 × ₹1,000"]] }, cap: "Hypothetical Example — ABC Ltd." },
    text: "Hypothetical Example. Every number has a job. The risk % and capital give the rupee risk. The entry and stop give the risk per share. Dividing one by the other gives the quantity. If the stop is hit, the loss is 100 × ₹50 = ₹5,000, exactly the planned amount.",
    points: ["Risk = ₹5,000", "Quantity = 100", "Position value = ₹1,00,000 (20% of capital)"]
  },
  ex2: {
    title: "Smaller capital, smaller risk",
    v: { trade: { name: "XYZ Ltd.", entry: 400, stop: 380, target: 440, capital: 300000, riskPct: 0.5 }, cap: "Hypothetical Example — XYZ Ltd., capital ₹3,00,000, risk 0.5%." },
    text: "Hypothetical Example. Capital ₹3,00,000, risk 0.5% gives ₹1,500 of accepted risk. Entry ₹400, stop ₹380, so risk per share is ₹20. Quantity = ₹1,500 ÷ ₹20 = 75 shares. Position value = 75 × ₹400 = ₹30,000. Target ₹440 is ₹40 away, a 1:2 reward.",
    points: ["Risk ₹1,500", "Quantity 75", "Position value ₹30,000"]
  },
  bad: {
    title: "The tight stop that needs more money than you have",
    v: { table: { head: ["Item", "Value"], rows: [["Capital", "₹5,00,000"], ["Accepted risk (1%)", "₹5,000"], ["Entry / Stop", "₹2,500 / ₹2,490"], ["Risk per share", "₹10"], ["Quantity by formula", "500 shares"], ["Position value", "₹12,50,000 (more than capital!)"], ["Most you can afford", "200 shares (₹5,00,000 ÷ ₹2,500)"], ["Real risk at 200 shares", "only ₹2,000"]] }, cap: "Hypothetical Example — a very tight stop makes the formula ask for a huge position." },
    text: "Hypothetical Example. A ₹10 stop on a ₹2,500 stock looks neat. But the formula says 500 shares, worth ₹12,50,000. The account has only ₹5,00,000. Also a ₹10 stop is likely inside normal noise. The correct response is to skip this setup or use a more sensible, structural stop. Never use borrowed money to force the quantity.",
    points: ["✕ Position value above capital", "✕ Stop too tight for the stock", "✓ Warn, then skip or re-plan"]
  },
  failed: {
    title: "Perfect sizing, losing trade",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, so risk per share is ₹5. With ₹5,000 accepted risk the quantity is 1,000 shares (value ₹1,00,000). The stop was hit. Gross loss ₹5,000. With about ₹300 of costs the real loss is ₹5,300, about −1.06R. Position sizing worked: the loss is only what was planned.",
    points: ["✓ Loss matched the plan", "✓ Costs added about 0.06R", "✓ Next trade is a fresh start"]
  },
  challenge: {
    v: { table: { head: ["Item", "Value"], rows: [["Capital", "₹4,00,000"], ["Risk %", "1%"], ["Entry", "₹250"], ["Stop", "₹235"]] }, cap: "Hypothetical Example — XYZ Ltd." },
    q: "Find: accepted risk, risk per share, quantity, and position value. Is the position value within your capital?",
    steps: ["Risk = capital × 1%", "Risk per share = entry − stop", "Quantity = risk ÷ risk per share, round down", "Value = quantity × entry"],
    answer: "Accepted risk = ₹4,00,000 × 1% = ₹4,000. Risk per share = ₹250 − ₹235 = ₹15. Quantity = ₹4,000 ÷ ₹15 = 266.7, so 266 shares. Position value = 266 × ₹250 = ₹66,500, well within ₹4,00,000. Planned loss if stopped = 266 × ₹15 = ₹3,990."
  },
  widget: "possize",
  practice: {
    task: "Use the Position-Size Calculator below. Enter capital ₹5,00,000, risk 1%, entry ₹1,000, stop ₹950. Confirm you get 100 shares. Now change the stop to ₹900. What happens to the quantity? Why?",
    steps: ["Enter the worked example", "Change only the stop", "Compare quantities"],
    answer: "With the stop at ₹900, risk per share doubles to ₹100, so quantity falls to ₹5,000 ÷ ₹100 = 50 shares. A wider stop means a smaller position for the same ₹ risk. The calculator warns you if the position value ever exceeds your capital."
  },
  quiz: [
    { q: "Which formula gives quantity?", options: ["Capital ÷ entry", "Accepted risk ÷ risk per share", "Target − entry"], answer: 1, explain: "Quantity = accepted risk ÷ risk per share. This keeps the loss at the planned amount when the stop is hit." },
    { q: "Accepted risk ₹3,000, risk per share ₹12. Quantity?", options: ["250", "36", "2,500"], answer: 0, explain: "₹3,000 ÷ ₹12 = 250 shares." },
    { q: "The formula gives a position value above your capital. What should you do?", options: ["Borrow to buy it", "Skip or re-plan the trade", "Ignore the stop"], answer: 1, explain: "A tight stop can ask for an unrealistic position. Skip it, or find a better structural stop. Do not force the size." },
    { q: "Should you round the quantity up or down?", options: ["Up", "Down", "It never matters"], answer: 1, explain: "Rounding down keeps the planned loss at or below your limit. Rounding up risks more than you accepted." }
  ],
  rule: "Risk first, quantity second: risk ÷ risk per share."
};

/* ================= WEEK 9 CHECKPOINT ================= */
BOOK.checkpoints[9] = {
  week: 9,
  after: 63,
  title: "Week 9 Checkpoint — Stops",
  topics: ["Day 61: stop-loss basics and gap risk", "Day 62: structural stops vs percentage stops", "Day 63: ATR stops and quantity", "Writing a stop before entry", "Why a wider stop means a smaller position"],
  review: [
    { day: 61, why: "Review if you missed the gap-risk or 'move the stop' questions." },
    { day: 62, why: "Review if structural stops versus percentage stops felt unclear." },
    { day: 63, why: "Review if ATR stop quantities confused you." }
  ],
  quiz: [
    { q: "A stop-loss should be decided…", options: ["After the first loss", "Before entry", "At the end of the day"], answer: 1, explain: "Deciding before entry keeps emotions out of the choice." },
    { q: "Entry ₹500, stop ₹470, risk limit ₹6,000. Quantity?", options: ["120", "200", "12"], answer: 1, explain: "Risk per share ₹30. ₹6,000 ÷ ₹30 = 200 shares." },
    { q: "A stock gaps below your stop. Your loss is usually…", options: ["Exactly the planned loss", "Larger than planned", "Always zero"], answer: 1, explain: "A gap skips the stop price. The exit happens near the lower open." },
    { q: "Which stop is usually better for a long trade?", options: ["Just below a swing low", "A fixed 3% every time", "At the entry price"], answer: 0, explain: "A structural stop has a reason. A fixed percentage ignores the chart." },
    { q: "Same ₹ risk. Stop A is ₹2 away, Stop B is ₹5 away. Which gives fewer shares?", options: ["A", "B", "Same"], answer: 1, explain: "A wider stop means larger risk per share, so fewer shares: B." }
  ],
  identify: [
    { v: { chart: "trade-stop-structural", lab: false }, q: "Where would a structural stop go on this long trade?", options: ["Just below the last swing low", "Right under the entry", "Far below, 20% away"], answer: 0, explain: "The last swing low is the invalidation point. A stop just under it breaks only if the structure fails." },
    { v: { chart: "stop-arbitrary", lab: false }, q: "The trader's stop was hit, then price recovered. What is the most likely problem?", options: ["The stop sat inside normal price noise", "The stock was a fraud", "The trend was down"], answer: 0, explain: "The stop was placed by percentage, not structure. Normal wiggles hit it, then the uptrend continued." },
    { v: { chart: "gap-risk", lab: false }, q: "Why was the loss on this trade larger than planned?", options: ["Price gapped down below the stop", "The stop was moved", "The target was too close"], answer: 0, explain: "The next day opened far below the stop. The exit happened near the open, a bigger loss than 1R." }
  ],
  takeskip: {
    v: { chart: "trade-plan-long" },
    facts: { Market: "NIFTY 50: above rising 50 EMA", Sector: "Neutral to positive", Trend: "ABC Ltd.: higher highs, higher lows", Setup: "Pullback held above last swing low", Entry: "₹125", Stop: "₹118 (below swing low)", Exit: "₹139 (2R)", "Risk/Reward": "1:2 (risk ₹7, reward ₹14)" },
    answer: "take",
    explain: "This follows the written rules: trend is up, the pullback held structure, the stop is structural, and risk/reward is 1:2. It can still lose. If the stop is hit, the loss is −1R and acceptable."
  }
};
