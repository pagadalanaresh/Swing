window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

/* ================= DEEP 71 — Fixed Target and Trailing Stop ================= */
BOOK.deep[71] = {
  sections: [
    {
      h: "Exits decide the result",
      p: [
        "Entries get all the attention. But two traders can buy the same stock at the same price and finish with very different results, because they left differently. An exit plan is half of the trade.",
        "There are two main plans. A fixed target says: sell when price reaches a set level, such as 2R. A trailing stop says: keep raising the stop as price rises, and sell only when price falls back to it.",
        "Look at one example. Entry ₹200, stop ₹190, so risk is ₹10. The fixed target is ₹220 (2R). Three different price paths give three different answers for each method."
      ],
      tipT: "Think of it like this",
      tip: "Selling mangoes at a market. You can fix the price in the morning and be sure of it. Or you can wait and watch the evening rate. The morning price is certain. The evening price may be higher or lower.",
      v: { table: { head: ["What price does", "Fixed target (₹220)", "Trailing stop"], rows: [["1. Runs to ₹260, then falls back through the trail at ₹247", "+2R (exit ₹220)", "+4.7R (exit ₹247)"], ["2. Reaches ₹225, then falls through the trail at ₹210", "+2R (exit ₹220)", "+1R (exit ₹210)"], ["3. Reaches ₹215, then falls to the first stop ₹190", "−1R (target not reached)", "−1R (stop never moved)"]] }, cap: "Example / Synthetic Data — entry ₹200, stop ₹190, before costs." }
    },
    {
      h: "How trailing stops are placed",
      p: [
        "A trailing stop needs a rule. Otherwise you will move it by feel. Three simple rules are common. Each one is an example, not a rule you must follow.",
        "Rule one: trail under higher swing lows. When price makes a new higher low, move the stop to just below it. Rule two: trail by ATR. Take the highest close and subtract 2 ATR. If the highest close is ₹240 and ATR is ₹5, the stop is ₹230. Rule three: use a moving average, such as exiting when price closes below the 20 EMA.",
        "Whatever you choose, the stop only goes up for a long trade. It never goes down. And you pick the rule before the trade, not during."
      ],
      v: { cards: [{ t: "Under swing lows", d: "Stop sits just below each new higher low. Follows the chart’s structure.", k: "g" }, { t: "ATR trail", d: "Highest close minus 2 ATR. Example: ₹240 − ₹10 = ₹230.", k: "b" }, { t: "Moving average", d: "Exit on a close below the 20 EMA. Simple, but it lags.", k: "v" }, { t: "Always", d: "Only move the stop up. Never move it down.", k: "a" }], cap: "Three ways to trail a stop. Choose one before you buy." }
    },
    {
      h: "The price you pay for each method",
      p: [
        "Nothing is free. A fixed target gives certainty and simplicity. You know what you will make if it works. The cost is that a very strong trend can run far past your exit without you.",
        "A trailing stop gives a trend room to run. The cost is that you give back part of the profit before the exit is triggered, and a trail that is too tight gets hit by normal noise. Methods that trail often have a lower win rate but larger average wins.",
        "Which is better? It depends on the setup and the market. That is why you test both with the same entries and compare expectancy, drawdown and ease of following."
      ],
      v: { table: { head: ["", "Fixed target", "Trailing stop"], rows: [["Main benefit", "Certain, simple, calm", "Lets a big trend run"], ["Main cost", "May leave profit on the table", "Gives back some profit at the exit"], ["Works well in", "Choppy or range markets", "Strong, steady trends"], ["Risk if misused", "Target too close", "Trail too tight"], ["What to test", "Which R target?", "Which trail rule and distance?"]] }, cap: "Hypothetical Example — general tendencies, not guarantees." }
    },
    {
      h: "Write the exit plan before you buy",
      p: [
        "Your exit plan should answer five questions before the order goes in. Where is the first stop? When does it start to trail, or where is the target? What rule moves the stop? What happens if the stock gaps? Is there a time limit if nothing happens?",
        "Here is a filled-in example. Entry ₹200. First stop ₹190. After price reaches +1R (₹210), trail under each higher swing low with a small buffer. If a result date is due within three days, skip or halve the size. If nothing happens after twenty trading days, review the trade."
      ],
      v: { steps: ["First stop: ₹190 (below the swing low)", "Start trailing after +1R (₹210)", "Trail rule: just under each new higher swing low", "Gap rule: no fresh trade just before results", "Time rule: review the trade after 20 sessions"], cap: "Hypothetical Example — an exit plan written before entry." }
    }
  ],
  mistakes: [
    "Choosing the exit method after the trade is open → Decide it before entry so emotion cannot choose.",
    "Moving a stop down to “give it room” → A stop only moves in the direction of profit.",
    "Trailing a hair under price → Give the trade room, under a swing low or a few ATR.",
    "Switching methods after each trade → Test one method on many trades before comparing.",
    "Forgetting costs when comparing exits → More orders and early exits add costs. Include them."
  ],
  recap: [
    "A fixed target gives certainty. A trailing stop gives room.",
    "A trailing stop only moves in the direction of profit.",
    "Trail by swing lows, ATR or a moving average, with a rule you chose first.",
    "Each method has a cost. Test both on the same entries.",
    "Write the whole exit plan before you buy."
  ]
};

