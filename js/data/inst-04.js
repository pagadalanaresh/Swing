window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-04",
  part: "Bonus: How Large Institutions Trade",
  title: "Momentum Breakouts",
  order: 204,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea and chart",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Look for strong price behaviour, then a consolidation, then a rules-based expansion through an important level." } },
        { v: { flow: ["Uptrend", "Tight consolidation", "Resistance", "Breakout", "Volume expansion"], cap: "The structure in five steps." } },
        { v: { chart: "base-breakout", lab: false, cap: "Hypothetical Example — ABC Ltd. Find the base and the breakout." } },
        { ask: { q: "Which part is the breakout candle?", options: ["The big candle that closes above the base on a volume spike", "A candle inside the base", "The first candle on the left"], answer: 0, explain: "The breakout closes above resistance and comes with a big volume spike. That is the participation you want to see." } }
      ]
    },
    {
      title: "What institutions are trying to do",
      blocks: [
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Rules-based traders may look for strong historical movement, a period of consolidation, price expansion, adequate liquidity, volume or participation evidence, and fixed risk limits." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "This is the same idea as the book's Breakout With Volume strategy. It is a learning model, not a copy of any firm's system." } },
        { p: "**Hypothetical Example.** XYZ Ltd. rises, then rests for several weeks under ₹1,200. Daily ranges get smaller. Price then closes at ₹1,215 on volume well above average." },
        { v: { pair: [{ chart: "breakout-close", cap: "Good breakout" }, { chart: "breakout-wick", cap: "Weak breakout" }], cap: "Same level, very different quality." } },
        { v: { table: { head: ["Good breakout", "Weak breakout"], rows: [["Clear resistance", "Messy range, no clear level"], ["Tight consolidation", "Loose, sloppy base"], ["Strong close", "Weak close or big upper wick"], ["Volume expansion", "Low participation"], ["Manageable stop distance", "Entry far above invalidation"]] } } }
      ]
    },
    {
      title: "What a retail swing trader can learn",
      blocks: [
        { list: ["Define resistance exactly (for example the highest high of the last 20 days).", "Define a breakout as a CLOSE above it, not just a wick.", "Define volume expansion in writing (for example volume above its 20-day average).", "Know the stop BEFORE entry. If the stop is too far, skip.", "Expect false breakouts. Some will lose."] },
        { v: { chart: "failed-breakout-stop", cap: "Hypothetical Example — a reasonable breakout that failed. Loss = −1R, accepted." } },
        { h: "What NOT to copy" },
        { list: ["Chasing after a big vertical candle", "Leverage on breakouts", "Trading illiquid names", "Trusting 'institutional order block' claims from social media"] },
        { reveal: { label: "Show: Why is the failed breakout still a valid trade?", text: "The setup met the written rules. The loss was exactly the planned risk of 1R. A valid trade can lose. What matters is following the rules and testing them over many trades." } }
      ]
    },
    {
      title: "Backtest exercise",
      blocks: [
        { steps: ["Freeze the resistance definition and lookback.", "Freeze the breakout close and the volume rule.", "Freeze entry timing, stop and exit.", "Test STRONG-volume and WEAK-volume breakouts as two separate groups.", "Test tight and loose bases separately if you can.", "Record results in R and compare.", "Include failed breakouts and costs."] },
        { v: { bars: [{ l: "Strong-volume group — average R", v: 0.4, t: "+0.40R", k: "g" }, { l: "Weak-volume group — average R", v: -0.1, t: "−0.10R", k: "r" }], cap: "How a comparison might look. These are NOT real results. (Example / Synthetic Data — illustration only.)" } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Take or Skip, and quiz",
      blocks: [
        { takeskip: { v: { chart: "breakout-wick" }, facts: { Market: "NIFTY 50 sideways", Sector: "Neutral", Trend: "Range under resistance", Setup: "Wick above resistance, close back inside", Entry: "₹1,000 (Hypothetical)", Stop: "₹950", Exit: "₹1,100", Volume: "Below average" }, answer: "skip", explain: "The candle closed back inside the range and volume was low. The written rule needs a CLOSE above resistance with volume. The rule is not met." } },
        { quiz: [
          { q: "A valid breakout needs…", options: ["A close above the level", "Any wick above the level", "A news headline"], answer: 0, explain: "A wick shows an attempt. A close above shows acceptance." },
          { q: "Why test strong-volume and weak-volume breakouts separately?", options: ["To see whether the volume rule adds value", "To get more trades", "It is required by law"], answer: 0, explain: "Separate groups let you compare results with the same other rules." },
          { q: "A stop that is very far from entry usually means…", options: ["Better risk/reward", "A small quantity or a skip", "A guaranteed win"], answer: 1, explain: "Wide risk per share forces a smaller quantity, and often poor risk/reward." }
        ] }
      ]
    }
  ]
});
