window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
(function () {
  /* Build-a-Trade Lab. All prices are hypothetical (Hypothetical Example / synthetic chart). */
  function inr(n) {
    var s = String(Math.round(n)), last3 = s.slice(-3), rest = s.slice(0, -3);
    if (rest) { rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ","); return "₹" + rest + "," + last3; }
    return "₹" + last3;
  }
  var CAP = 500000, RISK_PCT = 1, RISK_AMT = CAP * RISK_PCT / 100; // ₹5,000

  function plan(c) {
    var rps = c.entry - c.stop, qty = Math.floor(RISK_AMT / rps), val = qty * c.entry;
    return { rps: rps, qty: qty, val: val, reward: c.target - c.entry, rr: (c.target - c.entry) / rps };
  }

  var charts = [
    {
      key: "A", name: "Chart A", preset: "challenge-uptrend-pullback",
      title: "A stock that has pulled back",
      ctx: { "NIFTY 50 (hypothetical)": "20 EMA above 50 EMA, both rising; index makes higher highs", "Sector index (hypothetical)": "Above its rising 50 EMA", "ABC Ltd. 3-month change": "+10% (NIFTY 50: +4%)" },
      market: "The market is **supportive**. NIFTY is in an uptrend: the averages are stacked and rising, and it makes higher highs. A strong market makes long setups easier. It does not guarantee a win.",
      trend: "ABC Ltd. is in an **uptrend**. Price made a high near ₹126, then pulled back to about ₹117. The pullback is shallow. Price stays above the rising 20 EMA area and has not broken any earlier higher low.",
      support: "Support is a **zone near ₹117–119**. Price stalled there for about five candles, and the 20 EMA (about ₹117.8) sits in the same area. Two different clues in one place make the zone more useful.",
      resistance: "Resistance is the **recent high near ₹126–127**. Price turned down from there before. Expect sellers to appear again near that level.",
      setup: "Yes, there is a **valid setup: a trend pullback**. Uptrend, shallow pullback, stall at support and the EMA, structure intact. Touching the EMA alone would not be enough. Waiting for a confirming candle is what makes it a setup.",
      entry: 119, entryWhy: "**Entry ₹119.** Buy only after a candle closes above the previous day's high (about ₹118.2). That shows buyers are back. Buying while price is still falling is guessing.",
      invalid: "The idea is wrong if price **closes below ₹117**, the low of the pullback. That would break the last higher low, so the uptrend structure would be damaged.",
      stop: 116, stopWhy: "**Stop ₹116.** It sits just below the pullback low of about ₹117. A stop is the place where the idea is proven wrong, not a random percentage.",
      target: 125, exitWhy: "**Exit: target ₹125 (2R).** It is just under the old high near ₹126, where sellers appeared before. Reward is ₹6 per share. Many traders sell part there and trail the rest.",
      decision: "take",
      decisionWhy: "TAKE. The plan follows the written rules: uptrend, pullback to support and EMA, confirmation, a clear stop and 1:2 reward. A **valid trade can still lose**. If price closes below ₹116, you accept a 1R loss.",
      good: "Trend, support and EMA agree. The stop is close and logical. Risk/reward is 1:2.",
      weak: "The stop is only ₹3 away, so normal noise could stop you out. Overnight gaps can also jump past the stop.",
      rule: "Pullback entry needs an uptrend, support, confirmation and a stop below the pullback low.",
      risk: "A gap down below ₹116 would give a loss larger than 1R. Costs and slippage reduce the result."
    },
    {
      key: "B", name: "Chart B", preset: "challenge-breakout",
      title: "A stock that has pushed through a level",
      ctx: { "NIFTY 50 (hypothetical)": "Above its rising 50 EMA", "Sector index (hypothetical)": "Sideways to slightly up", "XYZ Ltd. 3-month change": "+9% (NIFTY 50: +4%)" },
      market: "The market is **supportive**. NIFTY is above its rising 50 EMA. Breakouts work better when the index is not falling.",
      trend: "XYZ Ltd. is in a **constructive sideways base, then a breakout**. For 20 candles it moved between about ₹104 and ₹112. Lows were not falling. Then it jumped out of the range.",
      support: "Support is the **base low near ₹104–105**. After the breakout, the old resistance zone near ₹111–113 can also act as support (role reversal).",
      resistance: "Resistance was the **zone near ₹111–113**. Price touched it three times (about ₹111.6, ₹111.9 and ₹113.2). It was then broken.",
      setup: "Yes, a **breakout from a base**. Clear level, tight base, a candle that closed at ₹121.3 (far above ₹113) and volume about 2.7 times normal. The close and the volume both matter. A wick alone would not count.",
      entry: 122, entryWhy: "**Entry ₹122.** Buy the day after the breakout candle, once price holds above its close of ₹121.3. This costs a little extra but avoids buying a breakout that fails the same day.",
      invalid: "The breakout fails if price **closes back below ₹110**. That is under the old resistance and under the last pullback low (about ₹110.2). Price would be back inside the base.",
      stop: 110, stopWhy: "**Stop ₹110.** The invalidation point is far from the entry. The breakout candle was large, so we are buying ₹9 above the old level. That is the price of a strong breakout.",
      target: 146, exitWhy: "**Exit: target ₹146 (2R).** That is 20% above entry and needs time. A beginner may prefer to sell half at 1R (₹134) and trail the rest under higher lows. Decide this before you enter.",
      decision: "take",
      decisionWhy: "TAKE, with a **small quantity**. The setup is valid and the rules are met. But the stop is ₹12 away, so the quantity is small. If you require a tighter stop, wait for a retest. Waiting can mean missing the trade completely.",
      good: "Clear level, strong close, big volume, supportive market.",
      weak: "Entry is far above the old level, so the stop is wide and the quantity is small. Gap risk is also higher.",
      rule: "Breakout needs a close above the level plus volume. Size the trade for the real stop distance.",
      risk: "A stock that has just jumped 8–9% can pull back sharply. Slippage on a hot breakout can be large."
    },
    {
      key: "C", name: "Chart C", preset: "challenge-breakout-weak",
      title: "A level that looks broken (but is it?)",
      ctx: { "NIFTY 50 (hypothetical)": "Sideways, 20 EMA and 50 EMA tangled", "Sector index (hypothetical)": "Sideways", "PQR Ltd. 3-month change": "+3% (NIFTY 50: +5%)" },
      market: "The market is **neutral**. NIFTY is moving sideways with tangled averages. In a neutral market, breakouts fail more often, so be pickier.",
      trend: "PQR Ltd. is in a **sideways range** between about ₹104 and ₹112. There was no clear uptrend before the 'breakout'.",
      support: "Support is the **range low near ₹104–105**. Price bounced from there several times.",
      resistance: "Resistance is the **zone near ₹110.5–112.4**. Price was rejected there three times before this candle.",
      setup: "**No valid setup.** Price pushed to ₹119 inside the day but **closed at ₹110.7**, back under resistance. Volume was only about 0.6 times normal. This is a wick above resistance, not a breakout.",
      entry: 112, entryWhy: "**Entry ₹112** (if you had bought the poke above the level). That is the kind of trade a beginner takes by mistake. The rules do not allow it.",
      invalid: "The idea is wrong if price **closes below ₹109.8**, the low of that day. In fact, price closed back below the level on the same day.",
      stop: 108, stopWhy: "**Stop ₹108.** It would be below the day's low. Price fell to about ₹104 over the next sessions, so the stop would have been hit.",
      target: 120, exitWhy: "**Exit: target ₹120 (2R)** is only a hope, because the setup itself is not valid.",
      decision: "skip",
      decisionWhy: "SKIP. The candle did not close above resistance, volume was weak, and the market was neutral. The math looks fine (1:2), but **a good risk/reward cannot fix a bad setup**.",
      good: "The level is clear and the stop is close.",
      weak: "No close above resistance, low volume, neutral market, relative strength is weaker than NIFTY.",
      rule: "No close above the level, no breakout. Skip wicks.",
      risk: "Buying a breakout that closes back inside the range often leads to a quick loss."
    }
  ];

  function qHead(n, q) { return { p: "**Q" + n + ". " + q + "**  Think first, then press Show Answer." }; }
  function ctxTable(c) {
    var rows = Object.keys(c.ctx).map(function (k) { return [k, c.ctx[k]]; });
    return { v: { table: { head: ["Context (Hypothetical Example)", "What the chart or data shows"], rows: rows }, cap: "These numbers are made up to teach the process. Not real data." } };
  }

  var pages = [];
  pages.push({
    title: "How the lab works",
    blocks: [
      { callout: { k: "b", t: "Hypothetical Example", d: "Every chart and number in this lab is made up. No real stocks, no real prices. This is education only, not advice." } },
      { h: "Eleven questions. One at a time." },
      { p: "You will study three unlabelled charts. For each chart, answer the same eleven questions in order. Think first. Then press **Show Answer** and compare." },
      { v: { steps: ["What is the market condition?", "What is the stock trend?", "Where is support?", "Where is resistance?", "Is there a valid setup?", "Where is the entry?", "Where is the invalidation?", "What is the risk per share?", "What quantity fits the risk limit?", "Where is the exit?", "Take or Skip?"], cap: "The eleven questions, in order." } },
      { h: "Your risk limit" },
      { kv: { "Trading capital": inr(CAP), "Risk per trade": RISK_PCT + "% (an educational example, not advice)", "Maximum planned loss": inr(RISK_AMT), "Position size formula": "Quantity = planned loss ÷ risk per share (round down)" } },
      { callout: { k: "a", t: "Judge the decision, not the outcome", d: "A good trade can lose and a bad trade can win. Ask: did the plan follow the rules?" } }
    ]
  });

  charts.forEach(function (c) {
    var p = plan(c);
    c._p = p;
    pages.push({
      title: c.name + " (1/2): Read the chart",
      blocks: [
        { h: c.name + ": " + c.title },
        ctxTable(c),
        { v: { chart: c.preset, ans: true, cap: "Hypothetical Example. Look first. The labels stay hidden until you press Show Answer." } },
        qHead(1, "What is the market condition?"),
        { reveal: { label: "Show Answer", text: c.market } },
        qHead(2, "What is the stock trend?"),
        { reveal: { label: "Show Answer", text: c.trend } },
        qHead(3, "Where is support?"),
        { reveal: { label: "Show Answer", text: c.support } },
        qHead(4, "Where is resistance?"),
        { reveal: { label: "Show Answer", text: c.resistance } },
        qHead(5, "Is there a valid setup?"),
        { reveal: { label: "Show Answer", text: c.setup } }
      ]
    });
    pages.push({
      title: c.name + " (2/2): Build the trade",
      blocks: [
        { h: c.name + ": turn the chart into a plan" },
        { v: { chart: c.preset, ans: true, cap: "The same chart. Plan your trade with ABC-style numbers: entry " + inr(c.entry) + ", stop " + inr(c.stop) + " (hypothetical)." } },
        qHead(6, "Where is the entry?"),
        { reveal: { label: "Show Answer", text: c.entryWhy } },
        qHead(7, "Where is the invalidation?"),
        { reveal: { label: "Show Answer", text: c.invalid } },
        qHead(8, "What is the risk per share?"),
        { reveal: { label: "Show Answer", text: "Risk per share = entry − stop = " + inr(c.entry) + " − " + inr(c.stop) + " = **" + inr(p.rps) + "**. " + c.stopWhy } },
        qHead(9, "What quantity fits the " + inr(RISK_AMT) + " risk limit?"),
        { reveal: { label: "Show Answer", text: "Quantity = " + inr(RISK_AMT) + " ÷ " + inr(p.rps) + " = " + (RISK_AMT / p.rps).toFixed(2) + ". Round down to **" + p.qty.toLocaleString("en-IN") + " shares**. Position value = " + p.qty.toLocaleString("en-IN") + " × " + inr(c.entry) + " = **" + inr(p.val) + "**" + (p.val > CAP ? ", which is more than your capital, so you would have to cut the quantity." : ", which is within your " + inr(CAP) + " capital.") + " If the stop hits, the planned loss is about " + inr(p.qty * p.rps) + "." } },
        qHead(10, "Where is the exit?"),
        { reveal: { label: "Show Answer", text: c.exitWhy + " Reward per share = " + inr(p.reward) + ", so risk/reward is 1:" + p.rr.toFixed(1) + ".", v: { trade: { name: "Hypothetical stock", entry: c.entry, stop: c.stop, target: c.target, capital: CAP, riskPct: RISK_PCT } } } },
        qHead(11, "Take or Skip?"),
        { takeskip: { v: { chart: c.preset, ans: true }, facts: { Market: c.ctx[Object.keys(c.ctx)[0]], Setup: c.setup.replace(/\*\*/g, "").split(".")[0], Entry: inr(c.entry), Stop: inr(c.stop), Exit: inr(c.target) + " (1:" + p.rr.toFixed(1) + ")", "Quantity": p.qty.toLocaleString("en-IN") + " shares" }, answer: c.decision, explain: c.decisionWhy + " Good: " + c.good + " Weak: " + c.weak + " Rule: " + c.rule + " Risk to watch: " + c.risk } }
      ]
    });
  });

  var A = charts[0], pa = A._p;
  pages.push({
    title: "Worked example: put it together",
    blocks: [
      { h: "A complete trade plan for Chart A" },
      { p: "Hypothetical Example. Here is everything from the eleven questions on one page." },
      { v: { trade: { name: "ABC Ltd.", entry: A.entry, stop: A.stop, target: A.target, capital: CAP, riskPct: RISK_PCT }, cap: "Entry, stop, target and quantity, calculated from the risk limit." } },
      { kv: {
        "1 Market": "Supportive uptrend", "2 Stock trend": "Uptrend, shallow pullback", "3 Support": "₹117–119 (pullback low and 20 EMA)", "4 Resistance": "₹126–127 (recent high)",
        "5 Setup": "Trend pullback with confirmation", "6 Entry": inr(A.entry), "7 Invalidation": "Close below ₹117", "8 Risk per share": inr(pa.rps),
        "9 Quantity": pa.qty.toLocaleString("en-IN") + " shares (" + inr(pa.val) + ")", "10 Exit": inr(A.target) + " (2R) or trail", "11 Decision": "TAKE (rules met)"
      } },
      { v: { flow: ["Look at chart", "Name the trend", "Mark levels", "Find setup", "Define stop", "Calculate quantity", "Plan exit", "Take or Skip", "Journal it"], cap: "The same process every time." } },
      { reveal: { label: "What if it loses?", text: "If price closes below ₹116 and your stop is hit, the loss is about " + inr(pa.qty * pa.rps) + " (1R, about 1% of capital, before costs). That is a **planned** loss. Write it in the journal and move on. One loss tells you nothing about the rules." } }
    ]
  });

  pages.push({
    title: "Check yourself",
    blocks: [
      { h: "Quick quiz" },
      { quiz: [
        { q: "Chart C closed at ₹110.7 after a wick to ₹119. Why is it a SKIP?", options: ["The risk/reward is bad", "It never closed above resistance, volume was low, and the market was neutral", "The stock is too cheap"], answer: 1, explain: "The 1:2 math was fine. The setup was not valid: no close above the level, weak volume, neutral market. Good math cannot fix a bad setup." },
        { q: "Entry ₹119, stop ₹116, risk limit ₹5,000. What is the quantity?", options: ["1,666 shares", "1,667 shares", "5,000 shares"], answer: 0, explain: "5,000 ÷ 3 = 1,666.67. Always round DOWN so the planned loss stays under the limit." },
        { q: "In Chart B the stop is ₹12 away. What should you do?", options: ["Move the stop closer to be safe", "Use a smaller quantity to match the real stop distance", "Skip every wide-stop trade"], answer: 1, explain: "Never shrink the stop just to take a bigger position. A stop belongs at the invalidation point. A wider stop means fewer shares." },
        { q: "A trade that met all the rules still lost. What does that mean?", options: ["The rules are wrong", "Nothing yet: one loss is part of normal trading", "You should double the size next time"], answer: 1, explain: "One result does not prove or disprove rules. Judge many trades with R multiples, not one outcome." }
      ] },
      { widget: "possize" },
      { callout: { k: "g", t: "Today's rule", d: "Look, name the trend, mark the levels, define the stop, size the trade, then decide. Skip when any step fails." } }
    ]
  });

  BOOK.chapters.push({ id: "build-a-trade", part: "Practice Labs", title: "Build-a-Trade Lab", order: 290, time: "60–90 min", pages: pages });
})();
