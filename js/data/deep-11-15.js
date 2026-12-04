window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[11] = {
  sections: [
    {
      h: "How to spot a swing: the neighbour test",
      p: [
        "A **swing high** is a candle whose high is above the highs of the candles on both sides of it. A **swing low** is a candle whose low is below the lows on both sides. This is the neighbour test.",
        "Look at five candle highs in a row: ₹108, ₹110, ₹112, ₹111, ₹109. The middle one, ₹112, is higher than both neighbours. It is a swing high. Prices rose, topped out, then fell away.",
        "Swings are turning points. They show where buyers or sellers gave up for a while. Later, trends, support, resistance and stops are all drawn from these points. Learn to see them quickly."
      ],
      v: { table: { head: ["Candle", "High (₹)", "Higher than both neighbours?"], rows: [["1", "108", "No (no left neighbour to compare)"], ["2", "110", "No (112 is higher on the right)"], ["3", "112", "Yes → swing high"], ["4", "111", "No (112 is higher on the left)"], ["5", "109", "No"]] }, cap: "Hypothetical highs. The neighbour test picks candle 3." }
    },
    {
      h: "Big swings and small swings",
      p: [
        "Charts contain swings inside swings. A small dip inside a big rise is a small swing. The big rise itself ends in a bigger swing. You must decide which size matters for your trade.",
        "Swing traders care about swings that stand out on the daily chart. A tiny wiggle of one or two candles is noise. A pullback that lasts several days and moves a few percent is a real swing.",
        "A simple habit: zoom out until the small noise disappears, then mark the clear peaks and dips. If you have to squint to see a swing, it is too small to matter."
      ],
      v: { chart: "dow-trend", cap: "A long uptrend with smaller pullbacks inside it. Mark the clear swings, not every wiggle. Hypothetical chart." }
    },
    {
      h: "Why swings become your stop",
      p: [
        "A swing low is where buyers last defended. If price falls below it, that defence has failed. So a stop just below a swing low is a logical place to be wrong. It is not a random percentage.",
        "This is the idea of **invalidation**. Your idea was 'buyers will keep defending the last dip'. If price breaks that dip, the idea is wrong, so you exit. The stop is your honest answer to 'where am I wrong?'",
        "The closer the swing low is to your entry, the smaller the risk per share, and the larger the quantity you can take for the same rupee risk. You will practise this arithmetic in Days 61 to 66."
      ],
      v: { chart: "trade-stop-structural", cap: "A stop below the last swing low. Hypothetical chart." }
    },
    {
      h: "A simple routine to mark swings",
      p: [
        "Use a size filter. For example, count a swing only if price moved at least 3% away from the last swing. Suppose price peaks at ₹108. A dip to ₹106.50 is a fall of (108 − 106.5) ÷ 108 = 1.4%. Ignore it. A dip to ₹103 is (108 − 103) ÷ 108 = 4.6%. Count it.",
        "Mark highs with a small red dot and lows with a green dot. Connect them in order. You will see a zig-zag. Read the zig-zag, not the candles. This is the skeleton of the chart.",
        "Do this on ten charts this week. After that you will see swings without dots. The filter percent is your own choice. Keep it fixed during a test so your results are fair."
      ],
      v: { table: { head: ["Move from swing high ₹108", "Fall", "Count it as a swing?"], rows: [["To ₹106.50", "1.4%", "No. Noise."], ["To ₹103", "4.6%", "Yes. A real dip."], ["To ₹98", "9.3%", "Yes. A big swing."]] }, cap: "Hypothetical 3% size filter." }
    }
  ],
  mistakes: [
    "Mistake: marking every tiny wiggle. → Fix: use a size filter and zoom out.",
    "Mistake: calling the current candle a swing before it is confirmed. → Fix: a swing needs candles on both sides.",
    "Mistake: placing stops at round numbers. → Fix: place them just beyond the swing that proves you wrong.",
    "Mistake: changing the filter after each chart. → Fix: keep one filter for a fair view."
  ],
  recap: [
    "A swing high is above both neighbours. A swing low is below both neighbours.",
    "Swings are the skeleton of the chart.",
    "Ignore tiny wiggles. Mark swings that stand out.",
    "Stops go just beyond the swing that proves you wrong.",
    "Mark only the swings that stand out; put stops where swings fail."
  ]
};

