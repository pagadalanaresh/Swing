window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[51] = {
  sections: [
    {
      h: "What the 20 EMA actually is",
      p: [
        "The **20 EMA** is a smooth line built from the last 20 closing prices. ‘EMA’ means exponential moving average. It gives more weight to recent days, so it turns faster than a simple average.",
        "You do not need to calculate it by hand, but one example helps. The multiplier is 2 ÷ (20 + 1) = 0.095. If yesterday’s EMA was ₹100 and today closes at ₹110, the new EMA is 110 × 0.095 + 100 × 0.905 = about ₹100.95. A big jump in price moves the line only a little.",
        "That is why the line is smooth. It is a rolling picture of the recent trend, not a prediction."
      ],
      v: { chart: "ma-sma-ema", cap: "Hypothetical Example. The EMA (faster) and the SMA (slower) on the same price." }
    },
    {
      h: "Why price often reacts near it",
      p: [
        "In a steady uptrend, dips often stop near the rising 20 EMA, because many traders use the same line and the trend keeps pulling price back up. The word is **often**, not always.",
        "In a sideways market the same line means nothing. Price crosses it again and again. This is why we check the **trend first** and use the line second."
      ],
      tipT: "Think of it like this",
      tip: "A walking trail has a handrail on the uphill side. In a steep climb you reach for it often. On flat ground nobody holds it. The 20 EMA is a handrail that only helps when the trail is going up.",
      v: { chart: "ema20-trend", cap: "Hypothetical Example. Dips pause near the rising 20 EMA, then the trend resumes." }
    },
    {
      h: "Four gates before you buy",
      p: [
        "A valid 20 EMA pullback has to pass four gates in order. If any gate is closed, you skip. Write the gates on your rule card as yes/no questions.",
        "Gate 1 checks the trend with numbers. Gate 2 checks the shape of the chart. Gate 3 checks where price is now. Gate 4 checks that buyers are coming back. Touching the line passes only gate 3."
      ],
      v: { steps: ["Gate 1, Trend: close above a rising 50 EMA, and 20 EMA above 50 EMA", "Gate 2, Structure: higher highs and higher lows, last higher low intact", "Gate 3, Location: pullback to the 20 EMA zone or nearby support", "Gate 4, Confirmation: close above the previous day’s high", "Then: write entry, stop (below the pullback low), target and size"], cap: "A touch of the line is only gate 3." }
    },
    {
      h: "Entry, stop and size: a worked example",
      p: [
        "ABC Ltd. passes all four gates. Entry ₹350 on the confirming close. The pullback low is ₹334, so the stop is ₹332 under it. Risk is ₹18 a share.",
        "Target ₹386 gives reward ₹36, so Risk/Reward is 1:2. With ₹5,00,000 and 1% risk (₹5,000), quantity is 5,000 ÷ 18 = 277 shares (rounded down). Position value is ₹96,950.",
        "Costs and slippage reduce the result a little. A real loss can be slightly more than ₹5,000, so keep the plan simple and the risk small."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 350, stop: 332, target: 386, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The stop sits below the pullback low." }
    },
    {
      h: "Three ways this setup fails",
      p: [
        "Failures are part of the setup. Knowing the three common ones helps you skip some trades and accept the others without panic.",
        "Even a trade that passes every gate can lose. That is a valid loss, not a mistake."
      ],
      v: { cards: [{ t: "Whipsaw", d: "Sideways market. Price crosses the line again and again.", k: "r" }, { t: "Too deep", d: "Price slices through the 50 EMA and breaks structure.", k: "r" }, { t: "Gap or news", d: "Price jumps past your stop overnight. Loss is bigger than 1R.", k: "a" }], cap: "Check the trend gate first to avoid the first two." }
    }
  ],
  mistakes: [
    "Buying because price touched the 20 EMA. → A touch is a reason to look. Wait for confirmation.",
    "Using the line in a sideways market. → Check trend and structure first.",
    "Placing the stop right on the line. → Place it under the pullback low.",
    "Adding a 10 EMA, 20 EMA and 30 EMA to ‘be sure’. → Similar lines repeat the same information. Keep the chart clean.",
    "Skipping the size calculation. → Quantity = risk amount ÷ risk per share."
  ],
  recap: [
    "The 20 EMA is a smooth line of recent closes.",
    "It helps in uptrends and misleads in ranges.",
    "Four gates: trend, structure, location, confirmation.",
    "The stop goes under the pullback low.",
    "A valid setup can still lose."
  ]
};

BOOK.deep[52] = {
  sections: [
    {
      h: "Why old ceilings become floors",
      p: [
        "A **role reversal** means a broken level changes its job. Old resistance, the ceiling, can become support, the floor. The reasons are human.",
        "Some traders missed the breakout and wait for a dip. Others sold too early and want to buy back. Some who bought at the top are relieved to break even and hold. All of that buying shows up near the old ceiling.",
        "The same idea works in reverse. A broken floor can turn into a ceiling. We study that mirror image only to understand structure, not to trade it as beginners."
      ],
      v: { chart: "role-reversal-down", cap: "Hypothetical Example. The mirror image: old support breaks and becomes resistance." }
    },
    {
      h: "Draw a zone, not a line",
      p: [
        "Price rarely respects one exact number. Lows might land at ₹98, ₹100 and ₹102 around the same level. So treat the level as a **zone**, perhaps a few percent wide.",
        "Example. The old ceiling sits near ₹450 to ₹458. A zone from ₹450 to ₹458 is realistic. A line at ₹454 would get cut by ordinary wicks. Your stop must sit beyond the whole zone."
      ],
      tipT: "Think of it like this",
      tip: "A railway platform is not a single point. It is a stretch of ground where the train stops. If you stand at one exact spot you may miss the doors. Stand in the zone.",
      v: { chart: "support-bounces", cap: "Hypothetical Example. Each bounce lands in a zone, not at one price." }
    },
    {
      h: "A confirmation checklist",
      p: [
        "A retest is only a **watch**, not a buy. The buy comes after confirmation. Confirmation tells you buyers defended the zone.",
        "Use a short list. The more boxes you can tick, the cleaner the trade. If you tick none, you have only a hope."
      ],
      v: { cards: [{ t: "Holds the zone", d: "No close back below the bottom of the zone.", k: "g" }, { t: "Bullish candle", d: "Closes up, near the high of the day.", k: "g" }, { t: "Quiet dip", d: "Volume on the dip is below average.", k: "b" }, { t: "Trigger", d: "Next close above the confirming candle’s high.", k: "v" }], cap: "Confirmation shows buyers defended the zone." }
    },
    {
      h: "Stop and size beyond the zone",
      p: [
        "Old ceiling zone ₹450 to ₹458. Price retests, a bullish candle forms, and entry is ₹466 on the trigger. The stop goes below the zone at ₹440, ₹10 under its bottom. Risk is ₹26 a share.",
        "Target ₹518 gives reward ₹52, so 1:2. With ₹5,000 risk, quantity is 5,000 ÷ 26 = 192 shares (rounded down). Position value is ₹89,472.",
        "If you place the stop inside the zone, ordinary noise will take you out and the setup never gets a chance."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 466, stop: 440, target: 518, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The stop is beyond the whole zone." }
    },
    {
      h: "When the flip fails",
      p: [
        "Sometimes the old ceiling does not hold. Price closes back below the zone, and the role reversal has failed. That is your signal that the idea is wrong. You exit at the stop.",
        "A failed flip is not a surprise to be angry about. It is the reason the stop was written down before the trade. Record it as −1R and move on."
      ],
      v: { chart: "breakdown", cap: "Hypothetical Example. When a level closes broken, the old idea is finished." }
    }
  ],
  mistakes: [
    "Using one exact price as the level. → Use a zone with a width.",
    "Buying the first touch. → Wait for a confirming candle.",
    "Putting the stop inside the zone. → Place it beyond the whole zone.",
    "Expecting role reversal every time. → It is a tendency, not a law.",
    "Holding after a close back below the zone. → Exit at the stop. The idea failed."
  ],
  recap: [
    "Broken ceilings often become floors because traders remember them.",
    "Treat the level as a zone.",
    "Wait for confirmation before buying.",
    "Place the stop beyond the whole zone.",
    "If price closes back below the zone, the flip has failed."
  ]
};

BOOK.deep[53] = {
  sections: [
    {
      h: "Two dips that start the same way",
      p: [
        "In the first days, a healthy pullback and a reversal look the same. Price falls from a high. Candles turn red. People argue about whether it is ‘a dip’ or ‘the top’.",
        "Do not try to predict. Wait for the **structure** to speak. In an uptrend, each dip should stop above the last dip (a higher low). Each new rise should pass the last high. When that stops, the story has changed.",
        "Example. The last high is ₹130 and the last higher low is ₹110. A dip that stops at ₹112 and bounces keeps the structure: healthy. A dip that closes at ₹107 has broken the last higher low: the structure failed. The line between them is one number you can see."
      ],
      v: { chart: "dow-reversal", cap: "Hypothetical Example. A lower high, then a break of the last higher low. The structure changed." }
    },
    {
      h: "Three warning signs",
      p: [
        "A reversal usually gives warnings in an order you can write down. Each one is a price event, not a feeling.",
        "One warning does not force you out. Two or three together say the trend may be changing. Your stop under the last higher low exits you automatically."
      ],
      tipT: "Think of it like this",
      tip: "A monsoon rarely ends in one day. First fewer clouds, then shorter showers, then clear skies. A trend ends in steps too: a lower high, a lower low, then a close below the average.",
      v: { cards: [{ t: "Lower high", d: "The bounce fails to pass the last high.", k: "a" }, { t: "Break of last higher low", d: "Price closes below the dip before the last rise.", k: "r" }, { t: "Heavy selling", d: "Red candles with rising volume.", k: "r" }, { t: "Close below 50 EMA", d: "The medium-term average no longer holds.", k: "r" }], cap: "The more signs, the more likely the trend has changed." }
    },
    {
      h: "How to stay safe without predicting",
      p: [
        "You do not need to know if the dip is healthy. You need a plan that is small if you are wrong. Put the stop **below the last higher low**.",
        "Example. The last higher low is ₹110. Entry ₹118 on the trigger, stop ₹108.5. Risk is ₹9.5 a share. Target ₹137 gives reward ₹19, so 1:2. With ₹5,000 risk, quantity is 5,000 ÷ 9.5 = 526 shares (rounded down). Position value is ₹62,068.",
        "If the dip was healthy, the stop is never touched. If it was a reversal, the stop limits the loss to about 1R.",
        "A gap can still hurt. If bad news makes price open at ₹104, your exit happens near ₹104, not at ₹108.5. The loss is then about ₹14 a share × 526 = ₹7,364, which is roughly 1.5R. Keep size small enough to survive that."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 118, stop: 108.5, target: 137, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The stop is below the last higher low." }
    },
    {
      h: "The same signs tell you to skip",
      p: [
        "Everything above works before you buy too. If the chart already shows a lower high, or has closed below the last higher low, skip. You are not missing anything. You are keeping your money for a cleaner setup.",
        "Use a two-column table so the decision is quick and calm."
      ],
      v: { table: { head: ["What you see", "Action"], rows: [["Higher low holds, quiet dip, then a trigger", "Plan the trade"], ["Bounce makes a lower high", "Skip or wait"], ["Close below the last higher low", "Skip. Trend damaged"], ["Close below 50 EMA with rising volume", "Skip"], ["Already in the trade and stop is hit", "Exit. Accept −1R"]] }, cap: "Hypothetical teaching rules." }
    }
  ],
  mistakes: [
    "Calling every dip ‘cheap’. → Check the last higher low first.",
    "Waiting past the stop ‘one more day’. → Exit at the planned price.",
    "Adding to a position as it falls. → Never average down.",
    "Treating one warning sign as proof. → Count signs and respect the stop.",
    "Predicting tops and bottoms. → Let structure show you."
  ],
  recap: [
    "A healthy pullback holds the last higher low.",
    "A reversal makes a lower high, then breaks the low.",
    "Warning signs are price events, not feelings.",
    "Put the stop below the last higher low.",
    "The same signs tell you to skip before entering."
  ]
};

BOOK.deep[54] = {
  sections: [
    {
      h: "Where the percentages come from",
      p: [
        "Fibonacci levels are percentages of the last move. The common ones are **38.2%**, **50%** and **61.8%**. Traders measure how much of the last rise the dip has taken back.",
        "Example. ABC Ltd. rises from ₹800 to ₹1,000, a gain of ₹200. A dip to 38.2% returns ₹76.4, so price sits at ₹923.6. At 50% price is ₹900. At 61.8% price is ₹876.4.",
        "You do not need to believe in numbers with special powers. Many traders watch the same levels, so price sometimes reacts there. That is all."
      ],
      v: { table: { head: ["Level", "Dip back", "Price"], rows: [["38.2%", "₹76.4", "₹923.6"], ["50%", "₹100.0", "₹900.0"], ["61.8%", "₹123.6", "₹876.4"], ["78.6%", "₹157.2", "₹842.8"]] }, cap: "Example numbers for a rise from ₹800 to ₹1,000." }
    },
    {
      h: "How to draw it correctly",
      p: [
        "Drawing mistakes are the biggest problem. Two traders can pick different swings and see different levels. Use the same rule every time.",
        "In an uptrend, draw from a clear **swing low** to the most recent clear **swing high**. Then read the levels downward. If the swings are unclear, do not draw at all."
      ],
      v: { steps: ["Find the last clear swing low and swing high", "Draw the tool from the low to the high", "Read 38.2%, 50% and 61.8% prices", "Watch for a confirming candle near a level", "Put the stop beyond the next level or structure"], cap: "A simple drawing routine." }
    },
    {
      h: "Reading the depth of the dip",
      p: [
        "A shallow dip near 38.2% often means strong buyers. A dip to 50% is common. A dip to 61.8% is deep. Beyond 61.8% the idea of a simple pause is weaker.",
        "Depth is **context**. The last higher low still matters most. If price closes below it, the retracement levels no longer help."
      ],
      v: { chart: "pullback-deep", cap: "Hypothetical Example. A dip so deep it breaks structure. Levels do not rescue it." }
    },
    {
      h: "A plan using levels and structure",
      p: [
        "Price falls from ₹1,000 and pauses near the 50% level at ₹900. A bullish candle forms and entry is ₹905 on the trigger. The stop goes below the 61.8% level at ₹876.4, so ₹868 gives a little room. Risk is ₹37 a share.",
        "Target ₹1,000, the previous high. Reward is ₹95, about 2.57 times the risk. With ₹5,000 risk, quantity is 5,000 ÷ 37 = 135 shares (rounded down). Position value is ₹1,22,175.",
        "The level helped you plan. The stop and the structure protect you if the level fails."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 905, stop: 868, target: 1000, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. Entry after confirmation, stop beyond the level." }
    },
    {
      h: "Why it is only context",
      p: [
        "Retracement levels are not laws. Price can ignore them for ten times and respect them the eleventh. Different swing choices give different levels.",
        "Think of them as a map with pins. A pin says ‘look here’. It does not say ‘buy here’.",
        "Be honest about costs too. A trade planned at ₹905 may fill at ₹907, and brokerage and taxes take a little more. These small amounts add up over many trades, so include them when you test the idea."
      ],
      tipT: "Think of it like this",
      tip: "A cricket commentator says the batter usually gets out near 50. That is a pattern people notice, not a rule the bowler follows. Fibonacci levels are the same kind of habit.",
      v: { cards: [{ t: "Choice of swing", d: "Different swings give different levels.", k: "a" }, { t: "Crowd habit", d: "Many watch them, so price sometimes reacts.", k: "b" }, { t: "Needs structure", d: "Use with a trend, a trigger and a stop.", k: "g" }], cap: "Levels are context, not magic." }
    }
  ],
  mistakes: [
    "Drawing the tool from random points. → Use clear swing low and swing high.",
    "Buying only because price touched a level. → Wait for a confirming candle.",
    "Ignoring the last higher low. → If price closes below it, skip.",
    "Using Fibonacci alone. → Combine it with trend, structure and a stop.",
    "Putting the stop exactly on a level. → Place it beyond the level, with room."
  ],
  recap: [
    "Retracement shows how much of the last rise the dip took back.",
    "The common levels are 38.2%, 50% and 61.8%.",
    "Draw from a clear swing low to a clear swing high.",
    "Levels give areas to watch, not orders to buy.",
    "Structure and a stop make the trade."
  ]
};

BOOK.deep[55] = {
  sections: [
    {
      h: "Independent evidence versus repeated evidence",
      p: [
        "**Confluence** means different kinds of evidence point to the same place. Four different kinds are stronger than four copies of the same kind.",
        "Trend structure, a support zone, a moving average and volume are four different kinds. RSI, stochastic and MACD are all built from price, so they mostly repeat each other. Three copies of one idea are not three reasons."
      ],
      v: { table: { head: ["Evidence", "Type", "Independent?"], rows: [["Higher highs and higher lows", "Structure", "Yes"], ["Old ceiling now support", "Level", "Yes"], ["Pullback near the 20 EMA", "Average", "Yes, but built from price"], ["Low volume on the dip", "Participation", "Yes"], ["RSI, stochastic, MACD", "Indicators built from price", "No. They repeat each other"]] }, cap: "Choose one from each type." }
    },
    {
      h: "A simple confluence score",
      p: [
        "Make a four-point card. One point each for trend, level, average and volume. A score of 4 is a candidate. A score of 2 or less is a skip.",
        "A score does not replace a stop or a size. It only helps you pick which charts deserve your time.",
        "Write the score next to each trade in your journal. After 30 or more trades you can check, honestly, whether higher-score trades did better in R. Do not assume they did. Test it, and do not change the card after a loss."
      ],
      tipT: "Think of it like this",
      tip: "Before booking a marriage hall you check the date, the budget, the guest count and the caterer. If all four fit, you book. If only one fits, you keep looking. That is a score card.",
      v: { cards: [{ t: "Trend", d: "Higher highs and higher lows, price above a rising 50 EMA.", k: "g" }, { t: "Level", d: "A support zone or old ceiling nearby.", k: "g" }, { t: "Average", d: "Pullback to the 20 EMA zone.", k: "g" }, { t: "Volume", d: "Quiet dip, below average volume.", k: "g" }], cap: "One point for each kind of evidence." }
    },
    {
      h: "A worked trade with a score of 4",
      p: [
        "ABC Ltd. is in an uptrend. The pullback lands on an old ceiling zone and the 20 EMA. Volume on the dip is low. That is 4 out of 4. Entry ₹640 on the trigger.",
        "The zone low is ₹616, so the stop is ₹612. Risk is ₹28 a share. Target ₹700 gives reward ₹60, about 2.14 times risk. With ₹5,000 risk, quantity is 5,000 ÷ 28 = 178 shares (rounded down). Position value is ₹1,13,920.",
        "Even this trade can lose. A score raises the odds a little. It never removes risk."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 640, stop: 612, target: 700, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. Strong evidence still needs a stop." }
    },
    {
      h: "The clutter test",
      p: [
        "A chart full of lines hides the one thing you need: where the idea is wrong. If you cannot see your stop level quickly, you have too many lines.",
        "Remove tools one by one. If the setup still makes sense with only structure, one level, one average and volume, keep it simple. Do not add a new line after a loss to justify a trade.",
        "A simple chart is also faster. With a clean screen you can review ten charts in twenty minutes after work, instead of staring at one chart for an hour. Speed helps a person with a full-time job."
      ],
      v: { chart: "ma-tangled", cap: "Hypothetical Example. Two averages tangled in a sideways market. More lines would add nothing." }
    }
  ],
  mistakes: [
    "Counting similar indicators as separate reasons. → Count each type once.",
    "Adding more lines after a loss. → Keep the rule card frozen. Test v2 separately.",
    "Believing a high score is a guarantee. → Use a stop and size every time.",
    "Skipping the zone and averages because the trend ‘looks good’. → Score each item honestly.",
    "Using a chart so busy you cannot find the stop. → Remove clutter."
  ],
  recap: [
    "Confluence means different kinds of evidence agree.",
    "Repeated indicators are one reason, not many.",
    "Use a simple four-point card.",
    "A high score still needs a stop and a size.",
    "A clean chart helps you find the stop quickly."
  ]
};
