window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[16] = {
  sections: [
    {
      h: "Why does support exist at all?",
      p: [
        "Support is not magic. It is memory. When price falls to a level and bounces, many people remember that moment. Some bought there and made money. Some wanted to buy but were late. Both groups are watching that price again.",
        "Now price comes back to the same area. The people who missed it get a second chance. The ones who made money last time buy again. Buying power appears, and the fall stops. That is all a support zone is.",
        "There is also a second reason. Traders who sold short earlier want to book profit. To close a short trade, they must buy. Their buying adds fuel to the bounce. Four small groups, one result: more buyers than sellers at that price."
      ],
      tipT: "Think of it like this",
      tip: "Imagine tomatoes at the sabzi mandi. Every time the price drops to ₹20 a kilo, shopkeepers rush in and stock up. Soon everyone knows ₹20 is a good price. The crowd itself keeps the price from falling lower, until a very big supply arrives.",
      v: { cards: [
        { t: "Late buyers", d: "Missed the last bounce. Waiting for a second chance.", k: "g" },
        { t: "Profitable buyers", d: "Made money here before. Happy to buy again.", k: "g" },
        { t: "Short sellers", d: "Close their trades by buying. This pushes price up.", k: "b" },
        { t: "Bargain hunters", d: "See the price as cheap compared with the recent past.", k: "a" }
      ], cap: "Four groups that may buy when price returns to support." }
    },
    {
      h: "How to find a real support zone, step by step",
      p: [
        "Step 1: look at a daily chart and find the swing lows. These are the dips where price turned up. Step 2: see if two or more of them sit at about the same price. One low is only a dip. Two lows are a hint. Three lows are a zone.",
        "Step 3: draw a band, not a line. Start at the lowest wick and end at the area where the candle bodies clustered. Step 4: check the age of the zone. A zone tested last month matters more than a zone from three years ago.",
        "Step 5: look at the reaction. A good support shows a clear bounce candle each time, such as a hammer or a strong green candle. A weak support just drifts. Reaction matters more than the number of touches."
      ],
      v: { chart: "hammer-support", cap: "Hypothetical Example. Price fell into a zone, printed a hammer, and bounced. Notice that the bounce is the proof, not the touch." }
    },
    {
      h: "How to use support in a real trade",
      p: [
        "A support trade has three parts: entry, stop and target. The entry comes after the bounce, not before it. Do not buy only because price touched the zone. Wait for a candle that shows buyers are really there. Waiting costs a few rupees but saves many mistakes.",
        "The stop goes just below the zone, because that is where your idea is wrong. If price closes under the zone, buyers have lost. The target is usually the next resistance above. Check the reward first. If the reward is smaller than the risk, skip the trade.",
        "Worked example (Hypothetical, ABC Ltd.): zone ₹99 to ₹102. A bounce candle closes at ₹105. Entry ₹105. Stop ₹97, which is ₹2 below the zone low. Risk is ₹8 a share. Next resistance is ₹121. Reward is ₹16 a share. That is 1:2."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 105, stop: 97, target: 121 }, cap: "Hypothetical Example. Support trade plan with the stop below the zone." }
    },
    {
      h: "When support fails, and what to do",
      p: [
        "Support fails often enough that you must plan for it. It fails most when the trend is down, when price falls fast into the zone, and when the selling candles are big with high volume. A zone that has been tested many times also gets weaker, because each test uses up some buyers.",
        "If price closes clearly below the zone, the story has changed. Old buyers are now losing money. Many of them will sell on any small bounce. That makes the old support a new ceiling. You will study this in the role reversal lesson.",
        "Your plan for failure is the stop. You decided in advance how much to lose. A planned 1R loss is normal. An unplanned loss that grows because you hoped is the real danger. Costs and slippage can make the loss a little more than 1R, so size your trade with that in mind."
      ],
      v: { table: { head: ["Sign", "Support more likely to hold", "Support more likely to fail"], rows: [
        ["Trend", "Uptrend or sideways", "Strong downtrend"],
        ["Speed of fall", "Slow, orderly pullback", "Fast drop with big red candles"],
        ["Volume", "Dries up near the zone", "Heavy on the way down"],
        ["Reaction", "Clear bounce candle", "Weak small candles, no bounce"],
        ["Age of zone", "Tested a few times", "Tested many times, now thin"]
      ] }, cap: "Compare the signs before you plan a support trade." }
    }
  ],
  mistakes: [
    "Buying only because price is low or 'cheap'. Fix: wait for a bounce candle and check the trend first.",
    "Treating one touch as support. Fix: look for two or three reactions before you call it a zone.",
    "Placing the stop exactly on the zone line. Fix: put it a little below the zone so normal wicks do not stop you.",
    "Buying support in a strong downtrend. Fix: when trend and level disagree, skip the trade.",
    "Taking a trade with no room to the next resistance. Fix: measure reward first and skip when it is smaller than the risk."
  ],
  recap: [
    "Support is where buyers stepped in before, and may step in again.",
    "Draw a zone from wicks to body clusters, not a thin line.",
    "Buy the bounce, not the touch.",
    "The stop goes below the zone, where the idea is wrong.",
    "Support is a possibility, never a promise."
  ]
};