BOOK.deep[12] = {
  sections: [
    {
      h: "Why HH and HL mean buyers are in control",
      p: [
        "In an uptrend, buyers keep winning. Each push up goes higher than the last. That is the **higher high**. Each pullback stops above the last pullback. That is the **higher low**.",
        "Think about what the higher low says. Sellers pushed price down, but this time they got less far than before. Buyers stepped in earlier and paid more. They are in a hurry. That is strength.",
        "This is why you do not need an indicator to see an uptrend. You only need to compare each peak with the previous peak, and each dip with the previous dip."
      ],
      tipT: "Think of it like this",
      tip: "Think of a staircase going up. Each step is higher than the last. Between steps you pause. You never step down to a lower level than the previous landing. If you do, you are no longer climbing.",
      v: { chart: "trendline-up", cap: "A rising line under the higher lows. Hypothetical chart." }
    },
    {
      h: "The trend lives until the last higher low breaks",
      p: [
        "An uptrend is not over because of one red candle. It is in question only when price closes below the **last higher low**. That level is the line in the sand.",
        "Why wait for a close below it? Because intraday dips often spike below a level and recover. A close below shows that buyers did not defend it by the end of the day.",
        "When the last higher low breaks, the pattern of higher lows is broken. It does not mean a crash will follow. It means your uptrend idea is no longer proven. Stop buying pullbacks until a new pattern forms."
      ],
      v: { chart: "pullback-deep", cap: "A pullback that falls below the last higher low. The uptrend is in question. Hypothetical chart." }
    },
    {
      h: "Using the last higher low as your stop",
      p: [
        "Now connect it to a trade. Suppose ABC Ltd. is in an uptrend. The last higher low is ₹950. You plan to buy near ₹1,000. A stop just under the low, at ₹945, is where your idea fails.",
        "Risk per share is ₹1,000 − ₹945 = ₹55. If a target at ₹1,110 is realistic, reward per share is ₹110. That is 1:2. With ₹5,00,000 and 1% risk (₹5,000), you can buy 5,000 ÷ 55 = 90 shares (rounded down).",
        "Position value is 90 × ₹1,000 = ₹90,000. Notice that you did not choose 90 shares by feeling. The stop distance and the risk limit chose it. This is how professionals think."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 945, target: 1110, capital: 500000, riskPct: 1 }, cap: "Hypothetical plan. Stop just below the last higher low." }
    },
    {
      h: "Strong, healthy and weak uptrends",
      p: [
        "Not all uptrends are equal. A strong uptrend rises steeply with shallow pullbacks. A healthy uptrend rises steadily with normal pullbacks. A weak uptrend barely makes new highs, and its higher lows sit very close to the lows before.",
        "A weak uptrend is easy to break. Your stop may be hit by a small dip. A strong uptrend can become stretched, and a late entry can be risky. The best entries are usually pullbacks in a healthy uptrend, close to the last higher low.",
        "Do not try to grade trends by feel. Count the highs and the lows, and look at how deep the pullbacks are. You will refine this in the pullback lessons in Phase 4."
      ],
      v: { table: { head: ["Type", "New highs", "Pullbacks", "What to think"], rows: [["Strong", "Fast, big steps", "Shallow", "Do not chase a stretched move"], ["Healthy", "Steady", "Moderate, orderly", "Best place to plan a pullback entry"], ["Weak", "Barely higher", "Close to the last low", "Easy to break. Be careful."]] }, cap: "Three kinds of uptrend." }
    }
  ],
  mistakes: [
    "Mistake: calling any rise an uptrend. → Fix: count HH and HL. If they are missing, it is not an uptrend.",
    "Mistake: exiting on one red candle. → Fix: judge the trend by the last higher low, not by one candle.",
    "Mistake: buying far above the last higher low. → Fix: the further you are from it, the larger the risk per share.",
    "Mistake: ignoring a break of the last higher low. → Fix: treat it as a warning and stop buying pullbacks."
  ],
  recap: [
    "HH + HL = uptrend. Buyers pay more each time.",
    "The uptrend is intact until price closes below the last higher low.",
    "The last higher low is a logical stop area.",
    "Stop distance and risk limit decide your quantity.",
    "No higher highs and higher lows, no uptrend trade."
  ]
};

