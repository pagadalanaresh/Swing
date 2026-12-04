window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };
BOOK.deep = BOOK.deep || {};

BOOK.deep[6] = {
  sections: [
    {
      h: "The four prices inside every candle",
      p: [
        "Each candle is a small report on one period. It records four prices: the **open** (first trade), the **high** (the highest trade), the **low** (the lowest trade) and the **close** (the last trade). Together they are called OHLC.",
        "The body runs between the open and the close. The wicks run from the body out to the high and the low. If the close is above the open, the candle is bullish. If the close is below the open, it is bearish.",
        "You can measure a candle with simple subtraction. Body = close − open (ignore the sign). Upper wick = high − the higher of open or close. Lower wick = the lower of open or close − low. Range = high − low."
      ],
      v: { table: { head: ["Candle", "Open", "High", "Low", "Close", "Body", "Upper wick", "Lower wick", "Range"], rows: [["Bullish (ABC Ltd.)", "100", "112", "96", "110", "10", "2", "4", "16"], ["Bearish (XYZ Ltd.)", "110", "112", "96", "98", "12", "2", "2", "16"]] }, cap: "Hypothetical numbers. Upper wick = 112 − 110 = 2. Lower wick = 100 − 96 = 4." }
    },
    {
      h: "How to read the body and the wicks",
      p: [
        "A **long body** means one side was strong from start to finish. A long green body says buyers pushed price up all day. A long red body says sellers pushed it down.",
        "A **small body** means a close fight. Neither side won. A **long wick** means price went far and then came back. A long lower wick shows buyers rejected low prices. A long upper wick shows sellers rejected high prices.",
        "Do not decide only from colour. A green candle after a huge fall may be weak. A red candle after a big rise may be only a pause. Always ask where in the chart the candle sits."
      ],
      v: { cards: [{ t: "Long body", d: "One side controlled the period.", k: "b" }, { t: "Small body", d: "Close fight. Indecision.", k: "a" }, { t: "Long lower wick", d: "Sellers pushed down. Buyers pushed it back up.", k: "g" }, { t: "Long upper wick", d: "Buyers pushed up. Sellers pushed it back down.", k: "r" }], cap: "Four shapes you will see every day." }
    },
    {
      h: "Tell the story of one day",
      p: [
        "Try to turn the numbers into a short story. Take the bullish candle: open ₹100, low ₹96, high ₹112, close ₹110. The day began at ₹100 and sellers pushed price down to ₹96. Buyers then took over.",
        "They drove price up to ₹112. Some profit-taking took it back to ₹110 by the close. The story: sellers lost the early fight, buyers won the day. A long body and a close near the high show confident buyers.",
        "Practise this on every candle you meet. Say the story aloud in one sentence. After a month you will read candles like a sentence in your own language."
      ],
      v: { steps: ["Open ₹100: the day starts", "Sellers push to the low ₹96", "Buyers fight back and take control", "Price reaches the high ₹112", "Some selling pulls it back to the close ₹110"], cap: "The story behind one hypothetical bullish candle." }
    },
    {
      h: "Colours, conventions and one daily candle",
      p: [
        "In this book a bullish candle is hollow with a green outline, and a bearish candle is solid red. Many platforms use solid green and solid red. Some even reverse the colours. Always check your platform's legend.",
        "One daily candle is built from many smaller candles. If you look at the 5-minute chart of the same day, you see the whole path. The daily candle keeps only four numbers. That is why it is calm and easier to plan from.",
        "Never rely on colour alone. Some people cannot tell red from green easily. Learn to read the open and the close from the position of the body. The words matter more than the colour."
      ],
      v: { table: { head: ["Platform style", "Up candle", "Down candle", "What to check"], rows: [["This book", "Hollow, green outline", "Solid red", "Read the body position"], ["Many apps", "Solid green", "Solid red", "Legend in settings"], ["Some apps", "White or hollow", "Black or solid", "Which colour means up"]] }, cap: "Colours differ. The open and close never lie." }
    }
  ],
  mistakes: [
    "Mistake: judging a candle by colour only. → Fix: read open, high, low and close.",
    "Mistake: ignoring the wicks. → Fix: long wicks show where price was rejected.",
    "Mistake: treating a candle like a signal without context. → Fix: ask where it appears in the chart.",
    "Mistake: mixing up platform colours. → Fix: check the legend once, then trust it."
  ],
  recap: [
    "A candle shows open, high, low and close for one period.",
    "The body is open to close. The wicks are the extremes.",
    "Close above open is bullish. Close below open is bearish.",
    "Long bodies show control. Long wicks show rejection.",
    "Read every candle as a one-sentence story."
  ]
};

