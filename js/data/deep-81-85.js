window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

/* ================= DEEP 81 — Record Results ================= */
BOOK.deep[81] = {
  sections: [
    {
      h: "One row, twelve fields",
      p: [
        "Every trade gets one row in your journal. The row must have enough facts to rebuild the trade later without using your memory. Memory is kind to winners and unkind to losers, so do not trust it.",
        "Write these fields: a trade ID, the date, the symbol, the strategy version, the market condition, the entry, the stop, the exit, the quantity, the costs, the net result and the R multiple. Add a screenshot link and one line of notes.",
        "Fill the plan fields (entry, stop, quantity) before you see the result. Fill the result fields (exit, costs, net, R) when the trade ends. This keeps plan and result honest."
      ],
      v: { table: { head: ["Field", "What you write", "Why it matters"], rows: [
        ["Trade ID and date", "T17 and the setup date", "You can find the trade again"],
        ["Symbol and strategy version", "ABC Ltd., v1", "Keeps v1 and v2 results apart"],
        ["Market condition", "Rising, sideways or falling", "Lets you compare conditions later"],
        ["Entry, stop, quantity", "Prices and number of shares", "Gives the initial risk"],
        ["Exit and costs", "Exit price and estimated costs", "Gives the net result"],
        ["Net result and R", "Rupees and R multiple", "Makes trades comparable"],
        ["Screenshot and note", "Before and after pictures, one line", "Shows whether you followed the rules"]
      ] }, cap: "The journal row, field by field." }
    },
    {
      h: "How R is built, by hand",
      p: [
        "R is your result measured in units of the money you risked. First find the initial risk: entry minus stop, multiplied by quantity. Then find the net result: gross profit or loss, minus costs. Then divide net result by initial risk.",
        "Take a hypothetical example. XYZ Ltd.: entry ₹750, stop ₹720, exit ₹819, quantity 160, costs ₹340. Initial risk is (750 − 720) × 160, which is ₹4,800. Gross is (819 − 750) × 160, which is ₹11,040. Net is 11,040 − 340, which is ₹10,700. R is 10,700 ÷ 4,800, which is +2.23R.",
        "Always use the initial risk, even if you later moved the stop. R is about what you planned to risk at the start."
      ],
      tipT: "Think of it like a petrol bill",
      tip: "If you budget ₹500 for a trip and spend ₹500, that is 1 unit. Spending ₹1,000 is 2 units. R works the same way: it counts how many 'budgets' you won or lost.",
      v: { steps: [
        "Initial risk = (₹750 − ₹720) × 160 = ₹4,800",
        "Gross = (₹819 − ₹750) × 160 = ₹11,040",
        "Net = ₹11,040 − ₹340 costs = ₹10,700",
        "R = ₹10,700 ÷ ₹4,800 = +2.23R"
      ], cap: "Example / Synthetic Data. Four steps from prices to R." }
    },
    {
      h: "Costs and slippage: the quiet thieves",
      p: [
        "Costs include brokerage, taxes and other charges. Slippage is the gap between the price you planned and the price you got. Both make wins smaller and losses bigger. Ignore them and your test looks better than real life.",
        "Look at the same trade with costs. The winner moves from +2.30R to +2.23R. The loser, which would be exactly −1.00R without costs, becomes −1.07R. The change per trade looks small, but it repeats on every trade.",
        "You do not need an exact figure. Use a fair and slightly pessimistic estimate, such as ₹340 per round trip in this example. Use the same estimate for every trade in the test. Over 100 trades, ₹340 each is ₹34,000 of costs."
      ],
      v: { table: { head: ["Trade", "Without costs", "With ₹340 costs"], rows: [
        ["Winner (exit ₹819)", "+2.30R", "+2.23R"],
        ["Loser (stop ₹720)", "−1.00R", "−1.07R"]
      ] }, cap: "Example / Synthetic Data. Costs shrink wins and enlarge losses." }
    },
    {
      h: "Screenshots, notes and the weekly review",
      p: [
        "Take two pictures for every trade. A before picture at the entry, with entry, stop and target marked. An after picture when the trade ends. A picture lets you check, weeks later, whether you really followed the rule.",
        "Write one line of note. Not a story. For example: 'Rule followed. Volume was high on the breakout day.' Or: 'Entered one candle early. Rule violation.' Be honest. The journal is for you, not for anyone else.",
        "Once a week, sit for twenty minutes and read your rows. Count the rule violations. Add up the R. Ask one question: what is the one habit I should fix next week?"
      ],
      v: { flow: ["Before screenshot", "Plan written", "Trade ends", "Result in R", "After screenshot", "One-line lesson", "Weekly review"], cap: "The life of one journal row." }
    }
  ],
  mistakes: [
    "Mistake: writing 'won, good trade' with no numbers. → Fix: record entry, stop, exit and quantity every time.",
    "Mistake: leaving out skipped setups and small losses. → Fix: record every setup your rule produced, including skips.",
    "Mistake: ignoring costs. → Fix: add one consistent cost estimate to every trade.",
    "Mistake: working out R from a moved stop. → Fix: always use the initial stop for initial risk.",
    "Mistake: filling the plan after seeing the result. → Fix: write entry, stop and quantity before the trade ends."
  ],
  recap: [
    "If it is not in the journal, it did not happen.",
    "R equals net result divided by initial risk.",
    "Net result equals gross result minus costs and slippage.",
    "Record winners, losers, skips and rule violations.",
    "Review the journal once a week and pick one habit to fix."
  ]
};

