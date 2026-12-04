window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

/* ================= DEEP 86 — Paper Trade: Market to Stock ================= */
BOOK.deep[86] = {
  sections: [
    {
      h: "Read the market in three questions",
      p: [
        "Most stocks move with their market. On a day when NIFTY 50 falls hard, even strong stocks tend to slip. So the first chart you open each evening is the index, not your stock.",
        "Ask three plain questions about NIFTY 50 on the daily chart. One: is it above a rising 50 EMA? Two: is it making higher highs and higher lows? Three: are recent breakouts holding, or failing and falling back?",
        "If all three answers are yes, call the market strong. If the answers are mixed, call it neutral. If most are no, call it weak. Write the one word in your log. You are not predicting the market. You are describing the weather before you step out."
      ],
      tipT: "Think of it like checking the tide",
      tip: "A fisherman looks at the sea before pushing the boat out. A good boat still struggles against a rough tide. A good stock chart still struggles against a falling market.",
      v: { cards: [
        { t: "Strong market", d: "Index above a rising 50 EMA, higher highs and lows, breakouts holding. Normal size is allowed.", k: "g" },
        { t: "Neutral market", d: "Signals are mixed. Be choosy. Your rule card may ask for smaller size.", k: "a" },
        { t: "Weak market", d: "Index below a falling 50 EMA, lower highs and lows, breakouts failing. Most rule cards say skip.", k: "r" }
      ], cap: "Hypothetical rule card. Write your own definitions before you start." }
    },
    {
      h: "Read the sector, then compare the stock with it",
      p: [
        "Next look at the sector index that matches your stock. NIFTY BANK for a bank. NIFTY IT for an IT company. Use the same three questions and write strong, neutral or weak.",
        "Then compare returns over the same period, for example three months. Say NIFTY 50 gained 4%, the sector index gained 8%, and ABC Ltd. gained 15%. ABC beat its sector by 7 percentage points and the market by 11 points. This comparison is called relative performance.",
        "Do not confuse relative performance with RSI. RSI is an indicator of momentum for a single chart. Relative performance compares one stock with a benchmark. A stock that beats its sector is often getting more buying interest, but this is a clue, not a promise."
      ],
      v: { bars: [
        { l: "NIFTY 50 (3 months)", v: 4, t: "+4%", k: "b" },
        { l: "Sector index (3 months)", v: 8, t: "+8%", k: "b" },
        { l: "ABC Ltd. (3 months)", v: 15, t: "+15%", k: "g" }
      ], cap: "Hypothetical Example / Synthetic Data. ABC beat the sector by 7 points and the market by 11 points." }
    },
    {
      h: "From three verdicts to one decision",
      p: [
        "You now have three words: one for the market, one for the sector, and one for the stock. Turn them into a decision with a simple table that you write once and then follow.",
        "Here is a hypothetical rule card. If all three are good, take the trade at normal size. If the sector is weak but the market and stock are strong, take a smaller size or skip. If the market is weak, skip, or use the smallest size your plan allows. If the stock is weak, skip.",
        "The exact table is up to you. What matters is that it is written before you see the candidates, so that excitement about one chart cannot change it."
      ],
      v: { table: { head: ["Market", "Sector", "Stock", "Example action"], rows: [
        ["Strong", "Strong or neutral", "Strong", "Take the trade at normal size"],
        ["Strong", "Weak", "Strong", "Smaller size, or skip"],
        ["Neutral", "Neutral", "Strong", "Smaller size, or skip"],
        ["Weak", "Any", "Any", "Skip, or the smallest size your plan allows"],
        ["Any", "Any", "Weak or no setup", "Skip"]
      ] }, cap: "A hypothetical decision table. Freeze yours before the first paper trade." }
    },
    {
      h: "Keep a top-down log, and love the 'No trade' day",
      p: [
        "Write a short log every evening. Date, market verdict, sector verdicts, how many stocks you scanned, how many had a valid setup, how many passed top-down, and what you decided.",
        "Many days will say 'No trade'. That is normal. Out of a list of 40 stocks, maybe six show a setup, two pass the market and sector checks and one fits the risk rules. On a weak-market day it may be none.",
        "Beginners often feel they must act every day. Professionals know that skipping is part of the job. A skipped bad trade is a loss you never had."
      ],
      v: { table: { head: ["Day", "Market", "Sector checked", "Setups found", "Passed top-down", "Decision"], rows: [
        ["Mon", "Strong", "Banks: neutral", "3", "1", "Plan 1 trade"],
        ["Tue", "Strong", "IT: strong", "2", "2", "Plan 1, skip 1 (risk limit)"],
        ["Wed", "Neutral", "Banks: weak", "4", "0", "No trade"],
        ["Thu", "Weak", "All weak", "1", "0", "No trade"]
      ] }, cap: "Example / Synthetic Data. A four-day paper-trading log. Two of the four days are 'No trade'." }
    }
  ],
  mistakes: [
    "Mistake: opening the stock chart first and checking the market only if you remember. → Fix: always read the index and sector before the stock.",
    "Mistake: calling the market strong because your favourite stock is up. → Fix: use the three written questions on the index chart.",
    "Mistake: taking a trade in a weak market 'because the chart is so good'. → Fix: follow the decision table you wrote earlier.",
    "Mistake: confusing relative performance with RSI. → Fix: remember that relative performance compares two things; RSI is one chart's momentum.",
    "Mistake: forcing a trade on a quiet day. → Fix: write 'No trade' and treat it as a good decision."
  ],
  recap: [
    "Check the market first, then the sector, then the stock.",
    "Describe each level with one word: strong, neutral or weak.",
    "Write the decision table before you see the candidates.",
    "A stock beating its sector is a clue, not a guarantee.",
    "'No trade' is a valid and often wise decision."
  ]
};

