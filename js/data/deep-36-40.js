window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[36] = {
  sections: [
    {
      h: "What does RSI actually measure?",
      p: [
        "RSI stands for Relative Strength Index. It looks at the last 14 candles. It adds up the size of the up days and the size of the down days. Then it compares the two averages.",
        "Say the average up move was ₹2.00 and the average down move was ₹1.00. The ratio is 2. RSI = 100 − 100 ÷ (1 + 2) = 66.7. If the average up move was ₹1.00 and the average down move was ₹2.00, the ratio is 0.5 and RSI = 100 − 100 ÷ 1.5 = 33.3.",
        "So RSI is a momentum gauge. High means recent days were mostly strong. Low means recent days were mostly weak. The number always stays between 0 and 100.",
        "Notice what RSI does not do. It does not look at volume or news. It does not know where support is. It only re-packages the price changes you already see, which is why it should come after reading the chart."
      ],
      tipT: "Think of it like this",
      tip: "Think of a cricket team's run rate over the last 14 overs. A high run rate shows pressure on the bowlers right now. It does not tell you who will win the match.",
      v: { table: { head: ["Average up move", "Average down move", "Ratio", "RSI"], rows: [["₹2.00", "₹1.00", "2.0", "66.7"], ["₹1.00", "₹1.00", "1.0", "50.0"], ["₹1.00", "₹2.00", "0.5", "33.3"]] }, cap: "Hypothetical Example. RSI = 100 − 100 ÷ (1 + ratio)." }
    },
    {
      h: "Reading 70, 50 and 30",
      p: [
        "Many books call RSI above 70 overbought and below 30 oversold. Those are useful labels for reading a chart, but they are not orders. A strong stock can stay above 70 for weeks while it keeps rising.",
        "Think of 50 as the balance point. Above 50, up days have been stronger than down days. Below 50, the opposite. The three numbers are simply markers to watch."
      ],
      v: { cards: [{ t: "Above 70", d: "Strong recent momentum. Not an automatic sell.", k: "a" }, { t: "Around 50", d: "Balance between buyers and sellers.", k: "b" }, { t: "Below 30", d: "Weak recent momentum. Not an automatic buy.", k: "a" }], cap: "These are reading aids. Structure decides the trade." }
    },
    {
      h: "Why overbought can stay overbought",
      p: [
        "In a strong uptrend, almost every day is an up day. RSI climbs above 70 and stays there. A trader who sells just because RSI is above 70 will exit early and miss the trend.",
        "The same is true below 30 in a downtrend. A stock can fall for a long time with RSI under 30. Buying it only because RSI is low is called catching a falling knife.",
        "RSI describes the push. It does not say the push is over."
      ],
      v: { chart: "bb-walk" }
    },
    {
      h: "How to use RSI the safer way",
      p: [
        "Use RSI as a second opinion. First read structure and levels. Then see whether momentum agrees. A pullback in an uptrend where RSI cools toward 40–50 and then turns up is a healthier picture than a pullback where RSI collapses below 30.",
        "Never trade RSI alone. Combine it with structure, support or resistance, and a clear stop. Price structure first. Indicators second."
      ],
      v: { steps: ["Read the trend and structure", "Mark support and resistance", "Check RSI for agreement", "Plan entry, stop and size", "Decide: take or skip"], cap: "RSI is step three, not step one." }
    }
  ],
  mistakes: [
    "Mistake: selling every time RSI crosses above 70. → Fix: check the trend; strong trends can stay high.",
    "Mistake: buying every time RSI drops below 30. → Fix: wait for structure to stop falling first.",
    "Mistake: forgetting RSI is built from price. → Fix: it re-packages price, it does not add new facts.",
    "Mistake: using only RSI to enter. → Fix: always add a level, a stop and a size."
  ],
  recap: [
    "RSI compares average up moves with average down moves over 14 candles.",
    "It always runs between 0 and 100.",
    "70, 50 and 30 are reading markers, not buy or sell orders.",
    "Strong trends can keep RSI high or low for a long time.",
    "Use RSI after structure, as a second opinion."
  ]
};

