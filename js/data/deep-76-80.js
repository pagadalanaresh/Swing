window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

/* ================= DEEP 76 — Define the Market and Universe ================= */
BOOK.deep[76] = {
  sections: [
    {
      h: "What do 'market' and 'timeframe' really mean?",
      p: [
        "Your market is the place where you trade. In this book it is Indian cash equities on NSE and BSE. You buy and sell real shares with your own money. You do not use futures, options or borrowed money while you are learning.",
        "Your timeframe is the chart you read and the time you hold a trade. We use the daily chart. One candle is one day. A trade may last a few days to a few weeks.",
        "Why write this down? Every other rule depends on it. A stop that makes sense on a daily chart is wrong on a five-minute chart. And a person with a full-time job cannot watch minute-by-minute charts anyway."
      ],
      tipT: "Think of it like choosing a cricket format",
      tip: "A Test player and a T20 player train in different ways. Pick your format first. Then build every rule for that format. Swing trading on the daily chart is closer to Test cricket: patient, with time to think.",
      v: { cards: [
        { t: "Market", d: "NSE and BSE cash equities. No leverage.", k: "b" },
        { t: "Timeframe", d: "Daily chart. One candle equals one day.", k: "g" },
        { t: "Holding time", d: "A few days to a few weeks.", k: "a" },
        { t: "Benchmarks", d: "NIFTY 50, NIFTY BANK and NIFTY IT, for market context.", k: "v" }
      ], cap: "Four decisions you write down before you pick a single stock." }
    },
    {
      h: "Liquidity: can you get out at your price?",
      p: [
        "Liquidity means how easily you can buy or sell without moving the price. A liquid stock has many buyers and sellers at every moment. Your order fills close to the price you see on the screen.",
        "A thin stock is different. Say you want to sell 1,000 shares but only 200 are wanted at your price. You must accept lower prices for the other 800. This extra cost is called slippage. Your stop-loss may even fill far below your stop price.",
        "A simple way to measure liquidity is the average daily traded value. That is the shares traded each day multiplied by the price. Our example rule uses ₹50 crore. It is only an example. A small account can use a lower limit, but it must still check how big its own orders are compared with the daily volume."
      ],
      tipT: "Think of it like a vegetable market",
      tip: "In a busy mandi you can sell 10 kg of tomatoes at the going rate in minutes. At a tiny village stall you must wait, or cut your price. Liquid stocks are the busy mandi.",
      v: { bars: [
        { l: "ABC Ltd.", v: 150, t: "₹150 crore a day", k: "g" },
        { l: "LMN Ltd.", v: 75, t: "₹75 crore a day", k: "g" },
        { l: "DEF Ltd.", v: 60, t: "₹60 crore a day", k: "g" },
        { l: "Example rule line", v: 50, t: "₹50 crore minimum", k: "a" },
        { l: "XYZ Ltd.", v: 3, t: "₹3 crore a day", k: "r" }
      ], cap: "Example / Synthetic Data. Average daily traded value for four hypothetical stocks against an example limit of ₹50 crore." }
    },
    {
      h: "Build the universe with four filters",
      p: [
        "Start wide. List every stock you could possibly trade. Then remove stocks with written filters. Never add a name because of a tip. Remove a name only because it fails a rule.",
        "Filter one is liquidity. Filter two is history: you need at least two years of daily data, so there are enough swings to read and to test. Filter three is behaviour: remove stocks that jump or freeze for no clear reason, or that the exchange has put on a special-watch list. Filter four is the sector spread.",
        "After the filters, count the names. If you still have 300, tighten a rule. If you have only 8, loosen one. Aim for 30 to 50 stocks that you can truly review."
      ],
      v: { steps: [
        "Write the market and the timeframe",
        "Collect all candidate stocks",
        "Apply the liquidity filter",
        "Apply the history filter",
        "Remove erratic and special-watch stocks",
        "Check the sector spread",
        "Count the names: aim for 30 to 50"
      ], cap: "The seven steps of building a universe. Each step is a yes/no check, not a feeling." }
    },
    {
      h: "Why a small, fixed list makes you a better trader",
      p: [
        "A short list is a list you can know. You learn how each stock normally behaves: how far it swings in a week, how it reacts to results, which price levels it respects. This knowledge is a real advantage over a stranger who sees the chart for the first time.",
        "A fixed list also makes backtests fair. If you test a rule on a different list each time, you are not comparing like with like. Keep the list steady and review it once a month. Write down every addition and every removal, with the reason.",
        "Finally, a list protects you from noise. If a friend sends a tip, you ask just two questions: is it on my list, and does it pass my rules? If not, you ignore it. That is not rude. That is discipline."
      ],
      tipT: "Think of it like a kirana shop",
      tip: "A good shop owner stocks the items they know will sell in their lane. They do not stock everything in the wholesale market. A short, known stock list is their edge, and it can be yours.",
      v: { table: { head: ["Review item", "How often", "What you write down"], rows: [
        ["Liquidity of each stock", "Monthly", "Current average traded value against your limit"],
        ["Sector count", "Monthly", "Stocks per sector, and any sector above the limit"],
        ["Additions", "When needed", "Name, date, and which rules it passes"],
        ["Removals", "When needed", "Name, date, and which rule it now fails"]
      ] }, cap: "A simple monthly review log keeps the universe honest." }
    }
  ],
  mistakes: [
    "Mistake: adding stocks from tips or social media. → Fix: add a stock only if it passes every written rule.",
    "Mistake: using a price filter such as 'under ₹50' and calling cheap stocks liquid. → Fix: filter on traded value, not on price.",
    "Mistake: keeping a list of 300 names you cannot review. → Fix: tighten the rules until the list is 30 to 50 names.",
    "Mistake: five or more stocks from one sector, all moving together. → Fix: set a sector limit and count it every month."
  ],
  recap: [
    "Write the market and timeframe first: Indian cash equities, daily chart.",
    "Liquidity means you can exit near your price. Measure it with average daily traded value.",
    "Build the list with written filters: liquidity, history, behaviour, sector spread.",
    "Keep the list to 30 to 50 stocks and review it monthly.",
    "A fixed list makes backtests fair and protects you from tips."
  ]
};

