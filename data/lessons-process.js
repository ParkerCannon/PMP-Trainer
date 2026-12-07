/* Process domain modules PR1–PR10. */
(function () {
  "use strict";

  L({
    id: "PR1",
    domain: "process",
    task: "PR1",
    order: 12,
    title: "Develop the integrated plan and delivery approach",
    summary: "Choose how the work will be delivered, integrate the baselines, and keep the plan a living decision tool rather than a binder.",
    minutes: 28,
    objectives: [
      "Assess project needs, complexity and magnitude to shape the approach.",
      "Recommend predictive, adaptive or hybrid delivery with evidence.",
      "Integrate plans, estimates and data into a maintainable management plan."
    ],
    sections: [
      { t: "h", text: "The plan is a system of decisions" },
      { t: "p", text: "An integrated project management plan links scope, schedule, cost, quality, resources, risk, procurement, stakeholders and communication into one coherent set of commitments. It is not a document to be filled in; it is the logic that explains how the project will move from authorization to value. Every baseline should trace back to the charter and business case." },
      { t: "table", headers: ["Plan component", "Core question"], rows: [
        ["Scope baseline", "What are we delivering, and what is out of bounds?"],
        ["Schedule baseline", "When will it be delivered, and what is the critical path?"],
        ["Cost baseline", "What will it cost, and how is spend phased?"],
        ["Quality plan", "What standards apply, and how will we verify them?"],
        ["Resource plan", "Who and what do we need, and when?"],
        ["Risk plan", "What uncertainty matters, and how will we respond?"],
        ["Procurement plan", "What will we buy, and under what contract?"],
        ["Stakeholder and communication plans", "Who must be engaged, and how?"]
      ]},
      { t: "h", text: "Assess needs, complexity and magnitude" },
      { t: "list", items: [
        "**Magnitude:** size, budget, duration, number of people and sites.",
        "**Complexity:** technical novelty, interdependencies, regulatory burden, organizational politics.",
        "**Uncertainty:** how much is unknown about requirements, technology or market.",
        "**Urgency:** whether value is time-sensitive or a deadline is fixed.",
        "**Risk:** safety, financial, reputational and compliance exposure.",
        "**Capability:** team experience, vendor ecosystem, tooling and governance maturity."
      ]},
      { t: "h", text: "Recommend a delivery approach" },
      { t: "table", headers: ["Condition", "Leans toward"], rows: [
        ["Requirements stable and well understood", "Predictive"],
        ["Requirements emergent; frequent feedback available", "Adaptive / agile"],
        ["Fixed regulatory gate plus iterative product discovery", "Hybrid"],
        ["High uncertainty, small cross-functional team", "Adaptive"],
        ["Large, integrated physical build with hard interfaces", "Predictive or hybrid"],
        ["Vendor contract fixed-price with defined deliverables", "Predictive or hybrid governance"]
      ]},
      { t: "p", text: "The approach is a recommendation, not a personal preference. Explain the trade-offs: predictive offers predictability and control but late feedback; adaptive offers early value and learning but less scope certainty; hybrid tries to combine governance with iteration. Tailor rigorously and record why." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a scenario describes high uncertainty and a need for early feedback, the best answer often recommends an adaptive or hybrid approach—not simply 'follow the plan.' When it describes a fixed regulatory submission with stable requirements, predictive or hybrid is more defensible." },
      { t: "h", text: "Determine critical information requirements" },
      { t: "p", text: "Critical information requirements are the facts the project must know to make safe, valuable decisions. They include regulatory thresholds, safety limits, financial tolerances, sustainability commitments, customer acceptance criteria and dependency dates. Define who needs the information, how often, and what decision it enables." },
      { t: "h", text: "Estimate effort and resources" },
      { t: "p", text: "Estimate at the right level of precision for the decision. Use analogous estimating for early order-of-magnitude ranges, parametric estimating for scalable drivers, and bottom-up estimating for committed work packages. Include contingency for known risks and management reserve for unknown unknowns, but keep them distinct." },
      { t: "table", headers: ["Method", "Best use", "Weakness"], rows: [
        ["Analogous", "Early, limited data, similar past project", "Low accuracy; depends on similarity"],
        ["Parametric", "Repeatable drivers with historical data", "Requires reliable parameters"],
        ["Bottom-up", "Detailed, committed scope", "Slow; can miss integration effort"],
        ["Three-point / PERT", "Uncertain durations or costs", "Garbage in, garbage out"],
        ["Relative / story points", "Agile forecasting", "Not a currency or duration by itself"]
      ]},
      { t: "h", text: "Assess for dependencies, gaps and value" },
      { t: "p", text: "Before baselining, test the integrated plan: Are dependencies identified across teams and vendors? Are there gaps between scope, schedule, cost and capacity? Does the plan still support the business case? What happens if a key assumption fails? A plan that is internally consistent but no longer valuable is still a bad plan." },
      { t: "list", items: [
        "Cross-check scope items against schedule activities and cost accounts.",
        "Confirm resource demand against availability and skills.",
        "Map external dependencies with owners and dates.",
        "Test the critical path and key constraints under plausible delays.",
        "Reconfirm benefits, success metrics and sponsor commitment."
      ]},
      { t: "h", text: "Maintain the plan and use data to decide" },
      { t: "p", text: "Plans change; that is normal. Maintenance means controlled updates, version history and communication of what changed and why. Use earned value, flow metrics, quality data and risk trends to decide—not to decorate reports. When performance diverges, diagnose cause before rebaselining. Rebaselining should be a governance decision, not a quiet edit." },
      { t: "callout", variant: "trap", title: "The plan that nobody uses", text: "If the plan is only opened at audits, it has stopped being a management tool. Keep a one-page integrated view—outcomes, milestones, top risks, dependencies, decisions—that the team and sponsor actually review." }
    ],
    keyTerms: [
      { term: "Integrated project management plan", def: "The unified plan linking all knowledge areas and baselines to project objectives." },
      { term: "Development approach", def: "The chosen delivery model: predictive, adaptive, hybrid or tailored." },
      { term: "Critical information requirement", def: "Information the project must have to make safe, valuable decisions." }
    ],
    tips: [
      "Choose the approach from evidence about uncertainty and feedback, not fashion.",
      "Keep contingency and management reserve separate and visible.",
      "Test the plan against a plausible failure before committing."
    ],
    traps: [
      "Baselining a plan that does not support the business case.",
      "Treating agile as 'no plan' rather than a different planning cadence.",
      "Rebaselining silently to make variance disappear."
    ],
    check: {
      q: "A project has stable regulatory requirements, a fixed submission date, and a product team that wants iterative discovery. What is the best recommendation?",
      options: [
        "Pure predictive, because the date is fixed.",
        "Pure agile, because the team prefers it.",
        "A hybrid: predictive governance and submission milestones with iterative discovery and delivery where scope can flex.",
        "Delay the decision until the first release."
      ],
      answer: 2,
      why: "The context combines a hard external gate with room for iterative discovery. A hybrid approach preserves compliance and date control while enabling learning."
    }
  });

  L({
    id: "PR2",
    domain: "process",
    task: "PR2",
    order: 13,
    title: "Develop and manage project scope",
    summary: "Define boundaries, get real agreement, decompose work, and control the difference between approved scope and wishful thinking.",
    minutes: 24,
    objectives: [
      "Write a scope statement that makes boundaries testable.",
      "Obtain stakeholder agreement on scope and acceptance criteria.",
      "Decompose scope into a WBS or backlog with clear ownership."
    ],
    sections: [
      { t: "h", text: "Scope is a boundary, not a list" },
      { t: "p", text: "Project scope defines the work required to deliver the product, service or result with its specified features and functions. Product scope defines the features themselves. A good scope statement includes objectives, deliverables, acceptance criteria, exclusions, assumptions and constraints. The exclusions are as important as the inclusions: they prevent silent expansion." },
      { t: "table", headers: ["Scope element", "Purpose"], rows: [
        ["Objectives", "The measurable outcome the scope serves"],
        ["Deliverables", "What will be produced and handed over"],
        ["Acceptance criteria", "How each deliverable will be judged"],
        ["Exclusions", "What is explicitly not included"],
        ["Assumptions", "What is taken as true and must be validated"],
        ["Constraints", "Fixed limits such as budget, date, regulation"]
      ]},
      { t: "h", text: "Elicit requirements before defining scope" },
      { t: "p", text: "Requirements come from users, customers, regulators, operations and the business. Use interviews, workshops, observation, prototypes, document analysis and surveys. Separate functional requirements (what it does) from nonfunctional requirements (how well it does it: performance, security, usability, availability, sustainability). Nonfunctional requirements are where late surprises hide." },
      { t: "list", items: [
        "**Functional:** the system must calculate a claim total.",
        "**Nonfunctional:** it must respond in under two seconds for 500 concurrent users.",
        "**Compliance:** it must retain records for seven years.",
        "**Transitional:** it must migrate 10 years of historical data.",
        "**Operational:** support staff must resolve tier-one issues from a runbook."
      ]},
      { t: "h", text: "Obtain genuine agreement" },
      { t: "p", text: "Agreement is not a signature collected under time pressure. Walk key stakeholders through the scope statement, acceptance criteria and exclusions. Ask them to describe what they expect to receive. Resolve conflicts before baseline. Record who agreed, what they agreed to, and any conditions." },
      { t: "callout", variant: "example", title: "The exclusion that saved the project", text: "A scope statement explicitly excluded migration of archived records older than seven years. At UAT, a stakeholder requested the archive. Because the exclusion was documented and agreed, the team could assess it as a change rather than absorb weeks of unplanned work." },
      { t: "h", text: "Break down the work" },
      { t: "p", text: "In predictive delivery, decompose deliverables into a work breakdown structure (WBS). The WBS is deliverable-oriented, not org-chart-oriented. The lowest level, a work package, should be estimable, assignable and controllable. A WBS dictionary describes each component's scope, acceptance criteria, owner and assumptions." },
      { t: "table", headers: ["Level", "Example"], rows: [
        ["Project", "Customer portal replacement"],
        ["Deliverable", "Account management module"],
        ["Sub-deliverable", "Profile editing"],
        ["Work package", "Build profile edit form and validation"],
        ["Activity", "Implement field-level validation rules"]
      ]},
      { t: "p", text: "In adaptive delivery, decompose into epics, stories and tasks. Stories should be small enough to complete within an iteration and should include acceptance criteria. The backlog is emergent; the scope boundary is still real, expressed through the product goal and explicit non-goals." },
      { t: "h", text: "Control scope continuously" },
      { t: "p", text: "Scope control compares actual work to the approved baseline and manages changes through the change control process. It is not about saying no; it is about making the trade-off visible. Gold plating—adding unrequested features because they seem valuable—is a scope and quality risk, not generosity." },
      { t: "list", items: [
        "Detect creep early through demos, backlog review and variance analysis.",
        "Require a change request for new or changed scope.",
        "Assess impact on schedule, cost, quality, risk and benefits.",
        "Update the baseline only after approval.",
        "Communicate the decision and its consequences to all affected parties."
      ]},
      { t: "h", text: "Validate scope against acceptance" },
      { t: "p", text: "Validation confirms the deliverable meets the customer's needs and is accepted. Verification confirms it conforms to requirements. You need both. A product can be built to specification and still be unacceptable because the specification missed the need. Use formal acceptance reviews, demos and sign-off appropriate to the context." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a stakeholder asks for something not in scope, the best first step is to assess the request and its impact, then route it through change control. Do not simply refuse, and do not simply add it. 'No' without analysis and 'yes' without governance are both wrong." }
    ],
    keyTerms: [
      { term: "Scope statement", def: "A document defining deliverables, acceptance criteria, exclusions, assumptions and constraints." },
      { term: "WBS", def: "A deliverable-oriented decomposition of project scope." },
      { term: "Work package", def: "The lowest WBS level at which work can be estimated and managed." },
      { term: "Gold plating", def: "Adding unrequested features, creating scope and quality risk." }
    ],
    tips: [
      "Write exclusions explicitly; they prevent more disputes than inclusions.",
      "Treat nonfunctional requirements as first-class scope.",
      "Use demos to detect creep while change is still cheap."
    ],
    traps: [
      "Confusing product scope with project scope.",
      "Baselining a WBS built around departments instead of deliverables.",
      "Accepting a change verbally and updating the baseline later."
    ],
    check: {
      q: "Mid-project, a business unit requests a reporting feature that was not in the approved scope. It is valuable and small. What should the project manager do?",
      options: [
        "Add it because it is small and valuable.",
        "Refuse because the scope baseline is fixed.",
        "Assess the value and impact, then submit it through change control for a decision.",
        "Ask the team to implement it quietly and document it at closure."
      ],
      answer: 2,
      why: "Value does not bypass governance. Assess impact and route the request through change control so the trade-off is explicit and the baseline remains trustworthy."
    }
  });

  L({
    id: "PR3",
    domain: "process",
    task: "PR3",
    order: 14,
    title: "Help ensure value-based delivery",
    summary: "Define value with stakeholders, prioritize by it, deliver in increments, and prove benefits rather than counting outputs.",
    minutes: 24,
    objectives: [
      "Identify value components and how they will be measured.",
      "Prioritize work using value, risk and cost of delay.",
      "Design incremental delivery and a benefits measurement system."
    ],
    sections: [
      { t: "h", text: "Output is not value" },
      { t: "p", text: "A deliverable is an output. Value is the benefit the output creates for a stakeholder: revenue, cost avoided, risk reduced, compliance achieved, customer experience improved, capability created. Projects fail commercially when they deliver the output and nobody uses it, or when the benefit arrives too late to matter." },
      { t: "table", headers: ["Value component", "Example measure"], rows: [
        ["Financial", "Revenue, margin, cost per transaction, avoided penalty"],
        ["Operational", "Cycle time, error rate, throughput, manual effort"],
        ["Customer", "Satisfaction, retention, adoption, time to resolve"],
        ["Risk / compliance", "Exposure reduced, audit findings closed, controls tested"],
        ["Strategic", "Capability maturity, market entry, option value"],
        ["Sustainability", "Emissions, waste, energy, social impact"]
      ]},
      { t: "h", text: "Identify value with stakeholders" },
      { t: "p", text: "Do not assume value is obvious. Facilitate a session with the sponsor, customer and operations to define what better means, for whom, by when, and how it will be measured. Distinguish direct value (the primary outcome) from enabling value (capabilities that make the outcome possible) and negative value (cost, risk or harm created)." },
      { t: "callout", variant: "tip", title: "The value question", text: "For every significant scope item, ask: If we delivered this and nothing else, what would change for the customer or business? If the answer is 'nothing measurable,' it may be output without value—or a necessary enabler that should be justified explicitly." },
      { t: "h", text: "Prioritize by value and feedback" },
      { t: "table", headers: ["Method", "Best use"], rows: [
        ["MoSCoW", "Rough scope negotiation with stakeholders"],
        ["Weighted scoring", "Comparing options against multiple criteria"],
        ["Cost of delay / WSJF", "Sequencing features by economic impact and size"],
        ["Kano", "Understanding must-be, performance and delighter needs"],
        ["Value stream mapping", "Finding waste and delay in delivery flow"],
        ["Story mapping", "Ordering user journeys into releasable slices"]
      ]},
      { t: "p", text: "Prioritization is a conversation about trade-offs, not a spreadsheet ritual. Revisit it when new information arrives. In agile delivery, the product owner orders the backlog; the team advises on cost and risk. In predictive delivery, prioritization shapes scope and phasing but changes still go through governance." },
      { t: "h", text: "Assess opportunities for incremental delivery" },
      { t: "p", text: "Incremental delivery gets value into use earlier and reduces the cost of being wrong. Look for a minimum viable product or minimum business increment: the smallest slice that delivers a coherent outcome and can be evaluated. Increments should be independently valuable, even if the full vision is larger." },
      { t: "list", items: [
        "Slice by user journey or business event, not by technical layer.",
        "Deliver the smallest end-to-end outcome that can be used.",
        "Include operational readiness—support, monitoring, training—in the slice.",
        "Measure the result before investing in the next increment.",
        "Retire or evolve slices based on evidence."
      ]},
      { t: "h", text: "Examine business value throughout" },
      { t: "p", text: "Value assumptions age. Recheck the business case at phase gates and major releases: Are the expected benefits still realistic? Has the market moved? Has cost risen enough to change the return? Is a competitor or regulation changing the calculus? A project that no longer justifies its cost should be challenged, not defended." },
      { t: "h", text: "Verify a benefits measurement system" },
      { t: "p", text: "A benefits measurement system defines each benefit, its baseline, target, metric, data source, owner, timing and review cadence. It distinguishes project outputs from business outcomes and assigns accountability beyond project closure. Without an owner in the business, benefits rarely get measured." },
      { t: "table", headers: ["Benefit", "Baseline", "Target", "Owner", "When measured"], rows: [
        ["Reduce claim cycle time", "12 days", "5 days", "Claims director", "3 months post-release"],
        ["Increase self-service adoption", "18%", "60%", "Digital lead", "Quarterly"],
        ["Cut manual reconciliation", "40 hrs/week", "10 hrs/week", "Finance ops", "Monthly"]
      ]},
      { t: "h", text: "Evaluate delivery options for value" },
      { t: "p", text: "Compare options on value, cost, risk, time to value, reversibility and strategic fit. A cheaper option that takes three years to deliver may destroy more value than an expensive option that delivers in six months. Use decision criteria agreed with stakeholders, and document why the chosen option won." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a team is delivering features on schedule but the sponsor questions whether value is being realized, the best answer is to reconnect delivery to benefit measures and reprioritize—not to defend the output count or add more features." }
    ],
    keyTerms: [
      { term: "Value", def: "The benefit or worth delivered to stakeholders, measured as outcomes rather than output." },
      { term: "MVP", def: "The smallest product that delivers a coherent, testable outcome." },
      { term: "Cost of delay", def: "The economic impact of delaying a unit of value." },
      { term: "Benefits realization", def: "Ensuring outputs produce the intended business outcomes." }
    ],
    tips: [
      "Define value with the people who receive it, not only the people who fund it.",
      "Slice delivery by end-to-end outcome, not by component.",
      "Assign a business owner to every benefit metric."
    ],
    traps: [
      "Measuring progress only by output completed.",
      "Building the whole product before testing any value.",
      "Assuming the business case stays valid without rechecking."
    ],
    check: {
      q: "A team has completed 80% of planned features, but adoption is low and the sponsor asks about value. What should the project manager do first?",
      options: [
        "Report that 80% of scope is complete and the project is on track.",
        "Review the benefit measures and adoption barriers with the sponsor and customer, then reprioritize remaining work.",
        "Add more features to increase perceived value.",
        "Close the project because the output was delivered."
      ],
      answer: 1,
      why: "Completion percentage is an output metric. Value requires examining adoption and benefits, then adapting the remaining scope. Defending output or adding features without evidence makes the gap worse."
    }
  });

  L({
    id: "PR4",
    domain: "process",
    task: "PR4",
    order: 15,
    title: "Plan and manage resources",
    summary: "Turn requirements into a realistic resource plan, resolve contention deliberately, and develop capability rather than just filling seats.",
    minutes: 22,
    objectives: [
      "Plan people, equipment, materials and facilities from requirements.",
      "Resolve over-allocation with leveling or smoothing as appropriate.",
      "Acquire, develop and retain the capability the work needs."
    ],
    sections: [
      { t: "h", text: "Resources are capacity and capability" },
      { t: "p", text: "Resource planning is not only counting heads. It matches demand to capacity and capability over time. A team can be fully staffed and still fail because the wrong skills are available at the wrong moment, or because key people are split across four projects." },
      { t: "table", headers: ["Resource type", "Planning focus"], rows: [
        ["People", "Skills, availability, location, allocation, development"],
        ["Equipment", "Capacity, maintenance, lead time, access"],
        ["Materials", "Quantity, quality, delivery, storage, sustainability"],
        ["Facilities", "Space, security, utilities, co-location"],
        ["Information", "Systems access, data quality, tooling"]
      ]},
      { t: "h", text: "Define requirements from the work" },
      { t: "p", text: "Derive resource requirements from the WBS, schedule or backlog. Estimate effort, duration and skill level. Build a resource calendar that reflects holidays, part-time allocation, shifts and other commitments. Identify critical roles with no backup." },
      { t: "list", items: [
        "Role and skill profile, not just a job title.",
        "Estimated effort and duration by period.",
        "Availability and allocation percentage.",
        "Location and time-zone constraints.",
        "Security or compliance clearance.",
        "Backup or cross-training requirement."
      ]},
      { t: "h", text: "Assign responsibility clearly" },
      { t: "p", text: "Use a responsibility assignment matrix such as RACI. Responsible does the work; accountable owns the outcome and should be singular; consulted provides input; informed receives updates. Ambiguity between responsible and accountable is a common source of conflict and rework." },
      { t: "h", text: "Resolve contention with the right technique" },
      { t: "table", headers: ["Technique", "Effect", "When to use"], rows: [
        ["Resource leveling", "Resolves over-allocation, often extends duration", "Critical resource conflict; date can move"],
        ["Resource smoothing", "Adjusts within float, protects end date", "Date is fixed; flexibility exists"],
        ["Substitution", "Uses alternate skills or vendor", "Capability gap is temporary"],
        ["Re-sequencing", "Changes order to spread demand", "Dependencies allow"],
        ["Scope or date trade-off", "Changes the commitment", "Conflict is structurally unavoidable"]
      ]},
      { t: "callout", variant: "warn", title: "The 100% utilization trap", text: "Planning every person at 100% leaves no capacity for collaboration, review, unplanned work or learning. It also creates queues. In knowledge work, sustainable utilization is lower than the theoretical maximum, and flow matters more than individual busyness." },
      { t: "h", text: "Acquire and develop the team" },
      { t: "p", text: "Acquisition may be internal assignment, hiring, contracting or partnering. Negotiate explicitly for availability and skills; a name on a spreadsheet is not a commitment. Development includes onboarding, training, mentoring, pairing, stretch assignments and communities of practice. Invest where capability is both scarce and strategically important." },
      { t: "h", text: "Manage performance and retention" },
      { t: "list", items: [
        "Set clear expectations and give timely, specific feedback.",
        "Remove systemic blockers before blaming individuals.",
        "Recognize contribution fairly and visibly.",
        "Watch for burnout, overload and silent disengagement.",
        "Create growth paths that do not require leaving the team.",
        "Address sustained underperformance through a fair, documented process."
      ]},
      { t: "h", text: "Optimize resource use across the portfolio" },
      { t: "p", text: "Projects compete for the same specialists. Coordinate with other project managers and the PMO to sequence demand, share scarce skills and avoid thrashing. A resource moved between projects every week loses context and productivity. Protect focus where possible, and make trade-offs visible to governance." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a key resource is over-allocated between two projects, the best first step is to assess the impact and negotiate priorities with the resource manager and other project manager—not to silently reassign the person or escalate without analysis." }
    ],
    keyTerms: [
      { term: "Resource leveling", def: "Resolving over-allocation by adjusting dates, often extending the schedule." },
      { term: "Resource smoothing", def: "Adjusting resource demand within float without extending the critical path." },
      { term: "RACI", def: "A responsibility matrix clarifying who is responsible, accountable, consulted and informed." }
    ],
    tips: [
      "Plan capability and timing, not just headcount.",
      "Use leveling when the date can move; smoothing when it cannot.",
      "Protect focus; context switching is a hidden cost."
    ],
    traps: [
      "Assuming a named resource is an available resource.",
      "Planning 100% utilization and calling the resulting delay a surprise.",
      "Using training as a substitute for a missing critical skill on a deadline."
    ],
    check: {
      q: "A critical designer is allocated 150% across two projects, and the schedule is at risk. The end date is fixed by regulation. What is the best approach?",
      options: [
        "Level the resource and accept a later date.",
        "Smooth resource demand within available float and negotiate task priorities with the other project manager.",
        "Ask the designer to work evenings until both projects catch up.",
        "Reassign all design work to a junior resource without support."
      ],
      answer: 1,
      why: "With a fixed regulatory date, protect the end date by smoothing within float and negotiating priorities. Leveling would extend the date; sustained overtime is unsustainable; unassisted substitution creates quality risk."
    }
  });

  L({
    id: "PR5",
    domain: "process",
    task: "PR5",
    order: 16,
    title: "Plan and manage procurement",
    summary: "Decide what to buy, choose the right contract, select and manage suppliers, and keep the agreement aligned with project value.",
    minutes: 26,
    objectives: [
      "Decide make-or-buy and plan the procurement route.",
      "Select contract types that allocate risk appropriately.",
      "Evaluate supplier performance and manage contract changes and claims."
    ],
    sections: [
      { t: "h", text: "Buy only what should be bought" },
      { t: "p", text: "Procurement starts with a make-or-buy decision. Buy when the market has superior capability, demand is temporary, or capital investment is not justified. Make when the capability is strategic, quality is critical, or coordination costs outweigh market benefits. Consider total cost of ownership, not just price." },
      { t: "list", items: [
        "Core vs context: is this differentiating or commodity?",
        "Total cost: acquisition, integration, operations, exit.",
        "Risk: schedule, quality, security, supply continuity.",
        "Capacity: can the market deliver at the required scale and pace?",
        "Control: how much visibility and influence do we need?"
      ]},
      { t: "h", text: "Choose the contract type deliberately" },
      { t: "table", headers: ["Contract", "Risk allocation", "Best use"], rows: [
        ["Fixed price (FP)", "Seller bears cost risk", "Well-defined scope, stable requirements"],
        ["Cost reimbursable (CR)", "Buyer bears cost risk", "Evolving scope, early research, buyer capability"],
        ["Time and materials (T&M)", "Shared; buyer bears quantity risk", "Staff augmentation, uncertain duration"],
        ["Fixed price incentive fee (FPIF)", "Shared within a band", "Cost pressure with collaboration"],
        ["Fixed price with economic price adjustment", "Shared for input inflation", "Long contracts with volatile inputs"],
        ["Cost plus incentive fee (CPIF)", "Shared performance upside", "Complex work needing seller innovation"]
      ]},
      { t: "p", text: "Contract type is a risk allocation decision. Pushing all risk to the seller sounds attractive until the seller prices the risk, underdelivers, or disputes every change. Match the contract to how well the scope is understood and how much collaboration the work requires." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If requirements are well defined and stable, fixed price is often appropriate. If the work is exploratory or scope is uncertain, cost reimbursable or T&M is more defensible. If a buyer insists on fixed price for undefined work, expect change orders and disputes." },
      { t: "h", text: "Plan the procurement route" },
      { t: "p", text: "The procurement plan defines what is bought, the contract type, selection method, evaluation criteria, schedule, budget, assumptions and constraints. It also defines how supplier performance will be measured and how changes, claims and disputes will be handled. Include exit and transition provisions from the start." },
      { t: "table", headers: ["Selection method", "When it fits"], rows: [
        ["Sole source", "Only one viable supplier; urgency or proprietary capability"],
        ["Competitive proposal", "Complex requirements; quality and approach matter"],
        ["Request for quotation", "Commodity or well-specified low-value purchase"],
        ["Reverse auction", "Price-driven commodity with multiple qualified sellers"],
        ["Framework agreement", "Recurring needs with pre-qualified suppliers"]
      ]},
      { t: "h", text: "Run a fair selection process" },
      { t: "p", text: "Use published criteria, a consistent bidder conference, and documented evaluation. Weighted scoring helps compare quality, capability, price and risk. Avoid changing criteria after seeing proposals. Protect confidentiality and manage conflicts of interest. The cheapest bid is rarely the best value if it carries delivery or quality risk." },
      { t: "h", text: "Negotiate for value, not victory" },
      { t: "p", text: "Negotiation is not a zero-sum contest. Prepare by understanding interests, alternatives, walk-away points and the total cost of the deal. Aim for a clear statement of work, realistic schedule, fair risk allocation, payment terms, acceptance criteria, change process and dispute resolution. Document the agreement precisely; ambiguity becomes a claim." },
      { t: "h", text: "Manage supplier performance" },
      { t: "list", items: [
        "Hold a kickoff to align scope, interfaces, governance and reporting.",
        "Track deliverables, quality, schedule and cost against the agreement.",
        "Review performance on a defined cadence with evidence.",
        "Manage changes through the contract change process, not side letters.",
        "Log and resolve issues early; escalate according to the agreement.",
        "Audit compliance and security where required.",
        "Plan acceptance, transition and knowledge transfer before exit."
      ]},
      { t: "callout", variant: "warn", title: "Claims are usually born at signature", text: "Most claims trace back to an ambiguous statement of work, unrealistic schedule, unclear acceptance criteria or a change handled informally. Invest in clarity before award; it is cheaper than dispute later." },
      { t: "h", text: "Verify the agreement delivered its objectives" },
      { t: "p", text: "Contract closure confirms deliverables were accepted, payments settled, warranties and support documented, assets returned, and lessons captured. It also confirms the procurement achieved its business objective—not merely that the paperwork is complete. A supplier can meet every clause and still fail the outcome if the statement of work was wrong." }
    ],
    keyTerms: [
      { term: "Make-or-buy", def: "The decision to produce internally or acquire from an external supplier." },
      { term: "Fixed-price contract", def: "A contract with a set price, placing cost risk largely on the seller." },
      { term: "Cost-reimbursable contract", def: "A contract paying allowable costs plus a fee, placing cost risk largely on the buyer." },
      { term: "Statement of work (SOW)", def: "The document defining the work, deliverables, standards and schedule for a supplier." }
    ],
    tips: [
      "Match contract type to scope certainty and desired collaboration.",
      "Evaluate total cost and risk, not just bid price.",
      "Document every change through the contract process."
    ],
    traps: [
      "Using fixed price for undefined scope and expecting no disputes.",
      "Selecting on price alone and ignoring capability and risk.",
      "Accepting verbal changes from a supplier without contract amendment."
    ],
    check: {
      q: "A buyer needs an innovative solution for a problem that is not fully understood. Which contract type is most appropriate?",
      options: [
        "Firm fixed price, to transfer risk to the seller.",
        "Time and materials with no cap, to preserve flexibility.",
        "Cost reimbursable or cost plus incentive fee, with clear governance and performance measures.",
        "Fixed price with economic price adjustment."
      ],
      answer: 2,
      why: "When scope is uncertain and innovation is needed, cost-reimbursable or incentive contracts align risk and reward more realistically. Firm fixed price invites inflated pricing or disputes; uncapped T&M invites cost drift."
    }
  });

  L({
    id: "PR6",
    domain: "process",
    task: "PR6",
    order: 17,
    title: "Plan and manage project finance",
    summary: "Estimate and phase cost, separate reserves from budget, track spend against value, and forecast before the variance becomes a crisis.",
    minutes: 26,
    objectives: [
      "Translate scope and schedule into a time-phased budget.",
      "Distinguish contingency, management reserve and cost baseline.",
      "Track financial performance and forecast using earned value."
    ],
    sections: [
      { t: "h", text: "Finance is a projection, not a receipt" },
      { t: "p", text: "A project budget is a forecast of the money needed to deliver the scope over time. It combines cost estimates, the schedule and the funding profile. The cost baseline is the approved time-phased budget excluding management reserve. Management reserve sits outside the baseline for unknown unknowns and requires governance approval to use." },
      { t: "table", headers: ["Layer", "What it covers", "Who controls it"], rows: [
        ["Activity / work package estimate", "Direct cost of planned work", "Project team"],
        ["Contingency reserve", "Known risks with identified responses", "Project manager within tolerance"],
        ["Cost baseline", "Approved budget including contingency", "Change control"],
        ["Management reserve", "Unknown unknowns", "Sponsor / governance"],
        ["Total project budget", "Baseline plus management reserve", "Governance"]
      ]},
      { t: "h", text: "Estimate cost from the work" },
      { t: "p", text: "Use the same estimating family as schedule: analogous for early ranges, parametric for scalable drivers, bottom-up for committed packages, three-point for uncertainty. Include labor, materials, equipment, licenses, travel, training, transition, operations during the project, and cost of quality. Do not forget the cost of delay and the cost of decommissioning." },
      { t: "h", text: "Quantify risk and reserve" },
      { t: "p", text: "Quantify known risks with expected monetary value or a range, then set contingency to cover the aggregate exposure at an agreed confidence level. Simulation can produce a probabilistic range. Management reserve is a judgment about unknown unknowns, not a slush fund. Document the basis of each reserve so it can be defended and released." },
      { t: "formula", text: "EMV = probability × impact", caption: "Sum the EMVs of identified risks to estimate aggregate contingency exposure. A 30% chance of a $50,000 penalty contributes −$15,000." },
      { t: "h", text: "Plan spend tracking" },
      { t: "list", items: [
        "Map cost accounts to WBS or product increments.",
        "Phase spend across the schedule; a flat line hides cash peaks.",
        "Define committed vs actual vs forecast cost.",
        "Set variance thresholds and escalation rules.",
        "Reconcile invoices, purchase orders and accruals.",
        "Review forecast at a fixed cadence, not only when asked."
      ]},
      { t: "h", text: "Use earned value to forecast" },
      { t: "p", text: "Earned value compares planned value (PV), earned value (EV) and actual cost (AC). CV and SV show current variance; CPI and SPI show efficiency; EAC projects the final cost. The formula you choose for EAC depends on whether the current variance is atypical or expected to continue." },
      { t: "table", headers: ["Question", "Metric"], rows: [
        ["Are we ahead or behind on cost?", "CV = EV − AC"],
        ["Are we ahead or behind on schedule?", "SV = EV − PV"],
        ["How efficient is each dollar?", "CPI = EV / AC"],
        ["How efficient is each unit of time?", "SPI = EV / PV"],
        ["What will the final cost be?", "EAC (choose basis)"],
        ["What efficiency is needed to recover?", "TCPI"]
      ]},
      { t: "callout", variant: "tip", title: "Read the pair, not the single number", text: "A project can be under budget and behind schedule (spending slowly), or over budget and ahead (spending fast). CPI and SPI together tell a more honest story. Then ask why before choosing a response." },
      { t: "h", text: "Anticipate future finance challenges" },
      { t: "p", text: "Look forward for cash-flow peaks, currency exposure, inflation on long contracts, funding gates, capitalization rules and benefit timing. A project can be technically on budget and still fail because the organization cannot fund the peak quarter or because benefits arrive after the payback window. Raise these early with finance and governance." },
      { t: "h", text: "Monitor variations and manage reserves" },
      { t: "p", text: "When variance exceeds tolerance, analyze cause, quantify impact and present options: absorb within contingency, reduce scope, extend schedule, request management reserve, or stop. Reserve draws should be logged with rationale. Repeated draws for the same cause indicate the estimate or the plan is wrong, not that the reserve is too small." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a project is over budget because of a known risk that was identified and planned for, the correct action is to use the contingency reserve according to the plan—not to request management reserve or silently cut quality." }
    ],
    keyTerms: [
      { term: "Cost baseline", def: "The approved time-phased budget excluding management reserve." },
      { term: "Contingency reserve", def: "Funds for identified risks with planned responses." },
      { term: "Management reserve", def: "Funds for unknown unknowns, controlled by governance." },
      { term: "EAC", def: "Estimate at completion: the forecast total project cost." }
    ],
    tips: [
      "Phase cost across time; a total without a curve cannot be managed.",
      "State the basis of every forecast and reserve.",
      "Use CPI and SPI together before drawing conclusions."
    ],
    traps: [
      "Treating management reserve as contingency.",
      "Using EAC = BAC/CPI when the variance is a one-time event.",
      "Cutting quality or testing to close a cost gap."
    ],
    check: {
      q: "A known regulatory testing risk was identified and budgeted with a contingency response. It occurs and costs $40,000. What is the correct financial action?",
      options: [
        "Request management reserve because the project is over budget.",
        "Use the contingency reserve according to the risk response plan and update the forecast.",
        "Cut testing scope to absorb the cost.",
        "Ask the supplier to absorb the cost regardless of contract terms."
      ],
      answer: 1,
      why: "The risk was known and funded. Draw on contingency per the plan, update the forecast, and communicate. Management reserve is for unknown unknowns; cutting quality or shifting cost without contractual basis is inappropriate."
    }
  });

  L({
    id: "PR7",
    domain: "process",
    task: "PR7",
    order: 18,
    title: "Plan and optimize quality",
    summary: "Turn requirements into quality standards, build quality in, and use root cause and continuous improvement instead of inspection theater.",
    minutes: 26,
    objectives: [
      "Translate quality requirements into verifiable standards.",
      "Distinguish quality assurance from quality control.",
      "Use cost of quality and root cause analysis to improve."
    ],
    sections: [
      { t: "h", text: "Quality is conformance plus fitness for use" },
      { t: "p", text: "Quality means meeting requirements and being fit for the intended use. Grade is a category of features; low grade is not a defect if it meets the requirement. A product can be high grade and low quality (many features, many defects), or low grade and high quality (few features, reliably delivered)." },
      { t: "table", headers: ["Concept", "Meaning"], rows: [
        ["Quality planning", "Define standards, metrics and acceptance criteria"],
        ["Quality assurance", "Ensure the team uses the right processes; process-focused"],
        ["Quality control", "Inspect and test deliverables; product-focused"],
        ["Verification", "Did we build it according to specification?"],
        ["Validation", "Did we build the right thing for the customer?"],
        ["Prevention", "Designing quality in to avoid defects"],
        ["Inspection", "Finding defects after creation"]
      ]},
      { t: "h", text: "Gather quality requirements" },
      { t: "p", text: "Quality requirements include functional acceptance criteria and nonfunctional attributes: performance, reliability, security, usability, accessibility, maintainability, sustainability and regulatory conformance. Make them measurable. 'User-friendly' is not a requirement; 'a new user completes the task without assistance in under three minutes' is." },
      { t: "h", text: "Plan quality processes and tools" },
      { t: "list", items: [
        "**Prevention:** standards, design reviews, pair programming, training, automation.",
        "**Appraisal:** testing, inspection, audits, peer review.",
        "**Analysis:** root cause, Pareto, control charts, flow analysis.",
        "**Design:** DOE, QFD, FMEA, prototypes, error-proofing.",
        "**Governance:** stage gates, quality audits, acceptance reviews."
      ]},
      { t: "h", text: "Execute the quality plan" },
      { t: "p", text: "Quality assurance is about confidence that the process will produce quality. It includes process audits, retrospective action, coaching and metrics review. Quality control is about verifying outputs. Confusing the two leads to teams that test harder instead of fixing the process that creates defects." },
      { t: "callout", variant: "example", title: "Assurance vs control", text: "A defect escapes to production. Control finds and fixes it. Assurance asks why the review process did not catch it and changes the process so the next defect is caught earlier. Both matter; only assurance prevents recurrence." },
      { t: "h", text: "Ensure regulatory compliance" },
      { t: "p", text: "Identify applicable laws, regulations, standards and contractual quality clauses. Map them to controls, evidence and owners. Build compliance into design and review rather than bolting it on before audit. Track changes in regulation and assess impact through the change process." },
      { t: "h", text: "Manage cost of quality and sustainability" },
      { t: "p", text: "Cost of quality includes prevention, appraisal and failure costs (internal and external). Prevention is usually cheaper than failure, especially external failure where reputation, safety and legal costs compound. Sustainability adds environmental and social quality dimensions: emissions, waste, energy, labor practices and lifecycle impact. Treat them as requirements, not public relations." },
      { t: "formula", text: "CoQ = prevention + appraisal + internal failure + external failure", caption: "Track the mix, not just the total. A rising failure share signals a process problem; a healthy program spends more on prevention and appraisal." },
      { t: "h", text: "Conduct ongoing quality reviews" },
      { t: "list", items: [
        "Define review criteria and independence.",
        "Review both process and product.",
        "Record findings with severity and owner.",
        "Verify corrective actions, not just their creation.",
        "Trend findings over time; repeating the same finding is a system failure."
      ]},
      { t: "h", text: "Implement continuous improvement" },
      { t: "p", text: "Use root cause analysis rather than blame. The five whys, fishbone diagrams and Pareto analysis help locate systemic causes. Then change the system: standards, tooling, training, flow, incentives. Measure the effect. In agile teams, retrospectives are the improvement engine; in predictive projects, quality audits and lessons learned serve a similar role." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a defect is found, the best answer usually includes root cause analysis and prevention of recurrence—not just rework, not just firing the person, and not just adding more inspectors." }
    ],
    keyTerms: [
      { term: "Quality assurance", def: "Process-focused work that builds confidence the right methods are being used." },
      { term: "Quality control", def: "Product-focused inspection and testing to verify requirements." },
      { term: "Cost of quality", def: "Prevention, appraisal and failure costs." },
      { term: "Root cause analysis", def: "Finding and eliminating the underlying reason a problem occurred." }
    ],
    tips: [
      "Make every quality requirement measurable.",
      "Fix the process that produced the defect, not only the defect.",
      "Track the CoQ mix; prevention is cheaper than external failure."
    ],
    traps: [
      "Equating more testing with better quality.",
      "Treating grade and quality as the same thing.",
      "Closing a corrective action without verifying effectiveness."
    ],
    check: {
      q: "The same integration defect appears in three consecutive releases. Each time, the team fixes it and adds a test. What is the best next step?",
      options: [
        "Add more testers to the release team.",
        "Conduct root cause analysis on the process that allows the defect to recur, then change the process and verify the change.",
        "Accept the defect as a known issue and document a workaround.",
        "Delay the next release until the defect disappears."
      ],
      answer: 1,
      why: "Recurrence signals a systemic cause. Root cause analysis and process change address why the defect keeps escaping; more testers treat the symptom, and acceptance normalizes failure."
    }
  });

  L({
    id: "PR8",
    domain: "process",
    task: "PR8",
    order: 19,
    title: "Plan and manage the schedule",
    summary: "Build a schedule that matches the delivery approach, find the critical path, and analyze variation before compressing.",
    minutes: 28,
    objectives: [
      "Create a schedule appropriate to predictive or adaptive delivery.",
      "Identify dependencies, critical path and float.",
      "Analyze schedule variance and choose a response."
    ],
    sections: [
      { t: "h", text: "A schedule is a model of time and dependency" },
      { t: "p", text: "In predictive delivery, the schedule sequences activities with durations, dependencies, resources and calendars. In adaptive delivery, the schedule is a cadence of iterations and releases, with forecasts based on velocity and cycle time. Both answer the same question: when will value be available, and what could delay it?" },
      { t: "table", headers: ["Approach", "Schedule artifact", "Forecast basis"], rows: [
        ["Predictive", "Network diagram, Gantt, milestones", "Durations, dependencies, critical path"],
        ["Adaptive", "Roadmap, release plan, iteration calendar", "Velocity, cycle time, throughput"],
        ["Hybrid", "Stage gates plus iterations", "Milestone dates plus flow metrics"]
      ]},
      { t: "h", text: "Estimate tasks and dependencies" },
      { t: "p", text: "Decompose work to a level you can estimate. Identify mandatory dependencies (hard logic, contract, law), discretionary dependencies (best practice), external dependencies (vendor, regulator) and internal dependencies (team handoff). Add leads and lags only when justified; they hide assumptions." },
      { t: "list", items: [
        "**Finish-to-start:** successor cannot start until predecessor finishes (most common).",
        "**Start-to-start:** successor cannot start until predecessor starts.",
        "**Finish-to-finish:** successor cannot finish until predecessor finishes.",
        "**Start-to-finish:** successor cannot finish until predecessor starts (rare)."
      ]},
      { t: "h", text: "Use benchmarks and historical data" },
      { t: "p", text: "Past projects are the best antidote to optimistic estimating. Use actual durations, defect rates, rework and velocity from comparable work. Adjust for differences in complexity, team, technology and constraints. Record the basis so the estimate can be challenged with evidence rather than opinion." },
      { t: "h", text: "Build the schedule and find the critical path" },
      { t: "p", text: "Perform a forward pass to calculate earliest start and finish, then a backward pass for latest start and finish. Total float is the difference. The critical path is the longest path and has zero or minimum float; any delay there delays the project. Near-critical paths deserve attention because a small slip can make them critical." },
      { t: "formula", text: "Total float = LS − ES = LF − EF", caption: "Critical path activities have zero total float in a standard finish-to-start network. Free float is the slip that does not affect the earliest successor." },
      { t: "callout", variant: "tip", title: "The critical path is not the only risk", text: "A path with two days of float and high variability may be more dangerous than a critical path with stable durations. Combine float with uncertainty, resource concentration and external dependencies." },
      { t: "h", text: "Baseline and execute the schedule" },
      { t: "p", text: "Baseline the approved schedule and use it to measure progress. Track actual starts, finishes, remaining duration and forecast dates. Update the schedule at a defined cadence; do not let it drift into fiction. A schedule that is never updated is a historical artifact, not a management tool." },
      { t: "h", text: "Analyze schedule variation" },
      { t: "list", items: [
        "Is the variance on the critical path or protected by float?",
        "Is it a duration problem, a dependency problem or a resource problem?",
        "Is it a one-time event or a trend?",
        "What is the forecast finish date if the trend continues?",
        "What options exist: resequence, add resources, reduce scope, change approach?"
      ]},
      { t: "h", text: "Compress with eyes open" },
      { t: "table", headers: ["Technique", "How it works", "Cost / risk"], rows: [
        ["Crashing", "Add resources or overtime to critical activities", "Higher cost, burnout, quality risk"],
        ["Fast tracking", "Overlap activities that were sequential", "Rework, coordination risk"],
        ["Re-sequencing", "Change dependency logic where possible", "Feasibility and quality risk"],
        ["Scope reduction", "Deliver less now", "Stakeholder and benefit impact"],
        ["Approach change", "Move work to an incremental model", "Capability and governance change"]
      ]},
      { t: "p", text: "Compression is a trade-off, not a magic trick. Estimate the cost and risk of each option, then choose with the sponsor. Never compress by silently removing testing, review or safety work; that converts a schedule problem into a quality and compliance problem." },
      { t: "h", text: "Coordinate with other projects and operations" },
      { t: "p", text: "Projects share people, environments, vendors and release windows. Coordinate dependencies through a portfolio or program forum, and align release calendars with operations. A project that is internally on time but cannot deploy because of a shared environment is still late." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "When a schedule slips, the first step is to analyze the cause and the critical path—not to announce a new date, demand overtime, or compress blindly. Once the cause is known, present options with trade-offs to governance." }
    ],
    keyTerms: [
      { term: "Critical path", def: "The longest path through the network, determining the shortest project duration." },
      { term: "Total float", def: "Time an activity can slip without delaying the project finish." },
      { term: "Crashing", def: "Adding resources to shorten duration, usually increasing cost." },
      { term: "Fast tracking", def: "Overlapping sequential activities, increasing rework risk." }
    ],
    tips: [
      "Find the critical and near-critical paths before promising a date.",
      "Use historical actuals, not optimistic assumptions.",
      "Present compression options with cost, risk and benefit."
    ],
    traps: [
      "Treating all float as free time to consume.",
      "Crashing a non-critical activity and expecting the date to move.",
      "Cutting testing to recover schedule."
    ],
    check: {
      q: "A project is two weeks late, and the delay is on a path with five days of total float. What is the best interpretation?",
      options: [
        "The project finish date is definitely two weeks late.",
        "The delay consumes float but may not delay the project finish; analyze the network and forecast.",
        "Float can be ignored because all delays matter equally.",
        "Crash every activity to recover the two weeks."
      ],
      answer: 1,
      why: "A delay on a path with float may be absorbed without affecting the project finish. Analyze the network, the remaining float and the forecast before taking action."
    }
  });

  L({
    id: "PR9",
    domain: "process",
    task: "PR9",
    order: 20,
    title: "Evaluate project status",
    summary: "Choose metrics that drive decisions, keep artifacts trustworthy, and communicate status with forecast and asks—not just percentages.",
    minutes: 22,
    objectives: [
      "Select metrics and artifacts that support decisions.",
      "Assess progress against baselines and forecasts.",
      "Communicate status that leads to action."
    ],
    sections: [
      { t: "h", text: "Measurement is a means, not a scoreboard" },
      { t: "p", text: "Status evaluation exists to help people make decisions: continue, change, escalate, stop. A metric that does not change a decision is overhead. A metric that rewards the wrong behavior is worse than none. Choose a small set of leading and lagging measures tied to scope, schedule, cost, quality, risk and value." },
      { t: "table", headers: ["Dimension", "Example metrics"], rows: [
        ["Scope / value", "Accepted increments, benefits realized, adoption"],
        ["Schedule", "Milestone attainment, forecast date, cycle time, velocity"],
        ["Cost", "CPI, EAC, burn rate, committed vs actual"],
        ["Quality", "Defect escape rate, rework, test coverage, CoQ"],
        ["Risk", "Exposure trend, top risks, response effectiveness"],
        ["Flow", "WIP, throughput, lead time, blocked time"]
      ]},
      { t: "h", text: "Identify and tailor artifacts" },
      { t: "p", text: "Artifacts should be as light as the decision requires. A small, stable project may need a one-page status and a risk log. A regulated program may need traceability matrices, audit evidence and formal baselines. Tailor format and rigor, not truthfulness. If an artifact is not used, question why it exists." },
      { t: "list", items: [
        "Charter and business case",
        "Integrated plan and baselines",
        "Risk register and issue log",
        "Decision log",
        "Quality and compliance evidence",
        "Status and exception reports",
        "Benefits and transition plan"
      ]},
      { t: "h", text: "Keep artifacts created, reviewed and current" },
      { t: "p", text: "Assign owners and review cadences. Version control matters: people must know which plan is current. Review does not mean rubber-stamping; it means checking that the artifact reflects reality and supports the decision. Remove or archive obsolete artifacts so they do not become competing sources of truth." },
      { t: "h", text: "Ensure accessibility" },
      { t: "p", text: "An artifact that cannot be found is not a control. Put information where the people who need it can reach it, with appropriate access controls for sensitive data. Use consistent naming, structure and permissions. For distributed teams, make the source of truth explicit and link reports to it." },
      { t: "h", text: "Assess current progress honestly" },
      { t: "p", text: "Progress claims should be evidence-based. '90% done' is meaningless without a definition of done and a measure of remaining work. Use accepted deliverables, tested increments, completed milestones and remaining effort. Beware the 90% plateau: it often signals hidden rework or unclear completion criteria." },
      { t: "callout", variant: "warn", title: "Watermelon reporting", text: "Green on the outside, red on the inside. It happens when teams report activity rather than outcome, fear consequences, or lack a clear definition of done. Create safety for bad news and verify claims with evidence." },
      { t: "h", text: "Measure, analyze and update metrics" },
      { t: "p", text: "Define each metric's formula, data source, owner, frequency and threshold. Reconcile conflicting data (for example, finance's actuals vs the project's accruals) before reporting. When a metric moves, explain why and what it implies. Retire metrics that no longer inform decisions." },
      { t: "h", text: "Communicate status for action" },
      { t: "p", text: "A useful status answers: Where are we against the outcome? What changed since last time? What is the forecast? What are the top risks and issues? What decision or help is needed, and by when? Keep it concise, honest and consistent across audiences." },
      { t: "table", headers: ["Weak status", "Strong status"], rows: [
        ["'85% complete'", "'Feature A accepted; B blocked by vendor API; forecast date +9 days unless we descope C'"],
        ["'Risks: see register'", "'Top risk: data migration quality; 40% probability, 3-week impact; response owner and trigger'"],
        ["'Team is working hard'", "'Velocity stable at 28 points; scope increased 12%; forecast shows a 2-sprint gap'"]
      ]},
      { t: "h", text: "Continually assess artifact effectiveness" },
      { t: "p", text: "Ask at each phase or quarter: Which artifacts did we actually use? Which were stale? Which caused confusion? Which decisions were delayed because information was missing? Then simplify, automate or remove. Artifact management is a product in its own right; it should improve with feedback." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "If a status report shows variance, the best answer is to analyze cause and forecast impact, then communicate options—not to hide the variance, blame the team, or immediately rebaseline." }
    ],
    keyTerms: [
      { term: "Leading metric", def: "A measure that predicts future outcomes, such as WIP or defect trends." },
      { term: "Lagging metric", def: "A measure of results already achieved, such as cost variance." },
      { term: "Definition of Done", def: "The shared criteria that make an increment complete." }
    ],
    tips: [
      "Tie every metric to a decision and an owner.",
      "Report forecast and asks, not just past activity.",
      "Reconcile data sources before publishing status."
    ],
    traps: [
      "Reporting percent complete without a definition of done.",
      "Keeping artifacts because a template says so.",
      "Hiding bad news to protect the status color."
    ],
    check: {
      q: "A status report says the project is 90% complete for the third month in a row. What should the project manager do?",
      options: [
        "Accept it; the remaining work is probably small.",
        "Investigate the definition of done, remaining work and blockers, then report an evidence-based forecast.",
        "Change the status to 95% to show progress.",
        "Stop reporting percent complete and report only cost."
      ],
      answer: 1,
      why: "A stalled percentage usually signals unclear completion criteria, hidden rework or blockers. Evidence-based forecasting is the honest response; adjusting the number or hiding the metric does not help."
    }
  });

  L({
    id: "PR10",
    domain: "process",
    task: "PR10",
    order: 21,
    title: "Manage project closure",
    summary: "Get real acceptance, verify transition readiness, close contracts and finances, and turn experience into organizational capability.",
    minutes: 22,
    objectives: [
      "Obtain stakeholder approval and confirm closure criteria.",
      "Validate operational and organizational readiness.",
      "Close procurement, finance and knowledge activities cleanly."
    ],
    sections: [
      { t: "h", text: "Closure is a transition, not a party" },
      { t: "p", text: "Closing a project means the intended outcome has been accepted, the receiving organization can sustain it, obligations are settled, and knowledge is captured. A launch event is not closure. Closure criteria should be defined early, ideally in the charter and plan, so the finish line is not renegotiated at the end." },
      { t: "table", headers: ["Closure dimension", "Evidence"], rows: [
        ["Scope", "Accepted deliverables and signed acceptance"],
        ["Quality", "Test results, audits, compliance evidence"],
        ["Transition", "Runbooks, training, support model, warranty"],
        ["Procurement", "Contracts closed, final payments, supplier evaluations"],
        ["Finance", "Final costs, reserves released, asset capitalization"],
        ["Knowledge", "Lessons learned, decision record, handover"],
        ["Benefits", "Measurement plan with business owner"]
      ]},
      { t: "h", text: "Obtain stakeholder approval" },
      { t: "p", text: "Acceptance should be informed and explicit. Walk the customer through what was delivered, what was not, and any residual issues. Confirm acceptance criteria were met or document approved exceptions. Avoid pressure to sign before operational readiness; a premature sign-off transfers risk without transferring capability." },
      { t: "h", text: "Determine closure criteria" },
      { t: "list", items: [
        "All deliverables accepted or formally waived.",
        "Critical defects closed; residual defects documented with owners.",
        "Transition completed and verified by the receiving team.",
        "Contracts closed and final invoices reconciled.",
        "Financials reconciled and reserves released.",
        "Resources released or reassigned.",
        "Lessons captured and shared.",
        "Benefits owner and measurement plan confirmed."
      ]},
      { t: "h", text: "Validate transition readiness" },
      { t: "p", text: "Readiness is more than a training session. Can operations monitor the system? Is there a support model with response times? Are permissions and data access in place? Has a dry run or pilot succeeded? Who owns incidents in week one? A transition with no owner becomes a project that never ends." },
      { t: "callout", variant: "example", title: "The missing runbook", text: "A project closed with all features accepted. Two weeks later, the operations team could not restart a failed batch job because the procedure lived in a contractor's notes. The project was technically complete and operationally unfinished. Closure criteria should have required a tested runbook." },
      { t: "h", text: "Conclude procurement and finance" },
      { t: "p", text: "Verify deliverables against contracts, settle final payments, document warranties and support obligations, and complete supplier performance evaluations. Reconcile actual costs, release unused contingency and management reserve, and capitalize assets if required. Confirm there are no open purchase orders or accruals." },
      { t: "h", text: "Capture and transfer knowledge" },
      { t: "p", text: "Hold a final retrospective or lessons-learned session focused on what to repeat and what to change. Capture decisions and their context, not just outcomes. Share with the PMO, communities of practice and future project teams. Update organizational process assets where the lesson is generalizable." },
      { t: "h", text: "Release the team well" },
      { t: "p", text: "Release resources deliberately. Give recognition, complete performance input, and help people transition to their next assignment. Abrupt demobilization damages trust and loses knowledge. For contractors, follow contract exit terms and retrieve access and assets." },
      { t: "h", text: "Handle early closure" },
      { t: "p", text: "Projects can close before delivering the full scope: the business case disappears, funding is cut, or the outcome is no longer valuable. Early closure still requires acceptance of what exists, contract settlement, knowledge capture, and a clear communication to stakeholders. Do not pretend a cancelled project was a success; document the decision and the learning." },
      { t: "callout", variant: "exam", title: "Exam lens", text: "At closure, the best answer favors verified acceptance and transition readiness over speed. If a stakeholder asks to close before readiness is confirmed, the project manager should make the risk explicit and use governance—not simply comply or refuse." }
    ],
    keyTerms: [
      { term: "Transition readiness", def: "Confirmation that the receiving organization can operate and support the deliverable." },
      { term: "Residual risk", def: "Risk that remains after responses, which must be transferred with clear ownership." },
      { term: "Lessons learned", def: "Knowledge captured from the project to improve future work." }
    ],
    tips: [
      "Define closure criteria in the charter, not at the end.",
      "Verify transition by observation, not by training attendance.",
      "Close contracts and finances before releasing the team."
    ],
    traps: [
      "Treating a launch as closure.",
      "Accepting deliverables with no operational owner.",
      "Skipping lessons learned because the next project is urgent."
    ],
    check: {
      q: "All deliverables are accepted, but the operations team has not yet been trained and no support owner is assigned. The sponsor wants to close this week. What should the project manager do?",
      options: [
        "Close the project because acceptance is complete.",
        "Document the readiness gap and residual risk, propose a short transition plan with an owner, and seek governance agreement on closure conditions.",
        "Delay closure indefinitely until operations is fully comfortable.",
        "Transfer the risk to the operations manager without informing the sponsor."
      ],
      answer: 1,
      why: "Acceptance is necessary but not sufficient. Make the readiness gap and residual risk explicit, agree a transition plan and owner, and let governance decide closure conditions. Silent transfer or indefinite delay are both poor."
    }
  });
})();
