window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 71 ================= */
BOOK.days[71] = {
  title: "Fixed Target and Trailing Stop",
  time: "45–60 min",
  learn: [
    "Describe a fixed target exit and a trailing stop exit",
    "Compare the benefits and trade-offs of each",
    "Move a trailing stop under higher swing lows",
    "Choose the exit method BEFORE you enter"
  ],
  why: "Entries get attention, but exits decide the result. A fixed target locks in a planned gain. A trailing stop gives a trend room to run. Each has costs, so you pick one and write it down first.",
  see: { v: { chart: "trade-trailing", lab: false }, cap: "Hypothetical Example — ABC Ltd. A trade rises and the stop moves up in steps. Look at where the red steps sit." },
  ask: {
    q: "What do the three rising red steps show?",
    options: ["A trailing stop moving up under higher swing lows", "Three separate trades", "Three targets"],
    answer: 0,
    explain: "A trailing stop moves only in the direction of profit. Each time price makes a higher swing low, the stop moves to just below it. It never moves down. The trade finally ends when price falls back to the last stop."
  },
  explain: [
    "A **fixed target** exits at a price decided before entry, for example 2R. It is simple and removes guessing.",
    "A **trailing stop** moves up as the trade moves in your favour. It lets a strong trend run, but it gives back some profit when the trend ends.",
    "Fixed targets can leave money on the table in big trends. Trailing stops can exit early in choppy markets. Neither is always better.",
    "Choose the method **before** you buy. Changing it in the middle of a trade is how emotions sneak in."
  ],
  terms: [{ t: "Trailing Stop", d: "A stop that moves up behind price as the trade makes progress, and never moves down." }],
  ex1: {
    title: "Fixed 2R target",
    v: { chart: "trade-plan-long" },
    text: "Hypothetical Example. Entry ₹125, stop ₹118, target ₹139. Risk ₹7, so the target is 2R. When price reaches ₹139 the trader sells and books +2R. The trader does not wonder whether price will go higher. The plan is complete.",
    points: ["✓ Simple and calm", "✓ Gains are locked in", "✕ A big trend may continue without you"]
  },
  ex2: {
    title: "Trailing stop under higher lows",
    v: { chart: "trade-trailing" },
    text: "Hypothetical Example. Entry about ₹120, first stop ₹111 (risk ₹9). As price makes higher swing lows the stop moves up to ₹124, then ₹141. Price finally drops through ₹141 and the trade is closed in profit: +₹21 a share, which is +2.3R. A fixed 2R target (₹138) would have given +2R.",
    points: ["✓ Stop only moves up", "✓ Exit at about +2.3R", "⚠ Some profit given back at the end"]
  },
  bad: {
    title: "A trailing stop that is too tight",
    v: { chart: "stop-arbitrary" },
    text: "Hypothetical Example. The trader trails the stop just 1% under price every day. Normal daily noise hits it. Price dips through the line, the trader is out, and the uptrend continues without them. A trail needs room: place it under real swing lows or a multiple of ATR, not a hair below price.",
    points: ["✕ Stop inside daily noise", "✕ Exits a good trend early", "✓ Trail under swing lows"]
  },
  failed: {
    title: "Neither method saved this trade",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Entry ₹121, stop ₹116. Price never made progress. It fell back through resistance and the initial stop was hit. The target and the trail were never needed. The loss was −1R. Exit methods only matter after a trade starts working.",
    points: ["✓ Valid setup, normal loss", "✓ −1R as planned", "✓ Exit method was written but not needed"]
  },
  challenge: {
    v: { chart: "trade-trailing", ans: true },
    q: "Reveal the chart's red steps in your head first: after the first big rise, where would you move the stop? Then check the answer to see how the stop moves under higher swing lows.",
    steps: ["Find each higher swing low.", "Move the stop to just below it.", "Never move the stop down."],
    answer: "The stop steps up three times: about ₹111 under the first swing low, about ₹124 under the next higher low, and about ₹141 under the last higher low. Each move happens only after a new higher low forms. The trade ends when price falls back to the last stop, locking in a profit."
  },
  practice: {
    task: "Entry ₹200, stop ₹190. (a) Fixed target at 2R: what is the price? (b) Price rises to ₹230. You trail the stop to ₹212 and price then falls to the stop. What is the result in R? (c) Which exit gave the better result here? Name one market where the opposite would be true.",
    steps: ["Risk per share = entry − stop", "2R target = entry + 2 × risk", "R of trailing exit = (exit − entry) ÷ risk"],
    answer: "(a) Risk is ₹10, so the 2R target is ₹220. (b) Exit at ₹212 gives ₹12 ÷ ₹10 = +1.2R. (c) In this case the fixed target did better (+2R vs +1.2R) because price reversed. In a long, strong trend that climbs far above ₹230 the trailing stop would usually win, because a fixed target would stop you out early."
  },
  quiz: [
    { q: "A trailing stop moves…", options: ["Up and down with price", "Only in the direction of profit", "Only after the target is hit"], answer: 1, explain: "A trailing stop only ratchets up for a long trade. It never moves back down." },
    { q: "Which method can leave profit on the table in a big trend?", options: ["Fixed target", "Trailing stop", "Neither"], answer: 0, explain: "A fixed target exits at a set price, even if price keeps rising." },
    { q: "When should you choose the exit method?", options: ["After entry", "Before entry", "When the trade is losing"], answer: 1, explain: "Choose before entry to avoid emotional changes mid-trade." },
    { q: "Why is a trail a hair under price a bad idea?", options: ["Daily noise will hit it", "It is illegal", "It lowers volume"], answer: 0, explain: "Normal movement can hit a very tight trail and end good trades early." }
  ],
  rule: "Pick the exit method before you buy, and never move a stop against the trade."
};

