window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ---------- DAY 41 ---------- */
BOOK.days[41] = {
  title: "Price and Volume Relationships",
  time: "45–60 min",
  learn: [
    "Name the four price and volume combinations",
    "Say what each combination usually shows",
    "Recognise a healthy pullback on low volume",
    "Avoid treating any combination as a sure signal"
  ],
  why: "Price can go up or down. Volume can be high or low. That gives four combinations. If you can read all four in a few seconds, you will understand whether a move has support or not.",
  see: { v: { chart: "vol-up-high", lab: false }, cap: "Hypothetical Example — ABC Ltd. Look at the last eight candles. Price rises. What does the volume look like?" },
  ask: {
    q: "Price rises for eight days on volume well above average. What does this usually show?",
    options: ["Strong participation behind the rise", "Weak interest", "A market holiday"],
    answer: 0,
    explain: "Strong participation. Many buyers took part, so the rise has support. It is still not a guarantee. It is one piece of evidence."
  },
  explain: [
    "**Up + high volume:** buyers are active. The rise has support.",
    "**Up + low volume:** the rise has little support. Buyers may be missing.",
    "**Down + high volume:** sellers are active. Be careful. **Down + low volume:** often a quiet pullback inside an uptrend.",
    "None of these is a command. They are clues. You still need structure, a stop and a plan."
  ],
  terms: [{ t: "Participation", d: "How many traders are taking part in a move, shown by volume." }],
  ex1: {
    title: "Up moves: high volume versus low volume",
    v: { pair: [{ chart: "vol-up-high" }, { chart: "vol-up-low" }], cap: "Left: up on high volume. Right: up on low volume." },
    text: "Hypothetical Example. Both stocks rise by a similar amount. The left one has volume well above average. The right one has volume below average. The left rise has more support. The right rise may fade.",
    points: ["Left: more conviction", "Right: less conviction"]
  },
  ex2: {
    title: "Down moves: high volume versus low volume",
    v: { pair: [{ chart: "vol-down-high" }, { chart: "vol-down-low" }], cap: "Left: down on high volume. Right: down on low volume." },
    text: "Hypothetical Example. The left stock falls hard with heavy volume. Sellers are in charge. The right stock drifts down on quiet volume after a big rise. That is often a healthy rest, not a reversal. Still check where the support is.",
    points: ["Left: caution", "Right: often a healthy rest"]
  },
  bad: {
    title: "A rise with almost no volume",
    v: { chart: "breakout-vol-weak" },
    text: "Hypothetical Example. PQR Ltd. pushes just above resistance but volume is below average. A trader buys, sure it is a breakout. Price slides back into the range. A move with little participation can disappear fast.",
    points: ["✕ Up on low volume", "✕ Stalls above the level", "✕ Slides back"]
  },
  failed: {
    title: "A healthy pullback that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. XYZ Ltd. pulls back on low volume in an uptrend. A trader buys at ₹100 with a stop at ₹95. The next day brings bad market news, volume jumps, and the stop is hit. Result: −1R. The low-volume pullback was a good sign. It was not a promise.",
    points: ["Down + low volume was fine", "News changed the picture", "Loss limited to −1R"]
  },
  challenge: {
    v: { chart: "vol-down-low", ans: true },
    q: "The stock rose a lot and then drifted down for eight candles. Look at the volume. Is this alarming?",
    steps: ["Is the fall steep or gentle?", "Is volume above or below average?", "What came before the fall?"],
    answer: "Not alarming by itself. Price drifts down on volume below average after a strong rise. This is often a quiet pullback inside an uptrend. You would still check support and structure before acting."
  },
  takeskip: {
    v: { chart: "pullback-healthy" },
    facts: {
      Market: "NIFTY 50: uptrend (hypothetical)",
      Sector: "Strong",
      Trend: "Higher highs and higher lows",
      Volume: "Pullback on low volume",
      Setup: "Orderly pullback, entry on a close above prior day's high",
      Entry: "₹130",
      Stop: "₹122",
      "Risk/Reward": "1:2 (target ₹146)"
    },
    answer: "take",
    explain: "Take. The trend is up, the pullback is orderly on low volume, the stop is clear and the reward is twice the risk. It can still lose, and the plan accepts that."
  },
  identify: [
    { v: { chart: "vol-up-low", lab: false }, q: "What does this show?", options: ["Up on low volume — weak support", "Up on high volume — strong support", "Down on high volume"], answer: 0, explain: "Price rises but volume is below average. Support for the move is weak." },
    { v: { chart: "vol-down-high", lab: false }, q: "What does this show?", options: ["A quiet pullback", "Heavy selling", "A breakout"], answer: 1, explain: "Price falls and volume is high. Sellers are active and heavy." },
    { v: { chart: "vol-up-high", lab: false }, q: "What does this show?", options: ["A rise with strong participation", "A rise with no participation", "A gap down"], answer: 0, explain: "Price rises and volume is high. The move has support." }
  ],
  practice: {
    task: "Open a daily chart with volume. Find one example of each of the four combinations: up + high volume, up + low volume, down + high volume, down + low volume. Take a screenshot of each and write what happened over the next five candles.",
    steps: ["Find 4 examples", "Screenshot each", "Write the next 5 candles", "Notice patterns"],
    answer: "You should find that each combination appears on every chart. Results vary. The purpose is to see them quickly and use them as clues, not commands."
  },
  quiz: [
    { q: "Up + high volume usually shows…", options: ["Strong participation", "Weak participation", "A holiday"], answer: 0, explain: "A rise on busy volume has more support." },
    { q: "Down + low volume inside an uptrend is often…", options: ["A quiet, healthy pullback", "A crash", "A breakout"], answer: 0, explain: "Sellers are not very active, so it may be a rest." },
    { q: "Down + high volume suggests…", options: ["Heavy selling", "Nothing", "Strong buying"], answer: 0, explain: "Many shares changed hands as price fell. Sellers are active." },
    { q: "Are these combinations sure signals?", options: ["Yes", "No, they are clues", "Only for banks"], answer: 1, explain: "They are clues. Combine them with structure and risk rules." }
  ],
  rule: "Volume tells you who is taking part. Price tells you what they did."
};

