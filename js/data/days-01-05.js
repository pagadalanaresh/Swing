window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 1 ================= */
BOOK.days[1] = {
  title: "What Is Swing Trading?",
  time: "45–60 min",
  learn: [
    "Say in one sentence what swing trading is",
    "Tell investing, position trading, swing trading, day trading and scalping apart",
    "See why swing trading fits a person with a full-time job",
    "Set a realistic goal for the next 90 days"
  ],
  why: "Before you learn charts, you must know what game you are playing. Swing trading means holding a stock for days or weeks. It does not need you to watch the screen all day. It also has real risk, and no one can promise returns.",
  see: { v: { chart: "horizon-compare", lab: false }, cap: "Hypothetical Example — one long climb in a stock called ABC Ltd. Look at the whole chart first. Then look at the middle part." },
  ask: {
    q: "Which part of this chart is a swing trader trying to catch?",
    options: ["The whole climb from left to right (years)", "One middle move that lasts days to weeks", "A few minutes inside a single candle"],
    answer: 1,
    explain: "A swing trader tries to catch one 'swing' — one move inside the bigger picture — that lasts days to weeks. The whole climb is for long-term investors. A few minutes is day-trading or scalping territory."
  },
  explain: [
    "**Swing trading** means buying a stock and holding it for a few days to a few weeks. You try to catch one move, not the whole trend.",
    "You use a chart to decide where to enter, where you are wrong (your **stop**), and where to take profit (your **target**).",
    "You check charts once a day, after the market closes. This is why it suits people with a job.",
    "Swing trading is **not** a way to get rich fast. Many beginners lose money. This book teaches a careful process: small risk, written rules, and honest records."
  ],
  terms: [
    { t: "Swing trade", d: "A trade held for days to weeks to catch one price move." },
    { t: "Stop", d: "The price where your trade idea is proven wrong, so you exit." }
  ],
  ex1: {
    title: "Five styles side by side",
    v: { table: { head: ["Style", "Holding time", "Chart check", "Good fit for"], rows: [
      ["Investing", "Years", "Few times a year", "Patient long-term savers"],
      ["Position trading", "Months", "Weekly", "People who like big trends"],
      ["Swing trading", "Days to weeks", "Once a day, after close", "People with a full-time job"],
      ["Day trading", "Minutes to hours; closed the same day", "All day on screen", "Full-time traders"],
      ["Scalping", "Seconds to minutes", "Every second", "Full-time, very fast traders"]
    ] }, cap: "Same market, five different time horizons." },
    text: "Hypothetical Example. Asha works from 9 to 6. She cannot watch screens at work. Day trading and scalping do not fit her life. Swing trading does: she studies charts for 45 minutes in the evening.",
    points: ["✓ Swing trading needs a daily check, not a constant watch", "✓ Holding days lets a move develop", "✕ Holding overnight means gap risk (price can open far from yesterday's close)"]
  },
  ex2: {
    title: "One swing trade, step by step",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 }, cap: "Hypothetical Example. The plan is written BEFORE the trade." },
    text: "Hypothetical Example. ABC Ltd. is in an uptrend. The trader plans to buy at ₹1,000. The stop is ₹950, because below that the idea is wrong. The target is ₹1,100. Risk is ₹50 a share. Reward is ₹100 a share. Risk to reward is 1:2.",
    points: ["Risk ₹50 per share", "Potential reward ₹100 per share", "Risk/Reward 1:2", "Nothing here is a promise — price may hit the stop first"]
  },
  bad: {
    title: "The unrealistic dream",
    v: { cards: [
      { t: "“I will double my money in a month”", d: "No one can promise this. Big targets push you to take big, risky positions.", k: "r" },
      { t: "“I will trade with no stop”", d: "Without a stop, one bad trade can wipe out many good ones.", k: "r" },
      { t: "“I will copy a tip from social media”", d: "You do not know the entry, the stop or the reason. You cannot learn from it.", k: "r" }
    ], cap: "Three beginner ideas to avoid." },
    text: "Hypothetical Example. A beginner starts with ₹50,000 and a goal of ₹50,000 profit in one month. To reach it, the beginner must risk far too much on each trade. One loss ends the plan.",
    points: ["✕ Big promises", "✕ No written plan", "✕ No limit on loss"]
  },
  failed: {
    title: "A good plan that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader bought at ₹100 with a stop at ₹95. Price drifted and then fell to the stop. The loss was ₹5 a share. That is exactly 1R, the planned loss. The idea was reasonable and still failed. Losing small and on plan is normal in swing trading.",
    points: ["✓ Loss was planned (1R)", "✓ Stop was respected", "Losses are a business cost, not a personal failure"]
  },
  challenge: {
    v: { chart: "index-vs-stock", ans: true },
    q: "In the middle of this chart the stock falls for a few days. Where is that, and what could a swing trader check to decide if the drop is dangerous?",
    steps: ["Find the sharp dip.", "Ask: did the whole market fall too?", "Ask: did price recover?"],
    answer: "The dip is the 'market sell-off' around candles 15–20. The stock fell along with the market and then recovered with it. A swing trader checks the market (for example NIFTY 50) because most stocks move with the market."
  },
  practice: {
    task: "Write your own 90-day goal in three lines. Line 1: how many minutes a day you can study. Line 2: one skill you will learn (for example: read a candle). Line 3: the most money you could lose while learning (a small number you can afford).",
    steps: ["Pick study time", "Pick one skill", "Set a loss limit you can afford", "Do not write a profit target"],
    answer: "A good goal sounds like: 'I will study 60 minutes a day. I will learn to read trends. I will paper trade only for the first 90 days, so my real-money loss is ₹0.' A weak goal sounds like: 'I will make ₹1 lakh a month.' Goals about learning and process are in your control. Profit goals are not."
  },
  quiz: [
    { q: "How long does a typical swing trade last?", options: ["Seconds", "Days to weeks", "Many years"], answer: 1, explain: "Swing trades usually last days to a few weeks. Seconds is scalping. Years is investing." },
    { q: "Why does swing trading suit a person with a full-time job?", options: ["It guarantees profit", "You can check daily charts after market close", "It needs no stop"], answer: 1, explain: "You can study the daily chart in the evening and place planned orders. It never guarantees profit and always needs a stop." },
    { q: "A stop-loss is the price where…", options: ["You take profit", "Your trade idea is proven wrong", "You add more shares"], answer: 1, explain: "A stop marks invalidation: if price gets there, the reason for the trade no longer holds, so you exit." },
    { q: "A trade hits its planned stop. What is the best way to see it?", options: ["A failure of the whole method", "A planned cost of trading", "A reason to double the next trade"], answer: 1, explain: "A planned loss is a normal cost. Doubling the next trade after a loss is revenge trading and raises risk." }
  ],
  rule: "Plan the loss before the trade: no stop, no trade."
};

