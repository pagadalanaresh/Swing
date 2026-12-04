window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

/* ================= DEEP 61 — Stop-Loss Basics ================= */
BOOK.deep[61] = {
  sections: [
    {
      h: "What a stop-loss really is",
      p: [
        "A stop-loss is a price you choose before you buy. If price reaches it, you leave. The stop is not a sign of weakness. It is the point where your reason for buying is no longer true.",
        "Think of every trade as a question: “At what price am I clearly wrong?” Say you buy ABC Ltd. at ₹500 because it bounced from a floor near ₹480. If price falls well below that floor, the bounce story has failed. A stop at ₹475 says: below here, I leave.",
        "The distance from ₹500 to ₹475 is ₹25. That is your risk per share. With 100 shares, the planned loss is ₹2,500. You know the worst normal case before you press the buy button, and that keeps the mind calm."
      ],
      tipT: "Think of it like this",
      tip: "A fire exit in a cinema hall. You hope you never use it. But you must know where it is before the film starts, not after the smoke appears.",
      v: { steps: ["Find the level where your reason for buying fails", "Put the stop just beyond that level", "Risk per share = entry − stop", "Planned loss = risk per share × quantity", "Write all four numbers down before you buy"], cap: "Hypothetical Example — the four numbers to write before every trade." }
    },
    {
      h: "Planned loss and surprise loss",
      p: [
        "A planned loss is small and finished. Entry ₹1,000, stop ₹950, 100 shares. If the stop is hit, you lose about ₹5,000. You expected it. You write it in the journal and move on.",
        "A surprise loss is bigger than the plan. It has only a few causes: a gap, a stop that was moved, no stop at all, or a quantity that was too large. Each cause has a fix.",
        "On a ₹5,00,000 account, ₹8,000 is 1.6% and ₹15,000 is 3%. Only the first row below follows the plan. The last two rows come from breaking the plan. The gap row is a risk you manage with smaller size."
      ],
      v: { table: { head: ["What happens", "Exit price", "Loss on 100 shares", "In R (1R = ₹5,000)"], rows: [["Stop hit as planned", "₹950", "₹5,000", "1.0R"], ["Gap: next day opens at ₹920", "₹920", "₹8,000", "1.6R"], ["Stop moved down to ₹900, then hit", "₹900", "₹10,000", "2.0R"], ["No stop, falls to ₹850", "₹850", "₹15,000", "3.0R"]] }, cap: "Hypothetical Example — entry ₹1,000, stop ₹950. Before costs." }
    },
    {
      h: "Why gaps happen",
      p: [
        "The Indian market trades from about 9:15 am to 3:30 pm. News can arrive at night: results, a global fall, a company announcement. Your stop order cannot work while the market is closed.",
        "When trading starts the next morning, price may open far below your stop. The first available price is where you get out. The stop price was only a wish, not a guarantee.",
        "Say you bought at ₹120 with a stop at ₹112. Bad news comes in the evening and the stock opens at ₹106. You planned to lose ₹8 a share. You lost ₹14. That is 1.75R, almost double the plan.",
        "You cannot remove gap risk. You can shrink it. Use a smaller quantity, avoid fresh trades just before results, and prefer stocks without a history of big gaps."
      ],
      tipT: "Think of it like this",
      tip: "A river flood at night. The warning bell is set for one metre of water. By morning the water is at two metres. The bell still rings, but the water has already risen.",
      v: { flow: ["Buy ₹120, stop ₹112", "Market closes", "Bad news arrives", "Next day opens ₹106", "Stop triggers, exit near ₹106", "Loss ₹14 a share = 1.75R"], cap: "Hypothetical Example — how a gap beats a stop." }
    },
    {
      h: "Three habits that make stops work",
      p: [
        "First, write the stop before you buy. Second, never move a stop away from price. You may move it closer to protect profit later. You may never move it further to avoid a loss.",
        "Third, keep the quantity modest so that even a gap does not hurt badly. If your normal planned loss is 1% of the account, a 1.6R gap costs about 1.6%. That is annoying, not fatal."
      ],
      v: { cards: [{ t: "Before", d: "Write entry, stop and quantity before you press buy.", k: "g" }, { t: "During", d: "Never move the stop further from price. Closer is allowed.", k: "b" }, { t: "Size", d: "Keep quantity small enough that a gap is survivable.", k: "a" }, { t: "After", d: "Record the result in R. Write the reason for any loss over 1R.", k: "v" }], cap: "A simple stop-loss routine." }
    }
  ],
  mistakes: [
    "Deciding the stop after price drops → Decide it before buying, when you are calm.",
    "Moving the stop further away to avoid a loss → Never widen it. If you want more room, buy fewer shares next time.",
    "Keeping a “mental stop” that lives only in your head → Place a stop order or an alert, and act on it.",
    "Choosing the stop by how much money you can bear, not by the chart → The chart picks the stop. The risk limit picks the quantity.",
    "Ignoring gap risk before results → Reduce size or skip trades just before big events."
  ],
  recap: [
    "A stop is the price where your reason for buying is proven wrong.",
    "Risk per share = entry − stop. Planned loss = risk per share × quantity.",
    "A planned loss is 1R. Anything bigger needs an explanation.",
    "Gaps can skip your stop, so keep position size modest.",
    "Decide the stop before the trade. Never move it further away."
  ]
};