BOOK.deep[37] = {
  sections: [
    {
      h: "50 is the balance line",
      p: [
        "When RSI is exactly 50, average up moves equal average down moves. Buyers and sellers are even. Above 50, buyers have been winning the recent days. Below 50, sellers have.",
        "That is why 50 is often more useful than 70 or 30. It tells you which side currently has the stronger push. The question changes from is it overbought to who has the momentum.",
        "Many traders keep a simple habit. In an uptrend they only look for pullback setups while RSI stays above 40 or so. If RSI keeps closing below 50 and then below 40, they take that as a hint that the trend may be changing and they get more careful."
      ],
      v: { cards: [{ t: "RSI above 50", d: "Recent up moves are bigger than recent down moves.", k: "g" }, { t: "RSI near 50", d: "Balance. No clear lead.", k: "b" }, { t: "RSI below 50", d: "Recent down moves are bigger than recent up moves.", k: "r" }] }
    },
    {
      h: "Different trends, different RSI zones",
      p: [
        "In an uptrend, RSI tends to live in a higher zone, about 40 to 80. Dips often stop near 40 to 50. In a downtrend, it tends to live lower, about 20 to 60. Bounces often stop near 50 to 60.",
        "In a sideways range, RSI swings across 50 again and again. So the zone tells you the trend. If RSI is bouncing between 40 and 80, buyers are in control. A drop below 40 is a warning.",
        "These zones are tendencies seen on many charts, not laws. Some stocks run hotter or cooler. Always judge a stock against its own recent RSI history, not a textbook number."
      ],
      v: { table: { head: ["Market", "Typical RSI zone", "What dips or bounces do"], rows: [["Uptrend", "About 40 to 80", "Dips often stop near 40–50"], ["Downtrend", "About 20 to 60", "Bounces often stop near 50–60"], ["Range", "About 30 to 70", "Crosses 50 again and again"]] }, cap: "General tendencies, not rules. Real charts are noisier." }
    },
    {
      h: "Pullbacks that hold near 40–50",
      p: [
        "A practical use: in an uptrend, watch what RSI does during a pullback. If it cools to the 40–50 area and turns up while price holds its higher low, momentum has reset and buyers are returning.",
        "Suppose ABC Ltd. pulls back from ₹1,100 to ₹1,040 on low volume. RSI falls from 68 to 46, then turns up. Price holds above its last swing low. That is a healthy reset. If RSI instead fell to 28 and price broke the swing low, the picture would be damaged.",
        "You still need a confirming candle, a stop and a size."
      ],
      v: { chart: "pullback-healthy" }
    },
    {
      h: "Ranges: crossing 50 is noise",
      p: [
        "In a sideways market RSI crosses 50 constantly. Each cross looks like a signal, but each is just a wiggle inside the range. Trading every cross means paying costs again and again for no trend.",
        "First decide whether the stock is trending. If it is not, RSI crossings carry little meaning."
      ],
      v: { chart: "ema20-whipsaw" }
    }
  ],
  mistakes: [
    "Mistake: buying every cross above 50. → Fix: check the trend first; in a range, crosses are noise.",
    "Mistake: treating 40 as a fixed floor. → Fix: zones are tendencies; structure decides.",
    "Mistake: ignoring a fall below 40 in an uptrend. → Fix: it is a warning that momentum changed.",
    "Mistake: using RSI zones in a tiny sample of charts. → Fix: test on many examples before trusting."
  ],
  recap: [
    "RSI 50 means buyers and sellers are balanced.",
    "Uptrends keep RSI higher, about 40–80. Downtrends keep it lower, about 20–60.",
    "A pullback that cools RSI to 40–50 and turns up can be healthy.",
    "In ranges, RSI crosses 50 constantly and means little.",
    "Structure first, RSI second."
  ]
};

