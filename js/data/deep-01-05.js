window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[1] = {
  sections: [
    {
      h: "Four ways to hold a stock",
      p: [
        "The big difference between styles is how long you hold. An investor may hold for years. A position trader holds for months. A swing trader holds for a few days to a few weeks. A day trader sells before the market closes. A scalper trades in minutes.",
        "Shorter holding means more screen time, more speed and more stress. Longer holding means you depend more on the business and the economy. Swing trading sits in the middle. You use charts, but you do not need to watch every tick.",
        "Swing trading needs about 45 to 90 minutes a day for study and planning. You can do it after work. You decide your entry, stop and target in the evening, then place orders in advance. Overnight gaps can still hurt, so risk must be planned."
      ],
      tipT: "Think of a shopkeeper",
      tip: "An investor is like the owner who builds a shop and keeps it for years. A swing trader is like a wholesaler who buys mangoes before the season peaks and sells them in a few weeks. He does not own the orchard. A day trader is like the vendor who must sell out by evening.",
      v: { table: { head: ["Style", "Holding time", "How often you look", "What you aim for"], rows: [["Investing", "Years", "Weekly or monthly", "Growth of a good business"], ["Position trading", "Months", "Weekly", "One big trend"], ["Swing trading", "Days to weeks", "Once a day, after close", "One move inside a trend"], ["Day trading", "Same day", "All day", "Small intraday moves"], ["Scalping", "Minutes", "Every second", "Tiny price gaps"]] }, cap: "Hypothetical comparison. No style is better. Pick the one that fits your life." }
    },
    {
      h: "What swing trading really asks of you",
      p: [
        "Swing trading asks for time, money and mind. Time: a daily routine of reviewing charts. Money: only capital you can afford to risk. Mind: you must accept small losses calmly and follow your own rules.",
        "Costs are real. Brokerage, taxes, other charges and slippage eat into every trade. A trade that makes 1% on paper may make less after costs. This is why we test rules with costs included, later in the book.",
        "Many beginners lose money in their first year. It is not because they are stupid. It is because they trade without a plan, size too big, and chase tips. This course is built to fix exactly those habits."
      ],
      v: { cards: [{ t: "Time", d: "45–90 minutes a day. Weekends for review.", k: "b" }, { t: "Money", d: "Only money you can afford to put at risk. Never rent money.", k: "a" }, { t: "Mind", d: "Accept small losses. Follow written rules.", k: "v" }, { t: "Risk", d: "Losses, gaps and costs are part of the game.", k: "r" }], cap: "Four things every swing trader must bring." }
    },
    {
      h: "Why small losses matter more than big wins",
      p: [
        "You cannot control whether the next trade wins. You can control how much you lose if it fails. That is why every trade needs a stop and a planned risk before you click buy.",
        "Look at a hypothetical account of ₹5,00,000. If you risk 1% per trade, one loss costs ₹5,000. Five losses in a row cost ₹25,000, which is 5% of the account. You are hurt, but you are still in the game.",
        "Now risk 10% per trade, which is ₹50,000. Five losses in a row cost ₹2,50,000. That is half your account. A rough patch can end your career. Small risk keeps you alive long enough to learn."
      ],
      tipT: "Think of it like this",
      tip: "Batters who swing at every ball get out early. Good batters play the safe ball, leave the risky one, and stay at the crease. Surviving is the first job.",
      v: { bars: [{ l: "After 1 loss at 1% risk", v: 1, t: "−1%", k: "r" }, { l: "After 3 losses at 1% risk", v: 3, t: "−3%", k: "r" }, { l: "After 5 losses at 1% risk", v: 5, t: "−5%", k: "r" }, { l: "After 5 losses at 10% risk", v: 50, t: "−50% (roughly)", k: "r" }], cap: "Example / Synthetic Data. Losses shown as a share of the account. Simple addition, no compounding." }
    },
    {
      h: "Realistic goals for your first 90 days",
      p: [
        "Do not set a profit goal for the first 90 days. Set a process goal. For example: finish every lesson, read 100 charts, and follow your rules on your first 20 practice trades. Skill comes before money.",
        "Move in stages. First learn. Then practise on paper with no real money. Then, if you choose, trade very small size. At every stage, write a journal. A journal turns mistakes into lessons.",
        "No one can promise returns. Markets can fall, gap and surprise you. If someone promises quick, safe profits, be careful. This book teaches a careful method, not a shortcut."
      ],
      v: { steps: ["Learn the language of charts (Days 1–30)", "Learn indicators as helpers, not magic (Days 31–45)", "Learn setups with exact rules (Days 46–60)", "Learn risk and trade management (Days 61–75)", "Build, test and paper trade a system (Days 76–90)"], cap: "The 90-day path. Real money comes only after testing." }
    }
  ],
  mistakes: [
    "Mistake: expecting fast riches. → Fix: set a process goal, such as following your rules on 20 trades.",
    "Mistake: buying without knowing where you are wrong. → Fix: write the stop first, then decide the quantity.",
    "Mistake: following tips from social media. → Fix: trade only setups that match your written rules.",
    "Mistake: using money you need for rent or fees. → Fix: use only spare capital you can afford to lose."
  ],
  recap: [
    "Swing trading holds a stock for days to weeks and uses the daily chart.",
    "It suits people with a job, but it still has real risk, costs and gaps.",
    "Small, planned losses keep you in the game. Big risk can end it fast.",
    "Set process goals first. Profit follows good process, not the other way around.",
    "No stop, no trade."
  ]
};

