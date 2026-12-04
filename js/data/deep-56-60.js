window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[56] = {
  sections: [
    {
      h: "Top-down: weekly first, daily second",
      p: [
        "Before you plan a daily trade, look one step higher. A **weekly chart** has one candle for each week. It shows the big trend and the big levels that a daily chart can hide.",
        "The order is simple. Weekly tells you the map. Daily tells you the setup and the entry. Your stop and target come from the daily structure, but your target must also fit the weekly map.",
        "This takes two extra minutes per stock and removes many weak trades."
      ],
      tipT: "Think of it like this",
      tip: "Before a road trip you open the state map first, then the city map. The state map shows highways and toll gates. The city map shows the turns. Weekly is the state map.",
      v: { flow: ["Weekly: trend and big levels", "Daily: setup and entry", "Plan: stop, target, size", "Check room to the next ceiling", "Take or skip"], cap: "A top-down routine." }
    },
    {
      h: "Reading the big levels",
      p: [
        "On a weekly chart look for two things. First, the direction of the trend: higher highs and higher lows, or the opposite. Second, the zones where price turned several times. These are the big ceilings and floors.",
        "A zone that stopped price over many weeks matters more than one that stopped it for two days. Mark it with a band, not a line. Then look at your daily setup. Is it far below the band or right underneath it?"
      ],
      v: { chart: "ma50-context", cap: "Hypothetical Example. A longer chart shows where the trend lives and where it weakens." }
    },
    {
      h: "Room to run: a number",
      p: [
        "Your daily plan has entry ₹125, stop ₹118 and target ₹139. Risk is ₹7. Now check the weekly ceiling. If the ceiling is at ₹132, the room is only ₹7, one times your risk. That is a poor trade even though the daily chart looks fine.",
        "If the next ceiling is at ₹150, the room is ₹25, which is about 3.6 times your risk. Then a 2R target of ₹139 sits comfortably under the ceiling.",
        "Room to run is a simple number. Write it next to your plan."
      ],
      v: { table: { head: ["Weekly ceiling", "Room from ₹125", "Room ÷ risk (₹7)", "Verdict"], rows: [["₹132", "₹7", "1.0R", "Skip or wait for a close above"], ["₹139", "₹14", "2.0R", "Borderline: target at the ceiling"], ["₹150", "₹25", "3.6R", "Room to run: plan can work"]] }, cap: "Hypothetical Example. Same daily setup, different weekly maps." }
    },
    {
      h: "What to do when a ceiling is close",
      p: [
        "You have three honest choices. Skip the trade. Wait for a close above the weekly ceiling and treat that as a new setup. Or take a smaller target under the ceiling, if the reward is still worth the risk.",
        "The wrong choice is to ignore the ceiling and hope. Hope is not a rule. Pick one of the three and write it on your rule card."
      ],
      v: { cards: [{ t: "Skip", d: "Not enough room. Look at the next chart.", k: "b" }, { t: "Wait for a close above", d: "A weekly close above the zone is new evidence. Re-plan.", k: "g" }, { t: "Smaller target", d: "Exit under the ceiling only if reward is still at least about 1.5× risk.", k: "a" }], cap: "Three options when a big ceiling is close." }
    },
    {
      h: "Limits of the weekly chart",
      p: [
        "A weekly candle is slow. It closes once a week, so it cannot warn you about a quick drop. Use it for context, not for exact entries or stops.",
        "Your stop still comes from the daily structure. Do not move to a weekly stop after a loss because it feels roomier. That is just making the trade bigger."
      ],
      v: { steps: ["Mark the weekly trend and big zones", "Mark your daily entry, stop and target", "Measure room to the next weekly zone", "Take, skip or re-plan", "Never change the stop after the trade starts"], cap: "Context improves your plan, not your certainty." }
    }
  ],
  mistakes: [
    "Planning from the daily chart alone. → Look at the weekly map first.",
    "Setting a target above a major weekly ceiling. → Measure the room before you enter.",
    "Drawing a ceiling as one exact price. → Use a band.",
    "Using weekly levels for tiny stops. → Stops come from the daily structure.",
    "Believing the weekly chart predicts the move. → It gives context only."
  ],
  recap: [
    "Weekly gives the map. Daily gives the setup.",
    "Big zones are bands that turned price many times.",
    "Measure room to run in R.",
    "If a ceiling is close, skip, wait or shrink the target.",
    "Context improves your plan, not your certainty."
  ]
};