/* ================= DAY 72 ================= */
BOOK.days[72] = {
  title: "Partial Exit and Breakeven Stop",
  time: "45–60 min",
  learn: [
    "Explain a partial exit and a breakeven stop",
    "See how they reduce risk and also reduce potential gain",
    "Work out the result of each scenario in ₹ and R",
    "Decide the rule before entry, not after"
  ],
  why: "Many traders like to sell half and move the stop to breakeven because it feels safe. It can help, but it can also cut the best trades short. You need to see the trade-off in numbers.",
  see: { v: { chart: "trade-partial", lab: false }, cap: "Hypothetical Example — ABC Ltd. Look at the lines after entry. One level is where half is sold. Another is where the stop moves." },
  ask: {
    q: "What does the stop at breakeven mean?",
    options: ["Exiting at the entry price, so the rest of the trade cannot lose money (before costs)", "Doubling the position", "Removing the stop"],
    answer: 0,
    explain: "A breakeven stop sits at the entry price. If price comes back, the trade is closed with about zero loss (ignoring costs and gaps). The risk on the rest of the position is removed."
  },
  explain: [
    "A **partial exit** sells part of the position, for example half, when the trade reaches a target such as +1R.",
    "A **breakeven stop** moves the stop to the entry price after the trade has made progress.",
    "Together they lock in some profit and remove risk. The price you pay is a smaller gain on big winners, and more exits on normal pullbacks.",
    "There is no free lunch. Write the rule before the trade, and test it in your backtest."
  ],
  terms: [{ t: "Breakeven Stop", d: "A stop moved to the entry price so the trade cannot lose money (ignoring costs and gaps)." }],
  ex1: {
    title: "Sell half at +1R, stop to breakeven",
    v: { chart: "trade-partial" },
    text: "Hypothetical Example. Entry ₹120, stop ₹112, risk ₹8 a share. With 100 shares the planned loss is ₹800. At ₹128 (+1R) the trader sells 50 shares for +₹400 and moves the stop on the other 50 shares to ₹120. The rest runs to ₹140 for +₹1,000. Total ₹1,400, which is +1.75R.",
    points: ["₹400 locked in at +1R", "Stop on remainder at ₹120", "Final +1.75R"]
  },
  ex2: {
    title: "Three price paths, two management styles",
    v: { table: { head: ["What price does", "No management (full stop ₹112, target ₹140)", "Partial + breakeven stop"], rows: [["1. Rises straight to ₹140", "+2.5R (₹2,000)", "+1.75R (₹1,400)"], ["2. Hits ₹128, then falls through ₹120 and ₹112", "−1R (−₹800)", "+0.5R (₹400)"], ["3. Hits ₹128, dips to ₹119, then rises to ₹140", "+2.5R (₹2,000)", "+0.5R (₹400)"]] }, cap: "Example / Synthetic Data — 100 shares, risk ₹800, before costs." },
    text: "Example / Synthetic Data. In path 2 the partial and breakeven plan turns a −1R loss into +0.5R. In paths 1 and 3 it gives up gains: +1.75R or +0.5R instead of +2.5R. The method trades some upside for a smoother ride. Whether that is worth it depends on your system. Backtest it.",
    points: ["Path 2: helps (+1.5R better)", "Path 1: costs 0.75R", "Path 3: costs 2.0R"]
  },
  bad: {
    title: "Moving to breakeven too early",
    v: { chart: "pullback-healthy" },
    text: "Hypothetical Example. The trader moves the stop to breakeven as soon as the trade is up 0.3R. A normal low-volume pullback in this healthy uptrend takes price back to the entry. The breakeven stop is hit, the trader is out at zero, and then the uptrend resumes without them. The stop should be placed with room for normal pullbacks.",
    points: ["✕ Stop moved before the trade had room", "✕ Exit at zero, then trend resumed", "✓ Wait for a meaningful move or a new higher low"]
  },
  failed: {
    title: "A valid trade that never worked",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Entry ₹121, stop ₹116. Price never reached +1R, so the partial exit never triggered. The initial stop was hit for −1R. Management rules for winners do not help a trade that does not work, and that is normal.",
    points: ["✓ Partial rule not triggered", "✓ Loss −1R, accepted", "✓ Journal: setup valid, trade lost"]
  },
  challenge: {
    v: { chart: "trade-partial", ans: true },
    q: "With 200 shares and the plan from the chart (entry ₹120, stop ₹112, sell half at +1R, then stop to breakeven): (a) Where is the partial exit? (b) Where is the new stop? (c) What is the smallest result for the whole trade once the stop is at breakeven?",
    steps: ["Risk per share = 120 − 112", "+1R price = entry + risk", "Partial profit = shares sold × risk"],
    answer: "(a) +1R is ₹128 (₹120 + ₹8). Sell 100 shares there. (b) The new stop on the remaining 100 shares is ₹120, the entry price. (c) The partial exit made 100 × ₹8 = ₹800. The rest can lose nothing (before costs and gaps). So the smallest result is +₹800. Total initial risk was 200 × ₹8 = ₹1,600, so the floor is +0.5R."
  },
  practice: {
    task: "Entry ₹300, stop ₹285, quantity 100. Plan: sell half at +1R, then stop to breakeven, remaining half targets ₹345. Compute the result in ₹ and R if (a) price runs to ₹345; (b) price hits +1R then returns to entry. Compare with doing nothing (full stop at ₹285, target ₹345) in each case.",
    steps: ["Initial risk = 100 × ₹15", "+1R price = ₹315", "Partial profit = 50 × ₹15"],
    answer: "Initial risk = ₹1,500. (a) Partial: 50 × ₹15 = ₹750. Rest: 50 × (₹345 − ₹300) = ₹2,250. Total ₹3,000 = +2R. Doing nothing: 100 × ₹45 = ₹4,500 = +3R. (b) Partial ₹750 + rest ₹0 = ₹750 = +0.5R. Doing nothing: the stop at ₹285 is hit for −₹1,500 = −1R. The method gave up 1R in case (a) and saved 1.5R in case (b)."
  },
  quiz: [
    { q: "What does a partial exit do?", options: ["Sells part of the position at a target", "Removes the stop", "Doubles the position"], answer: 0, explain: "It locks in some profit by selling part of the position." },
    { q: "A downside of moving to breakeven too early is…", options: ["It is expensive", "Normal pullbacks can stop you out", "It raises costs to zero"], answer: 1, explain: "Pullbacks often return near entry. A breakeven stop placed too soon turns good trades into zero trades." },
    { q: "Entry ₹100, stop ₹90, sell half at +1R. At what price?", options: ["₹105", "₹110", "₹120"], answer: 1, explain: "Risk is ₹10, so +1R is ₹110." },
    { q: "Does a breakeven stop remove gap risk?", options: ["Yes completely", "No, a gap can open below it", "Only on Mondays"], answer: 1, explain: "If the stock gaps below the breakeven price the exit happens at the worse open." }
  ],
  rule: "Partial exits and breakeven stops trade upside for comfort. Test them first."
};