BOOK.deep[2] = {
  sections: [
    {
      h: "The journey of one share order",
      p: [
        "When you press buy, a lot happens in a second. Your order goes from your phone to your broker, then to the exchange. The exchange looks for a seller at your price. When it finds one, the trade is done.",
        "The shares do not move right away. Settlement usually takes one working day. This is called T+1. After that, the shares appear in your demat account and the money leaves your bank account.",
        "Knowing this journey helps you in two ways. You understand why an order may fill late or in parts. And you see why you must choose a broker that is registered and reliable."
      ],
      v: { steps: ["You decide to buy 10 shares of ABC Ltd.", "You place the order in your broker app", "The broker sends it to the exchange (NSE or BSE)", "The exchange matches it with a seller", "You get a trade confirmation", "Next working day (T+1): shares reach your demat account, money leaves your bank"], cap: "Hypothetical order journey. Exact timing can differ for special cases." }
    },
    {
      h: "Broker, demat, exchange: who does what?",
      p: [
        "You cannot walk into the exchange. A **broker** is your agent. The broker sends your order and may charge brokerage. Brokers must be registered with the market regulator, SEBI.",
        "A **demat account** holds your shares in electronic form. In India, two depositories keep these records: NSDL and CDSL. Your broker opens the demat for you. You can see your holdings in the app.",
        "The **exchange** is the marketplace. It matches buyers and sellers with strict rules. Prices are shown to everyone at the same time, so no one gets a secret price."
      ],
      tipT: "Think of it like this",
      tip: "Your bank locker keeps your gold safe. Your demat account keeps your shares safe. The broker is the agent who goes to the market for you. The exchange is the mandi where the deal happens.",
      v: { cards: [{ t: "Broker", d: "Sends your orders. Charges brokerage. Must be SEBI-registered.", k: "b" }, { t: "Demat account", d: "Holds your shares electronically (NSDL or CDSL).", k: "g" }, { t: "Exchange", d: "NSE or BSE. Matches buyers and sellers.", k: "v" }, { t: "Regulator (SEBI)", d: "Makes the rules and watches the market.", k: "a" }], cap: "Four players in every trade." }
    },
    {
      h: "Who sets the price? The order book",
      p: [
        "Price is not fixed by a company. It is set by buyers and sellers. The exchange keeps a list of buy orders (bids) and sell orders (asks). The best bid and the best ask are the live prices.",
        "The gap between them is the **spread**. In the table below the best bid is ₹998 and the best ask is ₹1,000. The spread is ₹2. If you buy at the market, you pay ₹1,000. If you sell at the market, you get ₹998.",
        "A spread is a hidden cost. Liquid stocks have tight spreads, often ₹0.05 or ₹0.10. Illiquid stocks can have wide spreads. A wide spread means you lose a little on entry and a little on exit."
      ],
      v: { table: { head: ["Side", "Price", "Quantity waiting"], rows: [["Ask (sellers)", "₹1,001", "300"], ["Ask (sellers)", "₹1,000", "150"], ["Bid (buyers)", "₹998", "200"], ["Bid (buyers)", "₹997", "500"]] }, cap: "Hypothetical order book for ABC Ltd. Spread = ₹1,000 − ₹998 = ₹2." }
    },
    {
      h: "Liquidity: can you get out?",
      p: [
        "**Liquidity** means how easily you can buy or sell without moving the price. A liquid stock has many buyers and sellers all day. An illiquid stock may trade only a few thousand shares.",
        "Look at the bars below. If Tiny Ltd. trades only 5,000 shares a day and you hold 2,000, you are 40% of the daily volume. When you sell, you push the price down yourself. You may not get out at the price you see.",
        "Beginners are attracted by cheap, fast-moving small stocks. They forget the exit. This book uses liquid stocks first. Your first rule is: never trade a stock you cannot sell quickly."
      ],
      v: { bars: [{ l: "Big Ltd. (large company)", v: 2000000, t: "20,00,000 shares/day", k: "g" }, { l: "Mid Ltd.", v: 200000, t: "2,00,000 shares/day", k: "b" }, { l: "Tiny Ltd.", v: 5000, t: "5,000 shares/day", k: "r" }], cap: "Example / Synthetic Data. Average shares traded per day." }
    }
  ],
  mistakes: [
    "Mistake: ignoring costs like brokerage and spread. → Fix: include costs in every plan and every test.",
    "Mistake: trading stocks with very low volume. → Fix: check average daily volume before you plan a trade.",
    "Mistake: choosing a broker only for the lowest fee. → Fix: check that the broker is SEBI-registered and the app is reliable.",
    "Mistake: thinking the price on screen is guaranteed. → Fix: remember the spread. Buy at the ask, sell at the bid."
  ],
  recap: [
    "An order goes from you to your broker to the exchange, then settles about T+1.",
    "Your shares live in a demat account (NSDL or CDSL).",
    "Price comes from buyers and sellers. The gap between best bid and ask is the spread.",
    "Liquidity decides whether you can exit. Trade liquid stocks.",
    "Every trade has costs. Plan for them."
  ]
};

