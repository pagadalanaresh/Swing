window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[26] = {
  sections: [
    {
      h: "The story behind a double top",
      p: [
        "A double top is a story of two failed attempts. Price rises to a high. Sellers push it down. Buyers come back and push it up again. But they fail at nearly the same price. Two tries, same wall.",
        "After the second failure, buyers are tired. Some of them sell to protect profit. Others who bought near the top are now worried and ready to sell on any small drop. When price breaks below the dip between the two tops, a lot of that selling comes at once.",
        "A double bottom is the mirror. Sellers push price down twice and fail at the same low. Now sellers are tired and buyers are growing in confidence."
      ],
      tipT: "Think of it like this",
      tip: "Think of a cricketer trying to break a record score. He gets close twice and gets out at the same number. The crowd starts to feel the record is out of reach. The second failure changes the mood.",
      v: { flow: ["First peak", "Pullback to the neckline", "Second peak at about the same price", "Buyers fail twice", "Close below the neckline confirms"], cap: "The story of a double top in five steps." }
    },
    {
      h: "Confirmation, neckline and the measured move",
      p: [
        "The neckline is the low between the two tops. It is the line that must break. Until a candle closes below it, you only have two similar highs. They may be just a range. The pattern is not confirmed.",
        "Many traders estimate how far price may fall by using the pattern height. Take the distance from the tops to the neckline and subtract it from the neckline. This is only a guide, not a promise.",
        "Hypothetical Example, ABC Ltd. The tops are near ₹120 and the neckline is ₹108. The height is ₹12. The measured move below the neckline is ₹108 − ₹12 = ₹96. The idea is invalid if price closes above ₹125."
      ],
      v: { table: { head: ["Item", "Double top (ABC Ltd.)"], rows: [
        ["Two tops", "About ₹120"],
        ["Neckline (low between tops)", "₹108"],
        ["Pattern height", "₹120 − ₹108 = ₹12"],
        ["Measured move (a guide)", "₹108 − ₹12 = ₹96"],
        ["Invalid if price closes above", "₹125"]
      ] }, cap: "Hypothetical Example. Numbers of a double top." }
    },
    {
      h: "How a long-only swing trader uses these patterns",
      p: [
        "A double top is a warning for your open trades and a stay-away sign for new ones. It says buyers are losing strength. You may tighten your stop or take profit. You should not buy near the second top.",
        "A double bottom can be a long setup. Hypothetical Example, XYZ Ltd. The bottoms are near ₹100 and the neckline is ₹112. Price closes at ₹113. The trader buys at ₹114. The measured target is ₹112 + ₹12 = ₹124.",
        "Now the stop. Under the bottoms means about ₹98, which gives a risk of ₹16 and a reward of only ₹10. That is a poor ratio, so skip. A stop just below the neckline at ₹109 gives a risk of ₹5 and a reward of ₹10, so 1:2. But a stop inside the pattern is easier to hit. Pick one rule and keep it."
      ],
      v: { trade: { name: "XYZ Ltd. (double bottom)", entry: 114, stop: 109, target: 124 }, cap: "Hypothetical Example. Stop just below the neckline. A stop below the bottoms would give a poor ratio." }
    },
    {
      h: "When the pattern fails",
      p: [
        "Double tops fail. Price may dip to the neckline, hold, and then rise through both tops. When that happens, buyers have absorbed all the selling and the move can be strong. A failed pattern is useful information.",
        "Many 'double tops' are simply ranges. Without a clear trend before them and a real neckline break, there is nothing to trade. Two similar highs on a messy chart are not a pattern.",
        "Be honest with yourself about the cost. The neckline break often comes after a fall has started, so the entry is later than the top. If you buy a double-bottom break and the stop hits, the loss is 1R. Costs and a gap through the stop can make it larger."
      ],
      v: { chart: "double-top-failed", cap: "Hypothetical Example. The neckline holds, and price breaks above both tops. The pattern failed, and the failure was a bullish clue." }
    }
  ],
  mistakes: [
    "Calling any two similar highs a double top. Fix: need a clear prior trend and a real neckline.",
    "Trading the pattern before the neckline breaks. Fix: wait for a close beyond the neckline.",
    "Using the measured move as a promise. Fix: treat it as a rough guide and check the reward-to-risk ratio.",
    "Buying a double bottom with a stop far away. Fix: compute the ratio first. Skip if it is poor.",
    "Ignoring failures. Fix: if price closes above both tops, drop the bearish idea."
  ],
  recap: [
    "A double top is two failed attempts at the same price.",
    "The neckline break confirms the pattern.",
    "The pattern height gives a rough target, not a promise.",
    "Always define the invalid point: above the tops or below the bottoms.",
    "Patterns can fail, and a failure is information."
  ]
};

