window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ---------- DAY 31 ---------- */
BOOK.days[31] = {
  title: "SMA and EMA",
  time: "45–60 min",
  learn: [
    "Say what a moving average is in one sentence",
    "Tell an SMA from an EMA on a chart",
    "Know why a faster average turns earlier but gives more false turns",
    "Use an average as a map of the trend, not as a buy signal"
  ],
  why: "Price structure comes first. Indicators come second. A moving average is the simplest indicator. It smooths noise so the trend is easier to see. If you understand it well, the other indicators become easy.",
  see: { v: { chart: "ma-sma-ema", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart with two lines. Check the legend at the bottom. Look at how each line follows price." },
  ask: {
    q: "Which line hugs the price more closely and turns first?",
    options: ["The EMA 20 (blue, solid)", "The SMA 20 (violet, solid)", "They always move together"],
    answer: 0,
    explain: "The EMA 20. It gives more weight to recent days, so it reacts sooner. The SMA 20 is smoother but slower. Look at the turn near candle 32: the EMA bent down first."
  },
  explain: [
    "A **moving average** is the average closing price of the last N days. It draws one smooth line through the noise.",
    "A **Simple Moving Average (SMA)** treats every day the same. An **Exponential Moving Average (EMA)** gives more weight to recent days.",
    "So the EMA turns sooner. The SMA is smoother but slower. Faster is not better. Faster also means more false turns.",
    "For now, use the average as a **map**. It shows the direction of the trend. It does not say when to buy."
  ],
  terms: [
    { t: "Moving average", d: "The average closing price of the last N days, drawn as a smooth line." },
    { t: "EMA", d: "Exponential Moving Average. An average that gives more weight to recent prices." }
  ],
  ex1: {
    title: "An average describing a trend",
    v: { chart: "ema20-trend" },
    text: "Hypothetical Example. ABC Ltd. rises over fifty days. The 20 EMA slopes up. Each pullback finds buyers near the line. The line describes the trend. It does not predict it.",
    points: ["✓ Line slopes up", "✓ Price stays mostly above the line", "✓ Pullbacks stop near the line"]
  },
  ex2: {
    title: "SMA versus EMA side by side",
    v: {
      table: {
        head: ["", "SMA 20", "EMA 20"],
        rows: [
          ["How it is made", "Plain average of 20 closes", "Average with more weight on recent closes"],
          ["Reaction to new price", "Slower", "Faster"],
          ["Looks like", "Smoother line", "Hugs price more closely"],
          ["Good for", "Calm, long-term context", "Quicker feel for the trend"],
          ["Risk", "Late to show a turn", "More false turns"]
        ]
      },
      cap: "Neither one is better. Pick one and learn it well."
    },
    text: "Hypothetical Example. The same ABC Ltd. chart can carry both lines. The EMA turns first. The SMA confirms later. Many swing traders use the 20 EMA because swings last days to weeks.",
    points: ["Faster = earlier but noisier", "Slower = later but calmer"]
  },
  bad: {
    title: "Using the line in a sideways market",
    v: { chart: "ema20-whipsaw" },
    text: "Hypothetical Example. XYZ Ltd. moves sideways. Price crosses the 20 EMA again and again. A trader who buys every cross above the line gets many small losses. The line is flat. A flat line means no trend, so there is nothing to follow.",
    points: ["✕ Flat line = no trend", "✕ Many false crosses", "✕ Small losses add up"]
  },
  failed: {
    title: "A valid setup that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. PQR Ltd. is in an uptrend above a rising 20 EMA. A trader enters at ₹100 with a stop at ₹95. Risk is ₹5 a share. Price turns down and the stop is hit. The result is −1R. The rules were followed. One loss does not make the average useless.",
    points: ["Risk was planned: ₹5/share", "Loss accepted at the stop", "Result: −1R"]
  },
  challenge: {
    v: { chart: "ma-aligned", ans: true },
    q: "Two EMAs are drawn. Which one is the faster 20 EMA, and which one is the slower 50 EMA? Is price above both?",
    steps: ["Read the legend at the bottom.", "Find the line that hugs price.", "Check where price sits compared with both lines."],
    answer: "The solid blue line that hugs price is the 20 EMA (faster). The dashed amber line farther below is the 50 EMA (slower). Price is above both lines, and both slope up. That is a clean uptrend."
  },
  practice: {
    task: "Open any daily chart. Add a 20 SMA and a 20 EMA. Take a screenshot. Mark one place where the EMA turned before the SMA. Write one sentence: which line would you watch, and why?",
    steps: ["Add both lines", "Find one turn", "Mark which line turned first", "Write one sentence"],
    answer: "You should see the EMA turn first almost every time. Your sentence can name either line. A good one says: I watch the 20 EMA because it reacts faster, and I accept that it also gives more false turns."
  },
  quiz: [
    { q: "What does a 20-day moving average show?", options: ["The average close of the last 20 days", "The highest price of 20 days", "The total volume of 20 days"], answer: 0, explain: "A moving average is the average closing price over the chosen number of days." },
    { q: "Which average reacts faster to new prices?", options: ["SMA", "EMA", "Both react the same"], answer: 1, explain: "The EMA gives more weight to recent days, so it reacts faster." },
    { q: "Price crosses a flat moving average five times in two weeks. What does this suggest?", options: ["A strong trend", "No clear trend", "A sure buy"], answer: 1, explain: "A flat line with many crosses shows a sideways market. There is no trend to follow." },
    { q: "How should a beginner use a moving average today?", options: ["As an automatic buy signal", "As a map of trend direction", "As a profit target"], answer: 1, explain: "Treat it as context. Price structure and risk rules decide the trade." }
  ],
  rule: "A moving average describes the trend. It does not predict it."
};

/* ---------- DAY 32 ---------- */
BOOK.days[32] = {
  title: "20 EMA",
  time: "45–60 min",
  learn: [
    "Spot a healthy pullback to the 20 EMA in an uptrend",
    "See why touching the 20 EMA is not a buy signal",
    "Recognise a whipsaw market where the 20 EMA fails",
    "Describe what a confirming candle adds"
  ],
  why: "The 20 EMA is the most common swing-trading line. It follows about one month of trading days. Many swing traders watch it for pullbacks. But a touch alone is not a trade. You must know when it works and when it does not.",
  see: { v: { chart: "ema20-trend", lab: false }, cap: "Hypothetical Example — ABC Ltd. in an uptrend with a 20 EMA. Look at the three dips. What does price do near the line?" },
  ask: {
    q: "What does price do at each pullback near the 20 EMA?",
    options: ["It bounces and the uptrend continues", "It crashes through the line", "It moves sideways forever"],
    answer: 0,
    explain: "It bounces. Each pullback stopped near the rising line and then price made new highs. This is a healthy pullback in an uptrend."
  },
  explain: [
    "In an uptrend, price does not rise in a straight line. It rises, rests, and rises again. The rests are **pullbacks**.",
    "The 20 EMA often sits near the end of a healthy pullback. Buyers who missed the move step in there.",
    "But **touching the EMA is not enough**. You also need an uptrend, a valid structure (higher highs and higher lows), and a **confirming candle** such as a close above the previous day's high.",
    "In a sideways market the 20 EMA is flat. Price crosses it again and again. This is a **whipsaw**. Skip it."
  ],
  terms: [
    { t: "Pullback", d: "A short move against the trend. In an uptrend, a small dip." },
    { t: "Whipsaw", d: "Price swings back and forth across a line, giving false signals." }
  ],
  ex1: {
    title: "Touch, fail, then a confirmed bounce",
    v: { chart: "pullback-ema20" },
    text: "Hypothetical Example. ABC Ltd. touches the 20 EMA for the first time and keeps falling a little. That touch was not a signal. On the second visit, price touches the line and then closes strongly higher. That confirmation is the entry idea.",
    points: ["First touch: no confirmation, wait", "Second touch: confirming candle", "Stop goes below the pullback low"]
  },
  ex2: {
    title: "Pullback to the EMA with structure intact",
    v: { chart: "challenge-uptrend-pullback" },
    text: "Hypothetical Example. XYZ Ltd. rises, then pulls back to the 20 EMA. The last higher low is still safe. Structure is intact, so the pullback is a candidate. You still need a trigger and a stop.",
    points: ["✓ Uptrend", "✓ Higher low still intact", "✓ Waiting for a trigger"]
  },
  bad: {
    title: "The whipsaw: buying every touch",
    v: { chart: "ema20-whipsaw" },
    text: "Hypothetical Example. PQR Ltd. goes sideways for ten weeks. The 20 EMA is flat. Price touches it, crosses it, and returns many times. A trader who buys each touch is stopped out again and again. No uptrend means no pullback to trade.",
    points: ["✕ EMA is flat", "✕ No higher highs or higher lows", "✕ Touch means nothing here"]
  },
  failed: {
    title: "A good pullback that failed",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. ABC Ltd. pulls back to a rising 20 EMA in a clear uptrend. A trader buys at ₹100 after a confirming candle, with a stop at ₹95. The next day brings bad market news. Price falls and the stop hits. Loss: ₹5 a share, or −1R. The setup was good. The result was a loss. That is normal.",
    points: ["Setup met all rules", "Stop protected the account", "Loss: −1R"]
  },
  challenge: {
    v: { chart: "s-ema20-whipsaw", ans: true },
    q: "Price keeps touching the 20 EMA on this chart. Should you trade the touches? Why or why not?",
    steps: ["Is the 50 EMA rising?", "Are there higher highs and higher lows?", "Does price respect the 20 EMA?"],
    answer: "Skip. The averages are flat and tangled and price crosses them often. There is no uptrend, so a touch of the 20 EMA is not a pullback. The answer is: no trend, no trade."
  },
  practice: {
    task: "Find three charts of stocks in an uptrend. On each one, mark every touch of the 20 EMA over the last six months. For each touch write: bounced, failed, or unclear. Count how many bounced.",
    steps: ["Pick 3 uptrend charts", "Mark each touch", "Label the result", "Count the bounces"],
    answer: "You will probably find that many touches bounced, but several failed. That is the point. A touch alone is not an edge. Write down what the failed touches had in common, for example a broken higher low."
  },
  quiz: [
    { q: "What is a pullback?", options: ["A short move against the trend", "A new trend", "A gap"], answer: 0, explain: "A pullback is a small move against the main trend, for example a dip inside an uptrend." },
    { q: "Price touches the 20 EMA in a healthy uptrend. What should you do first?", options: ["Buy at once", "Wait for confirmation and check structure", "Sell"], answer: 1, explain: "A touch is not a signal. Check structure and wait for a confirming candle." },
    { q: "The 20 EMA is flat and price crosses it often. This is called…", options: ["A breakout", "A whipsaw", "A gap"], answer: 1, explain: "A whipsaw is repeated back-and-forth crossing in a sideways market." },
    { q: "A valid pullback trade hits the stop. What is the best view?", options: ["The rules were wrong", "A normal loss that was planned", "A reason to widen the stop next time"], answer: 1, explain: "A valid setup can still lose. A planned loss at the stop is part of trading." }
  ],
  rule: "Touching the 20 EMA is a reason to look, not a reason to buy."
};

/* ---------- DAY 33 ---------- */
BOOK.days[33] = {
  title: "50-Day Moving Average",
  time: "45–60 min",
  learn: [
    "Use the 50-day average as trend context",
    "Tell healthy from weak by where price sits relative to it",
    "Know why the 50-day average is slower than the 20 EMA",
    "Avoid treating it as an automatic buy or sell signal"
  ],
  why: "The 20 EMA shows the short rhythm. The 50-day average shows the medium trend. It covers about two and a half months. Swing traders use it to answer a simple question: is this stock in good shape, or is it getting weak?",
  see: { v: { chart: "ma50-context", lab: false }, cap: "Hypothetical Example — XYZ Ltd. with a 50-day SMA. Look at where price sits relative to the line in the middle and at the end." },
  ask: {
    q: "What does price falling below the 50-day average at the end of the chart suggest?",
    options: ["The trend is weakening — be careful", "The stock is cheap, so buy", "Nothing at all"],
    answer: 0,
    explain: "It is a caution sign. While price stayed above the line the trend was healthy. A close below it says the medium trend is weakening. It is not a sell signal by itself."
  },
  explain: [
    "The **50-day moving average** is the average close of the last 50 days. It moves slowly.",
    "Price above a **rising** 50-day line is a healthy medium trend. Price below a **falling** line is weak.",
    "The line is also a possible area where pullbacks stop. Sometimes it holds. Sometimes it does not.",
    "Use it as **context**. Structure, levels and risk rules still decide the trade."
  ],
  terms: [{ t: "Trend context", d: "The bigger picture that tells you whether a setup fits the trend." }],
  ex1: {
    title: "Price above both averages",
    v: { chart: "ma-aligned" },
    text: "Hypothetical Example. ABC Ltd. trades above a rising 20 EMA and a rising 50 EMA. The medium trend is healthy. Pullbacks to the 50-day line are candidates for a closer look.",
    points: ["✓ Price above the 50", "✓ 50 is rising", "✓ Medium trend is healthy"]
  },
  ex2: {
    title: "Three ways to read the 50-day line",
    v: {
      cards: [
        { t: "Price above, line rising", d: "Healthy medium trend. Look for pullbacks.", k: "g" },
        { t: "Price below, line falling", d: "Weak trend. Long setups need extra care.", k: "r" },
        { t: "Price crosses back and forth", d: "No clear trend. Often better to skip.", k: "a" }
      ],
      cap: "These are context labels. They are not trade signals."
    },
    text: "Hypothetical Example. A trader makes a watchlist of stocks above a rising 50-day average. This does not mean buy. It only removes the weakest charts so the review is faster.",
    points: ["Use it to filter", "Do not use it to time"]
  },
  bad: {
    title: "The 50-day line in a sideways market",
    v: { chart: "ma-tangled" },
    text: "Hypothetical Example. PQR Ltd. moves in a range. The 20 and 50 averages are tangled. A trader buys every time price touches the 50. The line is flat, so it gives no edge. The trader loses small amounts repeatedly.",
    points: ["✕ Flat 50 line", "✕ Averages tangled", "✕ Touch means little"]
  },
  failed: {
    title: "A pullback to the 50 that did not hold",
    v: { chart: "s-ema20-deep" },
    text: "Hypothetical Example. ABC Ltd. was in an uptrend. It pulls back to the 50 EMA, and a trader enters with a stop just below it. The pullback goes deeper, closes below the 50, and breaks the last higher low. The stop is hit at −1R. The entry was reasonable. The stop did its job.",
    points: ["Entry reason was valid", "Structure broke, so the idea failed", "Loss: −1R"]
  },
  challenge: {
    v: { chart: "s-ema20-good", ans: true },
    q: "Is price above a rising 50 EMA? Where is the pullback, and where would you put the stop?",
    steps: ["Find the 50 EMA (dashed amber).", "Is it rising?", "Find the dip near the 20 EMA.", "Where does the idea become wrong?"],
    answer: "Yes. Price is above a rising 50 EMA. The pullback is near candle 50 where price touches the 20 EMA. The entry idea is a close above the next candle's high, and the stop goes just below the pullback low."
  },
  practice: {
    task: "Pick five stocks from any watchlist. For each, write: price above or below the 50-day average, and is the line rising, flat or falling. Then sort them into Healthy, Weak and Unclear.",
    steps: ["List 5 stocks", "Check price vs 50", "Check slope", "Sort into three groups"],
    answer: "Healthy means price above a rising line. Weak means price below a falling line. Unclear means flat line or frequent crosses. Most watchlists have only a few healthy charts, and that is useful information."
  },
  quiz: [
    { q: "About how many months of trading does a 50-day average cover?", options: ["One", "Two and a half", "Ten"], answer: 1, explain: "50 trading days is roughly two and a half months." },
    { q: "Which chart looks healthiest?", options: ["Price above a rising 50-day line", "Price below a falling 50-day line", "Price crossing a flat line often"], answer: 0, explain: "Price above a rising medium-term average shows a healthy medium trend." },
    { q: "Price closes below the 50-day line once. What is the right reaction?", options: ["Sell everything at once", "Treat it as a caution and check structure", "Ignore all charts"], answer: 1, explain: "One close is a caution, not a final verdict. Check structure and your stop." },
    { q: "The 50-day line is best used as…", options: ["An automatic signal", "Trend context", "A profit target"], answer: 1, explain: "It gives context. It does not replace structure or risk rules." }
  ],
  rule: "Use the 50-day line to judge the trend, not to time the trade."
};

/* ---------- DAY 34 ---------- */
BOOK.days[34] = {
  title: "200-Day Moving Average",
  time: "45–60 min",
  learn: [
    "Explain what the 200-day average shows",
    "Use it as long-term context",
    "State two limits of the 200-day average",
    "See why it must not be used as an automatic buy line"
  ],
  why: "The 200-day average covers about ten months. Many investors and traders watch it to separate long-term strong stocks from long-term weak ones. For a swing trader it is a background check. It tells you who has the wind at their back.",
  see: { v: { chart: "ma200-context", lab: false }, cap: "Hypothetical Example — ABC Ltd. on a long line chart with a 200-day SMA. Look at the second half of the chart." },
  ask: {
    q: "In the second half of the chart price stays above the 200-day line. What does that suggest?",
    options: ["Long-term context is healthy", "The stock must fall soon", "Nothing, the line is useless"],
    answer: 0,
    explain: "The long-term context is healthy. It does not say the stock will keep rising. It only says the big picture is in favour of buyers."
  },
  explain: [
    "The **200-day average** is very slow. It changes direction only after a long move.",
    "Price above a rising 200-day line is a strong long-term picture. Price below it is a weak one.",
    "**Limit 1:** it lags a lot. When price has already fallen far, the line is still high.",
    "**Limit 2:** price can cut through it and return many times. It is not exact. Treat it as a zone of context."
  ],
  terms: [{ t: "Lag", d: "The delay between a price move and the indicator showing it." }],
  ex1: {
    title: "What the 200-day line can and cannot tell you",
    v: {
      table: {
        head: ["It can tell you", "It cannot tell you"],
        rows: [
          ["Is the long-term picture healthy?", "When to buy"],
          ["Which stocks to look at first", "Where to put the stop"],
          ["Whether buyers or sellers lead over months", "What happens next week"]
        ]
      },
      cap: "A map of the big picture."
    },
    text: "Hypothetical Example. A trader has 40 stocks on a watchlist. Only 12 trade above a rising 200-day line. The trader studies those 12 first. The line saved time. It did not give an entry.",
    points: ["Filter, not trigger"]
  },
  ex2: {
    title: "Medium and long lines together",
    v: { chart: "ma50-context" },
    text: "Hypothetical Example. XYZ Ltd. stayed above its 50-day line during a long climb. Then it slipped under. The 200-day line, much slower, was still far below. This shows the 200 is a late warning and the 50 is an earlier one.",
    points: ["50-day: earlier warning", "200-day: slower, bigger picture"]
  },
  bad: {
    title: "Buying because price touched the 200",
    v: { chart: "s-sr-knife" },
    text: "Hypothetical Example. PQR Ltd. falls fast in a downtrend. A trader says: it touched a long-term support, so I buy. Price breaks through and keeps falling. A famous line is not a reason by itself. The trend was down and there was no confirmation.",
    points: ["✕ Falling fast", "✕ No confirming candle", "✕ Level broke"]
  },
  failed: {
    title: "A healthy stock that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. ABC Ltd. sits above a rising 200-day line. A trader buys a valid pullback at ₹100 with a stop at ₹95. Market news hits and the stop is hit. Loss: −1R. The long-term picture was good. A good picture does not stop short-term losses.",
    points: ["Long-term context ≠ short-term guarantee", "Stop limited the loss"]
  },
  challenge: {
    v: { chart: "ma200-context", ans: true },
    q: "Mark the part of the chart where price is clearly above the 200-day SMA. Is the context there healthy or weak?",
    steps: ["Find the 200-day line (it starts late on the chart).", "Look for the stretch where price stays above it."],
    answer: "Price is above the 200-day SMA in the last part of the chart, from about candle 205 to the end. The long-term context there is healthy. The line starts late because it needs 200 days of data."
  },
  practice: {
    task: "Write the 10 stocks you follow. For each, answer one question: is price above or below its 200-day average? Make two lists. Then pick one stock from the above-the-line list and write one reason you would still skip it today.",
    steps: ["List 10 stocks", "Check the 200-day line", "Make 2 lists", "Write one reason to skip"],
    answer: "There is no single right list. A good reason to skip is: price is far above its pullback zone, or the setup has no clear stop. The point is that the 200-day line filters stocks but does not make the trade."
  },
  quiz: [
    { q: "About how many months does a 200-day average cover?", options: ["Two", "Ten", "Twenty"], answer: 1, explain: "200 trading days is roughly ten months." },
    { q: "What is a main limit of the 200-day average?", options: ["It lags a lot", "It reacts too fast", "It is always wrong"], answer: 0, explain: "It is very slow. It confirms big moves late." },
    { q: "Price touches the 200-day line while falling fast in a downtrend. What is the best view?", options: ["Automatic buy", "A level to watch, but wait for confirmation", "A sure bounce"], answer: 1, explain: "A famous line is not a trade. Wait for structure and confirmation." },
    { q: "How should a swing trader use the 200-day line?", options: ["As background context", "As the entry trigger", "As the target"], answer: 0, explain: "It is background context for the long-term trend." }
  ],
  rule: "The 200-day line is the long-term map. It is never the trigger."
};

/* ---------- DAY 35 ---------- */
BOOK.days[35] = {
  title: "20/50 Trend Alignment",
  time: "50–75 min",
  learn: [
    "Recognise clean 20/50 alignment in an uptrend",
    "Recognise tangled averages in a sideways market",
    "Explain why alignment is a filter and not a signal",
    "Decide Take or Skip with an alignment check"
  ],
  why: "When price, the 20 EMA and the 50 EMA line up in order and all slope up, the trend is clear. When they tangle, the market is confused. This check takes five seconds and saves you from many poor trades.",
  see: { v: { chart: "ma-aligned", lab: false }, cap: "Hypothetical Example — ABC Ltd. with a 20 EMA (solid) and a 50 EMA (dashed). Look at the order of the three lines." },
  ask: {
    q: "Which description fits the right half of this chart?",
    options: ["Price above the 20, the 20 above the 50, both rising", "The two averages are tangled", "Price below both averages"],
    answer: 0,
    explain: "Price above the 20, the 20 above the 50, both rising. This is clean alignment. The order is clear and the slope is up."
  },
  explain: [
    "**Alignment** means the lines are in order. In an uptrend: price > 20 EMA > 50 EMA. Both lines slope up.",
    "In a sideways market the lines are **tangled**. They cross each other and run flat.",
    "Alignment is a **filter**. It tells you which charts deserve a closer look. It does not give the entry.",
    "Take only setups where the filter says yes. Skip the tangled charts."
  ],
  ex1: {
    title: "Alignment plus a pullback",
    v: { chart: "s-ema20-good" },
    text: "Hypothetical Example. ABC Ltd. has clean alignment. Price pulls back to the 20 EMA and stays above the 50 EMA. A close above the previous day's high gives a trigger. The stop sits just below the pullback low.",
    points: ["✓ Price > 20 > 50", "✓ Both rising", "✓ Pullback holds above the 50"]
  },
  ex2: {
    title: "Aligned versus tangled",
    v: { pair: [{ chart: "ma-aligned", lab: true }, { chart: "ma-tangled", lab: true }], cap: "Left: aligned and rising. Right: tangled and flat." },
    text: "Hypothetical Example. The same indicators give two very different pictures. On the left the filter says yes. On the right it says no. The filter does not predict. It only separates charts worth a look.",
    points: ["Left: look closer", "Right: skip"]
  },
  bad: {
    title: "Trading a tangled chart",
    v: { chart: "ma-tangled" },
    text: "Hypothetical Example. XYZ Ltd. has averages that keep crossing. A trader says: the 20 just crossed above the 50, that is a buy. A week later the 20 crosses back below. Crosses in a sideways market are noise.",
    points: ["✕ Crossing often", "✕ No slope", "✕ Signals reverse quickly"]
  },
  failed: {
    title: "Perfect alignment, still a loss",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. PQR Ltd. has clean alignment. A trader buys a pullback at ₹100 with a stop at ₹95. The market falls sharply the next day and the stop is hit. −1R. The filter was right. The trade still lost. Risk limits make that loss small.",
    points: ["Filter passed", "Stop hit: −1R", "Account stayed healthy"]
  },
  challenge: {
    v: { chart: "ma-tangled", ans: true },
    q: "Look at the 20 and 50 EMAs on this chart. Is there clean alignment? Would you trade a pullback here?",
    steps: ["Is price above both lines?", "Are the lines in order?", "Do they slope?"],
    answer: "No clean alignment. The averages are tangled and flat after candle 30. Price crosses them often. Skip. The answer is no trend, no pullback trade."
  },
  takeskip: {
    v: { chart: "s-ema20-good" },
    facts: {
      Market: "NIFTY 50: above rising 50 EMA (hypothetical)",
      Sector: "Neutral to strong",
      Trend: "Price > 20 EMA > 50 EMA, both rising",
      Setup: "Pullback to the 20 EMA, close above prior day's high",
      Entry: "₹154",
      Stop: "₹148",
      Exit: "Target ₹166 (2R)",
      "Risk/Reward": "1:2"
    },
    answer: "take",
    explain: "Take. The trend is aligned, the pullback holds above the 50 EMA, the entry has a trigger, and the stop is close with a 1:2 reward. It can still lose, but the rules are met."
  },
  practice: {
    task: "Open ten daily charts of different stocks. Add a 20 EMA and a 50 EMA to each. For every chart write: Aligned Up, Aligned Down, or Tangled. Count how many are aligned up. Keep the screenshots in a folder called Alignment.",
    steps: ["Open 10 charts", "Add the two EMAs", "Label each chart", "Count Aligned Up"],
    answer: "Most people find that only a few charts are cleanly aligned up. Many are tangled. This is normal. A strict filter means fewer trades but cleaner ones."
  },
  quiz: [
    { q: "What is clean uptrend alignment?", options: ["Price > 20 EMA > 50 EMA, both rising", "50 EMA above price", "Averages flat and crossing"], answer: 0, explain: "Order and slope together show a clear uptrend." },
    { q: "The 20 EMA crosses above the 50 EMA in a sideways market. Is that a reliable buy signal?", options: ["Yes, always", "No, crosses are noisy when the market is sideways", "Yes if volume is low"], answer: 1, explain: "In a range the lines tangle and the crosses reverse quickly." },
    { q: "Alignment is best described as…", options: ["A filter", "A guarantee", "A target"], answer: 0, explain: "It tells you which charts deserve a closer look. It does not give an entry." },
    { q: "A perfectly aligned setup hits the stop. What happened?", options: ["The filter is broken", "A normal planned loss", "The chart was fake"], answer: 1, explain: "Good setups can lose. The stop limited the damage." },
    { q: "Averages are tangled and flat. What do you do?", options: ["Skip the pullback trade", "Buy more", "Move the stop"], answer: 0, explain: "No trend means no pullback trade." }
  ],
  rule: "Take pullbacks only when price, the 20 and the 50 line up and slope in the same direction."
};

/* ---------- CHECKPOINT WEEK 5 ---------- */
BOOK.checkpoints[5] = {
  week: 5,
  after: 35,
  title: "Week 5 Checkpoint: Moving Averages",
  topics: ["SMA and EMA", "The 20 EMA and whipsaws", "The 50-day average as context", "The 200-day average and its limits", "20/50 trend alignment"],
  review: [
    { day: 31, why: "Review if you mixed up the SMA and the EMA" },
    { day: 32, why: "Review if you thought a touch of the 20 EMA was a signal" },
    { day: 33, why: "Review if you treated the 50-day line as a trigger" },
    { day: 34, why: "Review the limits of the 200-day line" },
    { day: 35, why: "Review the alignment check" }
  ],
  quiz: [
    { q: "Which average reacts faster to new prices?", options: ["SMA", "EMA", "Neither"], answer: 1, explain: "The EMA gives more weight to recent closes, so it reacts faster." },
    { q: "Price touches the 20 EMA in a healthy uptrend. What comes next?", options: ["Buy immediately", "Check structure and wait for confirmation", "Sell short"], answer: 1, explain: "A touch alone is not a signal." },
    { q: "The 200-day average is mainly…", options: ["A short-term trigger", "A slow, long-term context line", "A profit target"], answer: 1, explain: "It is a slow line that shows the big picture." },
    { q: "Averages tangled and flat. Best action?", options: ["Take pullback trades", "Skip pullback trades", "Widen stops"], answer: 1, explain: "Tangled averages mean no clear trend." },
    { q: "A valid, well-planned trade hits its stop. The result is…", options: ["A mistake in your rules", "−1R, a normal planned loss", "A reason to remove stops"], answer: 1, explain: "Planned losses are part of the process." }
  ],
  identify: [
    { v: { chart: "ma-tangled", lab: false }, q: "What do these two averages tell you?", options: ["Clean uptrend", "No clear trend", "Clean downtrend"], answer: 1, explain: "The 20 and 50 EMAs are tangled and flat. That points to a sideways market." },
    { v: { chart: "ma-aligned", lab: false }, q: "What is the order of the lines on the right?", options: ["Price > 20 > 50", "50 > 20 > price", "All three equal"], answer: 0, explain: "Price is above the 20 EMA and the 20 is above the 50 EMA. That is clean uptrend alignment." },
    { v: { chart: "ema20-whipsaw", lab: false }, q: "What is happening around the 20 EMA?", options: ["A healthy trend", "A whipsaw", "A breakout"], answer: 1, explain: "Price crosses the flat 20 EMA again and again. That is a whipsaw." }
  ],
  takeskip: {
    v: { chart: "s-ema20-deep" },
    facts: {
      Market: "NIFTY 50: sideways (hypothetical)",
      Sector: "Weak",
      Trend: "Uptrend broke: price closed below the 50 EMA",
      Setup: "Deep pullback below both EMAs",
      Entry: "₹112",
      Stop: "₹106",
      Exit: "₹124",
      "Risk/Reward": "1:2"
    },
    answer: "skip",
    explain: "Skip. The pullback has already broken below the 50 EMA and structure is damaged. A 1:2 ratio on paper does not fix a broken trend."
  }
};
