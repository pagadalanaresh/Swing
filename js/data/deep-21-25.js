window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[21] = {
  sections: [
    {
      h: "Why do some breakouts fail?",
      p: [
        "A breakout fails when there are not enough real buyers behind it. Price pokes above resistance, but nobody follows. The move was only a few orders, not a crowd. As soon as those orders stop, price drifts back down.",
        "There is a second reason. Big sellers often wait just above a known level. They know many traders will buy the breakout. So they sell into that buying. Their supply is larger than the new demand, and price falls back into the range.",
        "A third reason is the market itself. When the whole market is falling, even good breakouts get pulled down. A stock rarely swims against a strong tide for long."
      ],
      tipT: "Think of it like this",
      tip: "A new restaurant offers a free meal on opening day. A big crowd comes. But if the food is average, nobody returns on day two. The first-day crowd was real, but the demand was not.",
      v: { cards: [
        { t: "Not enough buyers", d: "Few orders pushed price up. Nobody followed.", k: "r" },
        { t: "Big sellers waiting", d: "They sell into the breakout buying.", k: "r" },
        { t: "Weak market", d: "A falling index drags the stock back.", k: "a" },
        { t: "Late, vertical move", d: "Already stretched. Easy to reverse.", k: "a" }
      ], cap: "Four common reasons for a false breakout." }
    },
    {
      h: "Warning signs before you buy",
      p: [
        "You cannot predict a failure, but you can notice weak signs. First, volume. A breakout on below-average volume means few people care. Second, the candle. A long upper wick and a close only a little above the level means sellers fought back all day.",
        "Third, the base. A tight, orderly base before the breakout is a good sign. A loose, choppy base is a bad sign. Fourth, the speed. If price has already jumped a lot in a few days, the entry is late and the stop will be far.",
        "Finally, look at the market. If the index is breaking down while your stock tries to break out, be careful. Count the warnings. One warning is a note. Three warnings mean skip."
      ],
      v: { chart: "breakout-vol-weak", cap: "Hypothetical Example. Price pushes above resistance on weak volume, stalls and drifts back. Several warning signs together." }
    },
    {
      h: "How a trap costs money, with numbers",
      p: [
        "Let us follow a Hypothetical Example. ABC Ltd. had a ceiling at ₹110. It closed at ₹114 and a trader bought at ₹115. The stop is ₹109, just below the ceiling zone. Risk is ₹6 a share. With ₹5,00,000 capital and 1% risk, the planned loss is ₹5,000.",
        "Quantity is 5,000 ÷ 6 = 833 shares (rounded down). If the stop hits, the loss is 833 × ₹6 = ₹4,998. That is about 1R. Now imagine the trader had no stop and hoped. Price slid back to ₹100. The loss would be 833 × ₹15 = ₹12,495, which is 2.5R.",
        "The trap is also how trapped buyers feed the fall. Many of them have stops just below the old level. When those stops trigger, they become sell orders, and the fall speeds up. Costs and slippage can make even the planned loss a little larger."
      ],
      v: { bars: [
        { l: "Loss if stop is honoured", v: 4998, t: "₹4,998 (about 1R)", k: "a" },
        { l: "Loss if you hope and hold to ₹100", v: 12495, t: "₹12,495 (about 2.5R)", k: "r" }
      ], note: "Hypothetical Example", cap: "Hypothetical Example. 833 shares, entry ₹115. The stop keeps the damage small." }
    },
    {
      h: "Your plan when it fails",
      p: [
        "A failed breakout is not a surprise. It is a normal outcome. Your plan must say what to do before it happens. The rule is simple: if price closes back inside the old range, the idea is wrong. Exit at your stop and do not argue.",
        "Do not buy more to 'average down'. That turns a small, planned loss into a bigger, unplanned one. Do not move the stop lower. Those two habits cause most large beginner losses.",
        "After a failed breakout, write one line in your journal: what warning signs were there? Over time, you will see patterns. A failed breakout also tells you something useful: that stock is weak for now. Do not rush to trade it again."
      ],
      v: { flow: ["Price breaks above the level", "Close back inside the range", "Exit at the planned stop", "Write the lesson in your journal", "Wait for a fresh setup"], cap: "A calm routine when a breakout fails." }
    }
  ],
  mistakes: [
    "Buying the wick instead of the close. Fix: wait for the daily close beyond the level.",
    "Chasing a stock that already rose sharply. Fix: if the stop is far, skip the trade.",
    "Adding to a losing trade. Fix: never average down. Take the planned loss.",
    "Moving the stop lower to avoid the loss. Fix: the stop is decided before the entry and is never widened.",
    "Ignoring volume and the market trend. Fix: count the warning signs before you buy."
  ],
  recap: [
    "False breakouts happen when real buying is missing.",
    "Warning signs: low volume, long upper wick, loose base, late entry, weak market.",
    "A close back inside the range means the idea is wrong.",
    "Honour the stop. Hoping makes losses larger.",
    "Review each failure in your journal and learn from it."
  ]
};