/* ================= DAY 2 ================= */
BOOK.days[2] = {
  title: "How the Stock Market Works",
  time: "45–60 min",
  learn: [
    "Explain what a share is in one sentence",
    "Follow a buy order from your phone to your demat account",
    "Name the main players: company, buyer, seller, exchange, broker, depository",
    "Know why liquidity matters to a trader"
  ],
  why: "You will place real orders one day. If you know the journey of an order, you will understand fills, delays and costs. You will also avoid beginner mistakes like trading stocks that nobody trades.",
  see: { v: { flow: ["You tap BUY", "Broker app", "Exchange (NSE / BSE)", "Matched with a seller", "Trade done", "Shares in your demat account"], cap: "The journey of one buy order." }, cap: "Look at the journey of one order. Which step is the 'meeting place' of buyers and sellers?" },
  ask: {
    q: "Who matches your buy order with someone who wants to sell?",
    options: ["Your broker", "The exchange", "Your demat account"],
    answer: 1,
    explain: "The exchange (NSE or BSE) is the meeting place. Your broker sends your order there. Your demat account only holds the shares after the trade is done."
  },
  explain: [
    "A **company** cuts its ownership into small pieces called **shares**. When you buy a share, you own a tiny part of the company.",
    "Buyers and sellers meet on an **exchange**. In India, the two main ones are the NSE and the BSE.",
    "You cannot go to the exchange yourself. A **broker** sends your order. Your shares are kept safely in a **demat account**, held with a depository: NSDL or CDSL.",
    "Price moves when buyers and sellers disagree. More buyers than sellers pushes price up. More sellers than buyers pushes it down."
  ],
  terms: [
    { t: "Demat account", d: "An account that holds your shares in electronic form." },
    { t: "Liquidity", d: "How easily you can buy or sell without moving the price." }
  ],
  ex1: {
    title: "Who does what?",
    v: { table: { head: ["Player", "Job", "Example"], rows: [
      ["Company", "Issues shares to raise money", "ABC Ltd. (hypothetical)"],
      ["Buyer / Seller", "Wants to buy or sell shares", "You and thousands of others"],
      ["Exchange", "Matches buyers and sellers", "NSE, BSE"],
      ["Broker", "Sends your order to the exchange", "The app you trade on"],
      ["Depository", "Keeps shares in electronic form", "NSDL, CDSL"],
      ["Regulator", "Makes rules and watches the market", "SEBI"]
    ] }, cap: "Six players in every trade." },
    text: "Hypothetical Example. You place a buy order for 10 shares of ABC Ltd. Your broker sends it to the exchange. A seller is found. The trade is done. A day later the shares sit in your demat account.",
    points: ["✓ You never meet the seller", "✓ The exchange matches the two sides", "✓ Your shares are held in your name in the demat account"]
  },
  ex2: {
    title: "A liquid stock vs a thin stock",
    v: { bars: [
      { l: "Liquid stock — shares traded/day", v: 100, t: "Very high", k: "g" },
      { l: "Thin stock — shares traded/day", v: 5, t: "Very low", k: "r" }
    ], cap: "Hypothetical Example / Synthetic Data — relative sizes only." },
    text: "Hypothetical Example. XYZ Ltd. trades a huge number of shares a day. PQR Ltd. trades very few. Buying 1,000 shares of XYZ Ltd. barely moves the price. Buying 1,000 of PQR Ltd. can push the price up while you buy — and down while you sell.",
    points: ["✓ Liquid stock = tight price, easy exit", "✕ Thin stock = big slippage, trapped exits"]
  },
  bad: {
    title: "Three myths that cost money",
    v: { cards: [
      { t: "“The market is a casino”", d: "With rules, small risk and records, trading is a skill. Without them, it behaves like gambling.", k: "r" },
      { t: "“My broker holds my shares”", d: "Your shares sit in your own demat account. The broker only sends orders.", k: "a" },
      { t: "“Cheap stock = easy profit”", d: "A low price per share says nothing about value or risk. Many cheap stocks are very thin.", k: "r" }
    ] },
    text: "Hypothetical Example. A beginner buys PQR Ltd. because it costs only ₹8 a share. Few people trade it. When the beginner wants to sell, there are no buyers near ₹8. The exit price is far worse.",
    points: ["✕ Judging a stock by its low price", "✕ Ignoring liquidity"]
  },
  failed: {
    title: "A normal trade that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The order journey worked perfectly: buy, match, shares in demat. The stock then fell to the planned stop and the trader lost ₹5 a share (1R). A smooth process does not guarantee a profit. It only guarantees you know exactly what happened and what it cost.",
    points: ["✓ Process worked", "✓ Loss was small and planned", "Price can always move against you"]
  },
  challenge: {
    v: { cards: [
      { t: "A  Trade is done", d: "Buyer and seller are matched.", k: "b" },
      { t: "B  You tap BUY in the app", d: "You choose the stock and quantity.", k: "b" },
      { t: "C  Shares appear in demat", d: "Held at NSDL or CDSL.", k: "b" },
      { t: "D  Exchange finds a seller", d: "The order is matched.", k: "b" },
      { t: "E  Broker sends order to the exchange", d: "Your order travels electronically.", k: "b" }
    ], cap: "These five steps are in the wrong order." },
    q: "Put the five steps in the correct order, from first to last.",
    steps: ["Which step starts everything?", "Which step happens last?"],
    answer: "Correct order: B → E → D → A → C. You tap BUY (B), the broker sends the order (E), the exchange finds a seller (D), the trade is done (A), and the shares appear in your demat account (C)."
  },
  practice: {
    task: "Open any broker or exchange website (just look — do not trade). Find three things: the name of a large company, its share price page, and the number of shares traded today (volume). Write them down and say whether you think it is liquid.",
    steps: ["Pick one large well-known company", "Find its price and volume", "Compare with a very small company", "Write: liquid or thin?"],
    answer: "A large, well-known company usually shows a very high volume and a tight gap between buyers and sellers: that is liquid. A tiny company often shows very low volume: that is thin. Use the large company type while learning. Never trade based on the example you looked at today — this is practice only."
  },
  quiz: [
    { q: "What do NSDL and CDSL do?", options: ["Match buyers and sellers", "Hold your shares in electronic form", "Set stock prices"], answer: 1, explain: "They are depositories. They keep shares safely in electronic (demat) form. The exchange matches orders." },
    { q: "Which stock is easier to sell quickly at a fair price?", options: ["A liquid stock", "A thin stock", "Both are the same"], answer: 0, explain: "Liquid stocks have many buyers and sellers, so you can exit close to the last price." },
    { q: "The exchange is…", options: ["Where your shares are stored", "The meeting place that matches buyers and sellers", "Your broker's app"], answer: 1, explain: "The exchange (NSE or BSE) matches orders. Storage is the depository's job." },
    { q: "Price usually rises when…", options: ["More buyers than sellers", "More sellers than buyers", "The company changes its logo"], answer: 0, explain: "When buyers are more eager than sellers, they pay higher prices to get shares." }
  ],
  rule: "Trade only liquid stocks, so you can always get out."
};

