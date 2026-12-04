window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[31] = {
  sections: [
    {
      h: "What is a moving average, really?",
      p: [
        "A moving average takes the closing prices of the last N days and finds their average. Then tomorrow it drops the oldest day, adds the newest day and does the sum again. So the line **moves** along with the chart.",
        "Take a 5-day example. Closes are ₹100, ₹102, ₹101, ₹105 and ₹107. The total is ₹515. Divide by 5 and the average is ₹103. Next day price closes at ₹109. Drop the ₹100, add the ₹109. The new total is ₹524 and the new average is ₹104.80.",
        "Real charts use 20, 50 or 200 days. The idea is the same. The line smooths out the noise so you can see the direction."
      ],
      tipT: "Think of it like this",
      tip: "Your monthly electricity bill jumps around. The average of the last six bills tells you your real usage. A moving average does the same for price.",
      v: { table: { head: ["Day", "Last 5 closes in the window", "Total", "5-day average"], rows: [["Day 5", "100, 102, 101, 105, 107", "₹515", "₹103.00"], ["Day 6", "102, 101, 105, 107, 109", "₹524", "₹104.80"]] }, cap: "Hypothetical Example. The window slides forward one day at a time." }
    },
    {
      h: "SMA and EMA: who reacts faster?",
      p: [
        "A **Simple Moving Average (SMA)** gives every day in the window the same weight. An **Exponential Moving Average (EMA)** gives the newest days more weight. That is the only difference.",
        "For a 20-day EMA, today's close gets about 9.5% of the weight (that is 2 ÷ 21). Say yesterday's EMA was ₹100 and today closes at ₹110. The new EMA is 100 + 0.095 × (110 − 100) = ₹100.95.",
        "A 20-day SMA would move by (110 − the day that dropped out) ÷ 20. If the day dropping out was ₹100, the SMA moves ₹0.50. So the EMA turned almost twice as fast in this example. Faster is not better. A faster line also gives more false signals."
      ],
      v: { cards: [{ t: "SMA", d: "Equal weight. Smoother. Slower to turn.", k: "b" }, { t: "EMA", d: "More weight on recent days. Turns sooner. Whipsaws more.", k: "a" }, { t: "Both", d: "Built only from past prices. They describe, they do not predict.", k: "v" }], cap: "Pick one and stay with it. Switching lines after a loss is a classic trap." }
    },
    {
      h: "The price of smoothness: lag",
      p: [
        "Every moving average is built from the past. So it always trails price. When price turns sharply, the line turns later. By the time the line slopes down, much of the fall is already over.",
        "This lag is not a bug. It is the cost of smoothness. A longer average is smoother but later. A shorter average is quicker but noisier. You cannot have both.",
        "In a sideways market the problem is worse. Price crosses the line again and again. Each cross looks like a signal, but none leads anywhere. Traders call this a **whipsaw**."
      ],
      tipT: "Think of it like this",
      tip: "A moving average is like the rear-view mirror of a car. It shows the road you have covered. It is useful, but you do not drive by looking only at it.",
      v: { chart: "ma-tangled" }
    },
    {
      h: "How to use it: structure first",
      p: [
        "Price structure comes first. Look for higher highs and higher lows. Only then ask what the average says. If the line slopes up and price sits above it, the picture agrees with the structure.",
        "Use the line as a map of the trend and as a place where pullbacks may pause. Do not use it as a buy button. A touch of the line is information, not an instruction.",
        "Price structure first. Indicators second. Your entry and stop still come from the chart levels."
      ],
      v: { flow: ["Read structure (HH and HL)", "Check line slope", "Wait for a pullback", "Wait for confirmation", "Stop below structure"], cap: "Hypothetical Example workflow. The average is a helper, not the boss." }
    }
  ],
  mistakes: [
    "Mistake: buying every time price touches the line. → Fix: need an uptrend, a valid structure and a confirmation first.",
    "Mistake: changing from 20 to 10 days after a loss. → Fix: choose the setting before testing and keep it.",
    "Mistake: expecting the line to predict a turn. → Fix: it describes what already happened.",
    "Mistake: using many averages on one chart. → Fix: one or two lines are plenty."
  ],
  recap: [
    "A moving average is the average close of the last N days, moving forward each day.",
    "SMA treats all days equally. EMA gives recent days more weight.",
    "Faster lines turn sooner but whipsaw more.",
    "Every average lags because it uses past prices.",
    "Price structure first. Indicators second."
  ]
};

