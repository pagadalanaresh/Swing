window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-08",
  part: "Bonus: How Large Institutions Trade",
  title: "Portfolio-Level Risk",
  order: 208,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea: think in portfolios",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "A trade can look safe on its own and still be risky once you add it to the other trades you already hold." } },
        { v: { chart: "index-vs-stock", lab: false, cap: "Hypothetical Example — a market sell-off. Stocks that move together fall together." } },
        { ask: { q: "Four of your open trades are bank and finance stocks. A sector shock hits on one day. What is most likely?", options: ["Only one trade is hurt", "Several stops may be hit on the same day", "Your risk goes to zero because you are diversified"], answer: 1, explain: "Stocks in the same sector often react to the same news. Four trades in one sector can behave like one big trade. That is why you must look at the whole portfolio." } },
        { p: "Professional risk managers ask two questions. **How much can I lose on this trade?** And: **how much can I lose across all trades at the same time?**" },
        { callout: { k: "g", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Large investors usually set a risk budget for the whole portfolio, not only for each position. They also watch how much risk sits in one sector or theme." } }
      ]
    },
    {
      title: "Example: five finance candidates",
      blocks: [
        { callout: { k: "a", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Hypothetical Example. Capital ₹10,00,000. Educational risk per trade: 1% = ₹10,000. All names are fictional." } },
        { v: { table: { head: ["Candidate", "Type", "Entry", "Stop", "Risk/share", "Qty", "Position value", "Risk"], rows: [
          ["A — ABC Bank Ltd.", "Bank", "₹800", "₹760", "₹40", "250", "₹2,00,000", "₹10,000"],
          ["B — XYZ Bank Ltd.", "Bank", "₹1,200", "₹1,140", "₹60", "166", "₹1,99,200", "₹9,960"],
          ["C — PQR Finance Ltd.", "NBFC", "₹500", "₹470", "₹30", "333", "₹1,66,500", "₹9,990"],
          ["D — LMN Insurance Ltd.", "Insurance", "₹600", "₹564", "₹36", "277", "₹1,66,200", "₹9,972"],
          ["E — FIN Index Fund (hypothetical)", "Financial index", "₹250", "₹235", "₹15", "666", "₹1,66,500", "₹9,990"]
        ] }, cap: "Quantity = ₹10,000 ÷ risk per share, rounded down. Example / Synthetic Data." } },
        { kv: { "Risk per trade": "about ₹10,000 (1%)", "Total open risk": "₹49,912 (about 4.99% of capital)", "Sector open risk (all finance)": "₹49,912 — the same number", "Number of correlated positions": "5 of 5", "Total position value": "₹8,98,400 (about 90% of capital)" } },
        { reveal: { label: "Show answer: do you have five independent trades?", text: "No. All five depend on the same area: banks, lenders, insurers and a finance index. One bad sector day could hit all five stops. If that happened, you could lose about ₹49,912 on one day. That is almost 5% of your capital, not the 1% you thought you were risking." } }
      ]
    },
    {
      title: "Fix it with a sector risk cap",
      blocks: [
        { p: "Set a **sector risk cap** before you trade. Here, the cap is 2% of capital = ₹20,000 for all finance stocks together." },
        { callout: { k: "a", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Hypothetical Example. The cap is only a teaching number. You must choose your own limits after testing." } },
        { v: { table: { head: ["Candidate", "Risk budget", "Qty", "Position value", "Actual risk"], rows: [
          ["A — ABC Bank Ltd.", "₹4,000", "100", "₹80,000", "₹4,000"],
          ["B — XYZ Bank Ltd.", "₹4,000", "66", "₹79,200", "₹3,960"],
          ["C — PQR Finance Ltd.", "₹4,000", "133", "₹66,500", "₹3,990"],
          ["D — LMN Insurance Ltd.", "₹4,000", "111", "₹66,600", "₹3,996"],
          ["E — FIN Index Fund (hypothetical)", "₹4,000", "266", "₹66,500", "₹3,990"]
        ] }, cap: "Example / Synthetic Data. Total risk ₹19,936, about 1.99% of capital." } },
        { ask: { q: "Another way to stay under the cap is to take only two of the five trades at full 1% risk. Which statement is true?", options: ["Two trades at ₹10,000 each = ₹20,000, which meets the 2% cap", "Two trades at ₹10,000 each = ₹2,000", "The cap does not apply to banks"], answer: 0, explain: "₹10,000 + ₹10,000 = ₹20,000, which is 2% of ₹10,00,000. You can split the cap across many small positions or take fewer, larger ones. Pick the best charts, not all five." } },
        { p: "Try your own numbers. Change the risk percentage and see how the quantity changes." },
        { widget: "possize" },
        { callout: { k: "r", t: "WHAT NOT TO COPY", d: "Do not copy an institution's risk limits or leverage. Their limits depend on their mandate, their investors and their tools. Your limits come from your own tested rules and your own capital." } }
      ]
    },
    {
      title: "Backtest exercise",
      blocks: [
        { p: "Question to test: **does a sector risk cap change drawdown?** Compare two versions of the same rules." },
        { steps: ["Freeze one setup (for example, Strategy 1 from this book) and write it down.", "Version A: take every valid setup, even if many are in the same sector.", "Version B: same rules, but stop adding trades once sector open risk reaches your cap.", "Record every trade in R. Note sector, date opened and date closed.", "Compare max drawdown, longest losing streak and the number of trades missed.", "Write one sentence: what did the cap cost and what did it protect?"] },
        { callout: { k: "b", t: "Remember", d: "Do not change the cap after seeing the results of a single trade. If you change a rule, call it version 2 and test again." } },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } }
      ]
    },
    {
      title: "Take or Skip, and quiz",
      blocks: [
        { takeskip: {
          v: { table: { head: ["Item", "Value"], rows: [["Capital", "₹10,00,000"], ["Already open", "3 bank stocks, ₹10,000 risk each"], ["Sector cap", "₹20,000 for finance"], ["New candidate", "Another bank stock, 1% risk = ₹10,000"]] }, cap: "Hypothetical Example — Example / Synthetic Data." },
          facts: { Market: "NIFTY 50 constructive", Sector: "NIFTY BANK in an uptrend", Setup: "Valid pullback in an uptrend", "Open finance risk": "₹30,000 (3%)", "Cap": "₹20,000 (2%)", "New trade risk": "₹10,000" },
          answer: "skip",
          explain: "The chart may be fine, but the portfolio is not. Finance open risk is already ₹30,000, above the ₹20,000 cap. Adding another bank would take it to ₹40,000. The rule says skip, or reduce another position first."
        } },
        { quiz: [
          { q: "Which number tells you how much you could lose if several stops hit together?", options: ["Win rate", "Total open risk", "Average volume"], answer: 1, explain: "Total open risk adds up the planned loss of every open trade. It shows the worst planned case across the whole portfolio." },
          { q: "Four bank stocks and one NBFC are open at 1% risk each. About how much of your capital is at risk in finance?", options: ["1%", "2%", "5%"], answer: 2, explain: "5 trades × 1% = 5% of capital, all in one sector. Different ticker symbols do not mean different risks." },
          { q: "What is the best reason to use a sector risk cap?", options: ["To guarantee profits", "To limit one source of risk", "To trade more often"], answer: 1, explain: "A cap controls how much one sector shock can hurt you. It does not guarantee profit." }
        ] }
      ]
    }
  ]
});