BOOK.deep[27] = {
  sections: [
    {
      h: "Head and shoulders is a story of three attempts",
      p: [
        "A head and shoulders top needs an uptrend first. Then price makes a peak (the left shoulder). It falls, and rises to a higher peak (the head). It falls again, and rises a third time, but only to about the first peak (the right shoulder).",
        "Read it as a story. Attempt one shows strength. Attempt two shows the last real strength. Attempt three shows weakness, because buyers could not even match the head. Each failure gives sellers more confidence.",
        "The neckline joins the two dips between the peaks. A close below it confirms that sellers have taken control. Until that close, you have a possible pattern, not a confirmed one."
      ],
      tipT: "Think of it like this",
      tip: "Think of a runner at a school sports day. In the first lap he is fast. In the second he goes even faster. In the third he cannot keep up with his own earlier speed. You know the race is turning.",
      v: { steps: [
        "Uptrend builds first.",
        "Left shoulder: a peak, then a dip.",
        "Head: a higher peak, then a dip to a similar level.",
        "Right shoulder: a lower peak that fails near the left shoulder.",
        "Close below the neckline confirms the pattern."
      ], cap: "Five steps of a head and shoulders top." }
    },
    {
      h: "Checklist: is it a real one?",
      p: [
        "Many charts look like head and shoulders if you try hard enough. Use a checklist. Was there a clear uptrend before it? Is the head the highest peak? Are the two shoulders roughly equal in height? Is there a sensible neckline? Did a candle close below it?",
        "Volume is often lower on the right shoulder than on the left. That fits the story of weaker buying. But it is a clue, not a law. Do not reject a good pattern only because volume was not perfect.",
        "If two or more answers are no, the pattern is probably imaginary. In a choppy chart without an earlier trend, there is nothing to reverse."
      ],
      v: { table: { head: ["Check", "Valid", "Probably not valid"], rows: [
        ["Earlier trend", "Clear uptrend", "Choppy chart, no trend"],
        ["Head", "Clearly the highest peak", "Peaks all similar"],
        ["Shoulders", "Roughly equal height", "Very uneven"],
        ["Neckline", "Sensible, joins two clear dips", "Moves around, forced"],
        ["Confirmation", "A close below the neckline", "Only a wick below"]
      ] }, cap: "Check each item before you call it a head and shoulders." }
    },
    {
      h: "Numbers of a pattern, and how a long trader uses it",
      p: [
        "Hypothetical Example, ABC Ltd. The left shoulder peaks at ₹112, the head at ₹124 and the right shoulder at ₹113. The neckline is near ₹104. Height from head to neckline is ₹124 − ₹104 = ₹20. The measured move is ₹104 − ₹20 = ₹84, a rough guide only.",
        "This book teaches long trades first. So what do you do with a bearish pattern? You use it as a warning. Do not buy the right shoulder. If you hold a long trade, think about protecting profit. If the neckline breaks, avoid new long trades in that stock.",
        "The idea fails if price closes above the right shoulder, and even more clearly above the head. In that case the pattern is cancelled."
      ],
      v: { table: { head: ["Level", "Hypothetical price (ABC Ltd.)"], rows: [
        ["Left shoulder", "₹112"],
        ["Head", "₹124"],
        ["Right shoulder", "₹113"],
        ["Neckline", "₹104"],
        ["Height (head − neckline)", "₹20"],
        ["Measured move (a guide)", "₹104 − ₹20 = ₹84"],
        ["Idea fails above", "Right shoulder, clearly above ₹124 it is cancelled"]
      ] }, cap: "Hypothetical Example. Levels of a head and shoulders top." }
    },
    {
      h: "When it fails, and the inverse pattern",
      p: [
        "Head and shoulders is famous but not special. It fails often. Sometimes the right shoulder forms, the neckline holds, and price rises to new highs. A failed pattern can be a strong bullish sign, because sellers tried and lost.",
        "The same shape upside down is an inverse head and shoulders. It appears after a downtrend and can mark a bottom. Long traders look for it, but with the same care: a neckline close, a stop, and a check on risk and reward.",
        "Costs and gaps still apply. Neckline breaks sometimes come with a gap, so the entry price may be worse than planned. The honest takeaway: use the pattern as a reason to be careful, not as a prediction."
      ],
      v: { chart: "hs-failed", cap: "Hypothetical Example. The neckline holds and price makes new highs. The pattern failed." }
    }
  ],
  mistakes: [
    "Seeing the pattern everywhere. Fix: demand a prior trend, a clear head and a real neckline.",
    "Trading before the neckline breaks. Fix: wait for the close.",
    "Buying the right shoulder because it looks like a dip. Fix: treat it as a warning and avoid it.",
    "Trusting the measured move. Fix: it is a guide, not a promise.",
    "Not defining where the idea is wrong. Fix: above the right shoulder, and certainly above the head."
  ],
  recap: [
    "Three attempts: shoulder, head, weaker shoulder.",
    "The neckline break confirms the pattern.",
    "Check the earlier trend, the head, the shoulders and the neckline.",
    "Long traders use it as a warning, not an order to sell short.",
    "It can fail. Failure can be a bullish clue."
  ]
};