/* ================= DEEP 87 — Paper Trade: Entry and Risk ================= */
BOOK.deep[87] = {
  sections: [
    {
      h: "Entry rules and the gap problem",
      p: [
        "Your rule card says exactly what makes you enter. A common trigger is a close above the previous day's high. You then enter the next day, either with an order placed above that high or at the open if it is still near your plan.",
        "Now meet the gap problem. Plan: entry ₹250, stop ₹240, target ₹275. Next morning the stock opens at ₹256. Your planned risk per share was ₹10, but from ₹256 to the stop it is ₹16. Reward to target is only ₹19. The ratio falls from 1:2.5 to about 1:1.2.",
        "The quantity changes too. With ₹5,000 of accepted risk, ₹5,000 ÷ ₹16 is 312 shares, not 500. So write a rule for gaps before they happen. For example: if the open is more than a set amount above entry, recalculate. If reward-to-risk falls below your minimum, skip."
      ],
      v: { table: { head: ["", "Planned entry ₹250", "Gap open ₹256"], rows: [
        ["Stop", "₹240", "₹240"],
        ["Risk per share", "₹10", "₹16"],
        ["Quantity for ₹5,000 risk", "500 shares", "312 shares (rounded down)"],
        ["Reward to ₹275 target", "₹25", "₹19"],
        ["Reward-to-risk", "1:2.5", "about 1:1.2"]
      ] }, cap: "Hypothetical Example. A gap up raises the risk per share and weakens the reward-to-risk." }
    },
    {
      h: "Stop placement: structure plus a small buffer",
      p: [
        "The stop belongs just beyond the point where your idea is wrong. For a pullback long, that is under the pullback low. A stop exactly at a round number or exactly at the low often gets hit by ordinary noise, so add a small buffer.",
        "One simple way to size the buffer is a fraction of ATR, the typical daily range. If ATR is ₹4 and you use half an ATR, the buffer is ₹2. With a pullback low of ₹242, the stop goes at ₹240. A wider stop means fewer shares, which is fine. The risk in rupees stays the same.",
        "ATR gives one clear rule to follow, but it is not magic. The chart decides the invalidation. ATR only helps you place the buffer. Never choose a stop by 'I want to risk only ₹5 a share'."
      ],
      v: { chart: "stop-atr", cap: "Hypothetical Example. Stops one, one-and-a-half and two ATR below entry. Wider stops cost more per share." }
    },
    {
      h: "Quantity checks, in order",
      p: [
        "Work through the same steps every time. Here is a hypothetical case: capital ₹6,00,000 and risk 0.75% per trade, which is ₹4,500. Entry ₹380 and stop ₹362 give risk per share of ₹18. Quantity is 4,500 ÷ 18, which is exactly 250 shares.",
        "Position value is 250 × ₹380, which is ₹95,000, or about 15.8% of capital. That fits. Next check liquidity: is 250 shares tiny compared with the stock's daily volume? Then check the reward-to-risk against your minimum.",
        "Only after all checks pass do you write the order into the journal. If any check fails, the answer is Skip. Do not shrink the stop to make it fit."
      ],
      tipT: "Think of it like a wedding budget",
      tip: "You fix the total amount first, then decide how many guests the hall can hold. You do not invite everyone and hope the money appears. Risk is the budget. Quantity is the guest list.",
      v: { steps: [
        "Accepted risk = ₹6,00,000 × 0.75% = ₹4,500",
        "Risk per share = ₹380 − ₹362 = ₹18",
        "Quantity = ₹4,500 ÷ ₹18 = 250 shares",
        "Position value = 250 × ₹380 = ₹95,000 (about 15.8% of capital)",
        "Check liquidity, reward-to-risk, and write the order in the journal"
      ], cap: "Hypothetical Example. Five steps from risk to order." }
    },
    {
      h: "Check the whole portfolio before adding a trade",
      p: [
        "One trade is never alone. Before you add a new one, add up the risk already open. Say you have two open trades risking ₹4,000 and ₹3,500. The new trade risks ₹4,500. Total open risk is ₹12,000, which is 2% of ₹6,00,000.",
        "Compare that with the limit in your plan. If your limit is 3%, you are fine on the total. But look at the sectors. If two of the three trades are bank stocks, one bad day for banks could hit both stops. Their combined risk, ₹8,500, is 1.4% of capital in a single sector.",
        "So keep two limits: total open risk, and open risk in any one sector. Then you will not hold three trades that are really one."
      ],
      v: { table: { head: ["Open trade", "Sector", "Risk"], rows: [
        ["Trade A", "Banks", "₹4,000"],
        ["Trade B", "IT", "₹3,500"],
        ["New trade C", "Banks", "₹4,500"],
        ["Total open risk", "All", "₹12,000 (2.0% of ₹6,00,000)"],
        ["Bank risk", "Banks", "₹8,500 (about 1.4% of capital)"]
      ] }, cap: "Hypothetical Example. The total looks fine, but two of the three trades sit in one sector." }
    }
  ],
  mistakes: [
    "Mistake: buying at a big gap-up open without recalculating. → Fix: recompute risk per share, quantity and reward-to-risk, or skip.",
    "Mistake: placing the stop exactly on the low or on a round number. → Fix: add a small buffer beyond the invalidation point.",
    "Mistake: shrinking the stop so that more shares fit. → Fix: let the chart set the stop, then accept the smaller quantity.",
    "Mistake: forgetting that position value cannot exceed your capital. → Fix: multiply quantity by entry price before you order.",
    "Mistake: judging each trade alone. → Fix: add up total open risk and risk per sector."
  ],
  recap: [
    "Entry, stop and quantity are written before the order.",
    "A gap up raises the risk per share. Recalculate or skip.",
    "The stop sits beyond invalidation with a small buffer.",
    "Quantity equals accepted risk divided by risk per share, rounded down.",
    "Add up total open risk and sector risk before each new trade."
  ]
};

