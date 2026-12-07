/* Business Environment domain modules B1–B8. */
(function () {
  "use strict";

  L({
    id: "B1",
    domain: "business",
    task: "B1",
    order: 22,
    title: "Define and establish project governance",
    summary: "Make authority, decision rights, reporting and escalation explicit so the project can move without waiting for permission it never defined.",
    minutes: 22,
    objectives: [
      "Establish structure, rules, reporting and ethics using organizational process assets.",
      "Define success metrics that governance can actually use.",
      "Design escalation paths and thresholds that fit the project's risk."
    ],
    sections: [
      { t: "h", text: "Governance is the operating system of authority" },
      { t: "p", text: "Project governance defines who decides, what they decide, how performance is reported, and what happens when the project exceeds its authority. It is not bureaucracy for its own sake; it is the mechanism that lets a project move quickly within clear boundaries. Poor governance shows up as decision latency, surprised sponsors and inconsistent exceptions." },
      { t: "table", headers: ["Governance element", "Question it answers"], rows: [
        ["Structure", "Who is on the steering committee, PMO, CCB and sponsor role?"],
        ["Decision rights", "Who approves scope, budget, schedule, risk and exceptions?"],
        ["Policies and procedures", "Which organizational rules and standards apply?"],
        ["Reporting", "What is reported, to whom, how often and in what format?"],
        ["Ethics and conduct", "What behaviors are required and how are breaches handled?"],
        ["Escalation", "What thresholds trigger escalation, and to whom?"]
      ]},
      { t: "h", text: "Use organizational process assets" },
      { t: "p", text: "OPAs include templates, policies, procedures, standards, historical data and lessons learned. They are the organization's memory. Use them to avoid reinventing governance, but tailor them to the project's size, risk and delivery approach. A lightweight project should not carry a program's reporting burden; a regulated project should not improvise controls." },
      { t: "list", items: [
        "Charter and business case templates",
        "Risk, change and issue procedures",
        "Financial approval thresholds",
        "Procurement and contract policies",
        "Quality and compliance standards",
        "Reporting cadence and dashboard formats",
        "Lessons learned and historical estimates"
      ]},
      { t: "h", text: "Define success metrics" },
      { t: "p", text: "Governance needs a small set of outcome and performance measures: benefits, adoption, milestone attainment, cost and schedule forecast, quality, risk exposure and compliance. Define baselines, targets, data sources, owners and review cadence. Avoid a dashboard that measures activity because it is easy; measure what justifies continued investment." },
      { t: "table", headers: ["Metric type", "Example"], rows: [
        ["Outcome", "Customer resolution time reduced from 12 to 5 days"],
        ["Delivery", "80% of planned increments accepted on schedule"],
        ["Financial", "EAC within 5% of BAC"],
        ["Quality", "Defect escape rate below 2 per release"],
        ["Risk", "No high-severity risk without an owned response"],
        ["Compliance", "All mandatory controls tested before go-live"]
      ]},
      { t: "h", text: "Outline escalation paths and thresholds" },
      { t: "p", text: "An escalation path is only useful if the trigger is objective. Define thresholds for cost, schedule, scope, quality, risk and compliance. State who decides at each level, the response time expected, and what information must accompany the escalation. Escalation is not failure; late escalation is." },
      { t: "callout", variant: "example", title: "Thresholds that work", text: "Cost variance up to 5% is managed by the project manager; 5–10% requires sponsor notification and a recovery plan; above 10% requires steering committee approval of a revised baseline. A safety incident or regulatory breach escalates immediately, regardless of financial size." },
      { t: "h", text: "Establish ethics and conduct expectations" },
      { t: "p", text: "Governance should make ethical expectations explicit: conflicts of interest, gifts and hospitality, confidentiality, data privacy, fair procurement, accurate reporting and speaking up. The project manager models the standard and addresses violations consistently. A governance system that tolerates small dishonesty invites large ones." },
      { t: "h", text: "Tailor governance to the delivery approach" },
      { t: "p", text: "Predictive projects often use phase gates and baselines; adaptive projects use product goals, reviews and empirical forecasting. Hybrid projects combine stage gates with iteration. Governance should focus on outcomes and decision rights, not on forcing every project into the same ceremony." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a decision exceeds the project manager's authority, the correct move is to escalate through the defined governance path with options and impact—not to decide unilaterally or stall the project waiting for someone to notice." }
    ],
    keyTerms: [
      { term: "Governance", def: "The structure, authority, policies and oversight that guide a project." },
      { term: "OPA", def: "Organizational process assets: templates, policies, data and lessons used by projects." },
      { term: "Escalation threshold", def: "A defined trigger that requires a decision at a higher authority level." }
    ],
    tips: [
      "Make decision rights explicit before a crisis.",
      "Use objective thresholds, not subjective discomfort, to trigger escalation.",
      "Tailor governance to risk and delivery approach."
    ],
    traps: [
      "Escalating without analysis or options.",
      "Letting a steering committee make operational decisions the team should own.",
      "Assuming silence from governance means approval."
    ],
    check: {
      q: "A vendor change would increase cost by 12%, above the project manager's 5% authority. What is the best action?",
      options: [
        "Approve it because the vendor is critical.",
        "Reject it and tell the vendor to absorb the cost.",
        "Prepare an impact assessment with options and escalate through the defined governance path.",
        "Delay the decision until the next quarterly review."
      ],
      answer: 2,
      why: "The decision exceeds authority. Prepare the analysis, present options, and escalate through governance. Approving unilaterally or rejecting without analysis both abuse authority; delaying creates schedule risk."
    }
  });

  L({
    id: "B2",
    domain: "business",
    task: "B2",
    order: 23,
    title: "Plan and manage project compliance",
    summary: "Identify the obligations that bind the project, classify them, control the threats, and measure conformance before an auditor does.",
    minutes: 24,
    objectives: [
      "Confirm regulatory, security, safety and sustainability obligations.",
      "Classify compliance categories and threats.",
      "Use controls and measures to demonstrate conformance."
    ],
    sections: [
      { t: "h", text: "Compliance is a requirement, not a phase" },
      { t: "p", text: "Compliance means conforming to laws, regulations, standards, contracts, policies and ethical commitments. It is not limited to legal departments or audits; it affects design, data, procurement, labor, safety, environment and reporting. A compliance failure can stop a launch, void a contract, harm people or destroy trust." },
      { t: "table", headers: ["Category", "Examples"], rows: [
        ["Regulatory", "Financial reporting, privacy, industry-specific rules"],
        ["Security", "Access control, encryption, incident response, vendor security"],
        ["Health and safety", "Workplace safety, product safety, emergency procedures"],
        ["Environmental / sustainability", "Emissions, waste, energy, disclosure"],
        ["Labor and ethics", "Working conditions, anti-bribery, conflicts of interest"],
        ["Contractual", "Service levels, audit rights, data handling, warranties"],
        ["Organizational", "Approval thresholds, records retention, code of conduct"]
      ]},
      { t: "h", text: "Confirm requirements and classify" },
      { t: "p", text: "Build a compliance register: obligation, source, applicability, owner, control, evidence, frequency and consequence. Classify by severity and likelihood of breach. Not every obligation deserves the same rigor; a safety-critical control and a formatting standard are not equivalent." },
      { t: "h", text: "Identify threats to compliance" },
      { t: "list", items: [
        "Ambiguous or changing regulation",
        "Untrained staff or unclear ownership",
        "Vendor and supply-chain gaps",
        "Manual controls that are easy to bypass",
        "Data quality and record retention failures",
        "Pressure to skip controls to meet a date",
        "Conflicts of interest and weak speak-up culture"
      ]},
      { t: "h", text: "Use methods that support compliance" },
      { t: "table", headers: ["Method", "Purpose"], rows: [
        ["Control design", "Prevent or detect nonconformance"],
        ["Segregation of duties", "Reduce fraud and error risk"],
        ["Training and acknowledgment", "Build awareness and accountability"],
        ["Audit and inspection", "Independent evidence of conformance"],
        ["Testing and evidence capture", "Demonstrate controls operated"],
        ["Monitoring and alerts", "Detect drift in real time"],
        ["Contract clauses and audits", "Extend controls to suppliers"]
      ]},
      { t: "callout", variant: "warn", title: "Paper compliance", text: "A signed policy is not a control. Compliance requires evidence that the control operated: logs, test results, approvals, training records, audit findings. If the evidence cannot be produced, assume the control is not demonstrable." },
      { t: "h", text: "Analyze consequences of noncompliance" },
      { t: "p", text: "Consequences include fines, penalties, contract termination, launch delays, remediation cost, legal liability, reputational damage, loss of license and harm to people. Quantify where possible and describe qualitatively where not. Use the analysis to prioritize controls and to make risk trade-offs visible to governance." },
      { t: "h", text: "Determine the necessary approach and action" },
      { t: "p", text: "For each obligation, choose: avoid the activity, control the risk, transfer it contractually or through insurance, or accept it with documented authority. Assign actions, owners and dates. Where a requirement conflicts with delivery pressure, escalate with options; do not quietly accept noncompliance." },
      { t: "h", text: "Measure the extent of compliance" },
      { t: "list", items: [
        "Define compliance metrics and evidence requirements.",
        "Sample and test controls, not just policies.",
        "Track open findings and remediation dates.",
        "Report compliance status to governance with severity.",
        "Re-test after remediation to confirm effectiveness.",
        "Review obligations when laws, contracts or scope change."
      ]},
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a project discovers a compliance gap close to launch, the best answer is to assess impact, inform governance, and take corrective action—not to launch and fix later, hide the gap, or assume the legal team owns it." }
    ],
    keyTerms: [
      { term: "Compliance register", def: "A record of obligations, owners, controls, evidence and status." },
      { term: "Control", def: "A safeguard designed to prevent or detect nonconformance." },
      { term: "Noncompliance", def: "Failure to meet a legal, regulatory, contractual or policy requirement." }
    ],
    tips: [
      "Classify obligations by consequence and likelihood.",
      "Demand evidence that controls operated, not just that they exist.",
      "Extend compliance to vendors and the supply chain."
    ],
    traps: [
      "Treating compliance as a one-time legal review.",
      "Letting schedule pressure override a mandatory control.",
      "Assuming a policy document proves compliance."
    ],
    check: {
      q: "Two weeks before launch, the team discovers that a required data-retention control was designed but never tested. What should the project manager do first?",
      options: [
        "Launch and test the control in production after go-live.",
        "Assess the exposure and impact, inform governance and compliance, and schedule testing or remediation before launch.",
        "Document an exception and move on.",
        "Ask the vendor to confirm the control works without evidence."
      ],
      answer: 1,
      why: "Assess, escalate and remediate before launch. Launching with an untested mandatory control, papering over it, or relying on unverified vendor assurance all create unacceptable compliance risk."
    }
  });

  L({
    id: "B3",
    domain: "business",
    task: "B3",
    order: 24,
    title: "Manage and control changes",
    summary: "Run a change process that is fast enough to be used and rigorous enough to be trusted, then communicate and implement decisions cleanly.",
    minutes: 22,
    objectives: [
      "Execute a proportionate change control process.",
      "Communicate change status and decisions.",
      "Implement approved changes and update affected artifacts."
    ],
    sections: [
      { t: "h", text: "Change control protects the baseline and the relationship" },
      { t: "p", text: "Change is normal. Uncontrolled change is not. Change control exists to make the trade-off explicit: what is being added, removed or altered, what it costs, and who accepts the consequence. A process that is too heavy gets bypassed; one that is too light lets the baseline become fiction." },
      { t: "table", headers: ["Change type", "Typical route"], rows: [
        ["Minor, within tolerance", "Project manager approves, logs and reports"],
        ["Moderate, affects baseline", "Impact assessment, CCB or sponsor decision"],
        ["Major, affects business case", "Steering committee or investment authority"],
        ["Emergency / safety / compliance", "Immediate action, retrospective documentation and review"],
        ["Agile backlog change", "Product owner reorders; team assesses capacity and sprint impact"]
      ]},
      { t: "h", text: "Execute the process" },
      { t: "ol", items: [
        "Receive and log the request with requester, date and rationale.",
        "Clarify the need; separate the requested solution from the underlying problem.",
        "Assess impact on scope, schedule, cost, quality, risk, benefits and resources.",
        "Identify options, including doing nothing.",
        "Route to the correct decision authority with a recommendation.",
        "Record the decision, conditions and decision-maker.",
        "Communicate to affected stakeholders.",
        "Implement, verify and update baselines and artifacts."
      ]},
      { t: "callout", variant: "tip", title: "Assess the problem before the solution", text: "A stakeholder may request a specific feature when the real need is faster reporting. Understanding the need can reveal a cheaper option that satisfies the outcome without changing scope. Change control should evaluate value, not just accommodate wording." },
      { t: "h", text: "Communicate the status of proposed changes" },
      { t: "p", text: "Requesters deserve a timely answer and a reason. Maintain a change log visible to the team and governance: status, decision, impact and owner. Silence breeds side agreements and repeated requests. For rejected changes, explain the criteria and offer an alternative path if the underlying need remains." },
      { t: "h", text: "Implement approved changes" },
      { t: "p", text: "Approval is not implementation. Update the plan, schedule, budget, scope statement, backlog, risk register and any affected contracts. Assign work, adjust dependencies and communicate the new expectation. Verify the change achieved its intended outcome and did not create unplanned side effects." },
      { t: "h", text: "Update documentation to reflect reality" },
      { t: "p", text: "A change that is approved but not reflected in the baseline creates two truths. Update version history and notify people who rely on the affected artifacts. In agile delivery, the backlog and product goal are the living record; in predictive delivery, the baselines and change log are. Either way, traceability matters." },
      { t: "h", text: "Handle change in agile and hybrid contexts" },
      { t: "p", text: "Agile welcomes change, but not chaos. The product owner orders the backlog; the team protects the sprint goal; large or irreversible changes still need governance. Hybrid projects often distinguish product-level change (backlog) from baseline-level change (stage gate). Make the boundary explicit so teams do not use 'agile' to bypass financial or compliance controls." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a change is requested, the sequence is assess impact → follow the change process → implement if approved → update documents. The most common wrong answers skip assessment, skip approval, or implement before updating the plan." }
    ],
    keyTerms: [
      { term: "Change control board", def: "A group authorized to review and decide change requests." },
      { term: "Change log", def: "A record of change requests, decisions, impacts and status." },
      { term: "Baseline", def: "The approved plan against which change and performance are measured." }
    ],
    tips: [
      "Make the process fast for small changes and rigorous for structural ones.",
      "Assess value and options, not just cost.",
      "Close the loop with the requester and update the baseline."
    ],
    traps: [
      "Letting urgent changes bypass documentation permanently.",
      "Approving a change without updating schedule and cost.",
      "Using agile as a reason to ignore governance thresholds."
    ],
    check: {
      q: "A sponsor verbally approves a scope change during a meeting. What should the project manager do next?",
      options: [
        "Instruct the team to start immediately to save time.",
        "Document the request and impact, confirm the approval through the change process, then implement and update baselines.",
        "Refuse the change because it was not submitted in writing.",
        "Add it to the backlog and let the team decide."
      ],
      answer: 1,
      why: "Verbal direction is not a controlled change. Document it, confirm authority and impact through the process, then implement and update the baseline. Starting immediately or refusing outright both create risk."
    }
  });

  L({
    id: "B4",
    domain: "business",
    task: "B4",
    order: 25,
    title: "Remove impediments and manage issues",
    summary: "Distinguish risks from issues, prioritize blockers by impact, intervene at the right level, and keep reassessing until the path is clear.",
    minutes: 20,
    objectives: [
      "Evaluate and prioritize impediments by impact.",
      "Choose an intervention strategy and escalate when needed.",
      "Recognize when a risk becomes an issue and respond collaboratively."
    ],
    sections: [
      { t: "h", text: "Risk versus issue" },
      { t: "p", text: "A risk is uncertain and may happen. An issue is happening now and is affecting the project. When a risk occurs, it moves from the risk register to the issue log, and the planned response becomes an action. Confusing the two produces reports that describe possibilities while the project is on fire." },
      { t: "table", headers: ["Question", "Risk", "Issue"], rows: [
        ["Has it happened?", "Not yet", "Yes"],
        ["Where is it tracked?", "Risk register", "Issue log"],
        ["What is the response?", "Planned response / contingency", "Resolution action and owner"],
        ["Who cares now?", "Risk owner", "Issue owner and affected stakeholders"]
      ]},
      { t: "h", text: "Evaluate the impact of impediments" },
      { t: "list", items: [
        "What work is blocked, and for how long?",
        "Is the blocker on the critical path or in the current sprint goal?",
        "How many people are idle or context-switching?",
        "Does it affect quality, compliance or safety?",
        "Is it within the team's control, the organization's control, or external?",
        "What is the cost of delay if it persists?"
      ]},
      { t: "h", text: "Prioritize and highlight" },
      { t: "p", text: "Make blockers visible where decisions happen: a blocked column, an impediment board, a daily stand-up, or an executive dashboard. Prioritize by impact and urgency, not by who complained loudest. A blocker that idles a critical specialist for a day may matter more than a cosmetic defect." },
      { t: "h", text: "Choose an intervention strategy" },
      { t: "table", headers: ["Level", "Intervention"], rows: [
        ["Team can solve", "Facilitate, clarify, remove locally, adjust work"],
        ["Organization can solve", "Negotiate with resource manager, PMO, security, facilities"],
        ["External", "Vendor escalation, contract remedy, regulatory clarification"],
        ["Beyond authority", "Escalate with impact, options and a recommendation"]
      ]},
      { t: "p", text: "Intervene at the lowest level that can actually solve the problem, but do not let ownership pride delay escalation. The project manager's value is often measured by how quickly the team gets unblocked, not by how many blockers they personally solve." },
      { t: "callout", variant: "warn", title: "The hero trap", text: "A project manager who personally clears every blocker becomes the bottleneck. Build team capability to resolve local impediments, and reserve your authority for organizational and external barriers." },
      { t: "h", text: "Reassess continually" },
      { t: "p", text: "An impediment is not closed when a meeting is held; it is closed when the work moves. Verify the resolution, check for side effects, and ask whether the same blocker is likely to recur. Recurring blockers are a process problem: fix the system, not just the instance." },
      { t: "h", text: "Recognize when a risk becomes an issue" },
      { t: "p", text: "Use triggers from the risk plan: a threshold breached, a date passed, a vendor missed a milestone, a metric crossed a line. When the trigger fires, activate the contingency response, assign an issue owner, communicate, and update both logs. Do not leave the risk register showing an event that has already happened." },
      { t: "h", text: "Collaborate on resolution" },
      { t: "p", text: "Issues rarely have a single owner. Bring the people with authority, knowledge and impact together. Define the problem, agree the resolution criteria, choose an option, assign actions and set a review point. For escalated issues, provide a concise brief: impact, cause, options, recommendation, decision needed and deadline." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a team is blocked, the best answer is usually to remove or escalate the impediment with impact and options—not to ask the team to work around it indefinitely or to reassign the work without addressing the cause." }
    ],
    keyTerms: [
      { term: "Impediment", def: "Anything blocking the team from making progress." },
      { term: "Issue", def: "A problem currently affecting the project." },
      { term: "Trigger", def: "A condition indicating a risk has occurred or a response is needed." }
    ],
    tips: [
      "Track risks and issues separately; move them when they occur.",
      "Prioritize blockers by impact and cost of delay.",
      "Verify resolution by observing work move, not by meeting attendance."
    ],
    traps: [
      "Leaving an occurred risk in the risk register.",
      "Escalating a team-solvable blocker and disempowering the team.",
      "Solving the same blocker repeatedly without fixing the system."
    ],
    check: {
      q: "A vendor API outage is blocking three developers and the sprint goal is at risk. The vendor has not responded. What should the project manager do?",
      options: [
        "Ask the developers to wait until the vendor responds.",
        "Assess the impact, pursue the vendor escalation path and a workaround in parallel, and escalate internally if the sprint goal cannot be protected.",
        "Reassign the developers to unrelated work and abandon the sprint goal.",
        "Log it as a risk and review it at the next retrospective."
      ],
      answer: 1,
      why: "The risk has become an issue. Act in parallel: escalate with the vendor, explore a workaround, and inform governance if the commitment is at risk. Waiting, abandoning the goal, or mislabeling it as a future risk all waste time."
    }
  });

  L({
    id: "B5",
    domain: "business",
    task: "B5",
    order: 26,
    title: "Plan and manage risk",
    summary: "Identify uncertainty early, analyze what matters, plan responses for threats and opportunities, and keep the register alive.",
    minutes: 28,
    objectives: [
      "Identify risks across technical, business, external and people dimensions.",
      "Analyze probability, impact and exposure; prioritize.",
      "Plan, execute and monitor responses for threats and opportunities."
    ],
    sections: [
      { t: "h", text: "Risk management is how you buy certainty" },
      { t: "p", text: "Risk is uncertainty that matters. It includes threats and opportunities. The purpose of risk management is not to eliminate uncertainty; it is to make informed choices about which uncertainty to accept, reduce, transfer, avoid or exploit. A project with no risks is either trivial or not looking hard enough." },
      { t: "table", headers: ["Risk source", "Examples"], rows: [
        ["Technical", "Unproven architecture, integration complexity, performance"],
        ["Requirements", "Ambiguity, volatility, conflicting stakeholders"],
        ["Schedule", "Dependencies, estimation error, resource scarcity"],
        ["Financial", "Cost overrun, currency, funding gates"],
        ["External", "Regulation, market, geopolitics, supplier failure"],
        ["People", "Turnover, skills gap, conflict, capacity"],
        ["Compliance / security", "Data breach, safety, nonconformance"],
        ["Sustainability", "Environmental impact, supply-chain ethics"]
      ]},
      { t: "h", text: "Develop the risk management plan" },
      { t: "p", text: "Define how risk will be identified, analyzed, prioritized, responded to and monitored. Specify roles, risk appetite and thresholds, tools, reporting cadence and escalation. Tailor the rigor to the project: a small internal project may use a simple register; a safety-critical program may need quantitative simulation and formal governance." },
      { t: "h", text: "Identify risks" },
      { t: "list", items: [
        "Brainstorm with the team and stakeholders.",
        "Review assumptions, constraints and dependencies.",
        "Use checklists and lessons learned from similar projects.",
        "Interview experts and suppliers.",
        "Analyze the WBS, schedule, contracts and external environment.",
        "Look for opportunities, not only threats.",
        "Revisit identification at phase gates and after major changes."
      ]},
      { t: "p", text: "Write risks as cause → event → effect, with an owner. 'The integration may fail' is not a risk statement. 'Because the vendor API is unproven (cause), the integration may fail load testing (event), delaying launch by three weeks (effect)' is actionable." },
      { t: "h", text: "Analyze risks" },
      { t: "table", headers: ["Method", "Output"], rows: [
        ["Qualitative", "Probability × impact score, priority, urgency"],
        ["Quantitative", "EMV, ranges, simulation, contingency"],
        ["Sensitivity", "Which variables drive the most variance"],
        ["Decision tree", "Expected value of alternatives"],
        ["Risk data quality", "Confidence in the analysis itself"]
      ]},
      { t: "p", text: "Qualitative analysis is usually enough to prioritize. Quantitative analysis is valuable when the stakes justify the effort or when a range is needed for reserves. Both depend on data quality; a precise number from a wild guess is still a wild guess." },
      { t: "formula", text: "Risk score = probability × impact", caption: "Use a defined scale (for example 1–5) and a threshold for high, medium and low. For financial exposure, use EMV = probability × monetary impact." },
      { t: "h", text: "Plan responses" },
      { t: "table", headers: ["Threat response", "Meaning"], rows: [
        ["Avoid", "Change the plan so the risk cannot occur"],
        ["Mitigate", "Reduce probability or impact"],
        ["Transfer", "Shift financial consequence, e.g. insurance or fixed-price contract"],
        ["Accept", "Acknowledge and monitor, active or passive"],
        ["Escalate", "Raise beyond project authority"]
      ]},
      { t: "table", headers: ["Opportunity response", "Meaning"], rows: [
        ["Exploit", "Remove uncertainty to ensure the upside"],
        ["Enhance", "Increase probability or impact"],
        ["Share", "Partner to capture the opportunity"],
        ["Accept", "Acknowledge and monitor"],
        ["Escalate", "Raise beyond project authority"]
      ]},
      { t: "p", text: "Every response needs an owner, action, trigger, residual risk and cost. A response that is not resourced is a wish. Contingency responses are pre-planned for when a trigger fires; fallback plans apply when the primary response fails." },
      { t: "h", text: "Maintain the risk register" },
      { t: "p", text: "The register is a living tool: risk ID, description, cause, effect, owner, probability, impact, score, response, trigger, status and history. Review it on a cadence and when context changes. Close risks that are no longer relevant, and promote occurred risks to the issue log." },
      { t: "h", text: "Monitor and control risks" },
      { t: "list", items: [
        "Track triggers and early warning indicators.",
        "Verify responses were implemented and effective.",
        "Reassess probability and impact as information changes.",
        "Watch for secondary risks created by responses.",
        "Review aggregate exposure, not just individual risks.",
        "Report top risks and changes to governance."
      ]},
      { t: "h", text: "Communicate risk status" },
      { t: "p", text: "Risk communication should be decision-oriented: top exposures, trend, response status, residual risk and what is needed. Avoid a long register dump. Sponsors need to know what could change the outcome and what decision or funding is required." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a new risk is identified, the sequence is analyze → plan response → assign owner → monitor. When a risk occurs, execute the response and move it to the issue log. The most common wrong answers skip analysis or confuse risk with issue." }
    ],
    keyTerms: [
      { term: "Risk register", def: "The log of identified risks, analysis, responses, owners and status." },
      { term: "Risk appetite", def: "The amount of uncertainty an organization is willing to accept." },
      { term: "Contingency response", def: "A pre-planned action triggered by a defined risk event." },
      { term: "Residual risk", def: "Risk remaining after responses are applied." }
    ],
    tips: [
      "Write risks as cause → event → effect.",
      "Give every risk an owner and every response a resource.",
      "Review aggregate exposure, not just the top ten."
    ],
    traps: [
      "Treating risk management as a one-time workshop.",
      "Confusing risk with issue.",
      "Accepting a risk without documenting who accepted it and why."
    ],
    check: {
      q: "A risk with a planned contingency response occurs. What should the project manager do?",
      options: [
        "Leave it in the risk register and monitor it.",
        "Execute the contingency response, move the item to the issue log, and communicate the impact.",
        "Create a new risk register entry with the same description.",
        "Escalate immediately to the sponsor without taking the planned action."
      ],
      answer: 1,
      why: "An occurred risk becomes an issue. Execute the planned response, track resolution in the issue log, and communicate. Leaving it as a risk or escalating before using the plan delays action."
    }
  });

  L({
    id: "B6",
    domain: "business",
    task: "B6",
    order: 27,
    title: "Continuous improvement",
    summary: "Turn lessons into changed processes, update organizational assets, and make improvement a routine rather than a closing ceremony.",
    minutes: 20,
    objectives: [
      "Capture and use lessons learned throughout the project.",
      "Update processes and organizational process assets.",
      "Build improvement routines into delivery."
    ],
    sections: [
      { t: "h", text: "Learning that does not change a process is entertainment" },
      { t: "p", text: "Lessons learned are only valuable when they change behavior, standards or tools. A document full of observations that nobody reads is not continuous improvement. The test is simple: what did we change because of what we learned, and did it help?" },
      { t: "table", headers: ["Improvement level", "Example"], rows: [
        ["Team", "Retrospective action to reduce review wait time"],
        ["Project", "Updated risk checklist after a vendor failure"],
        ["Organization", "New estimate benchmark or procurement clause"],
        ["Industry", "Shared practice, standard or research contribution"]
      ]},
      { t: "h", text: "Use lessons learned continuously" },
      { t: "list", items: [
        "Capture at milestones, incidents, releases and retrospectives—not only at closure.",
        "Record context: what happened, why, what was tried, what worked.",
        "Assign an owner and a due date to each improvement action.",
        "Share with the team and relevant communities immediately.",
        "Verify the action was implemented and had an effect.",
        "Archive in a searchable place for future projects."
      ]},
      { t: "callout", variant: "tip", title: "Blameless does not mean consequence-free", text: "A blameless review focuses on system causes so people report honestly. It does not ignore reckless behavior or repeated violations. Separate honest error from negligence, and address each appropriately." },
      { t: "h", text: "Ensure improvement processes are updated" },
      { t: "p", text: "When a lesson implies a process change, update the process itself: templates, checklists, definition of done, review gates, test standards, procurement clauses or training. If the change lives only in a slide deck, it will not survive staff turnover." },
      { t: "h", text: "Update organizational process assets" },
      { t: "p", text: "OPAs are the organization's memory. Contribute improved templates, historical estimates, risk libraries, supplier performance data and lessons. Curate them: outdated assets are worse than none because they mislead. Assign ownership and review cycles for the repository." },
      { t: "h", text: "Build improvement routines" },
      { t: "table", headers: ["Routine", "Cadence", "Output"], rows: [
        ["Retrospective", "Each iteration or milestone", "1–2 owned experiments"],
        ["After-action review", "After an incident or release", "Root causes and corrective actions"],
        ["Quality audit", "Scheduled", "Findings and process changes"],
        ["Value stream review", "Quarterly", "Waste removal and flow improvements"],
        ["Lessons review", "Phase gate / closure", "Updated OPAs and recommendations"]
      ]},
      { t: "p", text: "Limit the number of improvement actions. A team that commits to ten changes will implement none. Choose the constraint with the highest leverage, run an experiment, measure the result, and keep or discard. Improvement is empirical, not aspirational." },
      { t: "h", text: "Connect improvement to value" },
      { t: "p", text: "Prioritize improvements that reduce cost of delay, defect escape, cycle time, risk exposure or waste. An improvement that makes the team feel better but does not change outcomes may still be worth doing for morale—but say so honestly. Do not label every preference a process improvement." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a project finishes, the best answer includes capturing lessons and updating organizational assets—not just archiving documents. When a repeated problem occurs, the best answer looks for a systemic process change." }
    ],
    keyTerms: [
      { term: "Lessons learned", def: "Knowledge captured from experience to improve future work." },
      { term: "After-action review", def: "A structured debrief after an event to capture what happened and why." },
      { term: "OPA", def: "Organizational process assets: the templates, policies and knowledge a project draws on." }
    ],
    tips: [
      "Capture lessons at the moment of learning, not months later.",
      "Convert lessons into owned, dated actions.",
      "Change the process asset, not just the slide."
    ],
    traps: [
      "Running a retrospective with no follow-through.",
      "Writing lessons that blame individuals.",
      "Updating a repository nobody can search or trust."
    ],
    check: {
      q: "A retrospective identifies that code reviews are slow because reviewers are overloaded. What is the best improvement action?",
      options: [
        "Ask reviewers to work faster.",
        "Add a WIP limit and a rotating review owner, then measure review wait time.",
        "Stop code reviews to improve flow.",
        "Document the issue in the lessons-learned register and move on."
      ],
      answer: 1,
      why: "The constraint is reviewer capacity and flow. A WIP limit and rotation change the system, and measurement verifies the effect. Pressuring people, removing quality control, or documenting without action does not improve."
    }
  });

  L({
    id: "B7",
    domain: "business",
    task: "B7",
    order: 28,
    title: "Support organizational change",
    summary: "Read the culture, assess how the project changes the organization, and manage adoption as deliberately as you manage scope.",
    minutes: 22,
    objectives: [
      "Assess organizational culture and readiness for change.",
      "Evaluate the impact of organizational change on the project.",
      "Plan actions that build adoption and reduce resistance."
    ],
    sections: [
      { t: "h", text: "Projects fail in adoption, not only in delivery" },
      { t: "p", text: "A technically successful project can fail because people do not use it, do not trust it, or cannot work in the new way. Organizational change management is the discipline of preparing people for the change and aligning the organization so the benefit can be realized. It is not communications plus a training deck." },
      { t: "table", headers: ["Culture dimension", "Why it matters"], rows: [
        ["Power and authority", "Who can decide, and how decisions really get made"],
        ["Risk tolerance", "How much experimentation and failure are accepted"],
        ["Collaboration norms", "Whether teams share information across silos"],
        ["Change history", "Whether past changes succeeded or left scars"],
        ["Incentives", "What behavior is rewarded, regardless of stated values"],
        ["Communication style", "Formal or informal, direct or indirect"]
      ]},
      { t: "h", text: "Assess organizational culture" },
      { t: "p", text: "Use interviews, observation, surveys and artifacts to understand how the organization works. Look for the gap between espoused values and actual behavior. A culture that rewards individual heroics will resist a team-based delivery model even if leadership says otherwise." },
      { t: "h", text: "Evaluate the impact of the change" },
      { t: "list", items: [
        "Who has to do their job differently, and how much?",
        "Which roles are created, changed or eliminated?",
        "What skills, tools and processes must change?",
        "Which incentives and performance measures conflict with the new way?",
        "What is the emotional impact—loss of status, competence or certainty?",
        "What is the cost of adoption failure?"
      ]},
      { t: "h", text: "Plan the change journey" },
      { t: "p", text: "Change models help structure the work. ADKAR focuses on individual change: awareness, desire, knowledge, ability, reinforcement. Kotter emphasizes urgency, coalition, vision, communication, short-term wins and anchoring. Both point to the same truth: people need to understand why, want to change, know how, be able to do it, and see it stick." },
      { t: "table", headers: ["ADKAR element", "Project action"], rows: [
        ["Awareness", "Explain why the change is necessary and what happens if we do nothing"],
        ["Desire", "Engage influencers, address personal impact, align incentives"],
        ["Knowledge", "Training, job aids, coaching"],
        ["Ability", "Practice, pilot, support, remove barriers"],
        ["Reinforcement", "Metrics, recognition, governance, follow-up"]
      ]},
      { t: "callout", variant: "example", title: "The training that was not adoption", text: "An organization trained 500 users on a new workflow. Six weeks later, usage was 20%. The training had covered knowledge, but the new workflow required a manager approval that added two days. Desire and ability were blocked by a process barrier. The fix was a policy change, not more training." },
      { t: "h", text: "Engage resistance as information" },
      { t: "p", text: "Resistance is often rational: people see a real cost, loss or risk that the project team missed. Meet resisters early, listen for the concern behind the behavior, and distinguish legitimate concerns from fear of change. Address what can be addressed; be honest about what cannot. Do not label all resistance as a communication problem." },
      { t: "h", text: "Align the project with the organizational change" },
      { t: "p", text: "If the organization is merging, restructuring, changing strategy or cutting costs, the project's assumptions may change. Evaluate the impact on scope, benefits, stakeholders, funding and timeline. Adjust the project or escalate. A project that ignores organizational change can deliver on time into a world that no longer needs it." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When users are not adopting a delivered solution, the best answer usually combines understanding the barrier, engaging stakeholders, addressing incentives and process fit, and reinforcing the change—not simply adding more training or mandating use." }
    ],
    keyTerms: [
      { term: "Organizational change management", def: "Preparing people and the organization to adopt and sustain a change." },
      { term: "ADKAR", def: "Awareness, desire, knowledge, ability, reinforcement—an individual change model." },
      { term: "Resistance", def: "Behavior that opposes change, often revealing a real concern or cost." }
    ],
    tips: [
      "Assess culture before designing the change approach.",
      "Treat incentives as part of the solution, not an afterthought.",
      "Measure adoption, not training attendance."
    ],
    traps: [
      "Assuming a communication plan is a change plan.",
      "Ignoring the personal loss people experience.",
      "Scaling training when the barrier is process or incentive."
    ],
    check: {
      q: "A new workflow is live, but most users have reverted to the old process because the new one requires extra approvals. What should the project manager do first?",
      options: [
        "Mandate the new workflow through a policy email.",
        "Analyze the adoption barrier with users and management, then address the approval process and reinforce the change.",
        "Add more training sessions on the new workflow.",
        "Accept the reversion and close the project."
      ],
      answer: 1,
      why: "The barrier is process friction, not knowledge. Diagnose with users, remove or streamline the approval step, and reinforce adoption. Mandating without fixing the barrier or adding training will not change behavior."
    }
  });

  L({
    id: "B8",
    domain: "business",
    task: "B8",
    order: 29,
    title: "Evaluate external business environment changes",
    summary: "Scan for regulatory, market, technological and geopolitical shifts, then translate them into scope and backlog decisions.",
    minutes: 20,
    objectives: [
      "Survey external changes that can affect the project.",
      "Assess and prioritize their impact on scope and the backlog.",
      "Build a routine for continual environmental review."
    ],
    sections: [
      { t: "h", text: "The project does not exist in a vacuum" },
      { t: "p", text: "External change can invalidate the business case, alter requirements, create compliance obligations or open new opportunities. A project that is internally well managed can still fail because the market moved, a regulation changed, a technology became obsolete or a geopolitical event disrupted supply." },
      { t: "table", headers: ["Dimension", "Signals to watch"], rows: [
        ["Regulatory", "New laws, guidance, enforcement priorities, reporting rules"],
        ["Market", "Competitor moves, customer behavior, pricing, demand"],
        ["Technology", "Platform changes, AI capability, security threats, vendor roadmaps"],
        ["Geopolitical", "Trade restrictions, conflict, sanctions, elections"],
        ["Economic", "Inflation, interest rates, currency, funding availability"],
        ["Social / environmental", "Sustainability expectations, labor norms, community impact"],
        ["Supply chain", "Lead times, shortages, supplier viability"]
      ]},
      { t: "h", text: "Survey systematically" },
      { t: "list", items: [
        "Assign owners to external dimensions relevant to the project.",
        "Use PESTLE or a similar scan at phase gates and quarterly reviews.",
        "Subscribe to regulatory and industry updates.",
        "Talk to customers, suppliers and frontline staff—they see change early.",
        "Review competitor and technology roadmaps.",
        "Scenario-plan the two or three shifts that would matter most."
      ]},
      { t: "h", text: "Assess and prioritize impact" },
      { t: "p", text: "For each change, assess likelihood, timing, magnitude and affected scope. Ask: Does it change the problem we are solving? Does it create a mandatory requirement? Does it affect the value case or the delivery window? Does it create a risk or an opportunity? Prioritize by impact and urgency, not by novelty." },
      { t: "table", headers: ["Impact level", "Response"], rows: [
        ["No material impact", "Monitor; note in the environmental log"],
        ["Moderate scope/backlog impact", "Assess options, reprioritize, update plan"],
        ["Major business case impact", "Escalate to sponsor/governance; consider re-baseline or stop"],
        ["Urgent compliance/safety", "Act immediately, document, inform governance"]
      ]},
      { t: "h", text: "Translate change into scope and backlog decisions" },
      { t: "p", text: "External change enters the normal decision system: requirements analysis, impact assessment, change control or backlog refinement. In agile delivery, the product owner reorders the backlog; in predictive delivery, the change goes through governance. Do not let an external shock become an excuse for uncontrolled scope growth." },
      { t: "callout", variant: "example", title: "Regulation as a forcing function", text: "A new data-retention rule requires deletion of records after five years. The project must add deletion workflows, audit evidence and vendor contract changes. The right response is a structured impact assessment and a decision on what to defer—not a silent addition to the sprint." },
      { t: "h", text: "Continually review the environment" },
      { t: "p", text: "Set a cadence: a short external-scan item in each steering review, a deeper review at phase gates, and an immediate escalation path for urgent changes. Record assumptions about the environment and the triggers that would invalidate them. When a trigger fires, reassess rather than waiting for the next scheduled review." },
      { t: "h", text: "Balance responsiveness and focus" },
      { t: "p", text: "Not every external signal deserves a response. A project that chases every trend will never finish. Define the strategic guardrails—what the project will and will not change for—and use them to filter noise. Responsiveness is a capability, not a license for constant replanning." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When an external change threatens the business case, the best answer is to assess the impact and escalate to governance with options—not to absorb the change silently, ignore it, or cancel the project unilaterally." }
    ],
    keyTerms: [
      { term: "PESTLE", def: "Political, economic, social, technological, legal and environmental scan." },
      { term: "External environment", def: "Conditions outside the project that can affect its value, scope or delivery." },
      { term: "Scenario planning", def: "Exploring plausible futures to test strategy and readiness." }
    ],
    tips: [
      "Assign owners to external dimensions; scanning without ownership is sporadic.",
      "Translate external change into the normal change system.",
      "Record the triggers that would invalidate your assumptions."
    ],
    traps: [
      "Discovering a regulatory change at audit.",
      "Reacting to every market headline and losing focus.",
      "Letting an external shock bypass impact assessment."
    ],
    check: {
      q: "A new regulation will require additional reporting features and may delay the launch. What should the project manager do first?",
      options: [
        "Add the features to the backlog immediately and tell the team to work faster.",
        "Assess the regulatory requirements, impact on scope, schedule, cost and benefits, then escalate options to governance.",
        "Ignore it until the regulator provides detailed guidance.",
        "Cancel the launch and restart planning."
      ],
      answer: 1,
      why: "Assess before acting. Understand the requirement and its impact, then present options to governance. Silent addition, delay, and cancellation are premature without analysis."
    }
  });
})();