/* ================= DEEP 82 — Win Rate, Average Win, and Average Loss ================= */
BOOK.deep[82] = {
  sections: [
    {
      h: "Counting winners and losers, step by step",
      p: [
        "Start with a clean list of trade results in R. Here are 12 hypothetical trades: +2.0, −1.0, −1.0, +1.5, −1.0, +3.0, −1.0, −1.0, +0.8, −1.0, +2.2, −1.0. Any result above zero is a winner. Anything at or below zero is a loser.",
        "Count them. There are 5 winners and 7 losers. The win rate is winners divided by all trades: 5 ÷ 12, which is 41.7%.",
        "The five winners add up to +9.5R. The seven losers add up to −7.0R. The total is +2.5R over 12 trades. Always write the list first, then count. Counting from memory leads to mistakes."
      ],
      v: { equity: [2, -1, -1, 1.5, -1, 3, -1, -1, 0.8, -1, 2.2, -1], cap: "Example / Synthetic Data. Twelve trades in R: five winners, seven losers, +2.5R in total." }
    },
    {
      h: "Average winner, average loser and the break-even win rate",
      p: [
        "The **average winner** is the total of the winners divided by the number of winners: 9.5 ÷ 5 is +1.9R. The **average loser** is the total of the losers divided by their number, shown as a positive number: 7 ÷ 7 is 1.0R.",
        "Divide the first by the second and you get the payoff ratio: 1.9. It says a typical winner is worth 1.9 typical losers.",
        "This gives a handy number, the break-even win rate: 1 ÷ (1 + payoff). Here it is 1 ÷ 2.9, about 34.5%. Our win rate of 41.7% is above it, so the sample is positive before costs. Costs push the break-even higher, so keep that in mind."
      ],
      v: { table: { head: ["Payoff ratio (avg win ÷ avg loss)", "Break-even win rate before costs"], rows: [
        ["0.5", "66.7%"],
        ["1.0", "50.0%"],
        ["1.5", "40.0%"],
        ["1.9 (our sample)", "34.5%"],
        ["2.0", "33.3%"],
        ["3.0", "25.0%"]
      ] }, cap: "A bigger payoff ratio needs a smaller win rate to break even." }
    },
    {
      h: "Why win rate alone fools people",
      p: [
        "Everybody loves a high win rate. It feels good to be right most of the time. But the size of wins and losses matters just as much.",
        "Compare two hypothetical strategies. Strategy C wins 70% of trades, but its average win is 0.5R and its average loss is 1.5R. Its expectancy is (0.7 × 0.5) − (0.3 × 1.5) = 0.35 − 0.45 = −0.10R per trade. It feels great and loses money. Strategy D wins only 35%, with +3R winners and −1R losers: (0.35 × 3) − (0.65 × 1) = +0.40R per trade.",
        "So read the three numbers together: win rate, average win and average loss. Never one alone."
      ],
      tipT: "Think of it like a cricket batting average",
      tip: "A batter who scores 1 run every ball but gets out for 2 runs per innings is not valuable, even though he rarely 'fails' on a given ball. Hit rate means little without the size of the scores.",
      v: { bars: [
        { l: "Strategy C: 70% wins, +0.5R / −1.5R", v: 0.1, t: "−0.10R per trade", k: "r" },
        { l: "Strategy D: 35% wins, +3R / −1R", v: 0.4, t: "+0.40R per trade", k: "g" }
      ], cap: "Example / Synthetic Data. Expectancy per trade before costs. The high win rate strategy loses money." }
    },
    {
      h: "Losing streaks are normal, even for good strategies",
      p: [
        "Many beginners expect a good strategy to give small, steady losses and neat wins. Real results come in clumps. A string of five or six losers can appear by chance alone.",
        "The table shows the chance that a 100-trade test contains at least one run of losers of a given length, if each trade is independent. With 60% losers, a run of 5 or more happens in about 98% of such tests. Even with 50% losers, 5 or more in a row is around 81% likely.",
        "So plan for it. Risk a small amount per trade. Decide in advance that a losing streak alone is not a reason to change the rules. Change rules only after a proper review of many trades."
      ],
      v: { table: { head: ["Run of losses in a row", "Strategy with 60% losers", "Strategy with 50% losers"], rows: [
        ["5 or more", "about 98%", "about 81%"],
        ["6 or more", "about 87%", "about 55%"],
        ["8 or more", "about 49%", "about 17%"],
        ["10 or more", "about 21%", "about 4%"]
      ] }, cap: "Example / Synthetic Data. Chance that 100 trades contain at least one such run, assuming each trade is independent. Real trades are not perfectly independent." }
    }
  ],
  mistakes: [
    "Mistake: judging a strategy by win rate alone. → Fix: read win rate, average win and average loss together.",
    "Mistake: showing the average loser as a negative and then adding it wrongly. → Fix: show average loser as a positive number and subtract it in the formula.",
    "Mistake: counting breakeven trades as wins. → Fix: write a rule for them, such as 'zero or below is a loser', and use it every time.",
    "Mistake: quitting a rule after three losses in a row. → Fix: expect streaks; judge the rule on many trades.",
    "Mistake: counting results from memory. → Fix: write the list of R values first, then count."
  ],
  recap: [
    "Win rate equals winners divided by total trades.",
    "Average winner and average loser are measured in R.",
    "Break-even win rate equals 1 ÷ (1 + payoff ratio), before costs.",
    "A high win rate can still lose money if the losers are bigger than the winners.",
    "Losing streaks are normal. Small risk per trade keeps them survivable."
  ]
};