/* ================= DEEP 88 — Paper Trade: Management ================= */
BOOK.deep[88] = {
  sections: [
    {
      h: "After entry, your plan has three jobs",
      p: [
        "Once you are in the trade, the plan has three jobs. Protect your capital with the stop. Let a working trade run without interference. And keep you calm, so that fear and hope do not take decisions.",
        "Each evening, run the same short check. Did price hit the stop? Exit. Did it reach a target or a partial-exit level? Act as written. Did a new higher swing low form? Raise the stop if the plan says so. If none of these happened, do nothing.",
        "Doing nothing is also a decision. Most evenings in a good trade will say 'no action'. Write one line in the journal and close the chart."
      ],
      v: { flow: ["Evening check", "Stop hit? Exit by the plan", "Target or partial level hit? Act as written", "New higher swing low? Raise the stop", "Otherwise do nothing and write a note"], cap: "The same five-step check, every evening, for every open trade." }
    },
    {
      h: "Trailing stops in numbers",
      p: [
        "A trailing stop moves up behind the price and never down. Take a hypothetical trade: entry ₹120, initial stop ₹112. Risk per share is ₹8, which is 1R.",
        "Price rises and forms a higher swing low at ₹126. The plan says: stop goes just below it, at ₹124. Now the stop is above entry. If it is hit, you lose nothing and gain ₹4 per share, which is +0.5R before costs. Later a swing low forms at ₹134, so the stop moves to ₹132. A hit there would give +1.5R before costs.",
        "The trade-off is clear. A close trail keeps profit but may exit you on a normal dip. A loose trail gives the trade room but gives back more profit. No setting is perfect, so test it before you trust it."
      ],
      v: { bars: [
        { l: "Initial stop ₹112", v: 1, t: "−1.0R if hit", k: "r" },
        { l: "After swing low ₹126: stop ₹124", v: 0.5, t: "+0.5R locked in", k: "g" },
        { l: "After swing low ₹134: stop ₹132", v: 1.5, t: "+1.5R locked in", k: "g" }
      ], cap: "Hypothetical Example, before costs. The trailing stop turns a possible loss into a protected gain." }
    },
    {
      h: "Partial exit and breakeven: an honest comparison",
      p: [
        "Imagine entry ₹500, stop ₹480, 100 shares. Risk is ₹2,000, which is 1R. Plan one holds everything with the original stop. Plan two sells half at ₹520 and moves the stop on the rest to ₹500.",
        "Test both plans on three possible paths. Path A: price falls straight to the stop. Path B: price runs to ₹560. Path C: price rises to ₹540 and then falls all the way back to ₹480. Plan one gives −1R, +3R and −1R. Plan two gives −1R, +2R and +0.5R.",
        "Plan two gave up 1R on the big run, but it saved 1.5R on the round trip. Neither plan is the best. Plan two suits a person who finds round trips painful. Plan one suits a person who wants the full run. The key is to choose before entry."
      ],
      v: { table: { head: ["Path", "Plan 1: no partial, stop stays ₹480", "Plan 2: sell half at ₹520, stop to ₹500"], rows: [
        ["A: falls straight to ₹480", "−1.0R", "−1.0R"],
        ["B: runs to ₹560", "+3.0R", "+2.0R"],
        ["C: rises to ₹540, then falls back to ₹480", "−1.0R", "+0.5R"]
      ] }, cap: "Hypothetical Example, before costs. Each plan wins in some paths and loses in others." }
    },
    {
      h: "Gaps, news and your own nerves",
      p: [
        "Some risks no plan can remove. A stock may open far below your stop after bad news. Then you exit at the opening price and the loss can be larger than 1R. Small risk per trade is your protection. So is checking the dates of results and big events before you enter.",
        "The other risk is your own mind. Fear says: sell now, it is going down. Greed says: move the target higher. Both feel like wisdom at the time. When the urge comes, write it in the journal first: 'I feel nervous because ...'. Then follow the plan.",
        "Never move the stop down. Moving it down changes a planned loss into an open-ended one. If you break a rule, mark it honestly as a rule violation. That honesty is what makes the review useful."
      ],
      tipT: "Think of it like a train timetable",
      tip: "A good driver does not slam the brakes because a crow flies past. He follows the signals. Your signals are the stop, the target and the trail you wrote before the trip.",
      v: { cards: [
        { t: "Gap below the stop", d: "Exit at the open. The loss can exceed 1R. Keep risk small and check event dates.", k: "r" },
        { t: "Fear", d: "Write the feeling in the journal, then follow the plan.", k: "a" },
        { t: "Greed", d: "Do not move the target or add size mid-trade without a written rule.", k: "a" },
        { t: "A broken rule", d: "Mark it as a rule violation. Do not hide it.", k: "b" }
      ], cap: "Four surprises and what to do about each." }
    }
  ],
  mistakes: [
    "Mistake: moving the stop down to give the trade more room. → Fix: stops only move up, as written in the plan.",
    "Mistake: selling during a normal pullback because it feels scary. → Fix: sell only when the stop, target or plan says so.",
    "Mistake: watching the screen all day. → Fix: do one evening check and let alerts do the rest.",
    "Mistake: hiding a rule violation from the journal. → Fix: mark it as a violation and write why it happened.",
    "Mistake: ignoring result dates. → Fix: check the calendar before every entry."
  ],
  recap: [
    "Write the management plan before you enter.",
    "Each evening: stop hit? target hit? new swing low? Otherwise do nothing.",
    "A trailing stop only moves up. It protects profit but may exit early.",
    "Partial exits trade a smaller best case for a smoother ride.",
    "Gaps can jump past a stop. Small risk per trade is the defence."
  ]
};