/* ================= DAY 3 ================= */
BOOK.days[3] = {
  title: "NSE, BSE, NIFTY 50, and SENSEX",
  time: "45–60 min",
  learn: [
    "Tell the NSE and BSE apart",
    "Explain what an index is in simple words",
    "Know NIFTY 50, SENSEX, NIFTY BANK and NIFTY IT",
    "See why the market's mood matters for your stock"
  ],
  why: "Most stocks move with the market. A great chart in a falling market often fails. Reading the index first is like checking the weather before a trip.",
  see: { v: { chart: "index-vs-stock", lab: false }, cap: "Hypothetical Example — a stock chart. Notice the dip in the middle. Imagine the market also fell then." },
  ask: {
    q: "The stock dipped, then recovered. The whole market also fell and recovered at the same time. What does this suggest?",
    options: ["Stocks often move with the market", "The stock is always independent", "Indices have no effect"],
    answer: 0,
    explain: "Most stocks move along with the market. That is why we check the index (for example NIFTY 50) before we judge a single stock."
  },
  explain: [
    "The **NSE** (National Stock Exchange) and the **BSE** (Bombay Stock Exchange) are the two main exchanges in India. Many companies are listed on both.",
    "An **index** is a basket of stocks that tells you how a group of companies is doing. **NIFTY 50** tracks 50 large companies on the NSE. **SENSEX** tracks 30 large companies on the BSE.",
    "Sector indices follow one industry. **NIFTY BANK** follows banks. **NIFTY IT** follows IT companies.",
    "Rule of thumb: check the market first, then the sector, then the stock."
  ],
  terms: [
    { t: "Index", d: "A basket of stocks used to measure how the market or a sector is doing." },
    { t: "NIFTY 50", d: "An index of 50 large companies on the NSE." }
  ],
  ex1: {
    title: "Which index tells you what?",
    v: { table: { head: ["Index", "Exchange / Type", "What it shows"], rows: [
      ["NIFTY 50", "NSE · broad market", "50 large companies"],
      ["SENSEX", "BSE · broad market", "30 large companies"],
      ["NIFTY BANK", "NSE · sector", "The banking sector"],
      ["NIFTY IT", "NSE · sector", "The IT sector"]
    ] }, cap: "Broad market first. Then the sector." },
    text: "Hypothetical Example. You like a bank stock. You first look at NIFTY 50 (market), then NIFTY BANK (sector), then the stock. If NIFTY BANK is falling hard, even a nice-looking bank chart carries more risk.",
    points: ["✓ Market → Sector → Stock", "✓ One chart is never the whole story"]
  },
  ex2: {
    title: "Green light and red light",
    v: { pair: [{ chart: "uptrend-simple" }, { chart: "downtrend-simple" }], cap: "Left: market in an uptrend. Right: market in a downtrend." },
    text: "Hypothetical Example. On the left, the index makes a series of higher peaks and dips — buyers are active, so long ideas get more support. On the right, the index keeps falling — most long ideas struggle. You do not stop trading forever, but you take fewer and smaller trades.",
    points: ["✓ Uptrend index: look for long setups", "✕ Downtrend index: be careful with long setups"]
  },
  bad: {
    title: "Ignoring the market",
    v: { chart: "false-breakout" },
    text: "Hypothetical Example. ABC Ltd. breaks above resistance and looks perfect. But NIFTY 50 is falling the same week. The breakout lasts two days and then price closes back inside the range. The trader only watched the stock and ignored the market.",
    points: ["✕ Stock chart only", "✕ No check of index or sector", "✓ Better: check market and sector first"]
  },
  failed: {
    title: "Right checks, still a loss",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The market was calm, the sector was fine and the breakout looked strong. The trader entered at ₹121 with a stop at ₹116. Price reversed and hit the stop: −1R. Checking the market improves your odds. It never removes risk.",
    points: ["✓ Market checked", "✓ Stop used", "✕ Trade still lost — that is allowed"]
  },
  challenge: {
    v: { chart: "challenge-hh-hl", ans: true },
    q: "Imagine this is the NIFTY 50 chart. Is it a friendly market for long trades? Why?",
    steps: ["Find the peaks.", "Find the dips.", "Are both rising?"],
    answer: "Yes. The markers show higher highs (HH) and higher lows (HL). The index is in an uptrend, so long ideas have more support. This does not guarantee profits."
  },
  practice: {
    task: "Open a free chart of NIFTY 50, NIFTY BANK and NIFTY IT on any website. For each, write: Up, Down or Sideways. Then write which sector looks strongest. Do this for the last 3 months, daily chart.",
    steps: ["Open NIFTY 50", "Open NIFTY BANK", "Open NIFTY IT", "Write the direction for each"],
    answer: "There is no single right answer because markets change. A good answer names the direction for each index with one reason (for example: 'higher lows since the dip'). The skill is checking all three every time before looking at any stock."
  },
  quiz: [
    { q: "NIFTY 50 tracks…", options: ["50 large NSE companies", "30 BSE companies", "Only banks"], answer: 0, explain: "NIFTY 50 follows 50 large NSE companies. SENSEX follows 30 BSE companies." },
    { q: "Which index follows the banking sector?", options: ["NIFTY IT", "NIFTY BANK", "SENSEX"], answer: 1, explain: "NIFTY BANK is the banking sector index. NIFTY IT follows IT companies." },
    { q: "Why look at the index before a stock?", options: ["Most stocks move with the market", "Indices predict the future", "Brokers force you to"], answer: 0, explain: "Stocks usually rise or fall with the market. The index gives context. It does not predict the future." },
    { q: "What is the right order of checking?", options: ["Stock → Sector → Market", "Market → Sector → Stock", "Sector → Stock → Market"], answer: 1, explain: "Start wide, then narrow down: market, then sector, then the single stock." }
  ],
  rule: "Check the market first, then the sector, then the stock."
};

