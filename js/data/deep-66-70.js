window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

/* ================= DEEP 66 — Position-Sizing Practice ================= */
BOOK.deep[66] = {
  sections: [
    {
      h: "Practice makes the formula automatic",
      p: [
        "Position sizing is a skill, like typing. At first you look at every key. After twenty or thirty exercises your fingers know the way. Today is for that. Work slowly first, then faster.",
        "Here are small tricks. Cancel the zeros: ₹5,000 ÷ ₹50 is the same as 500 ÷ 5 = 100. Halve both numbers: ₹6,000 ÷ ₹120 is 600 ÷ 12 = 50. Compare with a round number: 166.67 is near 170, so 166 looks right.",
        "A good habit is to say each step aloud: risk, risk per share, quantity, value. It feels silly. It prevents mistakes, and it will feel natural before long."
      ],
      tipT: "Think of it like this",
      tip: "Learning multiplication tables as a child. Nobody understood them on day one. After enough repeats, 7 × 8 simply appears in your head. Sizing works the same way.",
      v: { cards: [{ t: "Cancel zeros", d: "₹5,000 ÷ ₹50 → 500 ÷ 5 = 100.", k: "g" }, { t: "Halve both", d: "₹6,000 ÷ ₹120 → 600 ÷ 12 = 50.", k: "b" }, { t: "Round down", d: "166.67 shares means buy 166, never 167.", k: "a" }, { t: "Check the value", d: "Quantity × entry must fit inside your capital.", k: "v" }], cap: "Four small habits that make sizing quick and safe." }
    },
    {
      h: "Five kinds of questions you will meet",
      p: [
        "Almost every exercise falls into one of five types. Learn the type, and the method follows. Do not try to memorise answers. Memorise the method.",
        "Here is a worked example of the first type. Capital is ₹7,00,000 and risk is 1%, so accepted risk is ₹7,000. Entry ₹950, stop ₹910, so risk per share is ₹40. Quantity = ₹7,000 ÷ ₹40 = 175 shares. Position value = 175 × ₹950 = ₹1,66,250. If stopped, the loss is 175 × ₹40 = ₹7,000, exactly the limit."
      ],
      v: { table: { head: ["Type", "What you are asked", "Method"], rows: [["Forward sizing", "Find the quantity", "Risk ÷ (entry − stop), round down"], ["Capital check", "Is it affordable?", "Quantity × entry ≤ capital?"], ["Backward stop", "Find the stop for a wanted quantity", "Stop = entry − (risk ÷ quantity)"], ["Actual risk", "Find the % of capital at risk", "Quantity × (entry − stop) ÷ capital"], ["Gap or costs", "Find the loss in R", "Loss in ₹ (including costs) ÷ planned risk"]] }, cap: "The five question types on today’s practice list." }
    },
    {
      h: "Worked examples of the tricky types",
      p: [
        "Backward stop. Your risk is ₹4,000 and you want 80 shares at ₹600. Risk per share = ₹4,000 ÷ 80 = ₹50. So the stop is ₹600 − ₹50 = ₹550. Check: 80 × ₹50 = ₹4,000.",
        "Actual risk. You hold 120 shares bought at ₹700 with a stop at ₹665 on a ₹6,00,000 account. Risk = 120 × ₹35 = ₹4,200. That is ₹4,200 ÷ ₹6,00,000 = 0.7% of the account.",
        "Gap in R. Entry ₹1,000, stop ₹950, 100 shares, so planned risk is ₹5,000. The stock opens at ₹930. Loss = ₹70 × 100 = ₹7,000, which is 1.4R. If costs were ₹150 the loss is ₹7,150, which is 1.43R."
      ],
      v: { steps: ["Backward stop: ₹4,000 ÷ 80 = ₹50 per share → stop ₹550", "Actual risk: 120 × ₹35 = ₹4,200 → 0.7% of ₹6,00,000", "Gap loss: (₹1,000 − ₹930) × 100 = ₹7,000 → 1.4R", "Gap loss with costs: ₹7,000 + ₹150 = ₹7,150 → 1.43R"], cap: "Hypothetical Example — the answers to the three tricky types." }
    },
    {
      h: "Check your answer, then learn from every miss",
      p: [
        "After every answer run three quick checks. Is quantity × risk per share at or below the risk limit? Is quantity × entry within capital? Does the percentage at risk match the percentage you chose?",
        "When you get one wrong, do not just look at the right answer. Find the step where you went wrong and write it in an error log. Patterns appear fast. Most people repeat the same one or two mistakes."
      ],
      v: { table: { head: ["Exercise", "What went wrong", "Fix for next time"], rows: [["7", "Skipped the capital check", "Add step 4 to every sum"], ["10", "Rounded 1,666.67 up to 1,667", "Always round down"], ["13", "Divided by the entry price", "Divide by risk per share"], ["19", "Forgot costs", "Add costs, then convert to R"]] }, cap: "Hypothetical Example — an error log. The same mistake rarely appears three times if you write it down." }
    }
  ],
  mistakes: [
    "Memorising answers instead of the method → Memorise the four steps. Different numbers will come in real trades.",
    "Rounding up because the number is close → Round down every time so the loss stays inside the limit.",
    "Skipping the capital check on tight stops → A very tight stop can demand more money than you have.",
    "Forgetting costs and gaps in the loss → Add costs, then divide by planned risk to get R.",
    "Practising once and stopping → Repeat the exercises a few days later. Speed comes from repeats."
  ],
  recap: [
    "Position sizing is a skill. Repeat it until it is automatic.",
    "The divisor is always the risk per share, never the price.",
    "Round down and check the position value against capital.",
    "You can also work backwards from a quantity to the stop or to the % at risk.",
    "Keep an error log. Fix the step, not just the answer."
  ]
};