/* ================= DEEP 83 — Expectancy, Profit Factor, and Drawdown ================= */
BOOK.deep[83] = {
  sections: [
    {
      h: "Expectancy: your average result per trade",
      p: [
        "Expectancy answers one question: on average, how many R do I make per trade? The formula is (win rate × average win) − (loss rate × average loss).",
        "Use the 12 trades from Day 82. Win rate is 41.7%, average win is 1.9R, loss rate is 58.3%, average loss is 1.0R. So expectancy is (0.417 × 1.9) − (0.583 × 1.0) = 0.792 − 0.583 = +0.208R. The shortcut gives the same answer: total +2.5R divided by 12 trades.",
        "Now include costs. If costs and slippage average 0.08R per trade, expectancy drops to +0.128R. That is a 38% cut. Expectancy is an average over many trades. It does not tell you what the next trade will do."
      ],
      v: { table: { head: ["Step", "Calculation", "Result"], rows: [
        ["Win rate and loss rate", "5 ÷ 12 and 7 ÷ 12", "41.7% and 58.3%"],
        ["Average win and loss", "9.5 ÷ 5 and 7 ÷ 7", "+1.9R and 1.0R"],
        ["Expectancy before costs", "(0.417 × 1.9) − (0.583 × 1.0)", "+0.208R"],
        ["Costs per trade", "Estimate", "0.08R"],
        ["Expectancy after costs", "0.208 − 0.08", "+0.128R"],
        ["Over 100 trades after costs", "0.128 × 100", "about +12.8R"]
      ] }, cap: "Example / Synthetic Data. From trade list to expectancy." }
    },
    {
      h: "Profit factor: total wins against total losses",
      p: [
        "Profit factor is a different view of the same trades. It is the total of all winners divided by the total of all losers, with both counted as positive. In our list that is 9.5 ÷ 7, which is 1.36.",
        "Read it this way: for every ₹1 lost in total, ₹1.36 was won in total. Above 1 means winners outweighed losers in this sample. Below 1 means losers outweighed winners. Exactly 1 means break-even.",
        "No single number is magic. A profit factor near 1.1 can vanish after costs. A high number from only 12 trades may be luck. Profit factor, like every statistic here, gets more trustworthy as the number of trades grows."
      ],
      v: { bars: [
        { l: "Strategy P (losing)", v: 0.85, t: "PF 0.85", k: "r" },
        { l: "Strategy Q (thin)", v: 1.1, t: "PF 1.10", k: "a" },
        { l: "Our 12-trade sample", v: 1.36, t: "PF 1.36", k: "g" }
      ], cap: "Example / Synthetic Data. Profit factor of three samples. Costs can turn a thin profit factor into a loss." }
    },
    {
      h: "Drawdown: the road, not just the destination",
      p: [
        "Two strategies can end at the same total and feel completely different on the way. Drawdown measures the pain on the road. It is the fall from a previous high point of the equity curve.",
        "Add the R values in order for our 12 trades: 2, 1, 0, 1.5, 0.5, 3.5, 2.5, 1.5, 2.3, 1.3, 3.5, 2.5. The curve first peaks at 2, dips to 0, climbs to 3.5, then falls to 1.3. The fall from 3.5 to 1.3 is 2.2R. That is the maximum drawdown.",
        "If 1R is 1% of your account, a 2.2R drawdown is roughly 2.2% on paper. But the bad patches in real life can be worse than your sample. So never plan for exactly the worst drawdown you saw."
      ],
      v: { equity: [2, -1, -1, 1.5, -1, 3, -1, -1, 0.8, -1, 2.2, -1], cap: "Example / Synthetic Data. The red shade is drawdown: the gap below the previous high. The biggest gap here is 2.2R." }
    },
    {
      h: "Size small enough to survive the bad patch",
      p: [
        "A positive expectancy does not protect you from a bad run. Risk size does. Say you lose six trades in a row. At 0.5% risk per trade the account falls about 3%. At 1% it falls about 5.9%. At 2% it falls about 11.4%. At 5% it falls about 26.5%.",
        "Losses also need larger gains to recover. After a 26.5% fall, you need about a 36% gain just to get back to the start. Small risk keeps this arithmetic gentle.",
        "A simple habit: look at the worst drawdown in your backtest, double it, and ask 'could I keep following the rules through that?' If the answer is no, the risk per trade is too big for you."
      ],
      tipT: "Think of it like a monsoon umbrella",
      tip: "You carry an umbrella not because rain is certain today, but because a surprise shower would soak you. Small risk per trade is your umbrella for the surprise losing streak.",
      v: { bars: [
        { l: "Risk 0.5% per trade", v: 2.96, t: "−2.96% after 6 losses", k: "b" },
        { l: "Risk 1% per trade", v: 5.85, t: "−5.85% after 6 losses", k: "b" },
        { l: "Risk 2% per trade", v: 11.42, t: "−11.42% after 6 losses", k: "a" },
        { l: "Risk 5% per trade", v: 26.49, t: "−26.49% after 6 losses", k: "r" }
      ], cap: "Example / Synthetic Data. Account fall after six losing trades in a row, by risk per trade." }
    }
  ],
  mistakes: [
    "Mistake: looking at expectancy without costs. → Fix: subtract an honest cost estimate per trade.",
    "Mistake: trusting profit factor from 12 trades. → Fix: collect more trades and look at several numbers together.",
    "Mistake: planning only for the drawdown seen in the test. → Fix: expect a worse one and size your risk for it.",
    "Mistake: confusing drawdown with the biggest single loss. → Fix: drawdown is the fall from a previous high on the equity curve.",
    "Mistake: risking big because expectancy is positive. → Fix: keep risk per trade small so a bad streak is survivable."
  ],
  recap: [
    "Expectancy equals (win rate × average win) − (loss rate × average loss).",
    "Profit factor equals total wins divided by total losses.",
    "Maximum drawdown is the largest fall from a previous high.",
    "Always include costs. They can turn a thin edge into none.",
    "Small risk per trade is the best protection against losing streaks."
  ]
};

