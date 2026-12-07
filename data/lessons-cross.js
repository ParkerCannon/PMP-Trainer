/* Cross-cutting modules X1–X5. */
(function () {
  "use strict";

  L({
    id: "X1",
    domain: "cross",
    task: null,
    order: 30,
    title: "Agile and hybrid delivery deep dive",
    summary: "Scrum, Kanban and flow, agile planning and metrics, scaling, and how hybrid really works in a governed organization.",
    minutes: 30,
    objectives: [
      "Explain Scrum roles, events, artifacts and commitments.",
      "Use Kanban and flow metrics to diagnose delivery problems.",
      "Tailor a hybrid approach that satisfies governance without killing agility."
    ],
    sections: [
      { t: "h", text: "Agile is a set of values before a set of ceremonies" },
      { t: "p", text: "The Agile Manifesto values individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan. The right side still has value; agile simply weights the left side more heavily. Ceremonies without those values become theater." },
      { t: "table", headers: ["Scrum element", "Purpose"], rows: [
        ["Product Owner", "Maximizes value; owns and orders the product backlog"],
        ["Scrum Master", "Helps the team apply Scrum; removes impediments; coaches"],
        ["Developers", "Create the increment; self-manage the work"],
        ["Sprint", "A fixed timebox, usually 1–4 weeks"],
        ["Sprint Planning", "Select work and define a sprint goal"],
        ["Daily Scrum", "Inspect progress toward the sprint goal; adapt"],
        ["Sprint Review", "Inspect the increment with stakeholders; adapt the backlog"],
        ["Sprint Retrospective", "Improve how the team works"],
        ["Product Backlog", "Ordered, emergent list of what the product needs"],
        ["Sprint Backlog", "The sprint goal, selected items and plan"],
        ["Increment", "A usable step toward the product goal"],
        ["Definition of Done", "The quality bar every increment must meet"]
      ]},
      { t: "h", text: "Kanban and flow" },
      { t: "p", text: "Kanban visualizes work, limits work in progress, manages flow, makes policies explicit and improves collaboratively. It does not prescribe roles or iterations. Its power is exposing bottlenecks: when a column is full, the constraint is visible, and the team should stop starting new work and finish what is in progress." },
      { t: "list", items: [
        "**WIP limit:** cap work in each state to reduce multitasking and queueing.",
        "**Cycle time:** time from start to finish; a key predictability measure.",
        "**Lead time:** time from request to delivery; what customers experience.",
        "**Throughput:** items completed per period; used for forecasting.",
        "**Cumulative flow diagram:** shows queue growth and bottlenecks over time.",
        "**Little's Law:** WIP = throughput × cycle time; useful for what-if analysis."
      ]},
      { t: "callout", variant: "example", title: "Diagnosing with flow", text: "A team complains it is busy but delivery is slow. The board shows 18 items in progress and a WIP limit of 4. Cycle time has doubled. The fix is not more people; it is finishing work, reducing batch size and limiting WIP so the constraint moves." },
      { t: "h", text: "Agile planning and estimation" },
      { t: "p", text: "Agile planning is continuous and layered: product vision and goal, roadmap, release plan, iteration plan, daily plan. Stories are refined just in time, estimated relatively (story points), and accepted against criteria. Velocity is a forecasting tool, not a productivity score. Scope can flex; time and quality are protected." },
      { t: "table", headers: ["Practice", "Common mistake"], rows: [
        ["Story points", "Comparing velocity across teams as a performance metric"],
        ["Sprint goal", "Treating the sprint as a list of unrelated tickets"],
        ["Backlog refinement", "Waiting until planning to clarify stories"],
        ["Definition of Done", "Declaring done when code is written but untested"],
        ["Retrospective", "Generating actions with no owner or follow-up"],
        ["Estimation", "Converting points to hours and micromanaging the result"]
      ]},
      { t: "h", text: "Scaling agile" },
      { t: "p", text: "Scaling frameworks (SAFe, LeSS, Scrum@Scale, Nexus) coordinate multiple teams around shared value. The exam does not require framework orthodoxy, but it does expect you to recognize dependency management, shared goals, integrated cadence and cross-team impediments. The Scrum of Scrums is a simple coordination pattern." },
      { t: "h", text: "Hybrid delivery in practice" },
      { t: "list", items: [
        "Use stage gates for funding and compliance; use iterations for product discovery and delivery.",
        "Maintain a milestone roadmap for governance and a backlog for the team.",
        "Keep a single source of truth for scope; map backlog items to business outcomes.",
        "Define which changes are product decisions and which are baseline changes.",
        "Measure both outcome (benefits) and flow (cycle time, predictability).",
        "Avoid double planning: one plan for the team, one summary for governance."
      ]},
      { t: "callout", variant: "warn", title: "Agile in name only", text: "Daily stand-ups, sticky notes and a 'sprint' do not make an organization agile. If scope is fixed, decisions are centralized, and teams cannot talk to customers, the ceremonies are decoration. Tailor the governance and decision rights, not just the meeting calendar." },
      { t: "h", text: "Choosing agile, predictive or hybrid" },
      { t: "table", headers: ["Factor", "Favors adaptive", "Favors predictive"], rows: [
        ["Requirement certainty", "Low / emergent", "High / stable"],
        ["Feedback access", "Continuous customer access", "Limited access"],
        ["Risk of late discovery", "High", "Low"],
        ["Regulatory gates", "Can be layered", "Often dominant"],
        ["Team capability", "Cross-functional, disciplined", "Specialized, coordinated"],
        ["Contract type", "Flexible / capacity-based", "Fixed scope / fixed price"]
      ]},
      { t: "p", text: "Most real projects are hybrids. The exam rewards the reasoning behind the choice and the discipline to make it work, not ideological purity." }
    ],
    keyTerms: [
      { term: "Sprint goal", def: "The single objective that gives a sprint focus and coherence." },
      { term: "Definition of Done", def: "The shared quality criteria for an increment." },
      { term: "Cycle time", def: "Time from work starting to work finishing." },
      { term: "WIP limit", def: "A cap on work in progress to improve flow." }
    ],
    tips: [
      "Protect the sprint goal; it is the unit of focus, not the ticket.",
      "Use flow metrics to diagnose, not to rank people.",
      "Tailor governance, not just ceremonies, for hybrid delivery."
    ],
    traps: [
      "Treating velocity as a productivity score.",
      "Calling a fixed-scope, command-and-control project agile.",
      "Scaling ceremonies without scaling dependency management."
    ],
    check: {
      q: "A team's board shows 20 items in progress, cycle time is rising, and throughput is flat. What is the best first action?",
      options: [
        "Add two developers to increase capacity.",
        "Enforce a WIP limit and focus on finishing work before starting new items.",
        "Ask the team to work overtime to clear the backlog.",
        "Reduce the definition of done so items can close faster."
      ],
      answer: 1,
      why: "The system is congested with work in progress. Limiting WIP and finishing work improves flow and exposes the real constraint. Adding people, overtime or lowering quality does not address the queue."
    }
  });

  L({
    id: "X2",
    domain: "cross",
    task: null,
    order: 31,
    title: "PMBOK 8: principles, domains and processes",
    summary: "A study map of the 6 principles, 7 performance domains and 40 processes—and how to use them without memorizing a matrix.",
    minutes: 24,
    objectives: [
      "Explain the six PMBOK 8 principles in practical terms.",
      "Map the seven performance domains to project outcomes.",
      "Use the process map as a diagnostic rather than a checklist."
    ],
    sections: [
      { t: "h", text: "From process groups to outcomes" },
      { t: "p", text: "The PMBOK Guide has evolved from a process-centric reference to a principles-and-outcomes framework. The 8th edition organizes around six principles and seven performance domains, while still providing a process map for those who need it. The exam tests judgment, so learn the intent behind the elements rather than reciting definitions." },
      { t: "h", text: "The six principles" },
      { t: "table", headers: ["Principle", "What it asks of you"], rows: [
        ["Adopt a holistic view", "See the project as part of a wider system of strategy, operations, stakeholders and value."],
        ["Focus on value", "Prioritize outcomes and benefits over output and activity."],
        ["Embed quality into processes and deliverables", "Build quality in rather than inspecting it at the end."],
        ["Be an accountable leader", "Own decisions, ethics, transparency and results."],
        ["Integrate sustainability", "Consider environmental, social and economic impacts across the life cycle."],
        ["Build an empowered culture", "Create conditions for teams to self-organize, learn and perform."]
      ]},
      { t: "p", text: "The principles are not separate from the domains; they are the lens. A scope decision is also a value decision; a schedule decision is also a sustainability and stakeholder decision. The exam often tests whether you can see the cross-cutting consequence." },
      { t: "h", text: "The seven performance domains" },
      { t: "table", headers: ["Domain", "Core outcome"], rows: [
        ["Governance", "Oversight, decision rights, compliance, integration and strategic alignment"],
        ["Scope", "Requirements, boundaries, breakdown, validation and control"],
        ["Schedule", "Sequencing, estimating, baselining and controlling time"],
        ["Finance", "Estimating, budgeting, funding, reserves and financial performance"],
        ["Stakeholders", "Identification, engagement, communication and expectation management"],
        ["Resources", "People, materials, equipment and facilities needed to deliver"],
        ["Risk", "Identifying, analyzing, responding to and monitoring uncertainty"]
      ]},
      { t: "p", text: "Domains are interconnected. A resource shortage becomes a schedule risk; a scope change becomes a finance and stakeholder issue; a governance delay becomes a schedule problem. When a scenario feels ambiguous, ask which domain owns the decision and which domains bear the consequence." },
      { t: "h", text: "The 40-process map" },
      { t: "p", text: "The process map organizes 40 processes across the seven domains and five focus areas: initiating, planning, executing, monitoring and controlling, and closing. It is a diagnostic, not a recipe. In adaptive delivery, planning, executing and monitoring repeat each iteration; initiating and closing may happen at the project or product level." },
      { t: "list", items: [
        "**Initiating:** authorize the project, identify stakeholders.",
        "**Planning:** define scope, schedule, cost, quality, resources, risk, procurement, communication.",
        "**Executing:** do the work, manage the team, manage quality, manage knowledge, engage stakeholders.",
        "**Monitoring and controlling:** measure performance, control scope/schedule/cost/quality/risk, integrate change.",
        "**Closing:** accept deliverables, transition, close contracts, capture lessons."
      ]},
      { t: "callout", variant: "tip", title: "How to study the map", text: "Do not memorize all 40 names. Learn the pattern: for each domain, what do we plan, what do we do, what do we measure, and what do we close? Then practice placing scenario decisions in the right focus area." },
      { t: "h", text: "Tailoring" },
      { t: "p", text: "Tailoring is the deliberate adaptation of processes, artifacts and governance to the project's size, risk, delivery approach and organizational context. It is not skipping rigor; it is choosing the right rigor. Document what you tailored and why, especially where compliance or safety is involved." },
      { t: "table", headers: ["Context", "Tailoring example"], rows: [
        ["Small internal project", "Light charter, one-page plan, simple risk log"],
        ["Regulated program", "Formal traceability, stage gates, independent audits"],
        ["Agile product team", "Backlog, definition of done, iteration reviews"],
        ["Hybrid transformation", "Stage gates plus quarterly planning and flow metrics"]
      ]},
      { t: "h", text: "Use the framework to ask better questions" },
      { t: "p", text: "The value of PMBOK 8 is not a checklist; it is a set of prompts. Governance: who decides? Scope: what is in and out? Schedule: what is the critical path? Finance: what is the forecast? Stakeholders: who is affected? Resources: what capability is missing? Risk: what could change the outcome? Ask these questions early and the framework becomes practical." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a scenario asks for the best action and two answers are process-sounding, prefer the one that addresses the outcome and the affected domain together—not the one that merely completes a template." }
    ],
    keyTerms: [
      { term: "Principle", def: "A guiding belief that shapes behavior across domains." },
      { term: "Performance domain", def: "An outcome-focused area of project management." },
      { term: "Tailoring", def: "Adapting processes and artifacts to the project context." }
    ],
    tips: [
      "Learn the purpose of each domain, not just its name.",
      "Use the process map to diagnose gaps, not to sequence every project.",
      "Document tailoring decisions where risk or compliance is material."
    ],
    traps: [
      "Memorizing 40 process names without understanding the flow.",
      "Treating principles as slogans disconnected from decisions.",
      "Tailoring by omission rather than by explicit choice."
    ],
    check: {
      q: "A project skips formal scope verification because the team is agile. Which principle is most directly at risk?",
      options: [
        "Adopt a holistic view.",
        "Embed quality into processes and deliverables.",
        "Build an empowered culture.",
        "Focus on value."
      ],
      answer: 1,
      why: "Skipping verification removes the check that deliverables meet requirements and the definition of done. Agile still requires quality embedded in the process; 'agile' is not a reason to omit acceptance."
    }
  });

  L({
    id: "X3",
    domain: "cross",
    task: null,
    order: 32,
    title: "Earned value and formula fluency",
    summary: "The formulas worth memorizing, how to read them together, and the traps that turn a right calculation into a wrong answer.",
    minutes: 26,
    objectives: [
      "Calculate and interpret EVM variances and indices.",
      "Choose the right EAC formula for the situation.",
      "Avoid common formula and unit traps under exam pressure."
    ],
    sections: [
      { t: "h", text: "The three anchors" },
      { t: "p", text: "Earned value management compares what you planned, what you earned and what you spent. PV is the budget for work scheduled; EV is the budget for work completed; AC is the actual cost of work completed. Every EVM formula is built from these three numbers plus BAC." },
      { t: "table", headers: ["Measure", "Formula", "Read"], rows: [
        ["Cost variance", "CV = EV − AC", "Positive = under budget"],
        ["Schedule variance", "SV = EV − PV", "Positive = ahead of schedule"],
        ["Cost performance index", "CPI = EV / AC", "Above 1 = cost-efficient"],
        ["Schedule performance index", "SPI = EV / PV", "Above 1 = ahead"],
        ["Percent complete", "EV / BAC", "Physical progress"],
        ["Percent spent", "AC / BAC", "Budget consumed"]
      ]},
      { t: "callout", variant: "tip", title: "Variance is in currency; index is a ratio", text: "SV is expressed in dollars, not days. A negative SV tells you value is behind, not how many days late. To translate schedule impact, use the schedule network and forecast, not SV alone." },
      { t: "h", text: "Forecasting final cost" },
      { t: "table", headers: ["Situation", "Formula", "When to use"], rows: [
        ["Current cost efficiency continues", "EAC = BAC / CPI", "Most common; assumes CPI persists"],
        ["Variance was one-time / atypical", "EAC = AC + (BAC − EV)", "Remaining work at planned rate"],
        ["Both cost and schedule pressure continue", "EAC = AC + (BAC − EV)/(CPI × SPI)", "Recovery is unrealistic"],
        ["A new bottom-up forecast exists", "EAC = AC + ETC", "Use the re-estimate"],
        ["Management gives a new budget", "EAC = new budget", "Governance decision"]
      ]},
      { t: "formula", text: "EAC = BAC / CPI", caption: "Use when current cost performance is expected to continue. If CPI is 0.93 and BAC is $200,000, EAC ≈ $215,054." },
      { t: "formula", text: "ETC = EAC − AC", caption: "The forecast cost of the remaining work." },
      { t: "formula", text: "VAC = BAC − EAC", caption: "Positive means expected underrun; negative means expected overrun." },
      { t: "formula", text: "TCPI = (BAC − EV) / (BAC − AC)", caption: "Efficiency required on remaining work to finish within BAC. Above 1 means you must improve." },
      { t: "h", text: "Read the pair, then ask why" },
      { t: "p", text: "CPI and SPI together describe the posture. High CPI and low SPI may mean the team is under-spending because work is delayed. Low CPI and high SPI may mean the team is buying schedule with money. Neither is automatically good or bad until you know the cause." },
      { t: "table", headers: ["CPI", "SPI", "Likely story"], rows: [
        ["≥ 1", "≥ 1", "Ahead and efficient; verify quality and sustainability"],
        ["≥ 1", "< 1", "Under budget but behind; check scope and dependencies"],
        ["< 1", "≥ 1", "Ahead but spending fast; check rework and overtime"],
        ["< 1", "< 1", "Behind and over; requires recovery or re-baseline"]
      ]},
      { t: "h", text: "Other formulas worth knowing" },
      { t: "list", items: [
        "**PERT:** TE = (O + 4M + P) / 6; SD = (P − O) / 6.",
        "**Communication channels:** n(n − 1) / 2.",
        "**EMV:** probability × impact.",
        "**NPV, ROI, payback, BCR:** compare investment options.",
        "**Float:** LS − ES or LF − EF.",
        "**Little's Law:** WIP = throughput × cycle time.",
        "**CoQ:** prevention + appraisal + failure.",
        "**PTA:** (ceiling − target price) / buyer share + target cost."
      ]},
      { t: "h", text: "Traps that cost points" },
      { t: "list", items: [
        "Mixing units: EVM results are currency, not days or percent.",
        "Using BAC where EAC belongs, or vice versa.",
        "Assuming a negative SV means the project will finish late; check float and forecast.",
        "Forgetting that a CPI below 1 makes EAC larger than BAC.",
        "Calculating TCPI against BAC when the question asks for the EAC target.",
        "Rounding too early and losing the distinction between 0.99 and 1.01."
      ]},
      { t: "example", title: "Worked EVM set", text: "BAC = $500,000. PV = $200,000. EV = $180,000. AC = $210,000. CV = −$30,000 (over). SV = −$20,000 (behind). CPI = 0.857. SPI = 0.90. EAC = 500,000 / 0.857 ≈ $583,333. ETC ≈ $373,333. VAC ≈ −$83,333. TCPI = (500,000 − 180,000) / (500,000 − 210,000) ≈ 1.10. The project needs a 10% efficiency improvement on remaining work to finish within BAC." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a question gives you PV, EV and AC, calculate the variance or index before reading the options. The distractors are usually the result of using the wrong pair of numbers." }
    ],
    keyTerms: [
      { term: "PV", def: "Planned value: budget for work scheduled." },
      { term: "EV", def: "Earned value: budget for work completed." },
      { term: "AC", def: "Actual cost: money spent on work completed." },
      { term: "TCPI", def: "Efficiency required on remaining work to meet a cost target." }
    ],
    tips: [
      "Write the formula, substitute, then interpret—before looking at answers.",
      "Use EAC = BAC/CPI unless the stem says the variance is atypical.",
      "Check whether the question asks for a variance (currency) or an index (ratio)."
    ],
    traps: [
      "Treating SV as a time measure.",
      "Using AC instead of EV for percent complete.",
      "Forgetting that EAC > BAC when CPI < 1."
    ],
    check: {
      q: "BAC = $100,000, EV = $40,000, AC = $50,000. What is the CPI and what does it mean?",
      options: [
        "0.80; the project is over budget relative to work completed.",
        "1.25; the project is under budget.",
        "0.80; the project is behind schedule.",
        "1.25; the project is ahead of schedule."
      ],
      answer: 0,
      why: "CPI = EV / AC = 40,000 / 50,000 = 0.80. Below 1 means each dollar is buying less earned value than planned—over budget. SV would address schedule."
    }
  });

  L({
    id: "X4",
    domain: "cross",
    task: null,
    order: 33,
    title: "AI, sustainability and digital delivery",
    summary: "The cross-cutting forces the 2026 exam assumes: responsible AI, sustainability as a requirement, and digital change that reshapes the project.",
    minutes: 22,
    objectives: [
      "Apply responsible AI judgment to project decisions.",
      "Treat sustainability as a measurable project requirement.",
      "Manage digital transformation and data-related risk."
    ],
    sections: [
      { t: "h", text: "AI changes the work, not the accountability" },
      { t: "p", text: "AI can improve forecasting, drafting, testing, analysis and customer service. It also introduces risks: bias, hallucination, privacy, security, intellectual property, opacity and overreliance. The project manager does not need to be a data scientist, but must ensure AI use is governed, validated and aligned with the organization's values." },
      { t: "list", items: [
        "**Purpose:** what decision does the AI support, and who is accountable for it?",
        "**Data:** is it lawful, representative, secure and sufficient?",
        "**Validation:** how will outputs be tested for accuracy and bias?",
        "**Human oversight:** where must a person review or approve?",
        "**Transparency:** can users understand that AI is involved and challenge it?",
        "**Security:** how is prompt/data leakage prevented?",
        "**Vendor:** what happens to data, models and continuity?"
      ]},
      { t: "callout", variant: "warn", title: "Do not outsource judgment", text: "An AI-generated estimate, risk assessment or stakeholder message is a draft, not a decision. Verify facts, check for bias, and keep a human accountable. 'The model said so' is not an acceptable governance answer." },
      { t: "h", text: "Sustainability as a requirement" },
      { t: "p", text: "Sustainability includes environmental impact (emissions, energy, waste, water), social impact (labor, safety, equity, community) and economic durability. The exam may frame it as a stakeholder expectation, a regulatory requirement, a risk or a value driver. Treat it like quality: define measurable criteria and verify them." },
      { t: "table", headers: ["Dimension", "Project example"], rows: [
        ["Environmental", "Reduce hosting energy; choose recyclable packaging; measure emissions"],
        ["Social", "Fair labor in the supply chain; accessibility; community consultation"],
        ["Economic", "Total cost of ownership; local capability; long-term maintainability"],
        ["Governance", "Disclosure, auditability, ethical sourcing"]
      ]},
      { t: "h", text: "Digital transformation is a change program" },
      { t: "p", text: "Digital projects often fail on adoption, data quality and process redesign, not on technology. Map the current and future process, clean and govern data, redesign roles, and plan transition support. Technology is the easy part; the operating model is the hard part." },
      { t: "h", text: "Manage data and cyber risk" },
      { t: "list", items: [
        "Classify data by sensitivity and apply controls.",
        "Minimize collection and define retention.",
        "Secure access, encryption and vendor connections.",
        "Plan incident response and breach notification.",
        "Test recovery and backup.",
        "Include privacy and security in acceptance criteria."
      ]},
      { t: "h", text: "Evaluate technology options" },
      { t: "p", text: "Compare build, buy, configure and partner options on value, time, risk, total cost, lock-in and capability. Avoid novelty for its own sake. A simpler solution that the organization can operate may outperform a sophisticated one it cannot sustain." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a scenario involves AI or a new technology, the best answer usually includes governance, validation, human oversight and stakeholder impact—not just faster deployment or unconditional adoption." }
    ],
    keyTerms: [
      { term: "Responsible AI", def: "AI use that is lawful, fair, transparent, secure and accountable." },
      { term: "Sustainability", def: "Environmental, social and economic impact considered across the life cycle." },
      { term: "Digital transformation", def: "Technology-enabled change to processes, roles and customer experience." }
    ],
    tips: [
      "Keep a human accountable for AI-supported decisions.",
      "Make sustainability measurable, like quality.",
      "Treat data quality and adoption as first-class delivery risks."
    ],
    traps: [
      "Adopting AI without validation or oversight.",
      "Treating sustainability as a communications exercise.",
      "Assuming a digital tool will fix a broken process."
    ],
    check: {
      q: "A team proposes using a generative AI tool to draft customer communications. What is the best governance approach?",
      options: [
        "Approve it because it speeds up delivery.",
        "Pilot with defined use cases, human review, data protections and quality checks before scaling.",
        "Ban it because AI is too risky.",
        "Let each team member decide how to use it."
      ],
      answer: 1,
      why: "A controlled pilot with human oversight, data protection and validation balances speed and risk. Unconditional approval, blanket bans and unmanaged individual use all ignore governance."
    }
  });

  L({
    id: "X5",
    domain: "cross",
    task: null,
    order: 34,
    title: "Exam-day playbook and integrated case",
    summary: "A repeatable routine for the exam, plus a full scenario walk-through that combines people, process and business judgment.",
    minutes: 24,
    objectives: [
      "Apply a consistent question routine under time pressure.",
      "Integrate people, process and business considerations in a complex scenario.",
      "Prepare logistically and psychologically for exam day."
    ],
    sections: [
      { t: "h", text: "The 45-second routine" },
      { t: "ol", items: [
        "Read the last line first: what is being asked—first, next, best, except?",
        "Identify the domain and task being tested.",
        "Name the constraint or conflict in the scenario.",
        "Predict the correct action before reading options.",
        "Eliminate absolutes, blame, bypasses and symptom fixes.",
        "Choose the option that assesses, follows process, collaborates and protects value.",
        "If still torn, commit and move; flag only if time allows a return."
      ]},
      { t: "callout", variant: "tip", title: "The two-answer problem", text: "When two answers both seem right, ask: which one is the correct **next** step, not the eventual solution? Which one preserves the most options? Which one would a strong PM defend in a review? The more reversible, process-respecting answer usually wins." },
      { t: "h", text: "Integrated case: the failing launch" },
      { t: "p", text: "You are leading a customer portal replacement for a financial services firm. The launch is four weeks away. The vendor's payment API has failed load testing twice. The operations team says it has not been trained. The sponsor wants to launch on the committed date because a marketing campaign is already booked. A regulator has asked for evidence that data-retention controls are tested." },
      { t: "list", items: [
        "**People:** Who is affected, and who must be engaged? Operations, customer support, the sponsor, the vendor and compliance.",
        "**Process:** What is the critical path? API remediation, retesting, training, control testing, runbook readiness.",
        "**Business:** What is the compliance exposure, the cost of delay, and the governance path for a date change?",
        "**Risk:** What could happen if we launch? Payment failures, regulatory breach, reputational damage, support overload.",
        "**Value:** Is a delayed launch worse than a failed launch? Usually not."
      ]},
      { t: "p", text: "The strong response is not 'launch anyway' or 'cancel.' It is to assess the readiness gaps, quantify the risk, present options to governance—descope the payment feature, delay the launch, or run a limited pilot—and protect the mandatory compliance control. It also includes communicating honestly with the sponsor and preparing operations." },
      { t: "table", headers: ["Option", "Trade-off"], rows: [
        ["Launch full scope on date", "Highest risk: payment failure, compliance breach, support crisis"],
        ["Descope payment feature", "Protects date and core value; requires customer communication"],
        ["Delay launch", "Protects quality and compliance; marketing and revenue impact"],
        ["Limited pilot", "Tests readiness with reduced exposure; adds coordination"]
      ]},
      { t: "callout", variant: "exam", title: "How this maps to questions", text: "Expect scenarios that combine a people issue, a process constraint and a business consequence. The best answer usually addresses the most irreversible risk first, uses governance for the trade-off, and communicates transparently. It rarely chooses a single heroic action." },
      { t: "h", text: "Exam-day logistics" },
      { t: "list", items: [
        "Confirm your test center or online-proctored setup and run the system test early.",
        "Bring acceptable ID and know the check-in rules.",
        "For online testing, use a private, quiet space with a stable connection and no interruptions.",
        "Take the tutorial seriously; it explains the interface and calculator.",
        "Use the two breaks to stand, hydrate and reset—not to review questions you cannot change.",
        "Arrive early and manage adrenaline before the first question."
      ]},
      { t: "h", text: "Mental game" },
      { t: "p", text: "You will meet questions you cannot solve confidently. That is normal. The exam is long enough that a few hard items do not determine the outcome; your response to them does. Do not let one question contaminate the next. Breathe, commit, move. Fatigue is part of the test; prepare for it with full-length mocks." },
      { t: "h", text: "Final-week checklist" },
      { t: "list", items: [
        "Two full mocks under exam conditions, with review.",
        "Error-log review focused on repeat mistakes.",
        "Formula sheet recall from memory.",
        "One pass through the 26 tasks and your weakest three.",
        "Logistics confirmed, sleep protected, no new material in the last 48 hours."
      ]},
      { t: "callout", variant: "warn", title: "The honest caveat", text: "This trainer builds knowledge and exam judgment. It does not replace eligible 35-hour training, real project experience or PMI's application process. Use it as a serious study partner, not as a certification shortcut." }
    ],
    keyTerms: [
      { term: "Integrated judgment", def: "Balancing people, process and business consequences in a single decision." },
      { term: "Irreversible risk", def: "A consequence that cannot be undone, such as a safety or compliance breach." },
      { term: "Triage", def: "Deciding quickly which questions to answer, flag or guess." }
    ],
    tips: [
      "Read the call of the question first.",
      "Choose the next correct step, not the final solution.",
      "Protect mandatory controls over cosmetic deadlines."
    ],
    traps: [
      "Letting one hard question damage the next ten.",
      "Choosing the sponsor-pleasing answer over the compliant answer.",
      "Spending the last ten minutes changing reasoned answers."
    ],
    check: {
      q: "Four weeks before launch, a vendor API is failing load tests, operations is untrained, and a mandatory control is untested. The sponsor wants to keep the date. What is the best action?",
      options: [
        "Launch on time and fix issues in production.",
        "Assess the readiness gaps and risk, present options with trade-offs to governance, and protect the mandatory control.",
        "Cancel the project.",
        "Ask the vendor to certify readiness without retesting."
      ],
      answer: 1,
      why: "The situation requires assessment and a governed trade-off. Launching with untested mandatory controls or unverified vendor claims is irresponsible; cancellation is premature."
    }
  });
})();