/* ================= DAY 73 ================= */
BOOK.days[73] = {
  title: "FOMO and Overtrading",
  time: "45–60 min",
  learn: [
    "Recognise FOMO (fear of missing out) in a real scenario",
    "See why a late entry has a bad stop distance",
    "Measure what overtrading costs in R",
    "Write a simple anti-FOMO rule"
  ],
  why: "Most beginners do not lose because their method is bad. They lose because they chase moves they missed and trade too often. Costs and emotions quietly eat the account.",
  see: { v: { chart: "fomo-chase", lab: false }, cap: "Hypothetical Example — ABC Ltd. A big vertical move. Notice how fast price rises, then what happens next." },
  ask: {
    q: "Price jumped about 33% in eight days. A beginner thinks 'I will miss everything.' What is the best response?",
    options: ["Buy now at any price", "Wait for a pullback or a new valid setup", "Buy double to catch up"],
    answer: 1,
    explain: "A vertical move already happened. A late entry has a long distance back to a sensible stop. Waiting for a pullback or the next valid setup keeps risk small. There is always another trade."
  },
  explain: [
    "**FOMO** is the fear of missing out. It makes you buy because price is rising, not because your rules say so.",
    "The danger is the **stop distance**. After a huge run the nearest structure is far below. Risk per share becomes large, so your quantity must be small, or the loss is big.",
    "**Overtrading** means taking too many trades, often low-quality. Every trade costs brokerage, taxes and slippage.",
    "Fix both with rules: a watchlist written before the market opens, a maximum number of new trades a day, and no chasing entries."
  ],
  terms: [{ t: "FOMO", d: "Fear of missing out: buying because price is moving, not because your rules allow it." }],
  ex1: {
    title: "The chased entry",
    v: { chart: "fomo-chase" },
    text: "Hypothetical Example. ABC Ltd. rises from about ₹101 to about ₹134 in eight days. A trader buys at ₹134 because 'everyone is talking about it.' The last structure is near ₹101, so a structural stop is ₹33 away. With ₹5,000 risk that is only 151 shares, and a 2R target would need ₹200 (about +49%). A pullback follows and the trade goes red immediately.",
    points: ["✕ Entry far from structure", "✕ Risk per share ₹33", "✕ 2R target needs about +49%"]
  },
  ex2: {
    title: "What overtrading costs",
    v: { table: { head: ["Style", "Trades per month", "Costs at ₹300 each", "In R (risk ₹5,000)"], rows: [["Selective: only A-grade setups", "6", "₹1,800", "0.36R"], ["Overtrading: anything that moves", "20", "₹6,000", "1.20R"]] }, cap: "Example / Synthetic Data — assumed ₹300 of brokerage, taxes and slippage per trade." },
    text: "Example / Synthetic Data. The overtrader pays 1.2R every month before taking a single loss. The selective trader pays 0.36R. If the extra trades are lower quality, the system loses even faster. More trades are not more profit.",
    points: ["20 trades: 1.2R of costs", "6 trades: 0.36R of costs", "Quality beats quantity"]
  },
  bad: {
    title: "Four common FOMO triggers",
    v: { cards: [{ t: "A friend's profit", d: "'He made 15% in a week. I will buy the same stock.'", k: "r" }, { t: "A social media tip", d: "A stranger's target price. Not your plan.", k: "r" }, { t: "A stock not on your list", d: "Impulse buying a name you never studied.", k: "a" }, { t: "A big green candle", d: "Buying after a big move because it looks exciting.", k: "a" }], cap: "If the trigger is not in your written rules, do not trade." },
    text: "Hypothetical Example. A beginner sees a stock up 12% in a day on a message group. There is no setup, no stop, no plan. He buys 500 shares 'to be safe' and ends up deciding the stop only after the price drops. This is a gamble, not a swing trade.",
    points: ["✕ No setup", "✕ No stop before entry", "✕ Decision made by excitement"]
  },
  failed: {
    title: "A planned trade that lost, with no extra trading after",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The trader took a valid breakout with entry ₹121 and stop ₹116. The stop was hit for −1R. After the loss the urge to 'win it back' appeared. The trader looked at the rule: maximum 2 new trades a day, only watchlist stocks. They closed the screen. Discipline after a loss is part of the system.",
    points: ["✓ Loss accepted", "✓ No impulsive trade", "✓ Rules limit damage"]
  },
  challenge: {
    v: { chart: "fomo-chase", ans: true },
    q: "Mark the point where FOMO would tempt a buyer, and explain in one sentence why it is a poor entry.",
    steps: ["Find the vertical move.", "Find where beginners would buy.", "Where is the nearest structure for a stop?"],
    answer: "FOMO tempts at the top of the vertical move (the 'chased entry'). It is a poor entry because the nearest structure and stop are far below, so risk per share is large and price often pulls back after such a spike. The better choices are to skip, or wait for a pullback and a fresh setup."
  },
  practice: {
    task: "Write your own anti-FOMO and anti-overtrading rules. Include: (1) a rule about which stocks you may trade, (2) a rule about the maximum number of new trades per day or week, (3) a rule about how far above a breakout level you may buy.",
    steps: ["Write 3 short rules", "Put them where you can see them", "Add them to your journal"],
    answer: "Model answer (educational example): (1) I trade only stocks on my written watchlist, prepared before the market opens. (2) Maximum 2 new trades a day and 6 a week. (3) I do not buy more than one ATR above the breakout level; if price is already beyond that, I skip it. (4) After a loss I wait at least 30 minutes and review the plan before any new trade."
  },
  quiz: [
    { q: "What does FOMO stand for?", options: ["Fear Of Missing Out", "Fund Of Market Orders", "Fast Order Management Option"], answer: 0, explain: "Fear of missing out: the pressure to buy because price is moving." },
    { q: "Why is a late entry after a vertical move risky?", options: ["The stop is far away from the entry", "Volume is zero", "Brokers charge double"], answer: 0, explain: "Structure is far below, so risk per share is large and pullbacks are common." },
    { q: "20 trades at ₹300 each with ₹5,000 risk costs about…", options: ["0.36R", "1.2R", "12R"], answer: 1, explain: "₹6,000 ÷ ₹5,000 = 1.2R." },
    { q: "What is a good rule against overtrading?", options: ["Trade every move", "Limit new trades per day and trade only the watchlist", "Double size after a loss"], answer: 1, explain: "A trade limit and a written watchlist protect you from impulse trades." }
  ],
  rule: "If it is not on my list and not in my rules, I do not trade it."
};

