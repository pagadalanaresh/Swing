window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ================= DAY 66 ================= */
BOOK.days[66] = {
  title: "Position-Sizing Practice",
  time: "60–90 min",
  learn: [
    "Calculate quantity quickly and correctly, again and again",
    "Round down and check position value against capital",
    "Work backwards from a quantity to the risk you actually take",
    "Include costs and gaps when you check a plan"
  ],
  why: "Position sizing is a skill. You build it like a muscle: many short exercises until the four steps feel automatic. The more you practise now, the fewer mistakes you make with real money.",
  see: { v: { steps: ["1. Accepted risk = capital × risk %", "2. Risk per share = entry − stop", "3. Quantity = accepted risk ÷ risk per share (round DOWN)", "4. Position value = quantity × entry. Is it within your capital?"], cap: "The four-step method. Use it for every exercise today." }, cap: "Hypothetical Example — keep this four-step method in front of you while you practise." },
  ask: {
    q: "Capital ₹2,00,000, risk 1%, entry ₹250, stop ₹240. How many shares?",
    options: ["100", "200", "400"],
    answer: 1,
    explain: "Accepted risk = ₹2,000. Risk per share = ₹10. Quantity = ₹2,000 ÷ ₹10 = 200 shares. Position value = 200 × ₹250 = ₹50,000, well inside the capital."
  },
  explain: [
    "Today is for practice. The method does not change: risk first, then quantity.",
    "Always **round down**. If the formula gives 166.67 shares, buy 166. Rounding up means you risk more than planned.",
    "Always check the **position value**. If quantity × entry is bigger than your capital, the plan does not fit your account.",
    "You can also work **backwards**: given a quantity, the real risk is quantity × (entry − stop)."
  ],
  ex1: {
    title: "A full worked row, step by step",
    v: { table: { head: ["Step", "Calculation", "Result"], rows: [["Capital", "₹10,00,000", ""], ["Accepted risk (1%)", "₹10,00,000 × 1%", "₹10,000"], ["Entry / Stop", "₹1,800 / ₹1,740", "Risk per share ₹60"], ["Quantity", "₹10,000 ÷ ₹60 = 166.67", "166 shares (rounded down)"], ["Position value", "166 × ₹1,800", "₹2,98,800"], ["Loss if stopped", "166 × ₹60", "₹9,960 (inside ₹10,000)"]] }, cap: "Hypothetical Example — XYZ Ltd." },
    text: "Hypothetical Example. Rounding down gives 166 shares, so the planned loss is ₹9,960, which is below the ₹10,000 limit. If you rounded up to 167, the loss would be ₹10,020, a little over your limit.",
    points: ["✓ Round down", "✓ Check loss ≤ limit", "✓ Position value ₹2,98,800 is within capital"]
  },
  ex2: {
    title: "Same entry, different stops",
    v: { table: { head: ["Stock", "Entry", "Stop", "Risk/share", "Risk budget", "Quantity"], rows: [["A (calm)", "₹1,000", "₹960", "₹40", "₹6,000", "150"], ["B (volatile)", "₹1,000", "₹880", "₹120", "₹6,000", "50"]] }, cap: "Hypothetical Example — equal rupee risk, unequal quantity." },
    text: "Hypothetical Example. Both stocks cost ₹1,000. Stock B moves more, so its stop is wider (₹120). For the same ₹6,000 risk you buy only 50 shares of B but 150 of A. Equal rupee risk is not equal quantity.",
    points: ["₹6,000 ÷ ₹40 = 150", "₹6,000 ÷ ₹120 = 50", "Volatile stock → smaller position"]
  },
  bad: {
    title: "Five common sizing mistakes",
    v: { cards: [{ t: "Rounding up", d: "Risks slightly more than planned every time.", k: "r" }, { t: "Using entry instead of risk per share", d: "₹5,000 ÷ ₹1,000 gives 5 shares. Wrong divisor.", k: "r" }, { t: "Skipping the capital check", d: "Tight stops can ask for more money than you have.", k: "a" }, { t: "Forgetting costs", d: "Brokerage and slippage add to every loss.", k: "a" }, { t: "Sizing by feeling", d: "'This one looks great, buy more' breaks the system.", k: "r" }], cap: "Check your own work against this list." },
    text: "Hypothetical Example. A trader divides the ₹5,000 risk by the entry price ₹1,000 and buys 5 shares. The planned risk was ₹5,000 but the real risk is only ₹250, so the trade is far too small to matter. The divisor must be the risk per share (₹50), not the entry price.",
    points: ["✕ Wrong divisor", "✕ No capital check", "✓ Follow the four steps every time"]
  },
  failed: {
    title: "A correctly sized trade that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, risk limit ₹5,000, so quantity is 1,000 shares. The stop was hit. The loss was ₹5,000 plus about ₹300 of costs: ₹5,300, or −1.06R. Sizing did its job. The loss was small and planned.",
    points: ["✓ 1,000 shares = ₹5,000 risk", "✓ Costs added about 0.06R", "✓ No emotional reaction needed"]
  },
  challenge: {
    v: { table: { head: ["Item", "Value"], rows: [["Capital", "₹6,00,000"], ["Risk %", "0.5%"], ["Entry", "₹900"], ["Stop", "₹855"], ["Target", "₹990"]] }, cap: "Hypothetical Example — PQR Ltd." },
    q: "Find the quantity, the position value and the reward-to-risk ratio.",
    steps: ["Accepted risk = capital × 0.5%", "Quantity = risk ÷ (entry − stop), round down", "Position value = quantity × entry", "R:R = (target − entry) ÷ (entry − stop)"],
    answer: "Accepted risk = ₹3,000. Risk per share = ₹45. Quantity = ₹3,000 ÷ ₹45 = 66.67, so 66 shares. Position value = 66 × ₹900 = ₹59,400. Reward per share = ₹990 − ₹900 = ₹90, so R:R = ₹90 ÷ ₹45 = 1:2."
  },
  identify: [
    { v: { table: { head: ["Capital", "Risk", "Entry", "Stop"], rows: [["₹5,00,000", "1%", "₹1,000", "₹950"]] } }, q: "How many shares?", options: ["50", "100", "200"], answer: 1, explain: "Risk ₹5,000 ÷ ₹50 = 100 shares." },
    { v: { table: { head: ["Capital", "Risk", "Entry", "Stop"], rows: [["₹5,00,000", "1%", "₹500", "₹480"]] } }, q: "How many shares?", options: ["100", "250", "500"], answer: 1, explain: "Risk ₹5,000 ÷ ₹20 = 250 shares. Position value = 250 × ₹500 = ₹1,25,000." },
    { v: { table: { head: ["Capital", "Risk", "Entry", "Stop"], rows: [["₹10,00,000", "1%", "₹1,800", "₹1,740"]] } }, q: "The formula gives 166.67. What quantity do you use?", options: ["167", "166", "170"], answer: 1, explain: "Always round down so the planned loss stays inside the limit. 166 shares." },
    { v: { table: { head: ["Capital", "Risk", "Entry", "Stop"], rows: [["₹5,00,000", "1%", "₹2,500", "₹2,490"]] } }, q: "The formula says 500 shares (₹12,50,000). What is the right response?", options: ["Buy 500 anyway", "Skip or re-plan with a sensible stop", "Buy 1,000 to be safe"], answer: 1, explain: "Position value is more than the capital, and a ₹10 stop is probably inside the noise. Skip or re-plan." },
    { v: { table: { head: ["Capital", "Risk", "Entry", "Stop"], rows: [["₹4,00,000", "1%", "₹250", "₹235"]] } }, q: "What is the position value?", options: ["₹66,500", "₹1,00,000", "₹6,650"], answer: 0, explain: "Quantity = ₹4,000 ÷ ₹15 = 266. Position value = 266 × ₹250 = ₹66,500." },
    { v: { table: { head: ["Risk budget", "Entry", "Stop"], rows: [["₹6,000", "₹1,000", "₹880"]] } }, q: "How many shares?", options: ["50", "75", "120"], answer: 0, explain: "Risk per share = ₹120. ₹6,000 ÷ ₹120 = 50 shares." },
    { v: { table: { head: ["Risk budget", "Quantity wanted", "Entry"], rows: [["₹5,000", "250", "₹600"]] } }, q: "Where must the stop be?", options: ["₹580", "₹550", "₹595"], answer: 0, explain: "Risk per share = ₹5,000 ÷ 250 = ₹20, so the stop is ₹600 − ₹20 = ₹580." },
    { v: { table: { head: ["Entry", "Stop", "Quantity", "Gap open"], rows: [["₹1,000", "₹950", "100", "₹930"]] } }, q: "The stock gaps open at ₹930. What is the loss in R?", options: ["1R", "1.4R", "2R"], answer: 1, explain: "Planned risk ₹5,000. Gap loss = (₹1,000 − ₹930) × 100 = ₹7,000, which is 1.4R." }
  ],
  practice: {
    task: "Solve all 20 exercises on paper using the four-step method, then open 'Show Answer'. Aim for at least 17 correct. For every miss, find which step went wrong.",
    steps: [
      "1. Capital ₹5,00,000 · risk 1% · entry ₹1,000 · stop ₹950. Quantity and position value?",
      "2. Capital ₹5,00,000 · risk 0.5% · entry ₹1,000 · stop ₹950. Quantity and position value?",
      "3. Capital ₹5,00,000 · risk 1% · entry ₹500 · stop ₹480. Quantity and position value?",
      "4. Capital ₹2,00,000 · risk 1% · entry ₹250 · stop ₹240. Quantity and position value?",
      "5. Capital ₹10,00,000 · risk 1% · entry ₹1,800 · stop ₹1,740. Quantity and position value?",
      "6. Capital ₹3,00,000 · risk 0.5% · entry ₹400 · stop ₹380. Quantity and position value?",
      "7. Capital ₹5,00,000 · risk 1% · entry ₹2,500 · stop ₹2,490. Quantity? Is it affordable?",
      "8. Capital ₹1,00,000 · risk 1% · entry ₹120 · stop ₹114. Quantity and position value?",
      "9. Capital ₹8,00,000 · risk 0.5% · entry ₹3,200 · stop ₹3,120. Quantity and position value?",
      "10. Capital ₹5,00,000 · risk 1% · entry ₹75 · stop ₹72. Quantity and position value?",
      "11. Capital ₹4,00,000 · risk 1% · entry ₹250 · stop ₹235. Quantity and position value?",
      "12. Capital ₹6,00,000 · risk 0.5% · entry ₹900 · stop ₹855. Quantity and position value?",
      "13. Capital ₹2,50,000 · risk 2% · entry ₹600 · stop ₹570. Quantity and position value? (Is 2% wise for a beginner?)",
      "14. Capital ₹5,00,000 · risk 1% · entry ₹1,500 · stop ₹1,425. Quantity and position value?",
      "15. Risk budget ₹6,000 each. Entry ₹1,000. Stock A stop ₹960, Stock B stop ₹880. Quantity of each?",
      "16. You bought 200 shares at ₹500 with a stop at ₹480. Capital ₹5,00,000. What % of capital is at risk?",
      "17. You bought 80 shares at ₹1,250 with a stop at ₹1,190. Capital ₹6,00,000. What % of capital is at risk?",
      "18. Risk budget ₹5,000. You want 250 shares at an entry of ₹600. Where must the stop be?",
      "19. Entry ₹1,000 · stop ₹950 · quantity 100. Round-trip costs ₹150. Total loss if stopped, in ₹ and in R?",
      "20. Entry ₹1,000 · stop ₹950 · quantity 100. The stock gaps and opens at ₹930. Loss in ₹ and in R?"
    ],
    answer: "1. Risk ₹5,000, ₹50/share, 100 shares, ₹1,00,000.\n2. Risk ₹2,500, ₹50/share, 50 shares, ₹50,000.\n3. Risk ₹5,000, ₹20/share, 250 shares, ₹1,25,000.\n4. Risk ₹2,000, ₹10/share, 200 shares, ₹50,000.\n5. Risk ₹10,000, ₹60/share, 166 shares (166.67 rounded down), ₹2,98,800.\n6. Risk ₹1,500, ₹20/share, 75 shares, ₹30,000.\n7. Risk ₹5,000, ₹10/share, formula gives 500 shares = ₹12,50,000, more than the ₹5,00,000 capital. Not affordable. At most 200 shares fit the capital, which would risk only ₹2,000. Skip or find a more sensible stop.\n8. Risk ₹1,000, ₹6/share, 166 shares, ₹19,920.\n9. Risk ₹4,000, ₹80/share, 50 shares, ₹1,60,000.\n10. Risk ₹5,000, ₹3/share, 1,666 shares, ₹1,24,950. (A ₹3 stop is very tight; check it is not inside the noise.)\n11. Risk ₹4,000, ₹15/share, 266 shares, ₹66,500.\n12. Risk ₹3,000, ₹45/share, 66 shares, ₹59,400.\n13. Risk ₹5,000, ₹30/share, 166 shares, ₹99,600. 2% is aggressive for a beginner; a few losses would hurt.\n14. Risk ₹5,000, ₹75/share, 66 shares, ₹99,000.\n15. Stock A: ₹6,000 ÷ ₹40 = 150 shares. Stock B: ₹6,000 ÷ ₹120 = 50 shares.\n16. Risk = 200 × ₹20 = ₹4,000, which is 0.8% of ₹5,00,000.\n17. Risk = 80 × ₹60 = ₹4,800, which is 0.8% of ₹6,00,000.\n18. Risk per share = ₹5,000 ÷ 250 = ₹20, so the stop is ₹580.\n19. Gross loss ₹5,000 + ₹150 costs = ₹5,150, which is 1.03R.\n20. Loss = (₹1,000 − ₹930) × 100 = ₹7,000, which is 1.4R."
  },
  widget: "possize",
  quiz: [
    { q: "Capital ₹1,00,000, risk 1%, entry ₹120, stop ₹114. Quantity?", options: ["166", "167", "1,000"], answer: 0, explain: "Risk ₹1,000 ÷ ₹6 = 166.67. Round down to 166." },
    { q: "What do you divide the accepted risk by?", options: ["Entry price", "Risk per share", "Capital"], answer: 1, explain: "Quantity = accepted risk ÷ risk per share." },
    { q: "If quantity × entry is more than capital, you should…", options: ["Borrow more", "Skip or re-plan", "Remove the stop"], answer: 1, explain: "The position does not fit the account. Fix the plan, do not force it." },
    { q: "You can work backwards: 200 shares, entry ₹500, stop ₹480. Risk is…", options: ["₹4,000", "₹20", "₹10,000"], answer: 0, explain: "Risk = 200 × ₹20 = ₹4,000." }
  ],
  rule: "Round down, check the value, and never size by feel."
};

