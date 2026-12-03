window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 11 ================= */
BOOK.days[11] = {
  title: "Swing High and Swing Low",
  time: "45–60 min",
  learn: [
    "Find a swing high and a swing low on any chart",
    "Tell a real swing from a tiny wiggle",
    "Use swing lows as places for stops",
    "Count swings on labelled and unlabelled charts"
  ],
  why: "Swings are the skeleton of every chart. Trends, support, resistance and stops are all built from swing highs and swing lows. Learn to see them and the rest becomes easy.",
  see: { v: { chart: "swing-points", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look for the peaks and the dips. Do not read the labels yet." },
  ask: {
    q: "How many clear swing highs (peaks) can you see on this chart?",
    options: ["2", "3", "6"],
    answer: 1,
    explain: "There are three clear peaks. Each is higher than the candles around it. The dips between them are the swing lows. Labels now show all of them."
  },
  explain: [
    "A **swing high** is a peak: a candle high with lower highs on both sides.",
    "A **swing low** is a dip: a candle low with higher lows on both sides.",
    "Only count swings that stand out. A tiny wiggle inside a larger move is just noise.",
    "A stop often goes just below a swing low, because that is where the idea is proven wrong."
  ],
  terms: [
    { t: "Swing high", d: "A peak where price rose, stopped and then fell." },
    { t: "Swing low", d: "A dip where price fell, stopped and then rose." }
  ],
  ex1: {
    title: "Marking the swings",
    v: { chart: "swing-points" },
    text: "Hypothetical Example. Three swing highs and three swing lows alternate. Each peak is followed by a dip, then a new peak. This zig-zag is how every trend is built.",
    points: ["✓ Peaks and dips alternate", "✓ Each swing stands out clearly", "✓ Swings are the base for trends"]
  },
  ex2: {
    title: "Swings inside an uptrend",
    v: { chart: "uptrend-hh-hl" },
    text: "Hypothetical Example. Here the swings climb: each new peak is higher and each dip is higher. A stop for a trade bought near the last dip would sit just below that last swing low.",
    points: ["✓ Swing highs rising", "✓ Swing lows rising", "✓ Stop belongs below the last swing low"]
  },
  bad: {
    title: "Counting every wiggle",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. A beginner marks every small turn as a swing. The chart becomes a mess. The result is dozens of lines and no clear plan. Mark only the swings that stand out.",
    points: ["✕ Marking tiny wiggles", "✕ Too many lines", "✓ Mark the big, clear turns only"]
  },
  failed: {
    title: "A stop below the swing low that was hit",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader bought near ₹100 and placed the stop at ₹95, just below the last swing low. Price broke that low and kept falling. The stop did its job: −1R, no more. The swing low was a sensible stop place. It just did not hold this time.",
    points: ["✓ Stop below a clear swing low", "✓ Loss limited to 1R", "A swing low is a level, not a guarantee"]
  },
  challenge: {
    v: { chart: "challenge-support", ans: true },
    q: "Look at the dips. Do the swing lows land in about the same place? If yes, mark the zone.",
    steps: ["Find each dip.", "Draw a line through the bottoms.", "Are they close together?"],
    answer: "Yes. The dips bottom out around ₹99–103 three times. That area is a support zone. Swing lows that line up are how support is found. You will study support properly in Day 16."
  },
  practice: {
    task: "Print or screenshot any daily chart of a large company (last 6 months). With a pen, mark every swing high with a small triangle and every swing low with a small circle. Mark only the big ones. Then count them.",
    steps: ["Pick a chart", "Mark highs", "Mark lows", "Count both"],
    answer: "A good result has about 4 to 8 swing highs and a similar number of swing lows over 6 months, alternating peak, dip, peak, dip. If you marked 20 or more, you marked wiggles. Erase the small ones and keep only those that stand out clearly."
  },
  quiz: [
    { q: "A swing high is…", options: ["A peak with lower highs on both sides", "Any green candle", "The highest volume day"], answer: 0, explain: "It is a peak: price went up, stopped and fell back." },
    { q: "A stop for a long trade often goes…", options: ["Just below a swing low", "At a swing high", "Anywhere"], answer: 0, explain: "Below the swing low is where the buying idea is proven wrong." },
    { q: "Peaks and dips normally…", options: ["Alternate", "Never alternate", "Are always equal"], answer: 0, explain: "Price swings up and down, so highs and lows alternate." },
    { q: "Which should you mark on a chart?", options: ["Every tiny wiggle", "Only the clear, standout swings", "Only candles with long wicks"], answer: 1, explain: "Marking tiny wiggles creates noise. Keep to the clear swings." }
  ],
  rule: "Mark only the swings that stand out; put stops where swings fail."
};

/* ================= DAY 12 ================= */
BOOK.days[12] = {
  title: "Higher High and Higher Low",
  time: "45–60 min",
  learn: [
    "Spot a Higher High (HH) and a Higher Low (HL) on a chart",
    "Say why HH + HL means buyers are in control",
    "Tell an uptrend from a range in under ten seconds"
  ],
  why: "Every swing trade starts with one question: what is the trend? If you can read HH and HL, you can read most uptrends without any indicator.",
  see: { v: { chart: "uptrend-simple", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look at the peaks and the dips. Do not read the labels yet." },
  ask: {
    q: "What is happening on this chart?",
    options: ["Uptrend", "Downtrend", "Sideways range"],
    answer: 0,
    explain: "Uptrend. Each peak is higher than the one before. Each dip is also higher than the one before. Buyers are winning the fight."
  },
  explain: [
    "A **swing high** is a peak. A **swing low** is a dip.",
    "If each new peak is higher, that is a **Higher High (HH)**. If each new dip is higher, that is a **Higher Low (HL)**.",
    "HH + HL together = an uptrend. Buyers pay more each time.",
    "The uptrend is intact while the last higher low holds. If price closes below it, the trend is in question."
  ],
  terms: [{ t: "Higher Low", d: "A dip that stays above the previous dip." }, { t: "Higher High", d: "A peak that rises above the previous peak." }],
  ex1: {
    title: "Clean uptrend",
    v: { chart: "uptrend-hh-hl" },
    text: "Hypothetical Example. Price makes HH after HH. Every pullback stops above the last dip. This is a clean uptrend.",
    points: ["✓ Three higher highs", "✓ Two higher lows", "✓ Pullbacks are shallow"]
  },
  ex2: {
    title: "Trade plan inside an uptrend",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 } },
    text: "Hypothetical Example. The stop sits just below the last higher low (₹950). If price falls below it, the uptrend idea is wrong. Risk is ₹50 a share. Reward is ₹100 a share. That is 1:2.",
    points: ["Risk ₹50/share", "Reward ₹100/share", "Risk/Reward 1:2"]
  },
  bad: {
    title: "Looks like an uptrend, but is not",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. Price goes up and down but never makes a clear HH or HL. Do not call this an uptrend. There is nothing to trade here.",
    points: ["✕ No pattern of higher peaks", "✕ Dips are random"]
  },
  failed: {
    title: "An uptrend that ended",
    v: { chart: "dow-reversal" },
    text: "Hypothetical Example. The trend was real. Then the last high was lower, and price broke the last higher low. A trader with a stop below that low lost 1R and accepted it. The idea was wrong, and the stop did its job.",
    points: ["Lower high = warning", "Break of last HL = trend is in question"]
  },
  challenge: {
    v: { chart: "challenge-hh-hl", ans: true },
    q: "Find the Higher Highs and Higher Lows. What is the trend?",
    steps: ["Circle each peak.", "Circle each dip.", "Is each one higher than the last?"],
    answer: "Three higher highs and two higher lows. The trend is UP."
  },
  practice: {
    task: "Open any daily chart you like. Mark five swing highs and five swing lows with a pen or a screenshot tool. Write HH, HL, LH or LL next to each. Then write one word: Up, Down or Sideways.",
    steps: ["Pick 3 charts", "Mark swings", "Label each", "Write the trend"],
    answer: "Check yourself: if most highs are HH and most lows are HL, the answer is Up. If most are LH and LL, it is Down. If neither pattern is clear, write Sideways and skip it."
  },
  quiz: [
    { q: "Which pair means an uptrend?", options: ["LH and LL", "HH and HL", "HH and LL"], answer: 1, explain: "Higher highs together with higher lows show buyers in control." },
    { q: "Price makes a new high but then falls below the last higher low. What does this suggest?", options: ["Trend is stronger", "Nothing", "The uptrend is in question"], answer: 2, explain: "Breaking the last higher low means the pattern of HL is broken." },
    { q: "A Higher Low is…", options: ["A peak above the last peak", "A dip above the last dip", "Any red candle"], answer: 1, explain: "A higher low is a swing low that sits above the previous swing low." }
  ],
  rule: "No higher highs and higher lows, no uptrend trade."
};

/* ================= DAY 13 ================= */
BOOK.days[13] = {
  title: "Lower High and Lower Low",
  time: "45–60 min",
  learn: [
    "Spot a Lower High (LH) and a Lower Low (LL)",
    "Say what LH + LL means about who is in control",
    "Know why a long-only trader waits during a downtrend",
    "Tell a downtrend from a range"
  ],
  why: "Half of all charts are in downtrends or ranges. If you cannot see a downtrend, you will keep buying 'cheap' stocks that keep falling. Knowing when NOT to buy saves more money than any clever entry.",
  see: { v: { chart: "downtrend-simple", lab: false }, cap: "Hypothetical Example — XYZ Ltd. daily chart. Look at the peaks and dips. Which way are they moving?" },
  ask: {
    q: "What is happening on this chart?",
    options: ["Sideways range", "Uptrend", "Downtrend"],
    answer: 2,
    explain: "Downtrend. Each peak is lower than the one before, and each dip is lower than the one before. Sellers are in control."
  },
  explain: [
    "A **Lower High (LH)** is a peak below the previous peak. A **Lower Low (LL)** is a dip below the previous dip.",
    "LH + LL together mean a **downtrend**. Sellers accept lower prices each time.",
    "This book teaches cash-equity long trades first. In a downtrend, the best action for a beginner is usually to **wait**.",
    "A downtrend is intact while the last lower high holds. A close above it puts the trend in question."
  ],
  terms: [{ t: "Lower High", d: "A peak below the previous peak." }, { t: "Lower Low", d: "A dip below the previous dip." }],
  ex1: {
    title: "A clean downtrend",
    v: { chart: "downtrend-lh-ll" },
    text: "Hypothetical Example. XYZ Ltd. makes LH after LH and LL after LL. Bounces are weak and short. Sellers sell every rally.",
    points: ["✓ Two lower highs", "✓ Three lower lows", "✓ Rallies fade quickly"]
  },
  ex2: {
    title: "Three trend types compared",
    v: { table: { head: ["Trend", "Highs", "Lows", "A long-only trader…"], rows: [
      ["Uptrend", "Higher (HH)", "Higher (HL)", "Looks for entries"],
      ["Downtrend", "Lower (LH)", "Lower (LL)", "Waits"],
      ["Sideways range", "About equal", "About equal", "Waits for an edge or a breakout"]
    ] }, cap: "The three states of every chart." },
    text: "Hypothetical Example. Use this table on every chart. Name the state in ten seconds. Only one of the three states gives a long-only trader a clear green light.",
    points: ["✓ Name the trend first", "✓ Then decide what to do"]
  },
  bad: {
    title: "Catching a falling knife",
    v: { chart: "s-sr-knife" },
    text: "Hypothetical Example. XYZ Ltd. is in a strong downtrend and drops into a support zone. A beginner buys because 'it looks cheap'. Support breaks and price keeps falling. Falling stocks can keep falling for a long time.",
    points: ["✕ Buying only because it is cheap", "✕ Ignoring LH and LL", "✓ Better: wait for the trend to change"]
  },
  failed: {
    title: "A bounce that failed",
    v: { chart: "pullback-fail" },
    text: "Hypothetical Example. A stock bounced from a low and made a lower high, then a lower low. A trader bought the bounce with a stop below the bounce low. The next fall hit that stop for −1R. The idea (a bounce) was reasonable. The bigger downtrend was stronger.",
    points: ["✓ Stop used", "✓ Loss limited", "The bigger trend usually wins"]
  },
  challenge: {
    v: { chart: "challenge-lh-ll", ans: true },
    q: "Find the Lower Highs and Lower Lows. Is a long-only trader happy here?",
    steps: ["Circle each peak.", "Circle each dip.", "Is each lower than the last?"],
    answer: "The markers show two lower highs and three lower lows. The trend is DOWN. A long-only trader waits and does not buy this chart."
  },
  practice: {
    task: "Find three charts today: one uptrend, one downtrend and one range. Screenshot each and mark the swings. For the downtrend, write down the price where it would stop being a downtrend (the last lower high).",
    steps: ["Find 3 charts", "Mark swings", "Label trend", "Write the 'trend changes if…' price"],
    answer: "For a downtrend, the 'trend changes if' price is the most recent lower high: a close above it means the pattern of lower highs is broken. For the uptrend it is the last higher low. For the range it is the top and bottom of the range."
  },
  quiz: [
    { q: "LH and LL together mean…", options: ["Uptrend", "Downtrend", "Range"], answer: 1, explain: "Lower highs and lower lows show sellers in control." },
    { q: "In a downtrend, a long-only beginner should usually…", options: ["Buy more", "Wait", "Borrow money"], answer: 1, explain: "Waiting avoids fighting the trend. Buying a falling stock because it is 'cheap' is risky." },
    { q: "A Lower High is…", options: ["A peak below the previous peak", "A dip above the previous dip", "A candle with a long wick"], answer: 0, explain: "A lower high is a peak that stops below the previous peak." },
    { q: "A downtrend is in question when price…", options: ["Closes above the last lower high", "Touches support", "Gets a hammer"], answer: 0, explain: "A close above the last lower high breaks the pattern of lower highs." }
  ],
  rule: "In a downtrend, the best trade is often no trade."
};

/* ================= DAY 14 ================= */
BOOK.days[14] = {
  title: "Range and Consolidation",
  time: "45–60 min",
  learn: [
    "Recognise a sideways range",
    "Tell a healthy base from random choppy movement",
    "Find the top and bottom of a range",
    "Know why ranges often come before big moves"
  ],
  why: "Most stocks spend a lot of time moving sideways. A tidy range can be the starting point of a good trade. A messy range is a place to stay away. You must learn to tell them apart.",
  see: { v: { chart: "range-simple", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look at the highs and lows. Are they climbing, falling, or staying about equal?" },
  ask: {
    q: "What is price doing on this chart?",
    options: ["Making higher highs", "Making lower lows", "Moving sideways between a top and a bottom"],
    answer: 2,
    explain: "The peaks stay near the same level and the dips stay near the same level. Price is moving sideways in a range, also called consolidation."
  },
  explain: [
    "A **range** is sideways movement between a top (resistance) and a bottom (support).",
    "**Consolidation** is price pausing in a tight area before its next move. A healthy base is tidy: clear top, clear bottom and calm candles.",
    "A **choppy** chart has no clear top or bottom. Candles are large and random. That is noise, not a base.",
    "A range ends when price closes outside it. The direction is not known in advance. Wait for the break and plan the stop."
  ],
  terms: [{ t: "Consolidation", d: "A pause in price where it moves sideways in a tight area." }, { t: "Range", d: "A sideways area between a clear top and a clear bottom." }],
  ex1: {
    title: "A healthy base",
    v: { chart: "range-base" },
    text: "Hypothetical Example. ABC Ltd. bounces between about ₹103 and ₹112 for many days. The top and the bottom are clear. Candles are small. Traders watch for a close above the top.",
    points: ["✓ Clear top", "✓ Clear bottom", "✓ Calm, tidy candles"]
  },
  ex2: {
    title: "A sideways channel",
    v: { chart: "channel-side" },
    text: "Hypothetical Example. Price moves between a flat bottom and a flat top again and again. A long-only trader may look at the bottom edge only if there is a clear stop below it. Mid-range entries have no edge.",
    points: ["✓ Bottom = possible entry area", "✕ Middle = no edge", "✓ Top = possible exit area"]
  },
  bad: {
    title: "Choppy and random",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. XYZ Ltd. swings up and down with big, random candles. There is no clear top or bottom, so there is no clear stop. Skip it.",
    points: ["✕ No clear levels", "✕ Large random candles", "✓ Skip and look elsewhere"]
  },
  failed: {
    title: "A breakout from a range that failed",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. ABC Ltd. closed above the top of its range. A trader bought at once with a stop just below the range top. Within two days price closed back inside the range and hit the stop: −1R. The base was tidy. The breakout still failed.",
    points: ["✓ Base was tidy", "✓ Stop was planned", "✕ Breakout still failed — accepted as −1R"]
  },
  challenge: {
    v: { chart: "challenge-resistance", ans: true },
    q: "Price keeps coming back to the same ceiling. Find it. Roughly what price area is it?",
    steps: ["Find the peaks.", "Draw a zone across them."],
    answer: "The answer shows a resistance zone near ₹118–123. Price was rejected there three times. The top of a range works the same way."
  },
  takeskip: {
    v: { chart: "range-choppy", lab: false },
    facts: { Market: "NIFTY 50 is sideways", Trend: "Large random swings; no clear top or bottom", Setup: "Buy because 'it is cheap in the range'", Entry: "Now", Stop: "Cannot decide where", Exit: "Cannot decide where", "Risk/Reward": "Unknown" },
    answer: "skip",
    explain: "Skip. Without a clear top and bottom you cannot place a sensible stop or a target. A messy range is not a base."
  },
  practice: {
    task: "Find two charts of liquid stocks: one tidy range and one messy, choppy chart. For each, write the top and bottom prices (or write 'no clear levels'). Decide: healthy base or noise?",
    steps: ["Find a tidy range", "Find a choppy chart", "Mark top and bottom", "Write base or noise"],
    answer: "For the tidy range you should be able to write two prices that price touched several times, such as 'bottom about ₹103, top about ₹112'. For the choppy chart you should write 'no clear levels'. If you cannot write two prices, it is noise."
  },
  quiz: [
    { q: "A healthy base has…", options: ["A clear top and bottom", "Random giant candles", "No volume"], answer: 0, explain: "A tidy base has levels you can see and calm candles." },
    { q: "Where does a long-only range trader have the best risk/reward?", options: ["Near the bottom, with a stop below it", "In the middle", "Anywhere"], answer: 0, explain: "Near the bottom the stop is close and the target (the top) is far. In the middle, stop and target are both far." },
    { q: "A range ends when…", options: ["Price closes outside it", "A candle is red", "Volume is low"], answer: 0, explain: "A close outside the top or bottom is a break. Direction is not known before." },
    { q: "Why can a choppy chart be dangerous?", options: ["No clear stop or target", "It always rises", "It is cheap"], answer: 0, explain: "Without clear levels you cannot define invalidation." }
  ],
  rule: "Trade tidy ranges at their edges; skip the messy ones."
};

/* ================= DAY 15 ================= */
BOOK.days[15] = {
  title: "Foundation Assessment",
  time: "60–90 min",
  learn: [
    "Read ten charts without any indicators",
    "Name the trend in under ten seconds",
    "Find support and resistance on a plain chart",
    "Decide Take or Skip using only what you learned in Phase 1"
  ],
  why: "You finished Phase 1. This assessment shows how well you can read a chart with no helpers. If you score well, you are ready for price action in Phase 2. If not, you know what to review.",
  see: { v: { chart: "dow-trend", lab: false }, cap: "Hypothetical Example — ABC Ltd. A bigger move with pauses along the way. Look at the whole picture." },
  ask: {
    q: "What is the main direction of this chart, ignoring the small pauses?",
    options: ["Up", "Down", "Sideways"],
    answer: 0,
    explain: "The peaks and dips climb overall, so the main direction is up. The small pauses are pullbacks inside the trend."
  },
  explain: [
    "Phase 1 gave you five skills: reading a chart, reading a candle, finding swings, naming the trend and spotting ranges.",
    "In this assessment, use all five. Look at the chart. Find the swings. Name the trend. Then answer.",
    "If an answer surprises you, read the explanation and find the lesson to review."
  ],
  ex1: {
    title: "Uptrend: HH and HL",
    v: { chart: "uptrend-hh-hl" },
    text: "Hypothetical Example. Higher highs and higher lows. Skill used: naming the trend (Days 11–12).",
    points: ["✓ HH and HL", "✓ Buyers in control"]
  },
  ex2: {
    title: "Downtrend: LH and LL",
    v: { chart: "downtrend-lh-ll" },
    text: "Hypothetical Example. Lower highs and lower lows. Skill used: naming the trend (Day 13). A long-only trader waits.",
    points: ["✓ LH and LL", "✓ Sellers in control"]
  },
  bad: {
    title: "Messy chart, no read",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. No clear structure at all. The right answer for a chart like this is to skip it, not to force a view.",
    points: ["✕ No structure", "✓ Skip is a valid answer"]
  },
  failed: {
    title: "A trend that ended",
    v: { chart: "dow-reversal" },
    text: "Hypothetical Example. An uptrend stalled with a lower high and then broke the last higher low. The trader with a stop below that low lost 1R and moved on. Trends end. A stop makes that survivable.",
    points: ["✓ Lower high warning", "✓ Stop under the last HL"]
  },
  challenge: {
    v: { chart: "challenge-hh-hl", ans: true },
    q: "Mark the HH and HL and name the trend, as fast as you can.",
    steps: ["Peaks first", "Dips second", "Trend third"],
    answer: "Three higher highs, two higher lows. The trend is up."
  },
  takeskip: {
    v: { chart: "downtrend-lh-ll", lab: false },
    facts: { Market: "NIFTY 50 is falling", Trend: "Lower highs and lower lows", Setup: "Buy because the price looks cheap", Entry: "Now", Stop: "Not planned", Exit: "Hope", "Risk/Reward": "Unknown" },
    answer: "skip",
    explain: "Skip. A downtrend with no stop and no plan is not a trade. 'Cheap' is not a reason."
  },
  identify: [
    { v: { chart: "uptrend-simple", lab: false }, q: "Chart 1: What is the trend?", options: ["Up", "Down", "Sideways"], answer: 0, explain: "Higher highs and higher lows: uptrend." },
    { v: { chart: "downtrend-simple", lab: false }, q: "Chart 2: What is the trend?", options: ["Sideways", "Up", "Down"], answer: 2, explain: "Lower highs and lower lows: downtrend." },
    { v: { chart: "range-simple", lab: false }, q: "Chart 3: What is the trend?", options: ["Up", "Sideways", "Down"], answer: 1, explain: "Highs and lows stay about equal: a range." },
    { v: { chart: "swing-points", lab: false }, q: "Chart 4: How many clear swing LOWS are there?", options: ["2", "3", "5"], answer: 1, explain: "There are three clear swing lows between the three swing highs." },
    { v: { chart: "hammer-support", lab: false }, q: "Chart 5: What is the candle at the bottom, and where is it?", options: ["A shooting star at resistance", "A hammer at support", "A doji in a range"], answer: 1, explain: "A long lower wick with a small body near the top is a hammer. It sits in a support zone after a fall." },
    { v: { chart: "doji-range", lab: false }, q: "Chart 6: The doji in the middle of the range is…", options: ["A strong buy signal", "Mostly noise", "A strong sell signal"], answer: 1, explain: "It sits in the middle of the range, away from the top and the bottom, so it carries little meaning." },
    { v: { chart: "engulfing-poor", lab: false }, q: "Chart 7: Would you trust the bullish engulfing candle in this chart?", options: ["Yes, always", "No, it is in a strong downtrend with no support", "Only on Mondays"], answer: 1, explain: "The pattern appears in a strong downtrend with no support. It failed. Context decides." },
    { v: { chart: "challenge-support", lab: false }, q: "Chart 8: Where is the support zone?", options: ["About ₹118–120", "About ₹99–103", "About ₹108–110"], answer: 1, explain: "The dips bottom out around ₹99–103 three times. That is support." },
    { v: { chart: "resistance-rejects", lab: false }, q: "Chart 9: How many times did price get rejected at the top zone?", options: ["3", "2", "5"], answer: 0, explain: "Price was rejected at the top zone three times." },
    { v: { chart: "range-choppy", lab: false }, q: "Chart 10: Is this a healthy base?", options: ["Yes", "No — random swings, no clear levels", "Cannot say"], answer: 1, explain: "There is no clear top or bottom. It is noise. Skip it." }
  ],
  practice: {
    task: "Score your assessment. Count how many of the ten chart questions you got right. Then write: (1) your best skill, (2) your weakest skill, (3) one lesson from Days 1–14 to read again.",
    steps: ["Count your score", "Name the best skill", "Name the weakest skill", "Pick a lesson to re-read"],
    answer: "9–10 correct: you are ready for Phase 2. 7–8: review the topics you missed, then move on. 6 or less: re-read Days 11–14 first. Note: there is no pass or fail. The assessment is a map, not a verdict."
  },
  quiz: [
    { q: "Which pair means an uptrend?", options: ["HH + HL", "LH + LL", "HH + LL"], answer: 0, explain: "Higher highs with higher lows is an uptrend." },
    { q: "In a clear downtrend, a long-only beginner should usually…", options: ["Wait", "Buy", "Double up"], answer: 0, explain: "Waiting avoids fighting the trend." },
    { q: "A candle's name alone is…", options: ["Enough to trade", "Not a signal without context", "Always right"], answer: 1, explain: "Candle names need context: support, trend and a clear stop." },
    { q: "A tidy base has…", options: ["Clear top and bottom", "Random giant candles", "No levels"], answer: 0, explain: "Clear levels give clear stops and targets." },
    { q: "Which comes first: stock, sector or market?", options: ["Stock", "Market", "Sector"], answer: 1, explain: "Market first, then sector, then stock." }
  ],
  rule: "Name the trend first; if you cannot, skip the chart."
};

/* ================= WEEK 2 CHECKPOINT ================= */
BOOK.checkpoints[2] = {
  week: 2,
  after: 14,
  title: "Week 2 Checkpoint",
  topics: [
    "Day 8 — Hammer, doji and shooting star",
    "Day 9 — Engulfing and morning/evening star",
    "Day 10 — Candlestick context",
    "Day 11 — Swing highs and swing lows",
    "Day 12 — Higher highs and higher lows",
    "Day 13 — Lower highs and lower lows",
    "Day 14 — Range and consolidation"
  ],
  review: [
    { day: 10, why: "Review if you trusted a candle without checking where it sat." },
    { day: 11, why: "Review if you counted tiny wiggles as swings." },
    { day: 12, why: "Review if you could not name an uptrend from HH and HL." },
    { day: 13, why: "Review if you wanted to buy a falling stock because it looked cheap." },
    { day: 14, why: "Review if you could not tell a tidy base from a choppy chart." }
  ],
  quiz: [
    { q: "A doji in the middle of a range suggests…", options: ["Strong buying", "Indecision and little meaning", "A sure sell"], answer: 1, explain: "Open and close are almost equal and it is far from key levels, so it is mostly noise." },
    { q: "Which context makes a hammer more meaningful?", options: ["Strong downtrend with no support", "Support zone after a pullback", "Middle of a range"], answer: 1, explain: "A support zone gives buyers a reason to step in." },
    { q: "What does HH + HL tell you?", options: ["Sellers control the chart", "Buyers control the chart", "The chart is a range"], answer: 1, explain: "Higher highs and higher lows show buyers paying more each time." },
    { q: "A long-only beginner sees LH and LL. A good response is to…", options: ["Wait", "Buy more", "Remove the stop"], answer: 0, explain: "A downtrend is not a friendly place for long trades. Waiting avoids fighting the trend." },
    { q: "Which chart is a healthy base?", options: ["Clear top and bottom, calm candles", "Huge random candles", "No pattern at all"], answer: 0, explain: "A tidy base has clear levels and calm candles." }
  ],
  identify: [
    { v: { chart: "hammer-support", lab: false }, q: "Where does the hammer sit?", options: ["In the middle of a range", "At a support zone after a fall", "At resistance after a rise"], answer: 1, explain: "The hammer sits in a support zone after a fall. That is better context than a hammer in a random place." },
    { v: { chart: "uptrend-hh-hl", lab: false }, q: "Which labels fit the peaks and dips?", options: ["LH and LL", "HH and HL", "Equal highs and lows"], answer: 1, explain: "Each peak is higher and each dip is higher: HH and HL, an uptrend." },
    { v: { chart: "range-simple", lab: false }, q: "What state is this chart in?", options: ["Uptrend", "Downtrend", "Range"], answer: 2, explain: "Highs and lows are about equal. It is a range." }
  ],
  takeskip: {
    v: { chart: "s-sr-knife", lab: false },
    facts: { Market: "NIFTY 50 is falling", Trend: "Stock in a fast, strong downtrend", Setup: "Buy because price touched a support zone", Entry: "Now", Stop: "Just below support", Exit: "Unknown", "Risk/Reward": "Unclear" },
    answer: "skip",
    explain: "Skip. A stock falling fast in a strong downtrend often breaks support. The chart shows support failing and the fall continuing. Wait for the trend to change first."
  }
};
