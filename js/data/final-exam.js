window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
(function () {
  /* Final Practical Exam: 7 hypothetical setups. All prices are made up (Hypothetical Example / synthetic charts). */
  function grp(n) {
    var s = String(Math.round(n)), last3 = s.slice(-3), rest = s.slice(0, -3);
    return rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3;
  }
  function inr(n) { return "₹" + grp(n); }
  function pct(n) { return (Math.round(n * 100) / 100) + "%"; }
  var CAP = 1000000, RISK = 10000, MAX_TOTAL = 30000, MAX_SECTOR = 20000;

  var setups = [
    {
      n: 1, stock: "ABC Ltd.", sector: "Banking", preset: "s-ema20-good", nifty: "uptrend-simple", sectorChart: "uptrend-simple",
      ret: ["+14%", "+8%", "+5%"], entry: 131, stop: 126, target: 141, answer: "take",
      others: [["XYZ Ltd.", "IT", 10000], ["PQR Ltd.", "Pharma", 5000]],
      niftyA: "NIFTY is in an **uptrend**: higher highs and higher lows, with a clear upward slope. The market is supportive of long trades.",
      sectorA: "The banking sector is also in an **uptrend**. Sector and market agree, which helps.",
      trend: "ABC Ltd. is in a **strong uptrend**. Price is above a rising 20 EMA and a rising 50 EMA, and the 20 is above the 50. Highs and lows keep rising.",
      support: "Support is the **zone near ₹127–130**: the pullback low (about ₹127.2) and the 20 EMA (about ₹129.6) sit together. The 50 EMA (about ₹122) is a deeper backup.",
      resistance: "Resistance is the **old swing high near ₹140** (the high was about ₹140.3). Price turned down from there before the pullback.",
      rs: "**Yes.** ABC Ltd. gained +14% over three months against +8% for the sector and +5% for NIFTY. It is stronger than both. (This is relative performance, not the RSI indicator.)",
      setup: "A **20 EMA pullback in an uptrend**. Price pulled back to the EMA and support, then a candle closed above the previous day's high. Touching the EMA alone is not enough: the confirming candle is what makes it a setup.",
      entryWhy: "Buy at about **₹131**, after a close above the prior day's high (about ₹130.9).",
      invalid: "The idea is wrong if price **closes below ₹127**, the pullback low. That would break the last higher low.",
      stopWhy: "Stop **₹126**, just under the pullback low (about ₹127.2).",
      exitWhy: "Target **₹141 (2R)**, just above the old high at ₹140.3. Expect sellers near ₹140. Many traders sell half near ₹140 and trail the rest. Decide before entry.",
      why: "TAKE. Market, sector and stock all agree. Relative strength is positive. The pullback is shallow and stops at support and the EMA. Entry has confirmation, the stop is logical, and risk/reward is 1:2. It can still lose: a gap below ₹126 would cost more than 1R."
    },
    {
      n: 2, stock: "XYZ Ltd.", sector: "IT", preset: "base-breakout", nifty: "uptrend-simple", sectorChart: "uptrend-simple",
      ret: ["+18%", "+9%", "+4%"], entry: 136, stop: 123, target: 162, answer: "take",
      others: [["LMN Ltd.", "IT", 7500], ["DEF Ltd.", "Auto", 10000]],
      niftyA: "NIFTY is in an **uptrend**. Higher highs and higher lows. Good background for a breakout.",
      sectorA: "The IT sector is in an **uptrend** too, so a breakout in an IT stock has sector support.",
      trend: "XYZ Ltd. had an **uptrend, then a long tight base** between about ₹119 and ₹126, then a breakout. The trend is up.",
      support: "Support is the **base** near ₹119–125, and the old resistance zone (about ₹125–126.5), which can turn into support after the break.",
      resistance: "Resistance was the **top of the base near ₹125–126.5**. It was tested several times, then broken. Above it, there is no obvious resistance nearby (thin air).",
      rs: "**Yes.** XYZ Ltd. gained +18% against +9% for the IT index and +4% for NIFTY. It is a clear leader.",
      setup: "A **breakout from a tight base with volume**. The candle closed at about ₹135.3 (nearly 9% above the old level) on volume around three times normal. Clear level, strong close, volume: the three things we need.",
      entryWhy: "Buy at about **₹136** the next day, while price holds above the breakout close of ₹135.3.",
      invalid: "The breakout fails if price **closes back below ₹124**, under the tight base lows (about ₹124.4) and the old resistance.",
      stopWhy: "Stop **₹123**, below the base and old resistance.",
      exitWhy: "Target **₹162 (2R)**. That is far (about 19% above entry). A practical plan: sell half at 1R (₹149) and trail the rest under higher swing lows. Decide before entry.",
      why: "TAKE, with a small quantity. Market, sector and stock all agree, and relative strength is strong. The setup is valid. The cost is a wide stop (₹13) because the breakout candle was large, so the quantity is small. Missing the trade is also acceptable if you prefer to wait for a retest."
    },
    {
      n: 3, stock: "PQR Ltd.", sector: "Auto", preset: "breakout-wick", nifty: "range-simple", sectorChart: "range-simple",
      ret: ["+3%", "+6%", "+5%"], entry: 111, stop: 107, target: 119, answer: "skip",
      others: [["DEF Ltd.", "Auto", 10000], ["XYZ Ltd.", "IT", 10000]],
      niftyA: "NIFTY is **sideways**: a range with no clear trend. Breakouts fail more often in this kind of market.",
      sectorA: "The auto sector is **sideways** as well. No help from the sector.",
      trend: "PQR Ltd. is **sideways**: it moves between about ₹103 and ₹110.7. There is no uptrend yet.",
      support: "Support is the **range low near ₹103–105**.",
      resistance: "Resistance is the **zone near ₹110–111** (highs around ₹110.6 and ₹110.7). A big wick to ₹117 was rejected.",
      rs: "**No.** PQR Ltd. gained +3% against +6% for the sector and +5% for NIFTY. It is lagging both.",
      setup: "**No valid setup.** Price poked to about ₹117 but **closed at ₹108.6**, back inside the range, with weak volume. That is a wick above resistance, not a breakout.",
      entryWhy: "If you bought the poke, entry would be about **₹111**. The rules do not allow this entry.",
      invalid: "A close below **₹107.8** (the day's low) would invalidate it. Price actually closed back inside the range the same day.",
      stopWhy: "Stop would be **₹107**, below the day's low.",
      exitWhy: "Target would be **₹119 (2R)**. It is only a hope, because there is no valid setup.",
      why: "SKIP. No close above resistance, low volume, neutral market, weak relative strength. The 1:2 math looks fine, but **good math cannot fix a bad setup**. Price drifted to about ₹100 afterwards, but even if it had risen, the decision to skip was right by the rules."
    },
    {
      n: 4, stock: "LMN Ltd.", sector: "Metals", preset: "s-sr-knife", nifty: "range-simple", sectorChart: "downtrend-simple",
      ret: ["−14%", "−6%", "+3%"], entry: 99, stop: 95, target: 107, answer: "skip",
      others: [["ABC Ltd.", "Banking", 10000], ["XYZ Ltd.", "IT", 5000]],
      niftyA: "NIFTY is **sideways** and neutral. It offers no tailwind.",
      sectorA: "The metals sector is in a **downtrend**: lower highs and lower lows. It works against a long trade.",
      trend: "LMN Ltd. is in a **strong downtrend**: ₹140 down to about ₹99, with lower highs and lower lows all the way.",
      support: "There is an **apparent support zone near ₹97–102**. But it is only one earlier pause, and the price is falling fast into it.",
      resistance: "Resistance is **overhead supply near ₹112** (a former pause) and then ₹127. Many holders may sell there.",
      rs: "**No.** LMN Ltd. fell 14% against −6% for the sector and +3% for NIFTY. It is a clear laggard.",
      setup: "A **support bounce attempt** during a strong downtrend, often called catching a falling knife. There is no sign of a turn: no higher low, no strong green candle, no volume surge.",
      entryWhy: "Buying the support test would mean entry at about **₹99**, with no confirmation.",
      invalid: "A close below **₹96** invalidates the idea. Support would be broken.",
      stopWhy: "Stop **₹95**, below the support zone.",
      exitWhy: "Target **₹107 (2R)**, below the old pause near ₹112. Reward is limited, risk of a break is high.",
      why: "SKIP. The trend is down, the sector is down, relative strength is poor, and there is no confirmation. In a falling market, support breaks more often than beginners expect. Price broke through the zone and fell to the mid-₹80s."
    },
    {
      n: 5, stock: "DEF Ltd.", sector: "Pharma", preset: "failed-breakout-stop", nifty: "uptrend-simple", sectorChart: "range-simple",
      ret: ["+9%", "+7%", "+5%"], entry: 121, stop: 116, target: 131, answer: "take",
      others: [["ABC Ltd.", "Banking", 8000], ["XYZ Ltd.", "IT", 10000]],
      niftyA: "NIFTY is in an **uptrend**. The market is supportive.",
      sectorA: "The pharma sector is **sideways**, neutral. Not a headwind, not a tailwind.",
      trend: "DEF Ltd. is in a **modest uptrend with a base**: price made a range at about ₹110–118 and then pushed up.",
      support: "Support is the **range low near ₹110–112** and the old resistance area near ₹116–118 after the break.",
      resistance: "Resistance was the **zone near ₹116.8–119.5** (highs of about ₹118.1, ₹118.6, ₹118.4). Price broke above it.",
      rs: "**Slightly.** DEF Ltd. gained +9% against +7% for the sector and +5% for NIFTY. It is ahead, but not by a lot.",
      setup: "A **breakout above a tested resistance zone** with a close at about ₹122 and extra volume. It meets the written breakout rule.",
      entryWhy: "Buy at about **₹121**, above the breakout candle's trigger.",
      invalid: "The breakout fails if price **closes below about ₹116**, back below the old resistance zone and the last low.",
      stopWhy: "Stop **₹116**, under the old resistance zone and the last swing low (about ₹116.4).",
      exitWhy: "Target **₹131 (2R)**. Reward is ₹10 per share against ₹5 risk.",
      why: "TAKE by the rules. The trend, level, close and volume all met the plan, and risk/reward was 1:2. The chart shows that **price then reversed and hit the stop for a 1R loss**. That does not make the decision wrong. A reasonable setup can still lose. Judge the process, not this one result. Record it in the journal as a normal −1R."
    },
    {
      n: 6, stock: "GHI Ltd.", sector: "Financials", preset: "pullback-deep", nifty: "range-simple", sectorChart: "range-simple",
      ret: ["+6%", "+2%", "+4%"], entry: 117, stop: 104.5, target: 130, answer: "skip",
      others: [["ABC Ltd.", "Financials", 10000], ["JKL Ltd.", "Financials", 10000]],
      niftyA: "NIFTY is **sideways** and neutral.",
      sectorA: "The financials sector is **sideways**. It is also where you already hold two positions.",
      trend: "GHI Ltd. was in an uptrend. After the ₹130 high, it **pulled back about 10%** and is now at ₹117, near the 50% retracement of its last leg. It no longer looks like a clean uptrend.",
      support: "Support is the **last higher low near ₹105** and some pause near ₹110. Price is **not at support**. It is in the middle of a large drop.",
      resistance: "Resistance is the **recent high near ₹130**.",
      rs: "**Not convincing.** GHI Ltd. gained +6% against +2% for the sector and +4% for NIFTY. Slightly stronger on paper, but the chart is deteriorating.",
      setup: "A **dip-buying idea** with no confirmation. The pullback is deep, there is no stall, no higher low, and no support under price. Pullbacks in uptrends need to be shallow and to stall at support.",
      entryWhy: "A dip buyer would enter at about **₹117**.",
      invalid: "The uptrend is wrong if price **closes below ₹105** (the last higher low). That is more than 10% below entry.",
      stopWhy: "A structural stop would be **₹104.5**, below the last higher low. It is very far away.",
      exitWhy: "The only sensible target is the old high at **₹130**. Reward is ₹13 against ₹12.5 risk, only about 1:1.",
      why: "SKIP. Deep pullback, no support under price, wide stop, poor reward (about 1:1, below the 1:1.5 minimum), and it would take sector risk over the limit. Price later broke the last higher low and fell below ₹101."
    },
    {
      n: 7, stock: "JKL Ltd.", sector: "Infrastructure", preset: "s-sr-bounce", nifty: "uptrend-simple", sectorChart: "uptrend-simple",
      ret: ["+7%", "+5%", "+4%"], entry: 111, stop: 103, target: 124, answer: "take",
      others: [["XYZ Ltd.", "IT", 5000], ["PQR Ltd.", "Pharma", 5000]],
      niftyA: "NIFTY is in an **uptrend**. Supportive.",
      sectorA: "The infrastructure sector is in an **uptrend**. Supportive.",
      trend: "JKL Ltd. is in an **overall uptrend with deep, orderly swings**: higher highs (about ₹120, ₹124) and higher lows (about ₹106, ₹108, ₹109).",
      support: "Support is a **zone near ₹104–109**. Price bounced from it three times (lows about ₹106.0, ₹108.0, ₹108.9).",
      resistance: "Resistance is the **recent swing high near ₹124** (high about ₹123.9), with ₹118–120 as an earlier pause.",
      rs: "**Mild yes.** JKL Ltd. gained +7% against +5% for the sector and +4% for NIFTY. It is slightly ahead.",
      setup: "A **support bounce in an uptrend**: three reactions from a defined zone, then a green candle closing above the prior day's high. The stop goes just under the zone.",
      entryWhy: "Buy at about **₹111**, after a close above the prior candle's high (about ₹111.4).",
      invalid: "The idea is wrong if price **closes below ₹104**, under the support zone.",
      stopWhy: "Stop **₹103**, just beneath the zone (it begins at about ₹103.5).",
      exitWhy: "Target **₹124 (about 1:1.6)**, the last swing high. Many traders sell half there. Reward must be at least 1:1.5, and it is.",
      why: "TAKE. Uptrend, support zone with three bounces, positive market and sector, confirmation, a logical stop, and reward of about 1:1.6. The risk is a zone break, which would cost 1R plus possible gap loss."
    }
  ];

  function compute(s) {
    var rps = s.entry - s.stop, qty = Math.floor(RISK / rps), val = Math.round(qty * s.entry), loss = Math.round(qty * rps);
    var others = s.others.reduce(function (a, o) { return a + o[2]; }, 0);
    var sameSector = s.others.reduce(function (a, o) { return a + (o[1] === s.sector ? o[2] : 0); }, 0);
    var total = others + loss, sectorTotal = sameSector + loss;
    return { rps: rps, qty: qty, val: val, loss: loss, others: others, total: total, sectorTotal: sectorTotal, rr: (s.target - s.entry) / rps };
  }

  var pages = [];
  pages.push({
    title: "Exam rules and scoring",
    blocks: [
      { callout: { k: "b", t: "Hypothetical Example", d: "All charts, returns and prices in this exam are made up. This is education only, not advice." } },
      { h: "How this exam works" },
      { p: "You will see **seven unseen setups**. Each setup has three pages: Market and sector, the stock, and the trade plan. For every question, think first. Then press **[SHOW ANSWER]**." },
      { kv: { "Trading capital": inr(CAP), "Planned risk per trade": "1% = " + inr(RISK), "Max total open risk": "3% = " + inr(MAX_TOTAL), "Max open risk in one sector": "2% = " + inr(MAX_SECTOR), "Minimum reward": "1:1.5 risk/reward", "Position size": "Quantity = " + inr(RISK) + " ÷ risk per share, rounded down" } },
      { v: { steps: ["What is NIFTY doing?", "What is the sector doing?", "What is the stock trend?", "Where is support?", "Where is resistance?", "Is there relative strength?", "What is the setup?", "Where is entry?", "Where is invalidation?", "Where is the stop?", "What is the risk per share?", "What quantity?", "What is total portfolio risk?", "Where is the exit?", "TAKE or SKIP, and WHY?"], cap: "The same fifteen questions for every setup." } },
      { callout: { k: "a", t: "Judge the decision, not the result", d: "Some charts show what happened next. Do not let that change your decision. Ask: at the entry, did the plan meet the rules?" } }
    ]
  });

  setups.forEach(function (s) {
    var c = compute(s);
    s._c = c;
    var t = "Setup " + s.n;
    function q(i, text) { return { p: "**Q" + i + ". " + text + "**" }; }
    pages.push({
      title: t + " (1/3): Market and sector",
      blocks: [
        { h: t + ": " + s.stock + " (" + s.sector + ")" },
        { p: "Hypothetical Example. First look at the broad market, then the sector. Compare their trend structure." },
        { v: { chart: s.nifty, lab: false, cap: "Hypothetical NIFTY 50 style index chart (synthetic data)." } },
        q(1, "What is NIFTY doing?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.niftyA } },
        { v: { chart: s.sectorChart, lab: false, cap: "Hypothetical " + s.sector + " sector index chart (synthetic data)." } },
        q(2, "What is the sector doing?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.sectorA } }
      ]
    });
    pages.push({
      title: t + " (2/3): The stock",
      blocks: [
        { h: t + ": " + s.stock + ", the chart" },
        { v: { table: { head: ["Hypothetical 3-month change", "Return"], rows: [[s.stock, s.ret[0]], [s.sector + " sector index", s.ret[1]], ["NIFTY 50", s.ret[2]]] }, cap: "Compare returns. This is relative performance, not the RSI indicator." } },
        { v: { chart: s.preset, ans: true, cap: "Hypothetical Example. Study the chart. Labels stay hidden until you press Show Answer on the chart." } },
        q(3, "What is the stock trend?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.trend } },
        q(4, "Where is support?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.support } },
        q(5, "Where is resistance?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.resistance } },
        q(6, "Is there relative strength?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.rs } },
        q(7, "What is the setup?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.setup } }
      ]
    });
    var othersRows = s.others.map(function (o) { return [o[0], o[1], inr(o[2])]; });
    pages.push({
      title: t + " (3/3): Trade plan and decision",
      blocks: [
        { h: t + ": from chart to decision" },
        { p: "Your plan must follow the rules on the first page. Capital " + inr(CAP) + ". You already hold these open trades:" },
        { v: { table: { head: ["Open trade (hypothetical)", "Sector", "Open risk"], rows: othersRows }, cap: "Open risk = the loss if its stop is hit." } },
        q(8, "Where is the entry?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.entryWhy } },
        q(9, "Where is invalidation?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.invalid } },
        q(10, "Where is the stop?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.stopWhy } },
        q(11, "What is the risk per share?"),
        { reveal: { label: "[SHOW ANSWER]", text: "Risk per share = " + inr(s.entry) + " − " + inr(s.stop) + " = **₹" + (c.rps % 1 ? c.rps.toFixed(1) : c.rps) + "**." } },
        q(12, "What quantity should be taken?"),
        { reveal: { label: "[SHOW ANSWER]", text: "Quantity = " + inr(RISK) + " ÷ ₹" + (c.rps % 1 ? c.rps.toFixed(1) : c.rps) + " = " + (RISK / c.rps).toFixed(2) + ", rounded down to **" + grp(c.qty) + " shares**. Position value = " + grp(c.qty) + " × " + inr(s.entry) + " = **" + inr(c.val) + "** (within " + inr(CAP) + " capital). Planned loss if stopped = " + inr(c.loss) + "." } },
        q(13, "What is the total portfolio risk, and how much is in this sector?"),
        { reveal: { label: "[SHOW ANSWER]", text: "Open risk now: " + inr(c.others) + ". Add this trade: " + inr(c.loss) + ". Total = **" + inr(c.total) + "** = " + pct(c.total / CAP * 100) + " of capital (limit " + inr(MAX_TOTAL) + ", so " + (c.total <= MAX_TOTAL ? "within the limit" : "over the limit") + "). Sector open risk in " + s.sector + " = **" + inr(c.sectorTotal) + "** = " + pct(c.sectorTotal / CAP * 100) + " (limit " + inr(MAX_SECTOR) + ", so " + (c.sectorTotal <= MAX_SECTOR ? "within the limit" : "over the limit") + ")." } },
        q(14, "Where is the exit?"),
        { reveal: { label: "[SHOW ANSWER]", text: s.exitWhy + " Reward ₹" + (s.target - s.entry) + " per share, risk/reward 1:" + c.rr.toFixed(1) + ".", v: { trade: { name: s.stock, entry: s.entry, stop: s.stop, target: s.target, capital: CAP, riskPct: 1 } } } },
        q(15, "TAKE or SKIP? And why?"),
        { takeskip: { v: { chart: s.preset, ans: true }, facts: { NIFTY: s.niftyA.replace(/\*\*/g, "").split(".")[0], Sector: s.sectorA.replace(/\*\*/g, "").split(".")[0], Stock: s.trend.replace(/\*\*/g, "").split(".")[0], Entry: inr(s.entry), Stop: inr(s.stop), Exit: inr(s.target) + " (1:" + c.rr.toFixed(1) + ")", Quantity: grp(c.qty) + " shares", "Total open risk": inr(c.total) + " (" + pct(c.total / CAP * 100) + ")" }, answer: s.answer, explain: s.why } }
      ]
    });
  });

  /* summary + rubric */
  var summaryRows = setups.map(function (s) {
    var c = s._c;
    return [String(s.n), s.stock + " (" + s.sector + ")", s.answer.toUpperCase(), grp(c.qty) + " sh", inr(c.total) + " (" + pct(c.total / CAP * 100) + ")", s.answer === "take" ? "Rules met" : "Rule broken"];
  });
  pages.push({
    title: "Answer summary",
    blocks: [
      { h: "All seven decisions" },
      { v: { table: { head: ["#", "Stock", "Decision", "Quantity", "Total open risk if taken", "Why in one line"], rows: summaryRows }, cap: "Hypothetical Example. 4 TAKE and 3 SKIP. One TAKE (Setup 5) was a valid trade that still lost." } },
      { list: [
        "Setup 1: trend, pullback and relative strength all line up.",
        "Setup 2: strong breakout, but the stop is wide, so the quantity is small.",
        "Setup 3: a wick above resistance is not a breakout.",
        "Setup 4: falling knife in a weak sector. Support is not a promise.",
        "Setup 5: valid by the rules but lost 1R. The process was right.",
        "Setup 6: deep pullback, about 1:1 reward and over the sector limit.",
        "Setup 7: support bounce in an uptrend with confirmation."
      ] },
      { callout: { k: "r", t: "Setup 5 teaches the hardest lesson", d: "A correct decision can lose. If you only trust trades that win, you will break good rules after normal losses." } }
    ]
  });

  pages.push({
    title: "Scoring rubric and next steps",
    blocks: [
      { h: "How to score yourself" },
      { v: { table: { head: ["Question group", "Points per setup", "What earns the points"], rows: [
        ["NIFTY, sector, stock trend", "3", "Name each trend correctly"],
        ["Support, resistance, relative strength", "3", "Zones are near the right prices; you compared with NIFTY and the sector"],
        ["Setup, entry, invalidation, stop", "4", "Setup named; stop sits at the point where the idea is wrong"],
        ["Risk/share, quantity, total risk", "3", "Correct maths and rounded down"],
        ["Exit", "1", "Target is logical and reward is at least 1:1.5"],
        ["TAKE or SKIP with a reason", "2", "Right decision and a reason from the rules"]
      ] }, cap: "16 points per setup, 112 in total." } },
      { v: { table: { head: ["Total score", "What it means", "What to do"], rows: [
        ["95–112", "Strong process", "Move to paper trading and keep a journal"],
        ["70–94", "Good, with gaps", "Review the days linked to the questions you missed"],
        ["Below 70", "Not ready yet", "Redo Days 61–69 and the Take-or-Skip Lab, then retake the exam"]
      ] }, cap: "This is a learning score, not a prediction of future results." } },
      { quiz: [
        { q: "You find that your total open risk would be ₹32,000 with a new trade, and your limit is ₹30,000. What is the best action?", options: ["Take it anyway", "Skip it, or reduce its quantity until total risk fits the limit", "Remove the stop"], answer: 1, explain: "The risk limit exists to protect the account. If the new trade does not fit, reduce the quantity (the stop stays where the idea is invalid) or skip it." },
        { q: "A setup met every rule, but the chart shows it lost. Was the TAKE decision wrong?", options: ["Yes, always", "No, valid trades can lose; judge the process over many trades", "Only if it lost more than 1R"], answer: 1, explain: "One result does not prove the rules wrong. Judge a sample of trades measured in R." },
        { q: "Why is Setup 3 a SKIP even though the reward looked like 1:2?", options: ["Because ₹111 is too expensive", "The candle did not close above resistance, volume was low and the market was neutral", "Because the stop was too tight"], answer: 1, explain: "Good risk/reward cannot repair an invalid setup. No close above the level, no breakout." }
      ] },
      { callout: { k: "g", t: "Closing statement", d: "The screener finds possibilities. The chart provides context. Risk management protects the account. Backtesting tells you whether the rules deserve confidence. Discipline determines whether you follow those rules." } },
      { link: { label: "Next: the Final Capstone", to: "#/chap/capstone" } }
    ]
  });

  BOOK.chapters.push({ id: "final-exam", part: "Final 90-Day Exam", title: "Final Practical Exam", order: 300, time: "90 min", pages: pages });
})();