BOOK.deep[17] = {
  sections: [
    {
      h: "Why do sellers appear at the same price?",
      p: [
        "Resistance is support turned upside down. Price rises to a level and turns down. Many people remember it. When price comes back, they act. This time they sell.",
        "The first group is the 'get me out' sellers. They bought higher earlier and are still losing. They only want their money back, so they sell when price returns to their buy price. The second group takes profit. They bought lower and see this level as a good place to book gains.",
        "The third group is short sellers who bet on a fall. They sell here because the last time it worked. Together, these groups create a wall of supply. Price must use up that supply before it can climb higher."
      ],
      tipT: "Think of it like this",
      tip: "Think of a cricket ground with a boundary rope. A batter keeps hitting to the rope, but a fielder stands there. Until the fielders move or the batter hits harder, the ball is stopped at the same place every time.",
      v: { cards: [
        { t: "Breakeven sellers", d: "Bought higher. Want to exit with no loss.", k: "r" },
        { t: "Profit takers", d: "Bought lower. Happy to sell into strength.", k: "a" },
        { t: "Short sellers", d: "Sell at the level where price fell last time.", k: "r" },
        { t: "Old stop orders", d: "Some older trades trigger and add to the supply.", k: "v" }
      ], cap: "Who sells when price returns to resistance." }
    },
    {
      h: "How to read resistance on a chart",
      p: [
        "Look for swing highs that line up at about the same price. Each time, the rise stops and price turns down. Mark the band with the highest wicks at the top and the cluster of candle bodies at the bottom. Again, think zone, not line.",
        "Watch the rejection candles. A long upper wick means price went up and sellers pushed it back. A shooting star or an evening star near a known resistance is a strong message. A candle with a big green body that closes at the top is the opposite message.",
        "Also watch what happens between the touches. If the lows are rising while the top stays flat, buyers are getting stronger. That is how a breakout is often built. If the lows are falling while the top holds, sellers are getting stronger."
      ],
      v: { chart: "evening-star", cap: "Hypothetical Example. An evening star appears under a resistance zone. The three candles tell the story: strength, doubt, then a strong fall." }
    },
    {
      h: "How resistance helps you plan the trade",
      p: [
        "Resistance tells you two things. First, it shows where to take profit, because the wall of sellers may stop the rise. Second, it tells you where not to buy, because buying right under a ceiling gives very little room.",
        "Look at two hypothetical plans for ABC Ltd. with the ceiling at ₹120. Plan A buys at ₹114 with a stop at ₹108 and a target at ₹120. The risk is ₹6 and the reward is only ₹6. That is 1:1, which is a poor trade.",
        "Plan B waits for a pullback. It buys at ₹106 with a stop at ₹101 and the same target area of ₹118, just under the zone. The risk is ₹5 and the reward is ₹12. That is 1:2.4. Same stock, same ceiling, but a better entry price."
      ],
      v: { table: { head: ["Plan", "Entry", "Stop", "Target", "Risk/share", "Reward/share", "Ratio"], rows: [
        ["A: buy near the ceiling", "₹114", "₹108", "₹120", "₹6", "₹6", "1:1"],
        ["B: buy after a pullback", "₹106", "₹101", "₹118", "₹5", "₹12", "1:2.4"]
      ] }, cap: "Hypothetical Example. Distance to resistance changes the quality of a trade." }
    },
    {
      h: "What happens when resistance is finally broken",
      p: [
        "Each time price hits a ceiling, some sellers are used up. If buyers keep coming back with higher lows, the supply runs low. At some point price can close above the zone. This is a breakout, and you will study it carefully in the next lessons.",
        "A broken resistance often changes its job. The old ceiling may now act as a floor. This is called role reversal. It gives traders a second chance to enter on a pullback.",
        "None of this is guaranteed. Resistance can break and then fail. That is why you wait for a close above, check volume, and always keep your stop in place. Keep in mind that costs and gaps can still make a loss slightly bigger than you planned."
      ],
      v: { flow: ["Price tests resistance", "Sellers used up", "Higher lows build", "Close above zone", "Pullback to old ceiling", "Possible new support"], cap: "The usual sequence. Each step can fail." }
    }
  ],
  mistakes: [
    "Drawing too many lines. Fix: mark only levels where price reacted clearly at least twice.",
    "Buying right under a ceiling. Fix: check the distance to resistance and skip if the reward is smaller than the risk.",
    "Selling short a strong stock only because it hit a ceiling. Fix: this book teaches long setups first, so skip and wait.",
    "Ignoring the candle at the level. Fix: look for a rejection candle or a strong close before you decide.",
    "Expecting the level to hold forever. Fix: every level is only a possibility and it can break at any time."
  ],
  recap: [
    "Resistance is a zone where sellers appeared before.",
    "Three groups sell there: breakeven sellers, profit takers and short sellers.",
    "Use resistance for targets and for avoiding poor entries.",
    "Rising lows under a flat ceiling can build a breakout.",
    "Resistance is not a promise. It can break."
  ]
};