/* ================= DEEP 62 — Structural Stops ================= */
BOOK.deep[62] = {
  sections: [
    {
      h: "Let the chart choose the stop",
      p: [
        "A stop should have a reason. The best reason is on the chart. For a long trade, look for the last swing low, or the bottom of a support zone. If price closes below it, the picture that made you buy has changed.",
        "Many beginners do the opposite. They pick a number first, like “3%”, and hope the chart agrees. The chart does not know your number. It follows buyers and sellers.",
        "So the order is: chart first, stop second, quantity third. The chart says where the idea is wrong. The stop goes there. Your risk limit then tells you how many shares fit."
      ],
      tipT: "Think of it like this",
      tip: "Building a bridge. The engineer first checks where the river is narrow and the ground is firm. Only then does she decide the budget and the number of pillars. You do not fix the number of pillars first.",
      v: { chart: "support-bounces", cap: "Hypothetical Example — three bounces from the same floor. A stop belongs just under that floor." }
    },
    {
      h: "Why you need a small buffer",
      p: [
        "Price often dips a little below a level before it turns back. These quick dips are called wicks. If your stop sits exactly on the level, a wick can take you out, and then the trend continues without you.",
        "So add a small buffer below the level. How big? A simple teaching idea is a few rupees, or a fraction of the ATR such as 0.25 to 0.5 ATR. It is an example, not a law. Look at past wicks on the same chart.",
        "On a ₹126 stock with a swing low at ₹111, a ₹1.50 buffer gives a stop at ₹109.50. Risk is ₹16.50 a share. That is wider than a 3% stop, and it has a reason."
      ],
      v: { chart: "zone-not-line", cap: "Hypothetical Example — support is a zone. Wicks poke below the line, so the stop needs a buffer." }
    },
    {
      h: "Same risk, very different trades",
      p: [
        "A new example. ABC Ltd. trades at ₹200. The last swing low is ₹184. With a ₹2 buffer, the structural stop is ₹182. A 3% stop would be ₹194. The risk budget is ₹3,000.",
        "Structural stop: risk per share is ₹18, so ₹3,000 ÷ ₹18 = 166 shares (rounded down). Position value is 166 × ₹200 = ₹33,200. If stopped, the loss is 166 × ₹18 = ₹2,988.",
        "3% stop: risk per share is ₹6, so ₹3,000 ÷ ₹6 = 500 shares. Position value is ₹1,00,000. The stop is only ₹6 away, probably inside everyday noise. You buy three times more shares for a stop that is much easier to hit."
      ],
      v: { table: { head: ["", "Structural stop", "3% stop"], rows: [["Stop price", "₹182", "₹194"], ["Risk per share", "₹18", "₹6"], ["Quantity (₹3,000 risk)", "166", "500"], ["Position value", "₹33,200", "₹1,00,000"], ["Planned loss if hit", "₹2,988", "₹3,000"], ["Hit by normal noise?", "Less likely", "More likely"]] }, cap: "Hypothetical Example — entry ₹200. Same rupee risk, very different positions." }
    },
    {
      h: "What if the structural stop is too far?",
      p: [
        "Sometimes the swing low is far below. Risk per share becomes large. You have three honest choices. Buy fewer shares. Wait for a better entry closer to the level. Or skip the trade.",
        "You must not move the stop closer just to buy more shares. That is like shortening a rope to feel safe. The chart’s answer has not changed. You only changed where you pretend it is."
      ],
      tipT: "Think of it like this",
      tip: "Buying a sofa for a small flat. If it does not fit through the door, you do not cut the door frame. You buy a smaller sofa, or skip it.",
      v: { flow: ["Find the swing low", "Subtract a small buffer = stop", "Risk per share = entry − stop", "Quantity = risk limit ÷ risk per share", "Position value within capital?", "Yes: trade it. No: reduce, wait or skip"], cap: "The structural stop routine." }
    }
  ],
  mistakes: [
    "Using one fixed percentage on every stock → Let each chart choose its own stop, then fit the quantity.",
    "Putting the stop exactly on the level → Add a small buffer below it so wicks do not take you out.",
    "Moving the stop closer to buy more shares → Keep the chart’s stop and accept a smaller quantity.",
    "Treating support as one exact line → Treat it as a zone and place the stop below the whole zone.",
    "Forgetting to check position value against capital → Always check quantity × entry before you buy."
  ],
  recap: [
    "Chart first, stop second, quantity third.",
    "A structural stop sits just below the last swing low or support zone.",
    "A small buffer protects you from normal wicks.",
    "A wider stop means fewer shares for the same rupee risk.",
    "If the stop is too far for your risk limit, reduce, wait or skip."
  ]
};