/* ================= DEEP 77 — Define Setup, Entry, and Invalidation ================= */
BOOK.deep[77] = {
  sections: [
    {
      h: "From a vague idea to a yes/no rule",
      p: [
        "Here is a simple test for any rule. Could two different people look at the same chart and give the same answer? If yes, the rule is testable. If they might disagree, the rule is still an opinion.",
        "Words like strong, weak, nice, near and big are opinions. They feel clear in your head, but they change from day to day. Replace each one with a number or an exact event. 'Strong stock' becomes 'close above the highest high of the last 20 days'.",
        "Do this before you look at any results. If you write the rule after seeing the answer, your mind will quietly bend it to fit."
      ],
      v: { steps: [
        "Write the idea in plain words",
        "Underline every word that is an opinion",
        "Replace each opinion with a number or an event",
        "Ask a friend to apply the rule to two charts",
        "If your answers differ, rewrite the rule"
      ], cap: "Five steps to turn an idea into a rule that can be tested." }
    },
    {
      h: "The three parts of a rule: setup, trigger and invalidation",
      p: [
        "A **setup** is the situation you wait for. Example: a stock in an uptrend has pulled back close to its 20 EMA. A setup alone does not tell you to buy. It only tells you to pay attention.",
        "A **trigger** is the single event that makes you buy. Example: the stock closes above the previous day's high. The trigger removes guessing about the exact day to enter.",
        "**Invalidation** is the price where the idea is wrong. Example: a close below the low of the pullback. If price reaches it, the reason for the trade has gone. You exit, and your stop sits there."
      ],
      tipT: "Think of it like catching a train",
      tip: "The setup is reaching the platform. The trigger is the train doors opening. Invalidation is the announcement that the train is cancelled. You need all three to travel with a plan.",
      v: { flow: ["Setup appears", "Wait for the trigger", "Enter the trade", "Stop sits at invalidation", "Exit by the written rule"], cap: "The order of a rule. You never skip the waiting step." }
    },
    {
      h: "Write invalidation first, then work out the risk",
      p: [
        "Most beginners choose the entry first and then think of a stop. Careful traders do it the other way. They first ask: where is this idea wrong? That price decides the stop, and the stop decides the risk per share.",
        "Take a hypothetical example. XYZ Ltd. pulls back to a low of ₹385. You place the stop just below it at ₹380, a small buffer so normal noise does not hit it. The trigger is a close above ₹400, so you enter at ₹400. Risk per share is ₹20. A target at ₹460 gives ₹60 of reward, which is 1:3.",
        "If the stop is too far away, the reward-to-risk looks poor or the quantity becomes tiny. That is useful information. It tells you to skip a trade that does not fit."
      ],
      v: { trade: { name: "XYZ Ltd.", entry: 400, stop: 380, target: 460 }, cap: "Hypothetical Example. Invalidation at ₹380 gives risk ₹20 and reward ₹60, which is 1:3." }
    },
    {
      h: "Hunt the hidden opinions",
      p: [
        "Rules often hide opinion words inside numbers. 'Near the 20 EMA' sounds exact, but how near is near? Two percent? Five percent? Pick one number before you test, and never change it after a loss.",
        "Keep the rule short. Three or four conditions are enough. Every extra condition removes trades and makes your test sample smaller. More conditions do not mean a better rule. They often mean a rule fitted to the past.",
        "Finally, write the rule on one page and read it aloud. If you stumble or say 'it depends', find the word that hides the opinion and fix it."
      ],
      tipT: "Think of it like a recipe",
      tip: "A recipe that says 'add some salt' gives different food each time. A recipe that says '5 grams of salt' gives the same dish every time. Your rule is the recipe.",
      v: { table: { head: ["Fuzzy words", "Testable replacement"], rows: [
        ["Near the 20 EMA", "Low is within 2% of the 20 EMA"],
        ["Strong volume", "Volume is above its 20-day average"],
        ["A decent pullback", "A fall of 5% to 10% from the recent high"],
        ["In an uptrend", "Close above a rising 50 EMA, with higher highs and higher lows"]
      ] }, cap: "Each replacement can be answered with yes or no on any chart." }
    }
  ],
  mistakes: [
    "Mistake: tuning a number after seeing a loss, such as changing 2% to 3%. → Fix: freeze the number first; any change becomes a new version tested on fresh trades.",
    "Mistake: leaving the stop as 'I will decide later'. → Fix: write the invalidation price before you enter.",
    "Mistake: stacking six or more conditions to make the rule look clever. → Fix: keep three or four conditions that you can explain in one line each.",
    "Mistake: copying someone's rule without knowing why each part exists. → Fix: write one sentence of reason for every condition."
  ],
  recap: [
    "A testable rule gives the same answer to anyone who looks at the same chart.",
    "A rule has three parts: setup, trigger and invalidation.",
    "Decide invalidation first. It sets the stop and the risk per share.",
    "Replace every opinion word with a number or an event.",
    "Keep rules short. One loss does not prove a rule wrong."
  ]
};

