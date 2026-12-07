/* People domain modules P1–P8. */
(function () {
  "use strict";

  L({
    id: "P1",
    domain: "people",
    task: "P1",
    order: 4,
    title: "Develop a common vision",
    summary: "Turn a sponsor's intent into a shared, living picture of the outcome—and recognize when people are operating from different pictures.",
    minutes: 22,
    objectives: [
      "Co-create a vision that key stakeholders can articulate in their own words.",
      "Communicate the vision repeatedly and connect daily work to it.",
      "Diagnose misunderstanding at the root rather than repeating the same message louder."
    ],
    sections: [
      { t: "h", text: "A vision is a decision filter, not a poster" },
      { t: "p", text: "A project vision describes the future state the project exists to create: who benefits, what changes, and why it matters. A good vision is short enough to remember, specific enough to guide trade-offs, and ambitious enough to motivate. If two stakeholders can read it and make opposite decisions, it is not yet a vision—it is a slogan." },
      { t: "list", items: [
        "**Outcome-oriented:** describes the changed world, not the deliverables.",
        "**Memorable:** one or two sentences a busy sponsor can repeat.",
        "**Inclusive:** reflects the needs of customers, users, operators and the business.",
        "**Testable:** implies criteria you could use to judge whether you achieved it.",
        "**Stable but current:** direction holds while details evolve."
      ]},
      { t: "h", text: "Co-create with the people who must own it" },
      { t: "p", text: "A vision written alone in a document is fragile. Help ensure a shared vision by involving the sponsor, key business owners and customer representatives early. Facilitation matters more than wording: ask what success looks like, what must not change, and what would make the investment worthwhile. Then draft, circulate and refine." },
      { t: "callout", variant: "example", title: "From feature list to vision", text: "A team was told to 'build a customer portal.' The vision workshop reframed it: 'Customers resolve 80% of routine requests without calling support, and support staff spend their time on complex cases.' That sentence changed prioritization: self-service search outranked a cosmetic redesign." },
      { t: "h", text: "Break the vision into alignment layers" },
      { t: "table", headers: ["Layer", "Question it answers", "Typical artifact"], rows: [
        ["Vision", "Why are we doing this and what future do we want?", "Vision statement, business case"],
        ["Mission / objectives", "What outcomes and boundaries define success?", "Charter, objectives, success metrics"],
        ["Product goal", "What product outcome are we pursuing now?", "Product goal, roadmap"],
        ["Iteration goal", "What are we trying to achieve this cycle?", "Sprint goal, iteration objective"],
        ["Daily work", "How does this task serve the goal?", "Backlog items, tasks"]
      ]},
      { t: "p", text: "Most 'vision problems' are actually broken links between these layers. The team can recite the vision but cannot explain how the current sprint serves it. The fix is not another all-hands meeting; it is making the chain visible in planning, reviews and status reporting." },
      { t: "h", text: "Promote the vision through repetition and story" },
      { t: "p", text: "Leaders earn alignment by repeating the vision in different forms: a kickoff story, a one-page charter, a demo narrative, a decision rationale. Repetition is not redundancy; it is how distributed humans synchronize. Connect the vision to real work whenever you make a prioritization decision, because stakeholders learn what you value from what you fund and what you defer." },
      { t: "h", text: "Keep the vision current" },
      { t: "p", text: "Markets shift, regulations change, sponsors rotate, and new information arrives. Review the vision at phase gates, major releases and quarterly planning. Update it deliberately with the sponsor and key stakeholders, then re-broadcast the change and its implications. Silent drift is worse than an explicit revision: people keep optimizing for an obsolete target." },
      { t: "callout", variant: "warn", title: "When to change the vision", text: "Change it when the underlying business problem, target customer or strategic priority changes—not when a deliverable slips. A date slip is a plan problem. A vision change is a direction problem and deserves governance-level agreement." },
      { t: "h", text: "Diagnose misunderstanding at the root" },
      { t: "p", text: "When stakeholders seem to disagree about the vision, resist the urge to re-present the same slides. Break the situation down: Is the information missing? Is the language ambiguous? Are incentives rewarding a different outcome? Is a powerful stakeholder excluded? Is there a historical conflict being relitigated? Each root cause calls for a different intervention." },
      { t: "table", headers: ["Symptom", "Likely root cause", "Intervention"], rows: [
        ["Different priorities in meetings", "Unclear trade-off criteria", "Facilitate explicit prioritization against objectives"],
        ["Team cannot explain the goal", "Poor cascade from sponsor to team", "Translate vision into product and iteration goals"],
        ["Passive resistance", "People were not involved in shaping it", "Co-create or revisit with affected groups"],
        ["Conflicting success metrics", "Incentives reward different outcomes", "Align metrics and escalation with governance"],
        ["One group repeatedly excluded", "Stakeholder analysis gap", "Re-run identification and engagement planning"]
      ]},
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a scenario says stakeholders have different understandings of the project's direction, the best answer usually starts with facilitating a shared understanding—not with escalating, issuing a memo, or replanning unilaterally. If the sponsor's vision conflicts with the charter, clarify with the sponsor and governance before changing execution." }
    ],
    keyTerms: [
      { term: "Vision statement", def: "A concise description of the future state the project aims to create." },
      { term: "Product goal", def: "The longer-term objective the product backlog is working toward." },
      { term: "Alignment layer", def: "The translation of vision into objectives, product goals, iteration goals and daily work." }
    ],
    tips: [
      "Test a vision by asking two stakeholders to make a trade-off with it; if they diverge, refine it.",
      "Repeat the vision at every planning and review event, tied to actual decisions.",
      "Look for incentive misalignment before blaming communication."
    ],
    traps: [
      "Treating a list of features as a vision.",
      "Re-broadcasting the same message when the real issue is exclusion or incentives.",
      "Changing the vision every time the plan slips."
    ],
    check: {
      q: "Two department heads leave a kickoff with different understandings of the project's top priority. What should the project manager do first?",
      options: [
        "Send a clarifying email restating the sponsor's original message.",
        "Escalate both leaders to the sponsor for a decision.",
        "Facilitate a short session to surface each leader's interpretation and agree on trade-off criteria tied to the project objectives.",
        "Ask the team to proceed and resolve conflicts as they arise."
      ],
      answer: 2,
      why: "The first move is to diagnose and align understanding. A memo repeats the input without checking comprehension; escalation is premature; proceeding guarantees rework."
    }
  });

  L({
    id: "P2",
    domain: "people",
    task: "P2",
    order: 5,
    title: "Manage conflict",
    summary: "Read the source and context of conflict, choose a resolution mode deliberately, and build ground rules that prevent avoidable friction.",
    minutes: 24,
    objectives: [
      "Identify the sources and context of conflict before intervening.",
      "Select an appropriate conflict mode for the situation.",
      "Establish and enforce ground rules without becoming the police."
    ],
    sections: [
      { t: "h", text: "Conflict is information" },
      { t: "p", text: "Conflict is not automatically dysfunction. Task conflict about ideas can improve decisions; relationship conflict about people erodes trust. The project manager's job is not to eliminate disagreement but to keep it productive and prevent it from becoming personal or frozen." },
      { t: "list", items: [
        "**Task conflict:** disagreement about goals, priorities, technical approach or acceptance criteria.",
        "**Process conflict:** disagreement about how work should be done or who decides.",
        "**Relationship conflict:** personal friction, history, perceived disrespect or values clash.",
        "**Resource conflict:** competition for people, budget, equipment or attention.",
        "**Structural conflict:** unclear roles, ambiguous authority, conflicting incentives or silos."
      ]},
      { t: "h", text: "Analyze the context before choosing a response" },
      { t: "p", text: "The same behavior can have different causes. A missed deadline may reflect a capability gap, an unrealistic plan, a dependency failure, a priority conflict, or a personal crisis. Ask: What is the conflict about? Who is affected? What is the history? What does each party need? How urgent and important is a resolution? What authority do I have?" },
      { t: "callout", variant: "tip", title: "Separate positions from interests", text: "A position is what someone says they want ('we must use vendor A'). An interest is why ('we need 24/7 support and vendor A is the only one with a local team'). Interests can often be satisfied in multiple ways; positions cannot." },
      { t: "h", text: "Choose a conflict mode deliberately" },
      { t: "table", headers: ["Mode", "When it fits", "Risk"], rows: [
        ["Collaborating", "Important issue, time to explore, relationship matters", "Slow; requires good faith"],
        ["Compromising", "Moderate importance, both sides have legitimate needs, time limited", "Can leave the root cause unresolved"],
        ["Accommodating", "Relationship matters more, issue is minor, or you were wrong", "Resentment if overused"],
        ["Competing", "Safety, compliance or an urgent decision where you have authority", "Damages trust if overused"],
        ["Avoiding", "Issue is trivial, emotions are hot, or more information is needed", "Conflict grows if used as avoidance"]
      ]},
      { t: "p", text: "No mode is universally correct. The exam generally favors collaborating for important interpersonal conflicts, but it expects you to recognize when a quick, authoritative decision is appropriate—for example, a safety violation. What the exam punishes is defaulting to avoidance or force regardless of context." },
      { t: "h", text: "Run a resolution conversation" },
      { t: "ol", items: [
        "Prepare: gather facts, choose a private setting, and check your own bias.",
        "Open with shared purpose: we both want the release to succeed.",
        "Let each party describe the issue and its impact without interruption.",
        "Separate facts from interpretations; reflect back what you heard.",
        "Identify interests and common ground.",
        "Generate options together, then agree on specific actions, owners and dates.",
        "Document the agreement and follow up."
      ]},
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a scenario says two team members are in conflict and the project manager has not yet spoken with them, the best first step is almost always to meet with them (individually or together) to understand the issue. Do not reassign, escalate or discipline before diagnosis." },
      { t: "h", text: "Establish ground rules that prevent conflict" },
      { t: "p", text: "Ground rules make expected behavior explicit before a crisis: how decisions are made, how disagreements are handled, how meetings run, how information is shared, and what response time is expected. Create them with the team, not for the team. Revisit them when the team composition or working mode changes." },
      { t: "list", items: [
        "Disagree with ideas, not people.",
        "Raise concerns in the forum where they can be addressed.",
        "No surprises: escalate early and transparently.",
        "Honor commitments or renegotiate them before the deadline.",
        "One conversation at a time; no side channels that undermine decisions."
      ]},
      { t: "h", text: "Rectify violations fairly" },
      { t: "p", text: "When a ground rule is broken, respond promptly, privately and proportionately. Describe the behavior, its impact, and the expected behavior. Listen for context. Apply consequences consistently across seniority levels; inconsistency destroys the credibility of the rules faster than the original violation. If the behavior persists, move to a formal performance or governance path." },
      { t: "callout", variant: "trap", title: "Do not confuse conflict with dissent", text: "A team member who disagrees with a decision is not automatically in conflict. If they voice concerns respectfully and then commit, that is healthy. The problem is behavior that blocks work, damages trust or repeatedly violates agreed norms." }
    ],
    keyTerms: [
      { term: "Positions vs interests", def: "Positions are stated demands; interests are the underlying needs that can often be met another way." },
      { term: "Ground rules", def: "Explicit team norms for behavior, communication and decision-making." },
      { term: "Collaborating mode", def: "A conflict approach that seeks a solution satisfying both parties' core interests." }
    ],
    tips: [
      "Diagnose source and context before selecting a mode.",
      "Address conflict early and privately; delay usually raises cost.",
      "Follow up on agreements in writing and at the next team event."
    ],
    traps: [
      "Escalating a peer conflict before speaking with the people involved.",
      "Using accommodating or avoiding as a default to keep the peace.",
      "Letting a senior person violate ground rules without comment."
    ],
    check: {
      q: "A senior developer repeatedly interrupts a junior analyst in meetings, and the analyst has stopped contributing. What is the best first step?",
      options: [
        "Speak privately with the senior developer about the behavior and its impact, then support the analyst.",
        "Move the analyst to another team to reduce friction.",
        "Raise the issue in the next team meeting so everyone can hear the norm.",
        "Escalate to the functional manager and request disciplinary action."
      ],
      answer: 0,
      why: "Address the behavior privately and promptly, then support the person affected. Public confrontation, reassignment and formal discipline are premature or disproportionate without a private conversation."
    }
  });

  L({
    id: "P3",
    domain: "people",
    task: "P3",
    order: 6,
    title: "Lead the project team",
    summary: "Set expectations, empower without abandoning, adapt your leadership style, and represent the team while holding it accountable.",
    minutes: 26,
    objectives: [
      "Establish clear team-level expectations and roles.",
      "Empower the team while keeping appropriate oversight.",
      "Adapt leadership style to the team's maturity and the situation."
    ],
    sections: [
      { t: "h", text: "Leadership is a set of conditions, not a personality" },
      { t: "p", text: "Project leadership means creating the conditions in which the team can do its best work: clear direction, clear roles, psychological safety, usable processes, and access to decisions. The exam cares less about charisma than about whether you set expectations, remove obstacles, and let the team own its work." },
      { t: "h", text: "Establish expectations at the team level" },
      { t: "p", text: "Expectations should be explicit and mutual. Cover quality, delivery cadence, communication, availability, decision rights and escalation. A team charter or working agreement turns vague hopes into testable commitments. Revisit it when the team forms, when a new member joins, and after a major retrospective." },
      { t: "table", headers: ["Expectation", "What good looks like"], rows: [
        ["Purpose", "Everyone can connect their work to the vision and current goal"],
        ["Roles", "Decision rights and accountabilities are unambiguous"],
        ["Quality", "Definition of Done and acceptance criteria are shared"],
        ["Cadence", "Planning, review and coordination events are predictable"],
        ["Behavior", "Ground rules and working agreements are explicit"],
        ["Escalation", "People know when and how to raise blockers"]
      ]},
      { t: "h", text: "Empower, do not abdicate" },
      { t: "p", text: "Empowerment gives the team authority to decide how to do its work within agreed boundaries. It is not the absence of oversight. Set boundaries for scope, budget, quality and risk; then let the team choose the path. If you must intervene, explain why, restore the boundary, and return ownership as soon as possible." },
      { t: "callout", variant: "warn", title: "Micromanagement disguised as support", text: "Asking for constant status, reassigning tasks without discussion, or solving every problem yourself teaches the team to wait for you. Support means removing impediments and asking questions, not taking back the work." },
      { t: "h", text: "Solve problems systematically" },
      { t: "ol", items: [
        "Define the problem in observable terms.",
        "Gather data and separate symptom from cause.",
        "Generate multiple options, including doing nothing.",
        "Evaluate options against value, risk, cost and reversibility.",
        "Decide, communicate, and assign an owner.",
        "Verify the outcome and capture the learning."
      ]},
      { t: "p", text: "Use the team's expertise before your own preference. A project manager who always provides the answer trains dependence; one who asks the right question builds capability. For technical problems, facilitate; for ethical, safety or governance problems, decide or escalate." },
      { t: "h", text: "Represent the voice of the team" },
      { t: "p", text: "The project manager translates between the team and the wider organization: protecting focus, explaining constraints, securing decisions, and making the team's evidence visible to sponsors. Advocacy does not mean shielding the team from accountability. It means ensuring the team's reality is part of the decision." },
      { t: "h", text: "Support varied experience, skills and perspectives" },
      { t: "p", text: "Diverse teams outperform only when inclusion is real. Create participation structures that do not reward the loudest voice: round-robins, written pre-reads, silent idea generation, explicit invitation to quieter experts. Address bias when it affects assignments, credit or access. Pair experienced and less-experienced members deliberately." },
      { t: "h", text: "Adapt your leadership style" },
      { t: "table", headers: ["Situation", "Appropriate style"], rows: [
        ["New team, unclear roles", "Directive: clarify goals, roles and standards"],
        ["Capable team, stable work", "Delegating: set outcomes, step back"],
        ["High ambiguity, experienced team", "Facilitative: ask, challenge, remove obstacles"],
        ["Crisis or safety event", "Authoritative: decide quickly, communicate clearly"],
        ["Low confidence after failure", "Supportive: coach, protect, rebuild capability"]
      ]},
      { t: "p", text: "Situational leadership is not inconsistency. The team should experience a stable purpose and stable values while the amount of direction and support adapts to competence and commitment for the specific task." },
      { t: "h", text: "Establish clear roles and responsibilities" },
      { t: "p", text: "Use a responsibility assignment matrix such as RACI to make decision rights visible. One person should be accountable per work package. Confusion about who decides is a leading cause of rework, missed dependencies and conflict. For agile teams, clarify the product owner, scrum master and developer accountabilities without importing a command-and-control hierarchy." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a team member is unsure what to do, the best answer is usually to clarify roles, expectations or acceptance criteria—not to do the work for them. When the team is capable and the project manager is making every decision, the best answer is to delegate with clear boundaries." }
    ],
    keyTerms: [
      { term: "Team charter", def: "A document defining purpose, roles, norms and working agreements." },
      { term: "Empowerment", def: "Granting authority to decide how work is done within agreed boundaries." },
      { term: "Situational leadership", def: "Adapting direction and support to the team's competence and commitment." },
      { term: "RACI", def: "Responsible, accountable, consulted, informed responsibility matrix." }
    ],
    tips: [
      "Make decision rights explicit; ambiguity is a tax on every interaction.",
      "Ask the team for options before offering your own.",
      "Match your style to the task and the person, not to your comfort zone."
    ],
    traps: [
      "Calling micromanagement 'hands-on leadership.'",
      "Delegating without boundaries and then blaming the team.",
      "Representing the team by hiding bad news from governance."
    ],
    check: {
      q: "A capable, experienced team keeps bringing routine decisions to the project manager for approval. What should the project manager do?",
      options: [
        "Keep approving quickly so the team is not blocked.",
        "Clarify decision rights and delegate routine decisions within agreed boundaries, with escalation criteria.",
        "Tell the team to stop asking questions.",
        "Escalate to the sponsor that the team is not autonomous."
      ],
      answer: 1,
      why: "The team is capable but the boundaries are unclear. Clarify decision rights and delegate, while defining what must still escalate. Quick approvals preserve dependence; telling them to stop asking is not a structure."
    }
  });

  L({
    id: "P4",
    domain: "people",
    task: "P4",
    order: 7,
    title: "Engage stakeholders",
    summary: "Identify who matters, analyze influence and interest, tailor communication, and build the trust that makes difficult decisions possible.",
    minutes: 24,
    objectives: [
      "Identify stakeholders comprehensively and continuously.",
      "Analyze influence, interest, impact and attitude.",
      "Tailor engagement and communication to stakeholder needs."
    ],
    sections: [
      { t: "h", text: "Stakeholders are a living system" },
      { t: "p", text: "A stakeholder is anyone who can affect, be affected by, or perceive themselves affected by the project. That includes the obvious sponsor and customer, but also operators, support teams, regulators, unions, suppliers, finance, security, and people whose work will change. Identification is not a one-time kickoff exercise; new stakeholders appear as the project becomes visible." },
      { t: "h", text: "Identify broadly, then analyze" },
      { t: "list", items: [
        "Review the charter, business case, org chart and contracts.",
        "Map the customer journey and the operational process the project changes.",
        "Ask the sponsor and team who else is affected or can block progress.",
        "Include informal influencers and gatekeepers, not just titles.",
        "Revisit the register at phase gates, releases and organizational changes."
      ]},
      { t: "p", text: "Analysis should answer four questions: How much power do they have? How much interest do they have? How much does the project impact them? What is their current attitude—supporter, neutral, resistant, unaware? Power and interest alone are not enough; a low-power group can create significant operational risk if ignored." },
      { t: "table", headers: ["Profile", "Engagement approach"], rows: [
        ["High power, high interest", "Manage closely: involve in decisions, frequent tailored communication"],
        ["High power, low interest", "Keep satisfied: concise, outcome-focused updates; engage when needed"],
        ["Low power, high interest", "Keep informed: use them as allies and sources of detail"],
        ["Low power, low interest", "Monitor: minimum effort, but do not disappear"]
      ]},
      { t: "callout", variant: "warn", title: "The stakeholder you forgot", text: "The most expensive stakeholder is often the one who was not in the room: the operations team that must run the product, the security team that must approve it, or the customer group whose workflow changes. Add 'who else could stop this?' to every planning conversation." },
      { t: "h", text: "Tailor communication to the stakeholder" },
      { t: "p", text: "Tailoring is not spin. It is choosing the channel, format, level of detail and timing that let a specific stakeholder make good decisions. An executive sponsor needs outcomes, risks and decisions; a technical lead needs interfaces and constraints; an operator needs what changes on Monday morning. The facts stay consistent; the framing changes." },
      { t: "table", headers: ["Stakeholder need", "Best channel and format"], rows: [
        ["Urgent decision", "Live conversation, one-page decision brief"],
        ["Complex trade-off", "Workshop or structured review with options"],
        ["Routine status", "Dashboard or short written update"],
        ["Sensitive news", "Private conversation before broad communication"],
        ["Operational readiness", "Runbook, training, dry run"]
      ]},
      { t: "h", text: "Execute the engagement plan" },
      { t: "p", text: "A stakeholder engagement plan names each stakeholder, their needs, desired engagement level, key messages, channel, frequency, owner and risks. Execution means actually holding the conversations, not just sending the newsletter. Track engagement level over time: unaware → resistant → neutral → supportive → leading. Movement is the metric." },
      { t: "h", text: "Optimize alignment among needs and objectives" },
      { t: "p", text: "Stakeholders rarely share identical priorities. Your job is to make the trade-offs explicit and anchor them to project objectives and governance. When two stakeholders want incompatible things, facilitate a decision with criteria rather than trying to please both. Document the decision and the rationale so it does not reopen every week." },
      { t: "h", text: "Build trust and influence" },
      { t: "list", items: [
        "Do what you say, and say early when you cannot.",
        "Share bad news before it becomes a surprise.",
        "Use their language and respect their expertise.",
        "Bring evidence, not just opinion.",
        "Give credit publicly and take responsibility privately.",
        "Be consistent across audiences; inconsistency destroys trust faster than disagreement."
      ]},
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a stakeholder is resistant, the best first move is usually to meet with them to understand their concerns and interests. Do not begin with escalation, a stronger communication campaign, or a request to remove them from the project." }
    ],
    keyTerms: [
      { term: "Stakeholder register", def: "A record of stakeholders, their attributes, influence, interest and engagement status." },
      { term: "Engagement level", def: "A stakeholder's current posture: unaware, resistant, neutral, supportive or leading." },
      { term: "Tailoring", def: "Adapting communication and engagement to a stakeholder's needs and context." }
    ],
    tips: [
      "Ask 'who can stop this?' at every phase, not just at kickoff.",
      "Measure engagement movement, not the number of emails sent.",
      "Meet resistant stakeholders before the meeting where the decision will be made."
    ],
    traps: [
      "Treating a stakeholder map as a one-time deliverable.",
      "Confusing frequent communication with effective communication.",
      "Trying to satisfy incompatible demands instead of facilitating a trade-off."
    ],
    check: {
      q: "A respected operations manager who was not involved in planning is now resisting the rollout. What should the project manager do first?",
      options: [
        "Proceed with the rollout and manage resistance through the sponsor.",
        "Meet with the operations manager to understand the concerns and impact, then adjust the engagement and transition plan.",
        "Add the operations manager to the distribution list for status reports.",
        "Ask the sponsor to direct the operations manager to comply."
      ],
      answer: 1,
      why: "Understand the stakeholder's concerns and interests before acting. A distribution list is not engagement, and escalation before diagnosis damages trust and misses operational insight."
    }
  });

  L({
    id: "P5",
    domain: "people",
    task: "P5",
    order: 8,
    title: "Align stakeholder expectations",
    summary: "Categorize stakeholders, surface unspoken expectations, facilitate agreement, and use mentoring to close capability gaps.",
    minutes: 20,
    objectives: [
      "Categorize stakeholders in a way that informs engagement.",
      "Surface explicit and tacit expectations before they become disputes.",
      "Facilitate alignment and organize mentoring where it adds value."
    ],
    sections: [
      { t: "h", text: "Expectations are not requirements" },
      { t: "p", text: "A requirement is a documented condition the deliverable must meet. An expectation is what a stakeholder believes will happen—about scope, timing, quality, behavior, cost, risk or how they will be treated. Expectations can be unspoken, unrealistic or conflicting. They become requirements only after analysis and agreement." },
      { t: "callout", variant: "example", title: "The expectation behind the requirement", text: "A department asks for a report 'by the 1st of each month.' The requirement is a report. The expectation is that they can close their books on time. If the data pipeline delivers at noon on the 1st, the report exists but the expectation fails. Surface the underlying need." },
      { t: "h", text: "Categorize to engage differently" },
      { t: "table", headers: ["Category", "Why it matters"], rows: [
        ["Decision makers", "They authorize scope, budget, exceptions and closure"],
        ["Influencers", "They shape opinion and adoption without formal authority"],
        ["Contributors", "They provide expertise, work or data"],
        ["Recipients", "They receive the output and judge fitness for use"],
        ["Gatekeepers", "They can block compliance, security or operational readiness"],
        ["Affected bystanders", "They experience side effects and can become resistance"]
      ]},
      { t: "p", text: "Categorization is only useful if it changes what you do. Pair each category with an engagement intent, a channel, a frequency and an owner. Re-categorize as the project moves; a recipient at kickoff may become a gatekeeper at rollout." },
      { t: "h", text: "Identify expectations explicitly" },
      { t: "list", items: [
        "Ask: What does success look like for you? What would make this a failure?",
        "Ask: What must not change? What are you worried we will break?",
        "Review prior projects and complaints for recurring expectations.",
        "Check timing, service levels, reporting, training and support assumptions.",
        "Separate must-have outcomes from nice-to-have preferences.",
        "Record expectations, owners and validation status in a register."
      ]},
      { t: "h", text: "Facilitate alignment discussions" },
      { t: "p", text: "Alignment is not consensus on everything. It is agreement on objectives, priorities, trade-off rules and decision rights. Use a structured session: state the objective, surface each party's expectations, map overlaps and conflicts, agree on criteria, choose an option, document the decision and communicate it. Where agreement is impossible, escalate with options and consequences—not with a complaint." },
      { t: "callout", variant: "tip", title: "The trade-off conversation", text: "When stakeholders want more scope, sooner, cheaper and safer, make the constraint visible: 'We can protect the date and quality by reducing scope, or protect scope by moving the date. Which outcome matters most?' A forced choice produces a real decision; a vague promise produces a future conflict." },
      { t: "h", text: "Organize and act on mentoring" },
      { t: "p", text: "Mentoring is a development tool, not a substitute for staffing. Use it when a stakeholder or team member needs capability to engage effectively—for example, a business owner learning to write acceptance criteria, or a new analyst learning stakeholder analysis. Match mentor and mentee deliberately, set goals, define duration, and protect time. Measure capability growth, not meetings held." },
      { t: "table", headers: ["Mentoring situation", "Design choice"], rows: [
        ["New product owner", "Pair with experienced PO; observe two planning cycles"],
        ["Team adopting agile", "Coach embedded with the team for a quarter"],
        ["Stakeholder new to governance", "Briefing plus shadowing at a gate review"],
        ["Skill silo risk", "Deliberate pair-working and rotation"]
      ]},
      { t: "h", text: "Keep alignment alive" },
      { t: "p", text: "Expectations drift when context changes. Revisit alignment at phase gates, major releases, sponsor changes and external shocks. Confirm that the success criteria still mean what people think they mean. The goal is not a signed document; it is a shared, current understanding that survives contact with reality." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If stakeholders disagree about what 'done' means, the best answer is to facilitate agreement on acceptance criteria and success measures—not to pick the sponsor's definition unilaterally or wait until delivery to discover the gap." }
    ],
    keyTerms: [
      { term: "Expectation", def: "A stakeholder's belief about what will happen, which may be unspoken or unrealistic." },
      { term: "Alignment", def: "Shared agreement on objectives, priorities, trade-offs and decision rights." },
      { term: "Mentoring", def: "Structured development of another person's capability through guidance and practice." }
    ],
    tips: [
      "Ask what failure looks like; it surfaces expectations faster than asking for requirements.",
      "Make trade-offs explicit with a forced choice.",
      "Document decisions and rationale so alignment does not decay into relitigation."
    ],
    traps: [
      "Treating every expectation as a fixed requirement.",
      "Seeking consensus on everything instead of agreement on decision rules.",
      "Using mentoring as a way to avoid a staffing or performance issue."
    ],
    check: {
      q: "The business owner expects daily data refreshes, but the solution design refreshes weekly. The requirement was never documented. What should the project manager do first?",
      options: [
        "Tell the business owner the design is fixed and weekly is sufficient.",
        "Assess the impact of daily refresh on scope, cost and schedule, then facilitate a decision with the business owner and sponsor.",
        "Add daily refresh to the backlog without analysis to preserve the relationship.",
        "Wait until user acceptance testing to see whether weekly refresh is acceptable."
      ],
      answer: 1,
      why: "Surface the expectation, assess the impact, and facilitate a decision with the owner and sponsor. Unilateral rejection, unplanned scope addition, and late discovery all create avoidable risk."
    }
  });

  L({
    id: "P6",
    domain: "people",
    task: "P6",
    order: 9,
    title: "Manage customer expectations",
    summary: "Identify internal and external customer needs, keep outcomes aligned as the product evolves, and monitor satisfaction before it becomes a crisis.",
    minutes: 20,
    objectives: [
      "Distinguish internal and external customers and their success criteria.",
      "Maintain alignment between outcomes and customer expectations.",
      "Monitor satisfaction and respond to signals early."
    ],
    sections: [
      { t: "h", text: "Who is the customer?" },
      { t: "p", text: "The external customer pays for or receives the product. The internal customer uses it, operates it, supports it or depends on its output. Both can reject the project in different ways: external customers stop buying or complain publicly; internal customers work around the product, resist adoption or escalate. A project that satisfies the sponsor but fails the operator is not successful." },
      { t: "table", headers: ["Customer type", "Typical success measure"], rows: [
        ["External buyer", "Outcome, price, reliability, support, experience"],
        ["End user", "Usability, fit to workflow, time saved, errors reduced"],
        ["Operations / support", "Stability, diagnosability, runbook completeness, cost to serve"],
        ["Internal business owner", "Benefit realization, adoption, compliance"],
        ["Regulator / auditor", "Conformance, evidence, traceability"]
      ]},
      { t: "h", text: "Translate expectations into measurable outcomes" },
      { t: "p", text: "Vague expectations ('faster,' 'easier,' 'more reliable') must become observable outcomes. Work with customers to define a baseline, a target and a measurement method. If you cannot measure it, you cannot tell whether expectations were met—and you will default to opinion at closure." },
      { t: "list", items: [
        "Baseline: what happens today, measured.",
        "Target: the desired change, with a threshold and a stretch.",
        "Method: how and when the measure is collected.",
        "Owner: who is accountable for the outcome.",
        "Review cadence: when the customer sees the evidence."
      ]},
      { t: "h", text: "Maintain alignment through delivery" },
      { t: "p", text: "Expectations decay when customers are absent from delivery. Use demos, prototypes, pilot releases and acceptance reviews to keep the product visible. Invite customers to inspect real increments early, when change is cheap. A signed requirements document is not alignment; a customer reacting to working software is." },
      { t: "callout", variant: "example", title: "Early demo saves a quarter", text: "A team building a claims workflow demoed a clickable prototype in week three. The customer discovered the approval sequence was wrong for high-value claims. The fix cost two days. Had it surfaced at UAT, it would have required rework across three integrations." },
      { t: "h", text: "Monitor satisfaction and respond" },
      { t: "p", text: "Use a mix of leading and lagging signals: adoption, usage, error rates, support tickets, complaints, survey scores, renewal intent and direct conversations. A satisfaction score is a lagging indicator; a spike in support tickets is leading. Investigate the cause rather than arguing with the number." },
      { t: "table", headers: ["Signal", "Possible response"], rows: [
        ["Low adoption", "Analyze workflow fit, training, incentives and usability"],
        ["Rising support tickets", "Root-cause defect analysis and knowledge transfer"],
        ["Complaints about responsiveness", "Review service levels and communication cadence"],
        ["Customer requests out of scope", "Assess value, route through change control"],
        ["Silence from a key customer", "Proactive check-in; silence is not satisfaction"]
      ]},
      { t: "h", text: "Handle dissatisfaction without defensiveness" },
      { t: "ol", items: [
        "Listen fully and acknowledge the impact.",
        "Separate the complaint from the person.",
        "Gather facts and confirm your understanding.",
        "Explain what you can and cannot do, and why.",
        "Offer options with trade-offs.",
        "Commit to a next contact and meet it.",
        "Fix the root cause and communicate the fix."
      ]},
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a customer is unhappy late in the project, the best answer rarely starts with defending the scope baseline. It starts with understanding the gap between expectation and outcome, then using governance to decide the response." }
    ],
    keyTerms: [
      { term: "Internal customer", def: "A person or team inside the organization who uses, operates or depends on the project output." },
      { term: "Adoption", def: "The degree to which intended users actually use the delivered product in their work." },
      { term: "Leading indicator", def: "A signal that predicts future outcomes, such as support ticket trends." }
    ],
    tips: [
      "Define customer success measures before build, not at closure.",
      "Show working increments early; reactions beat signatures.",
      "Treat silence as a risk, not as approval."
    ],
    traps: [
      "Equating sponsor satisfaction with customer satisfaction.",
      "Waiting for UAT to discover expectation gaps.",
      "Responding to complaints with scope defense instead of diagnosis."
    ],
    check: {
      q: "Adoption of a new internal tool is far below target two weeks after launch. What should the project manager do first?",
      options: [
        "Declare the project complete because the tool was delivered on time.",
        "Investigate the adoption barrier with users—workflow fit, training, usability, incentives—before choosing a response.",
        "Mandate usage through a policy from the sponsor.",
        "Rebuild the tool with a new interface."
      ],
      answer: 1,
      why: "Diagnose before acting. Adoption problems have multiple causes; mandating or rebuilding without evidence wastes resources and may miss the real barrier."
    }
  });

  L({
    id: "P7",
    domain: "people",
    task: "P7",
    order: 10,
    title: "Help ensure knowledge transfer",
    summary: "Identify knowledge the project cannot afford to lose, capture it in usable forms, and build an environment where people actually share.",
    minutes: 20,
    objectives: [
      "Identify critical explicit and tacit knowledge.",
      "Choose capture methods matched to the knowledge type.",
      "Foster psychological safety and incentives for knowledge sharing."
    ],
    sections: [
      { t: "h", text: "Knowledge has a half-life" },
      { t: "p", text: "Projects create knowledge: technical decisions, customer insight, process workarounds, risk history, vendor behavior. Much of it walks out the door at closure or turnover. Knowledge transfer is not a final documentation task; it is a continuous practice of making critical knowledge visible, usable and owned." },
      { t: "table", headers: ["Knowledge type", "Examples", "Best capture"], rows: [
        ["Explicit", "Procedures, designs, contracts, test results", "Documents, repositories, version control"],
        ["Tacit", "Judgment, relationships, troubleshooting intuition", "Shadowing, pairing, storytelling, communities"],
        ["Embedded", "How the system actually behaves in production", "Runbooks, monitoring, incident reviews"],
        ["Customer", "Unspoken needs, history, political context", "Interviews, journey maps, relationship handover"]
      ]},
      { t: "h", text: "Identify what is critical" },
      { t: "list", items: [
        "What would hurt most if the only expert left tomorrow?",
        "Which decisions are poorly documented but frequently revisited?",
        "Where do new team members take longest to become productive?",
        "Which operational procedures exist only in someone's head?",
        "What vendor or customer relationships depend on one person?",
        "Which lessons from failures are not yet embedded in process?"
      ]},
      { t: "h", text: "Gather knowledge deliberately" },
      { t: "p", text: "Choose the lightest method that preserves usability. A 40-page document nobody reads is not transfer. A 10-minute video, a paired session, or a well-structured decision record may transfer more. Capture the decision, the context, the alternatives considered and the conditions under which the decision should be revisited." },
      { t: "callout", variant: "tip", title: "Decision records beat meeting minutes", text: "Minutes record what was said. A decision record records what was decided, why, who owns it, and when to revisit. That is the knowledge future teams actually need." },
      { t: "h", text: "Foster an environment for transfer" },
      { t: "list", items: [
        "Make sharing safe: no punishment for admitting uncertainty or reporting a near miss.",
        "Make sharing visible: recognize mentoring, documentation and cross-training.",
        "Make sharing practical: protect time; do not add it to an already full workload.",
        "Make sharing reciprocal: experts should also learn from newcomers and operators.",
        "Make sharing structural: pair working, rotations, communities of practice, after-action reviews."
      ]},
      { t: "p", text: "Incentives matter. If only delivery is rewarded, knowledge work will be deferred until it is too late. Include knowledge transfer in definitions of done, performance conversations and closure criteria. For agile teams, make documentation and cross-skilling explicit backlog items rather than assuming they will happen." },
      { t: "h", text: "Transfer at transitions" },
      { t: "p", text: "Transitions are the highest-risk moments: phase handoff, vendor change, team member departure, release to operations, project closure. Plan a handover with a named receiver, acceptance criteria, shadowing time and a question window. Verify understanding by having the receiver perform the task, not just read the document." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a key expert is leaving and knowledge is undocumented, the best answer is to plan and execute knowledge transfer with the expert before departure—not to ask them to write everything in their final two days or to accept the risk silently." }
    ],
    keyTerms: [
      { term: "Tacit knowledge", def: "Knowledge that is hard to write down, such as judgment and intuition." },
      { term: "Explicit knowledge", def: "Knowledge that can be codified in documents, models or procedures." },
      { term: "Communities of practice", def: "Groups that share expertise and learn together across projects or functions." }
    ],
    tips: [
      "Capture decisions with context, not just outcomes.",
      "Verify transfer by observation, not by document delivery.",
      "Build knowledge work into the plan and the definition of done."
    ],
    traps: [
      "Treating lessons learned as a closure formality.",
      "Assuming a wiki page equals transfer.",
      "Rewarding only delivery speed, then wondering why knowledge silos persist."
    ],
    check: {
      q: "The only engineer who understands a critical integration is resigning in three weeks. What is the best action?",
      options: [
        "Ask the engineer to write a comprehensive handover document in their final week.",
        "Identify the critical knowledge, assign a receiver, and schedule paired work, decision capture and verification before departure.",
        "Accept the risk because the integration is stable.",
        "Freeze all project work until a replacement is hired."
      ],
      answer: 1,
      why: "Knowledge transfer needs a receiver, a method and verification. A last-week document is fragile; accepting the risk ignores impact; freezing work is disproportionate."
    }
  });

  L({
    id: "P8",
    domain: "people",
    task: "P8",
    order: 11,
    title: "Plan and manage communication",
    summary: "Design a communication strategy, make reporting decision-useful, and close the loop so information actually changes behavior.",
    minutes: 24,
    objectives: [
      "Define a communication strategy tailored to stakeholders and decisions.",
      "Promote transparency and collaboration without information overload.",
      "Establish feedback loops and reporting that support governance."
    ],
    sections: [
      { t: "h", text: "Communication is a system, not a newsletter" },
      { t: "p", text: "Communication planning answers: who needs what, why, when, in what format, through which channel, and with what feedback. The goal is not maximum information; it is sufficient shared understanding for decisions and coordination. More messages can reduce clarity if they are not targeted." },
      { t: "table", headers: ["Element", "Question"], rows: [
        ["Audience", "Who needs this and what decision do they make?"],
        ["Purpose", "Inform, consult, decide, coordinate or reassure?"],
        ["Content", "What is the minimum sufficient message?"],
        ["Channel", "Written, live, dashboard, demo, workshop?"],
        ["Timing", "When is it useful, not just when is it scheduled?"],
        ["Feedback", "How will we know it was understood?"],
        ["Owner", "Who is accountable for sending and following up?"]
      ]},
      { t: "h", text: "Define the strategy" },
      { t: "p", text: "Start from decisions and audiences, not from a template. A sponsor steering committee needs outcome, risk, forecast and decisions. A delivery team needs detailed coordination. A regulator needs evidence and traceability. A customer needs impact and timing. Build a communication matrix and keep it current as stakeholders change." },
      { t: "callout", variant: "example", title: "Same fact, three messages", text: "Fact: the release will be two weeks late. To the sponsor: 'We will miss the committed date by two weeks because of a vendor integration defect; options are to descope feature X or move the date. Decision needed Friday.' To the team: 'The integration defect adds two weeks; here is the revised sequence and what we need from each area.' To customers: 'The release moves to March 14; current service is unaffected; here is what changes for you.'" },
      { t: "h", text: "Promote transparency and collaboration" },
      { t: "list", items: [
        "Make status visible by default: shared boards, dashboards, decision logs.",
        "Publish bad news early with context and options.",
        "Separate facts, assumptions and opinions explicitly.",
        "Use a single source of truth for scope, schedule and risk.",
        "Create forums where dissent can be voiced before decisions harden.",
        "Close the loop: say what changed because of the input."
      ]},
      { t: "p", text: "Transparency does not mean dumping raw data on everyone. It means stakeholders can find the truth without hunting, and they are not surprised by material issues. Curate for decision relevance while keeping the underlying evidence accessible." },
      { t: "h", text: "Establish feedback loops" },
      { t: "p", text: "A feedback loop has a sender, a message, a receiver, a check for understanding, and an action. Without the check and the action, you have broadcast, not communication. Use short retrospectives, stakeholder check-ins, demo Q&A, pulse surveys and direct questions: 'What did you hear? What is unclear? What would you do differently?'" },
      { t: "formula", text: "Channels = n(n − 1) / 2", caption: "As the stakeholder group grows, pairwise complexity grows quadratically. Adding the 9th stakeholder to a group of 8 adds 8 channels (28 → 36). This is why structured forums and clear decision rights matter more than more meetings." },
      { t: "h", text: "Understand reporting requirements" },
      { t: "p", text: "Reporting requirements come from governance, contracts, regulation and stakeholder expectations. Clarify the required content, frequency, format, distribution and retention. Then design reports that answer the questions decision makers actually ask: Are we on track? What changed? What is the forecast? What decision is needed? What risk are we carrying?" },
      { t: "table", headers: ["Report", "Audience", "Core content"], rows: [
        ["Steering update", "Sponsor / steering committee", "Outcomes, forecast, top risks, decisions needed"],
        ["Delivery status", "Team and PMO", "Progress, blockers, dependencies, quality"],
        ["Exception report", "Governance", "Variance, cause, options, recommendation"],
        ["Closure report", "Sponsor / operations", "Outcome achieved, residual risk, handover, lessons"]
      ]},
      { t: "h", text: "Support governance without becoming a reporting factory" },
      { t: "p", text: "Governance needs timely, accurate, comparable information. Standardize definitions (what counts as 'done,' how variance is calculated, what 'red' means) so reports are not reinterpreted each cycle. Automate where possible. Spend your best effort on the narrative: why the numbers moved and what decision follows." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When stakeholders say they are not receiving enough information, the best answer is usually to review the communication plan and their specific needs—not to add every stakeholder to every distribution list or increase report frequency indiscriminately." }
    ],
    keyTerms: [
      { term: "Communication management plan", def: "The plan for stakeholder information needs, channels, timing, format and feedback." },
      { term: "Feedback loop", def: "A mechanism for checking understanding and adjusting based on response." },
      { term: "Information radiator", def: "A visible, easily accessible display of project information." }
    ],
    tips: [
      "Design communication around decisions, not around calendar habits.",
      "State the decision needed and the deadline in every governance update.",
      "Verify understanding by asking the receiver to play back the message."
    ],
    traps: [
      "Confusing volume with transparency.",
      "Sending the same report to every audience.",
      "Reporting status without forecast or decisions."
    ],
    check: {
      q: "The sponsor complains that steering reports are too detailed, while the team says they never see decisions from those meetings. What should the project manager do?",
      options: [
        "Send the same detailed report to everyone so no one can claim they were uninformed.",
        "Redesign reporting by audience: a concise decision-focused steering update and a clear decision log shared with the team.",
        "Stop sending reports and rely on verbal updates.",
        "Ask the sponsor to attend team stand-ups."
      ],
      answer: 1,
      why: "Tailor content to audience and close the loop with a decision log. Uniform reports create overload for executives and ambiguity for the team; eliminating reports removes governance evidence."
    }
  });
})();