/* ================= DEEP 84 — Review the Backtest ================= */
BOOK.deep[84] = {
  sections: [
    {
      h: "The review checklist",
      p: [
        "A review is not a search for reasons to like the strategy. It is a search for reasons it might fail. Treat your own backtest the way a strict examiner would.",
        "Ask the questions in order. Were the rules exact and frozen? Were all valid setups recorded? Were costs included? Is the sample large enough to say anything? Did one market type or one lucky trade carry the result? Did the result hold on data you never touched?",
        "If the answer to any question is no, you do not have proof yet. You have an idea that needs more work."
      ],
      v: { steps: [
        "Were the rules exact and frozen before the test?",
        "Were all valid setups and all losers recorded?",
        "Were costs and slippage included?",
        "Is the sample large enough to learn something?",
        "Did one market type carry the whole result?",
        "Did one lucky trade carry the whole result?",
        "Did the rules hold on data you never touched?",
        "Can you follow these rules through a bad streak?"
      ], cap: "Eight review questions. A weak answer means more work, not a quick fix." }
    },
    {
      h: "In-sample and out-of-sample, step by step",
      p: [
        "Split your history by date. The older part, say the first 60% to 70%, is **in-sample**. You may study it, test ideas on it, and adjust the rules. The newer part is **out-of-sample**. You must not look at it while building the rules.",
        "When you are happy, freeze the rules. Write them down. Then run them once on the out-of-sample data. Do not adjust anything after seeing that result. If you adjust, the data is no longer untouched.",
        "Compare the two results. If they are roughly similar, your confidence grows a little. If the new result is much worse, the rules may have been fitted to the past."
      ],
      tipT: "Think of it like exam preparation",
      tip: "Studying from past papers is in-sample. Sitting the real exam with new questions is out-of-sample. If you peek at the real question paper beforehand, your marks mean nothing.",
      v: { table: { head: ["Part of your history", "What you do with it", "May you change rules?"], rows: [
        ["Older 60% to 70%", "Build and adjust the rules", "Yes, until you freeze them"],
        ["Newer 30% to 40%", "Run the frozen rules once as an exam", "No"],
        ["Live paper trading", "Final real-time check of habits", "No"]
      ] }, cap: "Three stages of testing. Each one is a harder exam than the one before." }
    },
    {
      h: "How to spot overfitting",
      p: [
        "Overfitting is when rules memorise the past instead of capturing a lasting pattern. The signs are easy to see once you know them: too many conditions, a tiny sample, a curve that looks perfect, and results that jump around when you change a number slightly.",
        "Here is a good test. Change the setting a little. If your rule uses a 20 EMA, test 18 and 22 too. A robust rule gives similar results. A fragile rule works only at exactly 20 and fails next door. That is a warning sign.",
        "Another honest test: remove your single best trade and look again. If the whole edge disappears, you had one lucky trade, not a strategy."
      ],
      v: { table: { head: ["EMA setting", "Robust rule: expectancy", "Fragile rule: expectancy"], rows: [
        ["15", "+0.14R", "−0.15R"],
        ["18", "+0.17R", "−0.10R"],
        ["20", "+0.19R", "+0.42R"],
        ["22", "+0.16R", "−0.18R"],
        ["25", "+0.12R", "−0.22R"]
      ] }, cap: "Example / Synthetic Data. The fragile rule shines at one setting only. That is a sign of fitting, not of a real edge." }
    },
    {
      h: "Decide: paper trade, redesign or drop",
      p: [
        "After the review you have three honest choices. **Paper trade** if the out-of-sample result holds up after costs, the drawdown is similar, the sample is reasonable and no single trade carries it. **Redesign** if you see a clear, fixable cause. **Drop** if the idea simply does not work.",
        "Redesign means a new version, v2, with its own fresh test. Never patch v1 and call it the same result. Dropping an idea is not failure. It saved you money that a real account would have lost.",
        "Take a hypothetical case. A test of 40 trades shows +6R in total. The best trade alone was +5R. Remove it and 39 trades make only +1R. Expectancy falls from 0.15R to about 0.03R per trade. That is too thin to trust, especially after costs."
      ],
      v: { cards: [
        { t: "Move to paper trading", d: "Out-of-sample holds up after costs. Drawdown is similar. No single trade carries the result.", k: "g" },
        { t: "Redesign as v2", d: "A clear, fixable cause appears, such as sideways markets. Test v2 on fresh data.", k: "a" },
        { t: "Drop the idea", d: "Out-of-sample is negative, or the edge vanishes without one lucky trade.", k: "r" }
      ], cap: "Three outcomes of a review. All three are good uses of your time." }
    }
  ],
  mistakes: [
    "Mistake: adding a filter after each losing trade. → Fix: freeze the rules; a change goes into v2 with a new test.",
    "Mistake: running the out-of-sample test many times until it looks good. → Fix: run it once; a second look makes it in-sample.",
    "Mistake: ignoring a collapse on new data. → Fix: treat a large drop as a warning of overfitting.",
    "Mistake: believing a curve that has a single huge winner. → Fix: remove the best trade and check again.",
    "Mistake: deleting the failed test. → Fix: keep the record; a failed test is useful knowledge."
  ],
  recap: [
    "A review looks for reasons a strategy might fail.",
    "In-sample is for building rules. Out-of-sample is an exam you take once.",
    "Robust rules give similar results at nearby settings.",
    "Remove the best trade and see whether the edge survives.",
    "The three outcomes are paper trade, redesign as v2 or drop."
  ]
};

