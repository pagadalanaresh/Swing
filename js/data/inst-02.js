window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-02",
  part: "Bonus: How Large Institutions Trade",
  title: "Trend Following",
  order: 202,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea and chart",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Participate while a persistent trend stays valid. Reduce or exit by predefined rules when the trend changes." } },
        { v: { chart: "uptrend-hh-hl", lab: false, cap: "Hypothetical Example — ABC Ltd. Look at the peaks and dips first." } },
        { ask: { q: "What does this chart show?", options: ["A range", "A persistent uptrend with higher highs and higher lows", "A downtrend"], answer: 1, explain: "Each high and each low is higher than the one before. That is a persistent uptrend. Trend followers try to stay with this while the pattern lasts." } },
        { p: "Trend following is **not** buying because a stock looks cheap. It is staying with direction while the evidence says direction is intact." }
      ]
    },
    {
      title: "What institutions are trying to do",
      blocks: [
        { callout: { k: "b", t: "PUBLICLY DOCUMENTED FACT", d: "AQR publicly describes managed futures as systematic long and short positions in liquid markets across asset classes, using trend and momentum signals (funds.aqr.com/Insights/Strategies/Managed-Futures). Man Group publicly describes its trend-following approach as quantitative models that aim to capture persistent price momentum across many markets (man.com/capabilities/trend-following)." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Trend-following programmes usually diversify across many liquid markets, size positions by portfolio risk (not by feeling), and reduce or reverse exposure when the signal changes." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Below is a beginner version for cash equities. It does not copy any firm's formulas. Those are not public." } },
        { v: { flow: ["Institutional idea: persistent trend", "Beginner version: stock in an established uptrend", "Wait for a defined pullback or breakout", "Use objective invalidation", "Size risk consistently", "Exit when the setup or trend fails"], cap: "From institutional idea to a beginner rule set." } },
        { p: "Public information does **not** reveal exact signals, parameters, positions or results of any firm. Do not try to guess them." }
      ]
    },
    {
      title: "Hypothetical Indian-market example",
      blocks: [
        { p: "**Hypothetical Example.** ABC Ltd. trades on the NSE. The NIFTY 50 is in an uptrend. ABC is above its 50 EMA. Its 20 EMA is above the 50 EMA. Price makes higher highs and higher lows." },
        { v: { chart: "s-ema20-good", cap: "Hypothetical Example — ABC Ltd. uptrend with a pullback to the 20 EMA." } },
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 }, cap: "Hypothetical plan: risk ₹50 a share, reward ₹100 a share, risk/reward 1:2." } },
        { list: ["Trend: higher highs and higher lows ✓", "Pullback: price near the 20 EMA ✓", "Confirmation: wait for a defined trigger (it is NOT enough to touch the EMA)", "Invalidation: stop below the last higher low"] },
        { callout: { k: "r", t: "Do not teach", d: "'Touches 20 EMA = buy' is not a rule. A touch can fail. Always wait for the written confirmation and check the structure." } }
      ]
    },
    {
      title: "What a retail swing trader can learn",
      blocks: [
        { h: "Lessons" },
        { list: ["Define the trend in writing (for example: higher highs and higher lows, price above a rising 50 EMA).", "Define the pullback and the entry trigger in writing.", "Place the stop where the idea is wrong, not at a random percent.", "Size the position from your risk limit.", "Accept losses. Trend followers expect many small losses in sideways markets."] },
        { h: "What NOT to copy" },
        { list: ["Shorting and futures (not for the beginner curriculum)", "Leverage", "Dozens of markets at once", "Claims that a trend always continues"] },
        { v: { chart: "ema20-whipsaw", cap: "Hypothetical Example — in a sideways market, trend rules whipsaw. Many small losses are normal." } },
        { reveal: { label: "Show: Why do trend followers struggle in sideways markets?", text: "Trend rules wait for direction. In a range, price keeps reversing, so entries trigger and then fail. Each loss is small if the stop is placed properly, but they add up. This is why market conditions matter." } }
      ]
    },
    {
      title: "Backtest exercise",
      blocks: [
        { p: "Let us test whether these exact rules showed a useful historical edge. Do **not** assume they did." },
        { steps: ["Freeze the trend definition (example: close > 50 EMA, 20 EMA > 50 EMA, 50 EMA rising).", "Freeze the pullback definition (example: low within a set distance of the 20 EMA).", "Freeze entry, invalidation and exit before you look at results.", "Start with 20 setups to check the journal works. Then grow toward 100 historical setups where practical.", "Move bar by bar. Do not look at future candles.", "Record every valid setup in R, including losers and skipped setups.", "Compare trending market periods with sideways periods.", "After rule development, test on an untouched period (out-of-sample)."] },
        { v: { equity: [1.8, -1, -1, 2.1, -1, 1.5, -1, -1, 2.6, -1, 1.2, -1, -1, 3.0, -1], cap: "Example / Synthetic Data — 15 trades in R. This is NOT a real result." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } },
        { callout: { k: "a", t: "Costs", d: "Include brokerage, taxes, fees and slippage. Gaps can make a stop fill worse than planned." } }
      ]
    },
    {
      title: "Take or Skip, and quiz",
      blocks: [
        { takeskip: { v: { chart: "pullback-deep" }, facts: { Market: "NIFTY 50 sideways after a fall", Sector: "Weak", Trend: "Last higher low is about to break", Setup: "20 EMA pullback", Entry: "₹1,000 (Hypothetical)", Stop: "₹950", Exit: "₹1,100", "Risk/Reward": "1:2" }, answer: "skip", explain: "The pullback is very deep and breaks the last higher low. The trend rule is not met any more. A good risk/reward number does not fix a broken structure. Skip." } },
        { quiz: [
          { q: "A trend-following rule set should be…", options: ["Written and frozen before testing", "Changed after each loss", "Based on tips"], answer: 0, explain: "Frozen rules stop you from fitting the rules to past outcomes." },
          { q: "Which market is hardest for trend rules?", options: ["Strong trend", "Sideways whipsaw", "Gap up on news"], answer: 1, explain: "In a range, signals trigger and reverse. Losses pile up." },
          { q: "What do public sources NOT reveal about firms like AQR or Man AHL?", options: ["The general idea (trend and momentum)", "Their exact formulas and parameters", "That they use rules"], answer: 1, explain: "Firms describe their approach in general terms. Exact signals and parameters are proprietary." },
          { q: "The stop in a trend pullback trade belongs…", options: ["Just below the last higher low", "At exactly 3% below entry", "Wherever feels safe"], answer: 0, explain: "A structural stop sits where the trend idea is proven wrong." }
        ] },
        { callout: { k: "b", t: "Sources", d: "https://funds.aqr.com/Insights/Strategies/Managed-Futures · https://www.man.com/capabilities/trend-following · Pages read during research; please re-check current wording on the official sites." } }
      ]
    }
  ]
});