/* ================= DEEP 67 — Risk/Reward ================= */
BOOK.deep[67] = {
  sections: [
    {
      h: "Risk, reward and R together",
      p: [
        "Three words must be clear. Risk per share is entry minus stop. Reward per share is target minus entry. R means “one unit of risk”. So if your risk is ₹15, then 1R is ₹15.",
        "Take PQR Ltd.: entry ₹300, stop ₹285, target ₹345. Risk is ₹15 and reward is ₹45. Reward ÷ risk is 3, so the ratio is 1:3. The target is a 3R target. If you risk ₹3,000 on this trade, a full win would make about ₹9,000, before costs.",
        "The ratio does not predict whether the trade will win. It tells you what a win and a loss are worth. That is the number you need to judge if the trade is worth taking."
      ],
      v: { trade: { name: "PQR Ltd.", entry: 300, stop: 285, target: 345 }, cap: "Hypothetical Example — risk ₹15, reward ₹45, ratio 1:3." }
    },
    {
      h: "The break-even win rate",
      p: [
        "If wins pay more than losses cost, you do not have to win most trades. Before costs, the break-even win rate is 1 ÷ (1 + ratio). At 1:1 you must win 50% of trades. At 1:2 about 33%. At 1:3 only 25%.",
        "Now add costs. Suppose brokerage, taxes and slippage cost 0.1R on every trade. The formula becomes (1 + 0.1) ÷ (1 + ratio). That gives 55% at 1:1, 44% at 1:1.5, 36.7% at 1:2 and 27.5% at 1:3.",
        "Costs push every number up. A thin ratio with costs is dangerous: at 1:1 you need to win more than half your trades just to stay level."
      ],
      tipT: "Think of it like this",
      tip: "A tea stall. If each cup earns ₹2 profit but a spilled cup loses ₹6, you can lose only one cup in four and still be level. The ratio of profit to loss decides how often you can afford to spill.",
      v: { table: { head: ["Reward : risk", "Break-even win rate (before costs)", "With 0.1R costs"], rows: [["1 : 1", "50%", "55%"], ["1 : 1.5", "40%", "44%"], ["1 : 2", "33.3%", "36.7%"], ["1 : 3", "25%", "27.5%"]] }, cap: "Example / Synthetic Data — the formulas are exact; the cost level is an example." }
    },
    {
      h: "Where should the target come from?",
      p: [
        "A target should come from the chart, not from a wish. Good sources are the nearest resistance, a previous swing high, or a measured move. A measured move adds the height of the base to the breakout level.",
        "Try one. A base sits between ₹118 and ₹126, so it is ₹8 tall. A breakout above ₹126 gives a measured target near ₹134. You enter at ₹127 with a stop at ₹122. Risk is ₹5 and reward is ₹7, a ratio of 1:1.4.",
        "That is not great. The honest answer may be to skip the trade or wait for a pullback closer to the breakout level. A good chart does not always give a good ratio."
      ],
      v: { chart: "base-breakout", cap: "Hypothetical Example — the base sets the measured target. Ask how much room there is above the entry." }
    },
    {
      h: "A high ratio is not magic",
      p: [
        "It is tempting to say: always pick the biggest ratio. But a faraway target is reached less often. The ratio and the chance of hitting the target move in opposite directions.",
        "Imagine tests of three targets on the same setup. A 1R target is hit 60% of the time, a 2R target 40%, and a 3R target 25%. The expectancy per trade is 0.6 × 1 − 0.4 × 1 = +0.2R, then 0.4 × 2 − 0.6 × 1 = +0.2R, and 0.25 × 3 − 0.75 × 1 = 0R.",
        "So the middle target and the small target tied, and the biggest ratio earned nothing. These numbers are a made-up example. The lesson is real: test your own targets on your own setup, and include costs."
      ],
      v: { bars: [{ l: "1R target (hit 60%)", v: 0.2, t: "+0.20R", k: "g" }, { l: "2R target (hit 40%)", v: 0.2, t: "+0.20R", k: "g" }, { l: "3R target (hit 25%)", v: 0.02, t: "0.00R", k: "a" }], cap: "Example / Synthetic Data — expectancy per trade for three target choices (before costs)." }
    }
  ],
  mistakes: [
    "Picking a target that is only a wish → Take targets from chart levels such as resistance or a prior swing high.",
    "Choosing the biggest ratio automatically → Test how often each target is really reached.",
    "Ignoring costs in the break-even win rate → Add costs, because they push the needed win rate higher.",
    "Buying with resistance just above the entry → Check the room to the next level before you buy.",
    "Taking a trade where reward is smaller than risk → Skip it, or wait for a better entry."
  ],
  recap: [
    "Risk = entry − stop. Reward = target − entry. R:R = reward ÷ risk.",
    "Break-even win rate = 1 ÷ (1 + ratio), before costs.",
    "Costs raise the win rate you need.",
    "Targets should come from chart levels, not from wishes.",
    "A bigger ratio is hit less often. Test it."
  ]
};