BOOK.deep[13] = {
  sections: [
    {
      h: "The mirror image of an uptrend",
      p: [
        "A downtrend is an uptrend turned upside down. Each peak is lower than the one before. That is a **lower high**. Each dip goes lower than the one before. That is a **lower low**.",
        "The lower high is the key. Buyers tried to push price up, but they failed to reach the last peak. Sellers took over earlier. Sellers are in a hurry. That is weakness.",
        "You read it the same way as an uptrend: compare each peak with the previous peak and each dip with the previous dip. Only the direction changes."
      ],
      v: { table: { head: ["", "Uptrend", "Downtrend"], rows: [["Peaks", "Higher highs (HH)", "Lower highs (LH)"], ["Dips", "Higher lows (HL)", "Lower lows (LL)"], ["Who is in control?", "Buyers", "Sellers"], ["Trend is in question when…", "Last higher low breaks", "Last lower high breaks"], ["Best beginner action", "Look for pullback setups", "Usually wait"]] }, cap: "Uptrend and downtrend side by side." }
    },
    {
      h: "Why 'cheap' can get cheaper",
      p: [
        "A falling stock looks cheap. Beginners think: it was ₹1,000, now it is ₹800, so it must come back. But a price is not cheap or expensive by itself. In a downtrend, sellers keep pushing it lower.",
        "Losses are also harder to recover than they look. If a stock falls 20%, it needs a 25% rise to get back. If it falls 50%, it needs a 100% rise. The deeper the fall, the harder the climb.",
        "That is why protecting capital comes first. A downtrend can last longer than you can wait. Buying 'because it fell' is guessing the bottom. Trends give better odds than guesses."
      ],
      v: { bars: [{ l: "After a 10% fall, gain needed to recover", v: 11.1, t: "+11.1%", k: "a" }, { l: "After a 20% fall, gain needed", v: 25, t: "+25%", k: "a" }, { l: "After a 33% fall, gain needed", v: 50, t: "+50%", k: "r" }, { l: "After a 50% fall, gain needed", v: 100, t: "+100%", k: "r" }], cap: "Simple arithmetic. Example: ₹1,000 → ₹800 (−20%) needs ₹800 → ₹1,000, which is +25%." }
    },
    {
      h: "What a beginner does in a downtrend",
      p: [
        "This book teaches long trades in cash equity first. In a downtrend, the best action for a beginner is usually to wait. Waiting is not weakness. It is a decision.",
        "Use the time well. Keep the stock on a watchlist. Mark the last lower high. Watch for the first sign of change: price stops making lower lows, forms a higher low, and then breaks above the last lower high. Do not guess the bottom.",
        "Never **average down**, which means buying more of a falling stock to lower your average price. It makes a small mistake into a big one. Each purchase needs its own plan and stop."
      ],
      v: { cards: [{ t: "Wait", d: "No uptrend, no long trade. Doing nothing is a position.", k: "a" }, { t: "Watch for change", d: "First higher low, then a break above the last lower high.", k: "b" }, { t: "Never average down", d: "Adding to a loser makes a small mistake big.", k: "r" }, { t: "Use the time", d: "Study charts and review old trades.", k: "g" }], cap: "Four habits in a downtrend." }
    },
    {
      h: "How downtrends end",
      p: [
        "Downtrends end in steps, not suddenly. First, price stops making lower lows. Then it makes a higher low. Then it breaks above the last lower high. At that point the pattern has changed from LH and LL to a possible HL and HH.",
        "Even then, the change can fail. A downtrend can resume. This is why you wait for evidence and plan a stop. The chart below shows one common way a fall can turn into a base.",
        "You will learn these patterns, such as double bottoms, in Phase 2. For now, the lesson is simple. Do not buy because price is low. Buy when evidence shows buyers are taking control."
      ],
      v: { chart: "double-bottom", cap: "A fall that stops, makes a second low and then breaks above the middle high. A preview of a turn. Hypothetical chart." }
    }
  ],
  mistakes: [
    "Mistake: buying because a stock is 'cheap' after a fall. → Fix: wait for a higher low and a break of the last lower high.",
    "Mistake: averaging down. → Fix: no adding to losers. Each trade needs its own plan and stop.",
    "Mistake: assuming a bounce means the trend changed. → Fix: a bounce that stays below the last lower high is still a downtrend.",
    "Mistake: trying to trade every chart. → Fix: skipping a downtrend is a valid decision."
  ],
  recap: [
    "LH + LL = downtrend. Sellers accept lower prices each time.",
    "Big falls need even bigger gains to recover.",
    "Beginners usually wait in a downtrend and never average down.",
    "A downtrend ends in steps: no new low, a higher low, then a break of the last lower high.",
    "In a downtrend, the best trade is often no trade."
  ]
};

