window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ===================== DAY 26 — DOUBLE TOP AND DOUBLE BOTTOM ===================== */
BOOK.days[26] = {
  title: "Double Top and Double Bottom",
  time: "50–70 min",
  learn: [
    "Spot a double top and a double bottom",
    "Find the neckline and say what confirms the pattern",
    "Know where the pattern is invalid",
    "See why some double tops and bottoms fail"
  ],
  why: "These two patterns show where a trend may be running out of strength. A swing trader uses them as a warning, a place to protect profits or a reason to skip a trade.",
  see: { v: { chart: "double-top", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price rose, fell, rose to the same height again, then fell. Do not read the labels yet." },
  ask: {
    q: "Price hit the same high twice and then broke below the dip between them. What does this warn about?",
    options: ["A possible turn down", "A stronger uptrend", "Nothing at all"],
    answer: 0,
    explain: "A possible turn down. Buyers failed twice at the same level and then lost the support in between. That is a double top."
  },
  explain: [
    "A **double top** has two peaks at about the same price with a dip between them. The dip low is the **neckline**.",
    "The pattern is **confirmed** only when price closes below the neckline. Before that it is just two highs.",
    "A **double bottom** is the mirror image. Two lows at about the same price. It is confirmed when price closes above the neckline.",
    "Both patterns can fail. Set the invalid point first: above the tops (double top) or below the bottoms (double bottom)."
  ],
  terms: [
    { t: "Neckline", d: "The level between the two peaks (or two lows) that must break to confirm the pattern." },
    { t: "Invalidation", d: "The price where the idea is proven wrong." }
  ],
  ex1: {
    title: "A confirmed double top",
    v: { chart: "double-top" },
    text: "Hypothetical Example. ABC Ltd. peaked at about ₹120 twice. It then closed below the neckline near ₹108. The pattern is confirmed. Long traders should be careful. Above ₹125 the idea is wrong.",
    points: ["✓ Two peaks at the same height", "✓ Neckline break confirms it", "✓ Invalid above the tops"]
  },
  ex2: {
    title: "A confirmed double bottom",
    v: { chart: "double-bottom" },
    text: "Hypothetical Example. XYZ Ltd. fell to about ₹100 twice and held. It then closed above the neckline near ₹112. This is a possible bottom. A long trader could plan a trade with a stop under ₹98.",
    points: ["✓ Two lows at the same level", "✓ Close above the neckline", "✓ Invalid below the bottoms"]
  },
  bad: {
    title: "Calling it too early in a messy chart",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. A beginner sees two similar highs in this messy chart and shouts “double top!” There is no clear structure, no real neckline and no break. Two similar highs are not a pattern.",
    points: ["✕ Called before the neckline broke", "✕ Chart is random", "✕ No invalidation level"]
  },
  failed: {
    title: "A bottom trade that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. A trader bought a double-bottom neckline break at ₹100 with a stop at ₹95 (below the bottoms). Price slid back and the stop hit. The loss was 1R. The pattern was valid. The stop made the loss small.",
    points: ["Entry ₹100, stop ₹95", "Loss = 1R", "Patterns are not promises"]
  },
  challenge: {
    v: { chart: "double-top-failed", ans: true },
    q: "Looks like a double top. Is it confirmed? What happened to the neckline?",
    steps: ["Find the two tops.", "Find the neckline between them.", "Did price close below it?"],
    answer: "It is NOT confirmed. The neckline (about ₹108) held. Price then rose and broke above both tops near ₹120. The pattern failed, which is why you wait for the neckline close and keep an invalidation level."
  },
  takeskip: {
    v: { chart: "double-bottom" },
    facts: {
      Market: "NIFTY 50: sideways",
      Sector: "Neutral",
      Trend: "Downtrend ended; two lows near ₹100",
      Setup: "Double bottom; close above neckline ₹112.5",
      Entry: "₹116",
      Stop: "₹98 (below both bottoms)",
      Exit: "₹125 (pattern height added to the neckline)",
      "Risk/Reward": "Risk ₹18 for ₹9 reward (1:0.5)"
    },
    answer: "skip",
    explain: "Skip. The pattern is valid, but the entry is already ₹3.5 above the neckline. The stop is far (₹18) and the reward is only ₹9. Good pattern, bad risk/reward. Wait for a retest of the neckline or skip."
  },
  practice: {
    task: "Find one double top and one double bottom on any chart. For each, write: price of the two points, neckline price, where it confirmed, and where the idea becomes invalid.",
    steps: ["Find the two peaks or two lows", "Mark the neckline", "Find the confirming close", "Write the invalidation price"],
    answer: "Your notes should include four prices for each pattern. If price never closed beyond the neckline, write “not confirmed”. If you cannot find clean examples, that is normal: they are not very common."
  },
  quiz: [
    { q: "What confirms a double top?", options: ["The second peak", "A close below the neckline", "A big green candle"], answer: 1, explain: "Without a neckline break it is just two highs. The close below the neckline confirms the pattern." },
    { q: "Where is a double top invalid?", options: ["Above both tops", "At the neckline", "Below both tops"], answer: 0, explain: "If price closes above both tops, buyers won. The pattern failed." },
    { q: "A double bottom is…", options: ["Two lows at about the same price", "Two red candles", "Two gaps"], answer: 0, explain: "It has two lows at a similar level and is confirmed by a close above the neckline." },
    { q: "A valid double bottom shows a long entry far above the neckline with a stop below the bottoms. What is the likely problem?", options: ["Poor risk/reward because the stop is far", "Too much volume", "Not enough candles"], answer: 0, explain: "Entering far from the neckline makes the stop distance large compared with the reward." },
    { q: "Which pattern is a bullish warning for long traders?", options: ["Confirmed double top", "Confirmed double bottom", "Neither"], answer: 0, explain: "A confirmed double top warns that buyers may be losing control. Long traders must be careful." }
  ],
  rule: "A pattern is only a pattern after the neckline closes; know where it is wrong before you act."
};

/* ===================== DAY 27 — HEAD AND SHOULDERS ===================== */
BOOK.days[27] = {
  title: "Head and Shoulders",
  time: "50–70 min",
  learn: [
    "Name the left shoulder, head, right shoulder and neckline",
    "Say what the pattern is trying to show",
    "Know why it is not a sure sign",
    "See how it can fail"
  ],
  why: "Head and shoulders is the best-known reversal pattern. It teaches how buyers slowly run out of strength. You will not trade it often, but you should recognise it and avoid buying into it.",
  see: { v: { chart: "head-shoulders", lab: false }, cap: "Hypothetical Example — ABC Ltd. Three peaks, with the middle one highest. Do not read the labels yet." },
  ask: {
    q: "Which peak is the “head”?",
    options: ["The first peak", "The middle and highest peak", "The last peak"],
    answer: 1,
    explain: "The middle one. The head is the highest peak. The two smaller peaks on each side are the shoulders."
  },
  explain: [
    "A **head and shoulders** top has three peaks. The middle peak (head) is the highest. The two side peaks (shoulders) are lower.",
    "The **neckline** joins the lows between the peaks. A close below it confirms the pattern.",
    "What does it show? Buyers pushed higher once (the head) and then could not repeat it (right shoulder). Their strength is fading.",
    "It is not certain. It can fail. A swing trader uses it as a warning: avoid new longs and protect profits."
  ],
  terms: [{ t: "Neckline", d: "The line joining the lows between the shoulders and the head." }],
  ex1: {
    title: "A confirmed head and shoulders",
    v: { chart: "head-shoulders" },
    text: "Hypothetical Example. ABC Ltd. made a left shoulder (₹112), a higher head (₹124) and a lower right shoulder (₹113). Price then closed below the neckline near ₹104 and kept falling.",
    points: ["✓ Head is the highest peak", "✓ Right shoulder is lower than the head", "✓ Close below neckline = confirmation"]
  },
  ex2: {
    title: "What each part tells you",
    v: {
      table: {
        head: ["Part", "What happened", "Message"],
        rows: [
          ["Left shoulder", "Uptrend makes a new high, then dips", "Trend still looks fine"],
          ["Head", "A higher high, then a bigger dip", "Last push of the buyers"],
          ["Right shoulder", "Rally fails below the head", "Buyers are weaker"],
          ["Neckline break", "Close below the line", "Pattern confirmed, risk rises"]
        ]
      },
      cap: "Hypothetical Example. Read the pattern as a story of fading strength."
    },
    text: "Hypothetical Example. The pattern is a story of three attempts. The first shows strength. The second shows the last strength. The third shows weakness. The neckline break is the proof.",
    points: ["Pattern = story of fading buyers", "Neckline is the line in the sand"]
  },
  bad: {
    title: "Seeing the pattern in random bumps",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. A beginner finds a “head and shoulders” in this messy chart. The peaks are uneven, there is no earlier uptrend and the neckline moves. Without a trend to reverse, the pattern has no meaning.",
    points: ["✕ No earlier uptrend", "✕ Peaks are random", "✕ Neckline is forced"]
  },
  failed: {
    title: "A bounce trade that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. A trader saw the right shoulder form, bought a bounce at ₹100 near the neckline and set the stop at ₹95. The neckline broke and the stop hit for −1R. The trade fought the pattern. The loss was small because the stop was honoured.",
    points: ["Bought against a warning pattern", "Stop limited the loss", "Better: skip until structure improves"]
  },
  challenge: {
    v: { chart: "hs-failed", ans: true },
    q: "This chart looks like a head and shoulders. What happened at the neckline? Did the pattern work?",
    steps: ["Find the head and the right shoulder.", "Draw the neckline.", "What did price do after the right shoulder?"],
    answer: "The pattern failed. After the right shoulder, price held the neckline (near ₹104), turned up and made new highs above the head. A close below the neckline never came, so the pattern was never confirmed."
  },
  takeskip: {
    v: { chart: "head-shoulders" },
    facts: {
      Market: "NIFTY 50: weak",
      Sector: "Weak",
      Trend: "Uptrend ended; head and shoulders formed",
      Setup: "Close below the neckline near ₹104",
      Entry: "No long entry (bearish pattern)",
      Stop: "Not applicable",
      Exit: "Not applicable",
      "Risk/Reward": "Not applicable for long-only"
    },
    answer: "skip",
    explain: "Skip. A confirmed head and shoulders is a bearish pattern. A long-only swing trader has no valid long entry here. The right action is to wait for a new base and a new uptrend structure."
  },
  practice: {
    task: "Search charts for a head and shoulders. Mark the three peaks and the neckline. Then check what happened after the neckline broke. Also find a chart where it looked like one but failed.",
    steps: ["Find one that worked", "Mark the parts", "Find one that failed", "Write why they differed"],
    answer: "Notice how the failed version has a clear price recovery above the head. Differences often include volume, market direction and whether the neckline actually closed. Never assume a pattern is certain."
  },
  quiz: [
    { q: "In a head and shoulders top, which peak is highest?", options: ["Left shoulder", "Head", "Right shoulder"], answer: 1, explain: "The head is the middle and highest peak." },
    { q: "What confirms the pattern?", options: ["The right shoulder forms", "A close below the neckline", "High volume"], answer: 1, explain: "Only a close below the neckline confirms it." },
    { q: "What does the pattern tell a long-only swing trader?", options: ["Buy more", "Be careful or skip", "Ignore it"], answer: 1, explain: "It signals fading buyers. Long-only traders should be careful or skip." },
    { q: "Price holds the neckline and makes a new high above the head. What happened?", options: ["The pattern failed", "The pattern was confirmed", "A gap filled"], answer: 0, explain: "Price recovered and went higher than the head. The pattern failed." }
  ],
  rule: "A head and shoulders is a warning, not a guarantee: wait for the neckline and respect the failure."
};

/* ===================== DAY 28 — TRIANGLES ===================== */
BOOK.days[28] = {
  title: "Triangles",
  time: "50–70 min",
  learn: [
    "Tell ascending, descending and symmetrical triangles apart",
    "See how price squeezes before a break",
    "Know why direction is not guaranteed",
    "Set stop and target from the pattern"
  ],
  why: "A triangle shows price getting tighter. The tighter it gets, the bigger the next move may be. But it can break either way, so you must wait for the break.",
  see: { v: { chart: "triangle-asc", lab: false }, cap: "Hypothetical Example — ABC Ltd. The tops are flat. The bottoms are rising. Do not read the labels yet." },
  ask: {
    q: "The tops are flat and the bottoms keep rising. What shape is this?",
    options: ["Ascending triangle", "Descending triangle", "Symmetrical triangle"],
    answer: 0,
    explain: "An ascending triangle. The flat top is resistance. The rising lows show buyers stepping in earlier each time."
  },
  explain: [
    "A **triangle** is a squeeze. The swings get smaller as price runs out of room.",
    "**Ascending:** flat top, rising lows. Buyers press up against a ceiling.",
    "**Descending:** flat bottom, falling highs. Sellers press down on a floor.",
    "**Symmetrical:** falling highs and rising lows. No side is winning. Wait for the break and do not guess."
  ],
  terms: [{ t: "Triangle", d: "A pattern where price swings get smaller between two converging lines." }],
  ex1: {
    title: "Ascending triangle with breakout",
    v: { chart: "triangle-asc" },
    text: "Hypothetical Example. ABC Ltd. hit ₹120 four times. Each dip was higher. On the next push it closed at about ₹128 on high volume. That is a breakout from the flat top.",
    points: ["✓ Flat resistance", "✓ Higher lows", "✓ Breakout on volume"]
  },
  ex2: {
    title: "Descending triangle with breakdown",
    v: { chart: "triangle-desc" },
    text: "Hypothetical Example. XYZ Ltd. kept making lower highs against a flat floor near ₹119. Then it closed below the floor on volume. Long traders should avoid it.",
    points: ["✓ Flat support", "✓ Lower highs", "✓ Breakdown on volume"]
  },
  bad: {
    title: "Guessing the direction early",
    v: {
      table: {
        head: ["Action", "Risk", "Better way"],
        rows: [
          ["Buy inside a symmetrical triangle", "Price may break down", "Wait for a close beyond a line"],
          ["Short the top line", "Price may break up", "Wait for a close beyond a line"],
          ["Ignore volume", "Break may be fake", "Look for volume on the break"]
        ]
      },
      cap: "Hypothetical Example. Anticipating the break feels clever. It is just a guess."
    },
    text: "Hypothetical Example. A beginner buys PQR Ltd. in the middle of a triangle, hoping for a break up. Price breaks down and the loss is larger than planned. Wait for the break, then trade it.",
    points: ["✕ Guessing direction", "✕ Entry far from invalidation", "✓ Wait for a close beyond a line"]
  },
  failed: {
    title: "A triangle breakout that failed",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. The trader bought a breakout above the top of a triangle with a stop just inside the pattern. The break failed and price closed back inside. The stop hit for −1R. A clean pattern still failed.",
    points: ["Entry after a close above the line ✓", "Stop back inside the pattern ✓", "Loss limited to 1R ✓"]
  },
  challenge: {
    v: { chart: "triangle-sym", ans: true },
    q: "Which kind of triangle is this? Where is the breakout?",
    steps: ["Are the highs falling?", "Are the lows rising?", "Which line did price leave first?"],
    answer: "A symmetrical triangle: the highs fall and the lows rise. Price broke up through the top line around the 31st candle. In this chart the break was up, but before the break nobody could know."
  },
  takeskip: {
    v: { chart: "triangle-asc" },
    facts: {
      Market: "NIFTY 50: uptrend",
      Sector: "Neutral",
      Trend: "Ascending triangle below ₹121",
      Setup: "Close above resistance on volume",
      Entry: "₹128 (already ₹7 above the line)",
      Stop: "₹114 (below the last higher low)",
      Exit: "₹135 (pattern height added to ₹121)",
      "Risk/Reward": "Risk ₹14 for ₹7 reward (1:0.5)"
    },
    answer: "skip",
    explain: "Skip. The pattern is clean and the breakout is real, but the entry is too far above the line. A ₹14 stop for a ₹7 reward is a poor trade. Wait for a retest or skip."
  },
  practice: {
    task: "Draw one ascending, one descending and one symmetrical triangle from charts or memory. Under each, write which side is flat or sloped, and which side you will wait to see break.",
    steps: ["Sketch three triangles", "Mark the flat side", "Write the break direction you would wait for", "Add the stop idea"],
    answer: "Ascending: flat top, wait for a close above it. Descending: flat bottom, a close below is the warning for longs. Symmetrical: either way, wait for a close beyond one line. Stops sit just inside the pattern."
  },
  quiz: [
    { q: "A flat top with rising lows is…", options: ["Ascending triangle", "Descending triangle", "Symmetrical triangle"], answer: 0, explain: "Flat resistance with rising lows is an ascending triangle." },
    { q: "Which triangle has falling highs and rising lows?", options: ["Ascending", "Descending", "Symmetrical"], answer: 2, explain: "Both lines converge: highs fall and lows rise." },
    { q: "When should you enter a trade from a symmetrical triangle?", options: ["Inside the triangle", "After a close beyond a line", "Never"], answer: 1, explain: "Wait for a close beyond the line. Guessing the direction early is a gamble." },
    { q: "A breakout from a triangle is already far above the line. What is the problem?", options: ["The stop is far, so risk/reward is poor", "Volume is too high", "The pattern is invalid"], answer: 0, explain: "Entering far from the line pushes the stop far away and shrinks the reward." }
  ],
  rule: "Wait for a close beyond the triangle line; do not guess the direction."
};

/* ===================== DAY 29 — FLAGS, PENNANTS AND RECTANGLES ===================== */
BOOK.days[29] = {
  title: "Flags, Pennants, and Rectangles",
  time: "50–70 min",
  learn: [
    "Spot a flag, a pennant and a rectangle",
    "Understand why these are pauses inside a trend",
    "Place a stop under the pause",
    "See what a failed flag looks like"
  ],
  why: "Strong moves often pause before they continue. These pauses give lower-risk entries than chasing the first move. But they can also fail, so the stop matters.",
  see: { v: { chart: "rectangle", lab: false }, cap: "Hypothetical Example — ABC Ltd. A strong rise, then a sideways box. Do not read the labels yet." },
  ask: {
    q: "After a strong rise, price moves sideways in a tight box and then breaks up. What is this?",
    options: ["Rectangle (a pause that continues the trend)", "Double top", "Head and shoulders"],
    answer: 0,
    explain: "A rectangle. It is a pause inside an uptrend. Buyers rest, then push on. It is a continuation pattern."
  },
  explain: [
    "A **continuation pattern** is a pause inside a trend. The trend was up. Price rests. The trend resumes.",
    "A **flag** is a small drift against the trend after a sharp move (the pole). A **pennant** is a small triangle after the pole.",
    "A **rectangle** is a sideways box after a move. All three need a clear trend before them.",
    "The pause is healthy if it is tight and orderly. The stop goes below the pause. If price breaks the other way, the pattern failed."
  ],
  terms: [
    { t: "Pole", d: "The sharp move before a flag or pennant." },
    { t: "Continuation pattern", d: "A pause in a trend that often leads to the trend continuing." }
  ],
  ex1: {
    title: "A bull flag",
    v: { chart: "flag-bull" },
    text: "Hypothetical Example. ABC Ltd. rose from ₹100 to ₹128 (the pole). It then drifted down to ₹118 in a small flag. Price closed above the flag at about ₹126 on higher volume.",
    points: ["✓ Strong pole", "✓ Orderly drift down", "✓ Breakout on volume"]
  },
  ex2: {
    title: "A pennant",
    v: { chart: "pennant" },
    text: "Hypothetical Example. XYZ Ltd. made a sharp rise to ₹130. Price then formed a tiny triangle with smaller swings. It broke upward and continued. The stop sits below the pennant.",
    points: ["✓ Pole first", "✓ Small converging swings", "✓ Break in the trend's direction"]
  },
  bad: {
    title: "Buying the pole at the top",
    v: { chart: "fomo-chase" },
    text: "Hypothetical Example. A beginner sees the sharp rise and buys at the top without waiting for a pause. A big stop would be needed. The pullback that follows is painful. The pause is where good entries live.",
    points: ["✕ No pause, no pattern yet", "✕ Stop would be too far", "✓ Wait for the flag, pennant or rectangle"]
  },
  failed: {
    title: "A flag that broke down",
    v: { chart: "flag-failed" },
    text: "Hypothetical Example. PQR Ltd. rose sharply and then drifted down in a flag. A trader prepared to buy a breakout. Instead, price closed below the flag and kept falling. No trade was taken, or the stop below the flag hit for −1R.",
    points: ["Break below the flag = pattern failed", "Stop under the flag limits loss", "Failure is part of every pattern"]
  },
  challenge: {
    v: { chart: "base-breakout", ans: true },
    q: "Find the trend, the pause (base), the resistance and the breakout candle.",
    steps: ["Where was the uptrend?", "Where did price move sideways?", "Which candle broke the top of the pause?"],
    answer: "The uptrend is the first 14 candles. The base (pause) runs from about candle 15 to 35 just below resistance near ₹125 to ₹128. The breakout candle is about the 36th, on a big volume spike."
  },
  takeskip: {
    v: { chart: "flag-bull" },
    facts: {
      Market: "NIFTY 50: uptrend",
      Sector: "Strong",
      Trend: "Sharp rise ₹100 to ₹128, then a flag to ₹118",
      Setup: "Close above the flag on higher volume",
      Entry: "₹126",
      Stop: "₹116 (below the flag low)",
      Exit: "₹146 (2R; the pole height would allow more)",
      "Risk/Reward": "1:2"
    },
    answer: "take",
    explain: "Take (as a candidate). There is a strong trend, a tight orderly pause, a breakout on volume and 1:2 risk/reward (risk ₹10, reward ₹20). Size so ₹10 a share fits your risk limit. It may still fail."
  },
  practice: {
    task: "Find one flag or pennant on a chart. Measure the pole in rupees. Mark where you would place the stop and where the break would be. Write the risk per share.",
    steps: ["Find a sharp move then a pause", "Measure the pole", "Mark the break level", "Mark the stop below the pause and compute risk"],
    answer: "Risk per share = entry minus the stop below the pause low. For example, entry ₹126 and stop ₹116 gives ₹10. If the stop is very far, the pattern may not be worth trading."
  },
  quiz: [
    { q: "A flag usually forms…", options: ["Before any trend", "After a sharp move (the pole)", "At random"], answer: 1, explain: "A flag needs a pole first. It is a pause after a sharp move." },
    { q: "Where does the stop usually go?", options: ["Above the flag", "Below the pause", "In the middle of the pole"], answer: 1, explain: "If price breaks below the pause, the idea is wrong." },
    { q: "How is a pennant different from a flag?", options: ["It is a small triangle, not a drifting channel", "It has no pole", "It always fails"], answer: 0, explain: "A flag drifts in a small channel. A pennant squeezes into a small triangle." },
    { q: "Price breaks below the flag and keeps falling. What happened?", options: ["Pattern worked", "Pattern failed", "Volume dropped"], answer: 1, explain: "A break the wrong way means the continuation pattern failed." }
  ],
  rule: "Trade the pause, not the chase, and keep the stop below the pause."
};

/* ===================== DAY 30 — PRICE-ACTION ASSESSMENT ===================== */
BOOK.days[30] = {
  title: "Price-Action Assessment",
  time: "60–90 min",
  learn: [
    "Read a chart in the same five steps every time",
    "Name the trend, structure, levels, setup and invalidation",
    "Spot good setups and skip weak ones",
    "Find the topics you still need to review"
  ],
  why: "This is your first big test. You will use the same checklist on many charts. You learn more from mistakes here than from reading more theory.",
  see: { v: { chart: "base-breakout", lab: false }, cap: "Hypothetical Example — ABC Ltd. Use the five steps: trend, structure, levels, setup, invalidation." },
  ask: {
    q: "You meet a new chart. What do you check first?",
    options: ["The trend and structure", "Which candle is biggest", "The latest news"],
    answer: 0,
    explain: "Trend and structure first. They give direction. Levels, setup and invalidation come next."
  },
  explain: [
    "**Step 1 — Trend:** higher highs and higher lows? Lower? Sideways?",
    "**Step 2 — Structure:** where are the swing highs and lows? Is the structure clean?",
    "**Step 3 — Levels:** where are support and resistance zones?",
    "**Step 4 — Setup:** is there a rules-based setup (breakout, pullback, retest)?",
    "**Step 5 — Invalidation:** where is the idea wrong? If you cannot say, skip."
  ],
  ex1: {
    title: "Worked analysis: role reversal",
    v: { chart: "role-reversal-up" },
    text: "Hypothetical Example. Trend: up. Structure: higher highs. Levels: ₹110 was resistance and is now support. Setup: retest of the old level. Invalidation: a close below ₹108. Verdict: valid candidate if reward is at least 1:2.",
    points: ["Trend ✓", "Level ✓", "Setup ✓", "Invalidation ₹108 ✓"]
  },
  ex2: {
    title: "Worked analysis: double top",
    v: { chart: "double-top" },
    text: "Hypothetical Example. Trend: up, then stalled. Structure: two equal highs near ₹120. Levels: neckline near ₹108. Setup: none for a long. Invalidation: close above ₹125. Verdict: skip long trades.",
    points: ["Trend stalled", "Pattern warns", "Skip for long-only"]
  },
  bad: {
    title: "No structure, no trade",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. Trend: unclear. Structure: random. Levels: none. Setup: none. Invalidation: cannot say. When two or more steps fail, the answer is SKIP.",
    points: ["✕ No trend", "✕ No levels", "✕ No invalidation"]
  },
  failed: {
    title: "A valid setup that still lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. All five steps were fine: uptrend, clean base, clear resistance, breakout, invalidation at ₹116. Price reversed and the stop hit for −1R. Process was right. The result was a loss. That is trading.",
    points: ["Process ✓", "Result: −1R", "One loss does not change the rules"]
  },
  challenge: {
    v: { chart: "triangle-desc", ans: true },
    q: "Run the five steps. What pattern is this? Would a long-only trader take it?",
    steps: ["Trend?", "Flat or sloped sides?", "What happened at the floor?"],
    answer: "A descending triangle: flat support near ₹119 and lower highs. Price broke below the floor around the 30th candle on volume. Trend is down, there is no long setup and the idea for longs is invalid. Skip."
  },
  takeskip: {
    v: { chart: "breakout-retest-good" },
    facts: {
      Market: "NIFTY 50: uptrend",
      Sector: "Neutral",
      Trend: "Uptrend; old resistance ₹117 to ₹120 now support",
      Setup: "Retest held; entry on the next rising candle",
      Entry: "₹128",
      Stop: "₹115.5 (below the zone)",
      Exit: "₹140",
      "Risk/Reward": "Risk ₹12.5 for ₹12 reward (about 1:1)"
    },
    answer: "skip",
    explain: "Skip. The structure is good, but the entry is far above the zone. Risk ₹12.5 for ₹12 reward is only about 1:1. A better entry is nearer the zone, or wait for the next pullback."
  },
  identify: [
    { v: { chart: "uptrend-simple" }, q: "What is the trend?", options: ["Down", "Sideways", "Up"], answer: 2, explain: "The peaks and dips are both rising. It is an uptrend." },
    { v: { chart: "downtrend-simple" }, q: "What is the trend?", options: ["Down", "Up", "Sideways"], answer: 0, explain: "Each high and each low is lower than the one before. It is a downtrend." },
    { v: { chart: "range-simple" }, q: "What is price doing?", options: ["Trending up", "Moving sideways in a range", "Trending down"], answer: 1, explain: "Highs and lows stay at about the same prices. It is a range." },
    { v: { chart: "resistance-rejects", lab: false }, q: "What does the shaded band at the top represent?", options: ["Support zone", "Resistance zone", "Channel floor"], answer: 1, explain: "Price turned down from this area three times. It is a resistance zone." },
    { v: { chart: "breakout-close", lab: false }, q: "How strong is the breakout on the big candle?", options: ["Weak: only a wick", "Strong: clear close with a volume spike", "Not a breakout"], answer: 1, explain: "The close is well above the zone and volume jumped." },
    { v: { chart: "false-breakout", lab: false }, q: "Price closed above the ceiling, then two days later closed back below it. What is this?", options: ["Role reversal", "False breakout", "Flag"], answer: 1, explain: "The break failed and price returned inside the range. It is a false breakout." },
    { v: { chart: "triangle-asc", lab: false }, q: "What pattern has a flat top and rising lows?", options: ["Ascending triangle", "Head and shoulders", "Channel"], answer: 0, explain: "A flat top with rising lows forms an ascending triangle." },
    { v: { chart: "flag-bull", lab: false }, q: "A sharp rise, a small drift down and then a break up is a…", options: ["Double top", "Bull flag", "Falling channel"], answer: 1, explain: "The sharp rise is the pole and the drift is the flag. It is a continuation pattern." }
  ],
  practice: {
    task: "Pick three stock charts you have not studied before. Run the five steps on each. Write one line per step and end with TAKE or SKIP. Save your notes. They are your baseline.",
    steps: ["Pick 3 new charts", "Write the five steps for each", "Decide TAKE or SKIP", "Mark which step was hardest"],
    answer: "Most beginners find invalidation hardest. If you could not name the invalidation level for a chart, the correct decision was SKIP. Review the lessons for any step you struggled with."
  },
  quiz: [
    { q: "What is the first thing to read on any chart?", options: ["Trend and structure", "News", "Indicator values"], answer: 0, explain: "Trend and structure tell you direction before levels and setups." },
    { q: "If you cannot say where the idea is wrong, what should you do?", options: ["Trade a smaller size", "Skip the trade", "Use a wider stop"], answer: 1, explain: "No invalidation point means no plan. Skip." },
    { q: "A clean pattern has poor risk/reward because entry is far above the level. Decision?", options: ["Take", "Skip or wait", "Double up"], answer: 1, explain: "Poor risk/reward is a valid reason to skip a good-looking pattern." },
    { q: "A valid setup loses money. What is the right conclusion?", options: ["The rules are bad", "One loss is normal; judge many trades", "Never trade again"], answer: 1, explain: "Single results say little. Rules are judged over many trades." },
    { q: "Which step comes last in the five-step read?", options: ["Trend", "Levels", "Invalidation"], answer: 2, explain: "Trend, structure, levels, setup and then invalidation." }
  ],
  rule: "Read every chart the same way: trend, structure, levels, setup, invalidation; if one is missing, skip."
};

/* ===================== WEEK 4 CHECKPOINT (after Day 28) ===================== */
BOOK.checkpoints[4] = {
  week: 4,
  after: 28,
  title: "Week 4 Checkpoint — Trends, Lines and Patterns",
  topics: ["Dow theory basics", "Trendlines", "Trend channels", "Trend plus support/resistance", "Double top and double bottom", "Head and shoulders", "Triangles"],
  review: [
    { day: 22, why: "Review if you were unsure how a trend ends" },
    { day: 23, why: "Review if you drew lines that cut through candles" },
    { day: 24, why: "Review if channel types are mixed up" },
    { day: 26, why: "Review if the neckline idea is unclear" },
    { day: 28, why: "Review if triangle types are mixed up" }
  ],
  quiz: [
    { q: "In Dow theory, how does an uptrend usually end?", options: ["A red candle appears", "A lower high and a break of the last higher low", "Volume drops"], answer: 1, explain: "The structure breaks: a lower high and then a close below the last higher low." },
    { q: "A good trendline has…", options: ["Three or more clean touches", "Two random points", "Many redraws"], answer: 0, explain: "Three touches show price respects the line." },
    { q: "In a rising channel, where do pullback buyers usually look?", options: ["Near the upper line", "Near the lower line", "At the highest high"], answer: 1, explain: "The lower line acts as support in a rising channel." },
    { q: "A double top is confirmed when price…", options: ["Makes the second peak", "Closes below the neckline", "Gaps up"], answer: 1, explain: "The close below the neckline confirms it." },
    { q: "A symmetrical triangle is best traded…", options: ["By guessing the break direction", "After a close beyond one of the lines", "Never"], answer: 1, explain: "Wait for a close beyond a line. Guessing the direction is a gamble." }
  ],
  identify: [
    {
      v: { chart: "trendline-forced", lab: false },
      q: "A line joins two lows on this chart. Is it a useful trendline?",
      options: ["Yes: two touches are enough", "No: price crosses it often and the chart is choppy", "Yes: it slopes up"],
      answer: 1,
      explain: "A forced line crosses many candles and has only two points. It is not useful."
    },
    {
      v: { chart: "double-top", lab: false },
      q: "Which pattern do the two equal peaks and the break below the dip show?",
      options: ["Double top", "Double bottom", "Head and shoulders"],
      answer: 0,
      explain: "Two equal peaks and a close below the neckline between them make a double top."
    },
    {
      v: { chart: "channel-down", lab: false },
      q: "What kind of channel contains price here?",
      options: ["Rising channel", "Falling channel", "Sideways channel"],
      answer: 1,
      explain: "Both lines slope down, so this is a falling channel."
    }
  ],
  takeskip: {
    v: { chart: "triangle-sym" },
    facts: {
      Market: "NIFTY 50: sideways",
      Sector: "Neutral",
      Trend: "Squeezing inside a symmetrical triangle",
      Setup: "Anticipating a break up (no close beyond the line yet)",
      Entry: "₹118 (inside the triangle)",
      Stop: "₹104",
      Exit: "₹130",
      "Risk/Reward": "Risk ₹14 for ₹12 reward (about 1:0.9)"
    },
    answer: "skip",
    explain: "Skip. The break has not happened yet, so direction is a guess. Risk ₹14 for ₹12 is below 1:1. Wait for a close beyond one line, then recalculate the entry, stop and risk/reward."
  }
};
