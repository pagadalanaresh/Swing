window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "final-framework",
  part: "Final Capstone",
  title: "The Final Trading Framework",
  order: 305,
  time: "30 min",
  pages: [
    {
      title: "The whole course on one path",
      blocks: [
        { p: "After 90 days, every trade you consider should walk the same road. One step at a time. No step is skipped, even when a chart looks exciting." },
        { v: { flow: ["Market", "Sector", "Stock", "Trend", "Support / Resistance", "Setup", "Entry", "Stop", "Position size", "Exit", "Journal", "Review"], cap: "The Final Trading Framework." } },
        { p: "The next 12 pages take one node each. Each page has a tiny example, the key question, the common mistake and a one-line rule. All examples are **hypothetical**." },
        { callout: { k: "b", t: "Why a fixed path?", d: "A fixed path stops you from skipping the boring steps. It also makes your trades comparable, so your journal and backtests mean something." } },
        { ask: { q: "A stock looks great. The market is falling sharply. What does the framework say?", options: ["Skip the market step. The stock is strong", "Check the market first. A weak market raises risk, so the answer may be SKIP or smaller risk", "Buy double size"], answer: 1, explain: "The path begins with the market because most stocks follow it. A weak market does not forbid a trade, but it must change the decision or the size." } }
      ]
    },
    {
      title: "1. Market",
      blocks: [
        { v: { chart: "uptrend-hh-hl", cap: "Hypothetical NIFTY 50 chart: higher highs and higher lows." } },
        { kv: { "Key question": "Is NIFTY 50 trending up, down or sideways?", "Common mistake": "Looking only at the stock and ignoring the index.", "Example": "Hypothetical: index above a rising 50 EMA = long setups allowed." } },
        { callout: { k: "g", t: "Rule", d: "Know the market before you pick the stock." } },
        { ask: { q: "The index makes lower highs and lower lows. What is it telling you?", options: ["Downtrend. Be more careful with long setups", "Uptrend", "Nothing"], answer: 0, explain: "Lower highs and lower lows are a downtrend. Long trades fight the market, so skip more and size smaller." } }
      ]
    },
    {
      title: "2. Sector",
      blocks: [
        { v: { table: { head: ["Hypothetical sector", "60-day move", "Verdict"], rows: [["NIFTY IT", "+9%", "Strong ▲"], ["NIFTY BANK", "+6%", "Strong ▲"], ["Metals", "−5%", "Weak ▼"]] }, cap: "Example / Synthetic Data. Compare sector index with NIFTY 50." } },
        { kv: { "Key question": "Is this stock's sector stronger than the market?", "Common mistake": "Buying a good chart in a falling sector.", "Example": "A bank stock in a rising NIFTY BANK has the wind at its back." } },
        { callout: { k: "g", t: "Rule", d: "Prefer stocks in strong sectors." } },
        { reveal: { label: "Why does sector matter?", text: "Stocks in a sector often move together because they react to the same news. A strong sector lifts good stocks. A weak sector can pull even good charts down." } }
      ]
    },
    {
      title: "3. Stock",
      blocks: [
        { v: { chart: "rs-compare", cap: "Hypothetical idea: the stock trending up faster than its index." } },
        { kv: { "Key question": "Is this stock stronger than its sector and the index, and liquid enough?", "Common mistake": "Confusing relative strength with the RSI indicator.", "Example": "Hypothetical ABC Ltd. +15% vs sector +8% vs NIFTY +4% over 60 days." } },
        { callout: { k: "g", t: "Rule", d: "Trade liquid stocks that lead, not the ones that lag." } },
        { ask: { q: "A stock rose 3% while its sector rose 8%. Is it showing relative strength?", options: ["Yes", "No. It is lagging its sector", "Cannot say"], answer: 1, explain: "It moved up, but less than the sector. It is a laggard on a relative basis." } }
      ]
    },
    {
      title: "4. Trend",
      blocks: [
        { v: { pair: [{ chart: "uptrend-simple" }, { chart: "range-simple" }], cap: "Left: higher highs and higher lows. Right: a sideways range. Same stock names would trade very differently." } },
        { kv: { "Key question": "Are there higher highs and higher lows, lower highs and lower lows, or neither?", "Common mistake": "Calling a choppy range an uptrend.", "Example": "Three higher highs and two higher lows = uptrend." } },
        { callout: { k: "g", t: "Rule", d: "No clear structure, no trade." } },
        { reveal: { label: "How fast can I tell?", text: "Mark the last five swing highs and swing lows. If each is higher than the last, it is an uptrend. If neither pattern is clear, call it sideways and move on." } }
      ]
    },
    {
      title: "5. Support and resistance",
      blocks: [
        { v: { chart: "zone-not-line", cap: "Hypothetical Example. Support is a zone, not one exact price." } },
        { kv: { "Key question": "Where are the zones that buyers and sellers cared about before?", "Common mistake": "Drawing one thin line and treating it as exact.", "Example": "Support zone ₹97 to ₹103 with three earlier reactions." } },
        { callout: { k: "g", t: "Rule", d: "Mark zones, not lines." } },
        { ask: { q: "Price touched ₹98, ₹101 and ₹100 at three lows. What is the best description?", options: ["Three different supports", "One support zone around ₹98–₹101", "No support"], answer: 1, explain: "Reactions at slightly different prices belong to the same zone. A zone helps you place a stop below the whole area." } }
      ]
    },
    {
      title: "6. Setup",
      blocks: [
        { v: { chart: "breakout-retest-good", cap: "Hypothetical Example. Breakout, retest of old resistance, then continuation." } },
        { kv: { "Key question": "Does the chart match one of my written setups exactly?", "Common mistake": "Taking a 'close enough' setup because I want a trade.", "Example": "Breakout and retest: close above resistance, return to the zone, hold, confirm." } },
        { callout: { k: "g", t: "Rule", d: "If it does not match the written rules, it is a skip." } },
        { reveal: { label: "What if I am unsure?", text: "Unsure means the rules were not clearly met. Skip it. There will be another setup tomorrow. Missing a trade costs nothing. A bad trade costs money." } }
      ]
    },
    {
      title: "7. Entry",
      blocks: [
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 }, cap: "Hypothetical Example. Entry is a defined trigger, here a close above the prior day's high." } },
        { kv: { "Key question": "What exact event makes me enter?", "Common mistake": "Entering early on hope, or late on excitement.", "Example": "Entry ₹1,000 only after the confirming candle closes." } },
        { callout: { k: "g", t: "Rule", d: "Enter on a trigger written in advance." } },
        { ask: { q: "Price touches the EMA. Is that an entry?", options: ["Yes, always", "No. Wait for the written confirmation", "Yes, with a bigger size"], answer: 1, explain: "Touching a line is not a trigger. The trigger is the confirmation you defined before looking." } }
      ]
    },
    {
      title: "8. Stop",
      blocks: [
        { v: { chart: "trade-stop-structural", cap: "Hypothetical Example. The stop sits just below the last swing low." } },
        { kv: { "Key question": "At what price is my idea proven wrong?", "Common mistake": "Using a random 3% stop that sits inside normal noise.", "Example": "Stop ₹950, just below the last higher low." } },
        { callout: { k: "g", t: "Rule", d: "The stop is the price where the idea is wrong." } },
        { reveal: { label: "What about overnight gaps?", text: "If price opens below your stop, you exit at the open, so the loss can exceed 1R. Gaps cannot be removed, only respected. Avoid known events and size small enough that a gap does not hurt." } }
      ]
    },
    {
      title: "9. Position size",
      blocks: [
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. Capital ₹5,00,000, risk 1% = ₹5,000. Risk ₹50/share gives 100 shares." } },
        { kv: { "Key question": "How many shares keep my loss at the planned amount?", "Common mistake": "Buying a 'round' quantity that ignores the stop distance.", "Formula": "Quantity = accepted risk ÷ risk per share (round down)." } },
        { widget: "possize" },
        { callout: { k: "g", t: "Rule", d: "Size the position from the stop, never from the feeling." } }
      ]
    },
    {
      title: "10. Exit",
      blocks: [
        { v: { chart: "trade-trailing", cap: "Hypothetical Example. A trailing stop rises under higher swing lows." } },
        { kv: { "Key question": "How will I leave if I am right, and if I am wrong?", "Common mistake": "Deciding the exit after the trade starts moving.", "Example": "Fixed target at 2R, or a trailing stop under higher lows." } },
        { callout: { k: "g", t: "Rule", d: "Write the exit before the entry." } },
        { ask: { q: "Which statement about exits is true?", options: ["A fixed target and a trailing stop have the same trade-offs", "A fixed target gives certainty but may cap a big move. A trailing stop lets winners run but may give back profit", "Exits do not matter if entries are good"], answer: 1, explain: "Each exit method has trade-offs. Choose one in advance, test it, and follow it." } }
      ]
    },
    {
      title: "11. Journal",
      blocks: [
        { v: { table: { head: ["Field", "Why it matters"], rows: [["Date, stock, setup", "Find patterns by setup"], ["Entry, stop, exit", "Check you followed the plan"], ["Result in R", "Compare trades fairly"], ["Rule violation? Y/N", "Separate process errors from bad luck"], ["Screenshot + notes", "Learn from the picture, not memory"]] }, cap: "A minimal journal." } },
        { kv: { "Key question": "Did I follow my rules on this trade, win or lose?", "Common mistake": "Journaling only the winners.", "Example": "A −1R loss with no violation is a good-process trade." } },
        { callout: { k: "g", t: "Rule", d: "Record every trade, especially the losers and the skips." } },
        { reveal: { label: "Why journal skips?", text: "Skips show whether your rules are doing their job. If skipped trades keep beating taken trades, something in the rules needs testing. But judge skips by rules, not by hindsight." } }
      ]
    },
    {
      title: "12. Review",
      blocks: [
        { v: { equity: [1.5, -1, -1, 2, -1, 1, -1, 2.5, -1, -1, 1.2, -1], cap: "Example / Synthetic Data. A few trades do not prove a method. Review in R, over many trades." } },
        { kv: { "Key question": "What do my results say about my process, over enough trades?", "Common mistake": "Changing rules after every loss.", "Example": "After a losing run, check execution first. Only change rules in a new tested version (v2)." } },
        { callout: { k: "g", t: "Rule", d: "Review the process weekly. Test changes before using them." } },
        { ask: { q: "You lose three trades in a row, all following the rules. What next?", options: ["Throw the rules away", "Check execution and costs. A losing streak can happen with positive expectancy", "Double the size to recover"], answer: 1, explain: "Streaks are normal. Check whether you followed the rules. Never raise size to win it back. Change the rules only through a new tested version." } }
      ]
    },
    {
      title: "Your pre-trade checklist and final quiz",
      blocks: [
        { checklist: ["Market: is the index trend acceptable?", "Sector: is it stronger than the market?", "Stock: is it liquid and a leader?", "Trend: are there clear HH/HL (or my written structure)?", "Support/Resistance: are the zones marked?", "Setup: does it match my written rules exactly?", "Entry: is the trigger defined?", "Stop: is the invalidation price clear?", "Position size: is the quantity calculated and affordable?", "Exit: are target and trailing rules written?", "Journal: is the plan recorded before entry?", "Review: when will I review this trade?"] },
        { quiz: [
          { q: "Which step comes first in the framework?", options: ["Entry", "Market", "Exit"], answer: 1, explain: "The path starts with the market because it sets the backdrop for every stock." },
          { q: "Where should a stop go?", options: ["At a random 3% below entry", "At the price where the trade idea is proven wrong", "As close as possible"], answer: 1, explain: "A stop at a logical invalidation point respects the chart. A random percentage ignores it." },
          { q: "Planned risk ₹5,000 and risk per share ₹50. Quantity?", options: ["100", "50", "250"], answer: 0, explain: "₹5,000 ÷ ₹50 = 100 shares." },
          { q: "Why record skipped trades?", options: ["To check that rules are being applied and to learn", "Skips do not matter", "To brag"], answer: 0, explain: "Skips show whether your rules are being applied consistently and give extra data to review." },
          { q: "What is the best way to judge a single losing trade?", options: ["By the money lost", "By whether the rules were followed", "By what the price did next"], answer: 1, explain: "A valid setup can lose. Judge process quality, not one outcome." }
        ] },
        { callout: { k: "b", t: "Final thought", d: "The screener finds possibilities. The chart provides context. Risk management protects the account. Backtesting tells you whether the rules deserve confidence. Discipline determines whether you follow those rules." } }
      ]
    }
  ]
});