BOOK.deep[14] = {
  sections: [
    {
      h: "The anatomy of a range",
      p: [
        "A **range** is price moving sideways between a top and a bottom. The top is resistance. The bottom is support. Price bounces back and forth between them.",
        "Suppose ABC Ltd. bounces between about ₹103 and ₹112. The range height is ₹112 − ₹103 = ₹9, which is about 8.7% of ₹103. The middle is around ₹107.50. Traders watch the edges, not the middle.",
        "A range is a pause. Buyers and sellers are in balance. Sooner or later one side wins and price breaks out of the range. Nobody knows the direction in advance."
      ],
      v: { chart: "rectangle", cap: "A sideways range after a rise, then a break upward. Hypothetical chart." }
    },
    {
      h: "A healthy base versus messy chop",
      p: [
        "Not every sideways chart is a good base. A healthy base is tidy. The top is clear, the bottom is clear, and candles are small and calm. Volume often dries up as the base matures. It looks like price is taking a rest.",
        "A messy range has no clear edges. Candles are big, wicks are long and highs and lows are random. There is nothing to measure and no logical stop. It is noise. The right decision is usually to skip it.",
        "Also notice where the base sits. A base after a rise, near the top of a trend, is a rest. A base after a long fall may be a quiet downtrend. Always look at what happened before."
      ],
      v: { table: { head: ["Feature", "Healthy base", "Messy chop"], rows: [["Top and bottom", "Clear, touched a few times", "Unclear, always changing"], ["Candles", "Small and calm", "Large with long wicks"], ["Volume", "Often quiet inside the base", "Random spikes"], ["Stop placement", "Just outside the range", "No logical place"], ["Decision", "Watch for a break", "Skip"]] }, cap: "Compare before you trade." }
    },
    {
      h: "How a range ends: breakouts and fake-outs",
      p: [
        "A range ends when price closes outside it. A close above the top is a breakout. A close below the bottom is a breakdown. A strong breakout often has a large candle and a jump in volume.",
        "But many breakouts fail. A wick above the top that closes back inside is a **false breakout**. Buyers who chased it are trapped. They sell in a hurry, and price falls back into the range.",
        "That is why this book talks about closes, not wicks, and about volume. You will practise this on Day 20 and Day 21. For now, remember that a break is a claim. The next candles show whether it holds."
      ],
      v: { chart: "breakout-close", cap: "A strong break: a close above the top with a volume spike. Hypothetical chart." }
    },
    {
      h: "Trading a range: edges, not the middle",
      p: [
        "A range trader tries to buy near the bottom and sell near the top. The middle has the worst odds because you are far from both the stop and the target. The edges give better risk to reward.",
        "Example. Buy ABC Ltd. at ₹104, near the bottom. Stop at ₹101, below the range. Target at ₹111, near the top. Risk is ₹3. Reward is ₹7. That is about 1:2.3. With ₹5,00,000 and 1% risk (₹5,000), quantity is 5,000 ÷ 3 = 1,666 shares.",
        "The risk: the range can break down. Then your stop is hit. That is a normal loss. Also costs are higher in tight stops because slippage matters more. A range plan is only as good as the range itself."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 104, stop: 101, target: 111, capital: 500000, riskPct: 1 }, cap: "Hypothetical range trade near the bottom edge." }
    }
  ],
  mistakes: [
    "Mistake: trading in the middle of a range. → Fix: wait for the edges where risk is small.",
    "Mistake: calling a messy chart a base. → Fix: demand clear edges and calm candles.",
    "Mistake: treating a wick above the top as a breakout. → Fix: wait for a close and check volume.",
    "Mistake: placing a stop inside the range. → Fix: place it just outside, where the range is proven wrong."
  ],
  recap: [
    "A range is sideways movement between support and resistance.",
    "A healthy base is tidy. A choppy chart is noise.",
    "A range ends with a close outside it. The direction is unknown beforehand.",
    "Wicks fake you out. Closes and volume tell more.",
    "Trade tidy ranges at their edges; skip the messy ones."
  ]
};