BOOK.deep[18] = {
  sections: [
    {
      h: "Why price never respects one exact number",
      p: [
        "Thousands of traders use different time frames, different brokers and different rules. One trader sells at ₹100. Another sells at ₹101.50. A third waits for ₹99 and then panics. There is no single number that all of them agree on.",
        "Intraday moves also add noise. A news item or a big order can push price a little past a level and back. This creates a wick. The wick shows where price visited. The candle body shows where most traders settled.",
        "Because of this, a level on a chart is a neighbourhood, not a house number. A zone gives you the width of that neighbourhood. If you treat a zone like a thin line, normal noise will stop you out again and again."
      ],
      tipT: "Think of it like this",
      tip: "When you tell an auto driver to stop 'near the temple', you do not expect him to stop on one exact tile. Anywhere in the temple area is fine. Support and resistance work the same way.",
      v: { chart: "support-bounces", cap: "Hypothetical Example. Three bounces from slightly different prices inside one band." }
    },
    {
      h: "How to draw a zone, step by step",
      p: [
        "Start with the swing lows (or highs) that you already marked. Find the lowest wick among them. That is the bottom of your zone. Next, find where the candle bodies clustered. That is the top of a support zone.",
        "Then check the width. A good zone is narrow enough to place a stop. A good rule of thumb for a beginner: if the zone is wider than a normal day's range for this stock, it may be too wide. If it is thinner than a normal wick, it is too thin.",
        "Finally, give the zone a name and a reason, such as 'support: three lows in March'. If you cannot say why the zone exists, delete it. Fewer zones are better. Charts with ten shaded bands are as useless as charts with none."
      ],
      v: { steps: [
        "Mark the swing lows (or highs) that line up.",
        "Find the lowest wick. That is the zone edge.",
        "Find where the candle bodies cluster. That is the other edge.",
        "Check the width. Narrow enough to place a stop.",
        "Write the reason in one line. If you cannot, delete the zone."
      ], cap: "Five steps to a clean zone." }
    },
    {
      h: "Zone width changes your risk and your quantity",
      p: [
        "The zone is not only a drawing. It decides your stop, and your stop decides your quantity. A narrow zone gives a close stop and allows more shares for the same rupee risk. A wide zone forces a far stop and fewer shares.",
        "Take a Hypothetical Example. Capital ₹5,00,000 and risk 1%, so the planned loss is ₹5,000. In a tight zone ₹97 to ₹103, the entry is ₹106 and the stop is ₹95. Risk is ₹11 a share, so the quantity is 5,000 ÷ 11 = 454 shares (rounded down). Position value is 454 × ₹106 = ₹48,124.",
        "Now imagine a very wide zone from ₹90 to ₹103. The stop must go to ₹88, so risk is ₹18 a share. Quantity is 5,000 ÷ 18 = 277 shares. Position value is 277 × ₹106 = ₹29,362. The wide zone cuts your size by about 40%, and the target must be much further to keep a 1:2 ratio."
      ],
      v: { table: { head: ["Zone", "Entry", "Stop", "Risk/share", "Quantity at ₹5,000 risk", "Position value"], rows: [
        ["Tight ₹97–₹103", "₹106", "₹95", "₹11", "454 shares", "₹48,124"],
        ["Very wide ₹90–₹103", "₹106", "₹88", "₹18", "277 shares", "₹29,362"]
      ] }, cap: "Hypothetical Example. Same entry, different zones." }
    },
    {
      h: "Use closes to decide if the zone has really broken",
      p: [
        "Because wicks are noise, use closing prices to judge a zone. A wick below the zone is not a break. A daily close clearly below the zone is a break. Some traders also like a buffer, such as a close at least a little below the zone edge, to avoid being fooled.",
        "The same idea helps with your stop. Place the stop a little beyond the zone edge, not exactly on it. A small buffer, such as ₹1 to ₹2 on a ₹100 stock, protects you from a wick that does not mean anything.",
        "Be honest about the cost of this approach. A wider stop means a bigger loss per share when it hits, and it means fewer shares. That is the price of avoiding noise. Choose it deliberately and apply it the same way each time."
      ],
      v: { chart: "breakout-wick", cap: "Hypothetical Example. A wick pokes above the level but the candle closes back inside. The close is the message." }
    }
  ],
  mistakes: [
    "Drawing a razor-thin line and getting stopped by a wick. Fix: use a band that covers the wicks and the body cluster.",
    "Drawing a zone so wide it cannot give a sensible stop. Fix: if the zone is huge, skip the trade or wait for a tighter one.",
    "Placing the stop exactly on the zone edge. Fix: leave a small buffer beyond the edge.",
    "Judging a break by a wick. Fix: use daily closes to decide.",
    "Keeping a zone you cannot explain. Fix: write one reason per zone or delete it."
  ],
  recap: [
    "Levels are neighbourhoods, not house numbers.",
    "A zone runs from the extreme wick to the cluster of bodies.",
    "Zone width controls stop distance and quantity.",
    "Judge a break by the close, not by a wick.",
    "Fewer, cleaner zones beat many messy ones."
  ]
};