BOOK.deep[22] = {
  sections: [
    {
      h: "Dow Theory in plain English",
      p: [
        "Charles Dow wrote about markets more than a hundred years ago. You do not need the history. You only need the core idea: prices move in trends, and a trend stays in force until it clearly changes.",
        "A trend has a shape. In an uptrend, each peak is higher than the last and each dip is higher than the last. In a downtrend, each peak and each dip is lower. Between the two, a sideways range has no clear shape.",
        "Trends often pass through three stages. First, smart buyers quietly buy when few people care. Second, more traders join and the trend becomes clear. Third, the crowd gets excited, and the early buyers start selling to them. Knowing this helps you stay calm when a trend is old."
      ],
      tipT: "Think of it like this",
      tip: "Think of the monsoon. Rain does not arrive on one day. Clouds build, rain comes steadily, and then it fades. A trend follows a similar pattern of beginning, middle and end.",
      v: { flow: ["Stage 1: quiet buying", "Stage 2: trend becomes clear", "Stage 3: crowd joins, early buyers sell", "Trend ends when structure breaks"], cap: "A simple view of a trend's life." }
    },
    {
      h: "Primary trend and pullbacks",
      p: [
        "The primary trend is the big direction, such as weeks or months of rising prices. Inside it are smaller moves against the trend. These are secondary moves, also called pullbacks. They are normal and they do not end the trend.",
        "The key question is: how do you tell a pullback from a reversal? Use structure. In an uptrend, the last higher low is your line in the sand. If price dips and holds above it, it is a pullback. If price closes below it, the structure is broken and the trend is in question.",
        "Also watch the character of the dip. A healthy pullback is orderly, with lower volume. A dangerous one has big red candles and heavy volume, and it cuts deep into the earlier gain."
      ],
      v: { chart: "pullback-deep", cap: "Hypothetical Example. This dip is deep and it breaks the last higher low. Structure is damaged, so the uptrend is in question." }
    },
    {
      h: "Read trend structure, step by step",
      p: [
        "First, zoom out to a daily chart with about six months of candles. Second, mark each swing high and swing low. A swing point is a peak or a dip that has lower or higher candles on both sides.",
        "Third, label them. Is each new high above the previous high? Is each new low above the previous low? Write HH, HL, LH or LL beside each. Fourth, mark the last important swing low in an uptrend (or last swing high in a downtrend). That is the point that would prove you wrong.",
        "Fifth, say the result in one line: 'Up, while price stays above ₹110.' That sentence is your whole trend analysis. If you cannot write it, the trend is unclear, and unclear means skip."
      ],
      v: { steps: [
        "Open a daily chart with about six months of candles.",
        "Mark the swing highs and swing lows.",
        "Label each as HH, HL, LH or LL.",
        "Mark the last higher low (uptrend) or last lower high (downtrend).",
        "Write one sentence: the trend and the level that proves it wrong."
      ], cap: "A five-step trend reading routine." }
    },
    {
      h: "Using the trend in a trade, and its limits",
      p: [
        "For a long-only swing trader, the rule is simple. Trade long only when the structure is up. When the structure is down, wait. When it is sideways, treat it as a range and wait for a clear break.",
        "A trade example (Hypothetical, ABC Ltd.): the last higher low is ₹112. A pullback holds above it and price turns up. The trader buys at ₹120 with a stop at ₹110, below the last higher low. Risk is ₹10. A target of ₹140 gives reward ₹20, so 1:2.",
        "Be honest about limits. Dow-style structure lags. You only know a high was the final high after price has already fallen. It also gives no exact timing. It tells you the direction to prefer, not the day to buy. That is why we add levels, setups and stops."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 120, stop: 110, target: 140 }, cap: "Hypothetical Example. The stop sits below the last higher low." }
    }
  ],
  mistakes: [
    "Calling a trend over because of one red day. Fix: check whether the last higher low still holds.",
    "Calling a trend that is not there. Fix: if you cannot label clear HH and HL (or LH and LL), say 'sideways' and skip.",
    "Ignoring the bigger trend. Fix: zoom out to a daily chart before looking at anything smaller.",
    "Picking the exact top or bottom. Fix: follow structure, not guesses.",
    "Placing the stop at a random distance. Fix: put it just beyond the last important swing point."
  ],
  recap: [
    "Trends are made of highs and lows, and they last until structure breaks.",
    "The primary trend is the big move. Pullbacks are normal.",
    "The last higher low is the line in the sand in an uptrend.",
    "Write the trend as one sentence with a level that proves it wrong.",
    "Structure lags, so it gives direction, not exact timing."
  ]
};

