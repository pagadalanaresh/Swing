window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ---------- DAY 36 ---------- */
BOOK.days[36] = {
  title: "RSI Basics",
  time: "45–60 min",
  learn: [
    "Say in one sentence what RSI measures",
    "Read the 70, 50 and 30 levels on the RSI pane",
    "Explain why RSI above 70 is not an automatic sell",
    "Explain why RSI below 30 is not an automatic buy"
  ],
  why: "RSI is the most popular indicator in the world. It is also the most misused. Many beginners buy at 30 and sell at 70, and lose money. Today you learn what RSI really tells you, so you use it as a helper and not as a trap.",
  see: { v: { chart: "rsi-basics", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Price on top, RSI below. The RSI pane has levels at 70, 50 and 30. Watch how RSI moves with price." },
  ask: {
    q: "The RSI pane has lines at 70, 50 and 30. What are they?",
    options: ["Reference levels: strong momentum above 70, balance at 50, weak momentum below 30", "Orders: sell at 70 and buy at 30", "Price targets in rupees"],
    answer: 0,
    explain: "They are reference levels, not orders. RSI above 70 shows strong recent momentum. Near 50 means balance. Below 30 shows weak recent momentum. What you do next depends on the trend and structure."
  },
  explain: [
    "**RSI** means Relative Strength Index. It runs from 0 to 100. It compares recent up days with recent down days over 14 candles.",
    "High RSI = price has been rising strongly. Low RSI = price has been falling strongly. It measures **momentum**, not value.",
    "Above 70 is often called overbought. Below 30 is often called oversold. These names are misleading. A strong stock can stay above 70 for weeks.",
    "RSI is **not** the same as relative strength between stocks. They only share a name."
  ],
  terms: [
    { t: "RSI", d: "Relative Strength Index. A 0–100 line that measures how strong recent price moves have been." },
    { t: "Momentum", d: "How fast and how strongly price is moving." }
  ],
  ex1: {
    title: "RSI following price swings",
    v: { chart: "rsi-basics" },
    text: "Hypothetical Example. When XYZ Ltd. rises hard, RSI climbs above 70. When it falls hard, RSI drops below 30. In this chart price turned down after the high. But that does not always happen. RSI above 70 only says momentum is strong.",
    points: ["RSI follows momentum", "70 and 30 are zones, not orders", "One chart is not proof"]
  },
  ex2: {
    title: "RSI in a sideways market",
    v: { chart: "rsi-range" },
    text: "Hypothetical Example. When price moves in a range, RSI swings up and down around 50. It reaches the high 60s and low 70s, then falls back to the 30s. In a range the levels are more useful. But the range must be clear first.",
    points: ["Range: RSI oscillates", "Levels work better in ranges", "Still check price levels first"]
  },
  bad: {
    title: "Buying because RSI is low",
    v: { chart: "mean-reversion" },
    text: "Hypothetical Example. ABC Ltd. has fallen hard. RSI is far below 30. A trader says: oversold, so it must rise, and buys. Price keeps collapsing. Oversold does not mean the price must rise. A weak stock can stay oversold for a long time.",
    points: ["✕ Low RSI ≠ buy signal", "✕ Downtrend still in place", "✕ No stop plan"]
  },
  failed: {
    title: "A reasonable RSI-supported pullback that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. PQR Ltd. is in an uptrend. RSI dips toward 50 and turns up while price holds above its 20 EMA. A trader buys at ₹100 with a stop at ₹95. Price then falls to the stop. Result: −1R. RSI supported the idea, but the market still moved against it.",
    points: ["RSI = helper, not a guarantee", "Stop was set before entry", "Result: −1R"]
  },
  challenge: {
    v: { chart: "rsi-trend-zone", ans: true },
    q: "Price is in a strong uptrend. Find two pullbacks. What does RSI do on those pullbacks? Does the trend break?",
    steps: ["Find the two dips in price.", "Look at RSI at the same time.", "Does price make a new high after each dip?"],
    answer: "On both pullbacks (near candles 22 and 47) RSI dips but stays well above 50, to about 63–69 here. The trend holds and price makes new highs. In strong uptrends RSI usually stays in the upper half. This is a synthetic, very smooth chart, so real charts dip more."
  },
  practice: {
    task: "Open a daily chart of any stock with RSI (14). Find one time RSI went above 70 and one time it went below 30. For each, write: what did price do over the next ten candles? Then write one sentence about whether 70 and 30 worked as automatic signals.",
    steps: ["Add RSI (14)", "Find one RSI > 70", "Find one RSI < 30", "Record what price did next"],
    answer: "Results will vary. Some readings will be followed by a turn and some by a continuation. If you wrote that 70 and 30 did not always work, you understood the lesson. RSI is a momentum helper, not an automatic signal."
  },
  quiz: [
    { q: "What does RSI measure?", options: ["Recent momentum of price moves", "Company profit", "Volume"], answer: 0, explain: "RSI measures how strong recent up moves are compared with recent down moves." },
    { q: "RSI is 78 in a strong uptrend. What is the best reading?", options: ["Sell at once", "Momentum is strong; this alone is not a sell signal", "The stock is broken"], answer: 1, explain: "Strong stocks can stay above 70 for a long time." },
    { q: "RSI is 24 in a falling stock. What is true?", options: ["It must bounce tomorrow", "It can stay low while price keeps falling", "It is a guaranteed buy"], answer: 1, explain: "Oversold does not mean the price must rise." },
    { q: "Which is the best use of RSI for a beginner?", options: ["A helper after price structure is clear", "The only signal", "A target price"], answer: 0, explain: "Price structure first, indicators second." }
  ],
  rule: "RSI measures momentum. It does not tell you to buy or sell."
};

/* ---------- DAY 37 ---------- */
BOOK.days[37] = {
  title: "RSI Momentum and the 50 Level",
  time: "45–60 min",
  learn: [
    "Read RSI above and below 50 as a momentum balance",
    "See how RSI behaves in a trending market",
    "See how RSI behaves in a range",
    "Avoid using the 50 level as a stand-alone signal"
  ],
  why: "RSI does not behave the same way in every market. In a trend it stays on one side of 50. In a range it swings around it. If you know which market you are in, the same line tells you very different things.",
  see: { v: { chart: "rsi-trend-zone", lab: false }, cap: "Hypothetical Example — ABC Ltd. in a strong uptrend. Watch where RSI goes on each price pullback." },
  ask: {
    q: "What does RSI do on the pullbacks in this uptrend?",
    options: ["Dips but stays above 50, then turns up", "Falls below 30 each time", "Stays at exactly 50"],
    answer: 0,
    explain: "RSI dips but stays above 50, then turns up with price. In a healthy uptrend RSI often holds in the upper half. A drop below 50 can be an early warning."
  },
  explain: [
    "**50** is the balance line. Above 50, up moves have been stronger than down moves. Below 50, the reverse.",
    "In an **uptrend**, RSI tends to live between about 40 and 80. Pullbacks often end near 40–50. In a **downtrend** it tends to live between 20 and 60.",
    "In a **range**, RSI swings across 50 again and again. A cross of 50 means little there.",
    "So first decide: trend or range? Then read RSI."
  ],
  terms: [{ t: "Balance line", d: "The RSI value of 50, where recent ups and downs are about equal." }],
  ex1: {
    title: "Trending market: RSI stays on one side",
    v: { chart: "rsi-trend-zone" },
    text: "Hypothetical Example. In this smooth synthetic uptrend RSI never falls below 60. Each dip is shallow. The trader reads this as strong momentum and does not treat a dip as danger. Real charts are noisier. RSI often dips toward 40–50 on pullbacks.",
    points: ["✓ RSI holds above 50", "✓ Pullbacks are shallow", "✓ Trend continues"]
  },
  ex2: {
    title: "Ranging market: RSI swings around 50",
    v: { chart: "rsi-range" },
    text: "Hypothetical Example. XYZ Ltd. moves sideways. RSI crosses 50 many times and swings between the 30s and low 70s. The 50 line gives no direction here. Price levels (the top and bottom of the range) matter more.",
    points: ["RSI crosses 50 often", "Direction is unclear", "Use the range edges for levels"]
  },
  bad: {
    title: "Buying every cross above 50",
    v: { chart: "rsi-basics" },
    text: "Hypothetical Example. PQR Ltd. swings up and down. RSI crosses 50 five or six times in a few months. A trader buys each cross above 50 and sells each cross below. The result is a string of small losses. A 50 cross is only useful in a clear trend.",
    points: ["✕ Many crosses", "✕ No clear trend", "✕ Costs and small losses add up"]
  },
  failed: {
    title: "RSI held 50 and the pullback still failed",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. ABC Ltd. is in an uptrend. On a pullback RSI dips to 48 and turns up. A trader buys at ₹100 with a stop at ₹95. Bad market news arrives and price drops through the stop. Result: −1R. The signal was sound. The risk plan made the loss small.",
    points: ["RSI was a helper, not a promise", "Stop was in place", "Result: −1R"]
  },
  challenge: {
    v: { chart: "rsi-range", ans: true },
    q: "Is this market trending or ranging? What would you say about RSI crossing 50 here?",
    steps: ["Look at the price highs and lows.", "Look at RSI swings.", "Does RSI stay on one side of 50?"],
    answer: "It is ranging. Price moves up and down between two levels, and RSI swings between roughly the mid-30s and low 70s, crossing 50 many times. In a range a cross of 50 is not a reliable signal."
  },
  practice: {
    task: "Pick two stocks: one in a clear uptrend, one moving sideways. Add RSI (14) to both. For each, write: how often did RSI cross 50 in the last six months, and did it stay above 40 in the uptrend?",
    steps: ["Pick one trending, one sideways", "Count 50 crosses", "Note RSI's lowest value in the uptrend"],
    answer: "The uptrend stock should show few 50 crosses, and RSI should mostly stay above 40. The sideways stock should show many crosses. That difference is the lesson: RSI behaves differently in trends and ranges."
  },
  quiz: [
    { q: "What does RSI = 50 mean?", options: ["Recent up and down moves are about equal", "Price is at its high", "A buy signal"], answer: 0, explain: "50 is the balance line." },
    { q: "In a healthy uptrend RSI usually…", options: ["Stays mostly in the upper half", "Stays below 30", "Never changes"], answer: 0, explain: "Pullbacks often end near 40–50 in a healthy uptrend." },
    { q: "In a sideways market, RSI crossing 50 is…", options: ["Reliable", "Not very meaningful", "A sell signal"], answer: 1, explain: "In a range RSI crosses 50 often, so the cross has little meaning." },
    { q: "What should you decide before reading RSI?", options: ["Whether the market is trending or ranging", "The target", "The broker"], answer: 0, explain: "RSI reads differently in trends and ranges." }
  ],
  rule: "First decide trend or range, then read RSI."
};

/* ---------- DAY 38 ---------- */
BOOK.days[38] = {
  title: "RSI Divergence",
  time: "50–75 min",
  learn: [
    "Spot bearish divergence: price makes a higher high, RSI makes a lower high",
    "Explain what divergence says about momentum",
    "See why divergence is a warning, not a signal",
    "Combine divergence with a structure break"
  ],
  why: "Divergence is a favourite of many traders. It looks clever. But it fails often if used alone. Today you learn to spot it, and just as important, to see when it does nothing.",
  see: { v: { chart: "rsi-divergence-bear", lab: false }, cap: "Hypothetical Example — ABC Ltd. Compare the two price highs. Then compare the RSI at those two highs." },
  ask: {
    q: "Price made a higher high near candle 48. What did RSI do compared with the first high?",
    options: ["RSI made a lower high", "RSI made a higher high", "RSI did not change"],
    answer: 0,
    explain: "RSI made a lower high. Price went higher but momentum was weaker. This is called bearish divergence. It is a warning that the move is tiring."
  },
  explain: [
    "**Bearish divergence:** price makes a higher high, but RSI makes a lower high. Price is up. Momentum is not.",
    "It is a warning, not a signal. Price can keep rising for a long time after divergence appears.",
    "A better use: wait until **structure** breaks too, for example a lower high and a break of the last higher low.",
    "Divergence helps you tighten a stop on an open trade. It rarely gives a good reason to enter on its own."
  ],
  terms: [{ t: "Divergence", d: "Price and an indicator move in different directions, showing weakening momentum." }],
  ex1: {
    title: "Divergence plus a structure break",
    v: { chart: "dow-reversal" },
    text: "Hypothetical Example. XYZ Ltd. makes a last higher high. The next high is lower. Then price breaks the last higher low. At that point both structure and momentum say the uptrend is in question. Divergence alone was not enough. The break of structure was the real signal.",
    points: ["Lower high = warning", "Break of last higher low = trend in question", "Divergence adds weight, not proof"]
  },
  ex2: {
    title: "Using divergence to protect a trade",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 } },
    text: "Hypothetical Example. A trader is long ABC Ltd. from ₹1,000 with a stop at ₹950 (risk ₹50 a share). Price runs to ₹1,080 and bearish divergence appears. The trader raises the stop to ₹1,030 to lock part of the gain. The trader did not sell on divergence alone.",
    points: ["Warning → tighten the stop", "Still follows a plan", "Reward target was ₹1,100 (1:2)"]
  },
  bad: {
    title: "Four poor ways to use divergence",
    v: {
      cards: [
        { t: "Selling at the first sign", d: "Divergence can appear long before a top.", k: "r" },
        { t: "Ignoring the trend", d: "Divergence in a strong uptrend often fails.", k: "r" },
        { t: "No stop plan", d: "A signal with no invalidation is a guess.", k: "r" },
        { t: "Cherry-picking", d: "Only remembering the divergences that worked.", k: "a" }
      ],
      cap: "Every one of these has cost beginners money."
    },
    text: "Hypothetical Example. A trader sees divergence on PQR Ltd. and sells everything. Price rises another 20% before turning. The trader had no structure break to rely on and no plan. Divergence alone is a poor exit trigger.",
    points: ["✕ Alone it is weak", "✕ Needs context", "✕ Count the failures too"]
  },
  failed: {
    title: "Divergence appeared. Price kept rising.",
    v: { chart: "rsi-divergence-fail" },
    text: "Hypothetical Example. XYZ Ltd. makes a second high with a lower RSI. A trader holding a long raises the stop close to price. Price keeps climbing and the tight stop is hit before the next leg up. The decision followed a plan and was reasonable. The outcome was a smaller gain than holding. Divergence can fail.",
    points: ["Divergence failed here", "Trader followed the plan", "Honest result: gave up some profit"]
  },
  challenge: {
    v: { chart: "rsi-divergence-bear", ans: true },
    q: "Mark the two price highs and compare RSI at both. What word describes this? What is a better confirmation than divergence alone?",
    steps: ["Find the first high and the second high.", "Compare the RSI peaks.", "Did price turn down after the second high?"],
    answer: "The second price high is higher but its RSI peak is lower. That is bearish divergence. In this chart price then fell. A better confirmation is a structure break such as a lower high followed by a break of the last higher low."
  },
  practice: {
    task: "Find three bearish divergences on any chart of your choice. For each, write: did price fall within ten candles, move sideways, or keep rising? Count the outcomes. Then write one rule for how you would use divergence from now on.",
    steps: ["Find 3 divergences", "Record the next 10 candles", "Tally the results", "Write a rule"],
    answer: "Most people see mixed results: some falls, some sideways, some continuation. A good rule is: I use divergence only as a warning to tighten a stop. I need a structure break before I act."
  },
  quiz: [
    { q: "Bearish divergence means…", options: ["Price makes a higher high while RSI makes a lower high", "Both make higher highs", "Both fall"], answer: 0, explain: "Price and RSI disagree. Momentum is weaker than price suggests." },
    { q: "Is divergence a guaranteed reversal signal?", options: ["Yes", "No, it can fail", "Only on Mondays"], answer: 1, explain: "Price can continue after divergence appears." },
    { q: "What adds weight to divergence?", options: ["A break of structure", "More indicators", "A bigger position"], answer: 0, explain: "A lower high and a break of the last higher low give price-based confirmation." },
    { q: "A good use of divergence on an open long is…", options: ["Tighten the stop", "Double the position", "Remove the stop"], answer: 0, explain: "Use it as a warning to protect gains." }
  ],
  rule: "Divergence is a warning. Structure breaking is the confirmation."
};