/* ---------- DAY 42 ---------- */
BOOK.days[42] = {
  title: "ATR",
  time: "50–75 min",
  learn: [
    "Say in one sentence what ATR measures",
    "Compare a calm stock with a wild stock using ATR",
    "Place 1, 1.5 and 2 ATR stops below an entry",
    "See how a wider stop means fewer shares for the same risk"
  ],
  why: "Two stocks can both cost ₹100, but one moves ₹1 a day and the other ₹7. The same stop cannot work for both. ATR gives you a quick measure of normal daily movement. It helps you set a stop that is outside the noise, and size the trade honestly.",
  see: { v: { pair: [{ chart: "atr-calm", lab: false }, { chart: "atr-wild", lab: false }], cap: "Hypothetical Example — Two stocks starting near ₹100. Look at the daily candles and the ATR pane below each." }, cap: "Left: calm stock. Right: wild stock. Check the ATR number at the right of each ATR pane." },
  ask: {
    q: "Which stock needs a wider stop to survive normal daily movement?",
    options: ["The left (calm) stock", "The right (wild) stock", "Both the same"],
    answer: 1,
    explain: "The right stock. Its daily candles are much taller and its ATR is far higher (about ₹7 against about ₹0.7). A tight stop would be hit by normal movement."
  },
  explain: [
    "**ATR** means Average True Range. It is the average size of a candle's full range over about 14 days, including gaps.",
    "A high ATR = big daily moves. A low ATR = small daily moves. It does not give direction.",
    "A common idea: put the stop a set number of ATRs from the entry, such as 1, 1.5 or 2 ATR. There is no magic number.",
    "A wider stop means more risk per share. So for the **same rupee risk**, you must buy **fewer shares**."
  ],
  terms: [
    { t: "ATR", d: "Average True Range. The average size of a normal daily move, used to judge volatility." },
    { t: "Volatility", d: "How much and how fast price moves." }
  ],
  ex1: {
    title: "1, 1.5 and 2 ATR stops",
    v: { chart: "stop-atr" },
    text: "Hypothetical Example. ABC Ltd. is bought at ₹124. ATR is about ₹2. One ATR stop is ₹122. One-and-a-half ATR is ₹121. Two ATR is ₹120. A tighter stop risks less per share but gets hit by normal noise more often.",
    points: ["1 ATR: ₹122", "1.5 ATR: ₹121", "2 ATR: ₹120"]
  },
  ex2: {
    title: "Same risk, different stop, different quantity",
    v: {
      table: {
        head: ["Stop", "Stop price", "Risk/share", "Quantity (₹5,000 risk)", "Position value"],
        rows: [
          ["1 ATR", "₹122", "₹2", "2,500", "₹3,10,000"],
          ["1.5 ATR", "₹121", "₹3", "1,666", "₹2,06,584"],
          ["2 ATR", "₹120", "₹4", "1,250", "₹1,55,000"]
        ]
      },
      cap: "Entry ₹124. Capital ₹5,00,000. Risk 1% = ₹5,000. Quantity is rounded down."
    },
    text: "Hypothetical Example. The risk stays at ₹5,000 in every row. A wider stop gives a smaller position. The wider stop is less likely to be hit by noise, but you hold fewer shares.",
    points: ["Same risk, fewer shares with a wider stop", "Always round quantity down"]
  },
  bad: {
    title: "A stop inside the noise",
    v: { chart: "stop-arbitrary" },
    text: "Hypothetical Example. A trader uses a fixed 3% stop on PQR Ltd. The stock normally swings more than that in a day. The stop is hit by a normal dip, and then price resumes its climb without the trader. The stop was not tied to structure or volatility.",
    points: ["✕ Arbitrary percentage", "✕ Inside normal movement", "✕ Stopped out, then trend resumed"]
  },
  failed: {
    title: "A wide ATR stop that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. XYZ Ltd. is bought at ₹100 with ATR at ₹2.50. A two-ATR stop is ₹95. The setup is valid. Market news drops price through the stop. Result: −1R. A wider stop reduces noise-outs but does not remove risk.",
    points: ["2 ATR = ₹5", "Stop at ₹95", "Result: −1R"]
  },
  challenge: {
    v: { chart: "stop-atr", ans: true },
    q: "The entry is ₹124 and ATR is about ₹2. Where are the 1 ATR, 1.5 ATR and 2 ATR stops?",
    steps: ["Subtract 1 ATR from the entry.", "Subtract 1.5 ATR.", "Subtract 2 ATR."],
    answer: "1 ATR = ₹122. 1.5 ATR = ₹121. 2 ATR = ₹120. With ₹5,000 of risk, quantities would be 2,500, 1,666 and 1,250 shares."
  },
  widget: "possize",
  practice: {
    task: "Use the calculator on this page. Capital ₹5,00,000, risk 1%, entry ₹124. Try stops at ₹122, ₹121 and ₹120. Write down the quantity and the position value for each. Then write one sentence on what happens to the quantity when the stop moves farther away.",
    steps: ["Enter 5,00,000 and 1%", "Entry ₹124", "Try 3 stop prices", "Record quantity and value"],
    answer: "Quantity: 2,500 for ₹122; 1,666 for ₹121; 1,250 for ₹120. Position values: ₹3,10,000, ₹2,06,584 and ₹1,55,000. A wider stop gives a smaller quantity for the same rupee risk."
  },
  quiz: [
    { q: "What does ATR measure?", options: ["The size of normal price movement", "Direction of trend", "Volume"], answer: 0, explain: "ATR measures the average true range of candles, a sign of volatility." },
    { q: "A stock has ATR ₹7 and another ₹0.7. Which one needs the wider stop?", options: ["ATR ₹7", "ATR ₹0.7", "Neither"], answer: 0, explain: "A higher ATR means bigger normal moves, so a stop must be wider to avoid noise." },
    { q: "Same rupee risk. Stop moves farther away. What happens to quantity?", options: ["It rises", "It falls", "It stays the same"], answer: 1, explain: "Quantity = risk ÷ risk per share. A larger risk per share gives a smaller quantity." },
    { q: "Is 2 ATR the best stop for every stock?", options: ["Yes", "No, there is no universal setting", "Only for large caps"], answer: 1, explain: "ATR multiples are examples. Test and choose rules that fit your setup." }
  ],
  rule: "Size the stop to the stock's normal movement, then size the position to the stop."
};