BOOK.deep[7] = {
  sections: [
    {
      h: "Why a checkpoint is not an exam",
      p: [
        "A weekly checkpoint is a mirror, not a judge. It shows what has stuck and what has not. You do not pass or fail. You find out which topic to read again, before the next week builds on it.",
        "Learning is like laying bricks. If a brick in the first row is loose, the wall above leans. A small gap in candles or order types becomes a big gap in setups later. Fixing it now is cheap.",
        "So answer from memory first, without peeking. Then read every explanation, including the ones you got right. Many right answers are lucky guesses. The explanation turns luck into understanding."
      ],
      v: { cards: [{ t: "Quiz (5 questions)", d: "Checks the words and ideas of Week 1.", k: "b" }, { t: "Chart ID (3 charts)", d: "Checks that you can read a real chart.", k: "g" }, { t: "Take or Skip (1)", d: "Checks that you can decide, not only name things.", k: "v" }], cap: "Three parts of every checkpoint." }
    },
    {
      h: "The map of Week 1",
      p: [
        "In Days 1 to 6 you built the base. You learned what swing trading is and what it asks of you. You learned how the market, the exchange and your demat account work together. You saw how an order travels.",
        "You also learned how to read the index first, how the four order types behave, how to read a chart in five steps, and how a single candle is made. These are the letters of the chart language.",
        "Next week you add words: hammer, doji, engulfing and the idea of context. Then sentences: swing highs, swing lows and trends. If any Week 1 idea is shaky, the next week will feel hard."
      ],
      v: { flow: ["What swing trading is", "How the market works", "Index and sector", "Order types", "Reading a chart", "One candle"], cap: "Week 1 in one line." }
    },
    {
      h: "How to review a wrong answer",
      p: [
        "A wrong answer is useful. Do not just read the right option and move on. Ask three questions: Why did I pick the wrong option? What is the idea behind the right one? Which lesson teaches it?",
        "Write the answer in a small error log. After a week the log shows a pattern. Maybe you mix up bid and ask, or you read candle colour instead of the body. Patterns in mistakes tell you what to practise.",
        "Then redo the lesson's chart challenge from scratch. A mistake you fix with practice stays fixed. A mistake you only read about comes back."
      ],
      v: { table: { head: ["Question", "Why I missed it", "Lesson to reread", "My fix"], rows: [["Which candle is bullish?", "Looked at colour only", "Day 6", "Check close above open"], ["What does a stop-loss guarantee?", "Thought it fixes the price", "Day 4", "Remember gaps"], ["Where do I check first?", "Went straight to the stock", "Day 3", "Market, sector, stock"]] }, cap: "A sample error log. Make your own." }
    },
    {
      h: "The skill behind Take or Skip",
      p: [
        "Take or Skip is the heart of trading. You are not asked to predict. You are asked to follow a rule. Does the setup meet your written rules, with a clear stop and a sensible reward? If yes, take. If not, skip.",
        "Skipping is a real decision. Most days have no good trade. Many beginners feel they must act. A skilled trader is comfortable doing nothing. Remember that a skipped bad trade is a loss you never had.",
        "A valid trade can still lose. That is not a mistake in decision. A mistake is breaking your rules. Judge the decision by the rules, not by the next candle."
      ],
      v: { table: { head: ["Check", "Take only if…", "Skip if…"], rows: [["Where is the candle?", "At a clear level", "In the middle of nowhere"], ["What is the trend?", "It agrees with the idea", "It fights the idea"], ["Where is the stop?", "Close and logical", "Far away or missing"], ["Is the reward worth it?", "At least about 2× the risk", "Less than the risk"]] }, cap: "A four-line decision check." }
    }
  ],
  mistakes: [
    "Mistake: peeking at answers before trying. → Fix: answer first, then check.",
    "Mistake: skipping explanations when you were right. → Fix: read them. Lucky guesses hide gaps.",
    "Mistake: feeling bad about a low score. → Fix: the score only points to what to review.",
    "Mistake: treating Skip as failure. → Fix: skipping a poor setup is a good decision."
  ],
  recap: [
    "A checkpoint finds loose bricks before you build higher.",
    "Answer from memory, then read every explanation.",
    "Keep a short error log and reread the lesson it points to.",
    "Take or Skip is about rules, not predictions.",
    "A good decision can lose. A broken rule is the real mistake."
  ]
};

