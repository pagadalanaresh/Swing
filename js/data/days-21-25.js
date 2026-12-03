window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ===================== DAY 21 — FALSE BREAKOUT ===================== */
BOOK.days[21] = {
  title: "False Breakout",
  time: "45–60 min",
  learn: [
    "Spot a false breakout (a breakout trap)",
    "Know the warning signs before you buy",
    "Use a failed close as an exit or skip signal",
    "Accept the loss and move on"
  ],
  why: "Many breakouts fail. If you do not plan for it, a failed breakout can turn a small loss into a big one. A plan keeps the loss small.",
  see: { v: { chart: "false-breakout", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price pushed above the ceiling. Watch what happens in the next two or three candles." },
  ask: {
    q: "Price closed above ₹110, then two days later closed back below it and kept falling. What is this?",
    options: ["A false breakout", "Role reversal", "A strong breakout"],
    answer: 0,
    explain: "A false breakout. Price went above resistance but could not stay there. Buyers who chased the move were trapped."
  },
  explain: [
    "A **false breakout** happens when price breaks a level, then quickly returns inside the old range.",
    "Why do they happen? Not enough real buyers. Or big sellers wait above the level and sell into the breakout.",
    "Warning signs: low volume, a long upper wick, a close only just above the level, a weak market.",
    "The fix is simple. Know your stop before you buy. If price closes back inside the range, the idea is wrong. Exit."
  ],
  terms: [{ t: "False breakout", d: "A break of a level that fails and returns inside the old range, trapping late buyers." }],
  ex1: {
    title: "The trap in action",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. ABC Ltd. closed at about ₹114 above a ₹110 ceiling. Two days later it closed back below ₹110. Late buyers were trapped. Price then fell towards ₹100.",
    points: ["✓ Breakout looked real at first", "✓ Close back inside the range = warning", "✓ A stop near the range top would have limited the loss"]
  },
  ex2: {
    title: "A wick-only fake-out",
    v: { chart: "breakout-wick" },
    text: "Hypothetical Example. XYZ Ltd. spiked above resistance for one day and closed back below. Volume was low. This is a quicker version of the same trap. Waiting for a close would have kept you out.",
    points: ["✓ One-day spike", "✓ Close back inside", "✓ Low volume gave a hint"]
  },
  bad: {
    title: "Chasing after a big move",
    v: { chart: "fomo-chase" },
    text: "Hypothetical Example. PQR Ltd. rose 33% in a week. A beginner buys at the top because everyone is talking about it. The stop would have to be very far away, and a pullback follows. Late entries fail more often and cost more.",
    points: ["✕ Entry far from invalidation", "✕ Emotion drives the trade", "✕ Poor risk/reward"]
  },
  failed: {
    title: "A good breakout, then a failed retest",
    v: { chart: "retest-fail" },
    text: "Hypothetical Example. The breakout had a strong close and volume. The trader waited for the retest and bought near the old level with a stop below the zone. Price fell through the zone. The stop hit for −1R. The plan was good. The market simply failed this time.",
    points: ["Plan followed ✓", "Stop honoured ✓", "Loss limited to 1R ✓"]
  },
  challenge: {
    v: { chart: "challenge-breakout-weak", ans: true },
    q: "Is this a strong breakout or a false one? What gives it away?",
    steps: ["Where did the big candle close?", "How was volume?", "How long was the upper wick?"],
    answer: "Weak and likely false. The candle spiked above resistance but closed back inside the range. Volume was low and the upper wick was long. A close above the level was missing."
  },
  takeskip: {
    v: { chart: "fomo-chase" },
    facts: {
      Market: "NIFTY 50: strong, many stocks rising",
      Sector: "Strong",
      Trend: "Stock rose 33% in 8 days",
      Setup: "Breakout happened 3 days ago",
      Entry: "₹134",
      Stop: "₹101 (below the old base)",
      Exit: "₹140",
      "Risk/Reward": "Risk ₹33 for ₹6 reward"
    },
    answer: "skip",
    explain: "Skip. The breakout is already three days old and price is far above the base. The stop must be ₹33 away, but the reward is only ₹6. Waiting for a pullback or the next base is safer than chasing."
  },
  practice: {
    task: "Find three breakouts on any chart. For each, write down: did price close back inside the range within 3 days? What was the volume? Were there early warning signs you could have seen?",
    steps: ["Pick three breakouts", "Check the next 3 candles", "Record volume", "Write the warning signs"],
    answer: "Look for at least one breakout that failed. Typical warning signs: low volume, a long wick, a weak market, or a close barely above the level. Writing them down trains you to spot the next one."
  },
  quiz: [
    { q: "What is a false breakout?", options: ["A breakout that holds", "A break that quickly returns inside the range", "A gap down"], answer: 1, explain: "Price breaks the level, then returns inside the old range. Late buyers are trapped." },
    { q: "Which is a warning sign of a false breakout?", options: ["A strong close with high volume", "A long upper wick and low volume", "A clear base"], answer: 1, explain: "A long upper wick shows sellers pushed price back. Low volume shows weak participation." },
    { q: "Price closes back inside the range after you bought the breakout. What should you do?", options: ["Add more shares", "Follow your stop and exit", "Remove the stop"], answer: 1, explain: "The idea is wrong when price closes back inside. Exit as planned. Do not hope." },
    { q: "A breakout rose 30% before you noticed. What is the main risk?", options: ["No risk", "Stop is far away so reward is small compared with risk", "Volume will be low"], answer: 1, explain: "The further price runs from its base, the farther away your invalidation point is. Risk/reward gets worse." }
  ],
  rule: "If price closes back inside the range, the breakout failed: exit."
};

/* ===================== DAY 22 — DOW THEORY BASICS ===================== */
BOOK.days[22] = {
  title: "Dow Theory Basics",
  time: "45–60 min",
  learn: [
    "Say what Dow Theory means in one sentence",
    "Tell the primary trend from smaller pullbacks",
    "Know how a trend ends (in simple steps)",
    "Use structure, not opinion, to name the trend"
  ],
  why: "Dow Theory is the base of trend reading. You do not need the history. You need the idea: trends have highs and lows, and they last until the structure breaks.",
  see: { v: { chart: "dow-trend", lab: false }, cap: "Hypothetical Example — ABC Ltd. Look at the big picture first. Then look at the small dips inside it." },
  ask: {
    q: "What is the primary (big) trend on this chart?",
    options: ["Up", "Down", "Sideways"],
    answer: 0,
    explain: "Up. The peaks and dips are both getting higher. The small dips are only pullbacks inside the bigger uptrend."
  },
  explain: [
    "**Dow Theory** says price moves in trends. A trend is a series of higher highs and higher lows (up) or lower highs and lower lows (down).",
    "The **primary trend** is the big direction. Inside it are smaller moves against the trend. These are **secondary moves** or pullbacks.",
    "A trend stays in force until the structure breaks. In an uptrend, that means price makes a lower high and then breaks below the last higher low.",
    "Do not guess the end. Use the structure. If it is intact, the trend is intact."
  ],
  terms: [
    { t: "Primary trend", d: "The big direction of price over weeks or months." },
    { t: "Pullback", d: "A smaller move against the main trend." }
  ],
  ex1: {
    title: "Primary trend up, three pullbacks",
    v: { chart: "dow-trend" },
    text: "Hypothetical Example. ABC Ltd. made higher highs and higher lows. Three small pullbacks did not break the structure. A trader looking for long trades stays with the uptrend.",
    points: ["✓ Each pullback stopped above the last low", "✓ New highs after every pullback", "✓ Primary trend is up"]
  },
  ex2: {
    title: "Primary trend down, rallies inside it",
    v: { chart: "downtrend-lh-ll" },
    text: "Hypothetical Example. XYZ Ltd. made lower highs and lower lows. Each bounce stopped below the last high. This stock is not a long candidate for a swing trader.",
    points: ["✓ Three lower lows", "✓ Rallies failed lower", "✓ Primary trend is down"]
  },
  bad: {
    title: "Selling every dip in an uptrend",
    v: { chart: "pullback-healthy" },
    text: "Hypothetical Example. A beginner sees a red week and thinks the trend is over. But structure is fine, volume is low on the dip and the higher low holds. Calling the end of a trend without structure is a common mistake.",
    points: ["✕ Reacting to red candles", "✕ Ignoring the higher low", "✓ Healthy pullbacks often have lower volume"]
  },
  failed: {
    title: "When the trend really ended",
    v: { chart: "dow-reversal" },
    text: "Hypothetical Example. The uptrend was real. Then price made a lower high and fell below the last higher low. A trader who bought a dip with a stop under that low took a −1R loss. The trend had changed. The stop worked.",
    points: ["Lower high = first warning", "Break of the last higher low = trend in question", "Stop kept the loss to 1R"]
  },
  challenge: {
    v: { chart: "challenge-lh-ll", ans: true },
    q: "Name the primary trend. Which swing points prove it?",
    steps: ["Mark the highs.", "Mark the lows.", "Are they rising or falling?"],
    answer: "The primary trend is DOWN. Each high is lower than the last (two lower highs), and each low is lower than the last (lower lows). The structure shows sellers in control."
  },
  practice: {
    task: "Pick any stock. On the weekly chart, mark the last 5 swing highs and 5 swing lows. Write down “up”, “down” or “sideways” for the primary trend. Then switch to the daily chart and write the trend again.",
    steps: ["Open a weekly chart", "Mark swings and name the trend", "Open the daily chart", "Compare the two answers"],
    answer: "Often the weekly and daily trends agree. If they do not, the weekly trend is the bigger one. Note the conflict. A daily bounce in a weekly downtrend is a weaker long setup."
  },
  quiz: [
    { q: "Which pair describes an uptrend in Dow Theory?", options: ["Lower highs and lower lows", "Higher highs and higher lows", "Equal highs and lows"], answer: 1, explain: "Higher highs together with higher lows show the uptrend." },
    { q: "A small dip inside an uptrend is called…", options: ["A new trend", "A pullback (secondary move)", "A gap"], answer: 1, explain: "Pullbacks are smaller moves against the main trend. They are normal." },
    { q: "How does an uptrend usually end?", options: ["A red candle appears", "Price makes a lower high and breaks the last higher low", "Volume rises"], answer: 1, explain: "The structure breaks: a lower high and then a close below the last higher low." },
    { q: "In a primary downtrend, a swing trader who buys longs should be…", options: ["Extra careful or skip", "More aggressive", "Ignore the trend"], answer: 0, explain: "Trading long against a downtrend is harder. Be careful or skip." }
  ],
  rule: "The trend is intact until the structure breaks."
};

/* ===================== DAY 23 — TRENDLINES ===================== */
BOOK.days[23] = {
  title: "Trendlines",
  time: "45–60 min",
  learn: [
    "Draw a rising trendline under higher lows",
    "Tell a useful trendline from a forced one",
    "Count touches (three is better than two)",
    "Use a trendline break as a warning, not a signal"
  ],
  why: "A trendline is the easiest way to see a trend at a glance. But many beginners draw lines that fit what they want to see. You need a few simple rules to draw honest ones.",
  see: { v: { chart: "trendline-up", lab: false }, cap: "Hypothetical Example — ABC Ltd. A line has been drawn under the dips. Count how many times the dips touch it." },
  ask: {
    q: "How many times did price touch the rising line from above?",
    options: ["Two", "Three", "Seven"],
    answer: 1,
    explain: "Three. Three clean touches make the line more believable. Two touches only prove that you can draw a line between two points."
  },
  explain: [
    "A **trendline** connects swing lows in an uptrend (or swing highs in a downtrend).",
    "A good line has three or more touches, a gentle slope and respects most of the price action.",
    "A forced line cuts through candles, uses random points or gets redrawn after every move.",
    "When price closes clearly below a good trendline, the trend may be slowing. It is a warning. It is not a sell signal by itself."
  ],
  terms: [{ t: "Trendline", d: "A line connecting swing lows (uptrend) or swing highs (downtrend)." }],
  ex1: {
    title: "A clean rising trendline",
    v: { chart: "trendline-up" },
    text: "Hypothetical Example. ABC Ltd. bounced from the same rising line three times. Price respected the line. Buyers kept stepping in at higher and higher prices.",
    points: ["✓ Three touches", "✓ Smooth, gentle slope", "✓ Line sits under the lows, not through candles"]
  },
  ex2: {
    title: "Using the line for risk",
    v: { trade: { name: "ABC Ltd.", entry: 125, stop: 118, target: 139 }, cap: "Hypothetical Example. Entry after a third bounce. Stop just under the trendline and the swing low." },
    text: "Hypothetical Example. After the third touch, a trader buys ABC Ltd. at ₹125. The stop goes at ₹118 (below the line and the swing low). Risk is ₹7. The target ₹139 gives reward ₹14. That is 1:2.",
    points: ["Risk ₹7/share", "Reward ₹14/share", "Risk/Reward 1:2"]
  },
  bad: {
    title: "A forced trendline",
    v: { chart: "trendline-forced" },
    text: "Hypothetical Example. A beginner joins two random lows on a choppy chart and calls it a trendline. Price crosses it again and again. A line that does not hold is a drawing, not information.",
    points: ["✕ Only two points", "✕ Price crosses the line often", "✕ Chart has no clear trend"]
  },
  failed: {
    title: "A good trendline that broke",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader bought the third touch at ₹100 with a stop at ₹95. This time price slipped under the line and hit the stop for −1R. The line was honest. Honest lines can still fail.",
    points: ["Entry after a touch ✓", "Stop below the line ✓", "Loss accepted ✓"]
  },
  challenge: {
    v: { chart: "uptrend-hh-hl", ans: true },
    q: "Draw a trendline under this chart. Which swing points do you use?",
    steps: ["Is this an uptrend or downtrend?", "Choose the swing lows (not the highs).", "Connect at least two, check a third."],
    answer: "It is an uptrend, so the line goes under the higher lows (the dips at about the 8th, 17th and 26th candles). A rising line connecting them stays under all the dips and shows the buyers' staircase."
  },
  practice: {
    task: "Pick two uptrending charts. On each, draw one trendline under the lows. Count touches. Then pick one choppy chart and try to draw a line. Write why it does not work.",
    steps: ["Draw on the uptrend charts", "Count touches", "Try the choppy chart", "Write the difference"],
    answer: "On the uptrend charts you should find three or more touches. On the choppy chart you probably cannot draw a line without cutting through candles. That is the lesson: no trend, no trendline."
  },
  quiz: [
    { q: "In an uptrend, a trendline connects…", options: ["Swing highs", "Swing lows", "Closing prices only"], answer: 1, explain: "An uptrend line goes under the rising swing lows." },
    { q: "How many touches make a trendline more believable?", options: ["One", "Two", "Three or more"], answer: 2, explain: "Two points always make a line. A third touch shows price respects it." },
    { q: "Price closes clearly below a good rising trendline. What does this mean?", options: ["Sell everything", "A warning that the trend may be slowing", "Nothing at all"], answer: 1, explain: "It is a warning, not a command. Check structure and your stop." },
    { q: "Which is a sign of a forced trendline?", options: ["Many touches, smooth slope", "Cuts through candles and gets redrawn", "Sits under all the lows"], answer: 1, explain: "A line that slices through candles or must be redrawn often is not honest." }
  ],
  rule: "Draw the line the chart gives you, not the line you want."
};

/* ===================== DAY 24 — TREND CHANNELS ===================== */
BOOK.days[24] = {
  title: "Trend Channels",
  time: "45–60 min",
  learn: [
    "Draw a channel with two parallel lines",
    "Name rising, falling and sideways channels",
    "Use the channel to see where price may turn",
    "Know when a channel is broken"
  ],
  why: "A channel shows both the floor and the ceiling of a trend. It tells you where price may bounce and where it may stall, so you can plan better entries and targets.",
  see: { v: { chart: "channel-up", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price moves between two parallel lines. Look at the shape." },
  ask: {
    q: "What kind of channel is this?",
    options: ["Rising channel", "Falling channel", "Sideways channel"],
    answer: 0,
    explain: "A rising channel. Both lines slope up. Price bounces between the lower line (floor) and the upper line (ceiling) while climbing."
  },
  explain: [
    "A **channel** is a trendline plus a parallel line on the other side. Price moves between them.",
    "A rising channel slopes up. A falling channel slopes down. A sideways channel is flat and is the same as a range.",
    "In a rising channel, the lower line is the area to watch for pullback buys. The upper line is where gains may stall.",
    "A close outside the channel is a change. A break below a rising channel is a warning."
  ],
  terms: [{ t: "Channel", d: "Two parallel lines that contain price as it trends up, down or sideways." }],
  ex1: {
    title: "Rising channel",
    v: { chart: "channel-up" },
    text: "Hypothetical Example. ABC Ltd. rose in a neat channel. Pullbacks to the lower line were buying areas. Rallies to the upper line were places to take profit.",
    points: ["✓ Parallel lines", "✓ Several touches on both sides", "✓ Uptrend structure"]
  },
  ex2: {
    title: "Falling channel",
    v: { chart: "channel-down" },
    text: "Hypothetical Example. XYZ Ltd. fell in a neat falling channel. Bounces to the upper line failed. A long-only swing trader has no good setup here until the channel breaks.",
    points: ["✓ Lower highs, lower lows", "✓ Bounces fail at the upper line", "✓ Skip for long-only plans"]
  },
  bad: {
    title: "A channel on a messy chart",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. A beginner draws two lines around this messy chart and calls it a channel. Price keeps crossing the lines. A channel needs clear touches and a repeating pattern. Without them there is nothing to trade.",
    points: ["✕ Lines are crossed again and again", "✕ No repeating touches", "✕ No clear direction"]
  },
  failed: {
    title: "Buying the lower line when the channel broke",
    v: { chart: "breakdown" },
    text: "Hypothetical Example. A trader bought a touch of the lower channel line with a stop just below it. This time the line broke and price fell on high volume. The stop hit for −1R. The channel was real. It simply ended.",
    points: ["Stop just under the line ✓", "Loss held to 1R ✓", "Do not move the stop lower in hope"]
  },
  challenge: {
    v: { chart: "channel-side", ans: true },
    q: "Name the type of channel and give the approximate top and bottom prices.",
    steps: ["Are the lines sloping?", "Find the repeated highs and lows.", "Give a rough price for each line."],
    answer: "A sideways channel (a range). The bottom is near ₹99 to ₹100 and the top is near ₹114 to ₹115. Price bounced between them several times with no clear slope."
  },
  practice: {
    task: "Find one rising channel on any chart. Draw the lower line first through the swing lows. Then draw a parallel line through the highs. Write where you would look for a buy and where you would take profit.",
    steps: ["Draw the lower line", "Copy it parallel to the highs", "Mark the buy area", "Mark the profit-taking area"],
    answer: "The buy area is near the lower line after a bounce. The profit area is near the upper line. If you could not find a clean channel, write “no channel” — that is a fine answer."
  },
  quiz: [
    { q: "A channel is made of…", options: ["One line", "Two parallel lines", "Three crossing lines"], answer: 1, explain: "Two parallel lines contain price on both sides." },
    { q: "In a rising channel, where are pullback entries usually watched?", options: ["Near the upper line", "Near the lower line", "Anywhere"], answer: 1, explain: "The lower line acts like support in a rising channel." },
    { q: "A flat channel is the same as…", options: ["A range", "A gap", "A breakout"], answer: 0, explain: "A sideways channel has flat lines. It is a range." },
    { q: "Price closes well below a rising channel. What is the message?", options: ["The channel may have ended", "Buy more", "Ignore it"], answer: 0, explain: "A clear close outside the channel signals a change. Protect your capital first." }
  ],
  rule: "Use the channel to plan entries and targets; trust the break only when price closes outside it."
};

/* ===================== DAY 25 — TREND PLUS SUPPORT/RESISTANCE ===================== */
BOOK.days[25] = {
  title: "Trend Plus Support/Resistance",
  time: "50–70 min",
  learn: [
    "Combine trend and levels in one decision",
    "Find pullback entries in an uptrend near support",
    "Skip setups where trend and level disagree",
    "Mark entry, invalidation and target on a plain chart"
  ],
  why: "Trend alone says where to look. Levels say where to act. Together they give you a place to buy, a place for the stop and a place for the target. No indicators needed.",
  see: { v: { chart: "s-sr-bounce", lab: false }, cap: "Hypothetical Example — ABC Ltd. A stock in an uptrend dips into an old zone. Do not read the labels yet." },
  ask: {
    q: "Which is the best place to look for a buy?",
    options: ["Near the zone that held before, inside an uptrend", "At any dip", "At the highest point"],
    answer: 0,
    explain: "Near a zone that held before, inside an uptrend. Trend gives direction. The level gives a place for the stop."
  },
  explain: [
    "Step 1: What is the trend? Higher highs and higher lows? Then long setups are allowed.",
    "Step 2: Where are the levels? Find the support zones below price and resistance zones above.",
    "Step 3: Wait for price to reach a support zone and show a reaction (a bounce candle).",
    "Step 4: Put the stop below the zone. Put the first target near the next resistance. If reward is smaller than risk, skip."
  ],
  ex1: {
    title: "Uptrend + support zone + bounce",
    v: { chart: "s-sr-bounce" },
    text: "Hypothetical Example. ABC Ltd. kept making higher highs. It pulled back to a zone that held three times (about ₹104 to ₹109). A bounce candle appeared. The stop goes just below the zone.",
    points: ["✓ Trend up", "✓ Zone with three reactions", "✓ Reaction candle before entry"]
  },
  ex2: {
    title: "Old resistance as new support",
    v: { chart: "role-reversal-up" },
    text: "Hypothetical Example. XYZ Ltd. broke above ₹110 and came back to test it. The old ceiling held as support. This is trend plus levels at work: the trend is up and the level has a reason.",
    points: ["✓ Break of a clear ceiling", "✓ Pullback to the old level", "✓ Level held"]
  },
  bad: {
    title: "A strong downtrend into support",
    v: { chart: "s-sr-knife" },
    text: "Hypothetical Example. A stock falls fast into an old support zone. The trend is down. The level looks tempting but the trend disagrees. When trend and level disagree, skip.",
    points: ["✕ Trend down, level up — conflict", "✕ No bounce shown", "✕ Price slices through the zone"]
  },
  failed: {
    title: "A clean pullback that became a reversal",
    v: { chart: "pullback-fail" },
    text: "Hypothetical Example. The uptrend looked fine. A pullback began and a trader bought near support with a stop below the last low. The bounce failed, price made a lower high and then a lower low. The stop hit for −1R. A loss, but a planned one.",
    points: ["Trend was up when the trade was taken ✓", "Stop was below structure ✓", "Loss limited to 1R ✓"]
  },
  challenge: {
    v: { chart: "challenge-invalid", ans: true },
    q: "Where does the long idea become invalid? Where is a sensible entry idea?",
    steps: ["Find the last swing low.", "Place invalidation just below it.", "Find the recent high for an entry idea."],
    answer: "The last swing low is about ₹112. Invalidation is a close just below it (about ₹110 to ₹111). A sensible entry idea is a close above the recent high near ₹119 to ₹120, which shows buyers resuming."
  },
  takeskip: {
    v: { chart: "pullback-healthy" },
    facts: {
      Market: "NIFTY 50: uptrend",
      Sector: "Strong",
      Trend: "Higher highs and higher lows",
      Setup: "Quiet pullback to the old swing low area, then a bounce candle",
      Entry: "₹122",
      Stop: "₹118 (below the pullback low)",
      Exit: "₹130 (previous high)",
      "Risk/Reward": "1:2"
    },
    answer: "take",
    explain: "Take (as a candidate). Trend is up, the pullback is orderly with low volume, the level is clear and risk/reward is 1:2 (risk ₹4, reward ₹8). Size the trade so ₹4 a share fits your risk limit. It can still lose."
  },
  practice: {
    task: "Choose a stock in an uptrend. Mark the trend, two support zones and one resistance zone. Write a plan: entry condition, stop below which zone, first target at which level, and the risk/reward.",
    steps: ["Name the trend", "Mark the zones", "Write entry condition", "Write stop, target and risk/reward"],
    answer: "A good plan names a zone, a clear trigger (such as a close above the previous day's high after a bounce), a stop below the zone and a target at the next resistance. If risk/reward is below 1:1.5, write SKIP."
  },
  quiz: [
    { q: "What does the trend tell you?", options: ["Where to put the stop", "Which direction to prefer", "Exact entry price"], answer: 1, explain: "Trend tells you direction. Levels tell you where to act." },
    { q: "Trend is up, and price pulls back to a support zone with a bounce candle. What next?", options: ["Plan entry, stop below zone, target at resistance", "Buy with no stop", "Wait one year"], answer: 0, explain: "You have trend, level and reaction. Now define the stop and target." },
    { q: "Price falls fast in a downtrend into an old support zone. What should a long-only trader do?", options: ["Buy now", "Skip or wait for a clear reaction", "Double down"], answer: 1, explain: "Trend and level disagree. Skip or wait for evidence." },
    { q: "Risk is ₹10 and the first resistance is only ₹6 away. What is the problem?", options: ["Reward is smaller than risk", "Price is too low", "Volume is too high"], answer: 0, explain: "Reward of ₹6 for risk of ₹10 is 1:0.6. That is a poor trade." },
    { q: "What is the purpose of the stop in this setup?", options: ["To mark the point where the idea is wrong", "To guess the low", "To impress others"], answer: 0, explain: "The stop marks invalidation: the price where the idea is proven wrong." }
  ],
  rule: "Trend picks the side, level picks the place, and the stop sits where the idea fails."
};

/* ===================== WEEK 3 CHECKPOINT (after Day 21) ===================== */
BOOK.checkpoints[3] = {
  week: 3,
  after: 21,
  title: "Week 3 Checkpoint — Levels and Breakouts",
  topics: ["Support", "Resistance", "Zones, not exact lines", "Role reversal", "Breakout and breakdown", "False breakouts"],
  review: [
    { day: 16, why: "Review if you missed what makes a support zone reliable" },
    { day: 18, why: "Review if you drew thin lines instead of zones" },
    { day: 19, why: "Review if role reversal confused you" },
    { day: 20, why: "Review if you are unsure what counts as a strong breakout" },
    { day: 21, why: "Review if you missed the warning signs of a false breakout" }
  ],
  quiz: [
    { q: "Which description fits a support zone?", options: ["A price area where buyers stepped in before", "The highest price ever", "Any red candle"], answer: 0, explain: "Support is an area where buyers appeared and price bounced earlier." },
    { q: "Why do we draw levels as zones?", options: ["Wicks and noise make exact lines unreliable", "Zones look better", "Brokers ask for it"], answer: 0, explain: "Price is noisy. Wicks pierce thin lines while the area still holds." },
    { q: "Old resistance becomes support after a breakout. What is this called?", options: ["Role reversal", "False breakout", "Gap fill"], answer: 0, explain: "A broken level swapping jobs is role reversal." },
    { q: "Which counts as a breakout in our rules?", options: ["A wick above the level", "A close above the level, ideally with higher volume", "Price touching the level"], answer: 1, explain: "We use closes, and volume adds proof." },
    { q: "Price closes back inside the range right after a breakout. What is the best reading?", options: ["It is likely a false breakout; exit per plan", "It is a stronger breakout", "Volume must be low"], answer: 0, explain: "A close back inside the old range is the classic false-breakout warning." }
  ],
  identify: [
    {
      v: { chart: "support-bounces", lab: false },
      q: "What does the shaded band near the bottom show?",
      options: ["A support zone", "A resistance zone", "A channel"],
      answer: 0,
      explain: "It is a support zone. Price fell to it three times and bounced each time."
    },
    {
      v: { chart: "breakout-wick", lab: false },
      q: "Price poked above the ceiling on the big candle. How would you describe it?",
      options: ["Strong breakout with a close above", "Weak: spike with the close back inside and low volume", "Role reversal"],
      answer: 1,
      explain: "The candle has a long upper wick and closed back below the level. The volume bar is small. It is weak."
    },
    {
      v: { chart: "role-reversal-down", lab: false },
      q: "The band near ₹100 was broken, then price rallied back to it and fell. What idea is this?",
      options: ["Old support became resistance", "Old support held", "A false breakout up"],
      answer: 0,
      explain: "After the breakdown, the old support acted as a ceiling on the retest. That is role reversal in a downtrend."
    }
  ],
  takeskip: {
    v: { chart: "retest-fail" },
    facts: {
      Market: "NIFTY 50: sideways",
      Sector: "Neutral",
      Trend: "Broke above ₹118 about 10 days ago",
      Setup: "Retest of the old resistance zone ₹117 to ₹120. The first candle at the zone is a large red candle with no bounce",
      Entry: "₹119",
      Stop: "₹114",
      Exit: "₹129",
      "Risk/Reward": "1:2"
    },
    answer: "skip",
    explain: "Skip for now. The retest rule needs proof that buyers defend the zone, such as a bounce candle. Here the first candle is a big red one with no reaction. The risk/reward is fine, but the confirmation is missing."
  }
};