/* ================= DEEP 89 — Paper-Trade Review ================= */
BOOK.deep[89] = {
  sections: [
    {
      h: "Process first, outcome second",
      p: [
        "A trade has two scores. One is the outcome: did it make money? The other is the process: did you follow your rules? They are independent. A rule-breaking trade can win by luck. A rule-following trade can lose, because losses are part of any method.",
        "Score the process with five yes/no questions. Was the setup valid? Was the entry as per the rule? Was the stop as per the rule? Was the size correct? Was the exit as per the plan? Each yes is one point.",
        "A beginner who reads only the outcome learns the wrong lesson half the time. They copy a lucky mistake or abandon a good rule after one unlucky loss."
      ],
      tipT: "Think of it like a batter's shot selection",
      tip: "A batter who slogs a risky ball for six was not smart, only lucky. Another who plays a perfect shot straight to the fielder was smart and unlucky. A good coach judges the shot, not just the runs.",
      v: { table: { head: ["Process question", "Yes means", "Points"], rows: [
        ["Was the setup valid?", "It met every written condition", "1"],
        ["Was the entry per the rule?", "You entered on the trigger, not early or late", "1"],
        ["Was the stop per the rule?", "It was at invalidation and never moved down", "1"],
        ["Was the size correct?", "Quantity matched accepted risk ÷ risk per share", "1"],
        ["Was the exit per the plan?", "You exited by the written method", "1"]
      ] }, cap: "A five-point process score. A perfect trade scores 5, win or lose." }
    },
    {
      h: "Calculate your numbers",
      p: [
        "Now calculate the usual numbers from your paper trades. Take eight hypothetical results in R: +1.9, −1.0, +2.1, −1.8, +0.4, −1.05, +1.5, −1.0.",
        "There are 4 winners and 4 losers, so the win rate is 50%. The winners add up to +5.9R, so the average winner is +1.48R. The losers add up to −4.85R, so the average loser is 1.21R. Total is +1.05R, and expectancy is +0.13R per trade. Profit factor is 5.9 ÷ 4.85, which is 1.22.",
        "Add the trades in order and the equity curve is 1.9, 0.9, 3.0, 1.2, 1.6, 0.55, 2.05, 1.05. The biggest fall is from 3.0 down to 0.55, which is −2.45R. The longest losing streak is one trade."
      ],
      v: { table: { head: ["Measure", "Calculation", "Result"], rows: [
        ["Win rate", "4 winners ÷ 8 trades", "50%"],
        ["Average winner", "5.9R ÷ 4", "+1.48R"],
        ["Average loser", "4.85R ÷ 4", "1.21R"],
        ["Total and expectancy", "+1.05R, then ÷ 8", "+0.13R per trade"],
        ["Profit factor", "5.9 ÷ 4.85", "1.22"],
        ["Maximum drawdown", "From 3.0 down to 0.55", "−2.45R"],
        ["Longest losing streak", "Most losers in a row", "1 trade"]
      ] }, cap: "Example / Synthetic Data. Eight paper trades, costs included in the R values." }
    },
    {
      h: "Why eight trades are not enough",
      p: [
        "Be honest about what these numbers can tell you. Eight trades is a very small sample. A +0.13R expectancy from eight trades is mostly noise. Another eight could easily show −0.2R.",
        "What paper trading can tell you is about process. Did you follow the rules on most trades? Did you record everything? Could you wait through days with no setup? These answers are meaningful even with few trades.",
        "To judge profitability you need many more trades, and ideally an untouched out-of-sample test. Use the paper-trading period to build habits, not to prove the strategy."
      ],
      v: { steps: [
        "8 trades: check your process score and habits",
        "20 trades: check that the journal and metrics work end to end",
        "50 trades: a first rough look at win rate and average R",
        "100 or more trades, plus out-of-sample data: a more serious read",
        "Only then ask: does this method fit my life and my risk comfort?"
      ], cap: "What each sample size can honestly tell you." }
    },
    {
      h: "Three lessons and one improvement",
      p: [
        "End each review the same way. Write three lessons you learned, in plain words. Then choose one improvement for next week. Only one. If you try to fix ten things, you will fix none.",
        "Use a fixed template. It keeps reviews short and honest. Look at your rule violations first, because those are your most fixable errors. Costs and slippage come next, and then the numbers.",
        "At the end, make one of three choices: continue paper trading, redesign the rules as version 2, or stop and rethink. If you ever consider real money, it is your decision alone. Only use money you can afford to lose, start with very small risk, and remember that this book cannot say whether trading suits you."
      ],
      v: { table: { head: ["Review step", "Question", "Your answer"], rows: [
        ["Process score", "What is my average out of 5?", "Write the number"],
        ["Rule violations", "Which rule did I break most?", "Name it"],
        ["Numbers", "Win rate, average R, expectancy, drawdown after costs", "Write the figures"],
        ["Three lessons", "What did these trades teach me?", "Write three lines"],
        ["One improvement", "What single habit will I fix next week?", "Write one line"],
        ["Decision", "Continue, redesign as v2, or stop", "Circle one"]
      ] }, cap: "A weekly review template you can copy into your journal." }
    }
  ],
  mistakes: [
    "Mistake: judging a trade only by its profit. → Fix: score the process with five yes/no questions.",
    "Mistake: copying a lucky rule-breaking win. → Fix: mark it as a violation and do not repeat it.",
    "Mistake: dropping a good rule after one loss. → Fix: judge the rule on many trades.",
    "Mistake: trusting numbers from eight trades. → Fix: treat them as a check of habits, not proof of an edge.",
    "Mistake: listing ten fixes after a review. → Fix: choose one improvement per week."
  ],
  recap: [
    "Process and outcome are separate scores.",
    "A perfect process can lose. A bad process can win. Judge the process first.",
    "Calculate win rate, average R, expectancy, profit factor, drawdown and streak, with costs.",
    "A small sample teaches habits, not profitability.",
    "Write three lessons and one improvement at every review."
  ]
};