/* ================= DAY 74 ================= */
BOOK.days[74] = {
  title: "Revenge Trading and Biases",
  time: "45–60 min",
  learn: [
    "Recognise revenge trading after a loss",
    "Name four common biases: loss aversion, anchoring, confirmation and recency",
    "See how one revenge spiral damages the account",
    "Write simple if-then rules to protect yourself"
  ],
  why: "After a loss, your brain wants to fix it right now. That feeling is strong and dangerous. Knowing the common mind traps helps you spot them before they spot your account.",
  see: { v: { equity: [1.5, -1, -2, -3, 1, -1] }, cap: "Example / Synthetic Data — six trades in R. Notice how the losses suddenly get bigger after the first loss." },
  ask: {
    q: "After a −1R loss, the trader doubled the position on the next trade, then tripled it. Why did the losses get bigger?",
    options: ["Position size was raised to win it back", "The market became harder", "The stops were tighter"],
    answer: 0,
    explain: "This is revenge trading. After a loss the trader raised size to recover quickly. The next trades lost −2R and −3R. Emotion replaced the plan."
  },
  explain: [
    "**Revenge trading** means trading to get even after a loss. It usually means bigger size, lower quality and no plan.",
    "**Loss aversion**: a loss hurts more than an equal gain feels good. So people hold losers too long and sell winners too early.",
    "**Anchoring**: staying stuck on a number, like your purchase price or an old high. The market does not care what you paid.",
    "**Confirmation bias**: only seeing news and charts that agree with your trade. **Recency bias**: expecting the next trades to look like the last few."
  ],
  terms: [
    { t: "Loss Aversion", d: "The tendency to feel losses more strongly than equal gains." },
    { t: "Anchoring", d: "Holding on to one number, like a buy price, even when it no longer matters." }
  ],
  ex1: {
    title: "Confirmation bias on a chart",
    v: { chart: "dow-reversal" },
    text: "Hypothetical Example. The trader owns this stock and says, 'It is still an uptrend.' But the last high is lower than the one before, and then price breaks the last higher low. A calm reader sees the warning. A biased reader ignores it because they want the trade to work.",
    points: ["▼ Lower high", "▼ Last higher low broken", "✕ Bias ignores the evidence"]
  },
  ex2: {
    title: "Four biases, four defences",
    v: { cards: [{ t: "Loss aversion", d: "Defence: stop decided before entry; follow it.", k: "b" }, { t: "Anchoring", d: "Defence: ask 'Would I buy this today at this price?'", k: "b" }, { t: "Confirmation bias", d: "Defence: write one reason the trade could fail.", k: "b" }, { t: "Recency bias", d: "Defence: judge by 100 trades, not the last 3.", k: "b" }], cap: "Simple habits that cut each bias." },
    text: "Hypothetical Example. A trader bought ABC Ltd. at ₹500 and it now trades at ₹430. 'I will sell when it gets back to ₹500' is anchoring. The question to ask is: 'If I had no position, would I buy ABC at ₹430 with this chart?' If the answer is no, the position should be judged on the chart, not the old price.",
    points: ["Question: would I buy it today?", "Write one failure reason", "Judge by many trades"]
  },
  bad: {
    title: "The revenge spiral",
    v: { equity: [1.5, -1, -2, -3, 1, -1], cap: "Example / Synthetic Data — normal risk is 1R. After the first loss the trader risks 2R, then 3R. Total −4.5R." },
    text: "Example / Synthetic Data. Trade 1 wins +1.5R. Trade 2 loses −1R (a normal planned loss). Then the trader tries to win it back: trade 3 risks 2R and loses −2R. Trade 4 risks 3R and loses −3R. Back to normal size, trade 5 wins +1R and trade 6 loses −1R. Total = −4.5R. Following the plan, the same six trades would have been much closer to flat.",
    points: ["✕ Size raised after a loss", "✕ −5R from two revenge trades", "✓ Fix: fixed risk per trade"]
  },
  failed: {
    title: "A good trade, a normal loss, no revenge",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. Entry ₹121, stop ₹116, the stop was hit for −1R. The trader wrote: 'Valid setup. Normal loss.' Then followed the rule: no new trade for 30 minutes and no bigger size on the next one. That pause is the cure for revenge trading.",
    points: ["✓ −1R, no more", "✓ Cooling-off rule", "✓ Next trade at normal size"]
  },
  challenge: {
    v: { cards: [{ t: "Case 1", d: "'I bought at ₹800. I will not sell until it is back to ₹800.'", k: "a" }, { t: "Case 2", d: "'My last 3 trades won, so the next one will win too. Let me double up.'", k: "a" }, { t: "Case 3", d: "'I lost ₹6,000 this morning. Let me trade 3 times the size to recover.'", k: "a" }, { t: "Case 4", d: "'Everything I read says this stock is going up. I will ignore the lower high on the chart.'", k: "a" }], cap: "Which bias or behaviour is each trader showing?" },
    q: "Name the bias or behaviour in each case.",
    steps: ["Case 1: what number are they stuck on?", "Case 2: what are they assuming about the future?", "Case 3: what are they trying to do after a loss?", "Case 4: what evidence are they ignoring?"],
    answer: "Case 1: Anchoring (stuck on the buy price). Case 2: Recency bias (expecting the last few trades to repeat). Case 3: Revenge trading (raising size to win it back). Case 4: Confirmation bias (only listening to what agrees with the trade). Defences: judge the chart, not the buy price; judge results over many trades; keep fixed risk; write down one reason you could be wrong."
  },
  practice: {
    task: "Write three if-then rules to protect yourself from revenge trading and one bias you struggle with. Example format: 'If I lose two trades in a row, then I stop for the day.'",
    steps: ["Rule for a loss", "Rule for a losing streak", "Rule for size", "One bias-fighting habit"],
    answer: "Model answer (educational example): (1) If a trade hits its stop, then I wait 30 minutes and write the journal entry before looking for another setup. (2) If I lose two trades in a row in one day, then I stop trading for that day. (3) If I want to increase size after a loss, then the answer is no: risk stays at my fixed percentage. (4) Before every trade I write one reason it could fail, to reduce confirmation bias."
  },
  quiz: [
    { q: "What is revenge trading?", options: ["Trading to get even after a loss, often with bigger size", "Selling after a profit", "Following a trend"], answer: 0, explain: "It is trading driven by the wish to recover a loss quickly." },
    { q: "'I will sell when it gets back to my buy price.' Which bias?", options: ["Anchoring", "Recency", "Confirmation"], answer: 0, explain: "The trader is stuck on one number, the buy price, which the market does not care about." },
    { q: "Which habit helps against confirmation bias?", options: ["Write one reason the trade could fail", "Read only bullish news", "Trade bigger"], answer: 0, explain: "Looking for disconfirming evidence balances the pull of wishful thinking." },
    { q: "A good defence after a loss is…", options: ["A cooling-off rule and fixed risk", "Doubling size", "Skipping the journal"], answer: 0, explain: "A pause and unchanged risk stop the spiral before it starts." }
  ],
  rule: "After a loss: pause, journal, and keep the same size."
};