/* ================= DEEP 68 — R-Multiples ================= */
BOOK.deep[68] = {
  sections: [
    {
      h: "R is your ruler",
      p: [
        "Imagine measuring a room using feet, inches and centimetres in the same list. You would never be able to compare. Rupee profits are like that. A ₹5,000 win from a small risk and a ₹5,000 win from a big risk look the same but mean different things.",
        "R fixes this. R is one unit of the risk you took at entry. Result in R = result in rupees ÷ initial risk in rupees. A win of ₹15,000 on ₹10,000 risk is +1.5R. A win of ₹5,000 on ₹2,000 risk is +2.5R. A loss of ₹500 on ₹500 risk is −1R.",
        "In rupees the first trade looks best. In R the second trade was the better decision, because it made more for each unit of risk."
      ],
      tipT: "Think of it like this",
      tip: "Comparing farmers by crop per acre, not by total crop. A farmer with 100 acres will always grow more in total. Yield per acre tells you who farms better. R is yield per unit of risk.",
      v: { table: { head: ["Trade", "Risk (₹)", "Result (₹)", "In R"], rows: [["A (big size)", "10,000", "+15,000", "+1.5R"], ["B (medium size)", "2,000", "+5,000", "+2.5R"], ["C (small size)", "500", "−500", "−1R"]] }, cap: "Hypothetical Example — rupees show size. R shows quality." }
    },
    {
      h: "How to calculate R, step by step",
      p: [
        "Step 1: find the initial risk in rupees. That is (entry − stop) × quantity. Step 2: find the net result in rupees. That is gross profit or loss minus costs. Step 3: divide.",
        "Example: ABC Ltd. entry ₹250, stop ₹240, quantity 200. Initial risk is ₹10 × 200 = ₹2,000. You sell at ₹275. Gross profit is ₹25 × 200 = ₹5,000. Costs are ₹300, so net is ₹4,700. Result = ₹4,700 ÷ ₹2,000 = +2.35R.",
        "Notice the divisor is the planned risk, not the amount you ended up risking. Even if you exit early or the stop moves, the planned risk at entry is what you measure against."
      ],
      v: { steps: ["Initial risk = (₹250 − ₹240) × 200 = ₹2,000", "Gross result = (₹275 − ₹250) × 200 = ₹5,000", "Net result = ₹5,000 − ₹300 costs = ₹4,700", "R = ₹4,700 ÷ ₹2,000 = +2.35R"], cap: "Hypothetical Example — ABC Ltd., worked in four lines." }
    },
    {
      h: "Reading a list of R values",
      p: [
        "Once every trade is in R, you can read the whole list. Here are twelve trades in R: +2, −1, −1, +0.5, −1, +3, −1, +1.5, −1, −1, +2.5, −0.5. The total is +3R.",
        "Five trades won and seven lost. The win rate is 5 ÷ 12 = 41.7%. The average win is 9.5 ÷ 5 = 1.9R. The average loss is 6.5 ÷ 7 = 0.93R. The average result per trade is 3 ÷ 12 = +0.25R.",
        "Twelve trades is a small sample, so do not trust this too much. But you can already see the shape: many small losses and a few bigger wins. That shape would be invisible if you only looked at rupees."
      ],
      v: { equity: [2, -1, -1, 0.5, -1, 3, -1, 1.5, -1, -1, 2.5, -0.5], cap: "Example / Synthetic Data — twelve trades in R. Blue line is the running total." }
    },
    {
      h: "When a loss is bigger than −1R",
      p: [
        "A stop-out at the planned price is −1R before costs. With costs it is a little worse, maybe −1.05R. If a loss is much worse than that, something happened. Find out what.",
        "The usual causes are a gap past the stop, slippage in a fast market, a stop that was moved, or a quantity that was too large. Each one has a different fix, so write down which one it was."
      ],
      v: { table: { head: ["Loss looks like", "Likely cause", "What to do"], rows: [["−1.05R to −1.15R", "Costs and small slippage", "Normal. Keep records."], ["−1.3R to −2R", "A gap or heavy slippage", "Smaller size around events"], ["−2R or worse", "Stop moved or no stop", "A rule break. Write it down."], ["Looks smaller than planned", "Quantity too small or early exit", "Check sizing and exit rules"]] }, cap: "Hypothetical Example — a quick guide to unusual R values." }
    }
  ],
  mistakes: [
    "Comparing trades only in rupees → Convert every trade to R first.",
    "Dividing by the wrong risk, such as the amount you finally lost → Use the initial planned risk from entry.",
    "Leaving costs out of R → Subtract brokerage, taxes and slippage before dividing.",
    "Ignoring losses bigger than −1R → Record the cause. Gaps, slippage and moved stops all need notes.",
    "Judging a system on a dozen trades → Treat a small list as a hint, not proof."
  ],
  recap: [
    "R = net result ÷ initial planned risk.",
    "Rupees show size. R shows quality.",
    "A normal stop-out is about −1R, a little more with costs.",
    "Add R values to see the whole record. Win rate, average win and loss follow.",
    "A loss far beyond −1R needs a written reason."
  ]
};