/* ================= DAY 67 ================= */
BOOK.days[67] = {
  title: "Risk/Reward",
  time: "45–60 min",
  learn: [
    "Calculate risk per share, reward per share and the ratio",
    "Understand 1R, 2R and 3R targets",
    "Use chart levels (structure) to set a target",
    "Find the win rate you need to break even"
  ],
  why: "A trade should pay more than it risks. If you risk ₹50 to make ₹30, you need to be right very often just to break even. Good trades have room to move.",
  see: { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 } }, cap: "Hypothetical Example — ABC Ltd. Entry ₹1,000, stop ₹950, target ₹1,100. Compare the red part with the green part." },
  ask: {
    q: "Compare the risk (down to the stop) with the reward (up to the target). What is the risk/reward ratio?",
    options: ["1 : 1", "1 : 2", "2 : 1"],
    answer: 1,
    explain: "Risk is ₹50 a share. Reward is ₹100 a share. Reward ÷ risk = 2, so the ratio is 1:2. A win would pay twice the risk."
  },
  explain: [
    "**Risk per share** = entry − stop. **Reward per share** = target − entry. **Risk/Reward** = reward ÷ risk.",
    "**R** means one unit of risk. If you risk ₹50 a share, 1R = ₹50. A target ₹100 away is **2R**. A target ₹150 away is **3R**.",
    "Targets can be fixed multiples (1R, 2R, 3R) or **structure-based**: a nearby resistance, a prior high or a measured move.",
    "Break-even win rate before costs = 1 ÷ (1 + reward/risk). At 1:1 you need 50%. At 1:2 you need 33%. At 1:3 you need 25%. Costs push these numbers up."
  ],
  terms: [{ t: "Risk/Reward", d: "The reward per share divided by the risk per share. 1:2 means reward is twice the risk." }],
  ex1: {
    title: "A clean 2R winner",
    v: { chart: "trade-win-2r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, target ₹110. Risk ₹5, reward ₹10, so 1:2. Price reached ₹110, and the trade made +2R. If the risk was ₹5,000, the gross win was ₹10,000.",
    points: ["Risk ₹5 per share", "Reward ₹10 per share", "Result +2R"]
  },
  ex2: {
    title: "Target set by structure",
    v: { chart: "resistance-rejects" },
    text: "Hypothetical Example. A trader plans a long at ₹108 with a stop at ₹103. Risk is ₹5. The chart shows a resistance zone starting near ₹118.5 where price was rejected three times. A sensible target is just under it, at ₹118.5. Reward ₹10.5, so R:R is 1:2.1. The chart supports the target.",
    points: ["✓ Target just below resistance", "✓ R:R about 1:2.1", "✓ Target comes from the chart, not a wish"]
  },
  bad: {
    title: "Risking more than you can win",
    v: { trade: { name: "XYZ Ltd.", entry: 1000, stop: 950, target: 1030 } },
    text: "Hypothetical Example. Entry ₹1,000, stop ₹950 (risk ₹50), target ₹1,030 (reward ₹30). Ratio is 1:0.6. A win pays 0.6R, a loss costs 1R. You would need to win 63% of the time just to break even before costs. This setup is attractive only because the chart looks nice.",
    points: ["✕ Reward is smaller than risk", "✕ Break-even win rate about 63%", "✓ Skip, or wait for a better entry"]
  },
  failed: {
    title: "A 1:2 plan that lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. Entry ₹100, stop ₹95, planned target ₹110 (1:2). Price fell, and the stop was hit for −1R. A good ratio does not make a trade win. It makes the wins bigger than the losses over many trades.",
    points: ["✓ Plan was reasonable", "✓ Loss was −1R", "✓ Ratio matters over many trades"]
  },
  challenge: {
    v: { chart: "trade-plan-long", ans: true },
    q: "A plan says: Entry ₹125, Stop ₹118, Target ₹139. Find the risk, the reward and the R:R. Then reveal the lines on the chart.",
    steps: ["Risk = entry − stop", "Reward = target − entry", "R:R = reward ÷ risk"],
    answer: "Risk = ₹125 − ₹118 = ₹7 per share. Reward = ₹139 − ₹125 = ₹14 per share. R:R = 14 ÷ 7 = 2, so 1:2 (a 2R target). The stop sits under the last swing low, and the lines on the chart show entry, stop and target."
  },
  widget: "rr",
  practice: {
    task: "Use the Risk/Reward Calculator below. Test two plans. Plan A: entry ₹250, stop ₹240, target ₹285. Plan B: entry ₹600, stop ₹570, target ₹640. Which has the better ratio? What win rate does each need to break even (before costs)?",
    steps: ["Enter Plan A", "Enter Plan B", "Compare ratios", "Break-even win rate = 1 ÷ (1 + ratio)"],
    answer: "Plan A: risk ₹10, reward ₹35, ratio 1:3.5, break-even win rate 1 ÷ 4.5 = 22%. Plan B: risk ₹30, reward ₹40, ratio 1:1.33, break-even win rate 1 ÷ 2.33 = 43%. Plan A has the better ratio. Remember that the ratio alone does not decide the trade. The setup must also be valid, and the target must be reachable."
  },
  quiz: [
    { q: "Entry ₹200, stop ₹190, target ₹230. What is the ratio?", options: ["1:2", "1:3", "1:1"], answer: 1, explain: "Risk ₹10, reward ₹30, so 1:3." },
    { q: "What does 2R mean?", options: ["Two shares", "A result equal to twice the initial risk", "A 2% stop"], answer: 1, explain: "R is the initial risk. 2R means the trade made twice that amount." },
    { q: "At 1:2, roughly what win rate breaks even before costs?", options: ["33%", "50%", "80%"], answer: 0, explain: "1 ÷ (1 + 2) = 33%. Costs push this a little higher." },
    { q: "Why can a target be based on chart structure?", options: ["Price often stalls at old resistance", "It makes the ratio look better", "Charts never matter"], answer: 0, explain: "Old resistance often stops advances. A target just below it is more realistic than a random number." },
    { q: "Reward ₹30, risk ₹50. What should you do?", options: ["Take it, the chart looks nice", "Skip, or find a better entry or target", "Double the position"], answer: 1, explain: "Reward is smaller than risk. You would need to win most of the time to break even. Skip or re-plan." }
  ],
  rule: "Take trades where the possible reward clearly beats the risk."
};

