window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 6 ================= */
BOOK.days[6] = {
  title: "Candlestick Anatomy",
  time: "45–60 min",
  learn: [
    "Name the four prices in a candle: open, high, low, close",
    "Tell a bullish candle from a bearish candle",
    "Point at the body and the wicks",
    "Read what a long body or a long wick suggests"
  ],
  why: "Every chart you will ever study is made of candles. If you can read one candle in five seconds, you can read a whole chart. This lesson is the alphabet of chart reading.",
  see: { v: { chart: "candle-bull", lab: false }, cap: "Hypothetical Example — one day in ABC Ltd. This candle opened at ₹100 and closed at ₹110. Look at its shape." },
  ask: {
    q: "This day opened at ₹100 and closed at ₹110. What kind of candle is it?",
    options: ["Bullish: price closed above the open", "Bearish: price closed below the open", "Cannot tell"],
    answer: 0,
    explain: "The close (₹110) is above the open (₹100). Buyers won the day. That is a bullish candle. The labels you can now see show the open, high, low and close."
  },
  explain: [
    "A candle has four prices: **open**, **high**, **low** and **close** (OHLC).",
    "The thick part is the **body**. It runs from the open to the close. The thin lines are **wicks** (or shadows). They show the high and the low.",
    "In this book a bullish candle has a hollow body with a green outline. A bearish candle has a solid red body. Always read the words too, not only the colour.",
    "A long body means one side was strong all day. A long wick means price went there and came back."
  ],
  terms: [
    { t: "Body", d: "The part of a candle between the open and the close." },
    { t: "Wick", d: "The thin line above or below the body showing the day's high or low." }
  ],
  ex1: {
    title: "A bullish candle",
    v: { chart: "candle-bull" },
    text: "Hypothetical Example. Open ₹100, high ₹112, low ₹96, close ₹110. Price dipped to ₹96, then buyers pushed it up to ₹110. The body is large. Buyers controlled the day.",
    points: ["✓ Close above open", "✓ Body = ₹100 to ₹110", "✓ Small wicks on both sides"]
  },
  ex2: {
    title: "A bearish candle",
    v: { chart: "candle-bear" },
    text: "Hypothetical Example. Open ₹110, high ₹112, low ₹96, close ₹98. Price started high and sellers pushed it down. The close is near the low of the day. Sellers controlled the day.",
    points: ["✓ Close below open", "✓ Body = ₹110 down to ₹98", "✓ Close near the low = weak finish"]
  },
  bad: {
    title: "Judging by colour only",
    v: { chart: "candle-compare" },
    text: "Hypothetical Example. A beginner sees one green and one red candle and thinks 'green good, red bad'. But the real clue is where each candle closed compared to its open and its range. A bullish candle that closes in the lower half of its range after a big rise is not a strong sign.",
    points: ["✕ Reading only the colour", "✓ Read open, close and wick lengths", "✓ Always ask: where did it close in the day's range?"]
  },
  failed: {
    title: "A strong green candle that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. A trader bought the day after a strong bullish candle. The plan was entry ₹100 with a stop at ₹95. The next days faded and the stop was hit: −1R. A big green candle describes one day. It does not promise the next day.",
    points: ["✓ Plan and stop were in place", "✓ Loss was exactly 1R", "A single candle is a clue, not a forecast"]
  },
  challenge: {
    v: { chart: "candle-compare", ans: true },
    q: "Look at the two candles. Which is bullish and which is bearish? Explain using open and close.",
    steps: ["Find the body of each candle.", "Is the close above or below the open?"],
    answer: "The left candle is bullish: its close is above its open. The right candle is bearish: its close is below its open. The answer markers on the chart say the same."
  },
  practice: {
    task: "Draw four candles on paper. (1) Open 50, high 58, low 48, close 56. (2) Open 56, high 57, low 44, close 46. (3) Open 50, high 60, low 50, close 52. (4) Open 50, high 51, low 40, close 50. For each, write bullish or bearish (or doji-like) and one sentence on what it shows.",
    steps: ["Draw wick from low to high", "Draw body from open to close", "Compare close with open", "Write one sentence each"],
    answer: "(1) Bullish; body 50→56, buyers strong. (2) Bearish; body 56→46, sellers strong, close near the low. (3) Bullish but weak: long upper wick (price reached 60, closed at 52) — buyers tried and failed to hold highs. (4) Open and close the same (50): a doji-like candle with a long lower wick — sellers pushed to 40, buyers brought it back to 50."
  },
  quiz: [
    { q: "A candle opened at ₹80 and closed at ₹75. It is…", options: ["Bullish", "Bearish", "Neither"], answer: 1, explain: "The close is below the open, so sellers won the day. That is a bearish candle." },
    { q: "The thin lines above and below the body are called…", options: ["Wicks", "Volume", "Gaps"], answer: 0, explain: "Wicks (shadows) show the day's high and low beyond the open and close." },
    { q: "What does OHLC stand for?", options: ["Open, High, Low, Close", "Order, Hold, Limit, Cancel", "Open, Hold, Long, Close"], answer: 0, explain: "OHLC means open, high, low and close — the four prices in every candle." },
    { q: "A candle with a very long upper wick shows that…", options: ["Price went up but was pushed back down", "Price never moved", "Volume was zero"], answer: 0, explain: "A long upper wick shows buyers took price high, but sellers pushed it back before the close." }
  ],
  rule: "Read every candle as open, high, low, close — not just a colour."
};