/* ================= DEEP 69 — Expectancy ================= */
BOOK.deep[69] = {
  sections: [
    {
      h: "Expectancy is an average",
      p: [
        "Expectancy sounds fancy, but it is only an average. It answers: “If I repeat these rules many times, what is my average result per trade, measured in R?”",
        "Ten trades in R: +2, −1, −1, +3, −1, −1, +2, −1, −1, +1. Add them: +2R in total. Divide by ten trades. The average is +0.2R per trade.",
        "That does not mean every trade makes 0.2R. Most trades lose 1R. A few win 2R or 3R. Expectancy is what is left after the wins and losses are averaged together."
      ],
      tipT: "Think of it like this",
      tip: "A batter’s batting average. He does not score the average in each innings. He scores 0 in one, 80 in another, and 12 in a third. The average still tells you how strong he is over a season.",
      v: { equity: [2, -1, -1, 3, -1, -1, 2, -1, -1, 1], cap: "Example / Synthetic Data — ten trades in R. Total +2R, expectancy +0.2R per trade." }
    },
    {
      h: "The formula, two ways",
      p: [
        "Way one is direct: total R ÷ number of trades. For the ten trades above, 2 ÷ 10 = 0.2R.",
        "Way two uses win rate and average sizes. Four trades won: +2, +3, +2, +1, so the average win is 8 ÷ 4 = 2.0R. Six trades lost 1R each. Win rate is 40% and loss rate is 60%. Expectancy = (0.4 × 2.0) − (0.6 × 1.0) = 0.8 − 0.6 = +0.2R. Same answer.",
        "Why learn way two? Because it shows which part to improve. Better entries raise win rate. Better exits raise the average win. Better stops cut the average loss."
      ],
      v: { table: { head: ["Item", "Value"], rows: [["Number of trades", "10"], ["Winners / losers", "4 / 6"], ["Average win", "+2.0R"], ["Average loss", "−1.0R"], ["Win rate", "40%"], ["(0.4 × 2.0) − (0.6 × 1.0)", "0.80 − 0.60"], ["Expectancy", "+0.2R per trade"]] }, cap: "Example / Synthetic Data — both formulas agree." }
    },
    {
      h: "Costs eat expectancy",
      p: [
        "Costs are paid on every trade, win or lose. Convert them to R and subtract. If you risk ₹5,000 a trade and costs are ₹300, that is 0.06R per trade. If costs are ₹600, it is 0.12R.",
        "Take the +0.2R system. With ₹300 costs it falls to +0.14R. With ₹600 costs it falls to +0.08R. If you risk only ₹2,000 a trade, then ₹300 costs are 0.15R and the system earns only +0.05R.",
        "Small risk per trade makes costs weigh more in R terms. A thin edge can vanish. This is why you test with realistic costs from day one."
      ],
      v: { bars: [{ l: "Before costs", v: 0.2, t: "+0.20R", k: "b" }, { l: "Risk ₹5,000, costs ₹300", v: 0.14, t: "+0.14R", k: "g" }, { l: "Risk ₹5,000, costs ₹600", v: 0.08, t: "+0.08R", k: "a" }, { l: "Risk ₹2,000, costs ₹300", v: 0.05, t: "+0.05R", k: "r" }], cap: "Example / Synthetic Data — the same +0.2R system under different costs." }
    },
    {
      h: "How many trades before you trust the number?",
      p: [
        "Expectancy is measured from the past. It becomes more reliable with more trades. With ten trades it is only a hint. With a hundred it gives a steadier picture. Even then it is not a promise about the future.",
        "To keep the number honest, freeze your rules before testing. Test on a period you did not use to design the rules. Include different market conditions. Then compare results by group and look for weak spots."
      ],
      v: { cards: [{ t: "10 trades", d: "A rough hint only. Luck can dominate.", k: "r" }, { t: "30 trades", d: "A first feel. Good for checking your journal works.", k: "a" }, { t: "100 trades", d: "A learning benchmark. Still not final.", k: "b" }, { t: "Fresh data test", d: "Test untouched history. Then paper trade.", k: "g" }], cap: "More trades make the average more reliable. Nothing makes it a guarantee." }
    }
  ],
  mistakes: [
    "Treating expectancy as the result of the next trade → It is an average over many trades.",
    "Forgetting costs → Subtract costs in R from every trade.",
    "Trusting a number from ten trades → Collect more trades before drawing conclusions.",
    "Changing rules after each loss to push expectancy up → Freeze the rules. Test a new version separately.",
    "Looking at win rate alone → Use win rate, average win and average loss together."
  ],
  recap: [
    "Expectancy = average R per trade.",
    "Expectancy = (win rate × average win) − (loss rate × average loss).",
    "Subtract costs in R before judging.",
    "More trades make the number steadier. None makes it a promise.",
    "Positive expectancy still has losing streaks."
  ]
};