BOOK.deep[3] = {
  sections: [
    {
      h: "Exchange versus index: two different things",
      p: [
        "People mix these up. An **exchange** is a marketplace. The NSE and the BSE are exchanges. Companies list their shares there, and traders buy and sell them.",
        "An **index** is a scoreboard. It is one number that shows how a group of stocks is doing. NIFTY 50 is an index of 50 large companies on the NSE. SENSEX is an index of 30 large companies on the BSE.",
        "You cannot buy 'the NIFTY' directly like a share. It is a measure. It tells you the mood of the market. Swing traders read it as a weather report before they step out."
      ],
      v: { table: { head: ["Name", "What it is", "Where", "How many companies"], rows: [["NSE", "Exchange (marketplace)", "Mumbai", "Thousands listed"], ["BSE", "Exchange (marketplace)", "Mumbai", "Thousands listed"], ["NIFTY 50", "Index (scoreboard)", "Based on NSE", "50 large companies"], ["SENSEX", "Index (scoreboard)", "Based on BSE", "30 large companies"], ["NIFTY BANK", "Sector index", "Based on NSE", "Large banks"], ["NIFTY IT", "Sector index", "Based on NSE", "Large IT companies"]] }, cap: "Exchanges are places. Indices are numbers." }
    },
    {
      h: "How an index is built, in simple steps",
      p: [
        "An index picks big, liquid companies. Each company gets a **weight**. Bigger companies get a bigger weight. One number is then calculated and updated through the day.",
        "Here is a tiny hypothetical index with three stocks. Stock A has weight 50% and rises 2%. Stock B has weight 30% and falls 1%. Stock C has weight 20% and is flat. The index change is 0.5 × 2 + 0.3 × (−1) + 0.2 × 0 = 1 − 0.3 = +0.7%.",
        "Notice that the biggest company moves the index the most. So an index can rise even when most stocks fall, if a few heavy stocks rise. Always look at your own stock as well."
      ],
      v: { table: { head: ["Stock", "Weight", "Move today", "Contribution"], rows: [["A Ltd.", "50%", "+2%", "+1.0%"], ["B Ltd.", "30%", "−1%", "−0.3%"], ["C Ltd.", "20%", "0%", "0.0%"], ["Index total", "100%", "", "+0.7%"]] }, cap: "Example / Synthetic Data. Contribution = weight × move." }
    },
    {
      h: "Market, then sector, then stock",
      p: [
        "Most stocks move with the market. In a strong market, even average stocks rise. In a falling market, even good charts often fail. That is why swing traders check the market first.",
        "Next check the sector. If NIFTY BANK is falling, a bank stock faces a headwind. If NIFTY IT is rising, an IT stock has a tailwind. Then check your stock's own chart.",
        "This funnel does not give guarantees. A strong stock can rise in a weak market. A weak stock can fall in a strong market. But the odds are easier when market, sector and stock agree."
      ],
      tipT: "Think of it like this",
      tip: "Before leaving home you check the sky. Then you check the road. Then you check your scooter. You do all three, in that order.",
      v: { flow: ["Market (NIFTY 50)", "Sector (NIFTY BANK / IT)", "Stock chart", "Entry, stop, size"], cap: "The funnel from the biggest picture to the trade." }
    },
    {
      h: "A 5-minute market check you can do every evening",
      p: [
        "Open the daily chart of NIFTY 50. Ask one question: is it making higher highs and higher lows, lower highs and lower lows, or moving sideways? You learn this in Days 11 to 14.",
        "Then do the same for the sector index that matches your stock. Write the answers in your journal in one line each. This takes five minutes and builds a habit.",
        "Use the result to set your risk. Many traders take normal size in an up market, smaller size in a sideways market, and mostly wait in a down market. This is a risk habit, not advice or a prediction."
      ],
      v: { cards: [{ t: "Market trending up", d: "Setups have better odds. Use your normal planned risk.", k: "g" }, { t: "Market sideways", d: "Be picky. Consider smaller size or fewer trades.", k: "a" }, { t: "Market trending down", d: "Long setups fail more often. Waiting is a position too.", k: "r" }], cap: "A simple risk habit. Rules should be written down before you trade." }
    }
  ],
  mistakes: [
    "Mistake: treating an index like a stock you can buy. → Fix: remember it is a scoreboard, not a company.",
    "Mistake: ignoring a falling market because your chart looks perfect. → Fix: check the market and sector first.",
    "Mistake: thinking the index shows every stock. → Fix: heavy stocks move the index most. Check your own stock too.",
    "Mistake: predicting the market from one day. → Fix: look at the trend over weeks, using highs and lows."
  ],
  recap: [
    "NSE and BSE are exchanges. NIFTY 50 and SENSEX are indices.",
    "An index is a weighted scoreboard of large companies.",
    "Sector indices (NIFTY BANK, NIFTY IT) show the mood of one industry.",
    "Check market, then sector, then stock.",
    "The index sets the weather. It does not decide your trade."
  ]
};