/* ---------- DAY 43 ---------- */
BOOK.days[43] = {
  title: "Bollinger Bands",
  time: "45–60 min",
  learn: [
    "Describe Bollinger Bands in one sentence",
    "Recognise a squeeze and an expansion",
    "See why a band touch is not an automatic reversal signal",
    "Explain why a strong trend can walk along a band"
  ],
  why: "Bollinger Bands show how calm or wild the market has been. Narrow bands mean calm. Wide bands mean wild. Beginners often use a band touch as a reversal signal and lose money. You will learn to use them to see volatility change, not to guess tops and bottoms.",
  see: { v: { chart: "bb-walk", lab: false }, cap: "Hypothetical Example — ABC Ltd. in a strong rise with Bollinger Bands. Look at where price sits relative to the upper band." },
  ask: {
    q: "Price keeps hugging the upper band in a strong rise. What is the best reading?",
    options: ["Strong trend. This alone is not a sell signal", "It must fall at once", "The bands are broken"],
    answer: 0,
    explain: "A strong trend can walk along the upper band for many days. Touching a band shows that price is stretched. It does not say when the move will end."
  },
  explain: [
    "**Bollinger Bands** are two lines around a 20-day average. They sit two standard deviations away. That is a way to measure normal spread.",
    "When price is calm, the bands get **narrow**. This is a **squeeze**. When price starts to move fast, they get **wide**. This is **expansion**.",
    "A squeeze means volatility is low. Big moves often follow low volatility, but **the direction is not known in advance**.",
    "Touching a band is not a reversal signal. In a strong trend price can ride a band for a long time."
  ],
  terms: [
    { t: "Squeeze", d: "A period when Bollinger Bands are very narrow, showing low volatility." },
    { t: "Expansion", d: "When the bands widen again as price starts to move fast." }
  ],
  ex1: {
    title: "Squeeze, then expansion",
    v: { chart: "bb-squeeze" },
    text: "Hypothetical Example. XYZ Ltd. swings wide, then goes quiet. The bands narrow into a squeeze. Then price jumps, and the bands widen quickly. On this chart the move went up. It could have gone down. The squeeze told us only that a larger move was possible.",
    points: ["Wide → narrow → wide", "Direction unknown in advance", "Wait for a breakout and a stop plan"]
  },
  ex2: {
    title: "A volatility contraction pattern",
    v: { chart: "vcp" },
    text: "Hypothetical Example. PQR Ltd. swings get smaller each time: big, then smaller, then tight. This is the same idea as a Bollinger squeeze, seen with candles. The breakout attempt comes after the tight area. It may succeed or fail.",
    points: ["Each swing smaller", "Tight area before the move", "Not guaranteed"]
  },
  bad: {
    title: "Buying a stretched drop because it is far from average",
    v: { chart: "mean-reversion" },
    text: "Hypothetical Example. ABC Ltd. drops far below its 20-day average, outside the lower band. A trader buys, sure it must snap back. In case B on this chart it does not. Price stays outside the band and keeps falling. A band touch is not a reversal signal.",
    points: ["✕ Stretched can get more stretched", "✕ Downtrend still active", "✕ No stop plan"]
  },
  failed: {
    title: "A squeeze breakout that failed",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. XYZ Ltd. squeezes under resistance and breaks out. A trader enters at ₹121 with a stop at ₹116 (risk ₹5). Price reverses and the stop is hit. Result: −1R. A squeeze increases the chance of a big move. It does not choose direction.",
    points: ["Valid squeeze breakout", "Stop hit: −1R", "Loss accepted"]
  },
  challenge: {
    v: { chart: "bb-squeeze", ans: true },
    q: "Find the squeeze and the expansion. Between which candles are the bands narrowest? What happens afterward?",
    steps: ["Look for the narrowest bands.", "Find where they widen again."],
    answer: "The bands are narrowest from about candle 32 to candle 50: a squeeze. After candle 52 they widen quickly and price moves up: expansion. The squeeze did not say which way. This time it was up."
  },
  practice: {
    task: "Add Bollinger Bands (20, 2) to three stocks. For each, mark one squeeze and write: which way did price move after, and did it follow through or fail? Also mark one time price walked a band and note how long it lasted.",
    steps: ["Add the bands", "Mark a squeeze", "Record what happened next", "Mark a band walk"],
    answer: "Direction after squeezes will vary: some up, some down, some false starts. Band walks in strong trends can last many days. That is why a band touch alone is never a signal."
  },
  quiz: [
    { q: "Narrow Bollinger Bands show…", options: ["Low volatility", "High volatility", "A buy signal"], answer: 0, explain: "A squeeze means the market has been calm." },
    { q: "After a squeeze, price will…", options: ["Always go up", "Often move more, but direction is unknown", "Always go down"], answer: 1, explain: "A larger move is more likely, but the direction is not known in advance." },
    { q: "Price touches the upper band in a strong trend. This means…", options: ["Sell now", "Price is stretched; not an automatic sell", "The trend is over"], answer: 1, explain: "Strong trends can ride a band for many days." },
    { q: "Best use of Bollinger Bands for a beginner?", options: ["See volatility change", "Predict tops and bottoms", "Choose targets"], answer: 0, explain: "They are best for seeing calm and wild periods." }
  ],
  rule: "A band touch shows stretch, not a turning point."
};