/* ================= DEEP 78 — Define Position Size and Exit ================= */
BOOK.deep[78] = {
  sections: [
    {
      h: "Start with the loss you accept, not the shares you want",
      p: [
        "Most beginners think: how many shares can I buy? Careful traders think: how much am I willing to lose if I am wrong? That one change protects the whole account.",
        "Here is the method with hypothetical numbers. Capital is ₹3,00,000. You accept a risk of 1%, which is ₹3,000. Entry is ₹600 and the stop is ₹570, so risk per share is ₹30. Quantity is ₹3,000 divided by ₹30, which is 100 shares. Always round down.",
        "Last, check the position value. 100 shares at ₹600 cost ₹60,000, which is 20% of capital. That is fine. If the value was more than your capital, you would have to buy fewer shares or skip the trade. The 1% figure is only a teaching example, not advice."
      ],
      v: { table: { head: ["Step", "Formula", "Result"], rows: [
        ["Accepted risk", "₹3,00,000 × 1%", "₹3,000"],
        ["Risk per share", "₹600 − ₹570", "₹30"],
        ["Quantity", "₹3,000 ÷ ₹30", "100 shares"],
        ["Position value", "100 × ₹600", "₹60,000"],
        ["Share of capital", "₹60,000 ÷ ₹3,00,000", "20%"]
      ] }, cap: "Hypothetical Example. Each line feeds the next one." }
    },
    {
      h: "A wider stop means fewer shares",
      p: [
        "Keep the risk at ₹3,000 and entry at ₹600. Now change only the stop distance. With a stop ₹10 away you can buy 300 shares. With a stop ₹30 away you can buy 100. With a stop ₹60 away you can buy only 50.",
        "The rupee loss is the same in all three cases: about ₹3,000 if the stop hits. But the position value changes a lot: ₹1,80,000, ₹60,000 and ₹30,000. This is why equal rupee amounts per stock are not equal risks.",
        "It also shows why stops must come from the chart. If you shrink the stop only to buy more shares, normal noise will stop you out again and again."
      ],
      tipT: "Think of it like a fuel budget",
      tip: "You decide ₹2,000 of petrol for the trip. A long route burns it faster, so you cover fewer trips. The budget stays fixed. The stop distance changes how far it goes.",
      v: { bars: [
        { l: "Stop ₹10 away", v: 300, t: "300 shares", k: "b" },
        { l: "Stop ₹30 away", v: 100, t: "100 shares", k: "b" },
        { l: "Stop ₹60 away", v: 50, t: "50 shares", k: "b" }
      ], cap: "Hypothetical Example. Same ₹3,000 risk and ₹600 entry. Quantity falls as the stop moves away." }
    },
    {
      h: "Three ways to exit, and what each one costs you",
      p: [
        "A **fixed target** sells when price reaches a set level, such as 2R. It is simple and clear. The cost is that a trade that keeps running past your target is left behind.",
        "A **trailing stop** moves up behind price under each higher swing low. It lets winners run. The cost is that you give back some profit when price turns, and a tight trail can exit you early.",
        "A **partial exit** sells part of the position at a target and lets the rest run, often with the stop moved to breakeven. It reduces regret but it also reduces the best case. No exit method wins every time. Pick one, write it down, and test it."
      ],
      v: { table: { head: ["Exit method", "Good for", "Cost"], rows: [
        ["Fixed target (such as 2R)", "Simple plans and clear numbers", "Misses the large winners"],
        ["Trailing stop", "Strong trends", "Gives back some profit; may exit early"],
        ["Partial exit plus breakeven stop", "Calmer nerves", "Lower profit when price runs; can be stopped out by a normal dip"]
      ] }, cap: "Every exit has a trade-off. The best one is the one you can follow and have tested." }
    },
    {
      h: "The one-page plan and the checks before you click buy",
      p: [
        "Put the whole plan on one page: universe, setup, trigger, stop, risk percent, quantity rule, exit rule, and the limit on open trades. A short plan is easier to follow when you feel stress.",
        "Add a limit on total open risk. For example, if each trade risks 1% and you allow at most four open trades, your total open risk is 4% of capital. That is only a teaching example. The point is to know the number before you start, not after.",
        "Then run a short checklist before every order. It takes two minutes and it stops most careless mistakes."
      ],
      tipT: "Think of it like a household budget",
      tip: "You decide the fuel money before you start the car, not at the petrol pump. In the same way, decide your loss limit before you place the order, not when the price is moving against you.",
      v: { steps: [
        "Market and sector acceptable?",
        "Setup matches the rule card?",
        "Entry trigger has happened?",
        "Stop is at invalidation?",
        "Quantity equals risk ÷ risk per share, rounded down?",
        "Position value is within capital?",
        "Total open risk is within the limit?",
        "Exit plan is written?",
        "Results or news date checked?",
        "Journal row is ready?"
      ], cap: "A ten-point pre-trade checklist. If any answer is no, do not place the order." }
    }
  ],
  mistakes: [
    "Mistake: buying the same number of shares in every trade. → Fix: work out quantity from the stop distance each time.",
    "Mistake: shrinking the stop just to buy more shares. → Fix: place the stop at the chart's invalidation, then accept the smaller quantity.",
    "Mistake: forgetting to check position value against capital. → Fix: multiply quantity by entry before you order.",
    "Mistake: deciding the exit after you are in the trade. → Fix: write the exit method before entry and follow it.",
    "Mistake: increasing size after a few wins. → Fix: keep the risk percent fixed in the written plan."
  ],
  recap: [
    "Decide the loss you accept first. Quantity comes from that loss and the stop distance.",
    "Quantity equals accepted risk divided by risk per share, rounded down.",
    "A wider stop means fewer shares for the same rupee risk.",
    "Every exit method has a trade-off. Write one down before you enter.",
    "Check position value and total open risk before every order."
  ]
};

