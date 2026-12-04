window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[46] = {
  sections: [
    {
      h: "The four parts of a breakout setup",
      p: [
        "Think of a breakout as a short story with four parts. First the stock goes up. That is the **trend**. Then it rests. That is the **base**. While it rests, sellers keep appearing at one price. That price is the **resistance**, or ceiling. Finally buyers win and price **closes** above the ceiling. That is the **breakout**.",
        "Each part answers one question. Was there a trend? Is the rest tidy? Where exactly is the ceiling? Did price close above it? If any answer is no, there is no setup yet. You wait. Waiting is also a decision, and it costs nothing."
      ],
      tipT: "Think of it like this",
      tip: "A batter builds an innings (trend), plays a few quiet overs (base), eyes the boundary rope (ceiling), and then clears it for a six (breakout). No rope, no six to measure.",
      v: { steps: ["1. Trend: price was rising into the pause", "2. Base: price moves sideways, tight and tidy", "3. Resistance: one clear ceiling that stopped price before", "4. Breakout: a daily CLOSE above the ceiling", "5. Stop: back inside the base, where the idea is wrong", "6. Target: at least twice the risk away"], cap: "The six-step breakout checklist. Skip the trade if any step is missing." }
    },
    {
      h: "What makes a base tight?",
      p: [
        "A good base is **quiet and tidy**. The highs line up near one price. The lows stay near another. Candles are small. Volume often dries up. Think of a spring being pressed down. A messy base has big random swings and no clear top.",
        "Length matters too. In this course a base lasts from about two weeks to a few months on the daily chart. Too short, and the ceiling has not really been tested. Too long, and the idea may be stale. These are teaching ranges, not laws.",
        "Count the touches. A ceiling that stopped price two or three times is easier to see than one that stopped it once. More touches also make the level easier to write into a rule."
      ],
      v: { chart: "range-base", cap: "Hypothetical Example. Equal highs, equal lows, small candles. This is the tidy base we want to see before a breakout." }
    },
    {
      h: "Why we wait for the close",
      p: [
        "During the day price can spike above the ceiling and fall back. The **wick** only shows a visit. The **close** shows where buyers and sellers agreed when the day ended. That is why most rules use the close.",
        "Example. The ceiling is ₹990. One candle trades up to ₹1,012 but closes at ₹984. That is not a breakout. The next day a candle closes at ₹1,000. Now the ceiling has been cleared on a close, and only now does your rule say yes.",
        "Waiting for the close costs you a small slice of the move. It saves you from many traps. For a beginner that is a fair trade."
      ],
      tipT: "Think of it like this",
      tip: "A shopkeeper counts the day’s cash at night, not at lunchtime. The close is the night count. The wick is only a lunchtime guess.",
      v: { chart: "breakout-wick", cap: "Hypothetical Example. The wick pokes above the ceiling but the candle closes back inside. Rule says: no breakout." }
    },
    {
      h: "Where is the idea wrong, and how late is too late?",
      p: [
        "A breakout idea is wrong when price falls back **inside the base**. So the stop goes just below the ceiling or below the base. You do not pick a random percent. You pick the structure.",
        "Entry distance matters. Say the ceiling is ₹990 and the stop is ₹960. Buying at ₹1,000 risks ₹40 to make ₹80 if the target is ₹1,080. That is 1:2. Chase to ₹1,030 and you risk ₹70 to make only ₹50. That is about 1:0.71. Same setup, worse trade.",
        "Late entries also mean fewer shares for the same ₹5,000 risk: 5,000 ÷ 70 = 71 shares, instead of 125 shares at ₹40 risk. Chasing makes the trade smaller and poorer."
      ],
      v: { trade: { name: "ABC Ltd. (late entry)", entry: 1030, stop: 960, target: 1080, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. A late entry: risk ₹70 a share for ₹50 of reward. Skip this one." }
    },
    {
      h: "A five-question take-or-skip test",
      p: [
        "Before any breakout trade, answer five short questions and write the answers down. If one answer is no, skip and open the next chart.",
        "This test turns a feeling (‘it looks strong’) into a checklist. A checklist can be repeated tomorrow, tested on old charts, and followed on a bad day."
      ],
      v: { table: { head: ["Question", "Take if…", "Skip if…"], rows: [["Trend?", "Price rose into the base", "Price was falling or flat for months"], ["Base?", "Tight, tidy, clear top", "Wide, messy swings"], ["Ceiling?", "Touched two or more times", "No clear level"], ["Close?", "Closes above the ceiling", "Only a wick above it"], ["Distance?", "Stop is close, reward is 2× risk or more", "Entry far above the stop"]] }, cap: "Hypothetical teaching checklist. Your own written rules may differ." }
    }
  ],
  mistakes: [
    "Buying the first big green candle without a clear ceiling. → Mark the ceiling first. No ceiling, no trade.",
    "Counting a wick above the level as a breakout. → Wait for the daily close.",
    "Choosing the stop by feel (‘about 3%’). → Put it where the idea is wrong, back inside the base.",
    "Chasing a candle that is already far above the ceiling. → Recalculate risk and reward. Skip if reward is below 2× risk.",
    "Believing one clean breakout is a promise. → Valid breakouts still fail. Size every trade so a 1R loss is acceptable."
  ],
  recap: [
    "A breakout setup has four parts: trend, base, ceiling, close above it.",
    "The close matters, not the wick.",
    "The stop goes where the idea is wrong, inside the base.",
    "Entry distance changes risk and reward. Late entries are poor trades.",
    "No clear ceiling means no breakout trade."
  ]
};

BOOK.deep[47] = {
  sections: [
    {
      h: "What volume really tells you",
      p: [
        "**Volume** is the number of shares traded in a period. On a daily chart each bar shows one day. The dashed line is the **average volume**, usually the last 20 days. It is your yardstick for ‘normal’.",
        "A big price move on few shares is a whisper. The same move on many shares is a crowd. Suppose the 20-day average is 2,00,000 shares. A breakout day with 6,00,000 shares is 3× normal. That means many more people joined the move."
      ],
      tipT: "Think of it like this",
      tip: "A shop with one customer buying a lot tells you little. A shop with a queue outside tells you something. Volume is the queue.",
      v: { chart: "vol-up-high", cap: "Hypothetical Example. Price rising with high volume shows strong participation." }
    },
    {
      h: "Turn volume into a yes/no rule",
      p: [
        "Beginners say ‘good volume’. Your rule card needs a number. One example research rule: breakout-day volume is at least 1.5× the 20-day average. It is only an example. You will test whether such a rule helped, and you will not change it after each loss.",
        "With a 2,00,000 average, you need at least 3,00,000 shares. Day A has 6,00,000 (3.0×): pass. Day B has 1,40,000 (0.7×): fail. Day C has 3,20,000 (1.6×): pass.",
        "A rule can also include the day after. Volume that stays above average on day two shows the crowd stayed."
      ],
      v: { table: { head: ["Breakout day", "Volume (shares)", "÷ 2,00,000 average", "Rule ≥ 1.5×?"], rows: [["Day A", "6,00,000", "3.0×", "Pass"], ["Day B", "1,40,000", "0.7×", "Fail: skip"], ["Day C", "3,20,000", "1.6×", "Pass"]] }, cap: "Example / Synthetic Data. The 1.5× number is a test rule, not a promise." }
    },
    {
      h: "Three volume pictures to recognise",
      p: [
        "Learn to see three pictures. In a base, volume often **dries up**. At the breakout, volume **surges**. Afterwards, volume should **hold up** while price stays above the ceiling.",
        "If the surge never comes, or volume fades right after the break, that is a warning. It is not proof of failure. It is a reason to ask for stronger evidence or to take a smaller size."
      ],
      v: { cards: [{ t: "Dry-up in the base", d: "Few shares trade. Sellers are running out.", k: "b" }, { t: "Surge on breakout day", d: "Many shares trade. Buyers show up in force.", k: "g" }, { t: "Fade after the break", d: "Volume collapses. The move may be thin.", k: "r" }], cap: "The healthy sequence is dry-up, then surge, then hold." }
    },
    {
      h: "When volume can mislead",
      p: [
        "High volume is not a guarantee. Volume can jump because of news, results or a one-time block deal. A huge volume day after a vertical run can also be exhaustion, where the last buyers pile in.",
        "Low volume can still lead to a good move. The stock may be quiet and simply liquid enough. This is why we call volume **evidence**, not a promise. We prefer better odds and clear rules. We never claim certainty.",
        "Check liquidity too. If average volume is tiny, your own order may move the price, and slippage grows."
      ],
      v: { chart: "vol-up-low", cap: "Hypothetical Example. Price rising on low volume. Some such moves continue, but conviction is weaker." }
    },
    {
      h: "A worked trade, with real costs",
      p: [
        "Entry ₹121, stop ₹116, target ₹131. Risk is ₹5 a share. With ₹5,00,000 capital and 1% risk (₹5,000), quantity is 5,000 ÷ 5 = 1,000 shares. Position value is ₹1,21,000.",
        "Now the stop is hit. Planned loss = ₹5,000 (1R). But real life adds costs. Say price gaps a little and you exit at ₹115: that is ₹1 slippage × 1,000 = ₹1,000 extra. Add ₹300 for brokerage and taxes (example figure).",
        "Total loss = ₹5,000 + ₹1,000 + ₹300 = ₹6,300. That is about 1.26R. Costs and slippage are part of every honest backtest."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 121, stop: 116, target: 131, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. Planned risk is ₹5,000. Real loss can be a little bigger." }
    }
  ],
  mistakes: [
    "Buying every spike without checking volume. → Compare the breakout day with the 20-day average.",
    "Using ‘high volume’ with no number. → Write a number (example: 1.5× average) and test it.",
    "Ignoring the days after the breakout. → Watch whether volume stays healthy while price holds the ceiling.",
    "Treating strong volume as a promise. → Even strong breakouts reverse. Keep the stop.",
    "Forgetting costs and slippage. → Add them to your loss estimate, in R."
  ],
  recap: [
    "Volume shows how many people joined the move.",
    "Compare the breakout day with the 20-day average.",
    "A rule needs a number you can test.",
    "Volume is evidence, not a promise.",
    "Costs and slippage make real losses a little larger than 1R."
  ]
};

BOOK.deep[48] = {
  sections: [
    {
      h: "Two ways to enter a breakout",
      p: [
        "After price closes above a ceiling, you have two choices. **Immediate entry** buys the breakout itself. **Retest entry** waits for price to come back to the old ceiling, hold, and bounce.",
        "Immediate entry gets you in early, but you must sit through any pullback and your stop is farther away. Retest entry can give a closer stop and better risk and reward, but price may never come back, and then you miss the trade."
      ],
      tipT: "Think of it like this",
      tip: "Imagine a bus stop. You can run and jump on the moving bus (immediate), or wait at the next stop where it halts (retest). The second is calmer, but sometimes the bus does not stop.",
      v: { table: { head: ["", "Immediate entry", "Retest entry"], rows: [["When you buy", "On the breakout close", "After the dip and a bounce"], ["Stop distance", "Wider", "Often closer"], ["Main risk", "Breakout fails right away", "You miss the trade"], ["Needs", "A clear close above the ceiling", "A zone that holds plus a confirming candle"]] }, cap: "Neither method is best. You will test each one with the same exact rules." }
    },
    {
      h: "The five steps of a clean retest",
      p: [
        "A retest is a sequence, not a single event. Skip a step and the trade is not valid. Write the steps on your rule card.",
        "Remember that the old ceiling is a **zone**, not one price. Price may dip a little below the line and still hold. That is why the confirming candle matters: it shows buyers defended the zone."
      ],
      v: { steps: ["1. Resistance is clear, with two or more touches", "2. Price closes above it", "3. Price comes back toward the old ceiling", "4. The zone holds (no close back inside the base)", "5. A confirming candle closes up, near its high", "6. Entry, stop (below the zone) and target are written down"], cap: "The retest checklist." }
    },
    {
      h: "Worked numbers: how a retest can change risk and reward",
      p: [
        "Say the old ceiling is ₹118 and the breakout candle closes at ₹124. Target is ₹135 in both plans, and the stop is ₹115.5, just below the zone.",
        "Immediate entry at ₹124: risk is ₹8.5, reward is ₹11. That is 1:1.29. Quantity at ₹5,000 risk is 5,000 ÷ 8.5 = 588 shares.",
        "Retest entry at ₹122 after the bounce: risk is ₹6.5, reward is ₹13. That is 1:2. Quantity is 5,000 ÷ 6.5 = 769 shares. Same stop, same target, but a better ratio."
      ],
      v: { pair: [{ trade: { name: "Immediate entry", entry: 124, stop: 115.5, target: 135, capital: 500000, riskPct: 1 } }, { trade: { name: "Retest entry", entry: 122, stop: 115.5, target: 135, capital: 500000, riskPct: 1 } }], cap: "Hypothetical Example. Waiting improved the ratio, but only because price actually came back." }
    },
    {
      h: "The price of waiting: missed trades",
      p: [
        "A retest trader will miss some good breakouts. Suppose that out of 10 breakouts in a test, 4 never come back. Immediate entry takes all 10. Retest entry takes only 6.",
        "Those 4 missed trades may include the biggest winners. That cost is real. The 6 retest trades may have better risk and reward, but there are fewer of them. You decide which trade-off suits you by testing both with the same costs.",
        "Also remember that a retest can fail. Price can come back and slice through the zone. Then your stop does its job."
      ],
      v: { bars: [{ l: "Breakouts in the test", v: 10, k: "b" }, { l: "Immediate-entry trades", v: 10, k: "g" }, { l: "Retest-entry trades", v: 6, k: "g" }, { l: "Never retested (missed)", v: 4, k: "a" }], cap: "Example / Synthetic Data. The numbers teach the trade-off. They are not real results." }
    },
    {
      h: "Choose one method and freeze it",
      p: [
        "Do not switch methods after each result. After a failed breakout you will want to wait for retests. After a missed runaway you will want to buy immediately. That is how rules die.",
        "Write both versions. Test them separately on old charts, counting results in R and including costs. Compare. Choose one. Freeze it. If you change it later, call it version 2 and start a new test."
      ],
      v: { flow: ["Write both rules", "Test immediate entry", "Test retest entry", "Compare in R with costs", "Pick one and freeze it"], cap: "A calm way to settle the question." }
    }
  ],
  mistakes: [
    "Buying the moment price touches the old ceiling. → Wait for a confirming candle.",
    "Calling the ceiling a single exact price. → Draw a zone and put the stop beyond it.",
    "Forgetting the missed-trade cost of waiting. → Count missed trades in your test.",
    "Switching between immediate and retest after each result. → Choose one, freeze it, test it.",
    "Believing a retest guarantees a bounce. → Retests fail too. Respect the stop."
  ],
  recap: [
    "Immediate entry buys the breakout. Retest entry waits for a bounce.",
    "A retest has five steps. Skip one and it is not valid.",
    "Retest entries can give better risk and reward, but you may miss trades.",
    "The old ceiling is a zone, not a line.",
    "Choose one method, write it down and test it."
  ]
};

BOOK.deep[49] = {
  sections: [
    {
      h: "What a failed breakout looks like",
      p: [
        "A **failed breakout** is a breakout that returns inside the old range. It often happens within one to three sessions. Price closes above the ceiling, buyers feel safe, and then price slips back under it.",
        "It hurts because it looked good. The chart, the volume and the news all seemed fine. That is normal. Every breakout trader has these. The lesson is not to avoid them. It is to make them small."
      ],
      v: { chart: "failed-breakout-stop", cap: "Hypothetical Example. The entry was valid. Price came back inside and the stop was hit for −1R." }
    },
    {
      h: "The stop is part of the trade",
      p: [
        "The **invalidation point** is the price where your idea is wrong. For a breakout it is usually back below the ceiling or below the base. The stop sits just beyond it.",
        "Example. Entry ₹215, stop ₹205, target ₹235. Risk is ₹10 a share, reward ₹20. With ₹5,000 risk, quantity is 5,000 ÷ 10 = 500 shares. Position value is ₹1,07,500.",
        "If the stop hits, you lose about ₹5,000, which is 1% of capital. That is the price you agreed to pay for the chance to win ₹10,000."
      ],
      tipT: "Think of it like this",
      tip: "A stop is like a fire exit. You hope you never use it. You are very glad it is there, and you never lock it shut.",
      v: { trade: { name: "ABC Ltd.", entry: 215, stop: 205, target: 235, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The loss was decided before the trade, not after." }
    },
    {
      h: "How losses really behave",
      p: [
        "Suppose your strategy wins 40% of trades. Then you lose 60%. The chance of five losses in a row, from any start, is 0.6 × 0.6 × 0.6 × 0.6 × 0.6 = about 7.8%. Over many trades, that streak will happen.",
        "At 1% risk per trade, five straight stops cost about 4.9% of the account (1 − 0.99⁵). That hurts, but you survive. If you risk 10% a trade, five stops cost about 41%. Small risk keeps you alive through normal streaks.",
        "Here is a synthetic run of 20 trades: 9 wins of +2R, 11 losses of −1R. Net +7R. The longest losing run is 3 and the deepest drop is −3R."
      ],
      v: { equity: [-1, -1, 2, -1, -1, 2, -1, 2, 2, -1, -1, -1, 2, -1, 2, 2, -1, 2, -1, 2], cap: "Example / Synthetic Data. Even a profitable run is bumpy." }
    },
    {
      h: "What to do after a stop-out",
      p: [
        "The danger after a loss is not the loss. It is the next trade taken in anger. Follow a short routine instead.",
        "Remember that stops are not perfectly guaranteed. If price opens below your stop after bad news, your exit happens near the open. With a ₹116 stop and an exit at ₹112, the loss is ₹9 a share × 1,000 shares = ₹9,000, or 1.8R. Size positions so even this is survivable."
      ],
      v: { steps: ["Let the stop do its job. Do not move it away.", "Close the trade. Do not add shares to ‘average down’.", "Write the result in your journal in R.", "Ask one question: did I follow my rules?", "Review calmly after market hours.", "Take the next trade only if the rules say so."], cap: "A calm after-loss routine." }
    }
  ],
  mistakes: [
    "Moving the stop lower ‘to give it room’. → Keep the original stop. The idea is wrong at that price.",
    "Adding shares after the price falls. → Never add to a loser. Wait for a new valid setup.",
    "Taking a revenge trade right after a loss. → Step away. Review after market hours.",
    "Risking too much per trade. → Keep risk small (for example 0.5% to 1% as a learning example).",
    "Ignoring gap risk. → Know that a gap can make a loss bigger than 1R."
  ],
  recap: [
    "Failed breakouts happen to everyone.",
    "The stop sits where the idea is wrong.",
    "A planned 1R loss is a normal cost of trading.",
    "Streaks of losses are normal, so keep risk small.",
    "After a stop-out, follow the routine. Do not retaliate."
  ]
};

BOOK.deep[50] = {
  sections: [
    {
      h: "Why dips can be good, and when they are not",
      p: [
        "Chasing a breakout means buying after price has already moved. A **pullback** lets you buy after a pause, often with a closer stop. In an uptrend a dip is usually a rest, not a reversal.",
        "But only if the trend is still intact. Intact means higher highs and higher lows. If a dip breaks the last higher low, the trend is damaged. Then ‘buy the dip’ is just hope."
      ],
      tipT: "Think of it like this",
      tip: "A cricketer takes a drinks break and then plays on. That is a pullback. A cricketer limping off the field is a reversal. Look at the legs before you bet on the next over.",
      v: { chart: "uptrend-hh-hl", cap: "Hypothetical Example. Each dip stops above the last dip. That is a healthy structure." }
    },
    {
      h: "Measuring how deep the dip is",
      p: [
        "A simple way to measure a dip is as a share of the last rise. Say ABC Ltd. rises from ₹800 to ₹1,000, a gain of ₹200. Then it dips.",
        "A dip back to ₹923.6 gives back 38.2% of the rise. A dip to ₹900 gives back 50%. A dip to ₹876.4 gives back 61.8%. Shallow dips usually mean the trend is strong. Deeper dips are riskier, but they are not automatically bad.",
        "What matters most is the **last higher low**. If price closes below it, the structure fails."
      ],
      v: { table: { head: ["Dip depth", "Price (rise ₹800 to ₹1,000)", "Meaning"], rows: [["38.2%", "₹923.6", "Shallow. Often strong."], ["50%", "₹900.0", "Normal. Watch the structure."], ["61.8%", "₹876.4", "Deep. Needs strong confirmation."], ["Below last higher low", "Under the previous swing low (example ₹830)", "Trend damaged. Skip."]] }, cap: "Example numbers for teaching. Levels are context, not magic." }
    },
    {
      h: "What to look for inside the dip",
      p: [
        "Healthy dips are quiet. Candles are small. Volume dries up because few sellers are active. Buyers have not left. They are just waiting.",
        "Warning dips are loud. Big red candles, rising volume and closes near the lows show real selling. If you see that, the dip may be the start of a reversal."
      ],
      v: { chart: "vol-down-low", cap: "Hypothetical Example. Price falling on low volume is often a quiet rest inside an uptrend." }
    },
    {
      h: "Entry trigger, stop and size",
      p: [
        "Do not buy just because price dipped. Wait for a **trigger**, such as a daily close above the previous day’s high. That says buyers have returned.",
        "Example. ABC Ltd. entry ₹870 after the trigger. The last higher low is ₹830, so the stop is ₹826, just below it. Risk is ₹44 a share. Target ₹958 gives reward ₹88, which is 1:2. Quantity = 5,000 ÷ 44 = 113 shares (rounded down). Position value is ₹98,310."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 870, stop: 826, target: 958, capital: 500000, riskPct: 1 }, cap: "Hypothetical Example. The stop is placed under the last higher low, not by feel." }
    },
    {
      h: "A healthy-or-broken scorecard",
      p: [
        "Use this scorecard before you act. Count the signs on each side. Mostly healthy means the trade can be planned. Mostly broken means skip.",
        "No scorecard predicts the result. A healthy dip can still turn into a reversal. That is why the stop exists."
      ],
      v: { table: { head: ["Sign", "Healthy dip", "Broken dip"], rows: [["Structure", "Last higher low holds", "Closes below last higher low"], ["Candles", "Small, overlapping", "Large red, close near lows"], ["Volume", "Dries up", "Rises on down days"], ["Bounce", "Higher low then a trigger", "Lower high"], ["Speed", "Slow, orderly", "Sharp, panicky"]] }, cap: "Hypothetical teaching scorecard." }
    }
  ],
  mistakes: [
    "Buying any dip because it ‘looks cheap’. → Check the structure first.",
    "Buying with no trigger. → Wait for a close above the previous high.",
    "Placing the stop at a round number. → Place it under the last higher low.",
    "Ignoring volume. → A dip with rising volume is a warning.",
    "Averaging down when the dip deepens. → Never add to a loser."
  ],
  recap: [
    "A pullback is a pause inside a trend.",
    "Healthy dips keep the last higher low.",
    "Quiet candles and low volume are healthy signs.",
    "Wait for a trigger before buying.",
    "The stop goes under the last higher low."
  ]
};