/* ================= DAY 4 ================= */
BOOK.days[4] = {
  title: "Market, Limit, Stop, and Stop-Limit Orders",
  time: "45–60 min",
  learn: [
    "Choose between a market order and a limit order",
    "Explain a stop-loss order and a stop-limit order",
    "See what can go wrong with each order type",
    "Use ₹ examples to feel the difference"
  ],
  why: "The order type decides the price you actually get. A wrong choice can cost you money before the trade even starts. Stops protect you, but only if you know how they behave.",
  see: { v: { table: { head: ["Order", "In one line", "Main risk"], rows: [
    ["Market", "Buy or sell now at the best available price", "Price may be worse than expected"],
    ["Limit", "Buy or sell only at your price or better", "May never fill"],
    ["Stop (stop-loss)", "Becomes a market order when a trigger price is hit", "Can fill far from the trigger in a gap"],
    ["Stop-limit", "Becomes a limit order when a trigger price is hit", "May not fill at all"]
  ] }, cap: "Four order types in one table." }, cap: "Read the table slowly. Think: which risk worries you most?" },
  ask: {
    q: "ABC Ltd. trades at ₹1,000. You want to buy only if you can pay ₹1,000 or less. Which order do you use?",
    options: ["Market order", "Limit order at ₹1,000", "Stop order at ₹1,000"],
    answer: 1,
    explain: "A limit order protects the price you pay. A market order takes any price. A stop order waits for a trigger and then turns into a market order."
  },
  explain: [
    "A **market order** says: 'Buy now at any price.' It is fast. Price may be a little worse than you saw.",
    "A **limit order** says: 'Buy only at ₹1,000 or lower.' You control the price. The order may never fill.",
    "A **stop (stop-loss) order** waits for a trigger. If price hits ₹950, it turns into a market order to sell. It protects you from bigger losses but can fill below ₹950 in a fast drop.",
    "A **stop-limit order** has two prices: a trigger and a limit. It can fill closer to your price, but it may not fill at all. Order names can differ between brokers (for example SL and SL-M), so check your own app."
  ],
  terms: [
    { t: "Slippage", d: "The difference between the price you expected and the price you got." },
    { t: "Trigger price", d: "The price that activates a stop order." }
  ],
  ex1: {
    title: "The same stock, four orders (₹ examples)",
    v: { table: { head: ["Order", "You set", "What can happen"], rows: [
      ["Market buy", "None", "Last price ₹1,000. You may get ₹1,003."],
      ["Limit buy", "Limit ₹1,000", "Fills at ₹1,000 or lower. If price runs up, no trade."],
      ["Stop-loss sell", "Trigger ₹950", "At ₹950 it becomes a market order. You may get ₹947."],
      ["Stop-limit sell", "Trigger ₹950, limit ₹945", "If price gaps to ₹930, order may not fill."]
    ] }, cap: "Hypothetical Example — ABC Ltd. at ₹1,000." },
    text: "Hypothetical Example. Four traders want the same stock. The market-order trader enters fastest but pays a little extra. The limit-order trader pays the best price but may miss the move. Neither is 'right'. Each has a trade-off.",
    points: ["✓ Market = speed", "✓ Limit = price control", "Choose based on what you fear more: missing the trade or paying extra"]
  },
  ex2: {
    title: "A gap beyond your stop",
    v: { chart: "gap-risk" },
    text: "Hypothetical Example. The stop was ₹112. Overnight bad news makes the stock open far below ₹112. A stop-loss order turns into a market order and fills at the open price. The loss is bigger than the planned 1R. This is called gap risk.",
    points: ["Stop orders are not a guarantee of price", "Gaps happen overnight, especially around news", "Plan for a loss a little bigger than 1R sometimes"]
  },
  bad: {
    title: "Market order on a thin stock",
    v: { cards: [
      { t: "The trap", d: "PQR Ltd. last price ₹50, but few sellers. The best sell price is ₹54.", k: "r" },
      { t: "What the beginner does", d: "Places a market buy order and pays ₹54 — 8% above the last price.", k: "r" },
      { t: "The result", d: "To start even, the stock must now rise 8% first. Slippage ate the edge.", k: "r" }
    ], cap: "Slippage in a thin stock." },
    text: "Hypothetical Example. A beginner uses a market order on a thin stock. The price paid is far above the last traded price. Always use a limit order in a thin stock, or better, avoid thin stocks.",
    points: ["✕ Market orders in thin stocks", "✓ Limit orders protect the price", "✓ Prefer liquid stocks"]
  },
  failed: {
    title: "The stop did its job",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95. Price fell and the stop-loss order sold near ₹95. The loss was ₹5 a share. The trader lost 1R and nothing more. This is the reason to place the stop order. Without it, the trader might hold and lose far more.",
    points: ["✓ Stop order placed at entry", "✓ Loss limited to plan", "✓ No hope, no hesitation"]
  },
  challenge: {
    v: { cards: [
      { t: "1  “I must buy today, speed matters most.”", d: "Liquid large stock, calm market.", k: "b" },
      { t: "2  “I only want ₹1,000 or lower.”", d: "I can wait if price runs away.", k: "b" },
      { t: "3  “If price falls to ₹950, get me out.”", d: "I want a safety exit.", k: "b" },
      { t: "4  “Exit near ₹945 but not below.”", d: "I accept the risk of no fill.", k: "b" }
    ], cap: "Four traders. Four needs." },
    q: "Match each trader to an order: Market, Limit, Stop-loss, Stop-limit.",
    steps: ["Which trader wants speed?", "Which wants price control?", "Which wants a safety exit?", "Which accepts no fill?"],
    answer: "1 = Market order. 2 = Limit order. 3 = Stop-loss order. 4 = Stop-limit order. Trader 4 accepts that the order might not fill if price drops very fast."
  },
  practice: {
    task: "ABC Ltd. trades at ₹500. You want to buy 40 shares. Write: (a) a market order and what slippage of ₹2 per share costs in total; (b) a limit order at ₹498 and one risk of it; (c) a stop-loss with trigger ₹480 and what happens if the stock gaps to ₹470.",
    steps: ["Calculate 40 × ₹2", "Name the limit-order risk", "Describe the gap case"],
    answer: "(a) Slippage cost = 40 × ₹2 = ₹80. (b) Limit at ₹498: you pay no more than ₹498, but if price runs up and never comes back, you do not buy. (c) Stop trigger ₹480 becomes a market order. If the stock gaps to ₹470, you sell near ₹470, so the loss per share is about ₹30 instead of ₹20 — a gap beyond your stop."
  },
  quiz: [
    { q: "Which order gives you control of the price you pay?", options: ["Market", "Limit", "None"], answer: 1, explain: "A limit order fills only at your price or better. A market order takes whatever price is available." },
    { q: "Main risk of a limit order?", options: ["It may never fill", "It always fills worse", "It costs more"], answer: 0, explain: "If price never reaches your limit, the order does not fill and you miss the move." },
    { q: "A stop-loss order turns into a ___ order at the trigger.", options: ["Limit", "Market", "Gift"], answer: 1, explain: "A plain stop-loss becomes a market order, so the fill price can differ from the trigger." },
    { q: "Why can a stop-limit order fail?", options: ["Price may skip past the limit", "It is illegal", "Brokers block it"], answer: 0, explain: "In a fast drop, price can move beyond your limit price. Then there are no buyers at your limit and the order stays unfilled." },
    { q: "Best order type for a thin stock?", options: ["Market order", "Limit order", "No order"], answer: 1, explain: "A limit order protects you from paying a bad price in a thin stock. Even better, avoid thin stocks." }
  ],
  rule: "Know what each order can go wrong with before you click."
};