BOOK.deep[38] = {
  sections: [
    {
      h: "What is divergence?",
      p: [
        "Divergence means price and RSI disagree. In **bearish divergence**, price makes a higher high but RSI makes a lower high. The price is still rising, but the push behind it is weaker. The same idea works in reverse at lows, called bullish divergence, where price makes a lower low but RSI makes a higher low.",
        "It is a warning about momentum. It is not a sell signal. Price can keep rising for a long time after the first divergence appears."
      ],
      tipT: "Think of it like this",
      tip: "A cyclist climbs a hill. The top is higher, but he is pedalling slower than before. He may still reach the top, but he is tiring.",
      v: { flow: ["Price makes a higher high", "RSI makes a lower high", "Momentum is fading", "Wait for structure to break", "Then act on the structure"], cap: "Divergence is the first clue. Structure is the confirmation." }
    },
    {
      h: "Why does it happen?",
      p: [
        "RSI compares average gains with average losses. If the second push up has smaller daily gains, RSI stays lower even if the final price is higher.",
        "Example. In the first leg price rose from ₹100 to ₹124 in 10 days. That is ₹2.40 a day. In the second leg price rose from ₹112 to ₹128 in 10 days. That is ₹1.60 a day. The second top (₹128) is higher than the first (₹124), yet the push was slower. RSI shows the slower push by peaking lower than before."
      ],
      v: { table: { head: ["Leg", "Move", "Days", "Gain per day"], rows: [["First push", "₹100 → ₹124", "10", "₹2.40"], ["Second push", "₹112 → ₹128", "10", "₹1.60"]] }, cap: "Hypothetical Example. Slower pushes give a lower RSI peak." }
    },
    {
      h: "Divergence can fail",
      p: [
        "Sometimes RSI makes a lower high and price keeps going up. A trader who sold on the divergence would lose the rest of the trend. This happens often, especially in strong trends.",
        "Notice in the chart how RSI stays inside its usual uptrend zone. The warning was too early. Never act on divergence alone. Many divergences appear, and only a few lead to real turns. If you trade each one, the losses from the early exits and re-entries add up. Patience is cheaper than reacting to every warning."
      ],
      v: { chart: "rsi-trend-zone" }
    },
    {
      h: "A safer use: divergence plus structure",
      p: [
        "Treat divergence as a reason to look closer, not to act. Then check structure. Did the last higher low break? Did price form a lower high? Did volume rise on the down days? If several of these agree, the warning has more weight.",
        "For a long-only trader, the practical action is simple. Do not open new buys in that stock until structure heals. If you already hold a trade, tighten your stop to the last higher low."
      ],
      v: { steps: ["Notice divergence", "Check the last higher low", "Look for a lower high", "Tighten the stop, avoid new buys", "Re-enter only on a fresh valid setup"], cap: "Divergence helps you get careful, not clever." }
    }
  ],
  mistakes: [
    "Mistake: selling the moment divergence appears. → Fix: wait for a structure break too.",
    "Mistake: drawing divergence on tiny wiggles. → Fix: use clear swing highs and lows.",
    "Mistake: ignoring that it fails often. → Fix: expect failures and keep stops in place.",
    "Mistake: shorting on divergence as a beginner. → Fix: this course covers long cash trades; just avoid new buys."
  ],
  recap: [
    "Bearish divergence: price makes a higher high, RSI makes a lower high.",
    "It means momentum is slowing, not that price will fall.",
    "It fails often in strong trends.",
    "Combine it with a structure break before acting.",
    "Long-only response: avoid new buys and tighten the stop."
  ]
};

BOOK.deep[39] = {
  sections: [
    {
      h: "What is volume?",
      p: [
        "Volume is the number of shares that change hands in a period. On a daily chart it is the number of shares traded that day. Each bar under a candle is that day's volume.",
        "A volume of 5,00,000 shares means five lakh shares were bought and sold. For every share bought, someone sold one. Volume does not show who won. It shows how much interest there was. That interest matters because a move that many people join is harder to reverse than a move made by a few."
      ],
      tipT: "Think of it like this",
      tip: "A shop on a normal Tuesday sees a few customers. On the day before Diwali it is packed. The crowd tells you something is happening, even before you see what.",
      v: { cards: [{ t: "High volume", d: "Many participants. The move has attention.", k: "g" }, { t: "Low volume", d: "Few participants. The move may lack support.", k: "a" }, { t: "Volume alone", d: "It does not give direction. Read it with price.", k: "b" }] }
    },
    {
      h: "Average volume and relative volume",
      p: [
        "A bar on its own means little. You compare it with the average. If the 20-day average is 4,00,000 shares and today trades 8,00,000, today's volume is 2 times the average. Traders call this relative volume 2.0.",
        "Most charts draw the average as a dashed line under the bars. Bars well above the line are busy days. Bars well below are quiet days."
      ],
      v: { bars: [{ l: "20-day average", v: 400000, t: "4,00,000", k: "b" }, { l: "Today", v: 800000, t: "8,00,000 (2.0×)", k: "g" }], cap: "Hypothetical Example. Today is twice a normal day." }
    },
    {
      h: "Volume with price tells the story",
      p: [
        "A big move on big volume shows real interest. A big move on tiny volume shows few people took part. A big-volume day with almost no price change can mean a fight between buyers and sellers.",
        "None of this predicts the next day. It tells you how much support the move had. For swing traders, the best reading is simple. Rises on rising volume look healthier. Pullbacks on falling volume also look healthier. Both mean the main crowd is on the side of the trend."
      ],
      v: { chart: "vol-up-high" }
    },
    {
      h: "Volume and liquidity: can you get in and out?",
      p: [
        "Liquidity means you can buy or sell without moving the price. A stock that trades 20,000 shares a day at ₹100 has a daily turnover of ₹20,00,000. If you want to buy ₹2,00,000 worth, that is 10% of the whole day's trading. You may push the price and get a worse fill.",
        "Prefer stocks with high daily turnover. Low-volume stocks cost more in slippage and can gap through your stop. A simple rule many beginners use is to set a minimum daily turnover and skip anything below it. Write the number down once and apply it to every candidate."
      ],
      v: { table: { head: ["Stock", "Shares a day", "Price", "Daily turnover", "Your ₹2,00,000 as a share"], rows: [["Liquid ABC", "5,00,000", "₹100", "₹5,00,00,000", "0.4%"], ["Thin XYZ", "20,000", "₹100", "₹20,00,000", "10%"]] }, cap: "Hypothetical Example. The thin stock is hard to trade in size." }
    }
  ],
  mistakes: [
    "Mistake: judging volume without the average. → Fix: compare with the 20-day average line.",
    "Mistake: assuming high volume means price will rise. → Fix: it shows interest, not direction.",
    "Mistake: trading thin stocks. → Fix: check daily turnover before you plan the trade.",
    "Mistake: ignoring volume on pullbacks. → Fix: quiet pullbacks are healthier than heavy-volume falls."
  ],
  recap: [
    "Volume is the number of shares traded in a period.",
    "Compare each bar with the average volume.",
    "Relative volume 2.0 means twice the usual activity.",
    "Volume shows participation, not direction.",
    "Liquidity matters: check daily turnover."
  ]
};