/* ================= DEEP 63 — ATR Stops ================= */
BOOK.deep[63] = {
  sections: [
    {
      h: "ATR in plain words",
      p: [
        "ATR means Average True Range. It tells you how far a stock normally moves in one day, from low to high, averaged over about 14 days. Big ATR means a restless stock. Small ATR means a calm one.",
        "Here is a simple version with five days. If the daily ranges were ₹8, ₹12, ₹10, ₹14 and ₹6, the average is ₹50 ÷ 5 = ₹10. So this stock normally moves about ₹10 a day. Charting software also counts gaps, but the idea is the same.",
        "Why does this matter for stops? A stop only ₹4 away from entry on a stock that moves ₹10 a day will be hit by ordinary noise, not by a real change of trend."
      ],
      tipT: "Think of it like this",
      tip: "The daily fare range of an auto-rickshaw on your street. If the fare normally changes by ₹10 between morning and evening, a ₹4 difference tells you nothing. Only a bigger jump is real news.",
      v: { table: { head: ["Day", "High", "Low", "Range"], rows: [["Mon", "₹208", "₹200", "₹8"], ["Tue", "₹212", "₹200", "₹12"], ["Wed", "₹211", "₹201", "₹10"], ["Thu", "₹215", "₹201", "₹14"], ["Fri", "₹207", "₹201", "₹6"], ["Average", "", "", "₹10"]] }, cap: "Hypothetical Example — a simple 5-day range average (real ATR uses 14 days and gaps)." }
    },
    {
      h: "Turning ATR into a stop",
      p: [
        "A common teaching idea is to put the stop 1, 1.5 or 2 ATR below entry. These are examples, not rules. The right distance depends on the chart, the stock and your risk limit.",
        "Let us test it. XYZ Ltd. trades at ₹250 and ATR is ₹5. The stops are ₹245, ₹242.50 and ₹240. The risk per share is ₹5, ₹7.50 and ₹10. With a ₹3,000 budget, the quantities are 600, 400 and 300.",
        "See the pattern. A wider stop gives a smaller position. The rupee risk stays the same. You are not risking more by using 2 ATR. You are just buying fewer shares."
      ],
      v: { table: { head: ["Stop style", "Stop price", "Risk per share", "Quantity (₹3,000)"], rows: [["1 ATR", "₹245", "₹5", "600"], ["1.5 ATR", "₹242.50", "₹7.50", "400"], ["2 ATR", "₹240", "₹10", "300"]] }, cap: "Hypothetical Example — XYZ Ltd., entry ₹250, ATR ₹5." }
    },
    {
      h: "Calm stock, wild stock",
      p: [
        "Take two stocks that both trade at ₹1,000. Stock A has ATR ₹10. Stock B has ATR ₹40. Using a 1.5 ATR stop, A needs ₹15 of room and B needs ₹60.",
        "With a ₹6,000 risk budget, you buy ₹6,000 ÷ ₹15 = 400 shares of A, but only ₹6,000 ÷ ₹60 = 100 shares of B. Same rupee risk, one quarter of the shares.",
        "This is why equal rupee amounts in each stock do not mean equal risk. A ₹1,00,000 position in the wild stock carries far more risk than ₹1,00,000 in the calm one."
      ],
      v: { bars: [{ l: "Stock A (ATR ₹10)", v: 400, t: "400 shares", k: "g" }, { l: "Stock B (ATR ₹40)", v: 100, t: "100 shares", k: "a" }], cap: "Hypothetical Example — same ₹6,000 risk, 1.5 ATR stop." }
    },
    {
      h: "ATR plus structure",
      p: [
        "ATR measures noise. It does not read the chart. So use both. First find the structural stop under the swing low. Then ask: is that stop at least about 1 ATR away? If not, it may sit inside normal noise.",
        "If the ATR stop falls inside a support zone, move it below the zone. If the structure is very far, reduce quantity or skip. ATR cannot see tomorrow’s news. A big gap can be many times the ATR, so size must stay modest."
      ],
      v: { cards: [{ t: "ATR says", d: "How big is normal noise? Keep the stop outside it.", k: "b" }, { t: "Structure says", d: "Where is the idea wrong? Put the stop beyond that level.", k: "g" }, { t: "Risk limit says", d: "How many shares fit? Divide risk by risk per share.", k: "v" }, { t: "News says", d: "Gaps ignore ATR. Keep size modest around events.", k: "a" }], cap: "Four voices to listen to before you place a stop." }
    }
  ],
  mistakes: [
    "Using “2 ATR” on every stock without looking → Check the chart structure first. ATR only tests the distance.",
    "Placing a stop closer than normal daily movement → Keep it outside the typical daily range.",
    "Forgetting to cut quantity when the stop gets wider → Recalculate: risk limit ÷ new risk per share.",
    "Thinking ATR protects against gaps → ATR describes normal days. Use smaller size around results.",
    "Comparing stocks by price instead of volatility → A ₹100 wild stock can be riskier than a ₹1,000 calm one."
  ],
  recap: [
    "ATR is the stock’s typical daily movement.",
    "A stop inside the noise gets hit for no reason.",
    "Wider stop, smaller quantity, same rupee risk.",
    "There is no universal ATR number. Structure and risk limit decide.",
    "ATR cannot see gaps or news."
  ]
};