BOOK.deep[28] = {
  sections: [
    {
      h: "Why triangles form",
      p: [
        "A triangle forms when the swings get smaller. Price runs out of room. Each push gets weaker, and buyers and sellers are getting closer in opinion. The market is compressing.",
        "There are three types. In an ascending triangle, the top is flat and the lows rise. Buyers are pressing against a ceiling. In a descending triangle, the bottom is flat and the highs fall. Sellers are pressing on a floor. In a symmetrical triangle, the highs fall and the lows rise, so neither side is winning.",
        "Compression cannot last. At some point, price breaks out. The tighter the pattern, the more energy has been stored. But energy does not choose a direction by itself."
      ],
      tipT: "Think of it like this",
      tip: "A pressure cooker on a gas stove. The lid is on, the steam builds, and at some point the whistle blows. You do not know which minute, and you do not want to be standing over it.",
      v: { cards: [
        { t: "Ascending", d: "Flat top, rising lows. Buyers press on a ceiling. Often breaks up.", k: "g" },
        { t: "Descending", d: "Flat bottom, falling highs. Sellers press on a floor. Often breaks down.", k: "r" },
        { t: "Symmetrical", d: "Falling highs, rising lows. No side is winning. Direction unknown.", k: "a" }
      ], cap: "Three triangle types. 'Often' is not 'always'." }
    },
    {
      h: "How to qualify a triangle",
      p: [
        "First, count the points. You need at least two touches on the top line and two on the bottom line. That means four swing points. With fewer, you only have a squeeze, not a pattern.",
        "Second, check the volume. Volume usually fades inside a triangle, as people wait. A jump in volume at the breakout supports the move. Third, check the timing. Breaks that come about two-thirds to three-quarters of the way toward the tip are often cleaner than breaks very near the tip.",
        "Finally, check the surroundings. A triangle in an uptrend that breaks up is a continuation. A triangle that follows a long fall may be a pause in the downtrend. Context matters."
      ],
      v: { steps: [
        "Find at least four swing points: two on the top, two on the bottom.",
        "Draw both lines. They should converge.",
        "Watch volume shrink inside the pattern.",
        "Wait for a close beyond a line, with volume.",
        "Check the market and the bigger trend."
      ], cap: "Qualify a triangle step by step." }
    },
    {
      h: "Trading the break: entry, stop and target",
      p: [
        "Hypothetical Example, ABC Ltd. The flat top is ₹120. The rising lows went from ₹100 to ₹115. The height of the pattern at its widest was ₹20 (₹120 − ₹100). A common target is the breakout level plus the height: ₹120 + ₹20 = ₹140.",
        "Entry A chases the close at ₹129 with a stop at ₹118. Risk is ₹11 and reward is ₹11. That is only 1:1, so skip. Entry B waits for a pullback to the old ceiling. It buys at ₹121 with a stop at ₹116 and risks ₹5. Reward is ₹19, which is about 1:3.8.",
        "Entry B has a much better ratio, but the pullback may never come, and you would miss the trade. That is the trade-off. Choose your rule in advance, not after seeing the chart."
      ],
      v: { table: { head: ["Plan", "Entry", "Stop", "Target", "Risk", "Reward", "Ratio"], rows: [
        ["A: chase the breakout close", "₹129", "₹118", "₹140", "₹11", "₹11", "1:1"],
        ["B: wait for the retest", "₹121", "₹116", "₹140", "₹5", "₹19", "about 1:3.8"]
      ] }, cap: "Hypothetical Example. Same triangle, two entries." }
    },
    {
      h: "False breaks and the symmetrical triangle",
      p: [
        "Triangles also give false breaks. Price pokes out, then returns inside the pattern. Use a close, not a wick, and check volume. If price closes back inside, exit at your stop. The pattern was real, but this break was not.",
        "The symmetrical triangle needs extra care. Because it has no built-in bias, it is a coin flip until the break. Do not guess. Wait. If you must prepare, set a rule for each direction, and do not trade the side that does not suit your long-only plan.",
        "Keep your size honest. A tight triangle gives a close stop, which tempts you to take a big quantity. The planned rupee loss, not your excitement, sets the size."
      ],
      v: { chart: "triangle-sym", cap: "Hypothetical Example. A symmetrical triangle. The direction is known only after the break." }
    }
  ],
  mistakes: [
    "Buying inside the triangle in hope. Fix: wait for the break and the close.",
    "Calling a squeeze with only two swing points a triangle. Fix: need four swing points.",
    "Chasing a break with a far stop. Fix: wait for a retest or skip when the ratio is poor.",
    "Ignoring volume. Fix: look for a jump at the breakout.",
    "Using too large a quantity because the stop is close. Fix: size from the rupee risk."
  ],
  recap: [
    "A triangle is a squeeze with smaller and smaller swings.",
    "Ascending, descending and symmetrical are the three types.",
    "Need at least four swing points and a close beyond a line.",
    "The pattern height gives a rough target.",
    "A retest entry often has a better ratio but can be missed."
  ]
};