/* ---------- DAY 44 ---------- */
BOOK.days[44] = {
  title: "MACD",
  time: "45–60 min",
  learn: [
    "Describe MACD as a momentum tool in simple English",
    "Read the MACD line, the signal line and the histogram",
    "Show how MACD lags price",
    "Avoid trading every MACD crossover"
  ],
  why: "MACD is another momentum tool. It is easy to read at a glance. But it is built from moving averages, so it always arrives after price has moved. Knowing its delay protects you from late entries and from many false crossovers.",
  see: { v: { chart: "macd-trend", lab: false }, cap: "Hypothetical Example — ABC Ltd. with a MACD pane below. Look at the two lines and the bars. Watch what happens after the price peak." },
  ask: {
    q: "Near candle 49 the MACD line crosses below its signal line. What does this suggest?",
    options: ["Momentum is fading", "Momentum is rising", "The chart is wrong"],
    answer: 0,
    explain: "Momentum is fading. The recent rise has slowed. It does not say price will fall. It says the push is weaker than before."
  },
  explain: [
    "**MACD** is built from two EMAs (12 and 26 days). The **MACD line** is the 12 EMA minus the 26 EMA.",
    "The **signal line** is a 9-day EMA of the MACD line. The **histogram** is the gap between them.",
    "MACD line above its signal line = momentum is improving. Below = momentum is fading. MACD above zero means the faster average is above the slower one.",
    "MACD **lags**. It confirms what price already did. Use it to gauge momentum, not to predict turns."
  ],
  terms: [
    { t: "MACD", d: "Moving Average Convergence Divergence. A momentum tool made from two EMAs." },
    { t: "Signal line", d: "A smoother line made from the MACD line itself, used for crossovers." }
  ],
  ex1: {
    title: "MACD during a rise and a fade",
    v: { chart: "macd-trend" },
    text: "Hypothetical Example. While price climbs, the MACD line rises and the bars are green. Later, price stops rising. The MACD line crosses below its signal line near candle 49. The trader reads this as fading momentum and may tighten a stop.",
    points: ["Rising: momentum improving", "Cross below signal: momentum fading", "Use it to adjust, not to guess"]
  },
  ex2: {
    title: "The lag problem",
    v: { chart: "macd-lag" },
    text: "Hypothetical Example. XYZ Ltd. peaks near candle 33. The MACD line drops below zero only near candle 46. By then price has already fallen from about ₹141 to about ₹121. MACD told the truth, but late.",
    points: ["Price peaked at about 33", "MACD below zero near 46", "About 13 candles late"]
  },
  bad: {
    title: "Trading every crossover in a choppy market",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. PQR Ltd. goes up and down with no clear levels. MACD crosses its signal line again and again. A trader buys each upward cross and sells each downward cross and gets many small losses. In a choppy market momentum tools keep flipping.",
    points: ["✕ Choppy price", "✕ Crossovers flip often", "✕ Many small losses"]
  },
  failed: {
    title: "MACD improved, trade still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. ABC Ltd. is in an uptrend. MACD turns up from a pullback and the trader buys at ₹100 with a stop at ₹95. The market falls the next day and the stop is hit. Result: −1R. The indicator agreed with the idea. It did not remove risk.",
    points: ["Momentum improved", "Stop hit: −1R", "Planned loss"]
  },
  challenge: {
    v: { chart: "macd-lag", ans: true },
    q: "Where did price turn? Where did MACD finally confirm the fall? How much price had already fallen by then?",
    steps: ["Find the top of the price chart.", "Find where the MACD line drops below zero."],
    answer: "Price turned near candle 33. The MACD line fell below zero near candle 46, about 13 candles later. By then price had already dropped by about ₹20 (from about ₹141 to about ₹121). That is MACD lag."
  },
  practice: {
    task: "Add MACD (12, 26, 9) to a daily chart. Find three upward crossovers. For each write: was price already up a lot before the cross, and what happened over the next ten candles? Then write one sentence about how much of the move you would have missed.",
    steps: ["Add MACD", "Find 3 up-crosses", "Check the move before it", "Check the next 10 candles"],
    answer: "Most up-crosses come after price has already moved. Some work and some are false. A good sentence: MACD confirms momentum late. I use it as a gauge and never as the only reason to trade."
  },
  quiz: [
    { q: "What is MACD built from?", options: ["Two EMAs", "Volume", "ATR"], answer: 0, explain: "MACD is the 12 EMA minus the 26 EMA." },
    { q: "MACD line crosses below its signal line. What does that suggest?", options: ["Momentum is fading", "Buy more", "Price is at a low"], answer: 0, explain: "It shows weaker momentum, not a certain fall." },
    { q: "Why does MACD lag?", options: ["It is built from moving averages", "It is old", "It uses volume"], answer: 0, explain: "Moving averages use past prices, so signals come after the move." },
    { q: "Best MACD use for a beginner?", options: ["Gauge momentum after structure is clear", "Trade every cross", "Set targets"], answer: 0, explain: "Use it as a gauge, not a trigger." }
  ],
  rule: "MACD confirms what price already did. Do not trade every cross."
};