/* ================= DEEP 85 — Paper-Trading Setup ================= */
BOOK.deep[85] = {
  sections: [
    {
      h: "What paper trading is for",
      p: [
        "Paper trading means following your plan with pretend money and real prices, in real time. The next candle is truly unknown. This is the big difference from a backtest, where you already have the whole chart.",
        "It tests your habits. Can you wait for the trigger? Do you write the stop before you enter? Do you keep to your size? Do you record every trade, even the painful ones?",
        "It cannot fully test your feelings. Losing pretend money does not hurt the way real money does. Also real fills can differ from pretend fills, so add a cost estimate to every paper trade."
      ],
      v: { cards: [
        { t: "Paper trading tests", d: "Rule-following in real time, journal habits, and how your plan fits your daily routine.", k: "g" },
        { t: "It also trains", d: "Waiting for triggers and accepting skipped days without boredom.", k: "b" },
        { t: "It cannot test", d: "The full emotion of real money, or exact real fills and slippage.", k: "r" },
        { t: "So include", d: "A cost estimate per trade, and the same size you would really use.", k: "a" }
      ], cap: "What paper trading can and cannot do." }
    },
    {
      h: "Build your kit in five steps",
      p: [
        "Step one: a watchlist of 10 to 20 stocks taken from your universe. Not the whole universe, just the ones that show a setup or are close to one.",
        "Step two: alerts at the key levels, such as resistance and support, so you do not need to stare at a screen. Step three: your rule sheet. Step four: your journal. Step five: a calendar of results and event dates, so you avoid surprise gaps on trades you hold.",
        "Prepare all five before the first paper trade. It takes one evening. If a step is missing, that is the first thing to fix, not something to add later."
      ],
      tipT: "Think of it like packing for a trek",
      tip: "You check your bag, shoes, water and map before leaving the base camp, not halfway up the hill. Your kit is the same: build it before the first trade.",
      v: { steps: [
        "Watchlist of 10 to 20 stocks from your universe",
        "Price alerts at key support and resistance levels",
        "A one-page rule sheet: risk, open-trade limit, entry rule, exit rule, costs",
        "Journal sheet with all the columns from Day 81",
        "Calendar of results dates and market events"
      ], cap: "The five parts of a paper-trading kit." }
    },
    {
      h: "Set a realistic balance and risk",
      p: [
        "Use a starting balance close to what you might really have. Pretend balances of ₹1 crore teach you nothing about the position sizes you would really take. Our example uses ₹5,00,000.",
        "Choose the risk per trade. In this teaching example it is 1%, which is ₹5,000. Choose a limit on open trades, say four. Four trades at 1% is 4% total open risk, which is ₹20,000. These numbers are examples only. Your own limits should be ones you can follow calmly.",
        "Think about the bad patch too. Six losing trades in a row at 1% risk would take about 5.85% off the account. If that number makes you uncomfortable, lower the risk per trade before you start."
      ],
      v: { table: { head: ["Item", "Example setting", "What it means in rupees"], rows: [
        ["Starting balance", "₹5,00,000", "Close to a real account"],
        ["Risk per trade", "1%", "₹5,000"],
        ["Open trades at most", "4", "Total open risk 4% = ₹20,000"],
        ["Six losses in a row", "6 × 1% (compounded)", "About −5.85% of the account"],
        ["Costs", "0.10R per trade", "About ₹500 per trade"]
      ] }, cap: "Example only. Set limits that fit you." }
    },
    {
      h: "A daily and weekly routine for a person with a job",
      p: [
        "You do not need to watch the market all day. Swing trading on daily charts fits a full-time job. After the market closes, spend about an hour: check NIFTY 50 and the sector indices, scan your watchlist, write plans for any setup, set alerts for tomorrow, and fill the journal.",
        "Keep the order the same each day. A fixed order turns the routine into a habit and cuts mistakes. On days with no setup, write 'No trade' and the reason. That counts as a successful day.",
        "On the weekend, spend about an hour and a half on a review. Update the universe if needed, read the week's journal, calculate your numbers, and choose one habit to improve."
      ],
      v: { table: { head: ["When", "What you do", "About how long"], rows: [
        ["Evening, after the close", "Check NIFTY 50 and sectors, then scan the watchlist", "20 minutes"],
        ["Evening", "Plan any setup: entry, stop, quantity, exit. Set alerts", "20 minutes"],
        ["Evening", "Update the journal, including skips and violations", "10 minutes"],
        ["Weekend", "Weekly review: numbers, process score, one habit to fix", "60 to 90 minutes"]
      ] }, cap: "A routine that fits around a job." }
    }
  ],
  mistakes: [
    "Mistake: starting with a pretend balance far above your real money. → Fix: use a balance close to what you might really trade.",
    "Mistake: using 10% risk because 'it is only paper'. → Fix: use the risk size you would really follow.",
    "Mistake: skipping the journal on losing days. → Fix: record every trade and every skip, every day.",
    "Mistake: watching intraday charts all day. → Fix: follow your daily-chart plan, with alerts and an evening review.",
    "Mistake: counting paper profit as proof the plan works. → Fix: judge process quality first, then results over many trades."
  ],
  recap: [
    "Paper trading means real prices, pretend money and real rules.",
    "It tests habits and discipline. It cannot test real-money emotion.",
    "Prepare the kit first: watchlist, alerts, rule sheet, journal and event calendar.",
    "Use a realistic balance, small risk and a limit on open trades.",
    "Paper trade for at least about 20 trades or four to eight weeks, then review."
  ]
};
