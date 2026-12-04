window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[41] = {
  sections: [
    {
      h: "Four simple combinations",
      p: [
        "Price can go up or down. Volume can be high or low. Put them together and you get four pictures. Each one gives a clue about how much support a move has.",
        "Do not memorise the table like a rule book. Instead, ask one question each time: who is taking part, and how eagerly? Eager buyers on the way up and reluctant sellers on the way down are what a healthy uptrend looks like.",
        "None of the four is a command to buy or sell. They are clues you add to your reading of structure and levels. Price structure first. Indicators second."
      ],
      v: { table: { head: ["Price", "Volume", "What it may mean", "Typical reading"], rows: [["Up", "High", "Buyers are active", "Healthy move"], ["Up", "Low", "Few buyers joined", "Move may fade"], ["Down", "High", "Sellers are active", "Be careful"], ["Down", "Low", "Quiet pullback", "Often normal in an uptrend"]] }, cap: "These are tendencies. They are not rules." }
    },
    {
      h: "Reading a quiet pullback",
      p: [
        "In a healthy uptrend, the pullbacks tend to be orderly. Price drifts down on shrinking volume. Sellers are not rushing. Buyers who missed the first move wait for a calm dip.",
        "Say ABC Ltd. normally trades 10 lakh shares a day. During a five-day pullback it trades only 6 lakh a day. That is 60% of normal. Few people are selling hard. When price turns up again on volume closer to 10 lakh or more, the trend may be resuming.",
        "Compare that with a pullback on heavy volume, where the sellers are in a hurry. That is a different story."
      ],
      tipT: "Think of it like this",
      tip: "A cricket crowd goes quiet during a drinks break but roars when the next over begins. Quiet pullbacks are the drinks break. The roar is the buyers returning.",
      v: { chart: "pullback-healthy" }
    },
    {
      h: "Heavy selling: when to be careful",
      p: [
        "Price down on high volume is a more serious picture. Many holders are selling, and they are willing to accept lower prices to do it. If this happens at support, support may be failing.",
        "A breakdown below a clear support level on a volume spike is a strong sign of sellers in control. A long trader who sees this should expect trouble and respect the stop."
      ],
      v: { chart: "breakdown" }
    },
    {
      h: "Clues, not commands",
      p: [
        "Use volume to rank good setups above weaker ones, not to make a decision alone. A setup with good structure, a clear level, supportive volume and an acceptable stop is stronger than one that only has one of those.",
        "Write a short note on each trade you consider. Price direction, volume reading, level and stop. After 20 trades, look back and see which notes were useful. Evidence beats opinion. Over time you will learn which volume patterns matter on the stocks you follow, and you will rely less on guesses."
      ],
      v: { flow: ["Read price structure", "Mark the level", "Read volume behaviour", "Plan stop and size", "Take or skip"], cap: "Volume is one step in the process, never the whole process." }
    }
  ],
  mistakes: [
    "Mistake: buying a rise on very low volume without checking anything else. → Fix: treat it as weaker and wait for support.",
    "Mistake: calling a quiet pullback bearish. → Fix: low-volume pullbacks in an uptrend are often normal.",
    "Mistake: ignoring a high-volume drop through support. → Fix: respect the stop; sellers are in control.",
    "Mistake: expecting volume to predict tomorrow. → Fix: it describes today's participation."
  ],
  recap: [
    "Up on high volume is healthier than up on low volume.",
    "Down on low volume in an uptrend is often a normal pullback.",
    "Down on high volume at support is a warning.",
    "Volume gives clues, never commands.",
    "Combine volume with structure, levels and a stop."
  ]
};

