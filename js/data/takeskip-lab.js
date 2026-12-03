window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

/* Take-or-Skip Lab — 40+ HYPOTHETICAL examples (ABC/XYZ… Ltd.). Prices are synthetic and match the chart scale.
   Answers follow the stated written rules ("preferred educational answer"), not hindsight. */
(function () {
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }
  /* P(entry, stop, exit, entryNote, stopNote, exitNote) -> arithmetic-checked strings */
  function P(e, s, x, en, sn, xn) {
    var risk = e - s, rew = x - e, ratio = Math.round(rew / risk * 10) / 10;
    return {
      entry: "₹" + n1(e) + (en ? " — " + en : ""),
      stop: "₹" + n1(s) + (sn ? " — " + sn : ""),
      exit: "₹" + n1(x) + (xn ? " — " + xn : ""),
      rr: "1:" + n1(ratio) + " (risk ₹" + n1(risk) + ", reward ₹" + n1(rew) + " per share)"
    };
  }
  var UP = "NIFTY 50: above a rising 50 EMA, constructive";
  var SIDE = "NIFTY 50: sideways, mixed signals";
  var DOWN = "NIFTY 50: below a falling 50 EMA, weak";
  var add = function (o) { o.tricky = !!o.tricky; BOOK.takeskip.push(o); };
  function mk(chart, name, ctx, nums, answer, tricky, txt) {
    var o = {
      market: ctx[0], sector: ctx[1], stock: name + " (Hypothetical Example)", trend: ctx[2], volume: ctx[3], setup: ctx[4],
      v: { chart: chart }, answer: answer, tricky: tricky,
      good: txt[0], weak: txt[1], rule: txt[2], risk: txt[3]
    };
    var p = P.apply(null, nums);
    o.entry = p.entry; o.stop = p.stop; o.exit = p.exit; o.rr = p.rr;
    add(o);
  }

  /* ---- 20 EMA pullbacks ---- */
  mk("s-ema20-good", "ABC Ltd.", [UP, "Sector index: leading the market", "Uptrend: higher highs and higher lows; 20 EMA above rising 50 EMA", "Quiet on the pullback, rising on the bounce", "Pullback to the 20 EMA, then a close above the prior day's high"],
    [131.5, 126.5, 141.5, "close above prior day's high (confirmation)", "just below the pullback low ₹127.5", "2R target near the previous swing high"], "take", false,
    ["Every rule is met: trend, aligned EMAs, quiet pullback, confirmation, clear stop.", "Entry came after the bounce started, so a little of the move was already gone.", "Rule satisfied: 'Enter only after a confirming close, with the stop below the pullback low.'", "A sector or market sell-off could still gap price below the stop."]);
  mk("s-ema20-deep", "XYZ Ltd.", [UP, "Sector index: neutral", "Uptrend until now: price has slipped below the 50 EMA", "Heavy on the way down", "Proposed buy after price closes below the 50 EMA and breaks the last higher low"],
    [112, 106, 118, "buying the 'dip' under the averages", "under the recent low ₹108", "back to the old support, only 1R"], "skip", true,
    ["The market is still constructive and the stock was a leader earlier.", "The pullback is too deep. Structure is broken and the reward only equals the risk.", "Rule broken: 'Skip if price closes below the 50 EMA or breaks the last higher low.'", "Buying weakness hoping for a bounce is a guess. The trend may have changed."]);
  mk("s-ema20-whipsaw", "PQR Ltd.", [SIDE, "Sector index: flat", "Sideways: no clear higher highs or lows; EMAs tangled", "Random", "Price touches the 20 EMA in a range"],
    [108.5, 105, 110.5, "touching the 20 EMA", "a few rupees below the range low", "top of the small range"], "skip", false,
    ["The stop is close, so the loss per share is small.", "There is no uptrend. The EMA touch means nothing in a sideways market. Reward is smaller than risk.", "Rule broken: 'The 20 EMA pullback needs a trend (20 EMA above a rising 50 EMA).'", "Many small losses (whipsaw) plus costs can quietly eat the account."]);
  mk("pullback-ema20", "LMN Ltd.", [UP, "Sector index: strong", "Uptrend, but price has closed below the 20 EMA", "Average", "First touch of the 20 EMA with no confirming candle"],
    [112.5, 109.5, 118.5, "buying the first touch", "below the touch low", "back to the prior high"], "skip", true,
    ["Trend and sector are fine, and the risk/reward looks good on paper (1:2).", "There is no confirmation. Price closed below the EMA, not at it. A touch is not a signal.", "Rule broken: 'Touching the 20 EMA is not enough. Wait for a confirming candle.'", "Good-looking reward/risk can hide a weak entry. Waiting may cost a little of the move."]);
  mk("pullback-ema20", "DEF Ltd.", [UP, "Sector index: strong", "Uptrend: 20 EMA above rising 50 EMA", "Quiet pullback, bigger green candle on the bounce", "Second touch of the 20 EMA held and a confirming candle closed above the prior high"],
    [126.8, 122.8, 134.8, "close above prior day's high after the bounce", "below the second touch low ₹123.5", "2R, near the previous high"], "take", false,
    ["The first touch failed, but the second one held with confirmation. Structure intact.", "Entry is 3 candles after the first touch. Patience means a smaller reward than the first idea.", "Rule satisfied: confirmation candle plus a structural stop.", "A market-wide drop can still stop out even a valid trade."]);
  mk("pullback-healthy", "GHI Ltd.", [UP, "Sector index: neutral to strong", "Strong uptrend followed by a calm pullback", "Volume dries up on the pullback", "Orderly low-volume pullback holds above support; first green candle closes above prior high"],
    [122, 118.5, 129, "close above the prior day's high", "below the pullback low", "2R, near the last swing high"], "take", false,
    ["Quiet selling shows sellers are not in a hurry. Support holds and the stop is tight.", "Entry is near the bottom of the pullback, so it can fail if the market turns.", "Rule satisfied: 'Pullbacks on falling volume that hold support are healthy.'", "A single day of bad news can gap price down through the stop."]);
  mk("pullback-deep", "JKL Ltd.", [UP, "Sector index: neutral", "Uptrend damaged: last higher low (₹106) is broken", "Rising on the down days", "Buy attempt after price breaks the last higher low"],
    [105, 102.5, 110, "buying at the low", "tight stop below the low", "the broken level above"], "skip", true,
    ["The reward/risk numbers (1:2) look neat.", "Structure is broken. The pullback has erased most of the previous move.", "Rule broken: 'No uptrend setup if the last higher low breaks.'", "A tight stop under a broken structure is still likely to be hit."]);
  mk("pullback-fail", "MNO Ltd.", [SIDE, "Sector index: weakening", "Lower high just formed after a bounce", "Rising on the down candles", "Bounce attempt that stalls: lower high at ₹124"],
    [124.5, 120.5, 129, "chasing the bounce", "below the bounce low", "the old high"], "skip", false,
    ["The stop is close.", "A lower high is a warning. Reward is only a little more than risk.", "Rule broken: 'Skip any pullback that makes a lower high.'", "The pullback may become a full reversal."]);
  mk("pullback-fail", "RST Ltd.", [UP, "Sector index: strong", "Uptrend with a first pullback to support", "Quiet pullback", "Pullback reaches the support zone; bullish candle closes above prior high"],
    [117, 112, 127, "bounce candle at support", "below the support zone", "2R, near the last swing high"], "take", true,
    ["A valid setup: trend, support, quiet pullback, and a 1:2 plan.", "The trend later failed. A lower high and lower low followed, and the stop was hit for −1R.", "Rule satisfied at entry. The loss was accepted at the stop, as planned.", "Even valid setups lose. Position size kept the loss small. Hindsight is not a rule."]);
  mk("s-ema20-deep", "UVW Ltd.", [UP, "Sector index: strong", "Uptrend, first pullback to the 20 EMA", "Quiet", "Pullback touches the 20 EMA near ₹124; confirmation candle closes above prior high"],
    [125.3, 120.3, 135.3, "close above prior day's high", "below the pullback low", "2R, previous swing high"], "take", true,
    ["All rules were met at entry.", "Price kept sliding, closed below the 50 EMA and hit the stop for −1R.", "Rule satisfied. Result: valid trade that still lost.", "Pullbacks sometimes become reversals. That is why the stop exists."]);

  /* ---- Breakouts ---- */
  mk("breakout-close", "ABC Ltd.", [UP, "Sector index: leading", "Uptrend and a tight base under resistance (₹110–112)", "Volume jumps to nearly 3× average on the breakout day", "Buy-stop just above resistance, daily close above the level"],
    [112.5, 108.5, 124.5, "just above the resistance zone", "below the resistance zone", "3R, next swing area"], "take", false,
    ["Clear level, tight base, strong close, big volume, small stop distance.", "Price may fall back to retest the level before rising.", "Rule satisfied: 'Close above resistance on volume above average with stop below the level.'", "A breakout can still fail within a few days."]);
  mk("breakout-wick", "XYZ Ltd.", [UP, "Sector index: neutral", "Uptrend with resistance at ₹110–112", "Lower than average", "Breakout attempt: wick reaches ₹117 but the candle closes at ₹108.6, back inside the range"],
    [112.5, 107, 123, "buying the intraday spike", "below the zone", "next resistance"], "skip", true,
    ["The trend is up and the level is clear.", "The wick above is a rejection. The close is back inside, and volume is low.", "Rule broken: 'A breakout needs a close above the level, not just a wick.'", "Buying intraday spikes is how many beginners get trapped."]);
  mk("breakout-vol-weak", "PQR Ltd.", [UP, "Sector index: neutral", "Uptrend, resistance at ₹110–112", "About 0.65× average", "Close at ₹114.2 above resistance on weak volume"],
    [114.5, 109, 125.5, "after the close above resistance", "below the old resistance", "1:2 target"], "skip", true,
    ["It closed above resistance and the stop is logical.", "Volume is weak, so few buyers took part. Price stalled in the next candles.", "Rule broken: 'Breakout volume must be above the 20-day average.'", "Weak-volume breakouts often drift back inside the range."]);
  mk("false-breakout", "LMN Ltd.", [UP, "Sector index: strong", "Uptrend, resistance at ₹110–112", "About 1.1× average (rule met, narrowly)", "Close at ₹114 above resistance; entry above the day's high"],
    [114.5, 109, 125.5, "above the breakout day's high", "below the old resistance", "1:2 target"], "take", true,
    ["The rules were met: close above resistance, volume above average, structural stop.", "Volume was only just above average. The market had no strong follow-through.", "Rule satisfied. Price closed back inside the range in 3 days and the stop was hit (−1R). A valid trade that lost.", "False breakouts happen. Accept the loss, journal it, and do not change the rules after one loss."]);
  mk("breakout-retest-good", "DEF Ltd.", [UP, "Sector index: strong", "Uptrend, old resistance ₹117–120 now support", "Quiet on the retest, stronger on the bounce", "Retest of the broken level holds; entry on a close above the retest candle's high"],
    [128, 118.5, 142, "after the bounce from the retest", "below the retest low", "next swing area"], "take", false,
    ["The old resistance acted as support and the stop is logical.", "The entry is far from the low, so the reward is only 1:1.5.", "Rule satisfied: 'Enter a retest only after the level holds and a candle confirms.'", "A retest can fail. Not every breakout gives you one."]);
  mk("breakout-no-retest", "GHI Ltd.", [UP, "Sector index: strong", "Strong uptrend that has already run +50% from the base", "High but fading", "Late entry far above the old resistance because 'it never came back'"],
    [155.5, 139, 164, "chasing at the top of a run", "far below, under the old level", "small gain left"], "skip", false,
    ["The stock is strong and trending.", "The stop is far away and the reward is small. Reward/risk is under 1:1.", "Rule broken: 'Skip if risk/reward is below 1:1.5 or entry is far from invalidation.'", "A missed trade costs nothing. A chased trade can cost a lot."]);
  mk("retest-fail", "JKL Ltd.", [UP, "Sector index: neutral", "Breakout from ₹118, retest back to the level", "Normal", "Retest of the old resistance; bullish candle closes above it"],
    [120.5, 115.5, 130.5, "retest bounce", "below the retest low", "1:2 target"], "take", true,
    ["All rules were met at entry. The plan was clear.", "Price slid back through the old resistance and kept falling. Stop hit (−1R).", "Rule satisfied. The breakout failed, which is part of the process.", "Failed retests happen. Loss size was controlled by position sizing."]);
  mk("failed-breakout-stop", "MNO Ltd.", [UP, "Sector index: neutral", "Uptrend with resistance at ₹117–120", "Breakout day volume 1.9× average", "Breakout above resistance, entry above the high"],
    [121, 116, 131, "above the breakout candle's high", "below the base", "1:2 target"], "take", true,
    ["Trend, volume and level all matched the written rules.", "Price reversed within days and closed under the stop.", "Rule satisfied. The loss of exactly 1R was planned and accepted.", "This is what a normal losing trade looks like. Do not abandon valid rules after one loss."]);
  mk("gap-risk", "RST Ltd.", [UP, "Sector index: neutral", "Uptrend near ₹120", "Normal", "Valid breakout entry; stop at ₹112"],
    [120.5, 112, 137.5, "valid entry", "under the pullback low", "2R target"], "take", true,
    ["The setup is valid and the plan is clear.", "News overnight caused a gap down. Price opened near ₹106, below the stop.", "Rule satisfied. The loss was bigger than 1R because stops are not guaranteed.", "Overnight gap risk is real. Keep position sizes small enough to survive a gap."]);

  /* ---- Support / resistance ---- */
  mk("s-sr-bounce", "UVW Ltd.", [UP, "Sector index: strong", "Uptrend with a support zone (₹103.5–108.5) that held three times", "Small on the dip, bigger on the bounce", "Bounce off the third touch with a bullish candle"],
    [110, 102.5, 126, "bullish candle off support", "below the zone", "previous swing high"], "take", false,
    ["Three prior reactions, a clear zone, trend still up, and 2R reward.", "The stop is wider (₹7.5) so the quantity must be smaller.", "Rule satisfied: 'Support needs multiple reactions and an uptrend.'", "A fourth touch can break support. Zones weaken each time they are tested."]);
  mk("s-sr-knife", "ABC Ltd.", [DOWN, "Sector index: weak", "Strong downtrend, falling fast into a ₹97–102 zone", "Heavy selling", "Buy attempt at support in a falling market"],
    [96.5, 94, 101, "buying a falling knife", "just under the zone", "small bounce"], "skip", true,
    ["Support exists and the numbers look cheap.", "The market and sector are weak. The zone is already breaking.", "Rule broken: 'Do not buy support in a strong downtrend without a confirmed reversal.'", "Cheap can get cheaper. Wait for a higher low and a confirming close."]);
  mk("role-reversal-up", "XYZ Ltd.", [UP, "Sector index: strong", "Old resistance (₹108.5–112) became support", "Dry on the retest", "Retest of the broken level held; entry on bullish candle"],
    [112.5, 108, 124, "after the bounce", "below the old resistance", "next swing high"], "take", false,
    ["Role reversal gives a logical stop and a clear level.", "If the level fails the stock may fall back into the old range.", "Rule satisfied: 'Old resistance can act as support after a confirmed breakout.'", "Do not assume it will hold. Confirm with a candle."]);
  mk("resistance-rejects", "PQR Ltd.", [SIDE, "Sector index: flat", "Range-bound; resistance at ₹118.5–122.5 rejected price three times", "Fading", "Buying 'because it is cheap' near the third rejection"],
    [120, 117, 123, "buying into resistance", "tight stop", "just above the zone"], "skip", false,
    ["The stop is tight.", "You are buying right at resistance with only 1:1 reward.", "Rule broken: 'Do not buy directly into a tested resistance without a close above it.'", "Buying into resistance means selling pressure meets you head-on."]);
  mk("hammer-support", "LMN Ltd.", [UP, "Sector index: neutral", "Pullback in an uptrend into a ₹97–104 support zone", "Spike on the hammer day", "Hammer at support; entry above the hammer's high next day"],
    [104.6, 96, 122, "above the hammer's high", "below the hammer's low", "2R, previous high"], "take", false,
    ["The hammer formed at a level that mattered, in a market that was still constructive.", "The stop is ₹8.6 wide, so quantity is smaller.", "Rule satisfied: 'A candle pattern counts only at a meaningful level.'", "A hammer is not a guarantee. It can fail in a stronger move down."]);
  mk("hammer-fail", "DEF Ltd.", [DOWN, "Sector index: weak", "Strong downtrend; the hammer appeared mid-fall with no support", "Heavy", "Hammer in the middle of a fall"],
    [112, 103.5, 120, "reacting to the candle shape alone", "below the hammer low", "weak bounce"], "skip", false,
    ["The shape looks like a textbook hammer.", "There is no support level and the trend is down. Reward is below risk.", "Rule broken: 'Candle names are not signals. Context decides.'", "Buying candle shapes in a falling market is a common beginner loss."]);
  mk("engulfing-poor", "GHI Ltd.", [DOWN, "Sector index: weak", "Downtrend continues; engulfing candle in the middle of the fall", "Average", "Bullish engulfing with no support nearby"],
    [123.5, 112, 128, "above the engulfing candle", "far below the candle", "small bounce"], "skip", false,
    ["The candle is large and clear.", "There is no support level. The stop is ₹11.5 away for ₹4.5 reward.", "Rule broken: 'Skip if reward/risk is below 1:1.5.'", "Tiny reward for large risk is a losing trade even when it wins sometimes."]);
  mk("channel-up", "JKL Ltd.", [UP, "Sector index: strong", "Rising channel; price at the top line", "Fading", "Buying at the top of the channel"],
    [140, 133, 143, "buying at the upper channel line", "under recent low", "limited room"], "skip", false,
    ["Trend is up.", "Price is near the channel's upper line. Little room to the target.", "Rule broken: 'Skip entries when reward/risk is under 1:1.5.'", "The best entries are near the lower line, not the upper line."]);
  mk("trendline-forced", "MNO Ltd.", [SIDE, "Sector index: neutral", "Choppy range; a line drawn through two random lows", "Random", "Long entry because price 'touched the trendline'"],
    [110.5, 107, 113, "buying a forced trendline", "under the line", "small target"], "skip", false,
    ["The idea is simple.", "Only two touches and price crosses the line often. The line is forced.", "Rule broken: 'A valid trendline needs three clean touches.'", "Forced lines make random moves look like setups."]);

  /* ---- Momentum / continuation ---- */
  mk("base-breakout", "RST Ltd.", [UP, "Sector index: leading", "Uptrend, long base under ₹125–128, price consolidating tightly", "3× average on the breakout day", "Buy-stop above the base resistance"],
    [128.5, 118.5, 148.5, "above resistance", "below the base lows", "2R target"], "take", false,
    ["Trend, base, resistance, breakout and volume all line up.", "The stop is ₹10 away, so size must be small.", "Rule satisfied: 'Trend → base → resistance → breakout on volume.'", "A breakout can reverse back into the base."]);
  mk("uptrend-52wk", "UVW Ltd.", [UP, "Sector index: leading", "Strong trend; price just above the 52-week high after consolidation", "Expands on the new high", "Break above prior 52-week high ₹141 after 20-day consolidation"],
    [142, 135.5, 155, "above the old high", "below the consolidation", "2R target"], "take", false,
    ["Trend, relative strength and a healthy consolidation support the idea.", "A 52-week high can feel 'too high' to beginners. That is a feeling, not a rule.", "Rule satisfied: 'Near highs, healthy base, volume expansion.'", "Failure can come quickly if the market turns."]);
  mk("fomo-chase", "ABC Ltd.", [UP, "Sector index: strong", "Price rose 30% in 6 days with no pullback", "Huge", "Entry after a vertical move"],
    [134.5, 125, 138, "chasing the top", "far below", "little room"], "skip", false,
    ["The stock is strong.", "The move is already extended. Stop distance is large and reward is small.", "Rule broken: 'Do not chase vertical moves. Wait for a base or pullback.'", "FOMO entries often become the top. The loss per share is large."]);
  mk("vcp", "XYZ Ltd.", [UP, "Sector index: strong", "Uptrend with swings getting smaller and tighter", "Volume dries up in the tight area", "Breakout attempt above the tight range high"],
    [123, 119, 131, "above the tight range", "below the tight range low", "2R target"], "take", false,
    ["Contraction shows sellers are drying up. The stop is tight.", "Contraction does not guarantee an upward break.", "Rule satisfied: 'Tight area, volume dry-up, breakout with confirmation.'", "A break down is possible. Honour the stop."]);
  mk("flag-bull", "PQR Ltd.", [UP, "Sector index: strong", "Sharp rise (pole), then a quiet flag", "Falls in the flag, spikes on the breakout", "Breakout above the flag's upper line"],
    [125, 116.5, 142, "above the flag", "below the flag low", "pole-height target idea"], "take", false,
    ["Clear pole, orderly flag, and volume on the break.", "The flag low is ₹8.5 away, so size must be reduced.", "Rule satisfied: 'Enter on the break of the flag with a stop below it.'", "Flags can fail and break down."]);
  mk("flag-failed", "LMN Ltd.", [SIDE, "Sector index: weak", "A flag that broke down through its low", "Rises on the down move", "Long idea after the flag low has broken"],
    [113, 110, 116.5, "buying after the break down", "tight stop", "small bounce"], "skip", false,
    ["The stop is tight.", "The flag failed. The pattern is no longer valid.", "Rule broken: 'If the flag low breaks, the setup is cancelled.'", "Buying a broken pattern means fighting the move."]);
  mk("triangle-asc", "DEF Ltd.", [UP, "Sector index: strong", "Flat resistance ₹121.5 with rising lows", "Rises on the breakout", "Close above the flat resistance"],
    [122, 115, 136, "above the flat top", "below the last rising low", "2R target"], "take", false,
    ["Rising lows show buyers are more aggressive, and the level is clear.", "The stop is ₹7 away.", "Rule satisfied: 'Ascending triangle: enter on the close above the flat top.'", "Triangles can break down instead."]);
  mk("triangle-desc", "GHI Ltd.", [DOWN, "Sector index: weak", "Descending triangle that broke down", "Heavy on the break", "Buying after the breakdown 'for a bounce'"],
    [112.5, 109.5, 118, "buying a breakdown", "tight", "back to the old support"], "skip", true,
    ["The stop is tight and the rebound idea is simple.", "The pattern has resolved down. A bounce is only a guess.", "Rule broken: 'No long trade when the pattern breaks down.'", "Old support often becomes new resistance."]);
  mk("confluence-setup", "JKL Ltd.", [UP, "Sector index: strong", "Uptrend; pullback to support, the 20 EMA and a rising volume bounce", "Quiet pullback, stronger bounce", "Four independent things line up: trend, support, EMA and volume behaviour"],
    [127.5, 122, 139, "above the pullback candle's high", "below the support zone", "2R target"], "take", false,
    ["Several independent factors agree and the stop is logical.", "Support and the EMA are close, so do not double count them.", "Rule satisfied: 'Confluence needs independent evidence.'", "Confluence improves odds slightly. It does not make a trade safe."]);

  /* ---- Reversal / context traps ---- */
  mk("double-top", "MNO Ltd.", [UP, "Sector index: flat", "Price near a double top at ₹120", "Weaker on the second top", "Long entry near the second top"],
    [120, 116, 123, "buying near the resistance", "tight stop", "small target"], "skip", false,
    ["The stop is close.", "Two failed attempts at the same level. Reward/risk is under 1:1.", "Rule broken: 'Do not buy directly into a tested level.'", "A neckline break would send price lower."]);
  mk("head-shoulders", "RST Ltd.", [DOWN, "Sector index: weak", "Head-and-shoulders top broke its neckline", "Heavy on the break", "'It is cheap now', long near ₹98"],
    [98, 95, 103, "buying after the neckline break", "tight", "small bounce"], "skip", true,
    ["The risk is small per share.", "The neckline broke. The pattern points down and the trend is weak.", "Rule broken: 'Do not buy broken patterns.'", "Hoping for a bounce is not a plan."]);
  mk("dow-reversal", "UVW Ltd.", [SIDE, "Sector index: weakening", "Last higher low is about to break; the latest high is lower", "Mixed", "Long entry at the lower high"],
    [125.5, 118, 130, "buying a lower high", "below the last higher low", "small target"], "skip", false,
    ["The trend was strong earlier.", "Trend structure is breaking. Reward is under the risk.", "Rule broken: 'Skip when the last high is lower.'", "A lower high is an early warning."]);
  mk("mean-reversion", "ABC Ltd.", [DOWN, "Sector index: weak", "Price far below its 20 SMA and still falling", "Heavy", "'Oversold' buy with no structure"],
    [96, 93, 106, "buying because RSI looks low", "tight stop", "back to the average"], "skip", true,
    ["The reward looks large (1:3.3).", "Oversold does not mean the price must rise. There is no support or confirmation.", "Rule broken: 'RSI < 30 is not a buy signal by itself.'", "A stock can look oversold for weeks while it keeps falling."]);
  mk("range-choppy", "XYZ Ltd.", [SIDE, "Sector index: flat", "Choppy sideways, no clear levels", "Random", "Trade anyway"],
    [105, 100.5, 108, "no clear trigger", "random", "random"], "skip", false,
    ["Nothing. The setup does not exist.", "There are no clear highs or lows.", "Rule broken: 'No clear level, no trade.'", "Trading random movement means paying costs for no edge."]);
  mk("stop-arbitrary", "PQR Ltd.", [UP, "Sector index: strong", "Uptrend and a decent pullback entry", "Quiet pullback", "Good setup, but the proposed stop is an arbitrary 3% inside normal noise"],
    [112.5, 109, 120, "pullback bounce", "arbitrary ~3% stop", "2R target"], "skip", true,
    ["The setup itself is solid.", "A 3% stop sits inside daily noise. Price dips through it, then resumes without you.", "Rule broken: 'The stop must go at the invalidation point, not at a random percentage.'", "Fix the stop first, recalculate size, then decide again."]);

  /* ---- Trend plan (valid) and extra decisions ---- */
  mk("trade-plan-long", "LMN Ltd.", [UP, "Sector index: strong", "Uptrend; last swing low ₹119 held", "Rising on the bounce", "Entry above the bounce candle, stop below the swing low"],
    [125, 118, 139, "bounce candle's high", "below the swing low", "2R target"], "take", false,
    ["A complete plan: entry, stop, target, and a logical invalidation.", "The reward is just 1:2, so win rate needs to be decent.", "Rule satisfied: 'Plan entry, stop and target before you trade.'", "Position size must be set from the ₹7 risk per share."]);
  mk("trendline-up", "DEF Ltd.", [UP, "Sector index: neutral", "Rising trendline with three clean touches", "Normal", "Third touch with a bullish candle"],
    [122.5, 118.5, 132, "bullish candle at the line", "below the line", "next swing high"], "take", false,
    ["Three touches make the line meaningful. The stop is clear.", "A fourth test can break the line.", "Rule satisfied: 'A valid trendline needs at least three touches.'", "If the line breaks, exit at the stop."]);
  mk("rsi-divergence-fail", "GHI Ltd.", [UP, "Sector index: neutral", "Uptrend, but RSI makes a lower high while price rises", "Normal", "Short-term sell idea (not in this course) or a skip"],
    [138.3, 134, 142, "chasing near the high", "below the pullback", "small gain"], "skip", true,
    ["It is good to notice momentum differences.", "Divergence is not a signal alone. Here it failed and price kept climbing; the idea has a poor reward.", "Rule broken: 'Indicators confirm price structure, they do not replace it.'", "Trading divergence alone is a coin toss."]);
})();
