window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.days[12] = {
  title: "Higher High and Higher Low",
  time: "45–60 min",
  learn: [
    "Spot a Higher High (HH) and a Higher Low (HL) on a chart",
    "Say why HH + HL means buyers are in control",
    "Tell an uptrend from a range in under ten seconds"
  ],
  why: "Every swing trade starts with one question: what is the trend? If you can read HH and HL, you can read most uptrends without any indicator.",
  see: { v: { chart: "uptrend-simple", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look at the peaks and the dips. Do not read the labels yet." },
  ask: {
    q: "What is happening on this chart?",
    options: ["Uptrend", "Downtrend", "Sideways range"],
    answer: 0,
    explain: "Uptrend. Each peak is higher than the one before. Each dip is also higher than the one before. Buyers are winning the fight."
  },
  explain: [
    "A **swing high** is a peak. A **swing low** is a dip.",
    "If each new peak is higher, that is a **Higher High (HH)**. If each new dip is higher, that is a **Higher Low (HL)**.",
    "HH + HL together = an uptrend. Buyers pay more each time."
  ],
  terms: [{ t: "Higher Low", d: "A dip that stays above the previous dip." }],
  ex1: {
    title: "Clean uptrend",
    v: { chart: "uptrend-hh-hl" },
    text: "Hypothetical Example. Price makes HH after HH. Every pullback stops above the last dip. This is a clean uptrend.",
    points: ["✓ Three higher highs", "✓ Two higher lows", "✓ Pullbacks are shallow"]
  },
  ex2: {
    title: "Trade plan inside an uptrend",
    v: { trade: { name: "ABC Ltd.", entry: 1000, stop: 950, target: 1100 } },
    text: "Hypothetical Example. The stop sits just below the last higher low (₹950). If price falls below it, the uptrend idea is wrong. Risk is ₹50 a share. Reward is ₹100 a share. That is 1:2.",
    points: ["Risk ₹50/share", "Reward ₹100/share", "Risk/Reward 1:2"]
  },
  bad: {
    title: "Looks like an uptrend, but is not",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. Price goes up and down but never makes a clear HH or HL. Do not call this an uptrend. There is nothing to trade here.",
    points: ["✕ No pattern of higher peaks", "✕ Dips are random"]
  },
  failed: {
    title: "An uptrend that ended",
    v: { chart: "dow-reversal" },
    text: "Hypothetical Example. The trend was real. Then the last high was lower, and price broke the last higher low. A trader with a stop below that low lost 1R and accepted it. The idea was wrong, and the stop did its job.",
    points: ["Lower high = warning", "Break of last HL = trend is in question"]
  },
  challenge: {
    v: { chart: "challenge-hh-hl", ans: true },
    q: "Find the Higher Highs and Higher Lows. What is the trend?",
    steps: ["Circle each peak.", "Circle each dip.", "Is each one higher than the last?"],
    answer: "Three higher highs and two higher lows. The trend is UP."
  },
  practice: {
    task: "Open any daily chart you like. Mark five swing highs and five swing lows with a pen or a screenshot tool. Write HH, HL, LH or LL next to each. Then write one word: Up, Down or Sideways.",
    steps: ["Pick 3 charts", "Mark swings", "Label each", "Write the trend"],
    answer: "Check yourself: if most highs are HH and most lows are HL, the answer is Up. If most are LH and LL, it is Down. If neither pattern is clear, write Sideways and skip it."
  },
  quiz: [
    { q: "Which pair means an uptrend?", options: ["HH and HL", "LH and LL", "HH and LL"], answer: 0, explain: "Higher highs together with higher lows show buyers in control." },
    { q: "Price makes a new high but then falls below the last higher low. What does this suggest?", options: ["Trend is stronger", "The uptrend is in question", "Nothing"], answer: 1, explain: "Breaking the last higher low means the pattern of HL is broken." },
    { q: "A Higher Low is…", options: ["A dip above the last dip", "A peak above the last peak", "Any red candle"], answer: 0, explain: "A higher low is a swing low that sits above the previous swing low." }
  ],
  rule: "No higher highs and higher lows, no uptrend trade."
};