/* ================= DEEP 79 — Backtesting Basics ================= */
BOOK.deep[79] = {
  sections: [
    {
      h: "What a backtest can and cannot tell you",
      p: [
        "A backtest asks one question: if I had followed these exact rules in the past, what would have happened? It checks rules against old charts. It does not look into the future.",
        "A good backtest can show you how often the rule won, how big the winners and losers were, how deep the bad patches went, and what costs did to the result. It can also show you that an idea you loved does not work at all. That is a very valuable answer.",
        "A backtest cannot promise future profit. Markets change, and your own behaviour changes too. So treat a backtest as evidence, not as a promise."
      ],
      tipT: "Think of it like a practice paper",
      tip: "A mock test before the board exam shows your weak topics. It does not tell you the real marks, because the real questions will be different. Use the backtest to find weak spots early.",
      v: { cards: [
        { t: "A backtest can show", d: "Win rate, average win and loss, drawdown, losing streaks, and the effect of costs.", k: "g" },
        { t: "A backtest can reveal", d: "That a favourite idea has no useful edge. This saves real money.", k: "b" },
        { t: "A backtest cannot show", d: "What the market will do next, or how you will feel with real money.", k: "r" },
        { t: "So use it as", d: "Evidence that grows confidence slowly. Never as a promise.", k: "a" }
      ], cap: "What to expect from a backtest." }
    },
    {
      h: "Sample size: why ten trades can fool you",
      p: [
        "Flip a fair coin ten times. Getting seven or more heads happens about 17% of the time, even though the coin is fair. So if a strategy wins 7 of its first 10 trades, that may only be luck, with no skill involved.",
        "Now flip a fair coin 100 times. It almost always lands between 40 and 60 heads. With 1,000 flips it settles between about 47% and 53%. More trials make the result steadier.",
        "That is why we start a backtest with about 20 trades just to check that our rules and journal work. Then we aim for 100 or more across different market conditions. Even 100 trades is a learning goal, not a magic number."
      ],
      v: { table: { head: ["Fair-coin flips", "What a fair coin usually shows (about 95% of the time or more)"], rows: [
        ["10", "2 to 8 heads: that is 20% to 80%"],
        ["100", "40 to 60 heads: that is 40% to 60%"],
        ["1,000", "About 469 to 531 heads: that is 47% to 53%"]
      ] }, cap: "A bigger sample squeezes luck out of the result. The same is true for trades." }
    },
    {
      h: "Three biases that make backtests lie",
      p: [
        "**Look-ahead bias** means using information that did not exist on that day. If you choose an entry because you already saw the stock rise, you are cheating without knowing it.",
        "**Cherry-picking** means counting only the good cases. If you save the ten pretty charts and forget the thirty ugly ones, the test is a story, not a test.",
        "**Overfitting** means tuning the rules until the past looks perfect. Each tweak makes the past look better and the future look worse. The defence for all three is the same: write exact rules first, record every valid setup, and change nothing in the middle of a test."
      ],
      v: { table: { head: ["Bias", "How it sneaks in", "Your defence"], rows: [
        ["Look-ahead", "You peek at the chart after the entry candle", "Hide the future. Write the plan first."],
        ["Cherry-picking", "You skip setups that look ugly", "Record every setup that meets the rule."],
        ["Overfitting", "You add filters after each loss", "Freeze the rules. A change becomes version 2."]
      ] }, cap: "Three biases and their cures." }
    },
    {
      h: "Execute the same way every time",
      p: [
        "A test is only fair if every trade uses the same rules. The same entry trigger. The same stop rule. The same exit. The same cost estimate. If you change one thing, you are no longer testing one strategy.",
        "Keep version names. The first set of rules is v1. If you must change a rule, write it as v2 and start a fresh test. Never mix trades from v1 and v2 in one count.",
        "Also test different kinds of markets: rising, sideways and falling. A rule that works only in one kind may still be useful, but you must know that. You cannot know it if you tested only the good months."
      ],
      tipT: "Think of it like a cricket net session",
      tip: "A batter who practises only against slow bowlers will be surprised by a fast bowler. Test your rules against all kinds of market 'bowling' before you trust them.",
      v: { steps: [
        "20 trades: check that the rules and the journal work",
        "50 trades: first look at win rate and average R",
        "100 or more trades: a more useful picture across market types",
        "Out-of-sample test on data you did not touch",
        "Paper trade before any real money"
      ], cap: "The sample ladder. Each rung adds confidence, never certainty." }
    }
  ],
  mistakes: [
    "Mistake: judging a strategy after 10 trades. → Fix: collect at least 20 to check the process and about 100 to learn something useful.",
    "Mistake: testing only the months when the market rose. → Fix: include rising, sideways and falling periods.",
    "Mistake: deleting losing trades or skipping ugly charts. → Fix: record every setup that meets the rule, win or lose.",
    "Mistake: changing the rules in the middle of a test. → Fix: finish the test, then create v2 and test it fresh.",
    "Mistake: forgetting costs. → Fix: add an honest cost and slippage estimate to every trade."
  ],
  recap: [
    "A backtest tests exact rules on past data. It is evidence, not a promise.",
    "Small samples are mostly luck. Use 20 trades to check the process, then 100 or more.",
    "Look-ahead bias, cherry-picking and overfitting are the three big liars.",
    "Freeze rules before testing. A changed rule is a new version with a new test.",
    "Test across rising, sideways and falling markets."
  ]
};