/* ================= DEEP 70 — Win Rate Is Not Enough ================= */
BOOK.deep[70] = {
  sections: [
    {
      h: "Two kinds of batters",
      p: [
        "Imagine two batters over ten innings. Batter A scores 30 runs in eight innings and 0 in two. His average is 8 × 30 ÷ 10 = 24. Batter B scores 0 in six innings and 100 in four. His average is 4 × 100 ÷ 10 = 40.",
        "Batter A is reliable. He scores in 80% of his innings. Batter B scores in only 40% of them. But Batter B has the better average. How often you succeed is not the same as how much you earn.",
        "Trading works the same way. A system that wins often but wins little can lose to a system that wins rarely but wins big. You need both numbers."
      ],
      v: { bars: [{ l: "Batter A: scores in 80% of innings", v: 24, t: "average 24", k: "a" }, { l: "Batter B: scores in 40% of innings", v: 40, t: "average 40", k: "g" }], cap: "Hypothetical Example — success rate vs average, in cricket." }
    },
    {
      h: "The win rate and payoff map",
      p: [
        "Here is a simple rule. If your average loss is 1R, the average win you need to break even is (1 − win rate) ÷ win rate. At a 50% win rate you need +1R. At 40% you need +1.5R. At 30% you need +2.33R.",
        "At 80% you need only +0.25R, which sounds easy. But look at the loss size. If your average loss is −2R, then you need 0.5R for each win, and a system with +0.4R wins loses money. That is exactly what System A did: 0.8 × 0.4 − 0.2 × 2 = −0.08R.",
        "Use the table as a map. Find your win rate on the left and check that your average win is bigger than the number on the right."
      ],
      v: { table: { head: ["Win rate", "Average win needed to break even (if average loss = 1R)"], rows: [["30%", "2.33R"], ["40%", "1.50R"], ["50%", "1.00R"], ["60%", "0.67R"], ["70%", "0.43R"], ["80%", "0.25R"]] }, cap: "The higher the win rate, the smaller the win needed. The average loss matters just as much." }
    },
    {
      h: "How a high win rate can be manufactured",
      p: [
        "A trader can raise the win rate with two tricks. Take profit very early, and put the stop very far away. Wins happen often because the target is tiny. Losses are rare but huge.",
        "Say the target is 0.3R and the stop is 1.5R. The break-even win rate is 1.5 ÷ (1.5 + 0.3) = 83.3%. At 85% the expectancy is 0.85 × 0.3 − 0.15 × 1.5 = 0.255 − 0.225 = +0.03R. After costs of 0.05R it is −0.02R.",
        "The trader sees 85% wins and feels brilliant. The account slowly leaks. Small-target systems can work, but they need very high win rates and very low costs. Test them carefully."
      ],
      v: { table: { head: ["Item", "Value"], rows: [["Target", "0.3R"], ["Stop", "1.5R"], ["Break-even win rate", "83.3%"], ["Win rate achieved", "85%"], ["Expectancy before costs", "+0.03R"], ["Costs per trade", "0.05R"], ["Expectancy after costs", "−0.02R"]] }, cap: "Example / Synthetic Data — a high win rate that still loses." }
    },
    {
      h: "Which one is easier to follow?",
      p: [
        "Maths is only half the story. You must also be able to follow the system through good and bad times. Compare System A (80% wins, +0.4R wins, −2R losses) with System B (35% wins, +3R wins, −1R losses).",
        "System A feels calm for a long time, then one −2R loss hits hard. System B annoys you often. The chance of three losses in a row in a given spell is 0.65 × 0.65 × 0.65 = 27.5% for B and only 0.2 × 0.2 × 0.2 = 0.8% for A. Yet B has the positive expectancy.",
        "Neither is right for everyone. What matters is that you test, include costs, look at drawdown, and choose something you can follow without breaking your rules."
      ],
      tipT: "Think of it like this",
      tip: "Walking versus sprinting. Walking daily feels easy but covers little. Sprinting is tiring and risky, but one good sprint covers a lot. The best choice depends on the track and on your own stamina.",
      v: { table: { head: ["", "System A", "System B"], rows: [["Win rate", "80%", "35%"], ["Average win / loss", "+0.4R / −2R", "+3R / −1R"], ["Expectancy", "−0.08R", "+0.40R"], ["Worst single trade", "−2R", "−1R"], ["Chance of 3 losses in a row", "0.8%", "27.5%"], ["How it feels", "Calm, then a shock", "Frustrating, then rewarding"]] }, cap: "Example / Synthetic Data — compare more than the win rate." }
    }
  ],
  mistakes: [
    "Choosing a system by its win rate alone → Compare expectancy, drawdown and losing streak too.",
    "Taking profits too early to “win more often” → Check whether the average win still covers the average loss.",
    "Setting a very wide stop to avoid being stopped out → A wide stop means a bigger loss when it is hit.",
    "Quitting a low-win-rate system after a few losses → Know in advance how long a normal losing streak lasts.",
    "Forgetting costs in small-target systems → Costs can erase a tiny edge."
  ],
  recap: [
    "Win rate says how often. Payoff says how much.",
    "Break-even average win = (1 − win rate) ÷ win rate × average loss.",
    "A high win rate with big losses can lose money.",
    "A low win rate with big wins can make money.",
    "Pick a system you can follow, based on tested numbers."
  ]
};