/* ================= DEEP 90 — Final Assessment ================= */
BOOK.deep[90] = {
  sections: [
    {
      h: "The twelve steps as a calm routine",
      p: [
        "You now have a framework with twelve steps: Market, Sector, Stock, Trend, Support/Resistance, Setup, Entry, Stop, Position Size, Exit, Journal and Review. Each step has one question, and each step can say stop.",
        "Work in order. If a step fails your written rule, the answer is Skip and you do not need to do the later steps. This keeps you from falling in love with a chart and then looking only for reasons to say yes.",
        "Use the table as a checklist for every chart today. The questions are short on purpose. You should be able to answer each one in less than a minute."
      ],
      v: { table: { head: ["Step", "Question to ask", "Skip if"], rows: [
        ["1 Market", "Is NIFTY 50 strong, neutral or weak?", "Weak, and your rule card says skip"],
        ["2 Sector", "Is the sector index supportive?", "Weak, and your rule card says skip"],
        ["3 Stock", "Does it hold up better than its sector?", "It is the weakest in its group"],
        ["4 Trend", "Higher highs and higher lows, or a clear range?", "Trend is down or unclear"],
        ["5 Support/Resistance", "Where are the nearest levels?", "No room before resistance"],
        ["6 Setup", "Does it match the written rule card?", "Any condition is missing"],
        ["7 Entry", "What exact event makes me buy?", "The trigger has not happened"],
        ["8 Stop", "Where is the idea wrong?", "Stop is too far for a sensible size"],
        ["9 Position size", "Risk ÷ risk per share, within capital and open risk?", "It does not fit the limits"],
        ["10 Exit", "Target, trail or both?", "Reward-to-risk is below your minimum"],
        ["11 Journal", "Plan written before the order?", "Plan is not written"],
        ["12 Review", "What will I check after the trade?", "Not decided"]
      ] }, cap: "The Final Framework as a skip-if checklist." }
    },
    {
      h: "Skipping is a skill",
      p: [
        "Here is a typical funnel on a hypothetical day. You scan 40 stocks on your list. Six show a valid setup on the chart. Two of those pass the market and sector checks. One of those fits your risk and reward limits. So you make one trade out of 40 stocks.",
        "That is normal. The first filters are quick. The last ones are strict. On many days the funnel gives zero trades, and that is a good result, because it means you did not force anything.",
        "A trader who takes six trades from the same list would not be six times better. They would be taking five trades that failed at least one of their own rules."
      ],
      tipT: "Think of it like a good cricket selector",
      tip: "A selector watches many players but picks only eleven. Rejecting a good-looking player is not rude. It is the job. The same goes for rejecting charts that fail your rules.",
      v: { bars: [
        { l: "Stocks scanned", v: 40, t: "40", k: "b" },
        { l: "Valid setups on the chart", v: 6, t: "6", k: "b" },
        { l: "Pass market and sector checks", v: 2, t: "2", k: "a" },
        { l: "Pass risk and reward limits", v: 1, t: "1 trade", k: "g" }
      ], cap: "Hypothetical Example. The daily funnel from scan to trade." }
    },
    {
      h: "One full worked example, with every number",
      p: [
        "Let us walk through one hypothetical trade. Capital ₹8,00,000. Risk 0.75%, so accepted risk is ₹6,000. XYZ Ltd. shows a valid pullback setup in an uptrend. Entry ₹640, stop ₹610 below the pullback low. Risk per share is ₹30. Quantity is ₹6,000 ÷ ₹30 = 200 shares. Position value is ₹1,28,000, which is 16% of capital.",
        "Target is ₹715. Reward per share is ₹75. Reward-to-risk is 75 ÷ 30 = 2.5, so 1:2.5, and a full target hit would be +2.5R before costs. Other open trades already risk ₹9,000, so total open risk becomes ₹15,000, which is 1.875% of capital. That is within a hypothetical 3% limit.",
        "Decision: Take, if the trigger happens and the market and sector are acceptable. Then write the plan in the journal, set the alert, and review after the trade ends. Even this trade can lose. If it does, the loss is about 1R."
      ],
      v: { trade: { name: "XYZ Ltd.", entry: 640, stop: 610, target: 715, capital: 800000, riskPct: 0.75 }, cap: "Hypothetical Example. Capital ₹8,00,000, risk 0.75%, so 200 shares and a 1:2.5 reward-to-risk." }
    },
    {
      h: "What comes next: evidence before money",
      p: [
        "Finishing a course is not the same as being ready. Learning gives you the tools. Evidence tells you whether the tools work for you. Evidence comes from testing and from paper trading, not from a certificate.",
        "A sensible path: finish at least 20 paper trades with a high process score. Run a larger backtest of one setup, with an out-of-sample period and honest costs. Keep a weekly review. Redesign as v2 if the evidence is weak. Stop if the idea does not hold up.",
        "Nothing in this book is a promise of profit. Every method has losing streaks, costs and gaps. The professional habits are the lasting part: write rules, measure risk, test ideas, keep records, and review honestly."
      ],
      v: { steps: [
        "Finish at least 20 paper trades and keep the process score near 5",
        "Run a bigger backtest of one setup with costs included",
        "Test the frozen rules on out-of-sample data once",
        "Review weekly and monthly. Fix one habit at a time",
        "Decide: continue testing, redesign as v2, or stop",
        "If you ever consider real money, use only money you can afford to lose and very small risk"
      ], cap: "A path from learning to evidence. It has no shortcuts." }
    }
  ],
  mistakes: [
    "Mistake: treating the final assessment as a prediction of future success. → Fix: use it to check your process, not your luck.",
    "Mistake: skipping steps because the chart looks great. → Fix: go in order and let any failed step say Skip.",
    "Mistake: forgetting costs, gaps and total open risk. → Fix: include them in every calculation.",
    "Mistake: rushing to real money after the course. → Fix: first finish the paper trades, the larger backtest and the out-of-sample test.",
    "Mistake: stopping the journal and review habit. → Fix: keep both. They are what turns experience into learning."
  ],
  recap: [
    "Work the twelve steps in order. Any failed step means Skip.",
    "Skipping is a decision, and often the best one.",
    "The screener finds possibilities. The chart provides context.",
    "Risk management protects the account. Backtesting tells you whether the rules deserve confidence.",
    "Discipline determines whether you follow those rules."
  ]
};