BOOK.deep[42] = {
  sections: [
    {
      h: "What does ATR measure?",
      p: [
        "ATR means Average True Range. It tells you how far a stock normally moves in a day, in rupees. It does not tell you direction. A high ATR means big daily moves. A low ATR means small ones.",
        "First you find the **true range** of each day. It is the biggest of three numbers: today's high minus low, today's high minus yesterday's close, and today's low minus yesterday's close (ignoring the sign). The third and second numbers capture gaps. ATR is the average of this true range over about 14 days."
      ],
      v: { table: { head: ["Day", "Prev close", "High", "Low", "True range"], rows: [["Normal day", "₹100", "₹104", "₹99", "₹5 (high − low)"], ["Gap-up day", "₹100", "₹108", "₹105", "₹8 (high − prev close)"]] }, cap: "Hypothetical Example. On the gap day the range inside the day is only ₹3, but the true range is ₹8 because of the gap." }
    },
    {
      h: "ATR in rupees and in percent",
      p: [
        "ATR in rupees can mislead. A ₹2 ATR on a ₹124 stock is small. A ₹6 ATR on a ₹100 stock is big. So divide ATR by the price to get a percent.",
        "ABC Ltd.: ₹2 ÷ ₹124 = 1.6% a day. XYZ Ltd.: ₹6 ÷ ₹100 = 6% a day. XYZ is almost four times as jumpy. If you give both the same ₹10,000 of money, XYZ's price will swing much more on the same day."
      ],
      tipT: "Think of it like this",
      tip: "An auto-rickshaw and a bullock cart both reach the market, but one jolts you far more over a bumpy road. ATR measures how bumpy the road is for this stock.",
      v: { bars: [{ l: "ABC Ltd. (₹2 ATR on ₹124)", v: 1.6, t: "1.6% a day", k: "g" }, { l: "XYZ Ltd. (₹6 ATR on ₹100)", v: 6, t: "6.0% a day", k: "r" }], cap: "Hypothetical Example. A bigger ATR percent means a bumpier stock." }
    },
    {
      h: "ATR and stops: wider stop, smaller quantity",
      p: [
        "A common idea is to place the stop a set number of ATRs below the entry. A tight stop may be hit by normal noise. A wide stop survives noise but risks more per share.",
        "Entry ₹124 with ATR ₹2. A 1 ATR stop is ₹122. A 1.5 ATR stop is ₹121. A 2 ATR stop is ₹120. With ₹5,000 to risk, the quantity falls as the stop widens. Risk per share ₹2 gives 2,500 shares. ₹3 gives 1,666. ₹4 gives 1,250.",
        "The total money at risk stays at ₹5,000. Only the share count changes. This is the link between ATR and position sizing."
      ],
      v: { table: { head: ["Stop", "Stop price", "Risk per share", "Quantity for ₹5,000 risk"], rows: [["1 ATR", "₹122", "₹2", "2,500"], ["1.5 ATR", "₹121", "₹3", "1,666"], ["2 ATR", "₹120", "₹4", "1,250"]] }, cap: "Hypothetical Example. There is no magic setting." }
    },
    {
      h: "Compare calm and wild stocks",
      p: [
        "A calm stock has small daily ranges and a low ATR. A wild stock has big ranges and a high ATR. The same rupee stop sits very differently in each. A ₹4 stop is comfortable on a wild stock but huge on a calm one.",
        "Let the stock's own movement guide the stop distance, but never place the stop where your idea is not proven wrong. Structure still comes first."
      ],
      v: { chart: "atr-calm" }
    }
  ],
  mistakes: [
    "Mistake: reading ATR as direction. → Fix: it only measures normal daily movement.",
    "Mistake: using the same rupee stop on every stock. → Fix: scale stop distance to the stock's ATR and structure.",
    "Mistake: using a tight stop and calling the result bad luck. → Fix: normal noise may exceed it.",
    "Mistake: forgetting to shrink quantity when the stop widens. → Fix: quantity = risk ÷ risk per share."
  ],
  recap: [
    "ATR is the average true range over about 14 days, including gaps.",
    "ATR in percent lets you compare stocks.",
    "Stops can be 1, 1.5 or 2 ATR, with no universal setting.",
    "Wider stop means a smaller quantity for the same rupee risk.",
    "Structure still decides where the idea is proven wrong."
  ]
};