BOOK.deep[8] = {
  sections: [
    {
      h: "The hammer: sellers tried, buyers answered",
      p: [
        "A **hammer** has a small body near the top and a long lower wick. During the period, sellers pushed price down hard. Then buyers pushed it back up near the open. The wick shows the failed push down.",
        "A simple rule of thumb: the lower wick is at least twice the body, and the upper wick is small. Example: open ₹100, high ₹101.5, low ₹92, close ₹101. The body is 1 and the lower wick is 8. That is eight times the body. This is a hammer shape.",
        "The shape alone proves nothing. It only says that low prices were rejected today. If this happens at a support zone that held before, it means more. If it happens in the middle of nowhere, it means very little."
      ],
      tipT: "Think of it like this",
      tip: "Imagine pushing a ball underwater. It pops back up. The hammer is that ball. But it matters only if the water was already shallow, which is support.",
      v: { table: { head: ["Part", "Price (₹)", "Size"], rows: [["High", "101.5", ""], ["Open", "100", ""], ["Close", "101", "Body = 1"], ["Low", "92", "Lower wick = 100 − 92 = 8"]] }, cap: "Hypothetical hammer. Lower wick ÷ body = 8." }
    },
    {
      h: "The doji: the pause",
      p: [
        "A **doji** has almost no body. The open and the close are nearly equal. Neither buyers nor sellers won the period. It shows indecision.",
        "Indecision matters most after a strong move. A doji after a long rise may show buyers getting tired. A doji after a long fall may show sellers getting tired. In the middle of a sideways range, a doji means nothing at all.",
        "There are several types. A long-legged doji has long wicks on both sides. A dragonfly doji has a long lower wick. A gravestone doji has a long upper wick. Do not memorise names. Ask what story the wicks tell."
      ],
      v: { cards: [{ t: "Standard doji", d: "Open ≈ close. Wicks on both sides. A pause.", k: "a" }, { t: "Long-legged doji", d: "Big swings both ways, no winner. High uncertainty.", k: "v" }, { t: "Dragonfly doji", d: "Long lower wick, close at the top. Lows rejected.", k: "g" }, { t: "Gravestone doji", d: "Long upper wick, close at the bottom. Highs rejected.", k: "r" }], cap: "Doji types. All say: no clear winner today." }
    },
    {
      h: "The shooting star: buyers tried, sellers answered",
      p: [
        "A **shooting star** is the mirror of the hammer. It has a small body near the bottom and a long upper wick. Buyers pushed price up. Sellers pushed it back down to near the open.",
        "It matters most after a rise, at a level where price was rejected before. Look at the chart below. Price keeps stalling at the same area. A shooting star there says sellers defended the level again.",
        "Remember that a shooting star in a strong uptrend with no level above may only be a pause. This book mainly teaches long trades, so use shooting stars as a warning to tighten your risk or skip a buy."
      ],
      v: { chart: "resistance-rejects", cap: "Resistance zones are where shooting stars matter most. Hypothetical chart." }
    },
    {
      h: "Confirmation: wait for the next candle",
      p: [
        "A single candle is a clue. A clue becomes a plan only when the next candle agrees. This is called **confirmation**. For a hammer, a common rule is to wait for a candle that closes above the hammer's high.",
        "Example. A hammer forms at support with a high of ₹104 and a low of ₹96. You wait. The next day closes at ₹105, above ₹104. Entry ₹105. Put the stop below the low, at ₹95. Risk is ₹10 per share. A target of ₹125 gives reward of ₹20, so 1:2.",
        "With ₹5,00,000 and 1% risk, you can risk ₹5,000. ₹5,000 ÷ ₹10 = 500 shares. The position is 500 × ₹105 = ₹52,500. Waiting costs a little in entry price, but it filters many false patterns."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 105, stop: 95, target: 125, capital: 500000, riskPct: 1 }, cap: "Hypothetical plan after a confirmed hammer at support." }
    }
  ],
  mistakes: [
    "Mistake: buying every hammer you see. → Fix: demand a level, a trend and a stop first.",
    "Mistake: treating a doji as a reversal signal. → Fix: treat it as a pause and wait for the next candle.",
    "Mistake: no stop below the pattern. → Fix: place the stop beyond the pattern's low (or high).",
    "Mistake: entering before confirmation. → Fix: wait for the next candle to close beyond the pattern."
  ],
  recap: [
    "Hammer: long lower wick, small body. Low prices were rejected.",
    "Doji: no real body. Indecision.",
    "Shooting star: long upper wick, small body. High prices were rejected.",
    "None is a signal alone. Context and confirmation decide.",
    "A candle name is not a signal; the place where it appears is."
  ]
};

