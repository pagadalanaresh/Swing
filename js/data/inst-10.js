window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.chapters.push({
  id: "inst-10",
  part: "Bonus: How Large Institutions Trade",
  title: "Liquidity, Market Impact and Execution",
  order: 210,
  time: "45–60 min",
  pages: [
    {
      title: "Simple idea: size changes the price you get",
      blocks: [
        { callout: { k: "b", t: "SIMPLE IDEA", d: "A very large order can move the price against the trader who is buying or selling. Small orders in liquid stocks barely do." } },
        { v: { table: { head: ["", "Retail order", "Institutional order"], rows: [
          ["Order size (Hypothetical Example)", "₹50,000", "₹50 crore"],
          ["Stock's average daily traded value (Hypothetical)", "₹100 crore", "₹100 crore"],
          ["Share of the day's trading", "0.005%", "50%"],
          ["Likely execution", "Usually easy", "Needs staged execution"]
        ] }, cap: "Example / Synthetic Data. ₹50,000 ÷ ₹100 crore = 0.005%. ₹50 crore ÷ ₹100 crore = 50%." } },
        { ask: { q: "Which order is more likely to move the price while it is being filled?", options: ["₹50,000 in a liquid stock", "₹50 crore in the same stock", "Both equally"], answer: 1, explain: "₹50 crore would be half of the stock's daily trading in this example. Buyers have to find sellers, and the price may rise as they do. This effect is called market impact." } },
        { callout: { k: "g", t: "GENERAL INSTITUTIONAL PRACTICE", d: "Large investors usually split big orders into smaller pieces and trade them over time. This helps them avoid pushing the price too much." } }
      ]
    },
    {
      title: "Key words in plain English",
      blocks: [
        { v: { cards: [
          { t: "Liquidity", d: "How easily you can buy or sell without moving the price.", k: "b" },
          { t: "Bid / ask spread", d: "Bid is the highest price a buyer offers. Ask is the lowest price a seller wants. The gap is the spread.", k: "a" },
          { t: "Slippage", d: "The gap between the price you expected and the price you got.", k: "r" },
          { t: "Market impact", d: "Your own order pushing the price. Matters most for large orders.", k: "v" },
          { t: "Order slicing", d: "Splitting one big order into many small orders.", k: "g" }
        ], cap: "Concept level only. This is not an algorithm course." } },
        { callout: { k: "a", t: "SIMPLIFIED EDUCATIONAL EXAMPLE", d: "Hypothetical Example. ABC Ltd. bid ₹999.50, ask ₹1,000.50. The spread is ₹1. If you buy at market and get ₹1,000.70 on average, slippage is ₹0.20 against the ask, or ₹0.70 against the mid price of ₹1,000." } },
        { reveal: { label: "Show answer: what is the spread cost of one round trip?", text: "You buy at the ask and sell at the bid. With a ₹1 spread, you give up about ₹1 per share for a full buy-and-sell, before brokerage and taxes. Half of it is lost on each side." } }
      ]
    },
    {
      title: "VWAP and TWAP at a concept level",
      blocks: [
        { p: "Two well-known ideas for slicing an order. They are **concepts**, not secret strategies." },
        { v: { table: { head: ["Idea", "What it means", "Example (Hypothetical, 10,000 shares)"], rows: [
          ["TWAP (time-weighted)", "Spread the order evenly over time", "5 hours × 2,000 shares per hour"],
          ["VWAP (volume-weighted)", "Trade more when the market normally trades more", "3,000 + 1,000 + 1,000 + 2,000 + 3,000 shares across the day"]
        ] }, cap: "Both examples add up to 10,000 shares. Example / Synthetic Data." } },
        { callout: { k: "g", t: "PUBLICLY DOCUMENTED FACT", d: "VWAP means volume-weighted average price and TWAP means time-weighted average price. Both are widely described in market-structure education as benchmarks and as ways to slice orders." } },
        { callout: { k: "r", t: "WHAT NOT TO COPY", d: "Do not try to build execution algorithms or copy how institutions trade. Your orders are small. The useful lesson is simple: trade liquid stocks and count costs." } },
        { ask: { q: "Why would an institution use more shares in the busy hours of the day?", options: ["Because busy hours always have higher prices", "Because more trading volume can absorb the order with less impact", "Because the rules force it"], answer: 1, explain: "More volume means more buyers and sellers. A bigger slice is less likely to push the price. This is the idea behind a volume-weighted schedule." } }
      ]
    },
    {
      title: "Why retail traders should still care",
      blocks: [
        { p: "Your order is small, but in **thinly traded stocks** even small orders can move the price. Wide spreads also eat into every trade." },
        { v: { pair: [
          { table: { head: ["Liquid stock", "Value"], rows: [["Spread", "₹1"], ["Slippage each side", "₹0.70"], ["Round trip", "₹1.40/share"], ["Risk per share", "₹50"], ["Cost in R", "0.028R"]] }, cap: "Hypothetical Example" },
          { table: { head: ["Thin stock", "Value"], rows: [["Spread", "₹6"], ["Slippage each side", "₹3"], ["Round trip", "₹6/share"], ["Risk per share", "₹50"], ["Cost in R", "0.12R"]] }, cap: "Hypothetical Example" }
        ], cap: "Cost in R = round-trip cost ÷ risk per share. Example / Synthetic Data." } },
        { reveal: { label: "Show answer: what does 0.12R per trade do to an edge?", text: "In the earlier example, expectancy was +0.35R per trade. Taking away 0.12R leaves +0.23R. Over 100 trades, costs would remove 12R. If the edge is smaller, costs can erase it. That is why backtests must include realistic costs and slippage." } },
        { callout: { k: "a", t: "Also remember", d: "Gaps and fast markets can fill you far from your price. A stop order is not a guaranteed price." } }
      ]
    },
    {
      title: "Backtest exercise, Take or Skip, quiz",
      blocks: [
        { steps: ["Pick one setup and freeze the rules.", "Run the backtest with zero costs and record R.", "Run it again with a cost of 0.05R per trade, then 0.15R per trade.", "Compare expectancy and max drawdown for each cost level.", "Write down the highest cost your edge can survive."] },
        { link: { label: "Open the Backtest Journal", to: "#/tool/journal" } },
        { takeskip: {
          v: { chart: "breakout-close", cap: "Hypothetical Example — a breakout in a thinly traded stock." },
          facts: { Market: "NIFTY 50 constructive", Sector: "Strong", Setup: "Breakout with volume", Liquidity: "Thin: spread ₹6 on a ₹500 stock", Entry: "₹500", Stop: "₹470", "Round-trip cost": "₹12 (₹6 spread + ₹6 slippage)", Exit: "₹560 target" },
          answer: "skip",
          explain: "The risk per share is ₹30, so a ₹12 cost is 0.4R before brokerage. The target gives ₹60 reward (2R), and costs reduce it to about 1.6R net. The chart is fine, but the cost is too big a share of the risk. Prefer a more liquid stock."
        } },
        { quiz: [
          { q: "What is slippage?", options: ["Brokerage charged", "Gap between the expected and the actual price", "A chart pattern"], answer: 1, explain: "Slippage is the difference between the price you expected and the price you received. It is a real cost." },
          { q: "Which is true about a wide bid/ask spread?", options: ["It lowers trading costs", "It raises trading costs", "It is irrelevant to retail traders"], answer: 1, explain: "A wide spread means you give up more on every round trip. It matters even for small orders in thin stocks." },
          { q: "What does market impact mean?", options: ["Your own order moves the price", "The market opens higher", "A stock enters an index"], answer: 0, explain: "Market impact happens when your order is large compared to the available trading, and it pushes the price against you." },
          { q: "What is the retail lesson from VWAP and TWAP?", options: ["Copy their algorithms", "Prefer liquid stocks and include costs in tests", "Trade only at the open"], answer: 1, explain: "VWAP and TWAP are ideas for slicing big orders. The lesson for a small trader is to avoid thin stocks and always model costs." }
        ] }
      ]
    }
  ]
});
