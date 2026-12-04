# Swing Trading: From Zero to Confident

An interactive, page-turning online book that teaches swing trading in 90 days, built for complete beginners who want to understand the **Indian equity market** (NSE, BSE, NIFTY 50, NIFTY BANK, NIFTY IT).

> **Education only. Not financial advice.** All prices in charts and examples are **hypothetical** or **synthetic** and are not recommendations to buy or sell any security. No strategy is guaranteed or always profitable.

It is a static website (HTML + CSS + vanilla JavaScript). No backend, no database, no login, no paid API, no keys.

## What is inside

* **Days 1–90** — each day is about 15–25 bite-sized *spreads* (two facing pages): text on the left, the chart or visual on the right. Learning goals, why it matters, a chart to look at first, a "What do you see?" question, a short explanation, two examples, a bad example, a failed example, a chart challenge, a practice task, a one-question-per-page quiz with explanations and a rule to remember. Pages turn like a real hardcover book.
* **Weekly checkpoints** after Days 14, 21, … 84 (Day 7 is the Week 1 checkpoint): quiz, chart-identification and a Take/Skip challenge.
* **Bonus: Strategy Playbook** — 10 strategies, each with a screener, good / bad / failed examples, entry, stop, position size, exit, management, **"How to Backtest This Strategy"**, result analysis, Take/Skip drill and a printable checklist.
* **Screener Library** (10 screeners), **Screener Builder**, **Screener-to-Chart workflow**.
* **Institutional strategies** explained in simple English, with sources and a practice lab.
* **Take-or-Skip Lab** (30+ examples), **Build-a-Trade Lab**, **Final 90-Day Exam**, **Final Capstone** simulation and the **Final Trading Framework**.
* **Backtest Simulator:** pick any of the 10 strategies and run its frozen rules on synthetic data or on your own daily CSV history. It shows trades, win rate, average win and loss in R, expectancy, profit factor, drawdown, losing streak, an equity curve, results by market regime, and an in-sample vs out-of-sample check. It can also compare all 10 strategies on the same data and send trades to the Journal.
* **Tools:** position-size calculator, risk/reward calculator, expectancy calculator, **Backtest Journal** (save locally, export/import CSV) with a **performance dashboard** and strategy comparison.
* **Reader features:** hardcover that opens, realistic two-page flip (single page on phones), XP, levels and a reading streak, page-edge click zones, arrow-key and swipe navigation, contents, search, searchable glossary (terms are underlined in lessons), bookmarks, notes, progress dashboard, dark / light theme, print-friendly strategy cards.
* Progress, bookmarks, quiz scores, notes, theme and journal are saved in your browser (`localStorage`). If storage is blocked, the book still works (nothing is saved).

## Reading like a books app

* **Library** home screen (like Apple Books): a *Continue reading* card, a shelf of covers for the 12 course parts, the playbook, labs and exams, plus tools.
* **Immersive reader:** the page fills the screen. The top bar and bottom bar hide themselves while you read.
  * Tap or click the **middle** of a page (or press **M**) to show or hide the menu.
  * Tap the **edges** of a page, press **← →**, or swipe to turn pages.
  * Press **F** (or the ⛶ button) for **full screen**. In full screen move the mouse to the top or bottom edge to bring the menu back. **Esc** exits.
  * The **Aa** button changes text size, font (serif / sans), theme (**Paper, Sepia, Gray, Night**) and turns the page-turn animation on or off.
  * The bottom slider scrubs through the current lesson and shows pages and minutes left. **B** bookmarks the lesson.

## Run it on your computer

Just open `index.html` in a browser. Nothing else is needed.

Or serve the folder:

```bash
cd swing-book
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish on GitHub Pages (exact steps)

1. **Create a repository** on GitHub, for example `swing-trading-book` (Public).
2. **Add the files.** In a terminal inside this folder:
   ```bash
   git init
   git add .
   git commit -m "Add swing trading book"
   git branch -M main
   git remote add origin https://github.com/<your-username>/swing-trading-book.git
   ```
3. **Push:** `git push -u origin main`
4. On GitHub open the repository → **Settings**.
5. In the left menu click **Pages**.
6. Under **Build and deployment → Source** choose **Deploy from a branch**. Select branch **main** and folder **/ (root)**, then **Save**.
7. Wait about a minute. Your book is published at  
   `https://<your-username>.github.io/swing-trading-book/`
8. **If something looks broken (blank page, missing styles):**
   * All paths in this project are **relative** (`css/styles.css`, `js/app.js`, `js/data/...`) and navigation uses `#/…` hash links, so the site works under a repository path. Do **not** add a leading `/` to any path.
   * Make sure `index.html` is in the repository root (not inside a sub-folder).
   * Hard-refresh the page (Ctrl/Cmd + Shift + R) after each deployment.
   * Open the browser developer tools → Console / Network tab and look for 404 errors. A 404 for a file under `js/data/` usually means a file name was changed or not committed.
   * The empty file `.nojekyll` is included so GitHub does not try to process the files.

## Project structure

```text
index.html            the reader (cover, contents, page-flip stage)
css/styles.css        design system, dark/light themes, animations
js/charts.js          SVG chart engine (synthetic candlesticks, annotations, equity curves)
js/presets.js         ~115 original teaching charts (all hypothetical)
js/render.js          visuals, quizzes, calculators, statistics
js/spreads.js         turns lessons/chapters into two-page spreads (text left, visual right)
js/app.js             routing, page-flip, progress, bookmarks, search, tools, journal
js/data/*.js          the book's content (days, checkpoints, strategies, screeners, labs, institutions…)
tools/                content schema, validators and tests (Node, optional)
```

## Developing / checking content (optional)

```bash
node tools/test-charts.js            # render every chart preset
node tools/validate.js js/data/days-01-05.js   # check a content file against the schema
node tools/test-book.js              # render every page of the whole book and report problems
```

## Honest limits

* Charts are **synthetic teaching charts**, not real market data. Real historical examples were deliberately not used because verified prices are required for those.
* Screener code for TradingView / Chartink is shown as **pseudo-code**; platform syntax changes. Verify it against current platform documentation.
* Institutional chapters rely on general, public descriptions. Verify the cited public pages for current wording.
* Backtest numbers in the playbook are **Example / Synthetic Data** used to teach the formulas. They are not evidence that any strategy works. Test exact rules yourself, include costs and slippage, and use an out-of-sample period.