BOOK.deep[4] = {
  sections: [
    {
      h: "Market order: speed over price",
      p: [
        "A market order says: buy or sell right now at the best available price. It almost always fills. That is its strength. Its weakness is that you do not control the price.",
        "Suppose you want to buy 400 shares of ABC Ltd. The sellers are 150 shares at ₹1,000 and 250 shares at ₹1,001. Your order takes the cheapest first. Your average price is (150 × 1,000 + 250 × 1,001) ÷ 400 = ₹1,000.63.",
        "On calm, liquid stocks the difference is tiny. On fast or thin stocks, a market order can fill far from the price you saw. That extra cost is called slippage."
      ],
      v: { table: { head: ["Fill", "Quantity", "Price", "Cost"], rows: [["Fill 1", "150", "₹1,000", "₹1,50,000"], ["Fill 2", "250", "₹1,001", "₹2,50,250"], ["Total", "400", "Average ₹1,000.63", "₹4,00,250"]] }, cap: "Hypothetical market buy of 400 shares. Average = ₹4,00,250 ÷ 400." }
    },
    {
      h: "Limit order: price over certainty",
      p: [
        "A limit order says: buy only at this price or lower, or sell only at this price or higher. You control the price. The order waits until the market comes to you.",
        "The risk is that it may never fill. Suppose you place a buy limit at ₹990 while the stock trades at ₹1,000. If price never dips to ₹990 and runs up to ₹1,050, you miss the move. You saved on price but lost the trade.",
        "Limit orders can also fill in parts. You may get 60 of 100 shares and wait for the rest. Always check your order status, and know whether the order is valid for the day or longer."
      ],
      v: { chart: "breakout-no-retest", cap: "A limit order waiting for a pullback can miss a move that never comes back. Hypothetical example." }
    },
    {
      h: "Stop-loss and stop-limit: protecting the downside",
      p: [
        "A **stop-loss order** has a trigger price. Suppose you bought at ₹1,000 and set a trigger at ₹950. If price touches ₹950, the order turns into a market order to sell. It protects you from a bigger loss.",
        "But it does not promise ₹950. If price gaps down overnight to ₹940, the market order fills near ₹940. Your loss is bigger than planned. This is **gap risk**. It is real and no order type removes it.",
        "A **stop-limit order** has a trigger and a limit, for example trigger ₹950 and limit ₹945. It will not sell below ₹945. In a fast fall to ₹940, it may not fill at all, and you stay in the trade. Neither type is perfect."
      ],
      v: { table: { head: ["Order", "What happens if the stock gaps to ₹940", "Result"], rows: [["Stop-loss (market after trigger)", "Sells near ₹940", "Loss about ₹60/share. Out of the trade."], ["Stop-limit (trigger ₹950, limit ₹945)", "Cannot sell below ₹945, so it may not fill", "Still holding at ₹940. Loss is open."]] }, cap: "Hypothetical entry ₹1,000. Planned risk was ₹50/share." }
    },
    {
      h: "Choosing the right order for each job",
      p: [
        "Match the order to the job. For entering when you do not want to miss the move, a market order or a stop-limit above resistance is common. For entering at a pullback price, a limit order fits.",
        "For exits, a stop-loss protects you from big losses. For profit targets, a limit order sells at your price. Many traders use both for one trade. Remember that order names and rules differ between brokers, such as SL and SL-M.",
        "Practise with the smallest quantity or on paper first. Learn how your own broker app behaves. A wrong click costs real money. Slow down for the first ten orders."
      ],
      v: { table: { head: ["Job", "Common order", "Watch out for"], rows: [["Enter fast, accept price", "Market", "Slippage"], ["Enter only at a good price", "Limit", "May never fill"], ["Cut a loss", "Stop-loss", "Gap below the trigger"], ["Control the exit price", "Stop-limit", "May not fill in a fast fall"], ["Take profit at a target", "Limit (sell)", "May miss a higher target"]] }, cap: "Every order has a trade-off." }
    }
  ],
  mistakes: [
    "Mistake: using a market order on a thin stock. → Fix: check the spread and volume, or use a limit order.",
    "Mistake: placing a limit so far away that it never fills. → Fix: decide in advance if missing the trade is acceptable.",
    "Mistake: believing a stop-loss guarantees the exit price. → Fix: plan for gaps and size smaller.",
    "Mistake: clicking without reading the order ticket. → Fix: check side, quantity, price and type every time."
  ],
  recap: [
    "Market order: fast, price not controlled. Limit order: price controlled, fill not guaranteed.",
    "A stop-loss turns into a market order after the trigger and can fill worse in a gap.",
    "A stop-limit controls price but may not fill at all.",
    "Match the order type to the job, and learn your broker's rules.",
    "Know what each order can go wrong with before you click."
  ]
};