/* ================= DEEP 72 — Partial Exit and Breakeven Stop ================= */
BOOK.deep[72] = {
  sections: [
    {
      h: "Why traders like partial exits",
      p: [
        "A partial exit means selling part of the position early, often half, once the trade has made progress. A breakeven stop means moving the stop to your entry price so that the rest of the trade cannot lose money (before costs and gaps).",
        "Here is an example. You buy 200 shares at ₹500 with a stop at ₹480. Risk per share is ₹20, so total risk is 200 × ₹20 = ₹4,000. At ₹520 (+1R) you sell 100 shares and book 100 × ₹20 = ₹2,000. You move the stop on the other 100 shares to ₹500.",
        "You have taken back half of your original risk, and the rest of the trade is free of loss risk. That feels very calm, and calm helps you follow your plan."
      ],
      tipT: "Think of it like this",
      tip: "A farmer who sells the first half of the harvest to repay the seed loan. The remaining crop is then a free bet on a better price. It feels safe. But if prices rise sharply, the farmer earns less than if he had kept all the crop.",
      v: { steps: ["Buy 200 shares at ₹500, stop ₹480 (risk ₹4,000)", "Price reaches ₹520 (+1R)", "Sell 100 shares: profit 100 × ₹20 = ₹2,000", "Move the stop on the other 100 shares to ₹500", "The rest now runs for the target or the trail"], cap: "Hypothetical Example — a partial exit with a breakeven stop." }
    },
    {
      h: "Three price paths, two ways to manage",
      p: [
        "Let us compare this plan with doing nothing (200 shares, stop ₹480, target ₹560). Path A: price runs straight to ₹560. Path B: price reaches ₹520, then falls through ₹500 to ₹480. Path C: price reaches ₹520, dips to ₹500, then rises to ₹560.",
        "In path A the managed trade makes ₹2,000 + 100 × ₹60 = ₹8,000, or +2R. Doing nothing makes 200 × ₹60 = ₹12,000, or +3R. In path B the managed trade keeps ₹2,000 (+0.5R) while doing nothing loses ₹4,000 (−1R). In path C the managed trade is stopped at ₹500 and keeps only ₹2,000 (+0.5R), but doing nothing earns ₹12,000 (+3R).",
        "So the method helped in B, hurt in A, and hurt a lot in C. The price of comfort is that you sometimes give up the best part of a trade."
      ],
      v: { table: { head: ["Price path", "No management", "Partial + breakeven stop"], rows: [["A. Runs straight to ₹560", "+3R (₹12,000)", "+2R (₹8,000)"], ["B. Hits ₹520, falls to ₹480", "−1R (−₹4,000)", "+0.5R (₹2,000)"], ["C. Hits ₹520, dips to ₹500, then ₹560", "+3R (₹12,000)", "+0.5R (₹2,000)"]] }, cap: "Example / Synthetic Data — 200 shares, risk ₹4,000, before costs." }
    },
    {
      h: "What it does to a whole system",
      p: [
        "One trade proves nothing. Look at a made-up set of 100 trades. In 40 of them price runs to the full +3R target. In 20 it reaches +1R and then turns back to entry. In 40 it never reaches +1R and hits the stop.",
        "Without management the total is 40 × 3 − 60 × 1 = +60R, so +0.6R per trade. With the partial exit (half at +1R, half at +3R, stop to breakeven), each runner earns 0.5 × 1 + 0.5 × 3 = +2R, so 40 × 2 = 80R. The 20 reversers each earn +0.5R, so 10R. The 40 failures lose 40R. Total is +50R, or +0.5R per trade.",
        "In this example, management lowered the average by 0.1R but raised the win rate from 40% to 60% and turned 20 losers into small winners. Some traders prefer that smoother ride. Other sets of trades will give different answers, so test your own rules."
      ],
      v: { table: { head: ["", "No management", "Partial + breakeven"], rows: [["Runners (40 trades)", "+3R each = +120R", "+2R each = +80R"], ["Reversers (20 trades)", "−1R each = −20R", "+0.5R each = +10R"], ["Failures (40 trades)", "−1R each = −40R", "−1R each = −40R"], ["Total", "+60R", "+50R"], ["Expectancy", "+0.6R", "+0.5R"], ["Win rate", "40%", "60%"]] }, cap: "Example / Synthetic Data — before costs. Not a claim about any real strategy." }
    },
    {
      h: "Breakeven stops and normal pullbacks",
      p: [
        "A breakeven stop sits exactly at your entry price. Prices often return to the entry area after a breakout. This return is called a retest. If your stop is at breakeven, a perfectly healthy retest can take you out for nothing, and then the stock goes on rising.",
        "Better habits exist. Wait until the trade has real room, such as +1R or a new higher low, before moving the stop. Or place the stop just below the retest zone, not exactly at entry.",
        "Also remember that a breakeven exit is not free. You still pay costs. If costs are ₹300 on a position with ₹4,000 of risk, a breakeven exit is really −0.075R."
      ],
      v: { chart: "breakout-retest-good", cap: "Hypothetical Example — price retests the old resistance before moving up. A stop exactly at entry could be taken out here." }
    }
  ],
  mistakes: [
    "Moving to breakeven as soon as the trade is slightly up → Wait for real progress, such as +1R or a new higher low.",
    "Assuming a breakeven stop is risk-free → Costs are still paid, and a gap can open below it.",
    "Selling half “to feel safe” without testing → Backtest the rule on many trades before you rely on it.",
    "Changing the management rule mid-trade → Write the rule first and follow it every time.",
    "Judging the rule on one trade → One path proves nothing. Look at 100 trades."
  ],
  recap: [
    "A partial exit sells part of the position at a planned level.",
    "A breakeven stop moves the stop to the entry price.",
    "These rules smooth the ride but cut big winners.",
    "The result depends on your system, so test it.",
    "A breakeven exit still costs brokerage and taxes."
  ]
};

