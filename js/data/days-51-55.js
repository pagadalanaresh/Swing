window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ---------- DAY 51 ---------- */
BOOK.days[51] = {
  title: "20 EMA Pullback",
  time: "45–60 min",
  learn: [
    "Describe the 20 EMA pullback setup in simple rules",
    "Explain why touching the 20 EMA is NOT a buy signal",
    "Tell a healthy pullback from a deep one and from a sideways whipsaw",
    "Write a confirmation rule and a stop"
  ],
  why: "Many beginners hear ‘buy the 20 EMA’. That sentence is dangerous. A touch of a line means little by itself. What matters is the trend before the touch and the confirmation after it.",
  see: { v: { chart: "pullback-ema20", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Price touches the blue 20 EMA twice. One touch worked. One did not. Look first, then answer." },
  ask: {
    q: "Both touches reach the 20 EMA. What makes the second one better?",
    options: ["It was followed by a confirming candle", "It touched the line more exactly", "Volume was zero"],
    answer: 0,
    explain: "Touching the line is only a candidate moment. The second touch was followed by a candle that closed higher, which shows buyers stepped in. Confirmation matters more than the touch."
  },
  explain: [
    "The **20 EMA** is a moving line of the last 20 closes. It reacts to recent prices faster than a simple average.",
    "In a healthy uptrend, price often pulls back near the 20 EMA and then moves higher again.",
    "A valid setup needs four things: **trend** (price above a rising 50 EMA, 20 above 50), **structure** (higher highs and higher lows), **pullback** near the 20 EMA or support, and **confirmation** (for example, a close above the previous day’s high).",
    "Touching the EMA alone is **not** a buy signal."
  ],
  terms: [{ t: "EMA", d: "Exponential Moving Average. A moving average that gives more weight to recent prices." }],
  ex1: {
    title: "Good: trend, pullback, confirmation",
    v: { chart: "s-ema20-good" },
    text: "Hypothetical Example. Price is above a rising 20 EMA and 50 EMA. The dip stops near the 20 EMA. The next candle closes above the prior day’s high. That is the entry trigger. The stop sits just below the pullback low.",
    points: ["✓ 20 EMA above 50 EMA, both rising", "✓ HH and HL structure", "✓ Entry on confirmation, not on the touch", "✓ Stop below the pullback low"]
  },
  ex2: {
    title: "The numbers for one trade",
    v: { trade: { name: "XYZ Ltd.", entry: 500, stop: 470, target: 560, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. Entry ₹500, stop ₹470, target ₹560. Risk is ₹30 a share and reward ₹60. Risk/Reward is 1:2. With ₹5,00,000 and 1% risk (₹5,000), quantity = 5,000 ÷ 30 = 166 shares, rounded down. Position value is ₹83,000.",
    points: ["Risk ₹30/share", "Reward ₹60/share", "166 shares", "Position value ₹83,000"]
  },
  bad: {
    title: "Bad: a sideways whipsaw",
    v: { chart: "s-ema20-whipsaw" },
    text: "Hypothetical Example. Price crosses the 20 EMA again and again. There is no trend, so ‘pullbacks’ are only random swings. The EMA touches mean nothing here. Skip.",
    points: ["✕ No clear uptrend", "✕ EMAs flat and tangled", "✕ Many false signals"]
  },
  failed: {
    title: "Failed: valid at first, then structure broke",
    v: { chart: "s-ema20-deep" },
    text: "Hypothetical Example. The trend was up and price touched the 20 EMA. A trader entered with a stop under the swing low. Price kept falling, closed below the 50 EMA, and broke the structure. The stop was hit for −1R. The setup was reasonable. The loss was accepted.",
    points: ["Trend and touch were valid", "Pullback became too deep", "Stop ended the idea at −1R"]
  },
  challenge: {
    v: { chart: "s-ema20-good", ans: true },
    q: "Find the pullback to the 20 EMA, the entry trigger and the stop.",
    steps: ["Find the dip toward the blue line.", "Which candle confirms the bounce?", "Where would the idea be wrong?"],
    answer: "The pullback low is near the 20 EMA. The entry is a close above the prior day’s high (the blue line after the dip). The stop is just below the pullback low (the red line). If price closes below it, the setup is invalid."
  },
  takeskip: {
    v: { chart: "s-ema20-whipsaw" },
    facts: { Market: "NIFTY 50 sideways", Sector: "Neutral", Trend: "None: flat EMAs", Setup: "Price touches 20 EMA", Entry: "₹104", Stop: "₹99", Exit: "₹114", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "The trend rule fails. The 20 EMA is not above a rising 50 EMA. Without a trend, a touch is just noise. The numbers look fine, but the rules say skip."
  },
  practice: {
    task: "Write a five-line rule card for the 20 EMA pullback: (1) trend rule, (2) structure rule, (3) pullback rule, (4) confirmation rule, (5) stop rule. Make every line testable with yes or no.",
    steps: ["Trend: 20 EMA > 50 EMA, 50 EMA rising", "Structure: higher highs and higher lows", "Pullback: price within a set distance of 20 EMA", "Confirmation: close above previous high", "Stop: below pullback low"],
    answer: "Each line must have a yes/no answer. For example: ‘Close above 50 EMA? yes/no’. ‘Close above previous day’s high after the touch? yes/no’. If a line says ‘looks strong’, rewrite it as something you can measure."
  },
  quiz: [
    { q: "Price touches the 20 EMA. Is it a buy signal?", options: ["Yes, always", "No, you also need trend and confirmation", "Only in the morning"], answer: 1, explain: "A touch is only a candidate. Trend, structure and confirmation must also be present." },
    { q: "Which market makes the 20 EMA pullback unreliable?", options: ["A clean uptrend", "A sideways whipsaw", "A trend with higher lows"], answer: 1, explain: "In a range, price crosses the EMA often, so touches mean little." },
    { q: "Entry ₹500, stop ₹470, capital ₹5,00,000, risk 1%. Quantity?", options: ["166", "250", "100"], answer: 0, explain: "₹5,000 ÷ ₹30 = 166.7, rounded down to 166." },
    { q: "What ends the 20 EMA pullback idea?", options: ["A close below the pullback low / structure break", "A red candle", "A quiet day"], answer: 0, explain: "The idea is wrong when structure breaks. One red candle alone is normal." }
  ],
  rule: "Touching the 20 EMA is a reason to look, not a reason to buy."
};

/* ---------- DAY 52 ---------- */
BOOK.days[52] = {
  title: "Previous Resistance Becomes Support",
  time: "45–60 min",
  learn: [
    "Use role reversal to find a pullback entry zone",
    "Combine the zone with an entry confirmation",
    "Place the stop under the zone, not inside it",
    "Spot a failed role reversal"
  ],
  why: "A broken ceiling often becomes a floor. This gives you a clear zone for entry and a clear place for the stop. But the floor can break too, so you still need confirmation.",
  see: { v: { chart: "role-reversal-up", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price was stopped near a level several times. Then it broke above. Look at what happens when price returns." },
  ask: {
    q: "What happens when price returns to the old ceiling?",
    options: ["It bounces: old resistance acts as support", "It falls straight through", "It stops trading"],
    answer: 0,
    explain: "Price dips back to the old ceiling and bounces. Buyers who missed the breakout now defend the zone. Old resistance has become support."
  },
  explain: [
    "**Role reversal** means a broken level changes its job. Old resistance can become support. Old support can become resistance.",
    "Why? Traders remember the level. Some who missed the breakout wait for a dip. Others who sold early buy back.",
    "A retest of the zone is an **area**, not an exact price. Use a zone and wait for a **confirmation candle**.",
    "If price closes back below the zone, the role reversal failed. That is your exit."
  ],
  ex1: {
    title: "Retest holds with confirmation",
    v: { chart: "breakout-retest-good" },
    text: "Hypothetical Example. The old ceiling is around ₹118. After the breakout, price dips to the zone and bounces. A bullish candle closes at ₹128. Stop is ₹115.5 under the zone. Risk is ₹12.5 a share.",
    points: ["✓ Zone was resistance before", "✓ Dip stays inside the zone", "✓ Confirmation candle", "✓ Stop under the zone"]
  },
  ex2: {
    title: "Zone entry plan",
    v: { trade: { name: "XYZ Ltd.", entry: 820, stop: 780, target: 900, capital: 500000, riskPct: 1 } },
    text: "Hypothetical Example. Old resistance was ₹800. After the breakout, price returns to ₹800–₹810 and bounces. Entry ₹820, stop ₹780 (under the zone), target ₹900. Risk ₹40, reward ₹80, 1:2. Quantity = 5,000 ÷ 40 = 125 shares.",
    points: ["Risk ₹40/share", "Reward ₹80/share", "125 shares", "Position value ₹1,02,500"]
  },
  bad: {
    title: "Bad: trading an exact line",
    v: { chart: "zone-not-line" },
    text: "Hypothetical Example. Lows land between ₹98 and ₹102, not at one price. A trader who places a stop at ₹99.5 ‘just under the line’ gets stopped by a normal wick. Use a zone and put the stop beyond it.",
    points: ["✕ Exact-line thinking", "✕ Stop inside the zone", "✓ Better: stop below the whole zone"]
  },
  failed: {
    title: "Failed: the retest zone broke",
    v: { chart: "retest-fail" },
    text: "Hypothetical Example. Price returned to the old ceiling and a bullish candle appeared. The trader entered. The next days price fell through the zone and hit the stop for −1R. The setup was valid. Role reversal is not a guarantee.",
    points: ["Valid setup", "Zone failed", "Stop limited the loss to 1R"]
  },
  challenge: {
    v: { chart: "challenge-support", ans: true },
    q: "Mark where support is on this chart. Is it a zone or one price?",
    steps: ["Find the lows that line up.", "Draw a band, not a line.", "Where would the idea be wrong?"],
    answer: "Support is a zone, about ₹99–₹103. Price bounced from it three times. The idea is wrong if price closes below the whole zone."
  },
  takeskip: {
    v: { chart: "role-reversal-up" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Strong", Trend: "Uptrend", Setup: "Retest of broken resistance, bounce", Entry: "₹820", Stop: "₹780", Exit: "₹900 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "Trend, zone and confirmation line up. The stop is below the full zone and Risk/Reward is 1:2. The rules are met. The trade may still lose."
  },
  practice: {
    task: "Find one chart where a broken ceiling later acted as support. Draw the zone as a band. Write: breakout date, retest date, confirmation candle, stop level and what would make it fail.",
    steps: ["Mark the old ceiling zone", "Mark the breakout candle", "Mark the retest", "Write entry, stop, failure condition"],
    answer: "Check that you drew a zone (not a thin line), that your entry came AFTER a bounce candle, and that your stop is below the entire zone. Your failure condition should be a close below the zone."
  },
  quiz: [
    { q: "What is role reversal?", options: ["A broken level changes its job (resistance → support)", "Reversing your trade", "Swapping two stocks"], answer: 0, explain: "A level that was resistance may become support after it breaks, and the other way around." },
    { q: "Where should the stop go on a zone retest?", options: ["Inside the zone", "Below the whole zone", "At the high"], answer: 1, explain: "A stop inside the zone gets hit by normal wicks. Place it below the zone." },
    { q: "Entry ₹820, stop ₹780. Capital ₹5,00,000, risk 1%. Quantity?", options: ["125", "250", "62"], answer: 0, explain: "₹5,000 ÷ ₹40 = 125 shares." },
    { q: "Price closes below the zone after your entry. What now?", options: ["Exit — the role reversal failed", "Average down", "Wait a month"], answer: 0, explain: "The zone no longer holds, so the idea is wrong. Exit at the stop." }
  ],
  rule: "A broken level is a zone to watch, not an order to buy."
};

/* ---------- DAY 53 ---------- */
BOOK.days[53] = {
  title: "Failed Pullback",
  time: "45–60 min",
  learn: [
    "Compare a pullback with a possible trend reversal",
    "Spot the first warning signs (lower high, lower low)",
    "Know where a pullback idea is invalidated",
    "Skip or exit without waiting for hope"
  ],
  why: "Not every dip is a buying chance. Some dips are the start of a new downtrend. Learning to tell them apart saves more money than learning any entry.",
  see: { v: { chart: "pullback-fail", lab: false }, cap: "Hypothetical Example — XYZ Ltd. A rise, a dip, a small bounce. Watch what the bounce and the next low do." },
  ask: {
    q: "What best describes what happened after the first dip?",
    options: ["The bounce made a lower high, then a lower low", "Price made a new high", "Price stayed flat"],
    answer: 0,
    explain: "After the dip, price bounced but failed to reach the old high (a lower high). Then it broke the last low (a lower low). The uptrend structure was broken."
  },
  explain: [
    "A **healthy pullback** keeps the structure: higher lows stay intact. A **reversal** breaks it: lower high, then lower low.",
    "First warning: price bounces but makes a **lower high**. Second warning: price **breaks the last higher low**.",
    "You do not need to predict. Your stop below the last higher low exits the trade when the structure fails.",
    "If you were not in a trade, the same signs tell you to skip."
  ],
  ex1: {
    title: "The failure step by step",
    v: { chart: "pullback-fail" },
    text: "Hypothetical Example. 1) Uptrend. 2) Dip. 3) Bounce to a lower high. 4) Break of the last low. Each step is a clear price event, not a feeling.",
    points: ["Step 1: uptrend", "Step 2: dip", "Step 3: lower high", "Step 4: lower low"]
  },
  ex2: {
    title: "Healthy vs failed, side by side",
    v: { pair: [{ chart: "pullback-healthy" }, { chart: "pullback-fail" }], cap: "Left: healthy pullback (low volume, structure holds). Right: failed pullback (structure breaks)." },
    text: "Hypothetical Example. Both charts start the same way. Only the structure afterwards tells you which one is which. That is why you wait for confirmation and place your stop at the structure.",
    points: ["Same start, different ending", "Structure decides, not hope"]
  },
  bad: {
    title: "Bad: pullback that is too deep",
    v: { chart: "pullback-deep" },
    text: "Hypothetical Example. Price erases most of the last rise and closes under the last higher low. Buying ‘because it is cheaper’ is not a rule. The structure says the trend is damaged.",
    points: ["✕ Last higher low broken", "✕ Most of the rise erased", "✕ ‘Cheap’ is not a signal"]
  },
  failed: {
    title: "Failed: a reasonable entry that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100 after a dip, stop ₹95. Price fell and hit the stop. Result −1R. The entry was reasonable and the stop was planned. The trader exited and wrote it in the journal.",
    points: ["Entry ₹100, stop ₹95", "−1R", "Plan followed"]
  },
  challenge: {
    v: { chart: "challenge-invalid", ans: true },
    q: "The long idea starts at the marked entry. Where does the idea become invalid?",
    steps: ["Find the last swing low.", "Place a level just below it.", "What does a close below it tell you?"],
    answer: "Just below the last swing low. A close there means the higher-low structure has failed. The pullback has turned into a reversal."
  },
  takeskip: {
    v: { chart: "pullback-deep" },
    facts: { Market: "NIFTY 50 weak", Sector: "Weak", Trend: "Structure broken", Setup: "Deep dip after a rise", Entry: "₹98", Stop: "₹92", Exit: "₹110", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "Price has already closed below the last higher low, so the uptrend rule fails. The numbers look nice, but the structure rule is broken. Skip."
  },
  practice: {
    task: "Collect three charts with a pullback: one that continued up, one that reversed, one that is unclear. For each, mark the last higher low. Write what price did there.",
    steps: ["Find 3 pullbacks", "Mark the last higher low", "Did price hold it?", "Write the outcome"],
    answer: "In the continuing example, price held above the last higher low. In the reversal, it closed below. In the unclear one, write ‘skip’. The skill is separating the first two before the outcome is known."
  },
  quiz: [
    { q: "What is the first warning sign of a failed pullback?", options: ["A lower high on the bounce", "A green candle", "High volume on the rise"], answer: 0, explain: "A lower high shows buyers cannot reach the old peak." },
    { q: "What confirms a reversal?", options: ["A lower low below the last higher low", "A doji", "Low volume"], answer: 0, explain: "Breaking the last higher low breaks the uptrend structure." },
    { q: "Where is the stop for a pullback entry?", options: ["Below the last higher low", "Above the entry", "At a round number"], answer: 0, explain: "The last higher low is the structure that, if broken, proves the idea wrong." },
    { q: "You were stopped out of a valid pullback at −1R. What do you write?", options: ["Valid setup, normal loss", "I was stupid", "I will remove the stop next time"], answer: 0, explain: "If rules were followed, the loss is normal." }
  ],
  rule: "A pullback holds the last higher low. A reversal does not."
};

/* ---------- DAY 54 ---------- */
BOOK.days[54] = {
  title: "Fibonacci Retracement",
  time: "45–60 min",
  learn: [
    "Draw 38.2%, 50% and 61.8% levels on a rise",
    "Use them as areas to watch, not as magic",
    "Combine them with structure and confirmation",
    "Know when a retracement fails"
  ],
  why: "Many traders watch the same retracement levels. Because they watch them, price sometimes reacts there. That is context, not a law of nature. Used alone, Fibonacci is weak.",
  see: { v: { chart: "fib-pullback", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price rose from ₹100 to ₹140, then dipped. The dashed lines are the fib levels. Look at where the dip stopped." },
  ask: {
    q: "Where did the dip pause on this chart?",
    options: ["Near the 50% level (about ₹120)", "At the 100% level", "It never paused"],
    answer: 0,
    explain: "The dip paused near ₹120, the 50% retracement of the move from ₹100 to ₹140. It is a nice example, but we also need structure and confirmation to act."
  },
  explain: [
    "A **retracement** is how much of the last rise the dip takes back. Common levels are **38.2%**, **50%** and **61.8%**.",
    "From a low of ₹100 to a high of ₹140, the range is ₹40. 38.2% → ₹140 − 15.28 = ₹124.72. 50% → ₹120. 61.8% → ₹140 − 24.72 = ₹115.28.",
    "A shallow dip (38.2%) often means strength. A deep dip (61.8%) is still possible in a healthy trend. Beyond that, the idea weakens.",
    "These levels are **context, not magic**. Price can ignore them."
  ],
  terms: [{ t: "Retracement", d: "The part of the previous move that price takes back in a pullback." }],
  ex1: {
    title: "A rise from ₹100 to ₹140",
    v: { chart: "fib-pullback" },
    text: "Hypothetical Example. The dip stops near the 50% level. A bullish candle appears. A trader could enter after confirmation with a stop under the 61.8% level (₹115.28).",
    points: ["✓ Dip stops at a known area", "✓ Structure still intact", "✓ Confirmation before entry"]
  },
  ex2: {
    title: "The level table",
    v: { table: { head: ["Level", "How we get it", "Price"], rows: [["38.2%", "140 − 0.382 × 40", "₹124.72"], ["50%", "140 − 0.5 × 40", "₹120.00"], ["61.8%", "140 − 0.618 × 40", "₹115.28"]] }, cap: "Hypothetical swing: low ₹100, high ₹140." },
    text: "Hypothetical Example. Using the table, a trader may plan: entry ₹126 after confirmation, stop ₹114 (below 61.8%), target ₹150. Risk ₹12, reward ₹24, 1:2.",
    points: ["Risk ₹12/share", "Reward ₹24/share", "1:2"]
  },
  bad: {
    title: "Bad: treating Fibonacci as magic",
    v: { cards: [
      { t: "‘Price must bounce at 61.8%’", d: "Nothing forces price to react. It is only a popular area.", k: "r" },
      { t: "Drawing from any two points", d: "Choose clear swing points, not the ones that fit your wish.", k: "r" },
      { t: "No stop below the level", d: "If 61.8% fails, you need an exit.", k: "r" },
      { t: "Fib + structure + confirmation", d: "Use the levels as one piece of evidence, with a stop.", k: "g" }
    ] },
    text: "Hypothetical Example. The same level can work ten times and fail the eleventh. Do not trust it alone.",
    points: ["✕ Magic thinking", "✕ No stop", "✓ Context only"]
  },
  failed: {
    title: "Failed: price sliced through 50%",
    v: { chart: "pullback-fail" },
    text: "Hypothetical Example. Price reached the 50% area and a bullish candle appeared. The trader entered. The bounce made a lower high and price broke below 61.8%. The stop was hit for −1R. The level was a reasonable area. It simply did not hold.",
    points: ["Area was reasonable", "Stop was below 61.8%", "Loss −1R"]
  },
  challenge: {
    v: { chart: "fib-pullback", ans: true },
    q: "Find the 38.2%, 50% and 61.8% levels. Where did price pause?",
    steps: ["Find the swing low and high.", "Use the table or calculate 0.382, 0.5, 0.618 of the range.", "Where did the dip stop?"],
    answer: "The levels are about ₹124.7, ₹120 and ₹115.3. The dip paused near the 50% level at about ₹120. A cautious stop would be below 61.8%, under ₹115.3."
  },
  takeskip: {
    v: { chart: "fib-pullback" },
    facts: { Market: "NIFTY 50 uptrend", Sector: "Neutral", Trend: "Uptrend", Setup: "Dip to 50% with bullish candle", Entry: "₹126", Stop: "₹114", Exit: "₹150 (2R)", "Risk/Reward": "1:2" },
    answer: "take",
    explain: "Structure is intact, the dip reached a common level, a confirmation candle appeared and the stop is below 61.8%. Fibonacci is only context here. It still has to be backed by structure."
  },
  practice: {
    task: "Pick a chart with a clear rise. Mark the swing low and swing high. Calculate the 38.2%, 50% and 61.8% prices. Write where you would place a stop and what confirmation you would need.",
    steps: ["Mark low and high", "Compute range", "Compute 3 levels", "Write stop and confirmation"],
    answer: "Range = high − low. Level = high − ratio × range. For low 200, high 260: range 60; 38.2% = 237.08; 50% = 230; 61.8% = 222.92. A stop might go just below 222.92, such as ₹220. Confirmation might be a close above the previous day’s high."
  },
  quiz: [
    { q: "A swing from ₹100 to ₹140. Where is the 50% retracement?", options: ["₹120", "₹110", "₹130"], answer: 0, explain: "140 − 0.5 × 40 = ₹120." },
    { q: "What is the right way to see Fibonacci levels?", options: ["As areas to watch with confirmation", "As guaranteed bounce points", "As sell signals"], answer: 0, explain: "Fibonacci levels are context. They need structure and confirmation." },
    { q: "Price falls below 61.8% and closes under it. What does it suggest?", options: ["The retracement idea weakens", "Price must bounce next", "Buy more"], answer: 0, explain: "A deeper fall weakens the idea of a normal pullback." },
    { q: "What is the 38.2% level for ₹100 to ₹140?", options: ["₹124.72", "₹115.28", "₹120"], answer: 0, explain: "140 − 0.382 × 40 = 140 − 15.28 = ₹124.72." }
  ],
  rule: "Fibonacci gives areas to watch. Structure and a stop make the trade."
};

/* ---------- DAY 55 ---------- */
BOOK.days[55] = {
  title: "Confluence",
  time: "45–60 min",
  learn: [
    "Define confluence as independent evidence agreeing",
    "Count real confluence versus double-counting",
    "Avoid indicator overload",
    "Score a setup with a simple checklist"
  ],
  why: "A setup is stronger when different kinds of evidence agree. But five similar indicators agreeing is not five reasons. It is one reason repeated.",
  see: { v: { chart: "confluence-setup", lab: false }, cap: "Hypothetical Example — ABC Ltd. Look at where the pullback ends. How many different things line up there?" },
  ask: {
    q: "How many independent things agree at the pullback low?",
    options: ["Several: trend, old resistance as support, 20 EMA, low volume", "None", "Only the EMA"],
    answer: 0,
    explain: "The uptrend is intact, the old ceiling acts as support, the 20 EMA is close, and volume on the dip is low. These come from different kinds of evidence (structure, level, average, volume)."
  },
  explain: [
    "**Confluence** means several independent pieces of evidence point to the same area.",
    "Good confluence mixes **different** types: structure (trend), levels (support), a moving average, and volume.",
    "Bad confluence adds **similar** tools: three moving averages, or RSI plus stochastic plus MACD. They are all built from price, so they repeat each other.",
    "More lines do not mean a better trade. Keep the chart simple."
  ],
  ex1: {
    title: "Good confluence",
    v: { chart: "confluence-setup" },
    text: "Hypothetical Example. The pullback ends near an old ceiling (now support) and the 20 EMA, on lower volume, inside an uptrend. Four different kinds of evidence agree. A confirming candle gives the entry.",
    points: ["✓ Trend (structure)", "✓ Support level", "✓ 20 EMA", "✓ Quiet volume on the dip"]
  },
  ex2: {
    title: "A simple confluence score",
    v: { table: { head: ["Evidence", "Type", "Present?"], rows: [["Uptrend: HH and HL", "Structure", "Yes"], ["Pullback at old resistance", "Level", "Yes"], ["Near rising 20 EMA", "Average", "Yes"], ["Volume lower on the dip", "Volume", "Yes"], ["RSI above 40", "Momentum", "Yes (optional)"]] }, cap: "Hypothetical Example scoring sheet." },
    text: "Hypothetical Example. Four independent types agree, so the setup is a candidate. RSI is optional because it is built from price, just like the EMA. It adds little. The score never replaces a stop and a size.",
    points: ["4 independent types", "RSI adds little", "Still needs stop and size"]
  },
  bad: {
    title: "Bad: indicator overload",
    v: { cards: [
      { t: "20 EMA + 21 EMA + 25 EMA", d: "Three nearly identical lines. This is one reason, not three.", k: "r" },
      { t: "RSI + Stochastic + MACD", d: "All are built from price. They often say the same thing.", k: "r" },
      { t: "Adding an indicator after a loss", d: "You are trying to justify the next trade, not test the rules.", k: "r" },
      { t: "Structure + level + average + volume", d: "Different jobs. Keep it simple.", k: "g" }
    ] },
    text: "Hypothetical Example. A cluttered chart can hide the one thing that matters: where the idea is wrong.",
    points: ["✕ Same evidence repeated", "✕ Clutter", "✓ Few, different tools"]
  },
  failed: {
    title: "Failed: great confluence, still lost",
    v: { chart: "s-ema20-deep" },
    text: "Hypothetical Example. The pullback met trend, support and EMA. Price still fell through the zone and the stop was hit for −1R. Confluence raises the odds slightly. It does not remove risk.",
    points: ["Confluence is not certainty", "Stop did its job", "−1R, accepted"]
  },
  challenge: {
    v: { chart: "s-sr-bounce", ans: true },
    q: "Find the support zone and the bounce. What is the stop?",
    steps: ["Find the zone with several reactions.", "Find the latest bounce.", "Place the stop below the zone."],
    answer: "The zone is about ₹103.5–₹108.5 (three reactions). The latest bounce came off it. A stop just below the zone (about ₹102.5) makes the idea wrong if it closes there."
  },
  takeskip: {
    v: { chart: "s-sr-knife" },
    facts: { Market: "NIFTY 50 weak", Sector: "Weak", Trend: "Strong downtrend", Setup: "Falling into support", Entry: "₹100", Stop: "₹95", Exit: "₹110", "Risk/Reward": "1:2" },
    answer: "skip",
    explain: "Support alone is not enough. The trend is strongly down, the market is weak and there is no confirmation. This is ‘catching a falling knife’. Skip."
  },
  practice: {
    task: "Make your own confluence checklist for one setup. List 4 evidence types (structure, level, average, volume). For each, write a yes/no test. Run it on two charts.",
    steps: ["Pick one setup", "Write 4 yes/no tests", "Test chart A", "Test chart B"],
    answer: "Model checklist: Structure — HH and HL? Level — within 2% of old resistance/support zone? Average — price within 3% of 20 EMA? Volume — dip volume below the 20-day average? Score each chart. Even with 4 of 4, you still need confirmation and a stop."
  },
  quiz: [
    { q: "What is confluence?", options: ["Independent evidence agreeing at one area", "Using ten indicators", "A type of stop"], answer: 0, explain: "Confluence is different kinds of evidence agreeing." },
    { q: "Which is double-counting?", options: ["20 EMA, 21 EMA and 25 EMA together", "Trend and volume together", "Support and structure together"], answer: 0, explain: "Three nearly identical averages say the same thing." },
    { q: "Does strong confluence guarantee a win?", options: ["No", "Yes", "Only in uptrends"], answer: 0, explain: "It improves context, not certainty. A stop is still needed." },
    { q: "After a loss you add a new indicator to the same setup. What is that?", options: ["Fitting the rules to the last result", "Good system design", "A stop-loss"], answer: 0, explain: "Change rules only through a new tested version, not after one loss." }
  ],
  rule: "Different evidence agreeing is confluence. The same evidence repeated is clutter."
};
