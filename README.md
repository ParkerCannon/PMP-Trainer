# PMP Trainer — 2026 Exam Edition

A complete, self-contained PMP study program that runs entirely on your computer. No install, no account, no internet connection, and no data leaves your machine.

Built around the PMI **PMP Certification Exam Content Outline (July 2026)** and the **PMBOK Guide 8th edition** framework.

> **Important:** This is an independent study tool. It is not affiliated with, endorsed by, or sponsored by the Project Management Institute. PMP and PMBOK are registered marks of PMI. Practice scores are study aids, not predictions of your official result.
>
> **Contact hours:** This app is a practice and review tool. It does **not** provide PMI's required 35 contact hours of formal project management education. You still need an approved course or training provider for the exam application.

---

## Start the app

Double-click **`Start PMP Trainer.cmd`**.

It opens the app in Microsoft Edge's app window. If Edge is not installed, it opens in your default browser. You can also double-click `index.html` directly.

Everything runs from local files. No server is required.

---

## What is inside

| Area | Content |
|---|---|
| **34 lessons** | Start Here (3), People (8), Process (10), Business (8), Cross-cutting (5) |
| **520 original questions** | Scenario-based, with detailed explanations and lesson references |
| **300 flashcards** | Spaced repetition (SM-2 style) across People, Process and Business |
| **Mock exams** | Full 180-question / 240-minute exam with a fresh form each attempt, half mock, and 30-question quick mock |
| **Progress analytics** | Readiness score, domain and task accuracy, weak areas, streaks |
| **Study planner** | 10-week default plan, adjustable to your exam date and weekly hours |
| **Reference library** | 220 glossary terms and 35 formulas/calculators |
| **Backup** | JSON export and import of all progress |

### Exam facts reflected in the app

- 180 questions total: 170 scored + 10 pretest
- 240 minutes, with two optional 10-minute breaks
- People 33% · Process 41% · Business 26%
- Approximately 40% predictive and 60% agile/hybrid content
- All 26 official ECO tasks, with every task linked to a lesson and question bank

---

## How to study

1. Open **Planner** and set (or confirm) your exam date and weekly hours. With no date set, the default 10-week plan is used.
2. Work through **Learn** in order, or jump to weak domains from the dashboard.
3. After each lesson, use **Practice** on that task.
4. Review **Flashcards** daily. The app schedules cards with spaced repetition.
5. Take the **Quick mock** early to calibrate, the **Half mock** mid-way, and the **Full mock** when the readiness score is high.
6. Use **Progress** to find weak tasks and retake them.
7. Export a backup from **Settings** before changing browsers or machines.

### Suggested readiness targets

- Lesson coverage: 80%+
- Practice accuracy: 75%+
- Two full mocks completed, ideally 75%+ (above target)
- Mature flashcards: 60%+ of the deck

The dashboard's readiness score weights lesson coverage 20%, confidence-weighted accuracy 40%, best full mock 25%, and mature cards 15%.

---

## Keyboard shortcuts

| Key | Action |
|---|---|
| `Ctrl+K` | Search lessons, questions, glossary |
| `1`–`8` or `A`–`H` | Select an answer |
| `Enter` | Submit answer / next question |
| `Space` | Flip a flashcard |
| `1`–`4` | Grade a flashcard after flipping |
| `←` / `→` | Previous / next exam question |
| `F` | Flag an exam question |

---

## Your data

Progress is stored in this browser's `localStorage` under the key `pmptrainer.state.v1`.

- It is per-browser and per-profile.
- Clearing site data or using private browsing removes it.
- Use **Settings → Export backup** to save a JSON file, and **Import backup** to restore it on another browser or computer.

No analytics, accounts, network calls or external resources are used.

---

## Files

```
index.html                 App entry point
Start PMP Trainer.cmd      Launcher
assets/css/theme.css       Theme and layout
assets/js/                 Application engine
data/                      Lessons, questions, flashcards, reference, ECO metadata
```

---

## Content notes

- All questions are original and written for this app.
- The bank contains 520 questions: 128 People, 180 Process, 128 Business, 64 mixed and 20 extra integrated items.
- Question IDs map to official ECO task IDs (P1–P8, PR1–PR10, B1–B8).
- Integrated/cross-cutting questions are tagged to real domains and tasks so they appear in mock exams.
- If you find a content issue, correct the relevant file in `data/`; the startup validator on the Settings page reports structural problems such as missing explanations, duplicate IDs, or an ECO task without a lesson or question.