/* ================= DAY 7 ================= */
BOOK.days[7] = {
  title: "Week 1 Checkpoint",
  time: "60–75 min",
  learn: [
    "Check what you learned in Days 1–6",
    "Name the main steps of an order and the main order types",
    "Read a candle and a volume bar correctly",
    "Make one Take or Skip decision and explain why"
  ],
  why: "A checkpoint shows what stuck and what did not. Do not worry about the score. Wrong answers tell you exactly which lesson to read again.",
  see: { v: { cards: [
    { t: "Day 1 · Swing trading", d: "Days to weeks. Plan the loss first.", k: "b" },
    { t: "Day 2 · Market basics", d: "Exchange matches buyers and sellers. Trade liquid stocks.", k: "b" },
    { t: "Day 3 · Indices", d: "Market → Sector → Stock.", k: "b" },
    { t: "Day 4 · Orders", d: "Market, limit, stop, stop-limit — and their risks.", k: "b" },
    { t: "Day 5 · Charts", d: "Candles, volume, timeframes.", k: "b" },
    { t: "Day 6 · Candles", d: "Open, high, low, close; body and wicks.", k: "b" }
  ], cap: "Week 1 in six cards." }, cap: "This is everything from Week 1. Read each card. Then answer the question below." },
  ask: {
    q: "Which order of checking is the best before you look at a single stock?",
    options: ["Stock → Market → Sector", "Market → Sector → Stock", "Sector → Stock → Market"],
    answer: 1,
    explain: "Start wide and narrow down: market, then sector, then stock. A good stock chart in a falling market often fails."
  },
  explain: [
    "This checkpoint has three parts: a quiz (5 questions), chart identification (3 questions) and one Take or Skip decision.",
    "Answer from memory first. Then read the explanation, even when you were right.",
    "If you miss a question, the explanation names the topic. Go back to that day and read it again before moving on."
  ],
  ex1: {
    title: "Reading candles together",
    v: { chart: "candle-compare" },
    text: "Hypothetical Example. Left: bullish candle (close above open). Right: bearish candle (close below open). Reading these two correctly is the base of everything to come.",
    points: ["✓ Bullish: close > open", "✓ Bearish: close < open"]
  },
  ex2: {
    title: "A written order plan",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 }, cap: "Hypothetical Example — plan written before the trade." },
    text: "Hypothetical Example. Entry ₹1,000 with a limit order. Stop ₹950. Target ₹1,100. Risk ₹50 a share, reward ₹100 a share, ratio 1:2. Every piece of Week 1 shows up here: an order type, a stop and a reason.",
    points: ["✓ Limit order controls the price", "✓ Stop is planned before entry", "✓ Risk/Reward 1:2"]
  },
  bad: {
    title: "Week 1 mistakes in one picture",
    v: { cards: [
      { t: "No stop", d: "'I will decide later' means loss is not limited.", k: "r" },
      { t: "Market order in a thin stock", d: "You pay far above the last price.", k: "r" },
      { t: "Stock only, no market check", d: "A weak market drags most stocks down.", k: "r" },
      { t: "Reading only the colour of a candle", d: "Ignores where it closed and its wicks.", k: "r" }
    ] },
    text: "Hypothetical Example. A beginner makes all four mistakes in one week: buys a thin stock at market, ignores the index, never sets a stop and calls every green candle 'good'. Each mistake is easy to fix once you can name it.",
    points: ["✕ No stop", "✕ Wrong order type", "✕ No market check", "✕ Colour-only reading"]
  },
  failed: {
    title: "Everything right, still a loss",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader checked the market, used a limit order, wrote a stop at ₹95 and entered at ₹100. Price still fell to the stop. The result was −1R. This is a good trade that lost. Good process does not mean every trade wins.",
    points: ["✓ Process followed", "✓ Loss limited", "✓ Ready for the next idea"]
  },
  challenge: {
    v: { chart: "candle-bear", ans: true },
    q: "Read this candle. Say its open, high, low and close, and whether it is bullish or bearish.",
    steps: ["Which end of the body is the open?", "Where does the lower wick end?"],
    answer: "Open ₹110, high ₹112, low ₹96, close ₹98. The close is below the open, so the candle is bearish. The close is near the low, which shows a weak finish."
  },
  takeskip: {
    v: { chart: "hammer-fail", lab: false },
    facts: { Market: "NIFTY 50 is falling (lower highs, lower lows)", Trend: "The stock is in a strong downtrend with no support nearby", Setup: "One hammer-shaped candle", Entry: "Above the hammer's high", Stop: "Below the hammer's low", Exit: "No clear target", "Risk/Reward": "Unclear" },
    answer: "skip",
    explain: "Skip. The hammer shape alone is not a reason. It appears in a falling market and a strong downtrend, with no support nearby and no clear target. The chart shows the stock kept falling after the hammer."
  },
  identify: [
    { v: { chart: "candle-bull", lab: false }, q: "On this single candle, where is the day's HIGH?", options: ["Near ₹96", "Near ₹100", "Near ₹112"], answer: 2, explain: "The high is the top of the upper wick, near ₹112. The low (₹96) is the bottom of the lower wick. The body runs from the open (₹100) to the close (₹110)." },
    { v: { chart: "chart-anatomy", lab: false }, q: "What does the dashed line in the volume panel show?", options: ["The average volume", "The price at the close", "The stop-loss"], answer: 0, explain: "The dashed line is the average volume. Bars above it are busier-than-normal days." },
    { v: { chart: "candle-compare", lab: false }, q: "Which statement is true for these two candles?", options: ["Both are bullish", "Left is bullish, right is bearish", "Left is bearish, right is bullish"], answer: 1, explain: "On the left the close is above the open (bullish). On the right the close is below the open (bearish)." }
  ],
  practice: {
    task: "Score yourself. After the quiz and the three chart questions, write down the number you got right. For every wrong answer, write the day number to review (Day 1–6) and one sentence you will remember.",
    steps: ["Finish the quiz", "Finish the chart questions", "Write wrong-answer days", "Re-read those days tomorrow"],
    answer: "A good review sheet looks like: 'Score 6/8. Missed order types (Day 4) — remember: limit = price control. Missed volume (Day 5) — remember: tall bar = busy day.' If you got 7 or 8, move on. If you got 5 or fewer, re-read the days you missed before Day 8."
  },
  quiz: [
    { q: "Which order gives you control of the price you pay?", options: ["Market", "Limit", "Stop"], answer: 1, explain: "A limit order fills only at your price or better. This was Day 4." },
    { q: "A stop-loss is placed to…", options: ["Limit the loss when the idea is wrong", "Guarantee a profit", "Buy more shares"], answer: 0, explain: "A stop-loss marks the price where the idea is wrong. It limits loss. It never guarantees profit. Days 1 and 4." },
    { q: "Which index follows 50 large NSE companies?", options: ["SENSEX", "NIFTY 50", "NIFTY IT"], answer: 1, explain: "NIFTY 50 follows 50 large NSE companies. SENSEX follows 30 BSE companies. Day 3." },
    { q: "A candle with open ₹60 and close ₹55 is…", options: ["Bullish", "Bearish", "A gap"], answer: 1, explain: "The close is below the open, so the candle is bearish. Day 6." },
    { q: "Which stock is the better choice for a beginner?", options: ["A liquid stock", "A very thin stock", "Whichever is cheapest"], answer: 0, explain: "Liquid stocks let you exit near the last price. Price per share does not measure value. Day 2." }
  ],
  rule: "Review what you missed, not what you already know."
};

