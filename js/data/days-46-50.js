window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ---------- DAY 46 ---------- */
BOOK.days[46] = {
  title: "Breakout Structure",
  time: "45–60 min",
  learn: [
    "Name the four parts of a breakout setup: trend, base, resistance, breakout",
    "Tell a tidy base from a messy range",
    "Say what a breakout close means (and what a wick does not)",
    "Write the invalidation point before you think about profit"
  ],
  why: "Most beginners buy a stock because it is moving fast. A breakout setup gives you a checklist first. You only act when the structure is clean and you know where the idea is wrong.",
  see: { v: { chart: "base-breakout", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look at what price did before the big green candle. Labels are hidden for now." },
  ask: {
    q: "What did price do BEFORE the breakout candle?",
    options: ["It rose, then paused in a tight box under one level", "It fell for weeks, then bounced", "It moved randomly with no clear level"],
    answer: 0,
    explain: "Price rose first (trend). Then it rested in a tight box (base) under one price level (resistance). The breakout is the first strong close above that level."
  },
  explain: [
    "A breakout setup has four parts. **1. Trend** (price was rising). **2. Base** (a tight pause). **3. Resistance** (the ceiling of the base). **4. Breakout** (a close above the ceiling).",
    "A **base** is a quiet area where price moves sideways. Sellers keep stopping price at the same ceiling. Buyers keep buying the small dips.",
    "A breakout is only real when price **closes** above the ceiling. A wick above is not enough. The close is the daily vote.",
    "Always ask: where is the idea wrong? For a breakout, that is usually back inside the base, below the ceiling."
  ],
  terms: [
    { t: "Base", d: "A tight sideways pause after a rise. Price builds energy before the next move." },
    { t: "Resistance", d: "A price area where sellers have stopped price before." }
  ],
  ex1: {
    title: "A clean breakout structure",
    v: { chart: "breakout-close" },
    text: "Hypothetical Example. Price tested the ceiling several times and was rejected each time. Then it closed well above the zone on a big volume spike. The ceiling is clear and the base is neat.",
    points: ["✓ Clear ceiling touched 3 times", "✓ Tight base before the move", "✓ Strong close above the zone", "✓ Volume rose on breakout day"]
  },
  ex2: {
    title: "Turning the structure into a plan",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 960, target: 1080, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. The ceiling is ₹990. ABC Ltd. closes at ₹1,000. The stop goes back inside the base at ₹960. Risk is ₹40 a share. Target is ₹1,080, so reward is ₹80 a share. Risk/Reward is 1:2. With ₹5,00,000 and 1% risk (₹5,000), quantity is 5,000 ÷ 40 = 125 shares.",
    points: ["Risk ₹40/share", "Reward ₹80/share", "Risk/Reward 1:2", "125 shares at 1% account risk"]
  },
  bad: {
    title: "A messy range is not a base",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. Price swings up and down with no clear top or bottom. There is no ceiling to break. A candle that jumps higher here is just noise. Skip it. No clear level means no clear invalidation.",
    points: ["✕ No clear resistance", "✕ Wide, random candles", "✕ Cannot place a logical stop"]
  },
  failed: {
    title: "A good structure that still failed",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. The base was tidy. Price broke above the ceiling. Then it closed back inside the base within two days. A trader with a stop just under the ceiling lost 1R. That is a normal loss. The rules were followed, and the stop did its job.",
    points: ["Structure was valid", "Stop was planned before entry", "Loss = 1R, accepted"]
  },
  challenge: {
    v: { chart: "challenge-breakout", ans: true },
    q: "Is this breakout strong or weak? Look at the close and the volume bars.",
    steps: ["Find the ceiling (resistance).", "Where does the breakout candle close?", "Is volume higher than the days before?"],
    answer: "Strong. The breakout candle closes clearly above the resistance zone, and volume jumps on that day. Both signs agree. Next you would still need to define entry, stop and size before acting."
  },
  takeskip: {
    v: { chart: "breakout-close" },
    facts: { Market: "NIFTY 50 above rising 50 EMA", Sector: "Neutral to strong", Trend: "Uptrend, then 3-touch base", Setup: "Close above resistance with volume", Entry: "₹1,000", Stop: "₹960", Exit: "₹1,080 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "The structure is clean (trend, base, clear ceiling), the close is strong, volume agrees, the stop is logical and Risk/Reward is 1:2. It may still lose. Taking it means the rules are met, not that it is guaranteed."
  },
  practice: {
    task: "Open any daily chart of a stock you know. Find one place where price paused under a ceiling, then broke above it. Mark the trend, base, resistance and breakout candle. Write where the idea would be wrong.",
    steps: ["Find a pause under a ceiling", "Mark the 4 parts", "Check the close, not the wick", "Write the invalidation price"],
    answer: "A good answer names a rising trend before the pause, a base of at least a few weeks with similar highs, one ceiling zone, and a breakout CLOSE above it. The invalidation is a close back inside the base, below the ceiling. If you cannot name the ceiling, the structure is not clean — skip it."
  },
  quiz: [
    { q: "Which list shows the four parts of a breakout setup in order?", options: ["Trend, base, resistance, breakout", "Breakout, trend, base, stop", "Base, volume, RSI, entry"], answer: 0, explain: "A trend comes first, then a base under resistance, then the breakout. The others mix in tools that are not parts of the structure." },
    { q: "Price pokes above resistance during the day but closes below it. What is that?", options: ["A confirmed breakout", "A wick, not a confirmed breakout", "A breakdown"], answer: 1, explain: "A wick above the ceiling with a close below it shows sellers won the day. A breakout needs a close above the zone." },
    { q: "Where is a breakout idea usually wrong?", options: ["Back inside the base, below the ceiling", "Ten percent above the ceiling", "At the highest volume bar"], answer: 0, explain: "If price falls back into the base, the breakout failed. That is the logical invalidation area." },
    { q: "ABC Ltd. entry ₹1,000, stop ₹960. What is the risk per share?", options: ["₹960", "₹40", "₹80"], answer: 1, explain: "Risk per share = entry − stop = 1,000 − 960 = ₹40." }
  ],
  rule: "No clear ceiling, no breakout trade."
};

/* ---------- DAY 47 ---------- */
BOOK.days[47] = {
  title: "Breakout With Volume",
  time: "45–60 min",
  learn: [
    "Compare a breakout with strong volume and one with weak volume",
    "Use average volume as a reference line",
    "Explain why a good-looking breakout can still fail",
    "Accept a valid loss without changing the rules"
  ],
  why: "Volume shows how many people joined the move. A breakout on thin volume is easier to reverse. Volume does not predict the future, but it adds useful evidence.",
  see: { v: { chart: "breakout-close", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Look at the volume bars under the chart. Which day stands out?" },
  ask: {
    q: "What is special about the breakout day on this chart?",
    options: ["Volume is far above the recent days", "Volume is lower than usual", "There is no volume at all"],
    answer: 0,
    explain: "The volume bar on breakout day is much taller than the dashed average line. More buyers joined at the key moment."
  },
  explain: [
    "**Volume** is the number of shares traded. The dashed line under the volume bars is the **average volume** of the last 20 days.",
    "A breakout with volume well above average shows strong interest. A breakout with volume below average shows little interest.",
    "Volume is evidence, not a promise. Strong volume can still be followed by a reversal. Weak volume can still work. We simply prefer better odds and clear rules."
  ],
  terms: [{ t: "Volume expansion", d: "Volume that is clearly above its recent average." }],
  ex1: {
    title: "Good breakout: base, close and volume agree",
    v: { chart: "base-breakout" },
    text: "Hypothetical Example. After a tidy base, price closes above the ceiling and volume jumps to about three times normal. The next day volume stays high. This is the kind of breakout our written rules prefer.",
    points: ["✓ Close above resistance", "✓ Volume well above average", "✓ Follow-through the next day"]
  },
  ex2: {
    title: "Weak breakout: volume stays low",
    v: { chart: "breakout-vol-weak" },
    text: "Hypothetical Example. Price pushes above the ceiling, but the volume bars are small. Nobody new joins. Within days price drifts back down. A rule such as ‘volume above 20-day average’ would have skipped this trade.",
    points: ["✕ Volume below average", "✕ Stalls right after breakout", "✕ Drifts back into the base"]
  },
  bad: {
    title: "Wick above, close below",
    v: { chart: "breakout-wick" },
    text: "Hypothetical Example. The candle spikes above resistance, but it closes back inside. Volume is also low. This looks exciting on a live screen. It is a trap for beginners who buy on the spike.",
    points: ["✕ Close is below the ceiling", "✕ Long upper wick", "✕ Low volume"]
  },
  failed: {
    title: "Strong volume, valid entry — still lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. ABC Ltd. closed at ₹121 above resistance on high volume. Stop was ₹116. Risk was ₹5 a share. Price reversed and hit the stop. With ₹5,00,000 and 1% risk (₹5,000) the quantity was 1,000 shares, so the loss was about ₹5,000 plus costs. That is −1R. The setup was valid. The loss was part of the plan.",
    points: ["Rules were met", "Stop was set before entry", "Loss = −1R, not a mistake"]
  },
  challenge: {
    v: { chart: "challenge-breakout-weak", ans: true },
    q: "Strong or weak breakout? Look at the candle close and the volume bar.",
    steps: ["Where does the candle close compared with the ceiling?", "Is the volume bar tall or short?", "Would your written rules take it?"],
    answer: "Weak. The candle has a long wick above the zone but closes back inside, and volume is low. Both the close and the volume fail the rules, so you skip."
  },
  takeskip: {
    v: { chart: "breakout-vol-weak" },
    facts: { Market: "NIFTY 50 sideways", Sector: "Neutral", Trend: "Uptrend then base", Setup: "Close above resistance, volume 0.6x average", Entry: "₹114", Stop: "₹108", Exit: "₹126 (2R)", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "The structure is fine, but our rule asks for volume above the 20-day average. Volume is only 0.6x. The rule is broken, so we skip. We do not bend the rule because the chart ‘looks nice’."
  },
  practice: {
    task: "Find three breakouts on charts you know. For each one, write the volume of the breakout day compared with the 20-day average (above, near, below). Then write whether the breakout held for five days.",
    steps: ["Pick three breakouts", "Read volume vs the dashed average", "Check price five days later", "Count how many held"],
    answer: "There is no single right answer, but check your method: you looked at the CLOSE, you compared volume with the average, and you wrote the result for ALL three, including failures. With only three samples, do not conclude anything. Keep a journal and collect more."
  },
  quiz: [
    { q: "What does the dashed line in the volume pane show?", options: ["Average volume (about 20 days)", "The stop-loss", "The next target"], answer: 0, explain: "It is the moving average of volume, used as a quick reference for ‘normal’." },
    { q: "A breakout closes above resistance but volume is below average. What does our rule do?", options: ["Take it", "Skip it", "Double the size"], answer: 1, explain: "Our written rule asks for volume above average. If the rule is not met, skip. Never bend rules to fit a chart." },
    { q: "A valid breakout with high volume hits its stop. What is the right reaction?", options: ["Move the stop next time", "Record −1R and follow the plan", "Stop trading forever"], answer: 1, explain: "A valid loss is part of the process. Record it, review it, and keep the rules the same until you have enough data." },
    { q: "Which statement is correct?", options: ["High volume guarantees a rise", "Volume is evidence, not a guarantee", "Volume does not matter"], answer: 1, explain: "Volume adds evidence to a setup. It does not remove risk." }
  ],
  rule: "A breakout needs a close above the level and volume above average."
};

/* ---------- DAY 48 ---------- */
BOOK.days[48] = {
  title: "Breakout and Retest",
  time: "45–60 min",
  learn: [
    "Describe a breakout retest in five steps",
    "Compare immediate entry with retest entry",
    "Explain the missed-trade risk and the failed-retest risk",
    "Place a stop under the retest zone"
  ],
  why: "Many breakouts come back to test the old ceiling. Waiting for that test can give a cleaner stop. But sometimes price never comes back. You must understand both sides.",
  see: { v: { chart: "breakout-retest-good", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price rises, falls back, then rises again. What is it doing at the dip?" },
  ask: {
    q: "What is price doing at the dip after the breakout?",
    options: ["Testing the old ceiling as new support", "Starting a new downtrend", "Moving randomly"],
    answer: 0,
    explain: "Price returns to the old resistance area. Buyers defend it, so the old ceiling now works as support. This is a breakout retest."
  },
  explain: [
    "A **retest** has five steps. **1.** Resistance is clear. **2.** Price closes above it. **3.** Price comes back toward it. **4.** Old resistance holds as support. **5.** A confirming candle appears.",
    "**Immediate entry** buys the breakout itself. You get in early, but you must sit through any pullback.",
    "**Retest entry** waits for the pullback and the bounce. The stop can be close and logical. The cost is that you may **miss the trade** if price never returns.",
    "Neither is ‘best’. Choose one, write it in your rules, and test it."
  ],
  terms: [{ t: "Retest", d: "Price returns to a broken level to see if it holds." }],
  ex1: {
    title: "Retest holds",
    v: { chart: "breakout-retest-good" },
    text: "Hypothetical Example. The old ceiling is near ₹118. Price breaks out, then falls back to about ₹119.7 and holds. Entry is ₹128 after a confirming candle. Stop is ₹115.5, just under the zone. Risk is ₹12.5 a share. With ₹5,00,000 and 1% risk, quantity = 5,000 ÷ 12.5 = 400 shares.",
    points: ["✓ Pullback held the old ceiling", "✓ Stop sits just below the zone", "✓ Entry after confirmation"]
  },
  ex2: {
    title: "No retest: the trade is missed",
    v: { chart: "breakout-no-retest" },
    text: "Hypothetical Example. Price breaks out and keeps rising. It never returns to the old ceiling. A trader who waited for a retest never got in. This is the cost of waiting. It is not an error. It is a trade-off you accept when you choose retest rules.",
    points: ["Missed trade is the price of patience", "Do not chase late", "Wait for the next setup"]
  },
  bad: {
    title: "Buying the retest with no confirmation",
    v: { chart: "retest-fail" },
    text: "Hypothetical Example. A trader buys the moment price touches the old ceiling. There is no confirming candle. Price slices through the zone and keeps falling. A touch alone is not a signal. Wait for the bounce.",
    points: ["✕ No confirming candle", "✕ Entered on the touch only", "✕ Zone failed to hold"]
  },
  failed: {
    title: "Immediate entry that lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The trader entered at the breakout close of ₹121 with a ₹116 stop. Price reversed and the stop was hit for −1R. A retest trader would have waited and seen the failure without losing. But a retest trader can also lose on other days. Each method has its own failures.",
    points: ["Immediate entry: early but exposed", "Retest entry: safer but can miss", "Both can lose"]
  },
  challenge: {
    v: { chart: "role-reversal-up", ans: true },
    q: "Find the breakout and the retest. Where is the old ceiling now acting as support?",
    steps: ["Find the level touched several times from below.", "Find the candle that closes above it.", "Find the later dip back to that level."],
    answer: "The ceiling is near ₹110. The breakout candle closes above it. Later price dips back to that zone, holds, and rises. The zone is old resistance turned support."
  },
  takeskip: {
    v: { chart: "breakout-retest-good" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Strong", Trend: "Uptrend", Setup: "Retest holds with confirming candle", Entry: "₹128", Stop: "₹115.5", Exit: "₹153 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "All parts of the retest are present: clear ceiling, close above it, return, hold, confirmation. The stop is logical and Risk/Reward is 1:2. Take it if your written rules say so, and accept that it can still lose."
  },
  practice: {
    task: "Write two short rule sets for the same breakout: one for immediate entry and one for retest entry. For each, write the entry trigger, the stop location and what you will do if price never retests.",
    steps: ["Rule set A: immediate entry", "Rule set B: retest entry", "Write the stop for each", "Write the missed-trade plan"],
    answer: "Model answer. A: enter on the close above the ceiling; stop just inside the base; no waiting. B: wait up to 10 sessions for price to return to the zone, enter after a candle closes back above its midpoint; stop just under the zone. If no retest in 10 sessions, cancel the setup and wait for the next one. Both must be backtested separately."
  },
  quiz: [
    { q: "What is a breakout retest?", options: ["Price returns to the broken level to see if it holds", "A second breakout on the same day", "A stop-loss order"], answer: 0, explain: "A retest is a return to the old level. Old resistance may now act as support." },
    { q: "What is the main risk of waiting for a retest?", options: ["You may miss the trade", "The stop is too tight", "Volume disappears"], answer: 0, explain: "Strong stocks often keep going without retesting. Waiting means you may not get in." },
    { q: "Price touches the old ceiling and keeps falling. What happened?", options: ["The retest failed", "The breakout was confirmed", "Nothing important"], answer: 0, explain: "A zone that does not hold means the breakout idea failed. Exit at the stop." },
    { q: "Entry ₹128, stop ₹115.5. Risk per share?", options: ["₹12.5", "₹115.5", "₹25"], answer: 0, explain: "128 − 115.5 = ₹12.5." }
  ],
  rule: "A touch of the level is not a signal. Wait for the bounce."
};

/* ---------- DAY 49 ---------- */
BOOK.days[49] = {
  title: "Failed Breakout",
  time: "45–60 min",
  learn: [
    "Spot a failed breakout (a close back inside the range)",
    "Place the stop where the idea is proven wrong",
    "Accept a −1R loss without changing the rules",
    "List what NOT to do after a stop-out"
  ],
  why: "Every breakout trader has failed breakouts. If you cannot lose calmly, you cannot trade. A planned stop turns a failed trade into a small, normal cost of business.",
  see: { v: { chart: "false-breakout", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Price pushes above the ceiling. Then what happens in the next few days?" },
  ask: {
    q: "What happens after price breaks above the ceiling?",
    options: ["It closes back inside the range and falls", "It rises for weeks", "It stays flat"],
    answer: 0,
    explain: "Price closes back below the ceiling within a couple of days and then falls. Buyers who entered the ‘breakout’ are trapped. This is a failed (false) breakout."
  },
  explain: [
    "A **failed breakout** is a breakout that returns inside the old range. It often happens within 1–3 sessions.",
    "The **invalidation point** is the price where your idea is wrong. For a breakout, it is usually back below the ceiling or below the base.",
    "Taking the stop is not a mistake. It is the plan. A loss of 1R means you lost the amount you decided to risk.",
    "The mistake is moving the stop away, adding more shares, or revenge trading."
  ],
  terms: [{ t: "Invalidation", d: "The price level where your trade idea is proven wrong." }],
  ex1: {
    title: "Failure spotted early",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. Price closed above ₹110 and then closed back at ₹108 the next sessions. Entry ₹114 with a stop at ₹108 gave risk of ₹6. The stop was hit for −1R. The loss was small because the stop was planned.",
    points: ["✓ Loss limited to 1R", "✓ Stop was set before entry", "✓ No hoping"]
  },
  ex2: {
    title: "Loss in numbers",
    v: { trade: { name: "ABC Ltd.", entry: 121, stop: 116, target: 131, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. Entry ₹121, stop ₹116, target ₹131. Risk ₹5 a share. Reward ₹10. Quantity = 5,000 ÷ 5 = 1,000 shares. If the stop hits, loss ≈ ₹5,000 plus costs. That is 1% of capital. A plan with 1:2 and a 40% win rate still has positive expectancy: (0.4 × 2) − (0.6 × 1) = +0.2R.",
    points: ["Loss = ₹5,000 (1R)", "Win = ₹10,000 (2R)", "Expectancy example: +0.2R at 40% wins"]
  },
  bad: {
    title: "What NOT to do after a failed breakout",
    v: { cards: [
      { t: "Move the stop lower", d: "‘It will come back.’ This turns a 1R loss into 3R.", k: "r" },
      { t: "Average down", d: "Buying more as price falls adds risk to a broken idea.", k: "r" },
      { t: "Revenge trade", d: "Jumping into the next stock to ‘win it back’ breaks the rules.", k: "r" },
      { t: "Exit at the stop and journal it", d: "Record the trade, the loss and the lesson.", k: "g" }
    ], cap: "Hypothetical behaviours. The green card is the only plan-following action." },
    text: "Hypothetical Example. After a stop-out, many beginners feel they must fix the loss. That feeling is the danger. Follow the rules and review the trade after market hours.",
    points: ["✕ Moving stops", "✕ Averaging down", "✕ Revenge trading"]
  },
  failed: {
    title: "A reasonable setup that lost 1R",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95. Price dipped below the stop and the trade closed at −1R. The setup followed every rule. Review shows no mistake. Some trades just lose.",
    points: ["Entry ₹100, stop ₹95", "Result −1R", "No rule broken = no mistake"]
  },
  challenge: {
    v: { chart: "challenge-invalid", ans: true },
    q: "Where does this trade become invalid? Find the last swing low.",
    steps: ["Find the last swing low before the entry idea.", "Where would a close below it show the idea is wrong?", "Is that point a clear price, not a feeling?"],
    answer: "The invalidation is just below the last swing low (marked after you press Show Answer). A close below it means the higher-low structure is broken, so the long idea is wrong."
  },
  takeskip: {
    v: { chart: "breakout-wick" },
    facts: { Market: "NIFTY 50 weak", Sector: "Weak", Trend: "Range", Setup: "Wick above resistance, close back inside", Entry: "₹112", Stop: "₹106", Exit: "₹124 (2R)", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "The candle closed back below the ceiling and the market is weak. This is the shape of a failed breakout. The rules ask for a close above the level. Skip."
  },
  practice: {
    task: "Write your ‘After a Stop-Out’ checklist: five things you will do and three things you will never do. Put it where you can see it while trading.",
    steps: ["Exit at the stop", "Write the trade in the journal", "Take a break", "Never move the stop", "Never trade the next one bigger"],
    answer: "A strong checklist includes: exit at the planned stop; record entry, exit and R; screenshot the chart; wait before the next trade; review after market hours. Never: widen the stop, add to a loser, increase size to recover. If your list had these, you are on track."
  },
  quiz: [
    { q: "What is a failed breakout?", options: ["A close back inside the old range", "A breakout with high volume", "A gap up"], answer: 0, explain: "The breakout failed because price returned inside the range." },
    { q: "You are stopped out for −1R on a valid setup. What was the mistake?", options: ["There was no mistake", "Entering at all", "Not using a bigger size"], answer: 0, explain: "If every rule was followed, a loss is not a mistake. It is the cost of trading." },
    { q: "Which action makes a loss bigger?", options: ["Moving the stop lower", "Exiting at the stop", "Writing a journal"], answer: 0, explain: "Moving the stop removes the limit on your loss." },
    { q: "Risk ₹5/share, reward ₹10/share. What is Risk/Reward?", options: ["1:2", "2:1", "1:1"], answer: 0, explain: "Reward is twice the risk, so 1:2." }
  ],
  rule: "The stop is the price where the idea is wrong. Respect it."
};

/* ---------- DAY 50 ---------- */
BOOK.days[50] = {
  title: "Trend Pullback",
  time: "45–60 min",
  learn: [
    "Describe a healthy pullback inside an uptrend",
    "Use volume and structure to judge the pullback",
    "Tell a pullback from a reversal",
    "Mark where the pullback idea would fail"
  ],
  why: "Buying a dip in an uptrend can give a better price and a closer stop than chasing a breakout. But only if the trend is still intact. A deep or messy pullback may be the start of a reversal.",
  see: { v: { chart: "pullback-healthy", lab: false }, cap: "Hypothetical Example — ABC Ltd. A rise, a dip, then another rise. Look at the volume during the dip." },
  ask: {
    q: "What best describes the dip in the middle of the chart?",
    options: ["An orderly pause on low volume", "A crash on heavy volume", "A new downtrend"],
    answer: 0,
    explain: "Price drifts down slowly while volume dries up. Sellers are not eager. This is a healthy pullback inside an uptrend."
  },
  explain: [
    "A **pullback** is a short dip against the trend. In an uptrend it is a pause, not a reversal.",
    "Healthy signs: the dip is **shallow**, candles are small, volume is **low**, and price stays above the last higher low.",
    "Warning signs: the dip is deep, volume is high, and price breaks the last higher low.",
    "We want to buy strength that is resting, not weakness that is starting."
  ],
  ex1: {
    title: "Pullback to the rising 20 EMA",
    v: { chart: "ema20-trend" },
    text: "Hypothetical Example. The trend is up with higher highs and higher lows. Each dip comes close to the rising 20 EMA and then price moves on. The dips are shallow and orderly.",
    points: ["✓ Higher highs and higher lows", "✓ Dips stay above the last higher low", "✓ EMA rising"]
  },
  ex2: {
    title: "Plan for a pullback entry",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 940, target: 1120, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. Entry ₹1,000 after a confirming candle. Stop ₹940, under the last higher low. Risk ₹60 a share. Target ₹1,120, reward ₹120 a share. 1:2. Quantity at 1% risk of ₹5,00,000 = 5,000 ÷ 60 = 83 shares (rounded down), position value ₹83,000.",
    points: ["Risk ₹60/share", "Reward ₹120/share", "83 shares", "Position value ₹83,000"]
  },
  bad: {
    title: "A pullback that is too deep",
    v: { chart: "pullback-deep" },
    text: "Hypothetical Example. Price falls back below the last higher low. The structure is damaged. Calling this a ‘cheap dip’ is wishful thinking. Skip it.",
    points: ["✕ Last higher low broken", "✕ Most of the prior rise erased", "✕ Not a healthy pullback"]
  },
  failed: {
    title: "A good-looking pullback that turned into a reversal",
    v: { chart: "pullback-fail" },
    text: "Hypothetical Example. The dip looked healthy. Price bounced, but the bounce made a lower high. Then price made a lower low. A trader with a stop under the last higher low exited for −1R. The setup was reasonable. The result was a loss.",
    points: ["Lower high = warning", "Lower low = trend changed", "Stop protected the account"]
  },
  challenge: {
    v: { chart: "challenge-uptrend-pullback", ans: true },
    q: "Is this a healthy pullback in an uptrend? Where is the marked area?",
    steps: ["Is the trend up (HH and HL)?", "Is the dip shallow?", "Did price stay above the last higher low?"],
    answer: "Yes. The trend is up, the dip is shallow, and the structure is intact. The marked low is a pullback near the rising 20 EMA. It is a candidate. It still needs a confirming candle, a stop and a position size."
  },
  takeskip: {
    v: { chart: "challenge-uptrend-pullback" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Neutral to strong", Trend: "Uptrend, structure intact", Setup: "Shallow pullback near rising 20 EMA", Entry: "₹1,000", Stop: "₹940", Exit: "₹1,120 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "Trend is up, the dip is shallow, structure is intact and the stop is logical. Risk/Reward is 1:2. This meets the rules. It can still lose, and that would be acceptable."
  },
  practice: {
    task: "Find two uptrending charts. On each, mark the last higher low and one pullback. Write ‘healthy’ or ‘damaged’ and give two reasons.",
    steps: ["Mark HH and HL", "Mark the pullback", "Check depth and volume", "Write healthy or damaged + 2 reasons"],
    answer: "Healthy = dip stays above the last higher low, small candles, volume lower than the rise. Damaged = price closes below the last higher low, heavy volume, big red candles. Your reasons should mention structure first, volume second."
  },
  quiz: [
    { q: "Which is a sign of a healthy pullback?", options: ["Low volume and shallow dip", "Heavy selling and big red candles", "Breaking the last higher low"], answer: 0, explain: "Low volume and shallow dips show that sellers are not strong." },
    { q: "Price closes below the last higher low. What does it mean?", options: ["The uptrend structure is damaged", "The trend is stronger", "A perfect entry"], answer: 0, explain: "Higher lows define the uptrend. Breaking one questions the trend." },
    { q: "Entry ₹1,000, stop ₹940. Capital ₹5,00,000, 1% risk. How many shares?", options: ["83", "100", "500"], answer: 0, explain: "Risk ₹5,000 ÷ ₹60 = 83.3. Round down to 83 shares." },
    { q: "A pullback bounces but makes a lower high. What is the warning?", options: ["The trend may be reversing", "Nothing", "Volume will rise"], answer: 0, explain: "A lower high after the dip is the first sign sellers are stronger." }
  ],
  rule: "Buy a rested uptrend, not a broken one."
};

/* ---------- CHECKPOINT WEEK 7 ---------- */
BOOK.checkpoints[7] = {
  week: 7,
  after: 49,
  title: "Week 7 Checkpoint",
  topics: ["Bollinger Bands (squeeze and expansion)", "MACD: momentum and lag", "Indicator assessment", "Breakout structure and breakout volume", "Breakout and retest", "Failed breakout and loss acceptance"],
  review: [
    { day: 43, why: "Review if you were unsure that bands are not automatic reversal signals" },
    { day: 44, why: "Review if the MACD lag question was hard" },
    { day: 46, why: "Review the four parts of a breakout setup" },
    { day: 47, why: "Review how to judge breakout volume" },
    { day: 48, why: "Review immediate entry vs retest entry" },
    { day: 49, why: "Review stops, invalidation and failed breakouts" }
  ],
  quiz: [
    { q: "A breakout candle closes below the ceiling after a wick above it. What is it?", options: ["A confirmed breakout", "A wick, not a confirmed breakout", "A gap"], answer: 1, explain: "A breakout needs a close above the level. A wick alone only shows a rejected attempt." },
    { q: "Bollinger Bands squeeze (get narrow). What does it tell you?", options: ["Volatility is low; a larger move may come, direction unknown", "Price will go up", "Price will go down"], answer: 0, explain: "A squeeze shows calm. It does not tell the direction of the next move." },
    { q: "What is the main cost of waiting for a retest?", options: ["You may miss the trade", "A bigger stop", "Higher brokerage"], answer: 0, explain: "Strong breakouts sometimes never return to the level." },
    { q: "Entry ₹121, stop ₹116. Capital ₹5,00,000, risk 1%. Quantity?", options: ["1,000", "500", "2,000"], answer: 0, explain: "Risk ₹5,000 ÷ ₹5 per share = 1,000 shares." },
    { q: "MACD crosses well after price turned. This shows…", options: ["MACD lags price", "MACD predicts price", "MACD is wrong always"], answer: 0, explain: "MACD is built from moving averages, so it confirms moves after they start." }
  ],
  identify: [
    { v: { chart: "breakout-close" }, q: "What do you see on breakout day?", options: ["Close above resistance on a volume spike", "Wick only, low volume", "Breakdown below support"], answer: 0, explain: "The candle closes clearly above the zone and the volume bar is much taller than average." },
    { v: { chart: "retest-fail" }, q: "What happened at the old ceiling after the breakout?", options: ["The retest held", "The retest failed and price fell through", "There was no retest"], answer: 1, explain: "Price returned to the old zone and fell through it, so the zone did not work as support." },
    { v: { chart: "bb-squeeze" }, q: "What does the narrow section of the bands show?", options: ["A squeeze: low volatility", "A trend reversal for sure", "A broken support"], answer: 0, explain: "Narrow bands mean price ranges are small. It is a pause before a possible bigger move, direction unknown." }
  ],
  takeskip: {
    v: { chart: "breakout-vol-weak" },
    facts: { Market: "NIFTY 50 sideways", Sector: "Neutral", Trend: "Uptrend then base", Setup: "Close above resistance, low volume", Entry: "₹114", Stop: "₹108", Exit: "₹126", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "The rule asks for volume above average. Volume is weak, so the rule is broken. Skip the trade and wait for a better setup."
  }
};
