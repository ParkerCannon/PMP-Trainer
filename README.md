# PMP Trainer — 2026 Exam Edition

A complete, self-contained PMP study program that runs on your computer. No account, no subscription, and no study data leaves your machine.

Built around the PMI **PMP Certification Exam Content Outline (July 2026)** and the **PMBOK Guide 8th edition** framework.

> **Important:** This is an independent study tool. It is not affiliated with, endorsed by, or sponsored by the Project Management Institute. PMP and PMBOK are registered marks of PMI. Practice scores are study aids, not predictions of your official result.
>
> **Contact hours:** This app is a practice and review tool. It does **not** provide PMI's required 35 contact hours of formal project management education. You still need an approved course or training provider for the exam application.

---

## Start the app

Double-click **`Start PMP Trainer.cmd`**.

The launcher:

1. Checks for Windows PowerShell (built in) and Microsoft Edge.
2. Checks for Git. If Git is missing, it offers to install it with `winget` — Git is only needed for the in-app updater.
3. Starts a small local web server at `http://127.0.0.1:8123/`.
4. Opens the app in a clean Edge app window.

Keep the launcher window open while you study, and close it when you are done. The app itself still works offline.

> **Why a local server?** Browsers treat `file://` pages differently and can lose or isolate `localStorage`. Serving from `127.0.0.1` keeps your progress reliable and lets the app save a disk backup.

You can still open `index.html` directly in a browser. The app runs, but the disk backup and Update button are disabled until you use the launcher.

---

## What is inside

| Area | Content |
|---|---|
| **34 lessons** | Start Here (3), People (8), Process (10), Business (8), Cross-cutting (5) |
| **520 original questions** | Scenario-based, with detailed explanations and lesson references |
| **300 flashcards** | Spaced repetition (SM-2 style) across People, Process and Business |
| **Mock exams** | Full 180-question / 240-minute exam with a fresh form each attempt, half mock, and 30-question quick mock |
| **History** | Every finished practice run: date, scope, score, time, and a one-click retry of missed questions |
| **Progress analytics** | Readiness score, domain and task accuracy, weak areas, streaks |
| **Study planner** | 10-week default plan, adjustable to your exam date and weekly hours |
| **Reference library** | 220 glossary terms and 35 formulas/calculators |
| **Backup** | Automatic disk backup, plus manual JSON export and import |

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
6. Use **History** to review past practice runs and retry the questions you missed.
7. Use **Progress** to find weak tasks and retake them.

### Suggested readiness targets

- Lesson coverage: 80%+
- Practice accuracy: 75%+
- Two full mocks completed, ideally 75%+ (above target)
- Mature flashcards: 60%+ of the deck

The dashboard's readiness score weights lesson coverage 20%, confidence-weighted accuracy 40%, best full mock 25%, and mature cards 15%.

---

## Updating

When the app is running through the launcher, click **Check for updates** in the sidebar, or open **Settings → Local save & updates**.

- The launcher's local server runs `git fetch` and `git pull --ff-only` against this GitHub repository.
- If a new version is found, the app offers to reload.
- If you are offline, the check fails cleanly and your app keeps working.
- Changes are only pulled when you click the button; nothing updates in the background.

If you opened the app without the launcher, the Update button explains that the launcher is required.

---

## Your data

The app saves progress in two places when it runs through the launcher:

1. **This browser** — `localStorage` key `pmptrainer.state.v1`.
2. **This PC** — `%LOCALAPPDATA%\PMP Trainer\progress.json`, with a rotating `progress.bak.json`.

The disk copy is what lets you recover after clearing browser data, switching browsers, or reinstalling Edge. It also appears automatically the next time you start with an empty browser.

- **History** lists every finished practice session and mock, with scores and missed-question retry.
- **Settings → Save to disk now** writes the current state immediately.
- **Settings → Restore disk backup** replaces browser progress with the disk copy.
- **Settings → Export / Import backup** moves progress manually as a JSON file.

No analytics, accounts, telemetry or third-party resources are used. The only network request is the optional `git fetch/pull` when you press Update.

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

## Files

```
index.html                  App entry point
Start PMP Trainer.cmd       Launcher (dependency check + local server)
tools/pmp-server.ps1        Local server, disk backup, and updater API
assets/css/theme.css        Theme and layout
assets/js/                  Application engine
data/                       Lessons, questions, flashcards, reference, ECO metadata
```

---

## Content notes

- All questions are original and written for this app.
- The bank contains 520 questions: 128 People, 180 Process, 128 Business, 64 mixed and 20 extra integrated items.
- Question IDs map to official ECO task IDs (P1–P8, PR1–PR10, B1–B8).
- Integrated/cross-cutting questions are tagged to real domains and tasks so they appear in mock exams.
- If you find a content issue, correct the relevant file in `data/`; the startup validator on the Settings page reports structural problems such as missing explanations, duplicate IDs, or an ECO task without a lesson or question.