/* ================= DAY 68 ================= */
BOOK.days[68] = {
  title: "R-Multiples",
  time: "45–60 min",
  learn: [
    "Measure every trade in R: result ÷ initial risk",
    "Compare trades of different sizes fairly",
    "Add R-multiples to see how a set of trades did",
    "Spot when a loss is bigger than −1R and ask why"
  ],
  why: "Rupees mislead. A ₹6,000 win on a ₹6,000 risk is not better than a ₹2,000 win on a ₹500 risk. R-multiples put every trade on the same scale.",
  see: { v: { equity: [2, -1, 1.5, -0.5, 3, -1] }, cap: "Example / Synthetic Data — six trades in R. Winners push the line up, losers pull it down. Look first." },
  ask: {
    q: "Add up these six trades: +2, −1, +1.5, −0.5, +3, −1. What is the total in R?",
    options: ["+4R", "+6R", "+2R"],
    answer: 0,
    explain: "2 − 1 + 1.5 − 0.5 + 3 − 1 = +4R. Four winners and losers netted +4R. In rupees, with different risks per trade, the total was ₹20,000, but the R view shows the quality of the decisions."
  },
  explain: [
    "**R-multiple** = result ÷ initial risk. Initial risk is the planned loss if the stop is hit (risk per share × quantity).",
    "A trade that risked ₹5,000 and made ₹10,000 is +2R. A trade that lost ₹5,000 is −1R. A trade that lost ₹2,500 on a ₹5,000 risk is −0.5R (maybe you exited early).",
    "Using R lets you compare a ₹1 lakh trade and a ₹20,000 trade fairly. It also makes your journal easier to read.",
    "A loss worse than −1R is a warning. Check for a gap, slippage, a moved stop or a broken rule."
  ],
  terms: [{ t: "R-Multiple", d: "A trade's result divided by the amount risked at entry." }],
  ex1: {
    title: "Six trades measured in R",
    v: { table: { head: ["Trade", "Risk (₹)", "Result (₹)", "R-multiple"], rows: [["1", "5,000", "+10,000", "+2R"], ["2", "5,000", "−5,000", "−1R"], ["3", "3,000", "+4,500", "+1.5R"], ["4", "4,000", "−2,000", "−0.5R"], ["5", "5,000", "+15,000", "+3R"], ["6", "2,500", "−2,500", "−1R"], ["Total", "", "+20,000", "+4R"]] }, cap: "Example / Synthetic Data" },
    text: "Example / Synthetic Data. In rupees the six trades made ₹20,000. In R they made +4R. Trade 4 lost only −0.5R because the trader exited before the stop under the written exit rule. Trade 6 had a smaller risk (₹2,500) but still lost a full −1R.",
    points: ["Total ₹20,000 = +4R", "Best trade +3R", "Worst trade −1R"]
  },
  ex2: {
    title: "Rupees vs R",
    v: { bars: [{ l: "Trade A: +₹6,000", v: 1, t: "+1R (risked ₹6,000)", k: "b" }, { l: "Trade B: +₹2,000", v: 4, t: "+4R (risked ₹500)", k: "g" }], cap: "Example / Synthetic Data — the bigger rupee win was the smaller R win." },
    text: "Example / Synthetic Data. Trade A made ₹6,000 but risked ₹6,000, only +1R. Trade B made ₹2,000 but risked just ₹500, a +4R trade. In rupees A looks better. In R, trade B was the better decision. R separates skill from position size.",
    points: ["A: ₹6,000 ÷ ₹6,000 = 1R", "B: ₹2,000 ÷ ₹500 = 4R", "R shows trade quality"]
  },
  bad: {
    title: "Judging trades only in rupees",
    v: { cards: [{ t: "Big-size win", d: "A large position gives a big rupee win. It may be only +0.5R.", k: "a" }, { t: "Small-size loss", d: "A tiny position gives a small loss. It may be −1R.", k: "a" }, { t: "The mix-up", d: "You think the big trade was the best idea when it was just the biggest bet.", k: "r" }], cap: "Rupees tell you size. R tells you quality." },
    text: "Hypothetical Example. A trader doubles quantity on a 'favourite' stock. It wins ₹12,000 on a ₹10,000 risk (+1.2R). Another normal-size trade wins ₹6,000 on a ₹2,000 risk (+3R). The trader remembers the ₹12,000 and thinks the favourite stock was the better idea. It was not.",
    points: ["✕ Remembering rupees not R", "✕ Rewarding size, not quality", "✓ Log every trade in R"]
  },
  failed: {
    title: "A loss bigger than −1R",
    v: { chart: "gap-risk" },
    text: "Hypothetical Example. Entry ₹120, stop ₹112, risk ₹8 a share. The next day gapped open near ₹106, a loss of about ₹14 a share. That is roughly −1.7R, not −1R. The journal note reads: 'Gap beyond stop. Not a rule break. Consider smaller size around events.'",
    points: ["▼ Loss worse than −1R", "✓ Cause recorded", "✓ Lesson: gaps can exceed the stop"]
  },
  challenge: {
    v: { table: { head: ["Trade", "Risk (₹)", "Result (₹)"], rows: [["1", "4,000", "+8,000"], ["2", "4,000", "−4,000"], ["3", "6,000", "−6,000"], ["4", "2,000", "+5,000"], ["5", "5,000", "−2,500"]] }, cap: "Example / Synthetic Data" },
    q: "Convert each trade to R, then add them up. What is the total R and the total ₹?",
    steps: ["R = result ÷ risk", "Add the five R values", "Add the five rupee results"],
    answer: "Trade 1: +2R. Trade 2: −1R. Trade 3: −1R. Trade 4: +2.5R. Trade 5: −0.5R. Total = +2R. In rupees: 8,000 − 4,000 − 6,000 + 5,000 − 2,500 = +₹500. Notice that the rupee total (+₹500) hides how the trades performed. The R view shows two big winners and three small to normal losers."
  },
  practice: {
    task: "Make a six-row table in your notebook with columns: risk (₹), result (₹), R. Use these results (risk is ₹3,000 for each): +₹6,000, −₹3,000, +₹4,500, −₹3,000, −₹1,500, +₹9,000. Compute each R and the total R.",
    steps: ["Divide each result by ₹3,000", "Sum the R values", "Which trade was the best? Which was less than a full loss?"],
    answer: "R values: +2R, −1R, +1.5R, −1R, −0.5R, +3R. Total = +4R (₹12,000). Best trade: +3R. The −0.5R trade lost less than a full R: perhaps the plan allowed an earlier exit. All numbers are Example / Synthetic Data."
  },
  quiz: [
    { q: "A trade risked ₹4,000 and made ₹6,000. R-multiple?", options: ["+1.5R", "+2R", "+0.5R"], answer: 0, explain: "₹6,000 ÷ ₹4,000 = 1.5R." },
    { q: "Why use R instead of rupees?", options: ["R is a legal requirement", "It compares trades of different sizes fairly", "R is always bigger"], answer: 1, explain: "R shows result relative to the risk taken, so trade quality is comparable." },
    { q: "A stop-out normally gives…", options: ["−1R", "+1R", "−10R"], answer: 0, explain: "If the stop is hit at the planned price, the loss is one R." },
    { q: "A loss of −1.7R is a clue that…", options: ["Nothing was wrong", "A gap, slippage or rule break may have happened", "The target was too far"], answer: 1, explain: "Losses larger than −1R need an explanation. Gaps are one cause. A moved stop is another." }
  ],
  rule: "Measure every trade in R, not rupees."
};