/* ---------- DAY 45 ---------- */
BOOK.days[45] = {
  title: "Indicator Assessment",
  time: "60–90 min",
  learn: [
    "Say what each indicator adds beyond price",
    "Say what each indicator cannot tell you",
    "Spot indicator overload and avoid it",
    "Make a Take or Skip decision with price first and indicators second"
  ],
  why: "You now know six indicators. Today you test yourself. The goal is not to use more indicators. The goal is to know what each one adds and then use as few as possible. Price structure first. Indicators second.",
  see: {
    v: {
      cards: [
        { t: "Moving averages", d: "Trend direction and context", k: "b" },
        { t: "RSI", d: "Momentum (strong or weak recent moves)", k: "v" },
        { t: "Volume", d: "How many traders took part", k: "g" },
        { t: "ATR", d: "How big normal moves are (for stops and sizing)", k: "a" },
        { t: "Bollinger Bands", d: "Calm versus wild periods", k: "b" },
        { t: "MACD", d: "Momentum, with a delay", k: "v" }
      ],
      cap: "Six tools, six jobs. None of them predicts the future."
    },
    cap: "Hypothetical Example — what each indicator adds. Read all six before the question."
  },
  ask: {
    q: "Which indicator adds information about how many traders took part in a move?",
    options: ["Volume", "ATR", "Bollinger Bands"],
    answer: 0,
    explain: "Volume. It is the only one of these that counts shares traded. The others are built from price alone."
  },
  explain: [
    "Most indicators are built from price. They **re-package** price. They add little new information.",
    "**Volume** is different. It adds new information: participation. **ATR** adds a useful measure: normal daily movement.",
    "Using five indicators that all say the same thing does not make a trade stronger. It only makes the chart busier.",
    "Keep it simple. Choose a few tools with different jobs, such as one trend tool, one momentum tool, volume and ATR."
  ],
  ex1: {
    title: "Price first, indicators second",
    v: { chart: "s-ema20-good" },
    text: "Hypothetical Example. ABC Ltd. has higher highs and higher lows (price structure). The 20 and 50 EMAs are aligned and rising. Price pulls back to the 20 EMA. A close above the prior day's high is the trigger. Indicators agree with structure; they did not create the idea.",
    points: ["Structure leads", "EMAs agree", "Trigger is a price event"]
  },
  ex2: {
    title: "What each indicator adds and cannot do",
    v: {
      table: {
        head: ["Indicator", "Adds", "Cannot tell you"],
        rows: [
          ["Moving averages", "Trend direction", "When a trend ends"],
          ["RSI", "Momentum balance", "That 70 or 30 means sell or buy"],
          ["Volume", "Participation", "Direction on its own"],
          ["ATR", "Normal movement size", "Direction"],
          ["Bollinger Bands", "Calm or wild", "Which way a squeeze breaks"],
          ["MACD", "Momentum gauge", "Anything early (it lags)"]
        ]
      },
      cap: "A short guide to keep on your desk."
    },
    text: "Hypothetical Example. A trader prints this table and keeps it next to the screen. Before adding any new indicator the trader asks: what new job does it do?",
    points: ["One job per tool", "Remove tools that repeat"]
  },
  bad: {
    title: "Indicator overload",
    v: {
      cards: [
        { t: "Five momentum tools", d: "RSI, MACD, Stochastic, CCI, Williams %R all say the same thing.", k: "r" },
        { t: "Adding one after each loss", d: "Hunting for a magic filter after losing trades.", k: "r" },
        { t: "Ignoring price", d: "A clean-looking signal on a broken chart.", k: "r" },
        { t: "Waiting for all to agree", d: "By then the move has often happened.", k: "a" }
      ],
      cap: "More lines do not make you right. They make you late."
    },
    text: "Hypothetical Example. A trader adds an indicator after every loss. After a year the chart has ten lines. The trader rarely finds a trade where all agree, and when one does, price is already extended. Complexity did not improve the results.",
    points: ["✕ Overlapping tools", "✕ Late entries", "✕ Rule changes after losses"]
  },
  failed: {
    title: "Everything agreed. The trade lost.",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. PQR Ltd. has aligned EMAs, a low-volume pullback and a calm RSI. A trader buys at ₹100 with a stop at ₹95. Bad news arrives and the stop hits. Result: −1R. Several indicators agreed. The trade still lost. Indicators do not remove risk.",
    points: ["Many clues agreed", "Risk was planned", "−1R"]
  },
  challenge: {
    v: { chart: "confluence-setup", ans: true },
    q: "Name the independent pieces of evidence that line up on this chart before the pullback ends.",
    steps: ["What is the trend?", "Is there a support or resistance zone?", "Where is the 20 EMA?", "How does volume behave on the pullback?"],
    answer: "Four pieces of evidence: (1) price is in an uptrend, (2) the pullback arrives at an old resistance zone that now acts as support, (3) price is near the 20 EMA, and (4) volume is low during the pullback. Trend, level, average and volume are different kinds of evidence, which is better than five similar momentum tools."
  },
  takeskip: {
    v: { chart: "confluence-setup" },
    facts: {
      Market: "NIFTY 50: above rising 50 EMA (hypothetical)",
      Sector: "Strong",
      Trend: "Uptrend, higher highs and higher lows",
      Setup: "Pullback to old resistance (new support) and the 20 EMA",
      Volume: "Low on the pullback",
      Entry: "₹130",
      Stop: "₹122",
      Exit: "₹146 (2R)",
      "Risk/Reward": "1:2"
    },
    answer: "take",
    explain: "Take. Trend, level, average and volume are four different kinds of evidence. The stop is clear below the zone and reward is twice the risk. A loss is still possible, and the plan accepts it."
  },
  identify: [
    { v: { chart: "ema20-whipsaw", lab: false }, q: "What does this chart show around the 20 EMA?", options: ["A healthy trend", "A whipsaw in a sideways market", "A breakout"], answer: 1, explain: "Price keeps crossing a flat 20 EMA. That is a whipsaw and a sign of no trend." },
    { v: { chart: "rsi-divergence-bear", lab: false }, q: "Compare the two price highs with the two RSI highs. What is this?", options: ["Bearish divergence", "Bullish divergence", "Nothing"], answer: 0, explain: "Price makes a higher high while RSI makes a lower high. That is bearish divergence, a warning." },
    { v: { chart: "breakout-vol-weak", lab: false }, q: "Is this breakout strong or weak?", options: ["Strong", "Weak: low volume and it slides back", "A gap"], answer: 1, explain: "Volume is below average and price slides back into the range." },
    { v: { chart: "atr-wild", lab: false }, q: "For the same rupee risk, how would you size this stock compared with a calm one?", options: ["Smaller quantity", "Larger quantity", "Same quantity"], answer: 0, explain: "A higher ATR needs a wider stop, so quantity is smaller for the same risk." },
    { v: { chart: "bb-squeeze", lab: false }, q: "The bands narrow a lot, then widen. What does a squeeze tell you?", options: ["A bigger move is possible; direction is unknown", "Price will fall", "Price will rise"], answer: 0, explain: "A squeeze shows low volatility. Direction is not known in advance." },
    { v: { chart: "macd-lag", lab: false }, q: "What is the main weakness of MACD shown here?", options: ["It lags price", "It is too fast", "It ignores trends"], answer: 0, explain: "The MACD line fell below zero many candles after price peaked." }
  ],
  practice: {
    task: "Make a one-page indicator plan. Choose at most four tools. For each write: its job, what it cannot do, and the price-structure condition you require before you look at it. Then test the plan on three charts and write Take or Skip for each.",
    steps: ["Pick up to 4 tools", "Write job and limit", "Add a price-structure rule", "Test on 3 charts"],
    answer: "A good plan might read: 20/50 EMA for trend, volume for participation, ATR for stop and size, RSI for momentum context. Required first: higher highs and higher lows and a clear level. Your Take or Skip answers should depend on structure first. If an indicator is the only reason to take a trade, skip it."
  },
  quiz: [
    { q: "Which indicator adds information that is not just re-packaged price?", options: ["Volume", "RSI", "MACD"], answer: 0, explain: "Volume counts shares traded. The others are built from price." },
    { q: "Five momentum tools all agree. Is the trade much stronger?", options: ["Yes, much", "Not much — they repeat the same information", "It is guaranteed"], answer: 1, explain: "Similar indicators repeat the same message." },
    { q: "ATR is most useful for…", options: ["Sizing stops and positions", "Predicting direction", "Finding tops"], answer: 0, explain: "ATR measures normal movement, so it helps with stops and quantity." },
    { q: "What comes first?", options: ["Price structure", "Indicators", "Targets"], answer: 0, explain: "Price structure first. Indicators second." },
    { q: "After a loss you want to add a new indicator. Best step?", options: ["Add it right away", "Check whether the rules were followed and whether the tool adds a new job", "Remove stops"], answer: 1, explain: "Do not change rules because of one loss. Start a new version and test it." }
  ],
  rule: "Price first, indicators second, and never more tools than you can explain."
};

