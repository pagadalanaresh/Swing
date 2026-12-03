window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* ===================== DAY 16 — SUPPORT ===================== */
BOOK.days[16] = {
  title: "Support",
  time: "45–60 min",
  learn: [
    "Spot a support zone where buyers keep stepping in",
    "Count how many times price reacted there",
    "Say why support is a place to watch, not an automatic buy",
    "Place a stop below support instead of guessing"
  ],
  why: "Many beginners buy at support. If the support is real, you can plan a stop that makes sense. If it is not real, you are only guessing.",
  see: { v: { chart: "support-bounces", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look at the bottoms. Do not read the labels yet." },
  ask: {
    q: "Price keeps falling to the same low area and bouncing up. What do we call that area?",
    options: ["Resistance", "Support", "A trendline"],
    answer: 1,
    explain: "Support. It is a price area where buyers stepped in again and again. Price fell to it three times and bounced three times."
  },
  explain: [
    "**Support** is a price area where buyers have stepped in before. Price falls to it, then bounces.",
    "Why does this happen? Some buyers see a bargain there. Traders who missed the last bounce buy again. Sellers who made a profit may buy back.",
    "More bounces make the area more important. Two touches are a hint. Three touches are a clear zone.",
    "Support is not a promise. If many sellers arrive, price falls through it. That is why every support trade needs a stop below the zone."
  ],
  terms: [
    { t: "Support", d: "A price area where buyers have stepped in before and price bounced." },
    { t: "Bounce", d: "A rise in price after it reaches a support area." }
  ],
  ex1: {
    title: "Three clean bounces",
    v: { chart: "support-bounces" },
    text: "Hypothetical Example. ABC Ltd. fell to about ₹100 three times and bounced each time. The area from ₹99 to ₹102 is the support zone. Each bounce gave buyers more confidence.",
    points: ["✓ Three clear bounces", "✓ All bounces came from the same area", "✓ Price moved up and away each time"]
  },
  ex2: {
    title: "Support inside an uptrend",
    v: { chart: "s-sr-bounce" },
    text: "Hypothetical Example. XYZ Ltd. is in an uptrend. It pulled back to a zone that held twice before. The trader waited for a bounce candle, then bought. The stop went just below the zone.",
    points: ["✓ Trend is up", "✓ Zone has three earlier reactions", "✓ Entry came AFTER the bounce showed up", "✓ Stop sits below the zone"]
  },
  bad: {
    title: "Buying a falling knife",
    v: { chart: "s-sr-knife" },
    text: "Hypothetical Example. This stock is falling fast and drops into an old support zone. A beginner thinks, “It is at support, so I buy.” But the trend is down and sellers are strong. Support broke and price kept falling.",
    points: ["✕ Strong downtrend", "✕ No bounce yet — only hope", "✕ Support was already weak"]
  },
  failed: {
    title: "A good support trade that lost",
    v: { chart: "breakdown" },
    text: "Hypothetical Example. XYZ Ltd. bounced from support three times. A trader bought the next bounce with a stop below the zone. This time sellers won. Price closed below support on heavy volume. The stop was hit for a loss of 1R. The idea was reasonable. The loss was part of the plan.",
    points: ["The stop limited the damage to 1R", "The trader did not move the stop down", "A zone can fail. Plan for it before you buy"]
  },
  challenge: {
    v: { chart: "challenge-support", ans: true },
    q: "Where is the support zone? Give the rough price range.",
    steps: ["Look at the lows.", "Which lows are near the same price?", "Draw a band, not a thin line."],
    answer: "The support zone is about ₹99 to ₹103. Price bounced from this area three times (the lows near ₹100 to ₹102). Draw it as a band from just under the lowest wick to just above the highest low."
  },
  practice: {
    task: "Open a daily chart of any stock. Mark every swing low from the last six months. Find two or more lows at about the same price. Draw a support zone and write how many times price reacted there.",
    steps: ["Pick one chart", "Mark swing lows", "Find lows at similar prices", "Draw a band and count the bounces"],
    answer: "A good answer has a band (not one thin line), at least two reactions, and a note about the trend (up, down or sideways). If you only found one touch, write “weak support” and move on."
  },
  quiz: [
    { q: "What makes a support zone more reliable?", options: ["It has been touched once", "Price reacted there several times", "It is a round number"], answer: 1, explain: "Several reactions show that many buyers care about that area. One touch is only a hint." },
    { q: "Price falls into an old support zone during a fast, strong downtrend. What is the best action?", options: ["Buy immediately", "Wait for a reaction or skip", "Double your size"], answer: 1, explain: "A strong downtrend can slice through support. Wait for a bounce or skip the trade." },
    { q: "Where should a stop for a support-bounce trade go?", options: ["Above the zone", "At the middle of the zone", "Just below the zone"], answer: 2, explain: "If price closes below the zone, the idea is wrong. That is where the trade becomes invalid." },
    { q: "Support means price will always bounce.", options: ["True", "False"], answer: 1, explain: "False. Support is only an area where buyers appeared before. It can fail, so you need a stop." }
  ],
  rule: "Support is a zone where buyers showed up before: watch it, wait for a reaction, and put your stop below it."
};

/* ===================== DAY 17 — RESISTANCE ===================== */
BOOK.days[17] = {
  title: "Resistance",
  time: "45–60 min",
  learn: [
    "Spot a resistance zone where sellers keep appearing",
    "See why price stalls at a ceiling",
    "Tell a real ceiling from random highs",
    "Know what to do when price reaches resistance"
  ],
  why: "Resistance tells you where a rise may stall. It helps you choose targets and avoid buying right under a wall of sellers.",
  see: { v: { chart: "resistance-rejects", lab: false }, cap: "Hypothetical Example — ABC Ltd. daily chart. Look at the tops. Do not read the labels yet." },
  ask: {
    q: "Price keeps rising to the same high area and falling back. What is that area?",
    options: ["Support", "Resistance", "A channel"],
    answer: 1,
    explain: "Resistance. Sellers appeared at this area three times. Each time price was pushed back down."
  },
  explain: [
    "**Resistance** is a price area where sellers have appeared before. Price rises to it, then turns down.",
    "Why? Traders who bought higher earlier want to get out “at breakeven”. Other traders take profits there. Short sellers also join in.",
    "Think of it as a ceiling. Price can bump the ceiling many times. Each bump uses up some buying power.",
    "Resistance is also not a promise. If buyers are strong enough, price breaks through. We will study that in the breakout lessons."
  ],
  terms: [
    { t: "Resistance", d: "A price area where sellers have appeared before and price turned down." },
    { t: "Rejection", d: "A sharp turn down from an area, showing sellers won that day." }
  ],
  ex1: {
    title: "A rejection candle at the ceiling",
    v: { chart: "shooting-star-resistance" },
    text: "Hypothetical Example. ABC Ltd. rose into a ceiling near ₹122 to ₹127. A shooting star candle appeared there. Price then fell. The ceiling held and sellers won.",
    points: ["✓ Uptrend ran into a known zone", "✓ Long upper wick shows rejection", "✓ Price turned down afterwards"]
  },
  ex2: {
    title: "A flat ceiling tested again and again",
    v: { chart: "triangle-asc" },
    text: "Hypothetical Example. XYZ Ltd. tested the same ceiling near ₹121 four times. Each time it pulled back, but the lows kept rising. On the next push it broke out on higher volume.",
    points: ["✓ Four tests of the same level", "✓ Pullbacks kept getting shallower", "Breaking resistance is a different lesson (Day 20)"]
  },
  bad: {
    title: "Resistance drawn everywhere",
    v: { chart: "range-choppy" },
    text: "Hypothetical Example. A beginner draws five lines across this messy chart and calls each one resistance. Price ignores them. A level only counts when price clearly reacted there more than once.",
    points: ["✕ No clear repeated reaction", "✕ Too many lines", "✕ Lines drawn to fit the story"]
  },
  failed: {
    title: "Breakout above resistance that lost",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. PQR Ltd. had resistance near ₹118. Price closed above it and a trader bought at ₹121 with a stop at ₹116. Risk was ₹5 a share. Price fell back, the stop hit and the loss was 1R. The setup was reasonable. The stop kept the loss small.",
    points: ["Entry ₹121, stop ₹116, risk ₹5/share", "Loss was exactly 1R", "Accepting the loss is part of trading"]
  },
  challenge: {
    v: { chart: "challenge-resistance", ans: true },
    q: "Where is the resistance zone? Give the rough price range.",
    steps: ["Look at the highs.", "Which highs are near the same price?", "Draw a band above them."],
    answer: "The resistance zone is about ₹118 to ₹123. Price turned down from the area three times (highs near ₹120). Draw the band from just under the lowest high to just above the highest wick."
  },
  practice: {
    task: "Open a daily chart of any stock. Find one place where price turned down from a similar high at least twice. Draw the resistance zone. Write down where a buyer would NOT want to enter, and why.",
    steps: ["Choose a chart", "Mark swing highs", "Draw one resistance band", "Note the risk of buying just below it"],
    answer: "A good answer shows a band with two or more rejections. The reason a buyer should be careful: buying right under resistance leaves little room to profit before sellers appear, so the risk/reward is poor."
  },
  quiz: [
    { q: "Which words best describe resistance?", options: ["Price floor", "Price ceiling", "Price magnet"], answer: 1, explain: "Resistance is a ceiling. It is the area where rising price has met sellers before." },
    { q: "Why do traders sell near resistance?", options: ["Some want to exit at breakeven", "The exchange closes", "It is always overpriced"], answer: 0, explain: "Many buyers who bought higher earlier are happy to exit near their entry. Others take profits." },
    { q: "A level touched once by accident counts as strong resistance.", options: ["True", "False"], answer: 1, explain: "False. A strong level has repeated reactions. One touch is only a note on the chart." },
    { q: "You want to buy a stock trading just below resistance. What is the main concern?", options: ["Little room to rise before sellers", "Volume is too high", "The candle is green"], answer: 0, explain: "A buy just below a ceiling gives limited reward for the risk, unless the stock breaks out with strength." }
  ],
  rule: "Resistance is a ceiling where sellers appeared before: do not buy right under it without a plan."
};

/* ===================== DAY 18 — ZONES, NOT EXACT LINES ===================== */
BOOK.days[18] = {
  title: "Zones, Not Exact Lines",
  time: "45–60 min",
  learn: [
    "Draw support and resistance as a zone, not a thin line",
    "See why price pokes slightly past a level and returns",
    "Make the zone narrow enough to be useful",
    "Place a stop outside the zone"
  ],
  why: "Price is never exact. Buyers and sellers do not agree on one number. If you trade with a thin line, normal noise will stop you out again and again.",
  see: { v: { chart: "zone-not-line", lab: false }, cap: "Hypothetical Example — ABC Ltd. The lows are not at one exact price. Look at how far they spread." },
  ask: {
    q: "The lows are near ₹100, ₹98.8, ₹101.8 and ₹100.5. What is the best way to mark this support?",
    options: ["One thin line at ₹100", "A zone of about ₹97 to ₹103", "Do not mark anything"],
    answer: 1,
    explain: "A zone. The lows spread over a few rupees. A zone covers the normal wicks. A thin line at ₹100 would be wrong most of the time."
  },
  explain: [
    "Support and resistance are **zones**. They are like a road, not a thin line.",
    "Wicks often poke through the level. The candle body usually shows where traders really settled.",
    "Draw the zone from the lowest wick to the highest cluster of lows. Not too wide, not too thin.",
    "A good zone is narrow enough to place a stop. If your zone is huge, your risk will be huge."
  ],
  terms: [{ t: "Zone", d: "A band of prices (for example ₹97 to ₹103) where buyers or sellers tend to act." }],
  ex1: {
    title: "Four lows, one zone",
    v: { chart: "zone-not-line" },
    text: "Hypothetical Example. The four lows landed at different prices. The shaded band catches all of them. The thin dashed line at ₹100 is too exact. Price pierced it more than once and still bounced.",
    points: ["✓ Band covers every low", "✓ Wicks poke below the line", "✓ Price still bounced from the zone"]
  },
  ex2: {
    title: "A stop placed outside the zone",
    v: { trade: { name: "ABC Ltd.", entry: 106, stop: 95, target: 128 }, cap: "Hypothetical Example. Zone ₹97–₹103. Stop sits below the zone at ₹95." },
    text: "Hypothetical Example. ABC Ltd. bounced from the ₹97–₹103 zone. The trader bought at ₹106 after the bounce. The stop is ₹95, below the zone. Risk is ₹11 a share and reward is ₹22 a share. That is 1:2.",
    points: ["Risk ₹11/share", "Reward ₹22/share", "Risk/Reward 1:2"]
  },
  bad: {
    title: "Three ways to draw it (only one works)",
    v: {
      table: {
        head: ["Method", "Stop placed at", "What happens"],
        rows: [
          ["Thin line at ₹100", "₹99.50", "A wick to ₹98.80 hits the stop. Price then bounces without you"],
          ["Zone ₹97–₹103", "₹95", "Normal wicks do not hit the stop. Risk is acceptable"],
          ["Huge zone ₹85–₹115", "₹83", "Risk per share is too big. You can only buy a few shares"]
        ]
      },
      cap: "Hypothetical Example. The thin line and the huge zone both cause trouble."
    },
    text: "Hypothetical Example. Beginners make two mistakes. They draw a line that is too thin, or a zone that is too wide. Both lead to poor trades.",
    points: ["✕ Too thin = stopped out by noise", "✕ Too wide = stop is too far away", "✓ Just wide enough to cover normal wicks"]
  },
  failed: {
    title: "A zone trade that still lost",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader bought at ₹100 inside a good zone. The stop was ₹95. Price drifted lower and the stop was hit for −1R. The zone was drawn correctly and the stop was placed correctly. This time the zone just did not hold.",
    points: ["Entry ₹100, stop ₹95", "Loss = 1R", "Zones can fail. Size small enough to accept it"]
  },
  challenge: {
    v: { chart: "range-base", ans: true },
    q: "Draw TWO zones on this sideways chart: a support zone and a resistance zone. Give rough price ranges.",
    steps: ["Find the repeated lows.", "Find the repeated highs.", "Draw a band, not a line, around each group."],
    answer: "Support zone: about ₹100.5 to ₹104. Resistance zone: about ₹110.5 to ₹114. Price bounced between these bands several times, so each is a zone, not a single price."
  },
  practice: {
    task: "Pick a stock chart. Find one support area. First draw a thin line. Then redraw it as a zone that covers the wicks. Write down how many times the wicks went past your thin line.",
    steps: ["Draw the thin line", "Count wicks that pierce it", "Redraw as a zone", "Place a stop below the zone"],
    answer: "Most learners find that several wicks pierce the thin line, but the zone still holds. This shows why the zone, not the line, is the better tool. Your stop should sit below the whole zone."
  },
  quiz: [
    { q: "Why are zones better than thin lines?", options: ["They look neater", "Price is noisy and wicks often pierce a line", "Brokers require them"], answer: 1, explain: "Price is not exact. Wicks often go through a thin line while the area still holds." },
    { q: "A zone that is far too wide causes which problem?", options: ["Risk per share becomes too big", "More signals", "No stop is needed"], answer: 0, explain: "A very wide zone forces a far stop. That means high risk per share and a very small position." },
    { q: "Where should the stop go for a long trade bought near a support zone?", options: ["Inside the zone", "Below the whole zone", "At the zone top"], answer: 1, explain: "If price moves below the whole zone, buyers have lost control there. That is where the idea is wrong." }
  ],
  rule: "Mark levels as zones, then put the stop outside the zone."
};

/* ===================== DAY 19 — ROLE REVERSAL ===================== */
BOOK.days[19] = {
  title: "Role Reversal",
  time: "45–60 min",
  learn: [
    "See old resistance turn into new support",
    "See old support turn into new resistance",
    "Explain why this happens in simple words",
    "Know when role reversal does NOT work"
  ],
  why: "Many good swing trades happen at a level that was broken earlier. If you understand role reversal, you will know where to look for pullback entries and where to place your stop.",
  see: { v: { chart: "role-reversal-up", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price tested a level, broke above it and later came back to it." },
  ask: {
    q: "Price broke above the old ceiling near ₹110, then fell back to ₹110. What did the old ceiling do?",
    options: ["It acted as support and price bounced", "It acted as resistance again", "It disappeared"],
    answer: 0,
    explain: "It acted as support. This is role reversal: old resistance became new support, and buyers defended it."
  },
  explain: [
    "**Role reversal** means a broken level changes jobs. Old resistance can become support. Old support can become resistance.",
    "Why? After a breakout, buyers who missed the move wait for a pullback. They are happy to buy near the old ceiling.",
    "Sellers who were trapped at the ceiling are also relieved to exit near that price. Their selling stops.",
    "It works often, but not always. If price comes back and closes below the level, the role reversal failed."
  ],
  terms: [{ t: "Role reversal", d: "When broken resistance becomes support, or broken support becomes resistance." }],
  ex1: {
    title: "Resistance becomes support",
    v: { chart: "role-reversal-up" },
    text: "Hypothetical Example. ABC Ltd. failed at ₹110 three times. Then it broke out. Later, price fell back to ₹110 and bounced. The old ceiling became a floor.",
    points: ["✓ Three tests of the ceiling", "✓ Strong breakout", "✓ Retest held and price rose again"]
  },
  ex2: {
    title: "Support becomes resistance",
    v: { chart: "role-reversal-down" },
    text: "Hypothetical Example. XYZ Ltd. held at ₹100 for weeks. Then price broke below it. Later, it rallied back to ₹100 and was rejected. The old floor became a ceiling.",
    points: ["✓ Old support broken", "✓ Rally back stalled at the same area", "✓ Price fell again"]
  },
  bad: {
    title: "Assuming the retest always holds",
    v: { chart: "retest-fail" },
    text: "Hypothetical Example. PQR Ltd. broke above ₹118. A beginner bought the first touch of the old level without waiting for confirmation. This time price fell right through it. Role reversal is a possibility, not a rule.",
    points: ["✕ No confirmation candle", "✕ No stop planned", "✕ Believed the pattern always works"]
  },
  failed: {
    title: "Valid retest, still a loss",
    v: { chart: "trade-loss-1r" },
    text: "Hypothetical Example. The trader waited for the retest, saw a bounce candle and bought at ₹100 with a stop at ₹95. Price then slid and hit the stop. Loss: 1R. The plan was correct. The market simply did not follow.",
    points: ["Waited for confirmation ✓", "Stop at ₹95 ✓", "Loss was accepted without anger ✓"]
  },
  challenge: {
    v: { chart: "breakout-retest-good", ans: true },
    q: "Find the old resistance (now support). Where did price retest it? Where would your stop go?",
    steps: ["Find the high that price broke.", "Find the pullback to that area.", "Place the stop below the zone."],
    answer: "The old resistance zone is about ₹117 to ₹120. Price broke above it, pulled back to the zone and held on the retest, then rose again. A stop would go just below the zone, near ₹115.5."
  },
  practice: {
    task: "Find a stock chart where price broke above a clear level. Mark the level. Look for a pullback to it. Write what price did when it came back: held, wicked below and recovered, or failed.",
    steps: ["Find a breakout", "Mark the old level", "Find the pullback", "Write what happened"],
    answer: "There is no single right answer, but your note should say whether the old level acted as support, and whether the first touch or a later candle gave a clearer entry. Keep these screenshots. They train your eye."
  },
  quiz: [
    { q: "What is role reversal?", options: ["A stock changing its sector", "A broken level swapping jobs", "A candle that reverses"], answer: 1, explain: "Broken resistance can become support. Broken support can become resistance. The level changes its job." },
    { q: "After a breakout, price falls back to the old ceiling. What do you want to see before buying?", options: ["Nothing — buy blindly", "A sign buyers are defending it", "Lower volume only"], answer: 1, explain: "Look for a bounce candle or strong close from the old level. This shows buyers are defending it." },
    { q: "Price closes clearly below the old level after a retest. What does that mean?", options: ["Role reversal worked", "Role reversal failed", "Volume is high"], answer: 1, explain: "A clear close back through the level means buyers did not defend it. The idea failed." },
    { q: "Which price level would normally act as resistance after a breakdown?", options: ["The old support", "The old low volume area", "Any round number"], answer: 0, explain: "After a breakdown the old support often becomes the new ceiling on a rally back." }
  ],
  rule: "A broken level can swap jobs, but only trade the retest when buyers show they are defending it."
};

/* ===================== DAY 20 — BREAKOUT AND BREAKDOWN ===================== */
BOOK.days[20] = {
  title: "Breakout and Breakdown",
  time: "50–70 min",
  learn: [
    "Define a breakout and a breakdown in simple words",
    "Tell a close beyond the level from an intraday wick",
    "See why volume matters",
    "Decide if a breakout is strong or weak"
  ],
  why: "Breakouts are one of the most popular swing setups. They are also where beginners get trapped most. A clear rule for “what counts” keeps you out of weak ones.",
  see: { v: { chart: "breakout-close", lab: false }, cap: "Hypothetical Example — ABC Ltd. Price has hit the same ceiling many times. Watch what happens on the last big candle." },
  ask: {
    q: "On the big candle, price closed well above the ceiling and volume jumped. What is this?",
    options: ["A strong breakout", "A weak breakout", "A range"],
    answer: 0,
    explain: "A strong breakout. The candle closed clearly above resistance, and volume jumped. Many buyers joined."
  },
  explain: [
    "A **breakout** is when price closes above resistance. A **breakdown** is when price closes below support.",
    "A close matters more than a wick. A wick can poke above and return. A close shows where price settled when the day ended.",
    "Volume adds proof. More traders joining makes the move more believable.",
    "Strong signs: clear level, tight base, strong close, volume jump. Weak signs: only a wick, low volume, messy chart."
  ],
  terms: [
    { t: "Breakout", d: "A close above a resistance area." },
    { t: "Breakdown", d: "A close below a support area." }
  ],
  ex1: {
    title: "A strong breakout",
    v: { chart: "breakout-close" },
    text: "Hypothetical Example. ABC Ltd. tested ₹110 several times. Then it closed near ₹119 with about three times the normal volume. That is a strong close above a clear level.",
    points: ["✓ Clear level tested before", "✓ Close well above the zone", "✓ Volume spike"]
  },
  ex2: {
    title: "A breakdown below support",
    v: { chart: "breakdown" },
    text: "Hypothetical Example. XYZ Ltd. held ₹100 many times. Then it closed far below it on high volume. Buyers gave up. Long traders should stay away.",
    points: ["✓ Clear support lost", "✓ Close well below the zone", "✓ Heavy volume"]
  },
  bad: {
    title: "A wick, not a breakout",
    v: { chart: "breakout-wick" },
    text: "Hypothetical Example. PQR Ltd. spiked above ₹110 during the day, but the candle closed back below. Volume was low. Traders who bought the spike were trapped.",
    points: ["✕ Close back inside the range", "✕ Long upper wick", "✕ Weak volume"]
  },
  failed: {
    title: "A valid breakout that failed",
    v: { chart: "failed-breakout-stop" },
    text: "Hypothetical Example. The breakout met the rules: clear level, strong close. The trader bought at ₹121 with the stop at ₹116. Price reversed and the stop was hit. Loss: 1R. Even strong-looking breakouts fail sometimes.",
    points: ["Rules were followed ✓", "Stop did its job ✓", "A single loss does not prove the rules wrong"]
  },
  challenge: {
    v: { chart: "challenge-breakout", ans: true },
    q: "Is this breakout strong or weak? Give two reasons.",
    steps: ["Where did the candle close?", "What did volume do?", "Was the level clear before?"],
    answer: "Strong. The candle closed well above the resistance zone (about ₹110 to ₹114) and volume rose sharply. The level was tested several times before, so many traders were watching it."
  },
  takeskip: {
    v: { chart: "breakout-vol-weak" },
    facts: {
      Market: "NIFTY 50: sideways, no clear direction",
      Sector: "Neutral",
      Trend: "Stock rose earlier, but the base is loose",
      Setup: "Breakout above ₹112 on low volume",
      Entry: "₹114",
      Stop: "₹108",
      Exit: "₹120 (next level)",
      "Risk/Reward": "1:1"
    },
    answer: "skip",
    explain: "Skip. Volume is weak, the market gives no help and reward only equals risk (₹6 risk for ₹6 reward). The rules ask for a strong close with volume and at least 1:2. This setup breaks two of them."
  },
  practice: {
    task: "Find three breakouts on any daily chart. For each, write: level, close above or only a wick, volume higher than recent days yes or no, and “strong” or “weak”.",
    steps: ["Pick a chart", "Find three breakouts", "Fill the 4 notes", "Mark each strong or weak"],
    answer: "Strong = close clearly beyond the zone plus higher volume. Weak = only a wick, or close barely beyond, or low volume. If most of your breakouts look weak, that is normal: weak ones are common."
  },
  quiz: [
    { q: "What counts as a breakout in our rules?", options: ["Any wick above resistance", "A close above resistance", "Price touching resistance"], answer: 1, explain: "We use closes. A wick can poke above and return. A close shows where traders settled." },
    { q: "A breakout candle with low volume is…", options: ["More trustworthy", "Less trustworthy", "Better than high volume"], answer: 1, explain: "Low volume means few traders joined. It is easier for the move to fail." },
    { q: "A breakdown is…", options: ["A close below support", "A close above resistance", "A gap up"], answer: 0, explain: "A breakdown happens when price closes below a support zone." },
    { q: "A breakout that followed all the rules lost money. What should you conclude?", options: ["The rules are useless", "One loss is normal; judge many trades", "Never trade breakouts"], answer: 1, explain: "Even good setups lose. One loss says very little. You judge a rule set over many trades." }
  ],
  rule: "Only a close beyond the level counts, and volume should agree."
};

/* ---- checkpoint-free file: Days 16–20 end here ---- */