/* ================= DEEP 73 — FOMO and Overtrading ================= */
BOOK.deep[73] = {
  sections: [
    {
      h: "How FOMO builds up",
      p: [
        "FOMO means fear of missing out. It does not feel like fear at first. It feels like excitement. A stock jumps, friends talk about it, and a voice in your head says: “Everyone is making money. I am late.”",
        "That voice is dangerous because it asks you to buy without a setup, without a stop and without a plan. The decision is driven by the crowd, not by your rules.",
        "The cure begins with noticing the steps. Once you can name the feeling, you can pause before you click buy."
      ],
      tipT: "Think of it like this",
      tip: "A festival sale with a long queue outside the shop. The queue makes you want to enter. Inside you buy things that were never on your list, at prices that looked good only because of the crowd.",
      v: { flow: ["Price jumps", "News and groups talk about it", "“I am late”", "Buy with no plan", "Price pauses or falls", "Panic or hope"], cap: "Hypothetical Example — the usual path of a FOMO trade." }
    },
    {
      h: "The maths of a late entry",
      p: [
        "Let us put numbers on it. ABC Ltd. climbs from ₹100 to ₹133 in eight days. The base is near ₹100, so a structural stop sits near ₹98.50. A chaser buys at ₹133. Risk is ₹34.50 a share.",
        "With ₹5,000 of risk, the chaser can buy only 144 shares. And a 2R target would need price to reach ₹202, a rise of 51.9% from the entry. Very few stocks do that quickly.",
        "Now suppose the trader waits. Price pulls back to ₹118 and shows a higher low. The stop goes under it at ₹110. Risk is ₹8. Quantity is 625 shares. A 2R target is ₹134, only 13.6% above entry. The same stock gives a much better trade after a pause."
      ],
      v: { table: { head: ["", "Chased entry", "Entry after a pullback"], rows: [["Entry", "₹133", "₹118"], ["Stop", "₹98.50", "₹110"], ["Risk per share", "₹34.50", "₹8"], ["Quantity (₹5,000 risk)", "144", "625"], ["2R target", "₹202", "₹134"], ["Rise needed to reach 2R", "+51.9%", "+13.6%"]] }, cap: "Hypothetical Example — ABC Ltd. A pullback entry may never come, and that is fine." }
    },
    {
      h: "Overtrading: the quiet cost",
      p: [
        "Overtrading means taking too many trades, often small and low in quality. Each trade pays brokerage, taxes and slippage. Say the total is about ₹300 a trade as an example.",
        "A selective trader takes 8 trades a month and pays ₹2,400. An overtrader takes 25 and pays ₹7,500. Over a year that is ₹28,800 against ₹90,000. On a ₹5,00,000 account that is 5.76% against 18%.",
        "In R terms, with ₹5,000 of risk, 8 trades cost 0.48R a month and 25 trades cost 1.5R a month. The overtrader starts every month more than one full R behind. Extra trades are only worth taking if they are better, not just more."
      ],
      v: { bars: [{ l: "8 trades a month", v: 5.76, t: "5.76% of capital a year", k: "g" }, { l: "25 trades a month", v: 18, t: "18% of capital a year", k: "r" }], cap: "Example / Synthetic Data — yearly costs at ₹300 a trade on a ₹5,00,000 account." }
    },
    {
      h: "Rules that calm FOMO",
      p: [
        "You cannot remove the urge, but you can build fences. Write rules when you are calm and read them when you are not. Four fences work well for beginners.",
        "First, trade only stocks on a watchlist you wrote before the market opened. Second, set a maximum number of new trades, such as 2 a day and 6 a week. Third, use the 24-hour rule: if a stock is not on your list, you may study it today and decide tomorrow. Fourth, keep a missed-trade log, and write what happened afterwards. It teaches you that most “missed” moves were not worth chasing."
      ],
      v: { cards: [{ t: "Written watchlist", d: "Only stocks chosen before the market opens.", k: "g" }, { t: "Trade limit", d: "For example 2 new trades a day, 6 a week.", k: "b" }, { t: "24-hour rule", d: "A new stock may be studied today and traded tomorrow.", k: "v" }, { t: "Missed-trade log", d: "Record what happened later. Learn from it.", k: "a" }], cap: "Fences against FOMO and overtrading." }
    }
  ],
  mistakes: [
    "Buying because a friend or a group is excited → Trade only your own written setups.",
    "Buying far above the breakout level → Skip it, or wait for a pullback and a new setup.",
    "Taking many small trades to “stay active” → Count costs in R. Choose quality over quantity.",
    "Adding stocks that are not on your watchlist → Use the 24-hour rule before any new name.",
    "Doubling size to catch up after a missed move → Keep risk fixed. There is always another setup."
  ],
  recap: [
    "FOMO is buying because price moves, not because your rules say so.",
    "A late entry has a far stop, so the quantity is small and the target is unrealistic.",
    "Overtrading adds costs on every trade.",
    "Write a watchlist, a trade limit and a pause rule.",
    "Missing a trade costs nothing. A bad trade costs real money."
  ]
};