BOOK.deep[43] = {
  sections: [
    {
      h: "How are Bollinger Bands built?",
      p: [
        "Bollinger Bands are three lines. The middle line is a 20-day simple average. The upper and lower lines sit two standard deviations away from it.",
        "A standard deviation is just a measure of how far prices typically wander from their average. Suppose the 20-day average is ₹100 and the typical wander is ₹3. Then the upper band is ₹106 and the lower band is ₹94. When prices swing more, the wander grows and the bands move apart. When prices are quiet, the bands come together.",
        "So the bands are really a picture of volatility. Wide bands mean the stock has been moving a lot. Narrow bands mean it has been calm. They are drawn around the average so you can see this at a glance."
      ],
      v: { cards: [{ t: "Middle line", d: "20-day simple average.", k: "b" }, { t: "Upper band", d: "Average + 2 standard deviations (₹106 in the example).", k: "g" }, { t: "Lower band", d: "Average − 2 standard deviations (₹94 in the example).", k: "r" }], cap: "Hypothetical Example with a ₹100 average and ₹3 typical wander." }
    },
    {
      h: "Squeeze and expansion",
      p: [
        "When the bands narrow, traders call it a **squeeze**. Volatility is low. Price is quiet. Quiet periods often give way to bigger moves, but not always, and the direction is unknown.",
        "When price starts to move fast, the bands **expand** quickly. A move after a squeeze can go up or down. Waiting for a close beyond a clear level and a plan for the stop is safer than guessing."
      ],
      tipT: "Think of it like this",
      tip: "Before the monsoon breaks, the sky stays still and heavy. You know something is coming, but not whether it is a drizzle or a downpour.",
      v: { flow: ["Wide bands (active)", "Narrowing", "Squeeze (quiet)", "Expansion (fast move)", "Direction known only after"], cap: "A squeeze says energy is building, not which way." }
    },
    {
      h: "Walking the band is not a sell signal",
      p: [
        "In a strong uptrend, price can hug the upper band for many days. Beginners think price touched the upper band so it must fall. That is the wrong reading. The trend is simply strong.",
        "In a sideways market, touches of the bands often do see reversals, because there is no trend to push price along. The same touch means different things in different markets. Read the trend first."
      ],
      v: { table: { head: ["Market", "Price at upper band", "Better reading"], rows: [["Strong uptrend", "Hugs the band for days", "Strength, not a sell signal"], ["Sideways range", "Touches and turns", "Possible range top, still check structure"]] } }
    },
    {
      h: "Bands in a tidy base",
      p: [
        "When a stock builds a tight, healthy base, the bands narrow too. This is a squeeze that goes with a setup you already know: a base under resistance. The band reading adds a second angle to the same picture.",
        "Always check structure and levels first. The squeeze tells you to prepare. The breakout, volume and your stop tell you what to do.",
        "Keep your expectations modest. Many squeezes end with a small move or a fake move. You are looking for a situation where the risk is clear and small, not a promise of a big profit."
      ],
      v: { chart: "range-base" }
    }
  ],
  mistakes: [
    "Mistake: selling a stock because price touched the upper band. → Fix: check the trend; strong trends walk the band.",
    "Mistake: buying the lower band in a downtrend. → Fix: wait for structure to stop falling.",
    "Mistake: predicting direction from a squeeze. → Fix: wait for a close beyond a clear level.",
    "Mistake: using the default 20, 2 setting without testing. → Fix: test any change on past charts first."
  ],
  recap: [
    "Bands are a 20-day average plus and minus two standard deviations.",
    "Narrow bands mean a squeeze: volatility is low.",
    "A squeeze can be followed by a move in either direction.",
    "Walking the upper band shows strength in a trend.",
    "Bands are context, not automatic reversal signals."
  ]
};