BOOK.deep[5] = {
  sections: [
    {
      h: "The three axes: price, time and volume",
      p: [
        "Every chart has three basic parts. The **price axis** is on the right and shows the price. The **time axis** is along the bottom and shows when. The **volume** bars at the bottom show how many shares traded.",
        "Price tells you where. Time tells you when. Volume tells you how many people took part. A price move on high volume has more people behind it than the same move on low volume.",
        "Read a chart from left to right, like a book. The left shows the past. The right shows the latest candle. Your decision is about what happens just after the right edge."
      ],
      v: { cards: [{ t: "Price axis (right)", d: "Shows rupee levels. Support and resistance sit on it.", k: "b" }, { t: "Time axis (bottom)", d: "Each candle is one period, such as one day.", k: "a" }, { t: "Volume (bottom bars)", d: "How many shares traded. Big bars mean strong interest.", k: "g" }], cap: "The three parts of every chart." }
    },
    {
      h: "Timeframes: zoom out, then zoom in",
      p: [
        "A **timeframe** is the time one candle covers. A daily candle covers one day. A weekly candle covers one week. A 4-hour candle covers four hours. The same stock looks different on each.",
        "Swing traders work mainly on the daily chart. There are about 250 trading days in a year, so a daily chart of one year has around 250 candles. Always zoom out to the weekly chart first for the big picture.",
        "The weekly chart shows the main trend and the big levels. The daily chart gives your decision and entry. Shorter charts add noise and can make you overtrade. Use them only to fine-tune, if at all."
      ],
      tipT: "Think of it like this",
      tip: "Looking at a map: first you open the whole country, then your city, then your street. You do not drive using only the street view.",
      v: { chart: "weekly-context", cap: "A weekly chart (one candle = one week) shows the long trend and a big resistance area. Hypothetical example." }
    },
    {
      h: "How to read any chart in five steps",
      p: [
        "Step one: set the timeframe. Weekly first, then daily. Step two: look at the trend from left to right. Is price making higher peaks, lower peaks or moving sideways?",
        "Step three: look at the last five to ten candles. Are they big or small? Do they close near the high or near the low? Step four: check the volume. Is the latest move supported by a rise in volume?",
        "Step five: mark the big levels where price turned several times. Write one sentence at the end: trend, latest behaviour, volume, levels. If you cannot write that sentence, you do not understand the chart yet."
      ],
      v: { steps: ["Set the timeframe: weekly, then daily", "Find the trend, left to right", "Study the last 5–10 candles", "Check the volume", "Mark the levels where price turned", "Write one summary sentence"], cap: "Use this routine on every chart. It becomes automatic in a few weeks." }
    },
    {
      h: "Why we use candles, not a plain line",
      p: [
        "A **line chart** joins closing prices. It is clean and good for the big picture. But it hides the high and low of each day. A candle chart shows open, high, low and close, so you see how the fight went inside each day.",
        "A bar chart (OHLC bars) shows the same four prices as a candle. Candles are easier to read because the body makes the open-to-close move clear. That is why most swing traders prefer them.",
        "Whatever you choose, be consistent. Switching styles every week confuses you. In this book we use daily candles, with volume below."
      ],
      v: { table: { head: ["Chart type", "Shows", "Best for"], rows: [["Line", "Closing prices only", "Big picture and comparing stocks"], ["OHLC bars", "Open, high, low, close", "Experienced users who like bars"], ["Candlestick", "Open, high, low, close with a body", "Daily decisions. Used in this book."]] }, cap: "Three common chart styles." }
    }
  ],
  mistakes: [
    "Mistake: looking only at a 5-minute chart for a swing trade. → Fix: start with weekly, then daily.",
    "Mistake: ignoring volume. → Fix: always check whether the latest move had interest behind it.",
    "Mistake: changing chart style and settings every few days. → Fix: use one clean daily candle chart.",
    "Mistake: reading only the last candle. → Fix: read left to right and describe the trend first."
  ],
  recap: [
    "A chart has price, time and volume.",
    "Each candle covers one timeframe. Swing traders use daily, with weekly for context.",
    "A year has about 250 daily candles.",
    "Read in five steps: timeframe, trend, last candles, volume, levels.",
    "Zoom out first, then decide on the daily."
  ]
};