/* ---------- DAY 39 ---------- */
BOOK.days[39] = {
  title: "Volume Basics",
  time: "45–60 min",
  learn: [
    "Read volume bars under a price chart",
    "Spot normal volume and volume expansion",
    "Use the average-volume line as a yardstick",
    "Say why one big volume bar is not a signal by itself"
  ],
  why: "Price tells you what happened. Volume tells you how many people took part. A move with many participants is more serious than a move with few. Volume is one of the few things that adds information beyond price.",
  see: { v: { chart: "volume-basics", lab: false }, cap: "Hypothetical Example — ABC Ltd. with volume bars below price and a dashed average-volume line. Look for the tall bars." },
  ask: {
    q: "What do the tall volume bars mean?",
    options: ["Many more shares than usual changed hands that day", "The price was high", "The market was closed"],
    answer: 0,
    explain: "Many more shares than usual changed hands. That is called volume expansion. It means more buyers and sellers took part than on a normal day."
  },
  explain: [
    "**Volume** is the number of shares traded in a candle. Each bar sits under its candle.",
    "Compare each bar with **average volume** (the dashed line). Above average = busy day. Below average = quiet day.",
    "Big volume on a big price move shows real interest. Big volume with no price move can mean a battle between buyers and sellers.",
    "Volume does not tell direction by itself. Read it **together** with the candle."
  ],
  terms: [
    { t: "Volume", d: "The number of shares traded during a candle." },
    { t: "Average volume", d: "The usual volume over the last 20 days. Used as a yardstick." }
  ],
  ex1: {
    title: "Normal days and busy days",
    v: { chart: "volume-basics" },
    text: "Hypothetical Example. Most days sit near the dashed average line. A few days, around candles 19 and 31, jump far above it. On these days price made a strong move up. More participants joined.",
    points: ["Normal: near the dashed line", "Expansion: far above it", "Read the candle with the bar"]
  },
  ex2: {
    title: "Volume at a breakout",
    v: { chart: "breakout-close" },
    text: "Hypothetical Example. XYZ Ltd. pushes above resistance and closes strongly. Volume that day is much larger than usual. Many buyers agreed with the move. Tomorrow you learn how to judge strong and weak breakouts.",
    points: ["Close above resistance", "Volume spike", "Participation supports the move"]
  },
  bad: {
    title: "Price up, volume low",
    v: { chart: "vol-up-low" },
    text: "Hypothetical Example. PQR Ltd. rises for eight days, but volume is below average on every day. Few people are taking part. A trader who chases this move may find buyers disappear. Low volume does not mean the move will fail. It only means less support.",
    points: ["✕ Rise on thin participation", "✕ Less conviction", "Look for other evidence"]
  },
  failed: {
    title: "High volume and still a loss",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. ABC Ltd. breaks out on volume above average. A trader enters at ₹121 with a stop at ₹116. Price reverses and the stop is hit: −1R. Volume supported the idea. It could not guarantee it. The trader took the planned loss.",
    points: ["Volume helped the case", "Not a guarantee", "Stop kept the loss at −1R"]
  },
  challenge: {
    v: { chart: "chart-anatomy", ans: true },
    q: "Find the highest-volume day on this chart. What do you notice about the price candle that day?",
    steps: ["Scan the volume pane for the tallest bar.", "Look up at the candle on the same day."],
    answer: "The tallest volume bar is near candle 20. The candle that day is a strong up candle. High volume together with a strong candle shows real participation in the move."
  },
  practice: {
    task: "Add a 20-day average to the volume of any stock chart. Find the five busiest days of the last year. For each one write: did price go up or down that day, and what happened over the next five candles?",
    steps: ["Add average volume", "Find 5 biggest bars", "Note direction", "Note the next 5 candles"],
    answer: "You should find that most busy days come with big candles. Aftermath varies. Some continue and some reverse. The point is that volume shows participation. It does not tell the future."
  },
  quiz: [
    { q: "What is volume?", options: ["Number of shares traded", "Price of a share", "A kind of candle"], answer: 0, explain: "Volume counts how many shares changed hands." },
    { q: "How can you tell volume is high?", options: ["The bar is far above the average line", "The candle is green", "Price is high"], answer: 0, explain: "Compare each bar with the average volume." },
    { q: "A big volume bar with a strong up candle usually shows…", options: ["Strong participation", "A holiday", "A data error"], answer: 0, explain: "A strong move with many shares traded shows broad participation." },
    { q: "Is high volume a guarantee that a breakout will work?", options: ["Yes", "No", "Only in banks"], answer: 1, explain: "It adds support. It cannot remove risk." }
  ],
  rule: "Read volume together with the candle, never alone."
};

