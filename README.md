# QuizCraft Pro — Interactive Quiz & Technical Assessment Studio

QuizCraft Pro is an interactive web-based quiz and skill calibration application built with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)**. It allows learners and professionals to choose a specialization track, configure difficulty and pacing rules, answer questions with keyboard or mouse controls, and review an analytical score report.

## Features

* **Specialization Topic Cards & Live Question Preview:** Filter across *All Specializations*, *Web & Cloud Engineering*, *Generative AI & LLMs*, and *Algorithms & Data Structures* with live question counts before launching.
* **Customizable Session Controls:**
  * Select difficulty tiers (*All Tiers*, *Easy*, *Medium*, *Hard*).
  * Configure per-question countdown timers (*15s/20s*, *30s*, *60s*, or *Untimed*).
  * Toggle **Instant Explanations** and **Shuffle Question Order** on or off.
* **Interactive Quiz Engine:**
  * Progress bar, clickable question navigation dots, and live streak indicator.
  * Full keyboard support (`1–4` to select an option, `←` / `→` to navigate questions, `Enter` to advance).
* **Automated Scoring & Detailed Report:**
  * Calculates total points (base points + streak bonuses), accuracy percentage, correct/incorrect/unanswered counts, best streak, and elapsed time.
  * Displays a **Performance by Topic** breakdown bar chart and a filterable question review (*All*, *Correct*, *Needs Review*) with explanations.
  * Includes a **Copy Summary** button to copy results to the clipboard and **Retry Same Set** for immediate re-testing.

## Project Structure

```text
quiz-app/
├── index.html   # Start configuration, active quiz, and results report views
├── styles.css   # Responsive layout, topic cards, progress bars, and review styling
├── app.js       # Question bank, state management, timer, scoring, and DOM rendering
└── README.md    # Project documentation