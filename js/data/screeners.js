window.BOOK = window.BOOK || { days: {}, checkpoints: {}, chapters: [], screeners: [], takeskip: [] };

(function () {
  var VERIFY = "Platform syntax changes often. Check every line against the current TradingView or Chartink documentation before you rely on it. A screener only builds a shortlist. Screener result does not mean Buy. Every candidate requires manual chart review.";

  BOOK.screeners.push(
    {
      name: "Strong Uptrend",
      purpose: "Find stocks that are already trending up, so you spend your chart time on stocks with buyers in control.",
      market: "Works best when NIFTY 50 is also above a rising 50 EMA. In a weak or falling market, the list gets short and low quality.",
      conditions: [
        { rule: "Close > 50 EMA", why: "Price above its medium-term average shows buyers are paying more than the recent average." },
        { rule: "20 EMA > 50 EMA", why: "The faster average above the slower one shows the recent trend is stronger than the older trend." },
        { rule: "50 EMA is higher than it was 10 days ago", why: "A rising average means the trend is still moving up, not just flat." },
        { rule: "Average 20-day traded value above your minimum (for example ₹10 crore)", why: "Liquid stocks let you enter and exit with less slippage." }
      ],
      example: "Hypothetical Example: ABC Ltd. closes at ₹1,240. Its 20 EMA is ₹1,215, its 50 EMA is ₹1,170 and still rising. It passes. It goes on the watchlist, nothing more.",
      chart: "ma-aligned",
      falsePositives: [
        "A stock that already rose 40% in a few weeks. It passes the test but may be too extended to enter safely.",
        "A stock with a news-driven jump. The trend may be one event, not steady buying.",
        "Averages that are close together after a sideways period. The test passes by a tiny margin."
      ],
      manualChecks: [
        "Is the chart making higher highs and higher lows?",
        "Is price very far above the 20 EMA (extended)?",
        "Is there a major resistance zone just above?",
        "Is the broader market and sector supportive?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\n// Idea for the Stock Screener filter panel or a Pine Script indicator\nema20 = ta.ema(close, 20)\nema50 = ta.ema(close, 50)\ncondition = close > ema50 and ema20 > ema50 and ema50 > ema50[10] and ta.sma(volume * close, 20) > 100000000",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close > Latest EMA( Close , 50 )\nand Latest EMA( Close , 20 ) > Latest EMA( Close , 50 )\nand Latest EMA( Close , 50 ) > 10 days ago EMA( Close , 50 )\nand Latest SMA( Volume * Close , 20 ) > 100000000",
      verify: VERIFY
    },
    {
      name: "20 EMA Pullback",
      purpose: "Find uptrending stocks that have pulled back close to their 20 EMA, so you can study whether the pullback is healthy.",
      market: "Best in a trending market. In a sideways market, price crosses the 20 EMA again and again and the list is full of whipsaws.",
      conditions: [
        { rule: "Close > 50 EMA", why: "The bigger trend must still be up. A pullback inside a downtrend is a different story." },
        { rule: "20 EMA > 50 EMA and 50 EMA is rising", why: "This is the trend filter. It removes stocks with flat or falling averages." },
        { rule: "Low is within 2% of the 20 EMA (or close is within 3% above it)", why: "This is the 'near the average' part. The exact distance is your choice. Freeze it before testing." },
        { rule: "Close is below the 5-day high", why: "It shows price has actually pulled back, not just run away from the average." },
        { rule: "Average traded value above your minimum", why: "Liquidity keeps slippage small." }
      ],
      example: "Hypothetical Example: XYZ Ltd. rose from ₹800 to ₹960, then dipped to ₹928. Its 20 EMA is ₹925 and its 50 EMA is ₹880. It passes the scan. The chart review decides if the pullback is healthy.",
      chart: "pullback-ema20",
      falsePositives: [
        "Touching the 20 EMA is not a buy signal. Many names touch it and keep falling.",
        "Deep pullbacks that already broke the last higher low.",
        "Sideways stocks where the averages are tangled."
      ],
      manualChecks: [
        "Is the last higher low still intact?",
        "Did volume dry up during the pullback?",
        "Is there support or an old breakout level nearby?",
        "Is there a clear confirmation candle and a clear stop level?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nema20 = ta.ema(close, 20)\nema50 = ta.ema(close, 50)\nnearEma = low <= ema20 * 1.02 and close >= ema20 * 0.98\ncondition = close > ema50 and ema20 > ema50 and ema50 > ema50[5] and nearEma and close < ta.highest(high, 5)",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close > Latest EMA( Close , 50 )\nand Latest EMA( Close , 20 ) > Latest EMA( Close , 50 )\nand Latest Low <= Latest EMA( Close , 20 ) * 1.02\nand Latest Close >= Latest EMA( Close , 20 ) * 0.98\nand Latest Close < Max( 5 , Latest High )",
      verify: VERIFY
    },
    {
      name: "50 EMA Pullback",
      purpose: "Find stocks in a larger uptrend that have pulled back deeper, toward the 50 EMA, for a closer chart review.",
      market: "Works in moderately strong markets. A deeper pullback needs the market to stay stable.",
      conditions: [
        { rule: "Close > 200 EMA (or 200 SMA)", why: "The long-term picture must still be up before you study a deep pullback." },
        { rule: "50 EMA is rising", why: "The medium-term trend must still point up." },
        { rule: "Low is within 2% of the 50 EMA", why: "This finds stocks that fell back to the next big average." },
        { rule: "20 EMA is above or just crossing the 50 EMA", why: "It shows the recent trend has not fully turned down yet." },
        { rule: "Average traded value above your minimum", why: "Liquidity keeps slippage small." }
      ],
      example: "Hypothetical Example: PQR Ltd. peaked at ₹520, fell to ₹468 and sits next to its 50 EMA at ₹470. It passes. A deeper pullback means more risk, so the chart review is strict.",
      chart: "pullback-deep",
      falsePositives: [
        "A deep pullback can be the first leg of a trend reversal.",
        "The stock may have broken its last higher low even though it touches the 50 EMA.",
        "Falling 20 EMA means short-term momentum is already weak."
      ],
      manualChecks: [
        "Is the structure still higher highs and higher lows?",
        "Is there a support zone at the 50 EMA?",
        "Did selling volume rise as price fell?",
        "Is the stop distance small enough for a good risk/reward?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nema20 = ta.ema(close, 20)\nema50 = ta.ema(close, 50)\nema200 = ta.ema(close, 200)\ncondition = close > ema200 and ema50 > ema50[10] and low <= ema50 * 1.02 and close >= ema50 * 0.97 and ema20 >= ema50 * 0.99",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close > Latest EMA( Close , 200 )\nand Latest EMA( Close , 50 ) > 10 days ago EMA( Close , 50 )\nand Latest Low <= Latest EMA( Close , 50 ) * 1.02\nand Latest Close >= Latest EMA( Close , 50 ) * 0.97",
      verify: VERIFY
    },
    {
      name: "20-Day Breakout",
      purpose: "Find stocks closing at or above their highest level of the last 20 trading days.",
      market: "Works best in a rising market. In a choppy market, many breakouts fail quickly.",
      conditions: [
        { rule: "Close >= highest high of the previous 20 days", why: "A close above recent highs shows buyers pushed through a level where sellers stood before." },
        { rule: "Close > 50 EMA", why: "It keeps you on the side of the bigger trend." },
        { rule: "Close is in the top 30% of the day's range", why: "A strong close means buyers held control into the end of the day." },
        { rule: "Average traded value above your minimum", why: "Breakouts in thin stocks gap and slip badly." }
      ],
      example: "Hypothetical Example: ABC Ltd. has a 20-day high of ₹305. It closes at ₹309, near the top of the day's range. It passes. Chart review checks the base, the volume and the stop distance.",
      chart: "breakout-close",
      falsePositives: [
        "Messy ranges with no clear resistance level.",
        "A breakout after a long vertical run. The entry may be far from a logical stop.",
        "A close just above the level that returns below it the next day."
      ],
      manualChecks: [
        "Is the level obvious on a daily chart?",
        "How tight was the base before the breakout?",
        "How far is the entry from the invalidation point?",
        "Is there nearby resistance above?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nhh20 = ta.highest(high, 20)[1]\nema50 = ta.ema(close, 50)\nstrongClose = (close - low) / (high - low) > 0.7\ncondition = close >= hh20 and close > ema50 and strongClose",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close >= 1 day ago Max( 20 , Latest High )\nand Latest Close > Latest EMA( Close , 50 )\nand ( Latest Close - Latest Low ) / ( Latest High - Latest Low ) > 0.7",
      verify: VERIFY
    },
    {
      name: "Breakout With Volume",
      purpose: "Find 20-day breakouts that came with more participation than normal.",
      market: "Works best when the market is supportive. In a weak market, even high-volume breakouts fail more often.",
      conditions: [
        { rule: "Close >= highest high of the previous 20 days", why: "This is the breakout itself." },
        { rule: "Volume > 1.5 × 20-day average volume (your multiple, frozen before testing)", why: "More volume suggests more buyers took part. It is evidence, not proof." },
        { rule: "Close > 50 EMA and 20 EMA > 50 EMA", why: "It keeps you with the trend." },
        { rule: "Close is in the top 30% of the day's range", why: "It removes breakouts with a long upper wick." },
        { rule: "Average traded value above your minimum", why: "Liquidity matters most on breakout days." }
      ],
      example: "Hypothetical Example: XYZ Ltd. closes at ₹712, above its 20-day high of ₹705. Volume is 2.1 times the 20-day average. It passes. The chart review checks the base and the stop.",
      chart: "base-breakout",
      falsePositives: [
        "A news spike with huge volume that fades the next day.",
        "A breakout that is already far above a sensible stop level.",
        "End-of-quarter or index-event volume that has nothing to do with real demand."
      ],
      manualChecks: [
        "Was the base tight and clear?",
        "Is the entry close enough to the stop for a good risk/reward?",
        "Is there any known event (results, news) soon?",
        "Does the sector support the move?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nhh20 = ta.highest(high, 20)[1]\navgVol = ta.sma(volume, 20)[1]\nema20 = ta.ema(close, 20)\nema50 = ta.ema(close, 50)\ncondition = close >= hh20 and volume > 1.5 * avgVol and close > ema50 and ema20 > ema50 and (close - low) / (high - low) > 0.7",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close >= 1 day ago Max( 20 , Latest High )\nand Latest Volume > 1.5 * 1 day ago SMA( Volume , 20 )\nand Latest Close > Latest EMA( Close , 50 )\nand Latest EMA( Close , 20 ) > Latest EMA( Close , 50 )",
      verify: VERIFY
    },
    {
      name: "Near 52-Week High",
      purpose: "Find stocks trading close to their highest price of the last year. Strong stocks often stay strong, but they can also be extended.",
      market: "Works in healthy bull phases. In a falling market, few stocks qualify and those that do may be defensive or news driven.",
      conditions: [
        { rule: "Close >= 90% of the 52-week high", why: "This keeps only stocks that are near their yearly peak." },
        { rule: "Close > 50 EMA and 50 EMA > 200 EMA", why: "It confirms the trend is up on both medium and long views." },
        { rule: "Average traded value above your minimum", why: "Names near highs attract crowds. You need room to exit." },
        { rule: "20-day price range is below 15% of price (optional)", why: "A tight range near highs hints at a healthy pause, not a vertical spike." }
      ],
      example: "Hypothetical Example: ABC Ltd. has a 52-week high of ₹1,000 and closes at ₹955. Its last 20 days moved in a ₹930–₹960 range. It passes and goes on the watchlist for review.",
      chart: "uptrend-52wk",
      falsePositives: [
        "A stock that went vertical for a few days and is now extended.",
        "A stock near its high because of one big news event.",
        "A stock that is near the high but has been falling for two weeks."
      ],
      manualChecks: [
        "Is the consolidation tight and orderly?",
        "Is relative strength better than NIFTY 50 or the sector index?",
        "Is the stop distance reasonable?",
        "Is there any event risk soon?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nhi52 = ta.highest(high, 252)\nema50 = ta.ema(close, 50)\nema200 = ta.ema(close, 200)\nrange20 = (ta.highest(high, 20) - ta.lowest(low, 20)) / close\ncondition = close >= 0.9 * hi52 and close > ema50 and ema50 > ema200 and range20 < 0.15",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close >= 0.9 * Max( 252 , Latest High )\nand Latest Close > Latest EMA( Close , 50 )\nand Latest EMA( Close , 50 ) > Latest EMA( Close , 200 )",
      verify: VERIFY
    },
    {
      name: "Relative Strength",
      purpose: "Find stocks that rose more than their benchmark over the same period. This is price comparison, not the RSI indicator.",
      market: "Useful in most markets. It matters most when the market is choppy, because it shows which stocks are holding up better.",
      conditions: [
        { rule: "Stock's 60-day return > benchmark's 60-day return (NIFTY 50, or NIFTY BANK / NIFTY IT for sector stocks)", why: "It finds stocks that beat the index over a fixed lookback. Freeze the lookback before testing." },
        { rule: "Stock's 20-day return > benchmark's 20-day return", why: "It checks that the outperformance is recent, not old news." },
        { rule: "Close > 50 EMA", why: "It keeps the trend on your side." },
        { rule: "Average traded value above your minimum", why: "Liquidity keeps slippage small." }
      ],
      example: "Hypothetical Example: ABC Ltd. rose 15% in 60 days while its sector index rose 8% and NIFTY 50 rose 4% (hypothetical returns). It passes and is shortlisted for chart review.",
      chart: "rs-compare",
      falsePositives: [
        "A small stock with a one-off jump. The return looks great, but it may not repeat.",
        "A stock that outperformed only because the index had a very weak period.",
        "A stock that is stretched far above its averages."
      ],
      manualChecks: [
        "Does the chart show a clean structure, not just a big return?",
        "Is the stock also stronger than its sector index?",
        "Is there a setup (pullback or breakout) with a clear stop?",
        "Do not mix this up with the RSI indicator."
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nbench = request.security(\"NSE:NIFTY\", \"D\", close)\nstockRet = close / close[60] - 1\nbenchRet = bench / bench[60] - 1\ncondition = stockRet > benchRet and close / close[20] > bench / bench[20] and close > ta.ema(close, 50)",
      chartink: "// Pseudo-code — verify against current Chartink syntax\n// Chartink does not compare a stock to an index directly in a simple scan.\n// Use a fixed return threshold as a stand-in and compare with the index by hand.\n( Latest Close / 60 days ago Close ) > 1.10\nand Latest Close > Latest EMA( Close , 50 )",
      verify: VERIFY
    },
    {
      name: "Volume Expansion",
      purpose: "Find stocks where today's volume is much higher than normal, so you can see why people are suddenly active.",
      market: "Works in any market, but the meaning changes. Volume with a strong up close is different from volume with a big down close.",
      conditions: [
        { rule: "Volume > 2 × 20-day average volume", why: "It marks a day of unusual activity. The multiple is your choice and should be frozen before testing." },
        { rule: "Close > previous close", why: "It keeps only up days, because heavy selling is a different study." },
        { rule: "Close is in the top 40% of the day's range", why: "It removes days where buyers lost control late." },
        { rule: "Average traded value above your minimum", why: "Unusual volume in thin stocks is often noise." }
      ],
      example: "Hypothetical Example: XYZ Ltd. normally trades 400,000 shares. Today it traded 1,000,000, closed up 3% near the top of its range. It passes. You still need to find out why.",
      chart: "volume-basics",
      falsePositives: [
        "News or results days that spike once and fade.",
        "Index rebalancing or bulk deals that create volume without real demand.",
        "A high-volume day inside a falling stock."
      ],
      manualChecks: [
        "Where on the chart did the volume appear (at a breakout, at highs, after a drop)?",
        "Is there a news or event reason?",
        "Does the next day follow through?",
        "Is there a setup with a clear stop?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\navgVol = ta.sma(volume, 20)[1]\ncondition = volume > 2 * avgVol and close > close[1] and (close - low) / (high - low) > 0.6",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Volume > 2 * 1 day ago SMA( Volume , 20 )\nand Latest Close > 1 day ago Close\nand ( Latest Close - Latest Low ) / ( Latest High - Latest Low ) > 0.6",
      verify: VERIFY
    },
    {
      name: "Volatility Contraction",
      purpose: "Find stocks whose daily swings are getting smaller, which sometimes comes before a bigger move in either direction.",
      market: "Works best in a stable or rising market. Contraction does not tell you the direction.",
      conditions: [
        { rule: "Close > 50 EMA", why: "It keeps the study to stocks in an uptrend." },
        { rule: "ATR(14) today < 0.8 × ATR(14) 20 days ago", why: "ATR measures average daily range. A lower ATR means the swings are getting smaller." },
        { rule: "10-day price range < 8% of price", why: "A tight recent range shows the pause is real." },
        { rule: "10-day average volume < 20-day average volume", why: "Quieter trading during the squeeze is common in tidy bases." },
        { rule: "Average traded value above your minimum", why: "Liquidity matters when the breakout comes." }
      ],
      example: "Hypothetical Example: PQR Ltd. swung ₹40 two months ago. Now its 10-day range is only ₹14 on a ₹300 stock, with lower volume. It passes. The chart review checks if the swings are really shrinking.",
      chart: "vcp",
      falsePositives: [
        "A stock that is quiet because nobody cares. It may stay quiet.",
        "A squeeze that breaks down, not up.",
        "A tight range that is just a pause before a longer decline."
      ],
      manualChecks: [
        "Does each swing look smaller than the last?",
        "Is there a clear resistance level to define a breakout?",
        "Is the stop distance small enough for a good risk/reward?",
        "What is the plan if the stock breaks down?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\natr = ta.atr(14)\nrange10 = (ta.highest(high, 10) - ta.lowest(low, 10)) / close\ncondition = close > ta.ema(close, 50) and atr < 0.8 * atr[20] and range10 < 0.08 and ta.sma(volume, 10) < ta.sma(volume, 20)",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close > Latest EMA( Close , 50 )\nand Latest ATR( 14 ) < 0.8 * 20 days ago ATR( 14 )\nand ( Max( 10 , Latest High ) - Min( 10 , Latest Low ) ) / Latest Close < 0.08",
      verify: VERIFY
    },
    {
      name: "Strong Trend and Consolidation",
      purpose: "Find stocks that rose strongly and are now resting in a tight range, so you can study them before a possible next move.",
      market: "Best when the market is trending up. In a falling market, tight bases often break down.",
      conditions: [
        { rule: "Close > 50 EMA and 50 EMA > 200 EMA", why: "It confirms a strong trend on medium and long views." },
        { rule: "60-day return > 20% (your number, frozen before testing)", why: "A strong prior move is what makes a pause meaningful." },
        { rule: "10-day high-low range < 8% of price", why: "It shows the stock is resting, not falling apart." },
        { rule: "Close within 5% of the 20-day high", why: "It keeps the stock near the top of its pause, close to a possible breakout." },
        { rule: "Average traded value above your minimum", why: "Liquidity keeps slippage small." }
      ],
      example: "Hypothetical Example: ABC Ltd. rose from ₹600 to ₹780 in 60 days, then spent 10 days between ₹765 and ₹790. It passes. Chart review checks whether the rest looks tidy or messy.",
      chart: "confluence-setup",
      falsePositives: [
        "A vertical run followed by a tight range at very extended levels.",
        "A range that is really a slow drift lower.",
        "A pause that sits right under heavy resistance."
      ],
      manualChecks: [
        "Is the pause tight, with small candles and falling volume?",
        "Where would the setup be proven wrong (stop)?",
        "Is there room to the next resistance?",
        "Does the sector support the stock?"
      ],
      tradingview: "// Pseudo-code — verify against current TradingView docs\nema50 = ta.ema(close, 50)\nema200 = ta.ema(close, 200)\nret60 = close / close[60] - 1\nrange10 = (ta.highest(high, 10) - ta.lowest(low, 10)) / close\ncondition = close > ema50 and ema50 > ema200 and ret60 > 0.20 and range10 < 0.08 and close >= 0.95 * ta.highest(high, 20)",
      chartink: "// Pseudo-code — verify against current Chartink syntax\nLatest Close > Latest EMA( Close , 50 )\nand Latest EMA( Close , 50 ) > Latest EMA( Close , 200 )\nand ( Latest Close / 60 days ago Close ) > 1.20\nand ( Max( 10 , Latest High ) - Min( 10 , Latest Low ) ) / Latest Close < 0.08\nand Latest Close >= 0.95 * Max( 20 , Latest High )",
      verify: VERIFY
    }
  );
})();