BOOK.deep[57] = {
  sections: [
    {
      h: "Your evening routine",
      p: [
        "A daily chart gives you one candle per session. It filters most intraday noise. That fits a person with a full-time job: you do the thinking when the market is closed.",
        "A simple routine takes 30 to 45 minutes. Do it at the same time each evening so it becomes a habit. Calm decisions at night beat rushed decisions at 9:20 in the morning."
      ],
      tipT: "Think of it like this",
      tip: "A good cook prepares ingredients the night before. In the morning there is only the cooking. Your evening review is the preparation. The market open is just the cooking.",
      v: { steps: ["Check the NIFTY 50 trend on the daily chart", "Run your screener to get a short list", "Open each chart. Check structure and levels", "Write a plan for the best two or three", "Set alerts and orders for tomorrow", "Update your journal"], cap: "A realistic after-work routine." }
    },
    {
      h: "Why the close is the star",
      p: [
        "The **close** is the daily vote. It shows where buyers and sellers settled. Highs and lows matter, but the close carries the most weight in most rules.",
        "This is why your setups use closes: a close above a ceiling, a close above the previous high, a close below a stop zone. You can check them at 3:30 pm and act the next day.",
        "Acting the next day has a cost: price may open away from your planned entry. If it opens far above your trigger, recheck the risk and reward. If the entry is now too late, skip. A missed trade is cheaper than a bad one."
      ],
      v: { chart: "chart-anatomy", cap: "Hypothetical Example. One candle equals one day, and the close is the key price." }
    },
    {
      h: "The five numbers every plan needs",
      p: [
        "Every plan has five numbers: **entry, stop, target, risk per share and quantity**. If any one is missing, there is no plan.",
        "Example. Entry ₹125, stop ₹118, target ₹139. Risk per share is ₹7. Reward is ₹14, so Risk/Reward is 1:2. With ₹5,00,000 and 1% risk (₹5,000), quantity is 5,000 ÷ 7 = 714 shares (rounded down). Position value is ₹89,250, about 18% of capital."
      ],
      v: { table: { head: ["Number", "How you get it", "Example"], rows: [["Entry", "From the trigger rule", "₹125"], ["Stop", "Where the idea is wrong", "₹118"], ["Target", "At least about 2× risk or the next level", "₹139"], ["Risk per share", "Entry − stop", "₹7"], ["Quantity", "Risk amount ÷ risk per share", "714 shares"]] }, cap: "Hypothetical Example. Fill all five before you act." }
    },
    {
      h: "Alerts and orders",
      p: [
        "You cannot watch the screen all day, so use tools. Set an **alert** at your trigger price. Place a **stop-loss order** as soon as you are in a trade, or know exactly how you will exit.",
        "Remember what each tool can and cannot do. A stop-loss order can slip in a fast market. A gap can jump over it. Costs add up. Keep the plan simple enough to execute on a busy day."
      ],
      v: { table: { head: ["Tool", "Use", "Watch out for"], rows: [["Price alert", "Tells you the trigger is near", "Does not place a trade"], ["Limit order", "Controls the price you pay", "May not fill"], ["Stop-loss order", "Exits at the stop", "Can slip or gap"], ["Journal entry", "Records the plan before the trade", "Only works if written first"]] }, cap: "Know the limits of every tool." }
    },
    {
      h: "No plan, no trade",
      p: [
        "If you cannot write a logical stop, there is nothing to trade. A choppy chart with no clear levels fails this test, however exciting it feels.",
        "Skipping is a skill. Most evenings you will place no order. That is normal and healthy.",
        "You did not waste the evening. Reviewing charts trains your eye, and skipping a poor trade protects your capital. Over a few weeks you will spot good setups much faster, and your plans will get cleaner."
      ],
      v: { chart: "range-simple", cap: "Hypothetical Example. Sideways and unclear. Nothing to plan here." }
    }
  ],
  mistakes: [
    "Reviewing charts during market hours with no plan. → Do the thinking in the evening.",
    "Starting a trade with only an entry price. → Write all five numbers first.",
    "Ignoring position value. → Check that quantity × entry fits your capital.",
    "Believing a stop-loss order is a guarantee. → Gaps and slippage can make losses bigger.",
    "Forcing a trade because you did the work. → If there is no clean setup, do nothing."
  ],
  recap: [
    "A daily review fits a full-time job.",
    "The close is the key price of the day.",
    "A plan has five numbers: entry, stop, target, risk, quantity.",
    "Use alerts and orders, but know their limits.",
    "No stop, no plan, no trade."
  ]
};