/* ================= DEEP 64 — Account Risk ================= */
BOOK.deep[64] = {
  sections: [
    {
      h: "Account risk in one line",
      p: [
        "Account risk is the share of your trading capital you accept losing if one trade hits its stop. It is a number you choose before the trade, not after.",
        "With capital of ₹5,00,000, risking 0.5% means a planned loss of ₹2,500. Risking 1% means ₹5,000. Risking 2% means ₹10,000. In this book 0.5% and 1% are only educational examples. They are not advice.",
        "Why a percentage and not a fixed rupee amount? Because your account changes. A loss of ₹5,000 is 1% of ₹5,00,000 but 2% of ₹2,50,000. A percentage scales with the account."
      ],
      tipT: "Think of it like this",
      tip: "A household budget. You do not spend the same ₹20,000 at a wedding every month. You decide a share of your income. When income falls, the share keeps you safe.",
      v: { table: { head: ["Risk per trade", "Planned loss (₹5,00,000)", "Planned loss (₹2,50,000)"], rows: [["0.5%", "₹2,500", "₹1,250"], ["1%", "₹5,000", "₹2,500"], ["2%", "₹10,000", "₹5,000"]] }, cap: "Hypothetical Example — a percentage keeps risk in proportion to the account." }
    },
    {
      h: "Losing streaks are normal",
      p: [
        "Every method loses sometimes, and losses come in clusters. Here is the maths. Suppose a method wins 50% of its trades. In any run of 100 trades, a streak of 5 or more losses in a row happens in roughly 8 out of 10 such runs. This comes from simple probability, not from bad luck.",
        "Now suppose a method wins only 40% of the time. In 100 trades, a streak of 8 or more losses appears about half the time. In 200 trades it appears about three times out of four.",
        "So losing streaks are not a sign that something is broken. They are part of the ride. The only question is: can your account survive them without you losing your nerve?"
      ],
      v: { bars: [{ l: "50% win rate: 5+ losses in a row, in 100 trades", v: 81, t: "about 81%", k: "a" }, { l: "40% win rate: 8+ losses in a row, in 100 trades", v: 49, t: "about 49%", k: "a" }, { l: "40% win rate: 8+ losses in a row, in 200 trades", v: 75, t: "about 75%", k: "r" }], cap: "Example / Synthetic Data — chance of seeing at least one such streak (simple probability model)." }
    },
    {
      h: "The recovery problem",
      p: [
        "A loss and a gain are not symmetrical. If your account falls 10%, you need a gain of 11.1% to get back. A 20% fall needs 25%. A 50% fall needs 100%.",
        "The formula is simple: gain needed = 1 ÷ (1 − loss) − 1. For a 30% loss, 1 ÷ 0.70 − 1 = 42.9%.",
        "This is the real reason for small risk. It is not that you expect to lose often. It is that deep holes are very hard to climb out of, and fear in a deep hole makes traders take bigger risks."
      ],
      v: { table: { head: ["Account falls by", "Gain needed to recover"], rows: [["5%", "5.3%"], ["10%", "11.1%"], ["20%", "25%"], ["30%", "42.9%"], ["40%", "66.7%"], ["50%", "100%"]] }, cap: "The deeper the hole, the steeper the climb." }
    },
    {
      h: "Open risk: several trades at once",
      p: [
        "Risk per trade is only half the story. Add up the risk of all trades that are open together. Three trades at 1% each means 3% of the account is at risk at the same time.",
        "If those three are in the same sector, one bad day can hit all three stops together. A market fall can do the same to stocks in different sectors. So many traders also set an upper limit for total open risk, for example 3% to 5% as an educational idea.",
        "A smaller number is easier to live with. Start small. You can raise your risk later, after the journal shows that you follow your rules."
      ],
      v: { cards: [{ t: "Per trade", d: "The share of capital lost if one stop is hit. Example: 0.5% to 1%.", k: "b" }, { t: "Open risk", d: "The sum of all open trades’ risk. Three trades at 1% = 3%.", k: "a" }, { t: "Same sector", d: "Related stocks can fall together. Count them as one big bet.", k: "r" }, { t: "Your comfort", d: "Pick a level that lets you sleep and follow the plan.", k: "g" }], cap: "Think about risk at three levels." }
    }
  ],
  mistakes: [
    "Risking a large share because a setup “feels sure” → No setup is sure. Keep risk fixed on every trade.",
    "Raising risk after a few wins → Wins can be luck. Raise risk only after a long record shows discipline.",
    "Counting only one trade’s risk → Add up all open trades, and treat same-sector stocks as one bet.",
    "Using a fixed rupee loss that never changes → Use a percentage so risk shrinks when the account shrinks.",
    "Treating 1% as a rule for everyone → It is an example. Choose your own level and test it."
  ],
  recap: [
    "Account risk = capital × risk %. It is the planned loss on one trade.",
    "Losing streaks are normal for every method.",
    "A 50% loss needs a 100% gain to recover.",
    "Small risk keeps you in the game and keeps emotions calmer.",
    "Add up open risk across all trades, not just one."
  ]
};