BOOK.deep[9] = {
  sections: [
    {
      h: "The engulfing pattern: one candle swallows the last",
      p: [
        "A **bullish engulfing** pattern has two candles. First comes a small red candle. Then a big green candle opens below the red body and closes above it. The green body covers, or engulfs, the red body.",
        "Example. Day 1 is red: open ₹104, close ₹102. Day 2 is green: open ₹101.5, close ₹106. The green body (101.5 to 106) covers the red body (102 to 104). Buyers took over in one day.",
        "A **bearish engulfing** is the mirror after a rise. The idea is the same: one side takes control in a single candle. The power of the pattern depends on where it appears, not on its look."
      ],
      v: { table: { head: ["Day", "Colour", "Open", "Close", "Body range"], rows: [["Day 1", "Red", "₹104", "₹102", "₹102 – ₹104"], ["Day 2", "Green", "₹101.5", "₹106", "₹101.5 – ₹106 (covers Day 1)"]] }, cap: "Hypothetical bullish engulfing. Day 2 body covers the Day 1 body." }
    },
    {
      h: "Morning and evening stars: three-candle stories",
      p: [
        "A **morning star** has three candles. First, a big red candle shows strong selling. Second, a small candle shows indecision. Third, a big green candle closes well into the first body. The mood has turned from sellers to buyers.",
        "An **evening star** is the opposite after a rise: big green, small, big red. The story is the same but upside down. It warns that buyers are tiring and sellers are waking up.",
        "These patterns need a place too. A morning star at a support zone is a stronger clue than one in the middle of a fall. Always ask where, what trend, and where is my stop."
      ],
      tipT: "Think of it like this",
      tip: "At a signal, a traffic policeman stops one lane, pauses, then lets the other lane go. The star is that pause between two directions. It means something only at the crossing, which is support or resistance.",
      v: { steps: ["Candle 1: big red candle, sellers strong", "Candle 2: small candle, a pause and indecision", "Candle 3: big green candle closes deep into candle 1", "Check: is it at support, and where is the stop?"], cap: "A morning star step by step." }
    },
    {
      h: "Why context decides",
      p: [
        "Most patterns that fail were in the wrong place. A bullish engulfing in the middle of a strong downtrend, with no support below, often fails. The next sellers simply push price down again.",
        "A good setup has a place, a trend and a stop. The place is a support or resistance zone. The trend should not strongly fight you. The stop should be close enough that the risk is small.",
        "Look at the table. Both cases show the same candle pattern. Only one has the three supports. This is how you avoid trading shapes and start trading situations."
      ],
      v: { table: { head: ["Question", "Strong situation", "Poor situation"], rows: [["Where?", "Inside a support zone that held before", "Middle of a fall, no level"], ["Trend?", "Pullback inside an uptrend", "Strong downtrend"], ["Stop?", "Just below the pattern low", "Far away or unclear"], ["Result?", "Better odds, small risk", "Often fails"]] }, cap: "Same pattern. Different situations." }
    },
    {
      h: "Turn the pattern into a plan",
      p: [
        "Suppose ABC Ltd. forms a bullish engulfing at support. The pattern's low is ₹101.5. The close is ₹106. You plan entry at ₹106, stop at ₹101 (just under the low) and target ₹116.",
        "Risk per share is ₹106 − ₹101 = ₹5. Reward per share is ₹116 − ₹106 = ₹10. That is 1:2. With ₹5,00,000 and 1% risk (₹5,000), quantity is 5,000 ÷ 5 = 1,000 shares. Position value is 1,000 × ₹106 = ₹1,06,000.",
        "Check the plan against costs and gaps. If price gaps down below ₹101 at the open, the real loss will be more than ₹5,000. This is why you never risk a big share of your account on one idea."
      ],
      v: { trade: { name: "ABC Ltd.", entry: 106, stop: 101, target: 116, capital: 500000, riskPct: 1 }, cap: "Hypothetical plan from a bullish engulfing at support." }
    }
  ],
  mistakes: [
    "Mistake: trading the pattern name alone. → Fix: check place, trend and stop first.",
    "Mistake: placing the stop far from the pattern. → Fix: put it just beyond the pattern's low and size the quantity from it.",
    "Mistake: ignoring the size of the engulfing candle. → Fix: a huge candle means a wide stop. Skip if risk is too big.",
    "Mistake: taking every star pattern. → Fix: take only those at clear levels."
  ],
  recap: [
    "Engulfing: a second candle's body covers the first body.",
    "Morning star: red, small, green. Evening star: green, small, red.",
    "Patterns are clues. Place and trend turn them into setups.",
    "Plan entry, stop and quantity before you buy.",
    "A pattern needs a place and a stop; shape alone is not enough."
  ]
};