BOOK.deep[58] = {
  sections: [
    {
      h: "What changes on a 4-hour chart",
      p: [
        "A **4-hour candle** covers four hours of trading. In an Indian market day that gives about two candles, depending on your platform. You see more detail, but also more noise.",
        "Think of it as a magnifying glass over the daily chart. The daily chart still decides whether you may trade. The 4H chart only helps with the entry.",
        "A magnifying glass shows more detail, but it also makes small scratches look big. A 4H wiggle that looks scary may be nothing on the daily chart."
      ],
      v: { table: { head: ["", "Daily chart", "4-hour chart"], rows: [["Candles per day", "1", "About 2 (platform dependent)"], ["Noise", "Lower", "Higher"], ["Stop distance", "Based on a real swing", "Often tiny, easy to hit"], ["Time needed", "One review a night", "More checking"], ["Best use", "Decide the setup", "Refine the entry"]] }, cap: "Daily decides. Four-hour helps with timing." }
    },
    {
      h: "A tight stop versus a real stop",
      p: [
        "A smaller stop gives a bigger quantity for the same ₹5,000 risk. That sounds great, until you see the catch. Entry is ₹122. A daily-structure stop at ₹112 means risk ₹10 and quantity 500 shares (position ₹61,000).",
        "A tiny 4H stop at ₹118 means risk ₹4 and quantity 1,250 shares (position ₹1,52,500). Now suppose bad news makes price open at ₹110. The daily plan loses (122 − 110) × 500 = ₹6,000, which is 1.2R. The tiny-stop plan loses (122 − 110) × 1,250 = ₹15,000, which is 3R.",
        "A tight stop also gets hit by ordinary noise more often."
      ],
      tipT: "Think of it like this",
      tip: "Parking a car an inch from the wall saves space, until someone opens a door. A little more room is safer than a perfect fit.",
      v: { bars: [{ l: "Daily-structure stop (500 shares)", v: 6000, t: "₹6,000 loss", k: "a" }, { l: "Tiny 4H stop (1,250 shares)", v: 15000, t: "₹15,000 loss", k: "r" }], cap: "Hypothetical Example. Loss if price gaps to ₹110. Bigger size means a bigger gap loss." }
    },
    {
      h: "Keep the daily chart as the boss",
      p: [
        "Use a fixed order. First the daily chart says the setup is valid. Only then do you look at the 4H chart for a cleaner trigger. If the daily setup is not valid, no 4H signal can rescue it.",
        "Keep your stop at a real structure on the daily chart, or at a 4H swing low that is also meaningful. Do not shrink the stop only to buy more shares.",
        "A useful test is to ask: if I only had the daily chart, would I take this trade? If the answer is no, the 4H chart is only decoration. If the answer is yes, the 4H chart may help you pick a calmer entry."
      ],
      v: { flow: ["Daily setup valid?", "Mark daily stop and target", "Look for a 4H trigger inside the setup", "Check size at the real stop", "Enter or skip"], cap: "The daily setup always comes first." }
    },
    {
      h: "The overtrading trap",
      p: [
        "More candles give more signals. More signals tempt you into more trades. Each trade has costs and each costs adds up. Many small losses on noisy signals can drain an account quietly.",
        "Set a limit in your rules. For example: only one entry per setup, and no more than a fixed number of trades per week. These are examples. Pick limits you can follow."
      ],
      v: { cards: [{ t: "More signals", d: "Small charts flash buy and sell all day.", k: "a" }, { t: "More costs", d: "Brokerage, taxes and slippage on every trade.", k: "r" }, { t: "More stress", d: "Constant checking is hard with a full-time job.", k: "a" }, { t: "Fix: rules", d: "One entry per setup, a weekly trade limit.", k: "g" }], cap: "Fewer, better trades." }
    }
  ],
  mistakes: [
    "Using the 4H chart to find setups. → Find the setup on the daily chart. Use 4H for timing only.",
    "Shrinking the stop to buy more shares. → Keep the stop at real structure.",
    "Ignoring gap risk because the stop is ‘tiny’. → A gap can jump past any stop.",
    "Checking the screen all day. → Plan after the close and use alerts.",
    "Taking every 4H signal. → Set a limit on entries per setup."
  ],
  recap: [
    "The daily chart decides. The 4H chart times the entry.",
    "4H charts have more noise.",
    "A tiny stop can mean a huge quantity and a bigger gap loss.",
    "Keep stops at real structure.",
    "Limit the number of trades to control costs and stress."
  ]
};