/* ================= DAY 69 ================= */
BOOK.days[69] = {
  title: "Expectancy",
  time: "60–75 min",
  learn: [
    "Calculate expectancy: (win rate × average win) − (loss rate × average loss)",
    "Say what +0.35R per trade means in plain English",
    "See how costs reduce expectancy",
    "Understand that positive expectancy can still produce losing streaks"
  ],
  why: "Expectancy answers one question: if I repeat these exact rules many times, what do I make on average per trade? It is the heartbeat of a trading system.",
  see: { v: { table: { head: ["Trades", "Winners", "Losers", "Average winner", "Average loser"], rows: [["100", "45", "55", "+2R", "−1R"]] }, cap: "Hypothetical Example — results from a tested rule set. Look at the numbers first." }, cap: "Hypothetical Example — look at this table of 100 trades before the formula." },
  ask: {
    q: "Win rate 45%, average win +2R, average loss −1R. Do these rules make money on average per trade?",
    options: ["Yes, about +0.35R per trade", "No, they lose money", "Cannot tell"],
    answer: 0,
    explain: "Expectancy = (0.45 × 2) − (0.55 × 1) = 0.90 − 0.55 = +0.35R per trade. Even though more trades lose than win, the winners are twice as large."
  },
  explain: [
    "**Expectancy** = (win rate × average win in R) − (loss rate × average loss in R).",
    "It is an average. It does not say what the next trade will do. It says what many trades have averaged.",
    "If expectancy is +0.35R and you risk ₹5,000 per trade, the average trade made about ₹1,750 before costs.",
    "Always subtract **costs and slippage**. If costs are 0.1R per trade, +0.35R becomes +0.25R."
  ],
  terms: [{ t: "Expectancy", d: "The average result per trade, in R, from a set of trades." }],
  ex1: {
    title: "A positive expectancy",
    v: { table: { head: ["Item", "Value"], rows: [["Win rate", "45%"], ["Loss rate", "55%"], ["Average win", "+2R"], ["Average loss", "−1R"], ["(0.45 × 2)", "0.90"], ["(0.55 × 1)", "0.55"], ["Expectancy", "+0.35R per trade"], ["With ₹5,000 risk", "about ₹1,750 per trade"], ["After 0.1R costs", "+0.25R (about ₹1,250)"]] }, cap: "Hypothetical Example / Example / Synthetic Data" },
    text: "Hypothetical Example. Over 100 trades the total is 35R, about ₹1,75,000 before costs. After 0.1R of costs per trade the total is 25R, about ₹1,25,000. Expectancy is only useful if it was measured honestly.",
    points: ["✓ Positive before costs", "✓ Still positive after costs", "⚠ Past results do not promise the future"]
  },
  ex2: {
    title: "Two systems, two outcomes",
    v: { table: { head: ["System", "Win rate", "Avg win", "Avg loss", "Expectancy"], rows: [["Breakeven", "40%", "+1.5R", "−1R", "0.4 × 1.5 − 0.6 × 1 = 0.00R"], ["Small edge", "60%", "+0.8R", "−1R", "0.6 × 0.8 − 0.4 × 1 = +0.08R"]] }, cap: "Hypothetical Example" },
    text: "Hypothetical Example. The first system loses six times out of ten but breaks even before costs. The second wins often, but its wins are smaller than its losses, so the edge is tiny, only +0.08R. After costs of 0.1R the second system would be negative. A high win rate does not guarantee a good system.",
    points: ["40% win rate → 0.00R", "60% win rate → +0.08R", "Costs can erase a small edge"]
  },
  bad: {
    title: "Ignoring costs and slippage",
    v: { bars: [{ l: "Expectancy before costs", v: 0.08, t: "+0.08R", k: "g" }, { l: "Costs per trade", v: -0.1, t: "−0.10R", k: "r" }, { l: "After costs", v: -0.02, t: "−0.02R (negative)", k: "r" }], cap: "Hypothetical Example — bar lengths show size. The last result is below zero, so the system loses." },
    text: "Hypothetical Example. A trader tests a 60% win rate system and finds +0.08R per trade. He is happy, but forgets brokerage, taxes and slippage that average 0.1R a trade. The real result is 0.08 − 0.10 = −0.02R. The system loses money slowly.",
    points: ["✕ Costs forgotten", "✕ Tiny edge erased", "✓ Subtract costs before judging"]
  },
  failed: {
    title: "Positive expectancy, ugly start",
    v: { equity: [-1, -1, -1, -1, -1, -1, -1, -1, 2.5, 2.5, -1, 2.5, 2.5, -1, 2.5, 2.5, -1, 2.5, -1, 2.5], cap: "Example / Synthetic Data — 20 trades: 8 winners at +2.5R, 12 losers at −1R. Expectancy +0.40R." },
    text: "Example / Synthetic Data. This system has a 40% win rate, average win +2.5R and average loss −1R. Expectancy is (0.4 × 2.5) − (0.6 × 1) = +0.40R. But the first eight trades lost, an 8R drawdown. A trader without a plan would quit before the winners came. Positive expectancy does not remove losing streaks.",
    points: ["✓ Expectancy +0.40R", "✕ First 8 trades all lost (−8R)", "✓ Final result +8R after 20 trades"]
  },
  challenge: {
    v: { table: { head: ["Trades", "Winners", "Average win", "Average loss"], rows: [["30", "12", "+2.5R", "−1R"]] }, cap: "Hypothetical Example" },
    q: "Find the win rate, the loss rate, the expectancy, and the total R over the 30 trades.",
    steps: ["Win rate = 12 ÷ 30", "Loss rate = 1 − win rate", "Expectancy = win% × 2.5 − loss% × 1", "Total R = expectancy × 30"],
    answer: "Win rate = 12 ÷ 30 = 40%. Loss rate = 60%. Expectancy = (0.40 × 2.5) − (0.60 × 1) = 1.00 − 0.60 = +0.40R per trade. Total over 30 trades = 12 × 2.5 − 18 × 1 = 30 − 18 = +12R. After 0.1R per-trade costs: 0.30R per trade, +9R in total."
  },
  widget: "expectancy",
  practice: {
    task: "Use the Expectancy Calculator below. Test: (1) win rate 50%, avg win 1.2R, avg loss 1R. (2) win rate 35%, avg win 3R, avg loss 1R. (3) win rate 70%, avg win 0.5R, avg loss 1R. Then subtract 0.1R for costs from each.",
    steps: ["Compute each expectancy", "Subtract 0.1R", "Which system survives the costs?"],
    answer: "(1) 0.5 × 1.2 − 0.5 × 1 = +0.10R; after costs 0.00R. (2) 0.35 × 3 − 0.65 × 1 = +0.40R; after costs +0.30R. (3) 0.7 × 0.5 − 0.3 × 1 = +0.05R; after costs −0.05R. Only system (2) survives the costs comfortably, even though it wins only 35% of the time."
  },
  quiz: [
    { q: "Win 40%, average win +3R, average loss −1R. Expectancy?", options: ["+0.6R", "+1.2R", "0R"], answer: 0, explain: "(0.4 × 3) − (0.6 × 1) = 1.2 − 0.6 = +0.6R." },
    { q: "What does expectancy tell you?", options: ["What the next trade will do", "The average result per trade over many trades", "The best trade you can find"], answer: 1, explain: "It is an average across many trades. It cannot predict one trade." },
    { q: "A system has +0.05R expectancy before costs. Costs are 0.1R. Result?", options: ["Positive", "Negative", "Unchanged"], answer: 1, explain: "0.05 − 0.10 = −0.05R. The costs erase the edge." },
    { q: "Can a system with positive expectancy lose eight trades in a row?", options: ["Never", "Yes, losing streaks are normal", "Only in bear markets"], answer: 1, explain: "Streaks happen even with a real edge. Position size must allow you to survive them." }
  ],
  rule: "Judge a system by expectancy after costs, not by win rate."
};