/* ================= DEEP 74 — Revenge Trading and Biases ================= */
BOOK.deep[74] = {
  sections: [
    {
      h: "Why a loss makes us reckless",
      p: [
        "A loss hurts. Behavioural researchers often describe losses as feeling about twice as strong as gains of the same size. That is called loss aversion. It makes people want to fix the pain at once.",
        "The quickest way to fix the pain seems to be: take another trade, bigger, right now. That urge is revenge trading. The trader is no longer looking for a good setup. The trader is looking for relief.",
        "The result is often the opposite. Bigger size, lower quality and no plan make the next loss larger, and the cycle repeats."
      ],
      tipT: "Think of it like this",
      tip: "A game stall at a village fair. After losing ₹50 you want “one more throw” to win it back. The stall is built so that this feeling keeps you throwing. Trading after a loss can feel exactly the same.",
      v: { flow: ["A normal loss (−1R)", "Pain and anger", "Urge to “win it back”", "Bigger size, weaker setup", "Bigger loss (−2R or −3R)", "More pain, same cycle"], cap: "Example / Synthetic Data — the revenge spiral." }
    },
    {
      h: "The revenge maths",
      p: [
        "Suppose your method wins 45% of trades and pays 2R on a win. You just lost 1R. The next trade loses 55% of the time, so two losses in a row happen about 30% of the time (0.55 × 0.55 = 0.3025).",
        "If you take the next trade at normal size, a win gives −1 + 2 = +1R in total and a loss gives −1 − 1 = −2R. If you double the size, a win gives −1 + 4 = +3R and a loss gives −1 − 2 = −3R.",
        "Doubling does not improve your odds. It only makes the swing bigger, at the moment your head is least clear. A plan with fixed risk protects you from your worst moments."
      ],
      v: { table: { head: ["Next trade after a −1R loss", "If it wins (2R payoff)", "If it loses"], rows: [["Normal size (risk 1R)", "−1 + 2 = +1R in total", "−1 − 1 = −2R in total"], ["Doubled size (risk 2R)", "−1 + 4 = +3R in total", "−1 − 2 = −3R in total"], ["Chance of each outcome", "45%", "55%"]] }, cap: "Example / Synthetic Data — 45% win rate, 1:2 payoff, before costs." }
    },
    {
      h: "Four biases in everyday life",
      p: [
        "Biases are mental shortcuts that mislead us. Loss aversion makes you hold a losing trade like a captain who keeps a failing batter in the team because he picked him. Anchoring makes you cling to one number, such as “I bought at ₹500”.",
        "Confirmation bias is reading only the messages that praise your stock. Recency bias is thinking the last three wins mean the next trade must win too. Each one feels like common sense from the inside, which is why a written defence helps."
      ],
      v: { cards: [{ t: "Loss aversion", d: "Holding losers too long and cutting winners too soon. Defence: stop set before entry.", k: "r" }, { t: "Anchoring", d: "“I will sell when it is back to ₹500.” Defence: ask “Would I buy it today at this price?”", k: "a" }, { t: "Confirmation", d: "Only reading what agrees with you. Defence: write one reason the trade could fail.", k: "b" }, { t: "Recency", d: "Expecting the last few trades to repeat. Defence: judge by 100 trades, not 3.", k: "v" }], cap: "Four biases and a simple defence for each." }
    },
    {
      h: "Your protection plan",
      p: [
        "Write if-then rules now, while you feel calm. A good plan has four parts. A cooling-off period after each loss, for example 30 minutes. A daily loss limit. A weekly loss limit. And a fixed risk per trade that never rises after a loss.",
        "Here is an example. With a ₹5,00,000 account and 1% risk, one R is ₹5,000. A daily limit of 2R is ₹10,000, which is 2% of the account. A weekly limit of 4R is ₹20,000. When a limit is hit you stop trading until the next period and write in your journal."
      ],
      v: { steps: ["After any stop-out: wait 30 minutes and write the journal entry", "After 2 losses in one day (−2R, about ₹10,000): stop for the day", "After −4R in one week (about ₹20,000): stop until Monday and review", "Never raise risk per trade after a loss", "Ask before every trade: “Would I take this if I had no position and no loss today?”"], cap: "Hypothetical Example — limits for a ₹5,00,000 account at 1% risk. Choose your own." }
    }
  ],
  mistakes: [
    "Doubling size after a loss → Keep risk per trade fixed, always.",
    "Trading immediately after a loss → Take a 30-minute pause and write the journal entry first.",
    "Holding a loser until it returns to your buy price → The market does not know your buy price. Judge the chart today.",
    "Collecting only news that agrees with the trade → Write one reason the trade could fail.",
    "Judging your method on the last three trades → Look at 100 trades, not the last few."
  ],
  recap: [
    "Revenge trading is trading to get even, usually with bigger size.",
    "Loss aversion makes losses feel larger than equal gains.",
    "Anchoring, confirmation and recency bias distort judgement.",
    "Doubling size does not improve the odds. It raises the stakes.",
    "Write if-then rules and loss limits while you are calm."
  ]
};

