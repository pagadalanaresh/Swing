window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-12",
  part: "Bonus: How Large Institutions Trade",
  title: "Myth vs Reality and What NOT to Copy",
  order: 212,
  time: "35–50 min",
  pages: [
    {
      title: "Myths about institutions (1 and 2)",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Many online claims about 'smart money' are stories. Test each claim against what is publicly documented." } },
        { h: "Myth 1: Institutions know exactly where the market will go." },
        { reveal: { label: "Show the reality", text: "Professional processes are built around **uncertainty**. They diversify, size risk, control costs and review results. Even strong systematic firms have losing periods." } },
        { h: "Myth 2: Institutions use one secret indicator." },
        { reveal: { label: "Show the reality", text: "Publicly described systematic approaches usually combine several signals with portfolio construction, diversification, risk limits and careful execution. No single secret indicator is described." } },
        { ask: { q: "A video says: 'Banks all use this one indicator to move the market.' What is the best response?", options: ["Trust it, it sounds confident", "Ask for a public source and test the rule yourself", "Trade it with big size"], answer: 1, explain: "A confident voice is not evidence. Look for primary public sources, then write exact rules and backtest them with costs." } }
      ]
    },
    {
      title: "Myths about institutions (3 and 4)",
      blocks: [
        { h: "Myth 3: More indicators mean a more professional strategy." },
        { reveal: { label: "Show the reality", text: "A complex system is not automatically better. Extra indicators can repeat the same information and make it easy to find a reason for any trade." } },
        { v: { pair: [
          { cards: [{ t: "Three indicators", d: "All measure trend. They agree because they are the same idea.", k: "a" }, { t: "Result", d: "Feels like 'confluence'. Adds little new information.", k: "r" }] },
          { cards: [{ t: "Trend + level + volume + risk", d: "Different kinds of evidence, each with a job.", k: "g" }, { t: "Result", d: "Fewer, clearer decisions.", k: "b" }] }
        ], cap: "SIMPLIFIED EDUCATIONAL EXAMPLE — independent evidence is better than repeated evidence." } },
        { h: "Myth 4: Copying a hedge fund strategy guarantees similar results." },
        { reveal: { label: "Show the reality", text: "A fund's data, costs, tools, leverage, time horizon, execution and risk limits can be very different from yours. Even if you knew the idea, you would not get the same results." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Professional investors treat research as a continuous process of testing and review. Past results are not treated as a promise." } }
      ]
    },
    {
      title: "What NOT to copy",
      blocks: [
        { p: "Some institutional tools are useful to professionals and dangerous to beginners. Here is the 'do not copy' list for this course." },
        { v: { cards: [
          { t: "Leverage and portfolio leverage", d: "Borrowed money magnifies losses and can end your account fast.", k: "r" },
          { t: "Short selling", d: "Losses can be unlimited and rules differ. Not part of this beginner course.", k: "r" },
          { t: "Futures and options structures", d: "Complex, geared and time-limited. Learn cash equity first.", k: "r" },
          { t: "High-frequency execution", d: "Needs speed and technology you do not have.", k: "r" },
          { t: "Social-media 'institutional order block' claims", d: "Unverified. Ask for evidence and test the exact rule.", k: "a" },
          { t: "Large position sizes", d: "Size must match your capital and your tested risk rules.", k: "a" }
        ], cap: "Each item can be studied later, after tested cash-equity skills and paper trading." } },
        { ask: { q: "Which is a safe thing to copy from a large fund?", options: ["Using extra leverage", "Writing rules before trading", "Copying a claimed secret order block"], answer: 1, explain: "Rules, risk limits and review are habits. Leverage and unverified claims add danger without proof." } }
      ]
    },
    {
      title: "What IS worth copying",
      blocks: [
        { v: { flow: ["RULES", "DATA", "DIVERSIFICATION", "RISK MANAGEMENT", "EXECUTION DISCIPLINE", "BACKTESTING", "CONTINUOUS REVIEW"], cap: "The transferable professional habits." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Hypothetical Example. Before you place a trade, you write down: setup, entry, stop, size, exit, and the sector exposure of the portfolio. After the trade, you record the result in R. After 20 trades, you review." } },
        { steps: ["Rules: write the setup, entry, stop and exit.", "Data: use clean charts and honest records.", "Diversification: check sector and market exposure.", "Risk: fixed small risk per trade, capped open risk.", "Execution: liquid stocks, realistic costs.", "Backtest: test exact rules first.", "Review: weekly journal and monthly review."] },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Quiz",
      blocks: [
        { quiz: [
          { q: "Which is the best description of professional thinking?", options: ["Predict the market perfectly", "Manage uncertainty with rules and risk limits", "Use more indicators"], answer: 1, explain: "Professional processes accept uncertainty and focus on rules, risk and review." },
          { q: "Three indicators that all measure trend give you…", options: ["Three independent confirmations", "Mostly the same information", "A guaranteed signal"], answer: 1, explain: "Similar indicators repeat one idea. Independent evidence is more useful." },
          { q: "Why can copying a fund's idea give different results for you?", options: ["Different data, costs, leverage and execution", "Funds break the law", "Retail traders cannot use charts"], answer: 0, explain: "Differences in data, costs, tools, risk limits and size can change results a lot." },
          { q: "Which item is on the do-not-copy list?", options: ["Position sizing", "Leverage", "Journaling"], answer: 1, explain: "Leverage can magnify losses and is not part of this beginner plan." }
        ] }
      ]
    }
  ]
});