/* ================= DAY 5 ================= */
BOOK.days[5] = {
  title: "Reading a Stock Chart",
  time: "45–60 min",
  learn: [
    "Name the parts of a chart: price axis, time axis, candles, volume",
    "Know that one candle equals one time period",
    "Understand timeframes: daily, weekly, 4-hour",
    "Spot a high-volume day"
  ],
  why: "A chart is the picture of the fight between buyers and sellers. If you cannot read the parts, every later lesson is hard. Reading a chart is a skill you will use every day.",
  see: { v: { chart: "chart-anatomy", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look: candles on top, bars at the bottom. What could they mean?" },
  ask: {
    q: "On a daily chart, what does one candle show?",
    options: ["One minute of trading", "One day of trading", "One year of trading"],
    answer: 1,
    explain: "On a daily chart, one candle summarises one trading day: the open, high, low and close of that day. The bars at the bottom show how much traded that day."
  },
  explain: [
    "The **price axis** is on the right. It shows the price. The **time axis** is along the bottom.",
    "Each **candle** shows the open, high, low and close for one period. On a daily chart, one candle is one day.",
    "The **volume** bars at the bottom show how many shares traded in that period. Big bars mean many people took part.",
    "A **timeframe** is the period of one candle: 4-hour, daily, weekly. Swing traders mainly use the **daily** chart and check the **weekly** for context."
  ],
  terms: [
    { t: "Timeframe", d: "The time period one candle represents, such as a day or a week." },
    { t: "Volume", d: "The number of shares traded in a period." }
  ],
  ex1: {
    title: "Volume tells how many took part",
    v: { chart: "volume-basics" },
    text: "Hypothetical Example. Look at the bars at the bottom. On two days the volume jumps well above the dashed average line. On both days price made a strong move. Many traders were active, so those moves carry more weight than quiet days.",
    points: ["✓ Dashed line = average volume", "✓ Tall bar = unusually busy day", "✓ Big move + big volume = more serious"]
  },
  ex2: {
    title: "Same stock, different timeframes",
    v: { pair: [{ chart: "weekly-context" }, { chart: "h4-entry" }], cap: "Left: weekly chart. Right: 4-hour chart." },
    text: "Hypothetical Example. The weekly chart (left) shows the big trend and a major resistance zone. The 4-hour chart (right) shows far more noise. Beginners should start with the daily chart and use the weekly for the big picture.",
    points: ["✓ Weekly = big picture", "✓ Daily = main workspace", "✕ 4-hour = noisy for beginners"]
  },
  bad: {
    title: "Zoomed in too far",
    v: { chart: "h4-entry" },
    text: "Hypothetical Example. A beginner looks only at a very short timeframe. Every small wiggle looks important. The trader buys, sells, buys again and pays costs each time. The bigger trend was never checked.",
    points: ["✕ Chasing every wiggle", "✕ More trades = more costs", "✓ Zoom out first, then zoom in"]
  },
  failed: {
    title: "Big volume, still a loss",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader bought after a high-volume up day. The chart looked strong. The next days faded and price hit the stop for −1R. Volume is a clue, not a promise.",
    points: ["✓ Volume checked", "✓ Stop honoured", "Clues improve odds; they do not remove risk"]
  },
  challenge: {
    v: { chart: "chart-anatomy", ans: true },
    q: "Find: (1) one single candle that represents one day, (2) the highest-volume day, (3) the last five days.",
    steps: ["Look at the volume bars for the tallest one.", "Find the candle above it.", "Count five candles from the right edge."],
    answer: "The answer markers show: 'One candle = one day' near candle 12, 'High-volume day' near candle 20 (a tall volume bar), and 'Last 5 days' as the shaded block at the right edge."
  },
  practice: {
    task: "Open a daily chart of any large company. Write down: today's open, high, low, close; whether the last candle is bullish or bearish; and whether yesterday's volume was above or below the average volume.",
    steps: ["Find the last candle", "Read its four prices", "Check volume vs average", "Switch to weekly and compare the direction"],
    answer: "Check yourself: bullish means close above open; bearish means close below open. Volume above the average line means busier than usual. On the weekly chart, check if the direction (up, down, sideways) agrees with the daily. If they disagree, be careful: the bigger timeframe usually wins."
  },
  quiz: [
    { q: "On a weekly chart, one candle shows…", options: ["One day", "One week", "One month"], answer: 1, explain: "A weekly chart summarises each week in one candle." },
    { q: "Tall volume bars mean…", options: ["Many shares traded", "The price is high", "The stock is safe"], answer: 0, explain: "Volume counts shares traded. Tall bars mean many participants, not safety or price level." },
    { q: "Which timeframe is the main workspace for swing traders?", options: ["1-minute", "Daily", "Yearly"], answer: 1, explain: "Daily charts balance detail and noise and fit a daily routine. The weekly adds context." },
    { q: "The price axis is usually on the…", options: ["Right side", "Top", "Nowhere"], answer: 0, explain: "Most chart platforms place the price axis on the right and time along the bottom." }
  ],
  rule: "Zoom out first: weekly for the big picture, daily for the decision."
};