/* ================= DEEP 75 — Trading Journal ================= */
BOOK.deep[75] = {
  sections: [
    {
      h: "Why a journal beats memory",
      p: [
        "Memory is generous to us. We remember the big winner and forget the five small mistakes. After a few weeks we believe things went better than they did. This is called hindsight bias.",
        "A journal does not forget. It records what you planned, what you did and what happened. When you look back, you see patterns that memory hides, such as “I lose most when I enter before the confirmation candle”.",
        "Without a journal you have experience but little learning. With one, every trade teaches something, even a loss."
      ],
      tipT: "Think of it like this",
      tip: "The old bahi-khata ledger in a shop. A shopkeeper who writes every sale and every credit knows exactly where profit comes from. One who trusts memory only knows that “business felt good”.",
      v: { cards: [{ t: "Memory keeps", d: "The exciting trades and the story you tell yourself.", k: "a" }, { t: "The journal keeps", d: "Every plan, every result, every rule break, in numbers.", k: "g" }, { t: "Memory forgets", d: "Small repeated mistakes and the cost of overtrading.", k: "r" }, { t: "The journal reveals", d: "Which setups work and which habits cost you money.", k: "b" }], cap: "Memory tells a story. The journal tells the truth." }
    },
    {
      h: "The fields and why each one exists",
      p: [
        "A journal row has two halves. The plan half is filled before the trade. The result half is filled after. Each field has a job. If you cannot say what a field is for, you probably do not need it.",
        "Do not make it too long at first. Start with the fields below. You can add emotion notes, market type and screenshot links as you grow."
      ],
      v: { table: { head: ["Field", "Why it exists"], rows: [["Date and symbol", "To find the trade later"], ["Setup name", "To group trades and compare setups"], ["Market and sector condition", "To see if the setup works in some conditions only"], ["Entry, stop, target", "The plan, written before the trade"], ["Quantity and risk in ₹", "To calculate R correctly"], ["Exit and costs", "The real result"], ["Net R", "One fair measure for every trade"], ["Rule broken? (Yes/No)", "Separates bad luck from bad process"], ["Screenshot and note", "A picture of what you saw, and the lesson"]] }, cap: "Hypothetical Example — a starter journal." }
    },
    {
      h: "A worked row",
      p: [
        "Here is one trade, step by step. XYZ Ltd., entry ₹640, stop ₹610, 133 shares, exit ₹700, costs ₹300. The plan is written first.",
        "Initial risk = (₹640 − ₹610) × 133 = ₹3,990. Gross result = (₹700 − ₹640) × 133 = ₹7,980. Net result = ₹7,980 − ₹300 = ₹7,680. Net R = ₹7,680 ÷ ₹3,990 = +1.92R.",
        "Then add the note: “Setup valid. Entered after confirmation. Exit at planned target. No rule broken.” A stranger could read this row and repeat the trade. That is the test of a good entry."
      ],
      v: { steps: ["Plan: entry ₹640, stop ₹610, quantity 133", "Initial risk = ₹30 × 133 = ₹3,990", "Gross = ₹60 × 133 = ₹7,980, then subtract ₹300 costs = ₹7,680", "Net R = ₹7,680 ÷ ₹3,990 = +1.92R", "Note: rules followed, exit at the planned target"], cap: "Hypothetical Example — one journal row, calculated line by line." }
    },
    {
      h: "The weekly review routine",
      p: [
        "Once a week, spend fifteen minutes with your journal. Count the trades. Add the R. Count rule breaks. Pick the best and worst decision. Choose ONE thing to improve next week.",
        "Here is an example week. Five trades in R: +1.9, −1.0, −0.5, +0.4, −1.1. The total is −0.3R, a small losing week. But four of five trades followed the rules, and the rule break was an early entry. The one improvement: wait for the confirmation candle.",
        "Do not change your strategy after five trades. That is far too few to judge it. Review rule changes only after a larger sample, such as 20 or more trades, and test the new version separately."
      ],
      v: { equity: [1.9, -1, -0.5, 0.4, -1.1], cap: "Example / Synthetic Data — five trades in R. Total −0.3R, but process was 4 of 5 rules followed." }
    }
  ],
  mistakes: [
    "Writing the stop after the trade → Fill the plan before entry. A plan written afterwards is only a story.",
    "Skipping losing trades or skipped setups → Record every trade, including losses and rule breaks.",
    "Writing vague notes like “felt good” → Write the level, the reason and the rule you used.",
    "Changing the strategy after one bad week → Wait for a bigger sample, then test changes separately.",
    "Not reviewing the journal → Spend fifteen minutes every week and choose one improvement."
  ],
  recap: [
    "A journal has a plan half (before) and a result half (after).",
    "Record every trade, including losers and rule breaks.",
    "Measure each trade in net R, after costs.",
    "Review weekly: trades, total R, rule breaks, one improvement.",
    "A losing week with rules followed is still good process."
  ]
};
