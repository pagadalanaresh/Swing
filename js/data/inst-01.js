window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-01",
  part: "Bonus: How Large Institutions Trade",
  title: "How Large Institutions Trade: The Big Difference",
  order: 201,
  time: "45–60 min",
  pages: [
    {
      title: "Start with the big difference",
      blocks: [
        { p: "Big funds and a retail swing trader both look at price. But their **size, tools and rules** are very different. Look at the table first. Then answer the question." },
        { v: { table: { head: ["Retail swing trader", "Large institution"], rows: [
          ["May track 10–50 stocks", "May analyse hundreds or thousands of instruments"],
          ["Often reads charts by hand", "Often combines models, research, data and portfolio systems"],
          ["Can enter and exit small positions quickly", "Must think about market impact and liquidity"],
          ["Thinks trade by trade", "Often thinks about the whole portfolio"],
          ["Simple position sizing", "Risk budgets across positions and asset classes"],
          ["Limited execution tools", "May use execution algorithms and order netting"]
        ] }, cap: "Simplified comparison. Real firms differ a lot from each other." } },
        { ask: { q: "What is the MOST useful thing a retail swing trader can copy from institutions?", options: ["Their exact secret indicator", "Their process discipline", "Their leverage and position size"], answer: 1, explain: "Process discipline is copyable: written rules, risk limits, testing and review. A secret indicator is a myth. Leverage and huge size are not suitable for a beginner." } },
        { callout: { k: "g", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "The table above is a teaching summary. It does not describe any one firm. Never assume a real firm trades this way." } }
      ]
    },
    {
      title: "Institutions are not all the same",
      blocks: [
        { p: "Do **not** think that every big institution swing trades. They have different jobs (called mandates) and different holding times. Some capture medium-term moves that share ideas with swing trading. Many do not." },
        { v: { cards: [
          { t: "Mutual funds and asset managers", d: "Often hold for long periods and follow a stated mandate.", k: "b" },
          { t: "Pension managers", d: "Very long horizon. Focus on stable, long-term goals.", k: "v" },
          { t: "Hedge funds", d: "Many different styles. Some trade often, some rarely.", k: "a" },
          { t: "CTAs and systematic funds", d: "Rules-based models. Many follow trends across many markets.", k: "g" },
          { t: "Proprietary trading firms", d: "Trade their own money. Often very short-term.", k: "r" }
        ], cap: "Different mandates, different holding periods." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Holding periods range from fractions of a second to many years. Only some strategies overlap with swing trading." } },
        { reveal: { label: "Show answer: Is it true that big funds all swing trade?", text: "No. Funds have different mandates and time horizons. Some trend-following funds hold positions for weeks or months, which is similar to swing trading. Others hold for years or only for seconds." } }
      ]
    },
    {
      title: "The institutional workflow",
      blocks: [
        { p: "Here is a simple picture of how many large investment teams work. Follow it from top to bottom." },
        { v: { steps: ["Investment universe", "Data and liquidity filters", "Signals and research", "Rank opportunities", "Portfolio construction", "Risk budget", "Execution", "Position monitoring", "Exit or rebalance", "Performance attribution", "Research and review"], cap: "Simplified. Real workflows vary by firm." } },
        { callout: { k: "a", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Most professional teams separate research, risk and trading. No single person decides everything on a hunch." } },
        { ask: { q: "In this workflow, where does 'risk budget' come BEFORE?", options: ["Signals and research", "Execution", "Data filters"], answer: 1, explain: "Risk is set before orders go to the market. The firm decides how much risk is allowed, then executes inside that limit." } }
      ]
    },
    {
      title: "Your simplified workflow",
      blocks: [
        { p: "You do not need a big team. You can copy the **shape** of the process with simple tools." },
        { v: { flow: ["NIFTY", "Sector", "Screener", "Stock", "Setup", "Entry + Stop", "Position size", "Manage", "Exit", "Journal", "Backtest + review"], cap: "The learner's simplified version." } },
        { v: { table: { head: ["Institutional step", "Your version"], rows: [
          ["Universe + liquidity filters", "A list of liquid NSE stocks"],
          ["Signals and ranking", "A written screener, then manual chart review"],
          ["Risk budget", "Accepted risk per trade (for example 0.5% or 1% as an educational example)"],
          ["Execution", "Planned entry, stop and exit; include slippage"],
          ["Attribution + review", "A trading journal and weekly review"]
        ] }, cap: "Same ideas, much smaller scale." } },
        { ask: { q: "Which step turns your ideas into a safe order size?", options: ["Position size from accepted risk", "Picking a favourite stock", "Checking the news"], answer: 0, explain: "Position size = accepted trade risk ÷ risk per share. It links your idea to a quantity that respects your risk limit." } }
      ]
    },
    {
      title: "Copy the process, not the complexity",
      blocks: [
        { h: "What to copy" },
        { list: ["Written rules before the trade", "A clear risk limit per trade", "Looking at the whole portfolio", "Testing ideas before using them", "Reviewing results every week"] },
        { h: "What NOT to copy" },
        { list: ["Leverage", "Short selling and futures", "Options structures", "High-frequency trading", "Huge position sizes", "Secret-indicator claims on social media"] },
        { callout: { k: "r", t: "Warning", d: "Big firms have data, teams, tools and risk systems that a beginner does not have. Copying only their headline idea can be dangerous." } },
        { quiz: [
          { q: "Which statement is correct?", options: ["All institutions swing trade the same way", "Institutions have different mandates and holding periods", "Institutions never lose money"], answer: 1, explain: "Mandates and horizons differ. Institutions also take losses and face drawdowns." },
          { q: "A beginner should copy from institutions mainly their…", options: ["Leverage", "Process discipline", "Order size"], answer: 1, explain: "Rules, risk control, testing and review are transferable. Leverage and size are not." },
          { q: "Why does liquidity matter more to a large fund?", options: ["Its orders are large and can move the price", "It has no fees", "It trades only on Fridays"], answer: 0, explain: "A large order can push price against the trader. That is called market impact." }
        ] }
      ]
    }
  ]
});