/* ================= DAY 8 ================= */
BOOK.days[8] = {
  title: "Hammer, Doji, and Shooting Star",
  time: "45–60 min",
  learn: [
    "Recognise a hammer, a doji and a shooting star",
    "Say what each one suggests in plain English",
    "Explain why a candle name is NOT an automatic signal",
    "Check context before trusting any candle"
  ],
  why: "These three candles appear everywhere and get over-hyped online. If you know what they really show, you will not buy every hammer you see. Context decides.",
  see: { v: { chart: "hammer-support", lab: false }, cap: "Hypothetical Example — ABC Ltd. fell for several days, then one candle with a long lower wick appeared. Look at that candle." },
  ask: {
    q: "What does the long lower wick of that candle tell you?",
    options: ["Price crashed and stayed at the bottom", "Sellers pushed price down, but buyers pushed it back up", "Nothing at all"],
    answer: 1,
    explain: "Price dropped sharply during the day, but buyers brought it back to close near the top. The long lower wick shows sellers tried and failed. That is the hammer."
  },
  explain: [
    "A **hammer** has a small body near the top and a long lower wick. It often appears after a fall. It shows sellers pushed down and buyers pushed back.",
    "A **doji** has almost no body: open and close are nearly the same. It shows indecision. Neither side won.",
    "A **shooting star** has a small body near the bottom and a long upper wick. It often appears after a rise. It shows buyers pushed up and sellers pushed back.",
    "None of these is a buy or sell signal by itself. Ask: **where** did it appear?"
  ],
  terms: [
    { t: "Hammer", d: "A candle with a small body at the top and a long lower wick." },
    { t: "Doji", d: "A candle where open and close are almost equal." },
    { t: "Shooting star", d: "A candle with a small body at the bottom and a long upper wick." }
  ],
  ex1: {
    title: "Hammer at support",
    v: { chart: "hammer-support" },
    text: "Hypothetical Example. ABC Ltd. fell into a support zone. A hammer formed inside the zone. Buyers had defended that area before. The next candles bounced. The hammer was useful because of WHERE it appeared.",
    points: ["✓ After a fall", "✓ At a support zone", "✓ Followed by buying"]
  },
  ex2: {
    title: "Shooting star at resistance",
    v: { chart: "shooting-star-resistance" },
    text: "Hypothetical Example. ABC Ltd. rose into a resistance zone. A shooting star formed there. Buyers tried to go higher and failed. Price turned down. A long-only trader should not buy here.",
    points: ["✓ After a rise", "✓ At a resistance zone", "✓ Sellers took control next"]
  },
  bad: {
    title: "A hammer in a falling market",
    v: { chart: "hammer-fail" },
    text: "Hypothetical Example. The same hammer shape appears in a strong downtrend with no support nearby. A beginner buys because 'a hammer means reversal'. Price keeps falling. The shape was the same, the context was different.",
    points: ["✕ No support nearby", "✕ Strong downtrend", "✕ Buying only because of the name"]
  },
  failed: {
    title: "A good hammer that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. A hammer formed at a real support zone in a calm market. The trader entered above the hammer's high at ₹100 with a stop below its low at ₹95. The bounce faded and the stop was hit: −1R. The setup was reasonable. It simply did not work this time.",
    points: ["✓ Context was good", "✓ Stop defined by the candle's low", "A good setup can still lose"]
  },
  challenge: {
    v: { chart: "doji-range", ans: true },
    q: "Find the doji. Is it a buy or a sell signal here? Explain using the range.",
    steps: ["Find the candle with almost no body.", "Where is it: near the top, the bottom or the middle?"],
    answer: "The marker shows a doji in the middle of a sideways range. It means indecision, not direction. It is far from both the top and the bottom of the range, so it is not a reliable signal. Skip it."
  },
  takeskip: {
    v: { chart: "shooting-star-resistance", lab: false },
    facts: { Market: "NIFTY 50 is rising but slowing", Trend: "The stock rose fast into a prior high", Setup: "Shooting star at resistance", Entry: "Buy now at the open", Stop: "Not planned", Exit: "Not planned", "Risk/Reward": "Unknown" },
    answer: "skip",
    explain: "Skip. For a long-only trader, a shooting star at resistance is a warning, not an entry. There is no stop, no exit and no known risk/reward. The chart turned down after the candle."
  },
  practice: {
    task: "Open three daily charts of large, liquid companies. Find one hammer-like candle, one doji and one shooting-star-like candle (or the nearest you can find). For each, note: where is it (support, resistance, middle)? What happened in the next three days?",
    steps: ["Scroll back 6 months", "Find each shape", "Mark where it sits", "Write the next three days"],
    answer: "Your notes should show that the same shape worked in some places and failed in others. Hammers near support and shooting stars near resistance more often matched the plan. Hammers or dojis in the middle of nowhere were mostly noise. If you saw both outcomes for the same shape, you learned the lesson: context first."
  },
  quiz: [
    { q: "A doji shows…", options: ["Strong buying", "Indecision", "A guaranteed reversal"], answer: 1, explain: "Open and close are almost equal, so neither side won the day. It shows indecision, not direction." },
    { q: "A hammer has a long…", options: ["Upper wick", "Lower wick", "Body"], answer: 1, explain: "A hammer has a long lower wick. A shooting star has a long upper wick." },
    { q: "A shooting star appears after a rise at resistance. A long-only trader should…", options: ["Buy more", "Be careful and not buy there", "Ignore it"], answer: 1, explain: "It shows buyers failed to hold higher prices at a resistance zone, so buying there is risky." },
    { q: "What matters more than the candle's name?", options: ["Its colour", "Its context (where it appears)", "The broker's app"], answer: 1, explain: "The same candle can work at support and fail in a strong downtrend. Context decides." },
    { q: "True or false: every hammer is a buy signal.", options: ["True", "False"], answer: 1, explain: "False. A hammer needs support, a reasonable trend and a plan with a stop. Without them it is just a shape." }
  ],
  rule: "A candle name is not a signal; the place where it appears is."
};