BOOK.deep[44] = {
  sections: [
    {
      h: "MACD is built from two EMAs",
      p: [
        "MACD stands for Moving Average Convergence Divergence. The name is long, but the idea is simple. Take a fast EMA (12 days) and a slow EMA (26 days). Subtract the slow from the fast. That difference is the **MACD line**.",
        "When the fast line is far above the slow line, the MACD is a big positive number. That means price has recently risen faster than its longer-term average. When the two lines come close, MACD falls toward zero. When the fast line drops below the slow line, MACD turns negative. So the zero line is just the point where the two averages are equal.",
        "MACD above zero means the fast average is above the slow one. MACD below zero means the opposite. This is a simple picture of whether recent prices are stronger or weaker than older prices."
      ],
      v: { steps: ["Fast 12 EMA = ₹105", "Slow 26 EMA = ₹102", "MACD line = 105 − 102 = +₹3", "Later: fast ₹104, slow ₹103.5", "MACD line = +₹0.50, momentum is fading"], cap: "Hypothetical Example. The MACD line shrinks even though price is still above both averages." }
    },
    {
      h: "The signal line and the histogram",
      p: [
        "The **signal line** is a 9-day EMA of the MACD line. It is a smoothed version of MACD. When the MACD line is above the signal line, momentum is improving. When it is below, momentum is fading.",
        "The **histogram** is the gap between the two. If MACD is +0.5 and the signal line is +1.2, the histogram bar is −0.7. Bars shrinking toward zero mean the gap is closing. That often happens before a crossover.",
        "Because the histogram changes first, some traders watch it for an early hint. Treat it as a hint only. It can shrink and then grow again without any crossover happening."
      ],
      v: { cards: [{ t: "MACD line", d: "12 EMA minus 26 EMA.", k: "b" }, { t: "Signal line", d: "9-day EMA of the MACD line.", k: "a" }, { t: "Histogram", d: "MACD minus signal. Shows the gap.", k: "v" }] }
    },
    {
      h: "Lag: MACD tells you late",
      p: [
        "Because MACD is made from moving averages, it lags. Price may peak and fall for several days before MACD crosses down. By then a good part of the move is gone.",
        "That does not make MACD useless. It helps you judge whether a trend still has push or is running out of steam. But it is a confirmation tool, not an early-warning tool."
      ],
      tipT: "Think of it like this",
      tip: "MACD is like a train's speedometer, not its brakes. It tells you the speed after it has already changed.",
      v: { table: { head: ["MACD can tell you", "MACD cannot tell you"], rows: [["Whether momentum is rising or fading", "Where to place a stop"], ["Whether a trend still has push", "Exactly when a trend will turn"], ["Context for a pullback", "Whether a trade will win"]] } }
    },
    {
      h: "MACD in sideways markets",
      p: [
        "In a range, the MACD line and signal line cross each other again and again. Each crossover looks like a signal. None leads anywhere. This is the same whipsaw problem you saw with moving averages.",
        "Check the trend first. If there is no trend, skip MACD crossovers and move on to a cleaner chart."
      ],
      v: { chart: "range-simple" }
    }
  ],
  mistakes: [
    "Mistake: buying every crossover. → Fix: confirm there is a trend and a valid setup first.",
    "Mistake: expecting MACD to warn early. → Fix: it lags, so use structure for early warnings.",
    "Mistake: using MACD on a sideways chart. → Fix: skip it; crossovers are noise there.",
    "Mistake: stacking MACD with RSI and Bollinger Bands for the same clue. → Fix: pick the tools that add different information."
  ],
  recap: [
    "MACD line = 12 EMA minus 26 EMA.",
    "Signal line = 9-day EMA of the MACD line.",
    "Histogram = MACD minus signal.",
    "MACD lags because it is built from averages.",
    "In ranges, crossovers whipsaw. Check trend first."
  ]
};

