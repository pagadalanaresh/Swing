window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-13",
  part: "Bonus: How Large Institutions Trade",
  title: "Institutional Practice Lab",
  order: 213,
  time: "75–90 min",
  pages: [
    {
      title: "Lab 1 — Trend following",
      blocks: [
        { callout: { k: "b", t: "How this lab works", d: "Look at each chart or table. Choose an answer. Read the explanation. All examples are Hypothetical Examples or Example / Synthetic Data." } },
        { h: "Example 1: Trend or range?" },
        { v: { chart: "uptrend-simple", lab: false, cap: "Hypothetical Example — ABC Ltd." } },
        { ask: { q: "Is this a trend or a range?", options: ["Uptrend", "Range", "Downtrend"], answer: 0, explain: "Each peak and each dip is higher than the one before. That is a trend of higher highs and higher lows." } },
        { h: "Example 2: Trend or range?" },
        { v: { chart: "range-simple", lab: false, cap: "Hypothetical Example — XYZ Ltd." } },
        { ask: { q: "A trend follower looks at this chart. What do they see?", options: ["A persistent uptrend", "A range with no persistent direction", "A breakdown"], answer: 1, explain: "Price swings between a similar top and bottom. There is no persistent direction. A trend rule would not have a clear signal here." } },
        { h: "Example 3: Take or Skip?" },
        { takeskip: {
          v: { chart: "s-ema20-good", cap: "Hypothetical Example — ABC Ltd. pullback in an uptrend." },
          facts: { Market: "NIFTY 50 above rising 50 EMA", Sector: "Constructive", Trend: "HH/HL, price above rising 20 and 50 EMA", Setup: "Pullback to the 20 EMA with a confirming close", Entry: "₹1,000", Stop: "₹950", Exit: "₹1,100 (2R)", "Risk/Reward": "1:2" },
          answer: "take",
          explain: "Every written rule is met: market, trend, structure, pullback, confirmation and a clear stop. A loss is still possible, and that would be accepted as −1R. This is a Take under the rules, not a prediction."
        } }
      ]
    },
    {
      title: "Lab 2 — Relative strength",
      blocks: [
        { h: "Example 4: Which bank stock is relatively stronger?" },
        { v: { table: { head: ["Item (same 3 months)", "Hypothetical return"], rows: [["NIFTY 50", "+4%"], ["NIFTY BANK", "+6%"], ["ABC Bank Ltd.", "+9%"], ["XYZ Bank Ltd.", "+2%"]] }, cap: "Example / Synthetic Data." } },
        { ask: { q: "Compared with NIFTY BANK, which stock is stronger?", options: ["ABC Bank (+3 points ahead)", "XYZ Bank (+2%)", "Both are the same"], answer: 0, explain: "ABC Bank beat NIFTY BANK by 3 points (9% − 6%). XYZ Bank lagged by 4 points (2% − 6%). Stronger stocks are worth reviewing first." } },
        { h: "Example 5: Relative strength is not RSI" },
        { ask: { q: "A stock shows an RSI reading of 75. Does that prove it is outperforming its index?", options: ["Yes", "No — RSI is a momentum indicator, not a comparison with an index", "Only on weekly charts"], answer: 1, explain: "RSI looks only at the stock's own recent price changes. Relative strength compares the stock with a benchmark. They are different tools with similar names." } },
        { h: "Example 6: Stock vs sector vs market" },
        { v: { bars: [{ l: "LMN Infotech", v: 12, t: "+12%", k: "g" }, { l: "NIFTY IT", v: 5, t: "+5%", k: "b" }, { l: "NIFTY 50", v: 3, t: "+3%", k: "b" }], cap: "Hypothetical Example — three months. Example / Synthetic Data." } },
        { ask: { q: "What is the process order for a relative-strength lesson?", options: ["Stock → Sector → Market", "Market → Sector → Stock relative strength → Chart structure", "Chart only"], answer: 1, explain: "Check the market first, then the sector, then whether the stock is stronger than both, and only then the chart structure and setup." } }
      ]
    },
    {
      title: "Lab 3 — Momentum breakout",
      blocks: [
        { h: "Example 7: Clean or weak breakout?" },
        { v: { chart: "breakout-close", lab: false, cap: "Hypothetical Example — ABC Ltd." } },
        { ask: { q: "Is this breakout clean or weak?", options: ["Clean: clear level, strong close, volume expansion", "Weak: no level", "Weak: low volume"], answer: 0, explain: "Price closes clearly above a visible resistance zone and volume jumps. That matches the 'good breakout' checklist. It can still fail, so the stop matters." } },
        { h: "Example 8: Clean or weak breakout?" },
        { v: { chart: "breakout-wick", lab: false, cap: "Hypothetical Example — XYZ Ltd." } },
        { ask: { q: "Is this breakout clean or weak?", options: ["Clean", "Weak: wick above the level, close back below, low volume", "Cannot say"], answer: 1, explain: "The candle pokes above resistance but closes back below it, and volume is low. That is a weak attempt, not a confirmed breakout." } },
        { h: "Example 9: Take or Skip?" },
        { takeskip: {
          v: { chart: "fomo-chase", cap: "Hypothetical Example — PQR Ltd. after a vertical move." },
          facts: { Market: "NIFTY 50 constructive", Trend: "Strong, but up 30% in 6 days", Setup: "Chasing a vertical move", Entry: "₹134", Stop: "₹118 (structure)", "Risk per share": "₹16", Exit: "₹150", "Risk/Reward": "1:1" },
          answer: "skip",
          explain: "The entry is far above the base, so the stop is far away and reward is only about 1:1. A small price drop would give back many days of gains. Wait for a tight setup instead."
        } }
      ]
    },
    {
      title: "Lab 4 — Mean reversion and volatility sizing",
      blocks: [
        { h: "Example 10: Oversold" },
        { v: { chart: "mean-reversion", lab: false, cap: "Hypothetical Example — price stretched far below its 20-day average, with two possible outcomes." } },
        { ask: { q: "Price is far below its average. What is true?", options: ["It must rise now", "It may snap back, or it may keep falling", "RSI below 30 is always a buy"], answer: 1, explain: "Oversold does not mean the price must rise. Both outcomes happen. A trader needs objective rules and an invalidation point. RSI below 30 is never an automatic buy rule." } },
        { h: "Example 11: Take or Skip?" },
        { takeskip: {
          v: { chart: "s-sr-knife", cap: "Hypothetical Example — ABC Ltd. falling fast into support." },
          facts: { Market: "NIFTY 50 weak", Trend: "Strong downtrend", Setup: "'Oversold' bounce attempt at support", RSI: "Below 30 (not a signal)", Entry: "₹98", Stop: "₹92", Exit: "₹110" },
          answer: "skip",
          explain: "Strong downtrend, weak market, and no confirmation. The 'support' has not shown buyers. Oversold can stay oversold. Skip until structure improves."
        } },
        { h: "Example 12: Same risk budget, different volatility" },
        { v: { table: { head: ["", "Stock A (calm)", "Stock B (wild)"], rows: [["Entry", "₹1,000", "₹1,000"], ["Stop", "₹980", "₹920"], ["Risk per share", "₹20", "₹80"]] }, cap: "Hypothetical Example. Risk budget ₹4,000." } },
        { ask: { q: "What quantities keep risk at ₹4,000 for each stock?", options: ["A: 200, B: 50", "A: 100, B: 100", "A: 50, B: 200"], answer: 0, explain: "₹4,000 ÷ ₹20 = 200 shares for A. ₹4,000 ÷ ₹80 = 50 shares for B. The wilder stock gets a smaller position for the same planned risk." } },
        { h: "Example 13: Same quantity, very different risk" },
        { ask: { q: "A trader buys 100 shares of both stocks. How much risk does each carry?", options: ["Both ₹2,000", "A: ₹2,000, B: ₹8,000", "A: ₹8,000, B: ₹2,000"], answer: 1, explain: "100 × ₹20 = ₹2,000 for A. 100 × ₹80 = ₹8,000 for B. Equal quantity or equal rupee value does not mean equal risk." } }
      ]
    },
    {
      title: "Lab 5 — Portfolio concentration",
      blocks: [
        { h: "Example 14: Are these trades independent?" },
        { v: { table: { head: ["Open trade", "Sector"], rows: [["Trade 1 — ABC Bank Ltd.", "Banking"], ["Trade 2 — XYZ Bank Ltd.", "Banking"], ["Trade 3 — PQR Bank Ltd.", "Banking"], ["Trade 4 — LMN Infotech", "IT"]] }, cap: "Hypothetical Example." } },
        { ask: { q: "How many independent sector bets are here?", options: ["Four", "Two — banking (three trades) and IT (one)", "One"], answer: 1, explain: "The three bank trades may react to the same sector news. Treat them as one concentrated bet, plus one IT trade." } },
        { h: "Example 15: Total and sector open risk" },
        { v: { table: { head: ["Item", "Value"], rows: [["Capital", "₹10,00,000"], ["Open trades", "6 trades at 0.5% risk each (₹5,000)"], ["Banking trades", "3"], ["Other trades", "3 (IT, auto, FMCG)"]] }, cap: "Hypothetical Example." } },
        { ask: { q: "What are total open risk and banking open risk?", options: ["Total ₹30,000 (3%), banking ₹15,000 (1.5%)", "Total ₹5,000, banking ₹5,000", "Total ₹30,000, banking ₹30,000"], answer: 0, explain: "6 × ₹5,000 = ₹30,000 = 3% of capital. Banking: 3 × ₹5,000 = ₹15,000 = 1.5% of capital. If your banking cap is 1%, you are over the limit." } },
        { h: "Example 16: Where is the invalidation?" },
        { v: { chart: "challenge-invalid", ans: true, cap: "Hypothetical Example — find the level that proves the idea wrong, then press Show Answer." } },
        { reveal: { label: "Show answer: where is the trade invalid?", text: "Just below the last swing low. If price closes beneath it, the higher-low structure is broken. The stop belongs there, not at a round percentage. Then position size is set from the distance between entry and that stop." } }
      ]
    },
    {
      title: "The institution-inspired retail workflow",
      blocks: [
        { v: { flow: ["MARKET", "SECTOR", "RELATIVE STRENGTH", "SCREENER", "TREND", "SETUP", "ENTRY + INVALIDATION", "POSITION SIZE", "PORTFOLIO RISK", "EXECUTION", "EXIT", "BACKTEST + REVIEW"], cap: "One path from the market to the review. Hypothetical examples below." } },
        { v: { table: { head: ["Step", "One simple example (Hypothetical)"], rows: [
          ["Market", "NIFTY 50 above a rising 50 EMA: conditions acceptable."],
          ["Sector", "NIFTY BANK stronger than NIFTY 50 over three months."],
          ["Relative strength", "ABC Bank +9% vs NIFTY BANK +6%."],
          ["Screener", "Shortlist: trend filters plus liquidity. A list, not a buy list."],
          ["Trend", "Higher highs and higher lows."],
          ["Setup", "Pullback to the 20 EMA with a confirming candle."],
          ["Entry + invalidation", "Entry ₹800, stop ₹760 below the last higher low."],
          ["Position size", "₹5,000 ÷ ₹40 = 125 shares."],
          ["Portfolio risk", "Banking open risk stays within the sector cap."],
          ["Execution", "Liquid stock, small spread, limit order near plan."],
          ["Exit", "Target ₹880 (2R) or stop ₹760, decided before entry."],
          ["Backtest + review", "Record in R, compare with the rule card, review weekly."]
        ] }, cap: "Every step answers one question." } },
        { reveal: { label: "Show answer: which steps are about risk rather than direction?", text: "Entry + invalidation, position size, portfolio risk, execution and exit. They decide how much you can lose and how well you can control it. Direction is only a small part of a professional process." } }
      ]
    },
    {
      title: "Final institutional challenge",
      blocks: [
        { p: "Act like a portfolio risk manager. Capital ₹10,00,000. Risk per trade 0.5% (₹5,000). Cap: **two trades per sector**. Total open risk should stay under 3%." },
        { v: { table: { head: ["#", "Name (Hypothetical)", "Sector", "Relative strength vs NIFTY 50", "Chart quality", "Entry", "Stop", "Risk/share"], rows: [
          ["1", "ABC Bank Ltd.", "Banking", "+9 pts", "Clean pullback", "₹800", "₹760", "₹40"],
          ["2", "XYZ Bank Ltd.", "Banking", "+7 pts", "Clean breakout", "₹1,200", "₹1,140", "₹60"],
          ["3", "PQR Finance Ltd.", "NBFC", "+6 pts", "Choppy", "₹500", "₹470", "₹30"],
          ["4", "LMN Infotech", "IT", "+11 pts", "Clean base breakout", "₹1,500", "₹1,425", "₹75"],
          ["5", "DEF Systems", "IT", "+4 pts", "Weak, below 50 EMA", "₹900", "₹855", "₹45"],
          ["6", "GHI Motors", "Auto", "+8 pts", "Healthy pullback", "₹700", "₹665", "₹35"],
          ["7", "JKL Pharma", "Pharma", "+3 pts", "Sideways range", "₹1,100", "₹1,045", "₹55"],
          ["8", "MNO Foods", "FMCG", "+5 pts", "Clean tight uptrend", "₹400", "₹380", "₹20"],
          ["9", "STU Steel", "Metals", "+12 pts", "Vertical, extended", "₹300", "₹270", "₹30"],
          ["10", "VWX Bank Ltd.", "Banking", "+6 pts", "Valid pullback", "₹600", "₹564", "₹36"]
        ] }, cap: "Example / Synthetic Data. Ten screener candidates." } },
        { steps: ["Reject weak charts.", "Rank what is left by relative strength.", "Check sector concentration against the cap.", "Calculate quantity and risk for each trade.", "Add up total and sector risk.", "Choose a small final set and define entry, stop and exit.", "Explain each rejected idea.", "Advance the charts and record outcomes in R.", "Review the portfolio in R, not only rupees."] },
        { reveal: { label: "Show answer: step 1 to 3 (reject, rank, concentration)", text: "Reject #3 (choppy), #5 (weak, below 50 EMA), #7 (sideways) and #9 (vertical, extended: chasing risk). Remaining: #1, #2, #4, #6, #8, #10. Banking has three (#1, #2, #10) but the cap is two. Keep #1 (+9) and #2 (+7) and drop #10 (+6). Final set: #1, #2, #4, #6 and #8." } },
        { reveal: { label: "Show answer: step 4 to 6 (quantity, risk, total)", text: "#1: ₹5,000 ÷ ₹40 = 125 shares, risk ₹5,000, value ₹1,00,000.\n#2: ₹5,000 ÷ ₹60 = 83 shares, risk ₹4,980, value ₹99,600.\n#4: ₹5,000 ÷ ₹75 = 66 shares, risk ₹4,950, value ₹99,000.\n#6: ₹5,000 ÷ ₹35 = 142 shares, risk ₹4,970, value ₹99,400.\n#8: ₹5,000 ÷ ₹20 = 250 shares, risk ₹5,000, value ₹1,00,000.\nTotal risk ₹24,900 (about 2.49%). Banking risk ₹9,980 (about 1%). Total position value ₹4,98,000, within capital." } },
        { reveal: { label: "Show answer: step 7 to 9 (outcomes in R)", text: "Example / Synthetic Data outcomes: #1 +2R, #2 −1R, #4 +1.5R, #6 −1R, #8 +0.5R. Total = +2.0R across 5 trades (3 winners, 2 losers). That is a tiny sample. It teaches the review process and proves nothing about the method. Review: both banking trades are at risk together, so one of them losing was not a surprise. Costs and slippage would reduce each result." } },
        { widget: "possize" }
      ]
    },
    {
      title: "Sources and accuracy note",
      blocks: [
        { callout: { k: "a", t: "Accuracy note", d: "These links were found through web search while this chapter was written. Not every page could be opened directly in the authoring environment, so the book keeps descriptions general. Open each link and check the current wording before relying on any detail. Nothing in this book is proprietary information about any firm." } },
        { v: { table: { head: ["Topic", "Source (primary, public)", "Type"], rows: [
          ["AQR managed futures", "https://funds.aqr.com/Insights/Strategies/Managed-Futures", "Publicly documented fact"],
          ["AQR research on trend following", "https://www.aqr.com/-/media/AQR/Documents/Insights/Journal-Article/Demystifying-Managed-Futures.pdf", "Publicly documented fact"],
          ["Man Group trend-following", "https://www.man.com/capabilities/trend-following", "Publicly documented fact"],
          ["Man AHL overview", "https://www.man.com/ahl", "Publicly documented fact"],
          ["BlackRock Systematic Investing", "https://www.blackrock.com/us/financial-professionals/investments/systematic-investing", "Publicly documented fact"],
          ["BlackRock factor investing education", "https://www.ishares.com/us/investor-education/investment-strategies/what-is-factor-investing", "Publicly documented fact"],
          ["Portfolio risk, diversification, execution ideas", "General market-structure education", "General institutional practice"],
          ["All Indian-market numbers in this book", "Created for teaching", "Simplified educational example"]
        ] }, cap: "Separate what is public from what is practice from what we simplified." } }
      ]
    },
    {
      title: "Final lesson and quiz",
      blocks: [
        { callout: { k: "b", t: "THE FINAL LESSON", d: "Do not look for a secret institutional indicator. Learn the professional habits that are transferable: define rules, measure risk, diversify intelligently, control execution costs, test ideas, and review results." } },
        { callout: { k: "g", t: "REMEMBER", d: "Do not try to trade like a billion-dollar institution. Learn to think about process and risk like a professional while keeping the strategy simple enough to understand, test, and follow." } },
        { v: { flow: ["RULES", "DATA", "RISK MANAGEMENT", "POSITION SIZING", "PORTFOLIO MANAGEMENT", "LIQUIDITY", "EXECUTION", "DIVERSIFICATION", "BACKTESTING", "CONTINUOUS REVIEW"], cap: "Professional thinking is a process, not a magic indicator." } },
        { quiz: [
          { q: "What is the most transferable lesson from institutions?", options: ["A secret indicator", "Process discipline and risk management", "Leverage"], answer: 1, explain: "Rules, risk, testing and review are within every trader's reach. Secret indicators and leverage are not." },
          { q: "Stock A risk/share ₹20, risk budget ₹4,000. How many shares?", options: ["100", "200", "400"], answer: 1, explain: "₹4,000 ÷ ₹20 = 200 shares." },
          { q: "Five bank trades at 1% risk each. What is the sector open risk?", options: ["1%", "5%", "0.2%"], answer: 1, explain: "5 × 1% = 5% of capital, all exposed to one sector." },
          { q: "True or false: a screener result means buy.", options: ["True", "False — it is only a shortlist; charts must be reviewed", "True on Mondays"], answer: 1, explain: "A screener finds possibilities. A manual chart review, risk sizing and a Take/Skip decision must follow." }
        ] }
      ]
    }
  ]
});