BOOK.deep[59] = {
  sections: [
    {
      h: "From vague words to yes/no questions",
      p: [
        "Many ideas sound clear until you try to test them. ‘Buy strong stocks on dips’ means different things to different people. A **setup** is a list of conditions that must all be true, and each one must be a yes or no question.",
        "Replace each vague word with a number or a visible event. ‘Strong’ becomes ‘close above a rising 50 EMA’. ‘Dip’ becomes ‘low within 3% of the 20 EMA’. Another person reading your card should take the same trades as you."
      ],
      v: { table: { head: ["Vague idea", "Exact rule"], rows: [["Strong trend", "Close above a rising 50 EMA, and 20 EMA above 50 EMA"], ["Healthy structure", "Last swing low is higher than the one before"], ["Pullback", "Low within 3% of the 20 EMA"], ["Buy signal", "Close above the previous day’s high"], ["Stop", "₹1 below the pullback low"]] }, cap: "Example rules for teaching. Your own rules may differ and must be tested." }
    },
    {
      h: "The one-page rule card",
      p: [
        "Put the whole system on one page. You should be able to read it in two minutes. Each section answers one question.",
        "Write the card when the market is closed. Print it or keep it beside your charts. During the trade you only follow it. You do not rewrite it."
      ],
      tipT: "Think of it like this",
      tip: "A recipe lists exact quantities and steps so anyone gets the same dish. ‘A bit of salt’ is not a recipe. ‘One teaspoon’ is. Your rule card is the recipe.",
      v: { steps: ["Market: NIFTY 50 trend, example rule", "Universe: liquid stocks you will scan", "Trend and structure: exact conditions", "Setup and trigger: exact conditions", "Stop and target: how each is set", "Size: risk percent and the quantity formula", "Exit: target, trailing rule or time limit"], cap: "Eight lines. Every line is yes or no." }
    },
    {
      h: "Checking a chart against the card",
      p: [
        "Walk through the card line by line. Close above 50 EMA? Yes. 20 above 50, both rising? Yes. Higher highs and higher lows? Yes. Low within 3% of the 20 EMA? Yes. Close above the previous high after the dip? Yes.",
        "Every answer is yes, so the setup is valid. If even one is no, you skip. Notice that you never asked ‘does it feel right?’. The card did the thinking.",
        "A valid setup is not a guaranteed winner. It is only a trade your rules allow."
      ],
      v: { flow: ["Trend yes?", "Structure yes?", "Pullback yes?", "Trigger yes?", "All yes: plan the trade", "Any no: skip"], cap: "A card turns a hunch into a checklist." }
    },
    {
      h: "Freeze it, then version it",
      p: [
        "Once you start testing, **do not change a rule because of one trade**. If you do, you are no longer testing your rules. You are fitting them to what already happened.",
        "If you really want a change, make it deliberately. Call it version 2 and start a separate test with fresh results. Keep the old one for comparison."
      ],
      v: { flow: ["Write v1", "Freeze it", "Test v1", "Study results", "Want a change?", "Create v2 and test separately"], cap: "Rules are changed only between tests." }
    },
    {
      h: "Common wording traps",
      p: [
        "A few words hide most of the vagueness. Watch for them as you write.",
        "‘Strong’, ‘about’, ‘near’, ‘good volume’ and ‘clear’ all need numbers. ‘I will know it when I see it’ is a warning sign that the rule is not testable. Fix it now, while the market is closed and you are calm."
      ],
      v: { cards: [{ t: "‘Strong’ or ‘weak’", d: "Replace with an average, a slope or a percent.", k: "r" }, { t: "‘Near’", d: "Give a distance, like within 3%.", k: "a" }, { t: "‘Good volume’", d: "Give a ratio, like 1.5× the 20-day average.", k: "a" }, { t: "‘I will know it’", d: "That cannot be tested. Rewrite as yes/no.", k: "r" }], cap: "Numbers make rules testable." }
    }
  ],
  mistakes: [
    "Writing rules in vague words. → Turn each into a yes/no question.",
    "Adding a new rule after each loss. → Make v2 and test it separately.",
    "Skipping the stop or size on the card. → The card must include every line.",
    "Believing a valid setup always wins. → It only means your rules allow the trade.",
    "Keeping rules in your head. → Write them on one page."
  ],
  recap: [
    "A setup is a list of yes/no conditions.",
    "Replace vague words with numbers.",
    "The card covers market, setup, entry, stop, target, size and exit.",
    "Freeze the rules before testing.",
    "Changes create version 2 and a new test."
  ]
};