/* ================= DAY 70 ================= */
BOOK.days[70] = {
  title: "Win Rate Is Not Enough",
  time: "45–60 min",
  learn: [
    "Explain why a high win rate can still lose money",
    "Compare a high-win-rate, small-win system with a low-win-rate, big-win system",
    "Read an equity curve and a drawdown",
    "Check payoff and win rate together"
  ],
  why: "Beginners love winning often. But a system that wins 80% of the time can still lose money if its losses are huge. You must look at win rate AND payoff together.",
  see: { v: { bars: [{ l: "System A win rate", v: 80, t: "80%", k: "b" }, { l: "System B win rate", v: 35, t: "35%", k: "b" }], cap: "Example / Synthetic Data — which system looks better? Wait for the next chart before you decide." }, cap: "Example / Synthetic Data — only win rate shown. Which system would you pick?" },
  ask: {
    q: "System A wins 80% of trades (avg win +0.4R, avg loss −2R). System B wins 35% (avg win +3R, avg loss −1R). Which has the better expectancy?",
    options: ["System A", "System B", "They are equal"],
    answer: 1,
    explain: "A: (0.8 × 0.4) − (0.2 × 2) = 0.32 − 0.40 = −0.08R. B: (0.35 × 3) − (0.65 × 1) = 1.05 − 0.65 = +0.40R. B wins less often but earns more per trade."
  },
  explain: [
    "Win rate says how often you win. **Payoff** says how big wins are compared with losses. You need both.",
    "A system with many small wins and a few huge losses feels great until one loss undoes many wins.",
    "A system with few wins but big winners feels hard. You lose often. But the average trade can still be positive.",
    "Compare systems with **expectancy**, **drawdown** and **losing streak**, not with win rate alone."
  ],
  ex1: {
    title: "High win rate, poor payoff",
    v: { equity: [0.4, 0.4, 0.4, 0.4, -2, 0.4, 0.4, 0.4, 0.4, -2, 0.4, 0.4, 0.4, 0.4, -2, 0.4, 0.4, 0.4, 0.4, -2], cap: "Example / Synthetic Data — System A: 16 wins of +0.4R, 4 losses of −2R." },
    text: "Example / Synthetic Data. System A wins 16 of 20 trades (80%). But each loss is −2R and each win only +0.4R. Total = 16 × 0.4 − 4 × 2 = 6.4 − 8 = −1.6R. Expectancy −0.08R. Max drawdown is about −3.2R. It feels like winning, yet the account shrinks.",
    points: ["✓ 80% win rate", "✕ Expectancy −0.08R", "✕ Total −1.6R after 20 trades"]
  },
  ex2: {
    title: "Low win rate, strong payoff",
    v: { equity: [-1, -1, 3, -1, -1, 3, -1, -1, -1, 3, -1, -1, 3, -1, -1, 3, -1, 3, -1, 3], cap: "Example / Synthetic Data — System B: 7 wins of +3R, 13 losses of −1R." },
    text: "Example / Synthetic Data. System B wins only 7 of 20 trades (35%). Each win is +3R, each loss −1R. Total = 7 × 3 − 13 × 1 = 21 − 13 = +8R. Expectancy +0.40R. The longest losing streak is 3, and the max drawdown is −3R. It feels hard at times, but pays.",
    points: ["✓ 35% win rate", "✓ Expectancy +0.40R", "✓ Total +8R in 20 trades"]
  },
  bad: {
    title: "Chasing a high win rate with wide stops and tiny targets",
    v: { table: { head: ["Trick", "Why it looks good", "What it hides"], rows: [["Tiny targets", "Win rate rises to 80%+", "Each win is small"], ["Very wide stops", "Few stop-outs", "Each loss is huge"], ["Averaging down", "Loser turns into a winner sometimes", "One bad trade can be a disaster"]] }, cap: "These tricks raise win rate but hurt expectancy." },
    text: "Hypothetical Example. A beginner moves the stop far away and takes profit at the first small gain. His win rate climbs to 85%. But the rare losses are now −4R. A single loss wipes out about ten wins. The win rate looks great. The account tells a different story.",
    points: ["✕ Win rate ≠ profit", "✕ Rare big loss", "✓ Check expectancy and drawdown"]
  },
  failed: {
    title: "A good system with a 7-loss start",
    v: { equity: [-1, -1, -1, -1, -1, -1, -1, 3, 3, -1, 3, -1, -1, 3, 3, -1, -1, 3, -1, 3], cap: "Example / Synthetic Data — System B again, but the 7 wins arrive late. Total still +8R." },
    text: "Example / Synthetic Data. Same System B with the same total, +8R. But this time the first seven trades all lose. The drawdown reaches −7R before the wins arrive. At 1% risk per trade that is about −6.8% of the account. A trader who risked 5% a trade would be down about 30% by trade seven. Position size decides whether you survive until the winners come.",
    points: ["✓ Final result +8R", "⚠ Drawdown −7R on the way", "✓ Small risk per trade keeps you in the game"]
  },
  challenge: {
    v: { table: { head: ["System", "Win rate", "Avg win", "Avg loss"], rows: [["X", "70%", "+0.6R", "−1.5R"], ["Y", "40%", "+2R", "−1R"], ["Z", "55%", "+1R", "−1R"]] }, cap: "Hypothetical Example" },
    q: "Calculate the expectancy of X, Y and Z. Which is the best and which loses money?",
    steps: ["X: 0.7 × 0.6 − 0.3 × 1.5", "Y: 0.4 × 2 − 0.6 × 1", "Z: 0.55 × 1 − 0.45 × 1"],
    answer: "X: 0.42 − 0.45 = −0.03R (loses slowly, despite 70% win rate). Y: 0.80 − 0.60 = +0.20R. Z: 0.55 − 0.45 = +0.10R. System Y is best and wins only 40% of the time. System X has the highest win rate and is the only one that loses money."
  },
  practice: {
    task: "Write down the win rate, average win and average loss for any system you have heard about (even a made-up one). Compute its expectancy. Then change the average loss to double and compute again. What happens to the result?",
    steps: ["Pick numbers", "Compute (win% × avg win) − (loss% × avg loss)", "Double the average loss", "Compare"],
    answer: "Example: 70% win rate, avg win +1R, avg loss −1R gives 0.7 − 0.3 = +0.40R. Double the avg loss to −2R: 0.7 − 0.6 = +0.10R. A larger average loss cuts the edge sharply. If the loss becomes −3R the expectancy is 0.7 − 0.9 = −0.20R, negative even though you win 70% of the time."
  },
  quiz: [
    { q: "A system wins 80% of the time. Is it always profitable?", options: ["Yes", "No, if losses are much bigger than wins", "Only in uptrends"], answer: 1, explain: "Payoff matters. Small wins and large losses can make a negative expectancy even with an 80% win rate." },
    { q: "Win 35%, avg win +3R, avg loss −1R. Expectancy?", options: ["+0.40R", "−0.40R", "+1.05R"], answer: 0, explain: "(0.35 × 3) − (0.65 × 1) = 1.05 − 0.65 = +0.40R." },
    { q: "What should you compare systems on?", options: ["Win rate only", "Expectancy, drawdown and losing streak", "Number of trades"], answer: 1, explain: "Expectancy shows the average edge. Drawdown and streak show how hard it is to live through." },
    { q: "Why does small risk per trade matter for a low-win-rate system?", options: ["It makes wins bigger", "It lets you survive the long losing streaks", "It lowers costs to zero"], answer: 1, explain: "Low win-rate systems have long losing runs. Small risk prevents deep drawdowns while you wait for winners." }
  ],
  rule: "Win rate shows how often. Payoff shows how much. You need both."
};