BOOK.deep[19] = {
  sections: [
    {
      h: "The idea: a broken level changes its job",
      p: [
        "Role reversal means a level that was one thing becomes the opposite. Old resistance that has been broken can now act as support. Old support that has been broken can now act as resistance. The level stays at the same price, but the crowd flips sides.",
        "Why does this happen? Think about the people involved. Before the breakout, sellers kept pushing price down from the ceiling. After the breakout, price is higher. Those same sellers are now flat or have given up. They are not selling at the old level anymore.",
        "At the same time, traders who missed the breakout want a cheaper entry. They place buy orders near the old ceiling. So the same price that once attracted sellers now attracts buyers."
      ],
      tipT: "Think of it like this",
      tip: "A shop in your area was a loss-making café for years. Someone buys it and opens a busy pharmacy at the same address. The place did not change. Its role did.",
      v: { flow: ["Resistance holds many times", "Price closes above it", "Price pulls back to the old level", "Buyers defend it", "Old ceiling is now a floor"], cap: "The usual sequence. It can stop at any step." }
    },
    {
      h: "How to spot a good role reversal",
      p: [
        "Use a short checklist. The old level must have had at least two clear touches. The breakout must be a clear close, not only a wick. The pullback should be orderly, with lower volume than the breakout day. And you want a bounce candle at the old level.",
        "Look at the zone, not the line. Price may dip a little below the old ceiling before bouncing. That small dip is normal. A close well below the zone is not normal, and it tells you the role reversal failed.",
        "Also check the bigger picture. A role reversal inside an uptrend is stronger than one against the trend. If the overall market is falling, even good setups fail more often."
      ],
      v: { chart: "confluence-setup", cap: "Hypothetical Example. The old resistance zone acts as support during the pullback, with a rising 20 EMA nearby." }
    },
    {
      h: "Planning the trade: retest entry or immediate entry",
      p: [
        "You have two ways to trade a breakout. You can buy straight after the breakout close. Or you can wait for the retest of the old level. The retest usually gives a closer stop, but you may miss the trade if price never comes back.",
        "Hypothetical Example, ABC Ltd. The old ceiling was ₹110. Price closed at ₹119 on the breakout. A trader buying at ₹119 with a stop at ₹107 risks ₹12. A trader who waits for the retest buys a bounce at ₹114 with the same stop at ₹107 and risks only ₹7.",
        "Let the target be ₹131 for both. The immediate entry gets reward ₹12 for risk ₹12, which is 1:1. The retest entry gets reward ₹17 for risk ₹7, which is about 1:2.4. The price of this better ratio is the risk of missing the move."
      ],
      v: { trade: { name: "ABC Ltd. (retest entry)", entry: 114, stop: 107, target: 131 }, cap: "Hypothetical Example. Retest plan: stop just under the old ceiling zone." }
    },
    {
      h: "When role reversal fails",
      p: [
        "Sometimes price comes back to the old level and falls straight through. The breakout was weak or false. Buyers at the retest were wrong. If you bought, your stop takes you out for about 1R.",
        "Warning signs are a heavy-volume fall back into the old range, a close well below the zone, or a weak overall market. If the retest candle is a big red candle instead of a bounce candle, wait. Do not buy a falling price just because the old level is nearby.",
        "Remember that the same logic works downwards. Broken support often becomes resistance. A long-only trader uses that as a warning and avoids buying rallies into old support."
      ],
      v: { table: { head: ["Retest signs", "Role reversal likely holding", "Role reversal likely failing"], rows: [
        ["Pullback volume", "Lower than the breakout day", "Heavy selling volume"],
        ["Candle at the level", "Bounce candle, long lower wick", "Big red close under the zone"],
        ["Market", "Steady or rising", "Falling"],
        ["Depth", "Dips into the zone, then recovers", "Closes well below the zone"]
      ] }, cap: "Compare the signs before you buy a retest." }
    }
  ],
  mistakes: [
    "Buying the first touch of the old level with no confirmation. Fix: wait for a bounce candle.",
    "Using a weak breakout as the base for the idea. Fix: first check that the breakout closed clearly beyond the zone.",
    "Setting the stop right on the old level. Fix: place it a little below the zone.",
    "Waiting forever for a retest that never comes. Fix: accept that missing a trade is part of the plan.",
    "Ignoring the market. Fix: be more careful when the whole market is falling."
  ],
  recap: [
    "A broken level can switch roles.",
    "The reason is crowd psychology: trapped sellers and late buyers.",
    "Check touches, close, volume and a bounce candle.",
    "A retest entry gives a closer stop but may be missed.",
    "If price closes well back under the zone, the idea has failed."
  ]
};

