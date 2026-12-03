window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

BOOK.chapters.push({
  id: "screen-workflow",
  part: "Bonus: Strategy Playbook",
  title: "From Screener to Trade: The Workflow",
  order: 151,
  time: "30–45 min",
  pages: [
    {
      title: "The big picture",
      blocks: [
        { callout: { k: "r", t: "Remember this", d: "Run Screener → Buy Stock is not a trading process. A screener gives you names to look at. It does not give you trades." } },
        { v: { flow: ["Run Screener", "Get Candidates", "Open Charts", "Check Market", "Check Sector", "Check Trend", "Check Structure"], cap: "Part 1 — from the scan to the chart" } },
        { v: { flow: ["Check Support/Resistance", "Check Volume", "Define Entry", "Define Invalidation", "Calculate Position Size", "Check Exit and Risk/Reward", "Take or Skip"], cap: "Part 2 — from the chart to the decision" } },
        { p: "Think of the screener as a **sieve**. It removes most stocks quickly. What is left is a **shortlist**. Each name on the shortlist still has to earn its place with a manual chart review." },
        { ask: { q: "A screener shows 18 stocks that match your rules. What is the right next step?", options: ["Buy all 18 in small amounts", "Open each chart and review it with your checklist", "Buy the one with the biggest volume"], answer: 1, explain: "The screener only built a shortlist. Each chart still needs a manual review of market, sector, trend, structure, levels and risk. Buying all 18 or picking by volume skips that work." } }
      ]
    },
    {
      title: "The 14 steps as a list",
      blocks: [
        { v: { steps: ["Run the screener. It is a shortlist tool only.", "Collect the candidates and note the count.", "Open each chart on the daily timeframe.", "Check the market (NIFTY 50): trending, sideways or weak?", "Check the sector (for example NIFTY BANK or NIFTY IT): is it stronger or weaker than the market?", "Check the stock trend: higher highs and higher lows?", "Check structure: is the base or pullback tidy or messy?", "Check support and resistance: where are the levels?", "Check volume: is there normal behaviour or an unusual spike?", "Define the entry trigger in one sentence.", "Define invalidation: where is the idea proven wrong?", "Calculate position size: accepted risk ÷ risk per share.", "Check the exit plan and risk/reward.", "Decide: TAKE or SKIP. Skipping is a valid result."], cap: "Run this list for every candidate, in this order" } },
        { callout: { k: "a", t: "Skipping is a skill", d: "Most candidates on a shortlist should become SKIP. If you take almost every name, your rules are too loose." } }
      ]
    },
    {
      title: "Worked example: five candidates",
      blocks: [
        { p: "**Hypothetical Example.** A screener returned five fictional stocks. Here is how each one moves down the checklist. Capital is ₹5,00,000 and the planned risk is 1% (₹5,000) per trade, as an educational example." },
        { v: { table: { head: ["Check", "ABC Ltd.", "XYZ Ltd.", "PQR Ltd.", "LMN Ltd.", "DEF Ltd."], rows: [
          ["Market (NIFTY 50) supportive", "✓ Yes", "✓ Yes", "✓ Yes", "✓ Yes", "✓ Yes"],
          ["Sector supportive", "✓ Yes", "✕ Weak", "✓ Yes", "✓ Yes", "✓ Yes"],
          ["Trend (HH + HL)", "✓ Yes", "✓ Yes", "✓ Yes", "✓ Yes", "✓ Yes"],
          ["Structure tidy", "✓ Tight base", "✓ Healthy dip", "✕ Messy range", "✓ Tight base", "✓ Tidy"],
          ["Volume confirms", "✓ 2× average", "✓ Dry pullback", "✕ Low volume", "✓ Normal", "✓ Normal"],
          ["Clear stop level", "✓ ₹950", "✓ ₹468", "✕ Unclear", "✓ ₹1,900", "✓ ₹560"],
          ["Risk/reward ≥ 1:2", "✓ 1:2", "✓ 1:3", "✕ Not defined", "✓ 1:2", "✕ About 1:0.6"],
          ["Decision", "TAKE", "SKIP (sector)", "SKIP", "TAKE", "SKIP"]
        ] }, cap: "Hypothetical Example — five candidates, two TAKE decisions" } },
        { ask: { q: "XYZ Ltd. has a good chart and a good risk/reward. Why is it still a SKIP in this example?", options: ["The sector is weak, so the written rule 'sector supportive' fails", "The stock price is too low", "Pullbacks are never tradeable"], answer: 0, explain: "The rule list says the sector must be supportive. XYZ fails that one rule, so the decision is SKIP. You can watch it and revisit it when the sector improves. The price level and the pullback type are not the issue." } },
        { reveal: { label: "Show: why DEF Ltd. is a SKIP", text: "DEF Ltd. has a tidy chart, but the stop is far away. Entry ₹640 and stop ₹560 give a risk of ₹80 a share (12.5%). A nearby target of ₹690 gives a reward of only ₹50 a share. That is about 1:0.6. You would risk more than you hope to gain. The rule 'risk/reward at least 1:2' is broken." } }
      ]
    },
    {
      title: "Take or Skip: ABC Ltd.",
      blocks: [
        { p: "Now make the decision yourself. Read the facts and the chart, then press Take or Skip." },
        { takeskip: { v: { chart: "base-breakout" }, facts: { Market: "NIFTY 50 above a rising 50 EMA", Sector: "Supportive, stronger than the index", Trend: "Higher highs and higher lows before the base", Setup: "Breakout above a tight base with a volume spike", Entry: "₹1,000 (close above resistance)", Stop: "₹950 (below the last base low)", Exit: "₹1,100 target (1:2)" }, answer: "take", explain: "Every written rule is met: supportive market and sector, a clear trend, a tight base, a close above resistance with volume, a defined stop and a 1:2 risk/reward. TAKE is the preferred answer under these rules. It can still lose. If the stop is hit, the loss is 1R (₹5,000 here), and that is acceptable." } },
        { v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example — risk ₹50 a share, reward ₹100 a share, 100 shares, position value ₹1,00,000" } },
        { widget: "possize" }
      ]
    },
    {
      title: "Take or Skip: DEF Ltd.",
      blocks: [
        { p: "Here is a second decision. The chart looks fine, but check the numbers carefully." },
        { takeskip: { v: { trade: { name: "DEF Ltd.", entry: 640, stop: 560, target: 690 }, cap: "Hypothetical Example — stop ₹80 away, target only ₹50 away" }, facts: { Market: "NIFTY 50 supportive", Sector: "Supportive", Trend: "Uptrend with a tidy pullback", Setup: "Pullback bounce", Entry: "₹640", Stop: "₹560 (below the swing low)", Exit: "₹690 (next resistance)", "Risk/Reward": "₹80 risk for ₹50 reward, about 1:0.6" }, answer: "skip", explain: "The setup is real, but the numbers do not work. Risking ₹80 to make ₹50 breaks the rule of at least 1:2. A smaller position would not fix the poor ratio. SKIP, or wait for a pullback that gives a closer stop or a farther target." } },
        { reveal: { label: "Show: what could make DEF Ltd. tradeable later", text: "A tighter stop level, such as a retest closer to support, would shrink the risk per share. A higher target, such as a clear resistance much further away, would raise the reward. The learner waits for a better price, not a better story. If neither appears, the stock stays on the watchlist." } },
        { callout: { k: "b", t: "Position size reminder", d: "Quantity = accepted risk ÷ risk per share. For DEF Ltd.: ₹5,000 ÷ ₹80 = 62 shares (rounded down), a position value of ₹39,680. The size is fine. The problem is the poor reward for the risk." } }
      ]
    },
    {
      title: "Screener workflow quiz",
      blocks: [
        { quiz: [
          { q: "What is a screener's job?", options: ["To tell you what to buy", "To build a shortlist of names to review", "To predict the next move"], answer: 1, explain: "A screener applies fixed rules to many stocks fast and returns a shortlist. The decision happens later, during manual chart review and risk checks." },
          { q: "Which step comes BEFORE 'Define Entry'?", options: ["Calculate position size", "Check support, resistance and volume", "Take or Skip"], answer: 1, explain: "You review the chart context first. Entry, invalidation and position size come after the context looks acceptable." },
          { q: "A candidate passes every check except 'risk/reward at least 1:2'. What should you do under your written rules?", options: ["Take it with a smaller size", "Skip it, or wait for a better entry or a tighter stop", "Remove the rule"], answer: 1, explain: "A smaller position does not fix a poor ratio. Follow the written rule. Do not change rules because a stock looks attractive." },
          { q: "Out of 18 screener names, you take 2 trades. What does this tell you?", options: ["Your review is probably too strict", "Your review is working as a filter", "The screener is broken"], answer: 1, explain: "Most shortlist names should fail some check. Taking few trades means the checklist is doing its job." }
        ] },
        { callout: { k: "g", t: "Today's rule", d: "Screener result does not mean Buy. Every candidate requires manual chart review." } }
      ]
    }
  ]
});