/* ================= DAY 75 ================= */
BOOK.days[75] = {
  title: "Trading Journal",
  time: "60–75 min",
  learn: [
    "List the fields of a complete trade journal",
    "Fill in a journal row with entry, stop, quantity, exit, costs and R",
    "Run a simple weekly review",
    "Record rule violations honestly"
  ],
  why: "A journal turns experience into learning. Without one you remember the exciting trades and forget the lessons. With one you can see which rules work, which mistakes repeat and whether your results are improving.",
  see: { v: { flow: ["Plan the trade", "Take the trade", "Record in the journal", "Weekly review", "Improve ONE thing"], cap: "The journal loop." }, cap: "Hypothetical Example — the journal loop: plan, trade, record, review, improve." },
  ask: {
    q: "When should the stop and quantity be written in the journal?",
    options: ["Before entering the trade", "After the trade ends", "Only when the trade wins"],
    answer: 0,
    explain: "The plan is written before entry: setup, entry, stop, target, quantity. The result and notes are added after the trade ends. A plan written afterwards is only a story."
  },
  explain: [
    "A good journal has two parts: the **plan** (before the trade) and the **result** (after).",
    "Record every trade, including losers, skipped trades and rule violations. A missing losing trade makes your results look better than they are.",
    "Write results in **R** and in rupees, and include costs. Add a screenshot of the chart before entry and after exit.",
    "Once a week, review: how many trades, win rate, total R, rule violations, and ONE thing to improve."
  ],
  terms: [{ t: "Journal", d: "A written record of every trade: the plan, the result and the lesson." }],
  ex1: {
    title: "A filled journal (three hypothetical trades)",
    v: { table: { head: ["Trade", "Setup", "Entry", "Stop", "Qty", "Exit", "Gross ₹", "Costs", "Net ₹", "Net R", "Rule broken?"], rows: [["ABC Ltd.", "20 EMA pullback", "125", "118", "714", "139", "+9,996", "400", "+9,596", "+1.92R", "No"], ["XYZ Ltd.", "Breakout", "500", "485", "333", "485", "−4,995", "350", "−5,345", "−1.07R", "No"], ["PQR Ltd.", "Pullback", "800", "770", "166", "788", "−1,992", "300", "−2,292", "−0.46R", "Yes: entered before confirmation"]] }, cap: "Example / Synthetic Data — planned risk about ₹5,000 per trade." },
    text: "Example / Synthetic Data. Each row has the plan numbers and the result. R is net result ÷ planned risk. Trade 3 lost less than −1R, but the note says the entry was early: a rule violation, even though the loss was small. Violations matter because they show process errors.",
    points: ["Trade 1: +1.92R after costs", "Trade 2: −1.07R (costs push past −1R)", "Trade 3: −0.46R but a rule was broken"]
  },
  ex2: {
    title: "Weekly review of those three trades",
    v: { table: { head: ["Item", "Result"], rows: [["Trades", "3"], ["Winners / Losers", "1 / 2"], ["Total net R", "+0.39R"], ["Rule violations", "1 (early entry on PQR)"], ["What went well", "Followed stop and size rules"], ["What to improve", "Wait for the confirmation candle"], ["Rule change?", "No. One week is too small a sample."]] }, cap: "Example / Synthetic Data" },
    text: "Example / Synthetic Data. Net R = 1.92 − 1.07 − 0.46 = +0.39R. The trader notices one rule violation and picks ONE improvement for next week. The trader does not change the strategy after three trades. A sample that small proves nothing.",
    points: ["✓ One improvement only", "✓ No rule changes on 3 trades", "✓ Violation tracked"]
  },
  bad: {
    title: "A journal that teaches nothing",
    v: { table: { head: ["Date", "Symbol", "Setup", "Entry", "Stop", "Exit", "Notes"], rows: [["Tue", "ABC", "looked good", "300", "", "310", "felt right"]] }, cap: "Hypothetical Example — what is missing?" },
    text: "Hypothetical Example. No stop, no quantity, no risk, no R, no costs, no screenshot, no rule check. 'Looked good' and 'felt right' are not setups. This entry cannot be tested or learned from. A journal row must let a stranger understand and repeat the trade.",
    points: ["✕ No stop, so no R", "✕ Vague setup", "✕ No lesson"]
  },
  failed: {
    title: "A journal note on a normal loss",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, stop hit. Journal: 'Setup valid, all rules followed, normal loss −1R. No change needed.' The trader also saved the before-and-after screenshots. A loss that follows the rules is not a mistake. Marking it as such stops the urge to change a good plan.",
    points: ["✓ −1R recorded", "✓ 'Rules followed' noted", "✓ Screenshots saved"]
  },
  challenge: {
    v: { table: { head: ["Field", "Journal entry"], rows: [["Date", "Wed"], ["Symbol", "XYZ"], ["Setup", "Breakout?"], ["Entry", "₹250"], ["Stop", "(blank)"], ["Quantity", "400"], ["Exit", "₹238"], ["Notes", "Got scared and sold. Should have held."]] }, cap: "Hypothetical Example" },
    q: "List what is missing or wrong in this journal row, and give a better note for the 'Notes' field.",
    steps: ["Is the setup clear?", "Can you calculate R?", "Is there a rule check and screenshot?"],
    answer: "Missing or weak: the setup is vague ('Breakout?' with no level or volume rule), the stop is blank so R and risk cannot be calculated, there is no target, no costs, no screenshot and no rule-violation check. The exit looks like an emotional decision, not a rule. A better note: 'Setup: close above ₹246 resistance. Planned stop ₹240, risk ₹10 a share. Sold at ₹238 below the stop without a plan. Rule violation: no stop written before entry. Fix: write the stop first, always.'"
  },
  practice: {
    task: "Create your own journal in a spreadsheet. Include a plan section, a result section and a weekly review tab. List at least 15 columns. Then fill one hypothetical trade row.",
    steps: ["Plan columns", "Result columns", "Rule check", "Weekly review tab"],
    answer: "A good set of columns: Trade ID, Date, Symbol, Strategy and version, Market condition, Sector condition, Setup valid (Y/N), Entry, Stop, Target, Risk per share, Quantity, Risk in ₹, Exit, Gross P&L, Costs, Net P&L, Result in R, Holding days, Rule violation (Y/N), Screenshot link, Notes/lesson. Weekly tab: trades, win rate, total R, average winner and loser in R, violations, best habit, one improvement."
  },
  quiz: [
    { q: "Which part of a journal is written BEFORE the trade?", options: ["The plan: setup, entry, stop, target, quantity", "The result", "The lesson"], answer: 0, explain: "The plan comes first. Results and notes are added afterwards." },
    { q: "Should losing trades be recorded?", options: ["Yes, all of them", "Only the big ones", "Never"], answer: 0, explain: "Missing trades make results look better than they are and hide the lessons." },
    { q: "Net R is…", options: ["Net result ÷ planned risk", "Gross result ÷ quantity", "Costs ÷ entry"], answer: 0, explain: "Net R includes costs and compares the result with the initial risk." },
    { q: "After one week with 3 trades, you should…", options: ["Change the whole strategy", "Pick one improvement and keep testing", "Stop journaling"], answer: 1, explain: "Three trades are too few to judge a strategy. Improve one habit and keep recording." }
  ],
  rule: "If it is not in the journal, it did not happen, and I cannot learn from it."
};