BOOK.deep[40] = {
  sections: [
    {
      h: "Why volume matters on a breakout",
      p: [
        "At resistance, many sellers have been waiting. Earlier buyers who got stuck want to exit at break-even. For price to close above that level, buyers must absorb all those shares. That takes real demand.",
        "High volume on the breakout candle shows many participants took part. Low volume shows the move may be thin, so it can fade quickly. This is why a breakout candle with a long upper wick and low volume is such a poor sign. Buyers tried and sellers pushed price back down."
      ],
      tipT: "Think of it like this",
      tip: "A crowd pushing through a narrow gate at a railway station. A big strong push gets through. A weak push of a few people bounces back.",
      v: { chart: "breakout-wick" }
    },
    {
      h: "Three checks for a strong breakout",
      p: [
        "First, a clear **close** above resistance, not just a wick. Second, volume well above average. Third, a stop that is not too far away.",
        "Compare two entries on ABC Ltd. with resistance at ₹500. Entry A buys the breakout close at ₹508 with a stop at ₹494. Risk is ₹14 a share. A 2R target is ₹536. Entry B buys a day later at ₹520 with the same stop. Risk is now ₹26 a share, and a 2R target is ₹572. Late entries cost more risk for the same idea.",
        "Now size both trades. With ₹5,000 to risk, entry A allows 357 shares (5,000 ÷ 14, rounded down) while entry B allows only 192 (5,000 ÷ 26). Waiting for a perfect entry is not required, but chasing is expensive."
      ],
      v: { pair: [{ trade: { name: "A: at the breakout", entry: 508, stop: 494, target: 536 } }, { trade: { name: "B: chased late", entry: 520, stop: 494, target: 572 } }], cap: "Hypothetical Example. Same stop, very different risk." }
    },
    {
      h: "Volume rules are not perfect",
      p: [
        "Some strong breakouts happen on only average volume. Some high-volume breakouts fail anyway. Volume improves the odds in your reading. It does not guarantee anything.",
        "That is why you still need a stop. A failed breakout is a loss you must accept."
      ],
      v: { cards: [{ t: "Strong signs", d: "Close above the level, big volume, tight base, stop nearby.", k: "g" }, { t: "Weak signs", d: "Wick only, low volume, messy base, late entry.", k: "r" }, { t: "Still uncertain", d: "Even good breakouts can fail. Use a stop.", k: "a" }] }
    },
    {
      h: "After the breakout: follow-through and retest",
      p: [
        "Watch what happens next. Strong breakouts often hold above the old level. Sometimes price comes back to retest it. If the old resistance holds as new support, the breakout gains credibility.",
        "If price falls back below the level on higher volume, the breakout has failed. That is your signal to respect the stop. Do not hope. A trader who exits at the planned stop loses 1R. A trader who ignores the stop can lose several R."
      ],
      v: { chart: "breakout-retest-good" }
    }
  ],
  mistakes: [
    "Mistake: buying a wick above resistance. → Fix: wait for a close above the level.",
    "Mistake: ignoring volume on the breakout candle. → Fix: compare with the 20-day average.",
    "Mistake: chasing a breakout the next day. → Fix: check the stop distance; if it is wide, skip.",
    "Mistake: staying in after a close back below the level. → Fix: respect the stop and exit."
  ],
  recap: [
    "Breakouts need buyers to absorb the sellers waiting at resistance.",
    "A strong breakout has a clear close, big volume and a reasonable stop.",
    "Late entries raise risk per share.",
    "Volume improves odds but never guarantees success.",
    "Failed breakouts are normal. Accept the 1R loss."
  ]
};