BOOK.deep[29] = {
  sections: [
    {
      h: "Why strong moves pause",
      p: [
        "After a sharp rise, some traders want to take their profit. They sell. Buyers who missed the move wait for a cheaper price. For a while, supply and demand are balanced, and price rests. That rest is the pause.",
        "If the pause is tight and orderly, it shows that sellers are not in a hurry. The people who want to leave have done so, and the stock is in strong hands. If buyers return, price moves out of the pause in the same direction as before.",
        "That is the idea behind flags, pennants and rectangles. They are all pauses inside a trend. The trend must be clear before the pause. A pause with no trend before it is only a range."
      ],
      tipT: "Think of it like this",
      tip: "Climbing a hill to a temple, you stop on the way to drink water. You are not going back down. You are resting and will start again. A healthy pause looks like that. A person who sits down and turns around is another story.",
      v: { flow: ["Sharp move (the pole)", "Profit-taking", "Tight pause (flag, pennant, rectangle)", "Buyers return", "Breakout continues the trend"], cap: "The life cycle of a continuation pattern." }
    },
    {
      h: "Flag, pennant and rectangle: how to tell them apart",
      p: [
        "A flag drifts a little against the trend in two parallel lines, like a small channel. A pennant is a tiny triangle after the pole. A rectangle is a sideways box. All three are short pauses, usually from a few days to a few weeks.",
        "A healthy pause retraces only a part of the pole, often less than half. Volume usually falls during the pause and rises again on the breakout. A long, deep and heavy-volume pause is a warning. It looks more like a reversal than a rest.",
        "The pole matters too. A clean, sharp, strong pole gives a more reliable setup than a slow drift upward."
      ],
      v: { table: { head: ["Pattern", "Shape of the pause", "Typical length", "Key check"], rows: [
        ["Flag", "Small parallel drift against the trend", "Days to a few weeks", "Drift is shallow, volume falls"],
        ["Pennant", "Small converging triangle", "Days to a few weeks", "Swings get smaller, volume falls"],
        ["Rectangle", "Sideways box", "A few weeks", "Clear top and bottom, tight range"]
      ] }, cap: "Three kinds of pause." }
    },
    {
      h: "Planning the trade with numbers",
      p: [
        "Hypothetical Example, ABC Ltd. The pole runs from ₹100 to ₹128, so it is ₹28 tall. The flag drifts down to a low of ₹118. Price then closes at ₹126, above the flag. A common target is the flag low plus the pole: ₹118 + ₹28 = ₹146.",
        "Plan A buys the breakout at ₹127 with the stop at ₹116, below the flag low. Risk is ₹11 and reward is ₹19, so about 1:1.7. That is under 1:2. Plan B buys earlier at ₹124 inside the flag, with the same stop. Risk is ₹8 and reward is ₹22, so 1:2.75.",
        "Plan B has a better ratio, but it buys before the breakout and the pattern may not work. Plan A is safer but less rewarding. Neither is better in every case. Decide your rule before you trade."
      ],
      v: { table: { head: ["Plan", "Entry", "Stop", "Target", "Risk", "Reward", "Ratio"], rows: [
        ["A: buy the breakout", "₹127", "₹116", "₹146", "₹11", "₹19", "about 1:1.7"],
        ["B: buy inside the flag", "₹124", "₹116", "₹146", "₹8", "₹22", "1:2.75"]
      ] }, cap: "Hypothetical Example. Pole ₹28, flag low ₹118." }
    },
    {
      h: "When the pause fails",
      p: [
        "Sometimes price does not break up. It breaks down through the lower side of the flag. Buyers lost patience and sellers took over. The pattern failed. Your stop below the flag low gets you out for about 1R.",
        "Look for warnings. A deep pause, heavy volume on the dip, or a weak market all raise the risk. A pause that drifts for many weeks may become a new downtrend.",
        "Finally, never chase the pole itself. Buying after a vertical rise without a pause means a far stop and a big loss if price pulls back. The pause is where better entries live, so wait for it."
      ],
      v: { chart: "flag-failed", cap: "Hypothetical Example. The flag breaks down instead of up. The trade ends at the stop." }
    }
  ],
  mistakes: [
    "Buying the pole without waiting for a pause. Fix: wait for a tight base and a breakout.",
    "Calling any sideways move a flag. Fix: require a sharp pole before it.",
    "Ignoring the depth and the volume of the pause. Fix: deep and heavy pauses are warnings.",
    "Using the target as a promise. Fix: check the ratio first, and skip if it is poor.",
    "Having no stop below the pause. Fix: put it just below the pause low."
  ],
  recap: [
    "A pause inside a trend can be a flag, a pennant or a rectangle.",
    "Healthy pauses are short, shallow and quiet.",
    "Target estimate: pause low plus the pole height. It is a guide only.",
    "Stop goes just below the pause.",
    "If the pause breaks the wrong way, the pattern failed."
  ]
};