BOOK.deep[15] = {
  sections: [
    {
      h: "The five skills of Phase 1",
      p: [
        "In the first 15 days you built five skills. You can read a chart, read a candle, find swings, name a trend and spot a range. Together they let you describe any chart in a few sentences.",
        "These are the foundation. Everything later, such as support, breakouts, indicators and setups, stands on them. If you can describe a chart honestly, you can decide on it. If you cannot, no indicator will save you.",
        "The assessment tests all five together. You will see charts without labels, like in real life. Take your time. The goal is not a perfect score. The goal is to know where to improve."
      ],
      v: { cards: [{ t: "Read the chart", d: "Price, time, volume, timeframes (Day 5).", k: "b" }, { t: "Read a candle", d: "OHLC, body, wicks, context (Days 6–10).", k: "g" }, { t: "Find the swings", d: "Swing highs and lows (Day 11).", k: "a" }, { t: "Name the trend", d: "HH+HL, LH+LL or sideways (Days 12–13).", k: "v" }, { t: "Spot the range", d: "Tidy base or messy chop (Day 14).", k: "r" }], cap: "Five skills, fifteen days." }
    },
    {
      h: "A routine for any unlabelled chart",
      p: [
        "Use the same routine every time. First, look at the whole chart and ignore small details. Second, mark the clear swing highs and lows. Third, compare each new swing with the one before. Name the trend.",
        "Fourth, look at the last few candles and ask where they sit. Fifth, decide: is there a place, a trend and a clear stop? If not, the answer is skip. Write one sentence: trend, latest behaviour, decision.",
        "A routine removes guessing. It also helps under pressure. When the market is moving and you feel rushed, a routine keeps you calm."
      ],
      v: { steps: ["Look at the whole chart, ignore small wiggles", "Mark the clear swing highs and lows", "Compare each swing with the previous one", "Name the trend: up, down or sideways", "Check the last candles, the place and the stop", "Write one sentence and decide: plan or skip"], cap: "The Phase 1 routine." }
    },
    {
      h: "Common traps in the assessment",
      p: [
        "Most wrong answers come from the same few traps. People name the trend from the last candle only. They call a messy range an uptrend because price ended higher. Or they mark every wiggle as a swing.",
        "Another trap is forgetting that sideways is a valid answer. Not every chart has a trend. If highs and lows are not clearly rising or falling, say sideways. It is a correct and useful answer.",
        "A third trap is hurry. A wrong answer after careful thought teaches you something. A rushed answer teaches you nothing. Read the whole chart before you click."
      ],
      v: { table: { head: ["Trap", "Why it happens", "Fix"], rows: [["Naming the trend from one candle", "Recency", "Compare swings across the whole chart"], ["Marking every wiggle", "No size filter", "Zoom out and mark clear swings"], ["Forcing a trend on a range", "Wanting an answer", "Sideways is a valid answer"], ["Rushing", "Time pressure", "Read first, click later"]] }, cap: "Four traps and how to avoid them." }
    },
    {
      h: "What to do with your score",
      p: [
        "If you score 80% or more, you are ready for Phase 2, where you study support, resistance, breakouts and patterns. You still read the explanations of missed answers.",
        "If you score between 60% and 79%, review the specific days your wrong answers point to. Then retry the chart challenges from those days. If you score below 60%, repeat Days 11 to 14 slowly. Do not rush forward. Phase 2 builds directly on these skills.",
        "Remember that the score is for you. Nobody grades it. A low score now saves you from real losses later."
      ],
      v: { flow: ["80% or more: go to Phase 2", "60–79%: review the missed topics, then go on", "Under 60%: repeat Days 11–14 first"], cap: "How to use your assessment score." }
    }
  ],
  mistakes: [
    "Mistake: naming the trend from the latest candle. → Fix: compare the swings across the whole chart.",
    "Mistake: forcing every chart into an uptrend or downtrend. → Fix: sideways is a valid answer.",
    "Mistake: skipping the explanations after a right answer. → Fix: read them. They confirm your reasoning.",
    "Mistake: rushing into Phase 2 after a low score. → Fix: repeat the weak days first."
  ],
  recap: [
    "Phase 1 gave you five skills: chart, candle, swings, trend, range.",
    "Use one routine on every unlabelled chart.",
    "Sideways is a valid and useful answer.",
    "Use your score to decide: move on, review, or repeat.",
    "Name the trend first; if you cannot, skip the chart."
  ]
};