/* ---------- DAY 40 ---------- */
BOOK.days[40] = {
  title: "Breakout Volume",
  time: "50–75 min",
  learn: [
    "Tell a strong breakout from a weak one using volume",
    "Check three things: close, volume, and room to run",
    "Explain why a breakout on low volume deserves extra care",
    "Decide Take or Skip with a short breakout checklist"
  ],
  why: "Breakouts are the most exciting setup, and the most often faked. Volume is one of the best ways to filter them. A breakout with many buyers behind it has a better chance than one with few.",
  see: { v: { chart: "breakout-close", lab: false }, cap: "Hypothetical Example — XYZ Ltd. Price pushes above a level it failed to clear before. Look at the volume pane on the breakout day." },
  ask: {
    q: "How would you describe this breakout?",
    options: ["Strong: close above resistance with a volume spike", "Weak: low volume", "Not a breakout"],
    answer: 0,
    explain: "Strong. The candle closes clearly above resistance and volume jumps far above average. Many participants agree with the move."
  },
  explain: [
    "A **strong breakout** has three signs: a clear close above resistance, volume well above average, and a stop that is not too far away.",
    "A **weak breakout** has one or more of these: a wick above resistance but a close below, low volume, or a messy base.",
    "No volume rule is perfect. Some strong breakouts have average volume. Some weak ones have high volume.",
    "Use volume as a **filter**. Combine it with structure and a defined stop."
  ],
  terms: [{ t: "Breakout", d: "A move where price closes beyond a clear support or resistance level." }],
  ex1: {
    title: "A full base-to-breakout picture",
    v: { chart: "base-breakout" },
    text: "Hypothetical Example. ABC Ltd. rises, builds a tight base under resistance, then breaks out on a big volume bar. The four steps are clear: trend, base, resistance, breakout. The stop would sit below the base.",
    points: ["✓ Trend first", "✓ Tight base", "✓ Close above resistance", "✓ Volume spike"]
  },
  ex2: {
    title: "Trade plan after a strong breakout",
    v: { trade: { name: "XYZ Ltd.", entry: 1000, stop: 950, target: 1150, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The numbers show how a plan is built." },
    text: "Hypothetical Example. XYZ Ltd. breaks out. A trader enters at ₹1,000 with a stop below the base at ₹950. Risk is ₹50 a share. A 1% risk on ₹5,00,000 is ₹5,000, so quantity is 100 shares. The target ₹1,150 gives 1:3.",
    points: ["Risk ₹50/share", "Quantity 100", "Reward 1:3"]
  },
  bad: {
    title: "Breakout on weak volume",
    v: { chart: "breakout-vol-weak" },
    text: "Hypothetical Example. PQR Ltd. pushes just above resistance but volume is below average. Price drifts and slides back into the base. A trader who entered at the top has a poor risk-to-reward. Not every move above a line is a real breakout.",
    points: ["✕ Volume under average", "✕ Stalls above the level", "✕ Slides back into the range"]
  },
  failed: {
    title: "A valid breakout that failed",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. ABC Ltd. closes above resistance on higher volume. A trader enters at ₹121 with a stop at ₹116. Two days later price closes back under resistance and hits the stop. Loss: −1R. The setup was valid. Losses are part of the cost of the method.",
    points: ["Valid setup, loss accepted", "Stop below the breakout level", "−1R"]
  },
  challenge: {
    v: { chart: "challenge-breakout", ans: true },
    q: "Is this breakout strong or weak? Give two reasons.",
    steps: ["Where is the close compared with resistance?", "How tall is the volume bar?"],
    answer: "Strong. The candle closes well above the resistance zone and the volume bar is far higher than the days before. Two reasons: a close above the level, and a volume expansion."
  },
  takeskip: {
    v: { chart: "breakout-vol-weak" },
    facts: {
      Market: "NIFTY 50: sideways (hypothetical)",
      Sector: "Neutral",
      Trend: "Base under resistance, no strong move",
      Volume: "Below average on breakout day",
      Setup: "Breakout above ₹112",
      Entry: "₹114",
      Stop: "₹108",
      "Risk/Reward": "1:1.2"
    },
    answer: "skip",
    explain: "Skip. Volume is below average, the market is not helping, and reward is barely above risk. The weak volume and poor risk-to-reward both break the checklist."
  },
  identify: [
    { v: { chart: "challenge-breakout-weak", lab: false }, q: "Is this breakout strong or weak?", options: ["Strong", "Weak", "Cannot say"], answer: 1, explain: "A wick pokes above the level but the candle closes back inside, and volume is low. That is weak." }
  ],
  practice: {
    task: "Find five breakouts on any charts. For each, write the close, volume compared with the 20-day average (above or below), and what price did over the next five candles. Sort them into strong and weak. Did the strong group behave better?",
    steps: ["Find 5 breakouts", "Check close", "Check volume", "Check next 5 candles"],
    answer: "The strong group usually holds better but not always. A small sample cannot prove a rule. That is why you will backtest later. Write down the number of strong ones that worked and the number that failed."
  },
  quiz: [
    { q: "Which is a sign of a strong breakout?", options: ["Close above resistance with high volume", "Wick above, close below", "Low volume"], answer: 0, explain: "A close beyond the level with a big volume bar is the textbook strong sign." },
    { q: "Price wicks above resistance but closes below it. What does that show?", options: ["A weak attempt", "A strong breakout", "A gap"], answer: 0, explain: "The close matters more than the wick." },
    { q: "High volume breakout fails and hits the stop. What is the right view?", options: ["Volume rule is useless", "A valid setup can still lose", "Remove stops"], answer: 1, explain: "Volume improves odds. It does not guarantee outcomes." },
    { q: "How should volume be used?", options: ["As a filter with structure", "As the only signal", "Ignored"], answer: 0, explain: "Use it with structure and a stop." }
  ],
  rule: "Close above the level, volume above average, stop clear — or skip."
};