BOOK.deep[60] = {
  sections: [
    {
      h: "How to run the 30-occurrence review",
      p: [
        "This review is practice for the full backtest you will do later. Open an old chart and cover the right side. Move forward **one candle at a time**, as if you were living it.",
        "Whenever every rule on your card is yes, record a trade. Write entry, stop, planned target and size **before** you reveal what happens next. Then reveal and record the exit and result in R.",
        "Do this 30 times with the same card. Do not skip losers. Do not tweak the card halfway."
      ],
      v: { steps: ["Pick an old chart and hide the future candles", "Move one candle at a time", "When all rules are yes, write the plan first", "Reveal the next candles and apply your exit rules", "Record the result in R", "Repeat until you have 30 occurrences"], cap: "No peeking. The point is honesty." }
    },
    {
      h: "Reading the numbers: a worked 30-trade example",
      p: [
        "Suppose the review gives 12 winners of +2R and 18 losers of −1R. Net result is 12 × 2 − 18 = +6R. Win rate is 12 ÷ 30 = 40%.",
        "Expectancy is (0.40 × 2) − (0.60 × 1) = +0.20R per trade. Profit factor is gross profit ÷ gross loss, 24 ÷ 18 = 1.33.",
        "These are Example / Synthetic Data used to teach the formulas. They are not a claim that any setup works."
      ],
      v: { bars: [{ l: "Winners (+2R each)", v: 12, t: "12 trades", k: "g" }, { l: "Losers (−1R each)", v: 18, t: "18 trades", k: "r" }], cap: "Example / Synthetic Data. A 40% win rate can still be positive when winners are twice as big." }
    },
    {
      h: "Costs can change the answer",
      p: [
        "The +6R above ignored costs. Real trades pay brokerage, taxes and slippage. Say these total 0.10R per trade. Over 30 trades that is 3R, so net falls to +3R and expectancy halves to +0.10R.",
        "If costs and slippage are 0.15R per trade, the loss to costs is 4.5R and the net is only +1.5R, or +0.05R per trade. A thin edge can vanish after costs.",
        "That is why serious tests include costs from the start."
      ],
      v: { table: { head: ["Cost per trade", "Total cost (30 trades)", "Net result", "Expectancy"], rows: [["0R (ignored)", "0R", "+6.0R", "+0.20R"], ["0.10R", "3.0R", "+3.0R", "+0.10R"], ["0.15R", "4.5R", "+1.5R", "+0.05R"]] }, cap: "Example / Synthetic Data. Same trades, different cost assumptions." }
    },
    {
      h: "Why 30 trades can fool you",
      p: [
        "Thirty trades is a small sample. A coin can land heads five times in a row. A strategy with a 40% win rate can lose six in a row. At 60% losers, six straight losses have a chance of about 0.6 to the power of 6, which is 4.7%, from any given start. Over a long test, you will see it.",
        "So 30 trades is for **practising the process**, not for deciding the strategy works. The full backtest later uses 100 trades or more, across different market conditions."
      ],
      tipT: "Think of it like this",
      tip: "Judging a batter by three innings is unfair. Even a great player has three low scores in a row. You need a season to see the pattern. Thirty trades is a few innings, not a season.",
      v: { cards: [{ t: "Small sample", d: "Luck can look like skill. Use more trades later.", k: "a" }, { t: "Look-ahead", d: "Peeking at the future ruins the test.", k: "r" }, { t: "Rule changes", d: "Changing rules midway hides the truth.", k: "r" }, { t: "Costs ignored", d: "A thin edge can disappear after costs.", k: "a" }], cap: "Four ways a test can lie." }
    },
    {
      h: "In-sample versus out-of-sample",
      p: [
        "Develop your rules on one period of history. This is the **in-sample** part. Then freeze the rules and test them on a different period you have not looked at. This is the **out-of-sample** part.",
        "If results hold up, your rules may be more than a lucky fit. If they collapse, you learned something valuable before risking money. Remember: do not prepare for the exam after seeing the answer sheet."
      ],
      v: { flow: ["Develop rules on period A", "Freeze the rules", "Test on untouched period B", "Compare A and B in R with costs", "Paper trade next, not real money"], cap: "A good test finishes with a period you never touched." }
    }
  ],
  mistakes: [
    "Peeking ahead at future candles. → Hide them and move one candle at a time.",
    "Skipping losers or ‘unclear’ trades. → Record every valid setup.",
    "Changing a rule after seeing a result. → Freeze the card. Make v2 for a new test.",
    "Ignoring costs and slippage. → Include them in R from the start.",
    "Declaring victory after 30 trades. → Treat it as practice. Plan 100 or more later."
  ],
  recap: [
    "Move forward one candle at a time. No peeking.",
    "Write the plan before you reveal the result.",
    "Record every valid setup in R.",
    "Costs and slippage can change the result.",
    "Out-of-sample testing is the honest final check."
  ]
};