BOOK.deep[30] = {
  sections: [
    {
      h: "Why use a checklist at all?",
      p: [
        "Good decisions come from process, not from mood. A checklist forces you to look at the same things on every chart, in the same order. It stops you from falling in love with one pretty pattern and ignoring everything else.",
        "Pilots use a pre-flight checklist before every flight, even after thousands of hours. They do this because skipping one step can be costly. Trading is no different.",
        "Your five steps are: trend, structure, levels, setup and invalidation. Each answer is yes or no, with a short reason. Two or more no answers mean skip. That simple rule removes a lot of bad trades."
      ],
      tipT: "Think of it like this",
      tip: "Before you leave home, you check the lights, the gas and the lock. It takes a minute. You do not skip it because you are in a hurry. The one time you skip it is the time something goes wrong.",
      v: { flow: ["1 Trend", "2 Structure", "3 Levels", "4 Setup", "5 Invalidation", "Take or Skip"], cap: "The five-step price-action checklist." }
    },
    {
      h: "Run the checklist on one chart, step by step",
      p: [
        "Hypothetical Example, ABC Ltd. Step 1, trend: higher highs, so up. Step 2, structure: clean swings, no overlap. Step 3, levels: ₹110 was resistance and is now support after a breakout. Step 4, setup: a retest of the old level with a bounce candle.",
        "Step 5, invalidation: a close below ₹108. Now the numbers. Entry ₹114, stop ₹108 and a target at the next resistance near ₹126. Risk is ₹6, reward is ₹12, and the ratio is 1:2. That passes. The verdict is a valid candidate.",
        "Each step has a clear yes or no. If you cannot answer one, the answer is no. In particular, if you cannot say where the idea is wrong, you do not have a trade."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 114, stop: 108, target: 126 }, cap: "Hypothetical Example. The numbers of a trade that passed all five steps." }
    },
    {
      h: "Why 'skip' is a good answer",
      p: [
        "Beginners feel that skipping is a failure. It is not. Most of the time, most charts are not good setups. A trader who skips ten bad charts to take one good chart is doing the job well.",
        "Common reasons to skip: the trend is unclear, the level is messy, the market is weak, the reward is smaller than the risk, or the stop is too far for a sensible size. Even one very bad answer, such as 'no clear invalidation', is enough.",
        "A valid trade can still lose. The checklist does not predict the result. It checks the process. A good process with a loss is fine. A bad process with a win is luck, and luck runs out."
      ],
      v: { cards: [
        { t: "Unclear trend", d: "Cannot label HH/HL or LH/LL. Skip.", k: "r" },
        { t: "Messy levels", d: "Many lines, no clear reaction. Skip.", k: "r" },
        { t: "Poor ratio", d: "Reward smaller than risk. Skip.", k: "a" },
        { t: "No invalidation", d: "Cannot say where you are wrong. Skip.", k: "r" },
        { t: "All five pass", d: "Valid candidate. Plan the trade and size it.", k: "g" }
      ], cap: "Skip reasons and the one pass." }
    },
    {
      h: "How to practise on many charts",
      p: [
        "The assessment asks you to analyse many charts. Give each chart about a minute. Write the verdict for all five steps and Take or Skip. Do not look at the answers until you have written yours.",
        "Then check the answers and mark which step you got wrong. Keep a small tally. Perhaps you are good at trend but weak at levels. Then spend extra time on level lessons. This is called deliberate practice, and it is faster than reading more.",
        "Below is a Synthetic example of a first attempt on 20 charts. Notice that invalidation is the weakest step. That is common, because beginners like entries more than exits."
      ],
      v: { bars: [
        { l: "Trend", v: 17, t: "17 of 20 correct", k: "g" },
        { l: "Structure", v: 15, t: "15 of 20", k: "g" },
        { l: "Levels", v: 14, t: "14 of 20", k: "b" },
        { l: "Setup", v: 12, t: "12 of 20", k: "a" },
        { l: "Invalidation", v: 11, t: "11 of 20", k: "r" }
      ], note: "Example / Synthetic Data", cap: "Example / Synthetic Data. A first attempt. The weakest step is where to practise next." }
    }
  ],
  mistakes: [
    "Skipping a step because the chart looks great. Fix: answer all five steps, every time.",
    "Giving a vague answer such as 'trend looks okay'. Fix: write HH/HL and the level that proves you wrong.",
    "Taking a trade with two weak answers. Fix: two or more no answers means skip.",
    "Judging the process by the result. Fix: a good process can lose. Review the process, not the outcome.",
    "Checking answers before writing your own. Fix: write the verdict first, then compare."
  ],
  recap: [
    "Five steps: trend, structure, levels, setup, invalidation.",
    "Each answer is yes or no, with a reason.",
    "Two or more no answers mean skip.",
    "If you cannot say where you are wrong, there is no trade.",
    "Practise on many charts and track your weakest step."
  ]
};
