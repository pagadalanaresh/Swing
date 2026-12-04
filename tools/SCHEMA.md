# Content authoring guide — "Swing Trading: From Zero to Confident"

You are writing REAL educational content (no placeholders) for a static, interactive 90‑day swing‑trading book for **complete beginners**, focused on **Indian cash equities (NSE/BSE; NIFTY 50, NIFTY BANK, NIFTY IT)**. Content lives in plain JS data files in `js/data/` and is rendered by the reader engine (page‑flip book). You only write data files. Do **not** edit any other file.

## Non‑negotiable rules
1. **Education only.** No stock tips, no promised returns, never say a strategy "always works/guaranteed". Use "let us test whether these exact rules showed a useful historical edge".
2. **Never invent historical prices.** Use **ABC Ltd., XYZ Ltd., PQR Ltd.** with prices clearly hypothetical. Start each example's `text` with **"Hypothetical Example."** (or "Example / Synthetic Data." for generated results). You may *mention* real names (Reliance, HDFC Bank, Infosys, NIFTY BANK…) for context/benchmarks/vocabulary but **no real prices, dates or performance**.
3. **Teaching style = Look → Understand → Practice → Decide → Check answer → Repeat.** Chart/example first, short explanation after. Target ~20% explanation, 60% examples/charts, 20% practice/quizzes. Don't write essays.
4. **Basic English.** Short sentences (≈12 words), short paragraphs (≤ 3 sentences, ≤ 60 words each), explain every technical term the first time it appears. Rupee examples use ₹ and Indian formatting where helpful (₹5,00,000).
5. **Good, bad AND failed examples.** A *failed* example is a reasonable setup that still lost (and the trader accepted the loss correctly). Be honest about losses, costs, slippage, overnight gaps.
6. Cash equity, long side first. **No futures/options/leverage/margin** in the beginner curriculum.
7. **No placeholders**: never write TODO/TBD/"coming soon"/"chart goes here". Every visual must be a real visual (see below).
8. Accessibility: never rely on colour alone — use words/symbols (✓ ✕ ▲ ▼) in text.
9. Rules are phrased as testable statements. Stops are **invalidation points**, not random percentages.
10. Formulas: position size = accepted trade risk ÷ risk per share; R = result ÷ initial risk; expectancy = (win% × avg win R) − (loss% × avg loss R).

## Visuals (`v`) — every example needs one
Exactly one key per visual object:
* `{chart:"preset-id", lab:false?, ans:false?, cap:"caption?"}` — SVG candlestick chart from the preset library. **Run `node tools/test-charts.js catalog`** to see all preset ids + what each one shows. Pick presets that *really illustrate your point* and read each preset's description. Annotation labels (support, HH, entry…) are baked into presets; they can be hidden by the reader. For **challenge charts** set `ans:true` — the preset's annotations stay hidden until the learner presses Show Answer, so choose a preset whose annotations ARE the answer (e.g. `challenge-*` presets, or a normal preset whose labels you then describe in `challenge.answer`). For "see it first" use `lab:false` (labels hidden until the learner answers).
* `{flow:["Step 1","Step 2",…], cap}` — horizontal process diagram (use for non‑chart topics: market structure, order journey, workflows).
* `{steps:[…], cap}` — vertical numbered process.
* `{table:{head:[…], rows:[[…],…]}, cap}` — comparison tables (row length must equal head length).
* `{cards:[{t:"Title", d:"One‑line description", k:"g|r|a|b|v"}], cap}` — icon cards; k = green/red/amber/blue/violet.
* `{trade:{name:"ABC Ltd.", entry:1000, stop:950, target:1100, capital?:500000, riskPct?:1}, cap}` — draws the risk/reward ladder and computes risk/share, reward/share, R:R (and quantity if capital+riskPct given). Long trades only (stop < entry < target).
* `{equity:[1.5,-1,2,…R multiples], cap}` — equity curve + drawdown (Example / Synthetic Data).
* `{bars:[{l:"Label", v:number, t:"text label?", k:"g|r|a|b"}], cap}` — simple bar comparison.
* `{pair:[visual, visual], cap}` — two visuals side by side (e.g. good vs bad).
* `{text:"…"}` — only for tiny callouts. Not a substitute for a real visual.
Chart lessons must have **real charts**; non‑chart lessons (Day 2, 4, 75…) use flow/table/cards/trade/bars/steps. Prefer 4+ distinct visuals per day.

## Inline text formatting
`**bold**`, `` `code` ``, newline `\n` → line break. No HTML. Glossary terms are auto‑linked by the reader.