BOOK.deep[20] = {
  sections: [
    {
      h: "What really counts as a breakout",
      p: [
        "A breakout is not 'price touched above the level'. A breakout is a candle that closes above resistance, or below support for a breakdown. The close is when the day's fight is over. It shows who won.",
        "A wick above resistance can be a trap. During the day buyers pushed price up, but sellers pushed it back before the close. Anyone who bought the wick is now sitting on a loss.",
        "Think of a breakout as having three tests: a clear level, a strong close, and extra volume. A level with many touches is clearer than a level with one touch. A strong close is near the high of the day. Extra volume means more people agree with the move."
      ],
      tipT: "Think of it like this",
      tip: "In a kabaddi match, a raider who touches the line is not safe. Only when he returns to his half does the point count. A wick is a touch. A close is getting back to your half.",
      v: { table: { head: ["Sign", "Strong breakout", "Weak breakout"], rows: [
        ["Level", "Clear, tested several times", "Unclear or messy"],
        ["Candle", "Strong close near the high", "Long upper wick, closes near the level"],
        ["Volume", "Well above average", "Below average"],
        ["Base before", "Tight and orderly", "Loose and choppy"],
        ["Market", "Steady or rising", "Weak"]
      ] }, cap: "Judge each breakout against this list." }
    },
    {
      h: "Why volume gives the breakout proof",
      p: [
        "Price shows what happened. Volume shows how many people took part. A breakout on high volume means many traders were willing to buy at higher prices. A breakout on low volume means only a few did, and a few can be stopped easily.",
        "A simple rule: compare the breakout day's volume with the average of the last 20 days. If the volume is 1.5 times or more, that is a good sign. If it is below average, be careful. Treat this as a guide, not a law.",
        "In the Hypothetical Example below, a strong breakout day has 3.0 times the average volume, a normal day has 1.0 times, and a weak breakout day has 0.6 times. The weak day looks like a breakout only on the price scale."
      ],
      v: { bars: [
        { l: "Strong breakout day", v: 3, t: "3.0× average", k: "g" },
        { l: "Normal day", v: 1, t: "1.0× average", k: "b" },
        { l: "Weak breakout day", v: 0.6, t: "0.6× average", k: "r" }
      ], note: "Example / Synthetic Data", cap: "Example / Synthetic Data. Volume compared with the 20-day average." }
    },
    {
      h: "How to enter: chase it or wait for the retest",
      p: [
        "After a strong close, you have two choices. Buy the next day (a breakout entry), or wait for a pullback to the old level (a retest entry). Each has a cost. The breakout entry may be at a higher price. The retest entry may never happen.",
        "Hypothetical Example, ABC Ltd. The ceiling was ₹110 and the breakout closed at ₹119. Option A buys next day at ₹121 with a stop at ₹116, below the breakout candle low. Risk is ₹5. A target of ₹131 gives reward ₹10, so 1:2.",
        "Option B waits. Price falls back to ₹112, shows a bounce candle, and the trader buys at ₹112 with a stop at ₹107. Risk is ₹5. A target of ₹124 gives reward ₹12, which is 1:2.4. If price never came back, option B earns nothing, while option A would have earned."
      ],
      v: { table: { head: ["Option", "Entry", "Stop", "Target", "Risk", "Reward", "Ratio", "Main risk"], rows: [
        ["A: breakout entry", "₹121", "₹116", "₹131", "₹5", "₹10", "1:2", "Late entry, trap risk"],
        ["B: retest entry", "₹112", "₹107", "₹124", "₹5", "₹12", "1:2.4", "May never retest"]
      ] }, cap: "Hypothetical Example. Pick one plan before the trade, and use it every time." }
    },
    {
      h: "A simple checklist, and the breakdown mirror",
      p: [
        "Before any breakout trade, ask five questions. Is the level clear? Did the candle close beyond it? Is volume above average? Is there room to run before the next resistance? Is the stop distance small enough to size the trade sensibly? If two answers are no, skip.",
        "A breakdown is the same idea in the other direction. Price closes below support on high volume. For a long-only trader, a breakdown is a stay-away signal. It tells you not to buy that stock for now.",
        "Even a strong breakout can fail. Overnight gaps, bad news or a weak market can reverse it. Your stop handles that risk. Remember that a gap can open below your stop, and then the loss is larger than 1R."
      ],
      v: { steps: [
        "Is the level clear, with several touches?",
        "Did the candle close beyond the level?",
        "Was volume above the 20-day average?",
        "Is there room to the next resistance?",
        "Is the stop close enough to give a sensible size?"
      ], cap: "Five questions for every breakout." }
    }
  ],
  mistakes: [
    "Buying a wick above resistance. Fix: wait for the close.",
    "Ignoring volume. Fix: compare breakout volume with the 20-day average.",
    "Chasing a breakout that has already run far. Fix: if the stop is far away, skip the trade.",
    "Having no plan for failure. Fix: set the stop before you buy.",
    "Buying a breakout in a weak market without extra care. Fix: check the market trend first."
  ],
  recap: [
    "A breakout needs a close beyond the level.",
    "Volume above average adds proof.",
    "Breakout entry is faster. Retest entry is closer to the stop but may be missed.",
    "Five checklist questions decide take or skip.",
    "A breakdown means stay away for a long-only trader."
  ]
};