/* ================= DEEP 65 — Position Sizing ================= */
BOOK.deep[65] = {
  sections: [
    {
      h: "The four steps, slowly",
      p: [
        "Position sizing is a short recipe. Let us cook it with a new example. Capital is ₹8,00,000 and risk is 0.5%. Entry is ₹640 and the stop is ₹610.",
        "Step 1: accepted risk = ₹8,00,000 × 0.5% = ₹4,000. Step 2: risk per share = ₹640 − ₹610 = ₹30. Step 3: quantity = ₹4,000 ÷ ₹30 = 133.33, so 133 shares (always round down).",
        "Step 4: position value = 133 × ₹640 = ₹85,120. If the stop is hit, the loss is 133 × ₹30 = ₹3,990, just under the ₹4,000 limit. Every number has one job. None is a guess."
      ],
      v: { steps: ["Accepted risk = capital × risk %  →  ₹8,00,000 × 0.5% = ₹4,000", "Risk per share = entry − stop  →  ₹640 − ₹610 = ₹30", "Quantity = accepted risk ÷ risk per share  →  ₹4,000 ÷ ₹30 = 133 (round down)", "Position value = quantity × entry  →  133 × ₹640 = ₹85,120", "Check: loss if stopped = 133 × ₹30 = ₹3,990 ≤ ₹4,000"], cap: "Hypothetical Example — XYZ Ltd." }
    },
    {
      h: "Why we divide by risk per share",
      p: [
        "A common beginner error is to divide the risk by the price. ₹4,000 ÷ ₹640 = 6.25, so the trader buys 6 shares. But a stop hit on 6 shares loses only 6 × ₹30 = ₹180. That is 0.02% of the account, far below the plan.",
        "The risk on one share is the gap between entry and stop, not the price of the share. A ₹640 share with a ₹30 stop and a ₹64 share with a ₹30 stop carry the same risk per share.",
        "So the divisor is always the risk per share. Say it aloud: “Risk divided by risk per share.”"
      ],
      tipT: "Think of it like this",
      tip: "Buying tickets for a cricket stand. You do not divide your budget by the stadium’s capacity. You divide it by the price of one ticket. Here the “ticket price” is the risk per share.",
      v: { table: { head: ["Method", "Quantity", "Loss if stop is hit", "Verdict"], rows: [["Divide by entry price (wrong)", "6", "₹180", "Far too small"], ["Divide by risk per share (right)", "133", "₹3,990", "Matches the plan"]] }, cap: "Hypothetical Example — risk ₹4,000, entry ₹640, stop ₹610." }
    },
    {
      h: "Position value is not the risk",
      p: [
        "People often confuse how much money is in the trade with how much money is at risk. A position worth ₹85,120 risks only ₹3,990. That is about 10.6% of capital invested, but only 0.5% at risk.",
        "Keep the same ₹4,000 risk and change the stop. A ₹60 stop gives 66 shares worth ₹42,240. A ₹15 stop gives 266 shares worth ₹1,70,240. The risk is the same each time. The money tied up is very different.",
        "That is why you must check position value against capital. A very tight stop can ask for a huge position, and a tight stop is often inside the noise."
      ],
      v: { bars: [{ l: "Stop ₹60 away (66 shares)", v: 42240, t: "₹42,240", k: "g" }, { l: "Stop ₹30 away (133 shares)", v: 85120, t: "₹85,120", k: "b" }, { l: "Stop ₹15 away (266 shares)", v: 170240, t: "₹1,70,240", k: "a" }], cap: "Hypothetical Example — same ₹4,000 risk. Bars show the money in the trade." }
    },
    {
      h: "Real loss = planned loss + costs + slippage",
      p: [
        "The formula gives the planned loss. The real loss is a little bigger. Brokerage, taxes and slippage (getting a slightly worse price) all add to it.",
        "Suppose round-trip costs are ₹250 and the stop order fills ₹1 worse per share on 133 shares, which is ₹133. The real loss is ₹3,990 + ₹250 + ₹133 = ₹4,373. That is 1.09R, not 1.00R.",
        "A tenth of an R sounds small. Over many trades it adds up. Some traders set their planned risk slightly under their limit to leave room for costs. Always include costs in your journal and backtest."
      ],
      v: { table: { head: ["Part of the loss", "Amount"], rows: [["Planned loss (133 × ₹30)", "₹3,990"], ["Round-trip costs (brokerage, taxes)", "₹250"], ["Slippage (₹1 × 133 shares)", "₹133"], ["Real loss", "₹4,373"], ["In R (÷ ₹4,000)", "1.09R"]] }, cap: "Hypothetical Example — costs and slippage are small but real." }
    }
  ],
  mistakes: [
    "Dividing the risk by the entry price → Divide by risk per share (entry − stop).",
    "Rounding the quantity up → Always round down so the loss stays inside your limit.",
    "Skipping the check that position value fits your capital → Compute quantity × entry every time.",
    "Moving the stop closer just to get more shares → Let the chart choose the stop, then fit the quantity.",
    "Ignoring costs and slippage → Include them in your planned risk, your journal and your backtest."
  ],
  recap: [
    "Accepted risk = capital × risk %.",
    "Quantity = accepted risk ÷ risk per share. Round down.",
    "Position value = quantity × entry. It must fit your capital.",
    "Value in the trade is not the same as risk in the trade.",
    "Real loss = planned loss + costs + slippage."
  ]
};