## Multiple‑choice object (used everywhere)
`{q:"…", options:["…","…","…"], answer:0‑based index, explain:"Why the answer is right (and why the others are not). ≥ 20 chars."}`
Vary the correct option index (don't always use 0). Include tricky-but-fair distractors. Explanations teach.

## DAY object (`BOOK.days[N]`)
```js
window.BOOK = window.BOOK || { days:{}, checkpoints:{}, chapters:[], screeners:[], takeskip:[] };   // first line of every file
BOOK.days[12] = {
  title:"Higher High and Higher Low",           // use the exact curriculum topic title given to you
  time:"45–60 min",                              // always inside 45–90 min
  learn:["3–5 simple outcomes"],
  why:"2–3 short sentences. Practical.",
  see:{ v:{chart:"uptrend-simple", lab:false}, cap:"Hypothetical Example — …instruction: look first" },   // SEE IT FIRST
  ask:{ q:"What is happening here?", options:[…], answer:0, explain:"…" },                               // WHAT DO YOU SEE? (answering reveals chart labels)
  explain:["short paragraph", "…"],             // SIMPLE EXPLANATION (2–6 short paragraphs, 20% of the lesson)
  terms:[{t:"Higher Low", d:"definition"}],     // optional
  ex1:{ title, v:<visual>, text:"Hypothetical Example. …", points:["✓ …","✓ …"] },   // EXAMPLE 1  (good)
  ex2:{ … },                                     // EXAMPLE 2  (different market condition or second angle)
  bad:{ … },                                     // BAD EXAMPLE: looks attractive but should be avoided
  failed:{ … },                                  // FAILED EXAMPLE: valid setup that still lost. null ONLY if truly inapplicable
  challenge:{ v:{chart:"challenge-hh-hl", ans:true}, q:"…", steps:["…"], answer:"Full worked answer." },  // CHART CHALLENGE
  takeskip:{ v:<visual>, facts:{Market:"…",Sector:"…",Trend:"…",Setup:"…",Entry:"₹…",Stop:"₹…",Exit:"…","Risk/Reward":"1:2"}, answer:"take"|"skip", explain:"…" },  // optional ("when appropriate"; REQUIRED on checkpoint/assessment days)
  identify:[ {v, q, options, answer, explain}, … ],   // optional extra chart‑ID questions (assessment days)
  practice:{ task:"specific task", steps:["…"], answer:"model answer / what to check — shown via Show Answer" },
  widget:"possize" | "rr" | "expectancy",       // optional: embeds the interactive calculator on the practice page
  quiz:[ 3–5 mcq objects ],                       // QUICK QUIZ with explanations
  rule:"TODAY'S RULE — one sentence."
};
```
Each day is ≈ 700–1100 words of JSON text overall. Keep explanation short; examples carry the lesson. The `challenge` MUST be different from the `see`/`ex` charts when possible and the learner must be able to solve it from the chart alone (so the answer needs to match what the preset actually shows — read the preset descriptions!).

## CHECKPOINT object (`BOOK.checkpoints[W]`) — weekly checkpoints after Day 14, 21, 28 … 84
```js
BOOK.checkpoints[2] = { week:2, after:14, title:"Week 2 Checkpoint", topics:["…"],
  review:[{day:11, why:"Review this if you missed the swing‑high question"}, …],   // 3+ links to lessons that need review
  quiz:[ exactly 5 mcq ],
  identify:[ exactly 3 {v:{chart…}, q, options, answer, explain} ],
  takeskip:{ v, facts:{…}, answer, explain } };
```
(Week 1 = Day 7 which is itself the checkpoint lesson; its `identify` and `takeskip` go on the Day 7 object.)

## CHAPTER object (bonus parts) — `BOOK.chapters.push({...})`
```js
BOOK.chapters.push({ id:"strat-01", part:"Bonus: Strategy Playbook", title:"Strategy 1 — 20 EMA Pullback", order:101, time:"60–90 min",
  pages:[ { title:"Page title", blocks:[ {p:"…"}, {h:"…"}, … ] }, … ] });
```
Block types (exactly one key per block): `p` paragraph · `h` heading · `list` bullets[] · `steps` numbered[] · `v` visual · `ask` mcq · `reveal:{label,text,v?}` Show‑Answer box · `takeskip:{v,facts,answer,explain}` · `callout:{k,t,d}` (k g/r/a/b/v) · `checklist:[…]` (printable strategy card) · `widget` ("possize"|"rr"|"expectancy") · `quiz:[mcq…]` · `code:"text"` (screener pseudo‑code) · `link:{label,to}` (`to` is a hash route like `#/tool/journal`) · `kv:{Label:"value"}` key‑value table.
Each page ≈ 150–400 words max; ≥ 2 pages; mix visuals/ask/reveal blocks. Pages scroll, but keep them skimmable.

## Validate before you finish
`node tools/validate.js js/data/<your-file>.js` → must print `OK — no errors`. Fix every ERROR and heed WARNINGS. Also render‑check charts: `node tools/test-charts.js`. See `tools/example-day.js` for a fully valid Day.
Every file must begin with the `window.BOOK = window.BOOK || {…}` line and only add entries (never overwrite other keys).


## DEEP explanation (`BOOK.deep[N]`) — the longer, richer lesson body
Learners said the explanation was too thin. Every day also gets a DEEP explanation in its own file (`js/data/deep-01-05.js` …). Read the day's existing object first (in `js/data/days-*.js`) so your text matches its charts, terms and numbers. Do NOT edit the day files.
```js
window.BOOK = window.BOOK || { days:{}, checkpoints:{}, chapters:[], screeners:[], takeskip:[] };
BOOK.deep = BOOK.deep || {};
BOOK.deep[12] = {
  sections:[                                    // 3–5 sections; each becomes one spread: text left, visual right
    { h:"Short heading (a question or idea)",
      p:["2–4 short paragraphs, each ≤ 60 words, basic English, 12-word sentences.", "…"],   // ≥ 330 words in total across the day
      tipT:"Think of it like this",              // optional title for the analogy box
      tip:"One everyday Indian analogy (cricket, chai stall, kirana shop, auto fare, monsoon, wedding budget…) that makes the idea stick.",
      v:{chart:"uptrend-hh-hl"} }                // REQUIRED visual that shows the section's idea (chart / flow / table / cards / trade / steps / bars)
  ],
  mistakes:["3–5 common beginner mistakes, each with its fix: 'Mistake … → Fix …'"],
  recap:["4–6 one-line takeaways"]
};
```
How to write it: walk the learner step by step (what it is → how to see it on a chart → how to use it → what can go wrong → how it connects to the next lesson). Explain WHY, not just WHAT. Use small worked ₹ examples with correct arithmetic (hypothetical ABC/XYZ Ltd.). Use different visuals in each section (don't repeat the same chart as the lesson's `see`/`ex1`). Never promise results; mention costs, gaps and losses honestly. Validate: `node tools/validate.js js/data/deep-01-05.js`.