/* ---------- CHECKPOINT WEEK 6 ---------- */
BOOK.checkpoints[6] = {
  week: 6,
  after: 42,
  title: "Week 6 Checkpoint: RSI, Volume and ATR",
  topics: ["RSI basics and the 50 level", "RSI divergence", "Volume basics and breakout volume", "Price and volume combinations", "ATR and stop sizing"],
  review: [
    { day: 36, why: "Review if you treated 70 and 30 as automatic signals" },
    { day: 38, why: "Review if divergence confused you" },
    { day: 40, why: "Review strong versus weak breakout volume" },
    { day: 41, why: "Review the four price and volume combinations" },
    { day: 42, why: "Review ATR stops and position size" }
  ],
  quiz: [
    { q: "RSI is 75 in a strong uptrend. Best reading?", options: ["Momentum is strong; not an automatic sell", "Sell now", "RSI is broken"], answer: 0, explain: "Strong stocks can stay above 70 for a long time." },
    { q: "Price makes a higher high but RSI makes a lower high. This is called…", options: ["Bearish divergence", "A gap", "A breakout"], answer: 0, explain: "Price and RSI disagree. Momentum is weaker." },
    { q: "Which breakout is stronger?", options: ["Close above resistance with high volume", "Wick above, close below, low volume", "A move in a flat market"], answer: 0, explain: "A close beyond the level with volume above average gives the best case." },
    { q: "Price falls gently on below-average volume after a big rise. This is often…", options: ["A quiet pullback", "A crash", "A breakout"], answer: 0, explain: "Down on low volume often shows sellers are not very active." },
    { q: "Same rupee risk, wider stop. What happens to quantity?", options: ["It falls", "It rises", "No change"], answer: 0, explain: "Quantity = risk ÷ risk per share. A larger risk per share gives fewer shares." }
  ],
  identify: [
    { v: { chart: "rsi-divergence-fail", lab: false }, q: "RSI made a lower high but price kept rising. What does this show?", options: ["Divergence can fail; it is a warning, not a signal", "Divergence always works", "RSI is useless"], answer: 0, explain: "Price continued up after divergence. That is why you wait for structure to break." },
    { v: { chart: "vol-down-low", lab: false }, q: "After a big rise price drifts down on low volume. How is this usually read?", options: ["A quiet, often healthy pullback", "Heavy selling", "A breakout"], answer: 0, explain: "Volume is below average, so sellers are not very active." },
    { v: { chart: "atr-wild", lab: false }, q: "Compared with a calm stock, this stock needs…", options: ["A wider stop", "A tighter stop", "No stop"], answer: 0, explain: "Its normal daily moves are bigger, so a tight stop would be hit by noise." }
  ],
  takeskip: {
    v: { chart: "base-breakout" },
    facts: {
      Market: "NIFTY 50: uptrend (hypothetical)",
      Sector: "Strong",
      Trend: "Uptrend, then a tight base under resistance",
      Volume: "Breakout day volume far above average",
      Setup: "Close above resistance after a tight base",
      Entry: "₹152",
      Stop: "₹144",
      Exit: "₹168 (2R)",
      "Risk/Reward": "1:2"
    },
    answer: "take",
    explain: "Take. Trend, base, close above resistance and volume expansion all line up. Risk is ₹8 a share and reward is ₹16. The trade can still fail, and the stop accepts that."
  }
};