BOOK.deep[10] = {
  sections: [
    {
      h: "Same candle, three places, three meanings",
      p: [
        "The same hammer can mean three different things. At a support zone that has held before, it can mark a turn. In the middle of a sideways range, it mostly means nothing. In a strong downtrend, it often fails and price keeps falling.",
        "Why? Because a candle reports only one period. It does not know the story around it. The support, the range or the downtrend is that story. Without the story, the candle is just a shape.",
        "This is the most expensive lesson for beginners. They see a pattern on social media and buy. They do not check where it appears. Context is the filter that saves money."
      ],
      v: { table: { head: ["Where it appears", "What the hammer may mean", "What to do"], rows: [["At a support zone that held", "Buyers defended the level again", "Consider a plan with a stop below the zone"], ["Middle of a range", "Almost nothing", "Skip"], ["Strong downtrend, no support", "A pause before more falling", "Skip. Waiting is a position."]] }, cap: "One candle. Three situations." }
    },
    {
      h: "The three-question check",
      p: [
        "Use three questions every time. One: where is it? Is the candle at support, at resistance, or in the middle? Two: what is the trend? Does the trend help or fight your idea? Three: where is my stop? Is it close and logical?",
        "If you can answer all three clearly, you have a setup you can plan. If you cannot answer even one, skip it. There will be many more charts tomorrow. Missing a trade costs nothing. A bad trade costs money.",
        "Write the three answers in a single line in your journal. For example: 'ABC Ltd., hammer in support zone ₹99–103, uptrend pullback, stop ₹97.' Writing makes you honest."
      ],
      v: { steps: ["Where is it? (support, resistance or middle)", "What is the trend? (up, down or sideways)", "Where is my stop? (close, logical, below the pattern)", "All three clear → plan it. Any one unclear → skip it."], cap: "The three-question check." }
    },
    {
      h: "Where do levels come from? A preview",
      p: [
        "A support zone is a price area where buyers have stepped in before. When price comes back to the same area, buyers may step in again. The more times it held, the more traders watch it.",
        "You will study support and resistance in detail from Day 16. For now, remember one thing: look left. Find the places where price bounced or got rejected earlier. Those places give meaning to a candle today.",
        "The chart below shows three clean bounces from the same area. A hammer or engulfing candle on the fourth visit is a stronger clue than the same candle somewhere random."
      ],
      v: { chart: "support-bounces", cap: "Price bounced from the same zone three times. Hypothetical chart." }
    },
    {
      h: "Write a small candle-context rule",
      p: [
        "Turn the idea into a rule you can test later. For example: Take a hammer only if it forms inside a support zone that held at least twice, the weekly trend is not falling fast, and the stop below the zone is no more than 5% of the price.",
        "Check the stop distance with numbers. If price is ₹100 and the zone is ₹97 to ₹100, a stop at ₹96 is 4% away. That is acceptable. A stop at ₹90 is 10% away. Too big. Skip it.",
        "A written rule removes mood from the decision. You can test it on old charts and see how often it worked. You will build this skill from Day 79."
      ],
      v: { table: { head: ["Rule line", "Example"], rows: [["Place", "Inside a support zone that held twice or more"], ["Trend", "Weekly trend not falling fast"], ["Pattern", "Hammer or bullish engulfing"], ["Stop", "Below the zone, no more than 5% from entry"], ["Decision", "All lines true → plan. Any line false → skip."]] }, cap: "A sample written rule. Hypothetical." }
    }
  ],
  mistakes: [
    "Mistake: trading a pattern in the middle of a range. → Fix: wait for it at the edge, at a level.",
    "Mistake: ignoring the bigger trend. → Fix: check weekly, then daily.",
    "Mistake: not knowing the stop before buying. → Fix: the stop is part of the setup, not an afterthought.",
    "Mistake: forcing a trade because you spent time on the chart. → Fix: skipping is a result too."
  ],
  recap: [
    "A candle has meaning only with its context.",
    "Ask: where is it, what is the trend, where is my stop.",
    "Support and resistance give candles their meaning.",
    "Write a short rule so you can test it later.",
    "Ask where, what trend, where is my stop — then decide."
  ]
};