/* ================= WEEK 10 CHECKPOINT ================= */
BOOK.checkpoints[10] = {
  week: 10,
  after: 70,
  title: "Week 10 Checkpoint — Risk, Size and Expectancy",
  topics: ["Day 64: account risk (0.5% and 1% as examples)", "Day 65: position sizing formula", "Day 66: sizing practice", "Day 67: risk/reward and R", "Day 68: R-multiples", "Day 69: expectancy", "Day 70: win rate vs payoff"],
  review: [
    { day: 65, why: "Review if you were unsure how to compute quantity." },
    { day: 66, why: "Redo the 20 exercises if you scored below 17." },
    { day: 67, why: "Review if risk/reward and break-even win rate felt confusing." },
    { day: 69, why: "Review if expectancy arithmetic needs more practice." },
    { day: 70, why: "Review if you chose by win rate alone." }
  ],
  quiz: [
    { q: "Capital ₹5,00,000, risk 1%, entry ₹400, stop ₹380. Quantity?", options: ["250", "125", "500"], answer: 0, explain: "Risk ₹5,000 ÷ ₹20 = 250 shares." },
    { q: "Entry ₹300, stop ₹285, target ₹345. Risk/reward?", options: ["1:2", "1:3", "1:1"], answer: 1, explain: "Risk ₹15, reward ₹45, so 1:3." },
    { q: "A trade risked ₹3,000 and lost ₹1,500. R-multiple?", options: ["−0.5R", "−1R", "−2R"], answer: 0, explain: "−₹1,500 ÷ ₹3,000 = −0.5R." },
    { q: "Win 45%, avg win +2R, avg loss −1R. Expectancy?", options: ["+0.35R", "−0.10R", "+0.90R"], answer: 0, explain: "(0.45 × 2) − (0.55 × 1) = 0.90 − 0.55 = +0.35R." },
    { q: "Which can still lose money?", options: ["A 35% win-rate system with +3R wins and −1R losses", "A 80% win-rate system with +0.4R wins and −2R losses", "A system with positive expectancy after costs"], answer: 1, explain: "The 80% system has expectancy −0.08R. Payoff matters more than win rate." }
  ],
  identify: [
    { v: { chart: "trade-plan-long", lab: false }, q: "On this plan the entry is ₹125, the stop ₹118 and the target ₹139. What is the risk/reward?", options: ["1:1", "1:2", "1:3"], answer: 1, explain: "Risk ₹7, reward ₹14. Ratio 1:2." },
    { v: { equity: [2, -1, -1, 2, -1, -1, 2, -1, -1, 2] }, q: "Ten trades in R: four winners of +2R and six losers of −1R. What is the total and the expectancy?", options: ["+2R total, +0.2R per trade", "−2R total", "+8R total"], answer: 0, explain: "4 × 2 − 6 × 1 = +2R over 10 trades, so +0.2R per trade." },
    { v: { chart: "resistance-rejects", lab: false }, q: "A trader buys at ₹116 with a stop at ₹111. The nearest resistance zone starts at about ₹118.5. What is wrong with this plan?", options: ["Reward to resistance is only about ₹2.5 against ₹5 risk", "Nothing is wrong", "The stop is too close"], answer: 0, explain: "Reward ₹2.5 against risk ₹5 is about 1:0.5. The trade has little room before resistance." }
  ],
  takeskip: {
    v: { chart: "resistance-rejects" },
    facts: { Market: "NIFTY 50: sideways", Sector: "Neutral", Trend: "ABC Ltd.: range, rejected three times at the top zone", Setup: "Buy just below resistance", Entry: "₹116", Stop: "₹111", Exit: "₹118.5 (resistance)", "Risk/Reward": "1:0.5 (risk ₹5, reward ₹2.5)" },
    answer: "skip",
    explain: "The reward is half the risk and the target sits at a zone that rejected price three times. The plan breaks the rule: take trades where reward clearly beats risk. Skip or wait for a breakout and retest."
  }
};