BOOK.deep[45] = {
  sections: [
    {
      h: "Which indicators add new information?",
      p: [
        "Most indicators are built from price. Moving averages, RSI, MACD and Bollinger Bands all re-package past prices in different ways. They can help you see the chart more clearly, but they do not add new facts. So five of them on one chart is like five translations of the same sentence.",
        "That does not make them bad. A tidy view of the trend or momentum is useful. The mistake is to believe each extra line is extra proof.",
        "Two tools differ. **Volume** adds new information: how many people took part. **ATR** adds a useful measure of how far the stock normally moves, which helps with stops and position size."
      ],
      v: { table: { head: ["Tool", "Built from", "What it adds"], rows: [["Moving averages", "Price", "Trend direction and context"], ["RSI", "Price", "Momentum reading"], ["MACD", "Price (EMAs)", "Momentum and lag"], ["Bollinger Bands", "Price", "Volatility squeeze or expansion"], ["Volume", "Shares traded", "Participation (new information)"], ["ATR", "Price ranges and gaps", "Normal daily movement for stops and size"]] }, cap: "Price structure first. Indicators second." }
    },
    {
      h: "The overload trap",
      p: [
        "Five indicators that all say the same thing do not make a trade stronger. They only make the chart busier. A crowded chart hides the levels, the structure and the stop.",
        "Another trap is adding an indicator only to justify a trade you already want to take. That is a sign to step back. If the structure and the risk plan are not good, no extra line will save the trade.",
        "A good habit is to write the reason for every trade in one sentence without naming an indicator. If you cannot, the setup is probably not clear enough."
      ],
      tipT: "Think of it like this",
      tip: "Asking five friends who all read the same newspaper for advice is not five opinions. It is one opinion repeated five times.",
      v: { cards: [{ t: "Good", d: "Structure, level, volume, one trend tool, risk plan.", k: "g" }, { t: "Risky", d: "Five momentum tools that all repeat the same clue.", k: "r" }, { t: "Warning sign", d: "Adding a tool just to say yes to a trade.", k: "a" }] }
    },
    {
      h: "A clean checklist",
      p: [
        "A clean chart can hold the following. Price structure with swing highs and lows. Support and resistance zones. One or two moving averages. Volume with its average. ATR in your head for stop distance. That is enough for a swing trade.",
        "Each piece answers a different question. If a new indicator does not answer a new question, leave it off."
      ],
      v: { flow: ["Structure", "Levels", "Trend tool", "Volume", "ATR for the stop", "Take or skip"], cap: "Each step answers a different question." }
    },
    {
      h: "What each tool answers",
      p: [
        "Match each tool to its question. Which way is the trend? Structure and the moving averages. Is the move supported? Volume. Is the momentum healthy? RSI or MACD, one of them. How wide should the stop be? ATR and structure.",
        "If you can name the question a tool answers, you are using it well. If you cannot, remove it. A clean chart helps you think clearly when the market is moving fast."
      ],
      v: { table: { head: ["Question", "Best tool"], rows: [["Which way is the trend?", "Structure, 20 and 50 EMA"], ["Is the move supported?", "Volume"], ["Is momentum healthy?", "RSI or MACD (pick one)"], ["Is the market quiet or active?", "ATR, Bollinger Bands"], ["Where is the idea wrong?", "Structure and levels"]] } }
    }
  ],
  mistakes: [
    "Mistake: adding more indicators when a trade is losing. → Fix: review structure, levels and risk instead.",
    "Mistake: using RSI, MACD and Stochastic together. → Fix: they repeat the same clue; pick one.",
    "Mistake: hiding the levels under many lines. → Fix: keep the chart clean.",
    "Mistake: ignoring volume and ATR. → Fix: they add information that price indicators cannot."
  ],
  recap: [
    "Most indicators re-package price.",
    "Volume and ATR add different information.",
    "More indicators do not mean a better trade.",
    "Each tool should answer one clear question.",
    "Price structure first. Indicators second."
  ]
};