BOOK.deep[32] = {
  sections: [
    {
      h: "Why do traders watch the 20 EMA?",
      p: [
        "Twenty trading days is about four weeks. So the 20 EMA shows the average price paid by buyers over roughly the last month. It leans towards the newest days.",
        "In a healthy uptrend, price climbs, rests, and climbs again. The rests are pullbacks. Many pullbacks pause near the 20 EMA because recent buyers see the area as fair value and new buyers step in.",
        "Many does not mean all. Plenty of pullbacks fall right through the line. So the line is a place to look closer, not a place to buy blindly."
      ],
      tipT: "Think of it like this",
      tip: "In a market like Sarojini Nagar, shoppers wait for the price to settle near last week's average before they buy. The 20 EMA is that settled price for the last month.",
      v: { chart: "s-ema20-good" }
    },
    {
      h: "A touch is not a signal: build the full picture",
      p: [
        "Before you act on a pullback, you need four things. First, an uptrend with higher highs and higher lows. Second, a rising 20 EMA. Third, a pullback that stays above the last swing low. Fourth, a confirming candle.",
        "A worked example. ABC Ltd. trades near ₹1,000. The 20 EMA is ₹985. The pullback low is ₹988, so price touched the line. The next day closes above the previous day's high of ₹1,005, at ₹1,006. That is the confirmation.",
        "The stop goes below the pullback low, at ₹980. Risk is ₹1,006 − ₹980 = ₹26 a share. A 2R target is ₹1,006 + ₹52 = ₹1,058."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 1006, stop: 980, target: 1058, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. With ₹5,00,000 capital and 1% risk, risk is ₹5,000. ₹5,000 ÷ ₹26 = 192 shares." }
    },
    {
      h: "When the 20 EMA does not work",
      p: [
        "There are two common failures. The first is the **deep pullback**. Price falls well below the 20 EMA, closes below the 50 EMA and breaks the last higher low. The structure is damaged. Skip it.",
        "The second is the **sideways market**. The EMA goes flat. Price crosses it every few days. The line has no meaning because there is no trend to follow.",
        "Always check the slope. A rising line is a clue. A flat line is a warning. A falling line says do not buy pullbacks."
      ],
      v: { chart: "pullback-deep" }
    },
    {
      h: "Slope and distance: two quick checks",
      p: [
        "**Slope:** is the line rising, flat or falling? Only rising lines support pullback ideas.",
        "**Distance:** if price is far above the line, a pullback to it would be deep and the trade would have a wide stop. Say ABC is at ₹1,100 and the 20 EMA is ₹985. A return to the line is a fall of ₹115, about 10.5%. Wait for a closer, calmer entry instead of chasing."
      ],
      v: { table: { head: ["Check", "Good sign", "Warning sign"], rows: [["Slope of 20 EMA", "Rising", "Flat or falling"], ["Price vs line", "Close above, or dipping to it", "Closing well below it"], ["Distance", "Near the line", "Far above (late entry)"], ["Structure", "Higher lows intact", "Last higher low broken"]] } }
    }
  ],
  mistakes: [
    "Mistake: treating the first touch as a buy. → Fix: wait for a confirming candle and a valid structure.",
    "Mistake: using the 20 EMA in a sideways market. → Fix: check that the line is rising and structure shows higher lows.",
    "Mistake: placing the stop just below the EMA line. → Fix: place it below the pullback low, where the idea is wrong.",
    "Mistake: chasing price when it is far above the line. → Fix: wait for the next orderly pullback."
  ],
  recap: [
    "The 20 EMA is the recent average price, leaning on newer days.",
    "Pullbacks often pause near it in a healthy uptrend, but not always.",
    "You need structure, slope and a confirmation. The touch alone is not enough.",
    "Deep pullbacks and sideways markets break the idea.",
    "The stop belongs below structure, not below the line."
  ]
};

BOOK.deep[33] = {
  sections: [
    {
      h: "A slower, wider lens",
      p: [
        "Fifty trading days is about ten weeks, or two and a half months. The 50-day average moves slowly. It tells you about the medium-term trend and ignores small daily noise.",
        "The 20-day line shows the last month. The 50-day line shows the last quarter-ish. The 200-day line shows the long picture. Together they are three lenses on the same chart.",
        "A stock can be above its 20-day line but below its 50-day line. That mix means a short bounce inside a weaker medium trend. Reading both lines together stops you from mistaking a small bounce for a new uptrend."
      ],
      tipT: "Think of it like this",
      tip: "Daily temperature is the price. The 20-day average is the weather this month. The 50-day average is the season. You dress for the weather but plan for the season.",
      v: { table: { head: ["Average", "Window", "Speed", "Best used for"], rows: [["20-day", "About 4 weeks", "Fast", "Pullback area in a trend"], ["50-day", "About 10 weeks", "Medium", "Medium-term trend health"], ["200-day", "About 40 weeks", "Slow", "Long-term context"]] } }
    },
    {
      h: "Price above or below the line",
      p: [
        "Price above a **rising** 50-day line is a healthy medium trend. Price below a **falling** line is weak. Price near a **flat** line is unclear. The slope matters as much as the position.",
        "Take ABC Ltd. at ₹1,200 with the 50-day line at ₹1,100. Price is 9.1% above the line. A pullback all the way to the line would be a fall of 8.3%. That is a big stop distance for a swing trade. Being above the line is good news, but it does not mean the entry is good."
      ],
      v: { bars: [{ l: "ABC price", v: 1200, t: "₹1,200", k: "g" }, { l: "50-day line", v: 1100, t: "₹1,100", k: "b" }], cap: "Hypothetical Example. The gap between price and line is the distance a pullback could travel." }
    },
    {
      h: "The 50-day line as a possible pullback zone",
      p: [
        "In stronger trends, pullbacks often run a little deeper than the 20 EMA and stop near the 50-day line. Traders watch it as an area to study. They check the structure, the volume and a confirming candle there, just as for the 20 EMA.",
        "Sometimes it holds and the trend resumes. Sometimes price slices through it. When price closes below the 50-day line **and** breaks the last higher low, the medium-term trend is in question.",
        "A simple habit helps. Mark the 50-day area on the chart before the pullback arrives. Then you wait with a plan instead of reacting in a hurry. If price pauses there with a calm, low-volume dip and a strong confirming candle, the idea is worth a closer look."
      ],
      v: { chart: "pullback-healthy" }
    },
    {
      h: "What the 50-day line cannot tell you",
      p: [
        "The line does not give an entry, a stop or a target. It does not know about earnings, news or gaps. It does not say how strong the next move will be.",
        "Use it as the third piece of evidence, after structure and levels. Market and sector context come next. Then your risk plan decides whether the trade is worth it."
      ],
      v: { flow: ["Market and sector", "Price structure", "Support and resistance", "50-day line context", "Entry, stop and size"], cap: "Price structure first. Indicators second." }
    }
  ],
  mistakes: [
    "Mistake: buying because price is above the 50-day line. → Fix: ask whether the entry and stop make sense first.",
    "Mistake: ignoring the slope of the line. → Fix: only a rising line supports the idea.",
    "Mistake: treating the line as exact support. → Fix: treat it as a zone and wait for confirmation.",
    "Mistake: holding on after a close below the line and a broken higher low. → Fix: respect the structure break."
  ],
  recap: [
    "The 50-day line shows the medium-term trend over about ten weeks.",
    "Above a rising line is healthy. Below a falling line is weak.",
    "Distance matters: a far-away line means a wide stop.",
    "It may hold pullbacks, but it is context, not a signal.",
    "Structure and levels come first."
  ]
};

BOOK.deep[34] = {
  sections: [
    {
      h: "The long-term line",
      p: [
        "Two hundred trading days is about forty weeks, or roughly nine months of market days. The 200-day average is very slow. It needs a long move before it changes direction.",
        "Because it is slow, it shows the big picture. Price above a rising 200-day line suggests a strong long-term trend. Price below a falling line suggests a weak one.",
        "That makes it a good first question to ask: is this stock in a long-term uptrend, or is it fighting a long-term downtrend? Swing trades in the direction of the bigger trend usually have the wind at their back."
      ],
      tipT: "Think of it like this",
      tip: "A farmer does not judge the year by one rainy day. He looks at the whole monsoon. The 200-day line is the whole monsoon for a stock.",
      v: { cards: [{ t: "Good for", d: "Spotting stocks in long-term uptrends. Cutting your watchlist.", k: "g" }, { t: "Not good for", d: "Exact entries, exact stops or timing a turn.", k: "r" }, { t: "Handle with care", d: "It lags and price can cross it many times.", k: "a" }], cap: "Use it as a filter, not as a trigger." }
    },
    {
      h: "Using it as a filter on a watchlist",
      p: [
        "A trader has 40 stocks on a watchlist. Only 12 trade above a rising 200-day line. That is 30% of the list. The trader studies those 12 first and leaves the other 28 for later.",
        "The line saved time. It did not choose a trade. Each of the 12 still needs structure, a setup, a stop and a position size."
      ],
      v: { bars: [{ l: "Above a rising 200-day", v: 12, t: "12 stocks", k: "g" }, { l: "Below or flat", v: 28, t: "28 stocks", k: "r" }], cap: "Hypothetical Example watchlist of 40 stocks." }
    },
    {
      h: "Lag: why the line is always late",
      p: [
        "Say a stock peaked at ₹800 and fell to ₹600. That is a 25% fall. The 200-day line, slowly following the old highs, may still be near ₹700. Price is already about 14% below it, and the damage is done.",
        "In the chart below, structure broke first. The higher low failed and a lower high formed. The 200-day line would turn much later. Structure warned you before the average did.",
        "So never wait for the 200-day line to tell you something is wrong. Use your stop and your structure rules. The line only confirms, long after, what the chart already showed."
      ],
      v: { chart: "dow-reversal" }
    },
    {
      h: "Using it for the market, too",
      p: [
        "Many traders also look at the NIFTY 50 against its own 200-day line. If the index is above a rising line, the market backdrop is friendly to long trades. If it is below, be pickier and use smaller size.",
        "This is still only context. A strong stock can rise in a weak market, and a weak stock can fall in a strong one. Always judge the stock on its own chart too.",
        "A good routine is to check the index once, in a few seconds, and then spend your time on the stock charts. The index sets the mood of the day. The stock chart gives the trade."
      ],
      v: { chart: "index-vs-stock" }
    }
  ],
  mistakes: [
    "Mistake: buying only because price crossed the 200-day line. → Fix: use it as a filter, then check structure.",
    "Mistake: expecting it to warn you early. → Fix: structure breaks first; the 200-day turns late.",
    "Mistake: ignoring a flat or falling 200-day line. → Fix: the slope matters.",
    "Mistake: assuming a stock far below the line must bounce. → Fix: falling stocks can keep falling."
  ],
  recap: [
    "The 200-day line covers about forty weeks of trading.",
    "It is a slow, long-term context tool.",
    "It is useful for cutting a watchlist down to stronger charts.",
    "It lags a lot and can be crossed many times.",
    "It never gives a precise entry or stop."
  ]
};

BOOK.deep[35] = {
  sections: [
    {
      h: "What is alignment?",
      p: [
        "**Alignment** means the lines are in order. In an uptrend the order is price above the 20 EMA, and the 20 EMA above the 50 EMA. Both lines slope up. In a downtrend the order flips.",
        "Why does this happen? The 20 EMA reacts faster than the 50 EMA. When prices have been rising, the recent average (20) is higher than the longer average (50). So the fast line sits on top.",
        "A good alignment also has a gap between the lines. If the 20 EMA and 50 EMA are almost touching, the trend is weak or turning. A clear gap that stays steady or widens is a healthier sign."
      ],
      v: { cards: [{ t: "Uptrend alignment", d: "Price > 20 EMA > 50 EMA. Both rising.", k: "g" }, { t: "Downtrend alignment", d: "Price < 20 EMA < 50 EMA. Both falling.", k: "r" }, { t: "Tangled", d: "Lines cross and run flat. No trend. Skip.", k: "a" }] }
    },
    {
      h: "Alignment as a filter",
      p: [
        "Alignment does not give an entry. It tells you which charts deserve a closer look. You can scan a watchlist quickly and keep only the aligned ones.",
        "Imagine a list of 10 stocks. Four show clean upward alignment. Three are tangled. Three are in downtrends. You study the four. The other six wait. That is a time-saver, not a trade.",
        "After the filter comes the real work. For each of the four, you still mark swing highs and lows, find support and resistance, and write down an entry, a stop and a size before you decide."
      ],
      v: { table: { head: ["Group", "Stocks", "Action"], rows: [["Aligned up", "4", "Study structure and setups"], ["Tangled", "3", "Skip for now"], ["Aligned down", "3", "Ignore (long-only course)"]] }, cap: "Hypothetical Example watchlist of 10 stocks." }
    },
    {
      h: "Sideways markets scramble the lines",
      p: [
        "When price goes sideways, the 20 EMA flattens and crosses the 50 EMA again and again. Each cross looks like a signal. But none of them leads to a trend, so each one loses a little money to costs and stops.",
        "If you have to squint to tell which line is on top, the answer is probably no trend. Move on to a cleaner chart.",
        "There is also a cost side. Every false cross means a trade that may lose one R plus brokerage and slippage. Ten small losses from whipsaws can cancel one good trade, so staying out of tangled charts is a real edge."
      ],
      v: { chart: "s-ema20-whipsaw" }
    },
    {
      h: "When alignment breaks",
      p: [
        "Alignment can fail slowly. Price closes below the 20 EMA. Then the 20 EMA flattens. Later it may cross below the 50 EMA. These crosses come late, after much of the damage.",
        "So watch structure too. A broken higher low is an earlier warning than a line cross. Use alignment to find good trends and structure to exit bad ones."
      ],
      v: { chart: "s-ema20-deep" }
    }
  ],
  mistakes: [
    "Mistake: buying the moment the 20 crosses above the 50. → Fix: the cross is late; wait for a pullback setup.",
    "Mistake: using alignment in a sideways market. → Fix: check that both lines clearly slope.",
    "Mistake: treating alignment as the entry. → Fix: it is a filter only.",
    "Mistake: ignoring structure because the lines still look fine. → Fix: a broken higher low matters first."
  ],
  recap: [
    "Uptrend alignment is price above the 20 EMA, above the 50 EMA, both rising.",
    "It exists because the 20 EMA reacts faster than the 50 EMA.",
    "Use it to shortlist charts, not to enter.",
    "Tangled lines mean no trend. Skip.",
    "Crossovers are late. Structure warns earlier."
  ]
};
