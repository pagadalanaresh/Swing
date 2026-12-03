window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-11",
  part: "Bonus: How Large Institutions Trade",
  title: "Case Studies: AQR, Man AHL, BlackRock",
  order: 211,
  time: "40–55 min",
  pages: [
    {
      title: "How to read a case study",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "Firms publish general descriptions of how they invest. They do **not** publish their exact formulas, settings, current positions or secrets." } },
        { v: { cards: [
          { t: "PUBLICLY DOCUMENTED FACT", d: "Something the firm says on its own public pages or papers.", k: "g" },
          { t: "GENERAL INSTITUTIONAL PRACTICE", d: "A common habit across many professional investors.", k: "b" },
          { t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Our own made-up example for learning. It does not copy any firm.", k: "a" }
        ], cap: "Look for these three labels throughout the chapter." } },
        { callout: { k: "a", t: "Source note", d: "The links below were found through web search while writing this chapter. The firm pages could not all be opened directly during authoring, so descriptions are kept general. Open each link and check the current wording before you rely on any detail." } },
        { ask: { q: "A social media post says it has 'the exact AQR trend formula'. What should you think?", options: ["It must be true, AQR is famous", "Be careful: firms do not publish exact proprietary parameters", "Copy it at once"], answer: 1, explain: "Public pages describe ideas in general terms. Exact settings and models are not public. Claims of secret formulas are a warning sign." } }
      ]
    },
    {
      title: "Case card 1 — AQR: Managed Futures",
      blocks: [
        { callout: { k: "g", t: "PUBLICLY DOCUMENTED FACT", d: "AQR publicly describes managed futures as systematic long and short positions in liquid futures and forwards across global equities, fixed income, currencies and commodities, using trend and momentum ideas. AQR research also discusses risk-based diversification across many markets." } },
        { kv: {
          "What the firm publicly says": "Systematic rules. Long and short exposure. Many liquid markets. Trend / momentum. Diversification and risk-based position sizing.",
          "What a beginner can learn": "Follow persistent trends with rules. Spread risk. Smaller size when a market is more volatile.",
          "What the public information does NOT reveal": "Exact signals, lookbacks, weights, current positions, trading costs or the firm's live results in your market.",
          "What should NOT be copied blindly": "Leverage, short selling, futures and a 60-market universe. A beginner swing trader uses cash equities and small size.",
          "Source": "https://funds.aqr.com/Insights/Strategies/Managed-Futures"
        } },
        { v: { chart: "dow-trend", cap: "SIMPLIFIED EDUCATIONAL EXAMPLE — Hypothetical. A persistent uptrend with pullbacks: the kind of move trend rules try to stay with." } },
        { reveal: { label: "Show answer: what is the beginner version of this idea?", text: "Look for an established uptrend in a liquid stock. Wait for a defined pullback or breakout. Use an objective stop. Size so that each trade risks a small fixed amount. This borrows the habit (rules and risk-based sizing), not the firm's model." } }
      ]
    },
    {
      title: "Case card 2 — Man AHL: Systematic trend following",
      blocks: [
        { callout: { k: "g", t: "PUBLICLY DOCUMENTED FACT", d: "Man Group publicly describes its trend-following approach as systematic, quantitative models designed to capture persistent price momentum across a large number of markets." } },
        { kv: {
          "What the firm publicly says": "Quantitative models. Many markets. Persistent momentum. Systematic execution and research.",
          "What a beginner can learn": "Write rules down. Test ideas on a lot of history. Keep the process steady and review it often.",
          "What the public information does NOT reveal": "The exact models, parameters, positions or risk limits. Past results shown by any firm do not predict the future.",
          "What should NOT be copied blindly": "Hundreds of markets, high-speed technology, leverage and futures. Do not trust 'inspired by AHL' systems sold online.",
          "Source": "https://www.man.com/capabilities/trend-following"
        } },
        { v: { chart: "trade-trailing", cap: "SIMPLIFIED EDUCATIONAL EXAMPLE — Hypothetical. A trailing stop that only moves up. This is a teaching idea, not Man AHL's method." } },
        { ask: { q: "What is the main thing a beginner should copy from a systematic trend follower?", options: ["The secret indicator", "The rule-based process and risk control", "The leverage"], answer: 1, explain: "The transferable lesson is process: define rules, size risk, test and review. Leverage and secret indicators are not part of a safe beginner plan." } }
      ]
    },
    {
      title: "Case card 3 — BlackRock: Systematic and factor investing",
      blocks: [
        { callout: { k: "g", t: "PUBLICLY DOCUMENTED FACT", d: "BlackRock publicly describes systematic, data-driven investing that uses factors such as momentum, quality, value, size and minimum (low) volatility. Some of its public products change factor exposure as conditions change. BlackRock also warns that factor exposure can hurt performance in some environments, sometimes for long periods." } },
        { kv: {
          "What the firm publicly says": "Use data and rules. Combine several measurable factors. Build diversified portfolios. Some products rotate factor weights.",
          "What a beginner can learn": "Professional systems often combine several measurable traits, not just one chart indicator. Diversify and expect weak periods.",
          "What the public information does NOT reveal": "Exact models, factor definitions, weights or trading costs inside its products.",
          "What should NOT be copied blindly": "Long-term factor products are not short-term swing-trading tips. Do not treat them as recommendations.",
          "Source": "https://www.blackrock.com/us/financial-professionals/investments/systematic-investing"
        } },
        { v: { flow: ["Liquid universe", "Market context", "Sector", "Relative strength / momentum", "Chart setup", "Risk"], cap: "SIMPLIFIED EDUCATIONAL EXAMPLE — a learner's funnel inspired by the idea of combining measurable traits." } },
        { reveal: { label: "Show answer: why is this not a recommendation?", text: "The funnel is a teaching tool. It does not copy BlackRock. Factors work over long periods and can lag for years. A swing trader must still test every rule, include costs, and size small." } }
      ]
    },
    {
      title: "Compare and quiz",
      blocks: [
        { v: { table: { head: ["Firm (as publicly described)", "Core idea", "Beginner lesson", "Do not copy"], rows: [
          ["AQR — managed futures", "Trend / momentum across liquid markets", "Rules and risk-based sizing", "Leverage, futures, shorting"],
          ["Man AHL — trend following", "Systematic models, persistent momentum", "Test and review the process", "Hundreds of markets, speed tech"],
          ["BlackRock — systematic factors", "Momentum, quality, value, size, low volatility", "Combine measurable traits, diversify", "Treating long-term products as swing tips"]
        ] }, cap: "General, public descriptions only. Verify current wording on the source pages." } },
        { callout: { k: "r", t: "WHAT NOT TO COPY", d: "Do not use a firm's name to justify a trade. Public descriptions do not tell you their live positions or their exact rules." } },
        { quiz: [
          { q: "Which statement is a publicly documented fact in this chapter?", options: ["AQR uses indicator X with length 37", "Man Group describes systematic models that seek persistent price momentum across many markets", "BlackRock will buy a stock tomorrow"], answer: 1, explain: "The second statement matches a general public description. The others claim secret parameters or current positions, which are not public." },
          { q: "What does the public information NOT reveal?", options: ["That the firms use rules", "Exact formulas and parameters", "That they diversify"], answer: 1, explain: "Firms describe ideas in general, but they do not publish exact formulas, current positions or confidential models." },
          { q: "Which habit is worth copying?", options: ["Using borrowed money", "Writing rules, sizing risk and testing", "Following any account that says 'institutional'"], answer: 1, explain: "Rules, risk sizing and testing are transferable. Borrowed money and unverified claims are not." }
        ] }
      ]
    }
  ]
});
