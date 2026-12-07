/* Start Here modules S1–S3. */
(function () {
  "use strict";

  L({
    id: "S1",
    domain: "start",
    task: null,
    order: 1,
    title: "How the 2026 PMP exam actually works",
    summary: "The blueprint, the question mix, the scoring rules and the eligibility facts you need before you study a single process.",
    minutes: 18,
    objectives: [
      "Describe the exam's length, domain weights and question formats.",
      "Explain how pretest items and criterion-referenced scoring work.",
      "Separate exam facts from myths and know what this app does not provide."
    ],
    sections: [
      { t: "h", text: "One exam, three domains, 26 tasks" },
      { t: "p", text: "The PMP exam is built from the PMI **Exam Content Outline (ECO)**. The July 2026 ECO organizes the exam into three domains and 26 tasks. People is 33% of the exam, Process is 41%, and Business Environment is 26%. Those weights are not a suggestion: expect roughly one third of your questions to be about people and teams, and the largest block to be about planning and delivering the work." },
      { t: "table", headers: ["Exam fact", "Detail"], rows: [
        ["Total questions", "180"],
        ["Scored questions", "170"],
        ["Pretest questions", "10 (ungraded, unidentified)"],
        ["Time", "240 minutes, including two optional 10-minute breaks"],
        ["Domain weights", "People 33% · Process 41% · Business Environment 26%"],
        ["Delivery mix", "Roughly 40% predictive, 60% agile or hybrid"],
        ["Pass mark", "Not published; criterion-referenced"]
      ]},
      { t: "callout", variant: "exam", title: "What 240 minutes really means", text: "That is 80 seconds per question on average. Some scenario questions will take two minutes; some recall items will take twenty seconds. You are not expected to finish every question with time to spare, but you are expected to keep moving. Practice pacing is a skill, not a side effect." },
      { t: "h", text: "The 26 tasks are the real syllabus" },
      { t: "p", text: "Each domain contains tasks, and each task contains enablers. Enablers are examples of what a competent project manager might do; they are illustrative, not a checklist. The exam tests judgment across those tasks, not memorization of a single textbook. That is why scenario questions dominate: you are being asked what you would do **first**, **next**, or **best** in a messy situation." },
      { t: "list", items: [
        "**People (8 tasks):** vision, conflict, team leadership, stakeholder engagement, expectation alignment, customer expectations, knowledge transfer, communication.",
        "**Process (10 tasks):** integrated planning, scope, value delivery, resources, procurement, finance, quality, schedule, status evaluation, closure.",
        "**Business Environment (8 tasks):** governance, compliance, change control, impediments and issues, risk, continuous improvement, organizational change, external environment."
      ]},
      { t: "h", text: "Question formats you will meet" },
      { t: "table", headers: ["Format", "What to expect"], rows: [
        ["Single response", "Four options, one best answer. The most common format."],
        ["Multiple response", "Select all that apply; the stem usually says how many."],
        ["Matching", "Drag or select pairs, often terms to definitions or tools to purposes."],
        ["Case sets", "A shared scenario followed by several questions."],
        ["Graphic / hotspot", "Interpret a chart, network diagram or screen and select the answer."],
        ["Pull-down / point-and-click", "Complete a sentence or select an area on an exhibit."]
      ]},
      { t: "h", text: "How scoring works" },
      { t: "p", text: "PMI does not publish a passing score. The exam is criterion-referenced: your performance is compared to a standard of competence, not to other candidates. Ten questions are pretest items being evaluated for future exams and do not count. You will not know which ten they are, so treat every question as scored." },
      { t: "callout", variant: "tip", title: "What this means for practice", text: "Do not chase a mythical pass mark. Use 75%+ on full-length mocks as a demanding study target, then focus on the domains and tasks where your misses cluster. A single high mock score is less informative than a stable trend." },
      { t: "h", text: "Eligibility and the 35-hour requirement" },
      { t: "list", items: [
        "Four-year degree: 36 months of project leadership experience within the last 10 years.",
        "Associate's degree or global equivalent: 48 months.",
        "High school diploma or GED: 60 months.",
        "GAC-accredited bachelor's degree: 24 months.",
        "Plus 35 hours of project management education or training, or an active CAPM certification."
      ]},
      { t: "callout", variant: "warn", title: "This app is not the 35-hour course", text: "PMP Trainer is an independent study tool. It does not issue a certificate and does not satisfy PMI's 35 contact-hour training requirement. You still need eligible training from a PMI Authorized Training Partner, a GAC program, an accredited institution, an employer program, or a qualifying self-paced course with an end-of-course assessment. Always verify current requirements at pmi.org." },
      { t: "h", text: "What the exam is really testing" },
      { t: "p", text: "The exam rewards a specific professional posture: understand before acting, follow the process, involve the right people, protect value, and prefer prevention over cleanup. It punishes unilateral decisions, blame, skipping steps and heroics. You will see that posture again in S3, and it will decide dozens of questions you are unsure about." }
    ],
    keyTerms: [
      { term: "ECO", def: "Exam Content Outline: PMI's official blueprint of domains, tasks and enablers." },
      { term: "Pretest items", def: "Ten unscored questions used to evaluate future exam content." },
      { term: "Criterion-referenced", def: "Scored against a competence standard rather than against other test takers." }
    ],
    tips: [
      "Know the three domain weights cold; they tell you where to spend study time.",
      "Treat every question as scored, because pretest items are invisible.",
      "Use full mocks to build stamina, not just to get a number."
    ],
    traps: [
      "Assuming a published pass mark exists. It does not.",
      "Thinking agile is a separate exam. Agile and hybrid content is woven through all three domains.",
      "Confusing this trainer with accredited 35-hour training."
    ],
    check: {
      q: "A candidate says they only need to study Process because it is the biggest domain. What is the best response?",
      options: [
        "Correct — Process is 41%, so the other domains can be ignored.",
        "Incorrect — all three domains are weighted and a weak domain can sink the overall score.",
        "Correct — People and Business are only on the job, not the exam.",
        "Incorrect — the exam weights change every month."
      ],
      answer: 1,
      why: "Process is the largest single domain at 41%, but People (33%) and Business Environment (26%) together are 59% of the exam. All three must be developed."
    }
  });

  L({
    id: "S2",
    domain: "start",
    task: null,
    order: 2,
    title: "Build a study system that survives real life",
    summary: "Evidence-based study methods, a weekly cadence, and how to use the trainer's readiness signal without gaming it.",
    minutes: 16,
    objectives: [
      "Choose study methods that produce durable recall.",
      "Build a weekly loop of lessons, practice, cards and mocks.",
      "Interpret the readiness heuristic honestly."
    ],
    sections: [
      { t: "h", text: "Study design beats study hours" },
      { t: "p", text: "Reading alone feels productive and produces weak retention. The exam demands retrieval under time pressure, so your study should look like retrieval under time pressure. Three methods do most of the work: **retrieval practice** (answer before you reread), **spaced repetition** (revisit material at expanding intervals), and **interleaving** (mix domains and question types rather than blocking one topic for hours)." },
      { t: "list", items: [
        "**Retrieval:** close the lesson and write the five key ideas from memory, then check.",
        "**Spacing:** review a module after one day, three days, a week, then monthly.",
        "**Interleaving:** mix People, Process and Business questions in the same set.",
        "**Elaboration:** explain a concept to an imaginary junior PM in plain language.",
        "**Error analysis:** for every miss, name the reason, not just the right answer."
      ]},
      { t: "h", text: "The weekly loop" },
      { t: "ol", items: [
        "Read one to three modules and mark them complete.",
        "Run a 10–20 question practice set on the same tasks.",
        "Review every miss and add the distinction to your error log.",
        "Do your due flashcards in short daily sessions.",
        "Every second week, take a half mock; in the final month, take full mocks.",
        "At week's end, pick the two weakest tasks and schedule them first next week."
      ]},
      { t: "table", headers: ["Cadence", "Time", "Purpose"], rows: [
        ["Daily", "15–25 min", "Due flashcards plus a short question set"],
        ["3× per week", "45–60 min", "New modules and task practice"],
        ["Weekly", "30 min", "Error-log review and plan adjustment"],
        ["Every 2 weeks", "2 hours", "Half mock and review"],
        ["Final month", "4 hours", "Full mock under exam conditions"]
      ]},
      { t: "h", text: "Use the trainer's systems" },
      { t: "p", text: "Lessons build coverage. Practice builds discrimination between plausible answers. Flashcards build automatic recall of terms and formulas. Mocks build stamina and triage. The readiness score combines lesson coverage (20%), practice accuracy (40%), your best full mock (25%) and mature flashcards (15%). It is a study heuristic, not a PMI score." },
      { t: "callout", variant: "warn", title: "Do not game the readiness score", text: "Clicking through lessons without reading, or repeating easy questions you already know, inflates the number without building competence. The score is useful only if the inputs are honest. Accuracy from a narrow set of easy questions is not the same as exam readiness." },
      { t: "h", text: "Keep an error log" },
      { t: "p", text: "An error log is the highest-return artifact in your study system. For each miss, record four things: the concept being tested, why the wrong answer was attractive, the rule that resolves it, and the task ID. Review the log before each mock and after each lesson block." },
      { t: "example", title: "Error-log entry", text: "Question: a sponsor asks you to skip change control to hit a date. I chose 'escalate to the PMO.' Correct answer: 'assess the change and follow the change control process.' Why I missed: I jumped to escalation before assessing. Rule: assess → document → decide through governance → communicate. Task B3." },
      { t: "h", text: "Protect the plan from real life" },
      { t: "p", text: "A plan that assumes perfect weeks will fail in week two. Build a minimum viable day: ten minutes of cards and five questions. On good days, do more. Consistency compounds; heroic weekends do not. If you fall behind, cut new material before you cut review and mocks." }
    ],
    keyTerms: [
      { term: "Retrieval practice", def: "Recalling information from memory rather than rereading it." },
      { term: "Spaced repetition", def: "Reviewing material at expanding intervals to strengthen long-term memory." },
      { term: "Interleaving", def: "Mixing topics or question types within a study session." }
    ],
    tips: [
      "Answer questions before you feel ready; the struggle is the learning.",
      "Review misses the same day, while the reasoning is still visible.",
      "Schedule the hardest domain in your best energy window, not your leftovers."
    ],
    traps: [
      "Highlighting and rereading as the primary method.",
      "Studying only your strongest domain because it feels good.",
      "Saving all mocks for the last week, when there is no time to repair weaknesses."
    ],
    check: {
      q: "You have six weeks left and are behind on lessons. What should you cut first?",
      options: [
        "All mock exams, to free up reading time.",
        "Flashcard reviews, since they are optional.",
        "New lesson coverage, while protecting practice, review and at least one full mock.",
        "The weakest domain, because it will take the longest."
      ],
      answer: 2,
      why: "In a compressed timeline, new coverage has the lowest marginal return. Protect retrieval, error repair and mock exposure; add only the lessons that fill critical gaps."
    }
  });

  L({
    id: "S3",
    domain: "start",
    task: null,
    order: 3,
    title: "The PMI mindset and exam tactics",
    summary: "How to choose between two plausible answers, decode question keywords, and manage the clock without panicking.",
    minutes: 20,
    objectives: [
      "Apply a consistent decision hierarchy to scenario questions.",
      "Recognize the keywords that change what the question is asking.",
      "Triage difficult questions without losing the exam to them."
    ],
    sections: [
      { t: "h", text: "The answer key is a professional posture" },
      { t: "p", text: "Most misses are not knowledge gaps; they are judgment gaps. Two answers are plausible, and one reflects how a strong project manager behaves. The exam consistently prefers the answer that **assesses before acting**, **follows the established process**, **collaborates before escalating**, **addresses root cause**, and **protects value and the team**." },
      { t: "list", items: [
        "**Assess first.** Gather data, review the plan, talk to the people involved before changing anything.",
        "**Follow process.** Change requests go through change control; risks go through risk management; issues go to the issue log.",
        "**Collaborate before escalating.** Talk to the person or team first; escalate when authority or thresholds require it.",
        "**Prevent over inspect.** Fix the system, not just the symptom.",
        "**Protect the team.** Do not sacrifice sustainable pace, safety or quality for a date.",
        "**Deliver value.** Output is not value; outcomes and benefits are."
      ]},
      { t: "callout", variant: "exam", title: "The 'first' trap", text: "When a question asks what to do **first**, the correct answer is often a small assessment step that feels too modest: review the charter, check the risk register, meet with the stakeholder, analyze the impact. Candidates lose points by jumping to the satisfying action." },
      { t: "h", text: "Decode the keyword" },
      { t: "table", headers: ["Keyword", "What it changes"], rows: [
        ["First", "The earliest correct step, often assessment or authorization."],
        ["Next", "The step immediately after the current situation, not the final fix."],
        ["Best", "The most effective option that respects process, people and value."],
        ["Except / NOT", "Three answers are correct in general; one is wrong or inappropriate."],
        ["Most likely", "The probable outcome or the most common cause, not the ideal remedy."],
        ["Should have", "A retrospective judgment about what was missed earlier."]
      ]},
      { t: "h", text: "Question archetypes" },
      { t: "p", text: "Most scenario questions fall into recognizable families. Naming the family narrows the options before you even read them carefully." },
      { t: "table", headers: ["Archetype", "Typical correct move"], rows: [
        ["Stakeholder disagreement", "Facilitate alignment to project objectives; do not choose a winner."],
        ["Scope creep", "Assess impact, then route through change control."],
        ["Schedule slip", "Analyze the cause and critical path before crashing or fast tracking."],
        ["Team conflict", "Address it early, privately, using a collaborative approach."],
        ["Risk becoming issue", "Move it to the issue log and execute the response."],
        ["Vendor underperformance", "Review the contract, document, and use the agreed remedy path."],
        ["Quality defect", "Find root cause and prevent recurrence; do not just rework."],
        ["Sponsor pressure", "Make the trade-off explicit and use governance."]
      ]},
      { t: "h", text: "Eliminate like a pro" },
      { t: "ol", items: [
        "Delete answers with absolutes that ignore context: always, never, immediately, ignore.",
        "Delete answers that skip assessment or bypass governance.",
        "Delete answers that blame individuals or the team.",
        "Delete answers that solve a symptom without addressing cause.",
        "Between the remaining two, choose the one that is reversible and preserves relationships.",
        "If still stuck, choose the option that keeps the project moving with the least irreversible risk."
      ]},
      { t: "h", text: "Manage the clock" },
      { t: "p", text: "At 80 seconds per question, you cannot afford to donate four minutes to a single item. Use two passes. First pass: answer what you know, flag what you do not, and never leave a blank. Second pass: return to flagged items with fresh eyes. On a 180-question exam, a one-minute overrun repeated twenty times costs you twenty questions." },
      { t: "formula", text: "Pacing target = 240 minutes / 180 questions = 1.33 minutes per question", caption: "Check your elapsed time every 30 questions. You should be near 40 minutes, 80 minutes, 120 minutes and 160 minutes." },
      { t: "h", text: "Handle the breaks" },
      { t: "p", text: "The two 10-minute breaks are optional but valuable. Stand up, drink water, and avoid reviewing questions you cannot change. On the real exam, you may review unanswered or flagged items before submitting each section, so use the review screen deliberately rather than panic-checking every answer." },
      { t: "callout", variant: "trap", title: "The overthinking spiral", text: "If you have eliminated two options and still cannot decide, commit and move. Rereading the same stem five times rarely produces new information; it produces doubt. Your first reasoned choice is usually better than a late, anxious change." }
    ],
    keyTerms: [
      { term: "Decision hierarchy", def: "A consistent order of preference—assess, follow process, collaborate, prevent, protect value—used to resolve ambiguous scenarios." },
      { term: "Triage", def: "Rapidly categorizing questions as answer-now, flag-and-return, or guess-and-move." }
    ],
    tips: [
      "Read the last line of the stem first; it tells you what the question actually wants.",
      "Predict the answer before reading options, then find the closest match.",
      "Trust the process answer over the heroic answer."
    ],
    traps: [
      "Choosing the most decisive-sounding option instead of the correct first step.",
      "Missing 'EXCEPT' and selecting a true statement.",
      "Changing a correct answer because of anxiety rather than new evidence."
    ],
    check: {
      q: "A key stakeholder demands that a new feature be added immediately, mid-sprint, bypassing the product owner. What should the project manager do first?",
      options: [
        "Tell the team to add it to the current sprint to preserve the relationship.",
        "Escalate the stakeholder to the sponsor for violating process.",
        "Discuss the request with the stakeholder and product owner to understand the need and assess impact against the sprint goal and backlog.",
        "Reject the request because scope cannot change during a sprint."
      ],
      answer: 2,
      why: "Assess and involve the decision owner before acting. The product owner owns backlog ordering, and the team should understand impact before accepting or rejecting. Escalation and flat rejection are premature."
    }
  });
})();