/* ================= DAY 9 ================= */
BOOK.days[9] = {
  title: "Engulfing and Morning/Evening Star",
  time: "45–60 min",
  learn: [
    "Recognise a bullish engulfing candle",
    "Recognise a morning star and an evening star",
    "Compare valid context, poor context and failure",
    "Use a stop based on the pattern's low"
  ],
  why: "Multi-candle patterns look powerful, so beginners overtrade them. You will learn them with their context so you do not rely on the shape alone.",
  see: { v: { chart: "engulfing-support", lab: false }, cap: "Hypothetical Example — ABC Ltd. after a pullback. Look at the last two candles near the bottom." },
  ask: {
    q: "What did the big green candle do to the small red candle before it?",
    options: ["It covered the whole red candle (engulfed it)", "It was smaller than the red candle", "Nothing happened"],
    answer: 0,
    explain: "The green body is bigger than the red body and covers it completely. That is a bullish engulfing candle: buyers overpowered sellers in one day."
  },
  explain: [
    "A **bullish engulfing** pattern has a small red candle followed by a big green candle whose body covers the red body. Buyers took over.",
    "A **morning star** has three candles: a big red one, a small one (indecision), and a big green one. It is a possible turn upward.",
    "An **evening star** is the mirror: big green, small, big red. It is a possible turn downward after a rise.",
    "All three need context: support or resistance, the trend, and a clear stop. Without context, they fail often."
  ],
  terms: [
    { t: "Engulfing", d: "A candle whose body completely covers the previous candle's body." }
  ],
  ex1: {
    title: "Engulfing at support",
    v: { chart: "engulfing-support" },
    text: "Hypothetical Example. ABC Ltd. pulled back to a support zone. A bullish engulfing candle formed. The stop goes just below the pattern's low. Price rose in the following days.",
    points: ["✓ After a pullback", "✓ At support", "✓ Stop just below the pattern's low"]
  },
  ex2: {
    title: "Morning star at support",
    v: { chart: "morning-star" },
    text: "Hypothetical Example. A big red candle, then a small candle, then a big green candle inside a support zone. Sellers lost steam and buyers took over. The stop goes below the small candle's low.",
    points: ["✓ Three-candle shape", "✓ At support", "✓ Third candle closes strongly"]
  },
  bad: {
    title: "Engulfing with no support",
    v: { chart: "engulfing-poor" },
    text: "Hypothetical Example. A bullish engulfing candle forms in the middle of a falling stock, far from any support. A beginner buys because of the name. Price resumes the fall. The pattern had no context.",
    points: ["✕ No support nearby", "✕ Strong downtrend", "✕ Pattern name used as the only reason"]
  },
  failed: {
    title: "A valid morning star that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. A morning star formed at a real support zone. The trader entered at ₹100 and placed the stop at ₹95 below the pattern. Bad news the next week pushed price through support. The stop was hit: −1R. The trade was reasonable and it still lost.",
    points: ["✓ Valid context", "✓ Stop honoured", "News can break any level"]
  },
  challenge: {
    v: { chart: "evening-star", ans: true },
    q: "Three candles near the top: big green, small, big red. What is this pattern, and what does it warn a long-only trader?",
    steps: ["Name the three candles.", "Where do they appear: top or bottom?"],
    answer: "This is an evening star at a resistance zone. It warns that buyers are losing control after a rise. A long-only trader should not buy here and may consider exiting an existing trade."
  },
  takeskip: {
    v: { chart: "morning-star", lab: false },
    facts: { Market: "NIFTY 50 is sideways to up", Trend: "Stock pulled back for several days", Setup: "Morning star inside a support zone", Entry: "Above the third candle's high", Stop: "Below the lowest point of the pattern", Exit: "Next resistance area", "Risk/Reward": "About 1:2" },
    answer: "take",
    explain: "Take (as a candidate). The setup has support, a clear stop below the pattern and a reasonable target. It can still lose, so the position size must keep risk small."
  },
  practice: {
    task: "Find on any daily chart: one engulfing candle at a clear support zone, and one engulfing candle in the middle of nowhere. Write what happened over the next five days in both cases. Then write a rule in your own words: 'I will only trust an engulfing candle when…'",
    steps: ["Find two examples", "Mark support", "Record the next five days", "Write your rule"],
    answer: "A good rule: 'I will only trust an engulfing candle when it forms at or near support, after a pullback, and I have a stop below the pattern's low.' If your two examples ended differently, that is the point: the same shape gave different results because the context was different."
  },
  quiz: [
    { q: "A bullish engulfing candle's body…", options: ["Covers the previous body", "Is smaller than the previous body", "Has no body"], answer: 0, explain: "Engulfing means the second body completely covers the first body." },
    { q: "A morning star has how many candles?", options: ["One", "Two", "Three"], answer: 2, explain: "It has three: big red, small indecision candle, big green." },
    { q: "An evening star after a rise warns that…", options: ["Buyers may be losing control", "Price must fall tomorrow", "It is a buy signal"], answer: 0, explain: "It suggests buyers are tiring. It does not mean price must fall." },
    { q: "Where does a stop usually go for a bullish engulfing trade?", options: ["Below the pattern's low", "At the high", "No stop"], answer: 0, explain: "Below the pattern's low is where the idea is proven wrong." },
    { q: "Which engulfing candle is more trustworthy?", options: ["One at support after a pullback", "One in a strong downtrend with no support", "Both equal"], answer: 0, explain: "Context at support adds meaning. In a strong downtrend, bounces often fail." }
  ],
  rule: "A pattern needs a place and a stop; shape alone is not enough."
};