/* ================= DEEP 80 — Manual Backtesting ================= */
BOOK.deep[80] = {
  sections: [
    {
      h: "Set up your test bench",
      p: [
        "You need five things. First, a chart tool with a replay feature, which shows candles one at a time. If you have no replay, cover the right side of the chart with a sheet of paper and slide it right bar by bar.",
        "Second, your universe list from Day 76. Third, your rule card from Day 77 and your sizing and exit rules from Day 78. Fourth, a journal sheet from Day 81, with one row for every trade. Fifth, a fixed period, for example one to two years of daily candles per stock.",
        "Choose the dates and stocks before you begin. Pick them from your list in a plain way, such as every stock in alphabetical order. Do not hunt for the good-looking charts."
      ],
      v: { steps: [
        "Open a chart replay or cover the right side of the chart",
        "Pick a stock from your list and a start date",
        "Move forward until the setup rule is met",
        "Write the plan: entry, stop, target and quantity",
        "Reveal one candle at a time and apply the exit rule",
        "Record the result in R and move on"
      ], cap: "The manual backtest loop. Repeat it for every setup that meets the rule." }
    },
    {
      h: "The plan-before-reveal habit",
      p: [
        "When the rule is met, stop. Write four things before you reveal the next candle: entry, stop, target and quantity. This one habit protects the whole test.",
        "Let us use a hypothetical example. ABC Ltd. meets the rule. You write: entry ₹100, stop ₹95, target ₹110. Risk per share is ₹5. With ₹5,000 of accepted risk, quantity is 1,000 shares. Position value is ₹1,00,000.",
        "Only now do you reveal the next candle. If the plan came after the reveal, your brain would choose a plan that fits the future. With the plan on paper first, the result is honest."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 100, stop: 95, target: 110, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The plan is written before the next candle is shown." }
    },
    {
      h: "What to write when things are messy",
      p: [
        "Real charts are not tidy. Sometimes the rule is almost met. Sometimes a candle opens with a gap. Decide how to record these cases before you start, and then treat them the same way every time.",
        "If the rule is not fully met, it is not a setup. Skip it, and write 'skipped' only if your rule said to skip a setup of that kind. If a candle gaps below your stop, record the exit at the opening price, not at the stop. That is what would really have happened.",
        "If you are unsure whether a setup counts, use a written rule, not a coin flip. Add a note and use the same decision for all similar cases."
      ],
      tipT: "Think of it like umpiring",
      tip: "A good umpire follows the written laws, even when the crowd shouts. The same decision in the same situation, every time. That is what makes the scorecard fair.",
      v: { table: { head: ["Situation", "What to record"], rows: [
        ["Rule fully met", "Trade it. Write plan first, then reveal."],
        ["Rule almost met", "Not a setup. Do not trade it."],
        ["Candle gaps below the stop", "Exit at the opening price. The loss may be larger than 1R."],
        ["Two setups on the same day", "Follow the open-trade limit in your plan."],
        ["Unclear case", "Use the written rule. Add a note. Treat similar cases the same way."]
      ] }, cap: "Decide how to handle messy cases before the test starts." }
    },
    {
      h: "Test more than one kind of market",
      p: [
        "A rule often behaves very differently in different markets. A pullback rule may do well in a steady uptrend and badly in a sideways chop. If you test only one kind, you will not know the weak spot.",
        "So choose test periods on purpose: a rising market, a sideways market and a falling market. Label every trade with the market condition at that time. Later you can calculate results for each kind separately.",
        "The result you want is not 'it always works'. The result you want is a clear picture: where the rule has a useful edge, where it loses, and how much."
      ],
      v: { pair: [
        { chart: "uptrend-simple", cap: "Rising market: trends make pullback and breakout rules easier." },
        { chart: "range-simple", cap: "Sideways market: many signals fail. Test it on purpose." }
      ], cap: "Hypothetical Example. Tag every trade with the market type so you can compare later." }
    }
  ],
  mistakes: [
    "Mistake: revealing the next candle before the plan is written. → Fix: write entry, stop, target and quantity first.",
    "Mistake: skipping a setup because it 'looks wrong' after you saw the result. → Fix: skip only what the written rule tells you to skip.",
    "Mistake: recording a gap loss as exactly 1R. → Fix: record the real opening-price exit.",
    "Mistake: picking only the pretty charts. → Fix: choose stocks and dates in a plain way before you start.",
    "Mistake: testing only one market type. → Fix: include rising, sideways and falling periods and tag each trade."
  ],
  recap: [
    "Manual backtesting means moving bar by bar with the future hidden.",
    "Write entry, stop, target and quantity before you reveal the next candle.",
    "Decide how to handle messy cases first, then treat them the same way every time.",
    "Record gaps at the real opening price. Record every loss.",
    "Tag trades by market type so you can compare rising, sideways and falling periods."
  ]
};