BOOK.deep[23] = {
  sections: [
    {
      h: "What a trendline shows",
      p: [
        "A trendline is a straight line that follows the lows of an uptrend, or the highs of a downtrend. It turns many candles into one simple picture. You can see at a glance whether buyers are still paying more each time.",
        "Why does price bounce from a rising line? Each time price dips to the line, buyers see a better price than last time, but still higher than the one before. They act. The line shows where buyers keep appearing, a little higher each time.",
        "Notice that a trendline is a sloping support. A horizontal support stays at one price, but a rising trendline moves up with time. That means the price you want to buy at changes every day, so you must update your view."
      ],
      tipT: "Think of it like this",
      tip: "Think of a staircase to a flat on the 10th floor. Each step is a little higher. If someone stops climbing and stands on one step for a long time, you wonder if the climb is over. The trendline is the edge of the steps.",
      v: { chart: "dow-trend", cap: "Hypothetical Example. An uptrend with pullbacks. A line under the lows would trace the staircase." }
    },
    {
      h: "Rules for an honest trendline",
      p: [
        "A good trendline has at least three touches. Two points can always be joined by a line, so two touches prove nothing. The third touch is the first real test.",
        "Use the same kind of points. Connect swing lows with swing lows. Use wicks or bodies, but stay consistent. The line should not cut through candle bodies. A gentle slope lasts longer than a steep one, because a steep move cannot be kept up for long.",
        "Most important, do not force it. If you must change the line after every candle to make it fit, it is not a trendline. A line drawn after the fact only describes the past. It must also work as a prediction, and be tested in the future."
      ],
      v: { table: { head: ["Feature", "Honest trendline", "Forced trendline"], rows: [
        ["Touches", "Three or more", "Two, or random"],
        ["Points used", "Swing lows (uptrend) or highs (downtrend)", "Any lows, any highs, any wicks"],
        ["Candles", "Rarely cuts through bodies", "Cuts through many"],
        ["Slope", "Gentle, lasting", "Very steep, short-lived"],
        ["Redrawing", "Rarely changed", "Redrawn after every move"]
      ] }, cap: "Check your line against this table." }
    },
    {
      h: "How to draw one, step by step",
      p: [
        "Step 1: confirm a trend using higher lows. Step 2: pick two clear swing lows and join them. Step 3: extend the line to the right. Step 4: wait for a third touch. If price bounces, the line gains weight. If price ignores the line, remove it.",
        "Once price closes clearly below a well-tested line, treat it as a warning. The trend may be slowing. This is not an instant sell signal. Look at structure too: did price also break the last higher low?",
        "Use the line with other tools. A trendline touch that also sits at a horizontal support zone is stronger than a touch in empty space. Two independent reasons beat one."
      ],
      v: { steps: [
        "Confirm higher lows are present.",
        "Join two clear swing lows with a straight line.",
        "Extend the line to the right.",
        "Wait for a third touch and a bounce candle.",
        "Remove the line if price ignores it."
      ], cap: "Drawing a rising trendline." }
    },
    {
      h: "Trading the third touch, with numbers",
      p: [
        "A trendline bounce trade has the usual three parts. Entry after a bounce candle at the line. Stop just below the line and the swing low. Target at the next resistance or near the previous high.",
        "Hypothetical Example, ABC Ltd. Entry ₹125. Stop ₹118. Risk ₹7 a share. Target ₹139. Reward ₹14. That is 1:2. With ₹5,00,000 capital and 1% risk, the planned loss is ₹5,000, so quantity is 5,000 ÷ 7 = 714 shares and position value is about ₹89,250.",
        "Remember the honest part: even a clean line breaks. A line is a hint, not a promise. If it breaks, you exit at the stop and accept 1R. The costs of brokerage and slippage make the real loss slightly larger, so keep your size in check."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 125, stop: 118, target: 139, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. Trendline bounce with the stop below the line and the swing low." }
    }
  ],
  mistakes: [
    "Drawing a line between two points and trusting it. Fix: wait for a third touch.",
    "Forcing the line to fit. Fix: if you keep redrawing it, delete it.",
    "Using a very steep line. Fix: steep lines break fast, so prefer gentle ones.",
    "Treating a break as an automatic sell signal. Fix: confirm with structure and volume.",
    "Placing the stop exactly on the line. Fix: put it below the line and the swing low."
  ],
  recap: [
    "A trendline follows the swing lows of an uptrend.",
    "It needs three or more touches and should not be forced.",
    "Gentle slopes last longer than steep ones.",
    "A clear close below a good line is a warning, not a sell button.",
    "Trade the bounce with a stop below the line."
  ]
};

BOOK.deep[24] = {
  sections: [
    {
      h: "What a channel is, and how to draw it",
      p: [
        "A channel is a trendline plus a second line that runs parallel on the other side. In a rising channel, the lower line follows the lows and the upper line follows the highs. Price moves between the two like a car between lane markings.",
        "To draw one, first draw the trendline through the swing lows. Then copy that line and move it to the top of the first major swing high. Check that other highs touch or come close to the upper line. If they do not, there is no clear channel.",
        "There are three kinds. A rising channel slopes up. A falling channel slopes down. A sideways channel is flat, which is the same as a range. The slope tells you the trend. The width tells you how much room price has."
      ],
      tipT: "Think of it like this",
      tip: "Think of a flyover with railings on both sides. A vehicle may bump one rail and the other, but if it stays between them, the road is working. A break through a rail means something unusual has happened.",
      v: { steps: [
        "Draw the trendline through the swing lows.",
        "Copy the line and move it to the first big swing high.",
        "Check that other highs touch or come close.",
        "Count touches on both lines. Need at least two on each.",
        "If price keeps crossing the lines, delete the channel."
      ], cap: "Drawing a channel." }
    },
    {
      h: "Using a rising channel in a trade",
      p: [
        "In a rising channel, the lower line is the area to watch for buying. The upper line is where gains may stall. A good plan buys a bounce near the lower line, places the stop just below it, and sets the target near the upper line.",
        "Hypothetical Example. The lower line is near ₹112 and the upper line near ₹126. Plan 1 buys at ₹115 after a bounce, with a stop at ₹109 and a target at ₹125. Risk is ₹6 and reward is ₹10, which is about 1:1.7. Below 1:2, so a careful trader asks for a better price.",
        "Plan 2 waits for a deeper dip. It buys at ₹113 with a stop at ₹109 and the same target. Risk is ₹4 and reward is ₹12, which is 1:3. The lesson: the closer to the lower line you buy, the better the ratio. But a deeper dip may also fail to bounce, and then you do not buy."
      ],
      v: { table: { head: ["Plan", "Entry", "Stop", "Target", "Risk", "Reward", "Ratio"], rows: [
        ["Plan 1: buy at ₹115", "₹115", "₹109", "₹125", "₹6", "₹10", "1:1.7"],
        ["Plan 2: buy at ₹113", "₹113", "₹109", "₹125", "₹4", "₹12", "1:3"]
      ] }, cap: "Hypothetical Example. Same channel, different entry." }
    },
    {
      h: "Reading strength and weakness inside the channel",
      p: [
        "Watch how price behaves at the lines. In a strong channel, price reaches the upper line quickly and pullbacks stop at or above the lower line. In a weakening channel, price fails to reach the upper line, and the dips get closer to the lower line.",
        "Also watch the volume. Healthy rallies have higher volume, and healthy dips have lower volume. If volume rises on the dips, sellers are getting active.",
        "A channel that gets narrower is a squeeze. A channel that gets wider shows rising volatility. Neither is good or bad on its own. They tell you to adjust your stop and size."
      ],
      v: { cards: [
        { t: "Strong sign", d: "Price reaches the upper line fast. Dips stop at or above the lower line.", k: "g" },
        { t: "Warning sign", d: "Price fails to reach the upper line. Dips get deeper.", k: "a" },
        { t: "Danger sign", d: "A close below the lower line on high volume.", k: "r" },
        { t: "Volume check", d: "Rising on rallies is healthy. Rising on dips is not.", k: "b" }
      ], cap: "What to watch inside a channel." }
    },
    {
      h: "When the channel breaks, and the sideways channel",
      p: [
        "A close below the lower line of a rising channel is a warning. If the move comes on high volume and price cannot get back inside, the trend has changed. A long trader should step aside.",
        "A falling channel works the other way. A long-only swing trader has no good setup inside it, because every bounce is likely to fail at the upper line. Wait for a close above the upper line with volume first.",
        "A sideways channel is a range. Buying near the bottom and selling near the top can work while it lasts, but ranges end. A break out of the range, with volume, starts a new trend. Costs matter more in a range, because the profits per trade are small."
      ],
      v: { chart: "range-base", cap: "Hypothetical Example. A healthy sideways base. The top and bottom are clear, and the first close outside the range is the signal." }
    }
  ],
  mistakes: [
    "Calling any two lines a channel. Fix: need touches on both lines and a repeating pattern.",
    "Buying at the top of a channel. Fix: the upper line is where gains may stall, not where to enter.",
    "Ignoring the reward-to-risk ratio. Fix: if the ratio is below 1:2, wait for a better entry.",
    "Holding on after a close below the lower line. Fix: exit at your stop.",
    "Trying to buy inside a falling channel. Fix: wait for a close above the upper line with volume."
  ],
  recap: [
    "A channel is a trendline plus a parallel line.",
    "Buy a bounce near the lower line, with a stop just below it.",
    "The upper line is a place to take profit or to be careful.",
    "A close outside the channel is a change.",
    "A sideways channel is a range."
  ]
};

BOOK.deep[25] = {
  sections: [
    {
      h: "Why trend and levels belong together",
      p: [
        "The trend tells you which direction to prefer. Levels tell you where to act. If you only use the trend, you do not know when to buy. If you only use levels, you may buy into a falling stock.",
        "When both agree, the trade has two reasons. For example, an uptrend plus a pullback to a proven support zone. When they disagree, the trade has only one reason, and the other reason works against it. Skip those.",
        "A simple table of four situations makes this clear. Notice how only one row says 'candidate'."
      ],
      tipT: "Think of it like this",
      tip: "Imagine you want to cross a busy road. The direction of traffic tells you where cars come from. The zebra crossing tells you where to cross. You need both. Crossing anywhere is risky.",
      v: { table: { head: ["Trend", "Where is price?", "Decision"], rows: [
        ["Up", "At a proven support zone, with a bounce candle", "Candidate"],
        ["Up", "In the middle of nowhere", "Wait for a pullback"],
        ["Down", "At old support", "Skip: trend and level disagree"],
        ["Sideways", "At the bottom of the range with a bounce", "Possible, small size, short target"]
      ] }, cap: "Trend plus level: four situations." }
    },
    {
      h: "The workflow, step by step, with numbers",
      p: [
        "Step 1: read the trend. Higher highs and higher lows means long setups are allowed. Step 2: mark the support zones below and the resistance zones above. Step 3: wait for price to reach a support zone and print a bounce candle.",
        "Hypothetical Example, ABC Ltd. The trend is up. The support zone is ₹104 to ₹109. A bounce candle closes at ₹111. The next resistance zone is ₹127 to ₹130. The trader sets the entry at ₹111, the stop at ₹102 (below the zone) and the target at ₹129.",
        "Risk is ₹9 a share. Reward is ₹18 a share. The ratio is 1:2. That passes the minimum. If the next resistance had been only ₹118 away, the reward would be ₹7 for a risk of ₹9. That is below 1:1, so the answer would be skip."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 111, stop: 102, target: 129 }, cap: "Hypothetical Example. Trend up, level proven, stop below the zone, target at the next resistance." }
    },
    {
      h: "When trend and level disagree",
      p: [
        "The hardest lesson is to skip a tempting chart. A stock falls fast into an old support zone. The zone looks beautiful. But the trend is down and the candles are large and red. Buying here is called catching a falling knife.",
        "Why does it fail? Because the sellers who pushed price down are still in control. A zone is only a place where buyers might step in. It does not force them to. In a strong downtrend, old zones often break.",
        "A good rule: if the level and the trend point in different directions, trust the trend until price proves otherwise. Proof is a higher low and a close above a recent lower high. Until then, no trade."
      ],
      v: { chart: "hammer-fail", cap: "Hypothetical Example. A hammer shape in a strong downtrend with no support. The pattern shape did not matter. The trend did." }
    },
    {
      h: "Write the invalidation before the trade",
      p: [
        "The most useful habit is to write one sentence before you buy: 'I am wrong if price closes below ₹102.' This turns a feeling into a rule. When price reaches ₹102, you do not need to decide. You already did.",
        "That sentence also gives your stop, which gives your quantity. With ₹5,00,000 capital and 1% risk, the planned loss is ₹5,000. For the ₹9 risk in the example, quantity is 5,000 ÷ 9 = 555 shares (rounded down). Position value is 555 × ₹111 = ₹61,605.",
        "Finally, be honest about the outcome. Even with trend and level in agreement, trades fail. A planned 1R loss is part of the business. What you control is the size of the loss and whether you followed your rules."
      ],
      v: { chart: "trade-stop-structural", cap: "Hypothetical Example. A stop placed just below the last swing low, where the idea is proven wrong." }
    }
  ],
  mistakes: [
    "Trading a level that disagrees with the trend. Fix: skip until the trend proves a change.",
    "Buying before the bounce candle. Fix: wait for evidence that buyers are present.",
    "Setting a target beyond a nearby resistance. Fix: use the next resistance as your first target.",
    "Entering without a written invalidation. Fix: write the sentence before you buy.",
    "Taking a trade with reward smaller than risk. Fix: skip when the ratio is below 1:2 for beginner rules."
  ],
  recap: [
    "Trend gives direction. Levels give location.",
    "Only act when both agree.",
    "Stop below the zone. Target at the next resistance.",
    "Write 'I am wrong if…' before you buy.",
    "When trend and level disagree, skip."
  ]
};