/* ================= DAY 10 ================= */
BOOK.days[10] = {
  title: "Candlestick Context",
  time: "45–60 min",
  learn: [
    "See that the same candle can work or fail depending on context",
    "Check support, trend and range before trusting a candle",
    "Skip candles that appear in the wrong place",
    "Use a simple 3-question context check"
  ],
  why: "This lesson saves you money. Most beginners lose by trading candle shapes in the wrong places. Context is the difference between a clue and noise.",
  see: { v: { chart: "candle-same-three", lab: false }, cap: "Hypothetical Example — the SAME hammer shape appears three times on this chart. Look at where each one sits." },
  ask: {
    q: "Which of the three hammers is in the best place?",
    options: ["The right one (after a long fall, no support)", "The left one (near a support zone after a pullback)", "The middle one (in the middle of a range)"],
    answer: 1,
    explain: "The left hammer is at support after a pullback, so buyers have a reason to step in. The middle one is in no-man's land. The right one is in a strong downtrend and fails."
  },
  explain: [
    "Same candle, three places. At **support**, it may mark a turn. In the **middle of a range**, it means little. In a **strong downtrend**, it often fails.",
    "Use a three-question check: **1. Where is it?** (support, resistance, middle) **2. What is the trend?** **3. Where is my stop?**",
    "If you cannot answer all three clearly, skip the candle."
  ],
  terms: [
    { t: "Context", d: "Where a candle appears: near support or resistance, in a trend or a range." }
  ],
  ex1: {
    title: "At support: it works",
    v: { chart: "hammer-support" },
    text: "Hypothetical Example. The hammer sits inside a support zone that held before. The stop goes below the zone. Price bounced. Three answers: at support, after a pullback, clear stop.",
    points: ["✓ Where: support", "✓ Trend: pullback inside a bigger picture", "✓ Stop: below the zone"]
  },
  ex2: {
    title: "Middle of a range: ignore",
    v: { chart: "doji-range" },
    text: "Hypothetical Example. A doji forms halfway between the top and bottom of a sideways range. It is not near support or resistance, so there is no clear stop or target. Ignore it and wait for price to reach an edge.",
    points: ["✓ Where: middle of range", "✕ No clear stop", "✓ Action: wait"]
  },
  bad: {
    title: "In a strong downtrend: it fails",
    v: { chart: "hammer-fail" },
    text: "Hypothetical Example. A hammer appears after a long fall with no support nearby. The beginner buys. Price slips lower and lower. The trader keeps hoping instead of exiting.",
    points: ["✕ Strong downtrend", "✕ No support", "✕ No stop used"]
  },
  failed: {
    title: "Good context, still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The candle was at a real support zone with a clear stop at ₹95. Entry was ₹100. A market-wide sell-off pushed the stock through support. The trader lost 1R and moved on. Good context improves odds. It never ends risk.",
    points: ["✓ Three-question check passed", "✓ Loss limited", "✓ No revenge trade after"]
  },
  challenge: {
    v: { chart: "engulfing-poor", ans: true },
    q: "A bullish engulfing candle appears on this chart. Would you trust it? Use the three questions.",
    steps: ["Where is it?", "What is the trend?", "Where would the stop be?"],
    answer: "No. The engulfing candle appears in the middle of a strong downtrend with no support nearby. The chart shows it failing and the fall continuing. A long-only trader should skip it."
  },
  takeskip: {
    v: { chart: "engulfing-support", lab: false },
    facts: { Market: "NIFTY 50 is in an uptrend", Trend: "Short pullback in a stock that was rising", Setup: "Bullish engulfing at a support zone", Entry: "Above the engulfing candle's high", Stop: "Below the engulfing candle's low", Exit: "Previous swing high", "Risk/Reward": "About 1:2" },
    answer: "take",
    explain: "Take (as a candidate). All three context questions have good answers: support, pullback in a healthy market, and a clear stop. Size the position so a loss is small."
  },
  practice: {
    task: "Make your own context check card with three questions: Where is it? What is the trend? Where is my stop? Then use it on three candles from three different charts. Write TRUST or SKIP for each.",
    steps: ["Write the three questions", "Pick three candles", "Answer each question", "Write TRUST or SKIP"],
    answer: "A good card has the three questions at the top. For each candle you should be able to write a short answer, for example: 'At support, pullback in an uptrend, stop below the low → TRUST as a candidate.' If any answer is 'not sure', write SKIP. Skipping is a decision, too."
  },
  quiz: [
    { q: "Which place makes a hammer more meaningful?", options: ["At a support zone", "In the middle of a range", "In a strong downtrend with no support"], answer: 0, explain: "A hammer at support has a reason to bounce. The other places give weaker evidence." },
    { q: "What is the first context question?", options: ["Where is it?", "What colour is it?", "How many shares?"], answer: 0, explain: "Location comes first: support, resistance or middle." },
    { q: "If you cannot answer the three questions, you should…", options: ["Trade anyway", "Skip the candle", "Double the size"], answer: 1, explain: "Unclear context means unclear risk. Skip and wait." },
    { q: "A doji in the middle of a range suggests…", options: ["Nothing strong", "A sure buy", "A sure sell"], answer: 0, explain: "It shows indecision away from key levels, so it is just noise." }
  ],
  rule: "Ask where, what trend, where is my stop — then decide."
};
