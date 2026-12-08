/* Official 2026 ECO structure (PMI, July 2026) + PMBOK 8th edition reference frame. */
window.PMP_META = {
  version: "1.1.0",
  build: "2026.12.07",
  exam: {
    name: "PMP Certification Exam",
    eco: "July 2026 Exam Content Outline",
    questions: 180,
    scored: 170,
    pretest: 10,
    minutes: 240,
    breaks: [60, 120],
    breakMinutes: 10,
    weights: { people: 33, process: 41, business: 26 },
    predictiveShare: 40,
    adaptiveShare: 60
  },
  domains: [
    { id: "start", name: "Start Here", short: "Start", weight: 0, color: "var(--start)", desc: "How the exam works, how to study, and the PMI mindset." },
    { id: "people", name: "People", short: "People", weight: 33, color: "var(--people)", desc: "Leading, engaging, aligning and communicating with the people who make the project work." },
    { id: "process", name: "Process", short: "Process", weight: 41, color: "var(--process)", desc: "Planning and delivering the work: scope, schedule, finance, quality, resources, procurement and closure." },
    { id: "business", name: "Business Environment", short: "Business", weight: 26, color: "var(--business)", desc: "Governance, compliance, change, risk, improvement and the external environment." },
    { id: "cross", name: "Cross-Cutting", short: "Cross", weight: 0, color: "var(--cross)", desc: "Agile, PMBOK 8, formulas, AI, sustainability and exam-day tactics." }
  ],
  tasks: [
    { id: "P1", domain: "people", num: 1, title: "Develop a common vision", enablers: [
      "Help ensure a shared vision with key stakeholders.",
      "Promote the shared vision.",
      "Keep the vision current.",
      "Break down situations to identify the root cause of a misunderstanding of the vision."
    ]},
    { id: "P2", domain: "people", num: 2, title: "Manage conflicts", enablers: [
      "Identify conflict sources.",
      "Analyze the context for the conflict.",
      "Implement an agreed-on resolution strategy.",
      "Communicate conflict management principles with the team and external stakeholders.",
      "Establish an environment that fosters adherence to common ground rules.",
      "Manage and rectify ground rule violations."
    ]},
    { id: "P3", domain: "people", num: 3, title: "Lead the project team", enablers: [
      "Establish expectations at the team level.",
      "Empower the team.",
      "Solve problems.",
      "Represent the voice of the team.",
      "Support the team's varied experiences, skills, and perspectives.",
      "Determine an appropriate leadership style.",
      "Establish clear roles and responsibilities within the team."
    ]},
    { id: "P4", domain: "people", num: 4, title: "Engage stakeholders", enablers: [
      "Identify stakeholders.",
      "Analyze stakeholders.",
      "Analyze and tailor communication to stakeholder needs.",
      "Execute the stakeholder engagement plan.",
      "Optimize alignment among stakeholder needs, expectations, and project objectives.",
      "Build trust and influence stakeholders to accomplish project objectives."
    ]},
    { id: "P5", domain: "people", num: 5, title: "Align stakeholder expectations", enablers: [
      "Categorize stakeholders.",
      "Identify stakeholder expectations.",
      "Facilitate discussions to align expectations.",
      "Organize and act on mentoring opportunities."
    ]},
    { id: "P6", domain: "people", num: 6, title: "Manage stakeholder expectations", enablers: [
      "Identify internal and external customer expectations.",
      "Align and maintain outcomes to internal and external customer expectations.",
      "Monitor internal and external customer satisfaction/expectations and respond as needed."
    ]},
    { id: "P7", domain: "people", num: 7, title: "Help ensure knowledge transfer", enablers: [
      "Identify knowledge critical to the project.",
      "Gather knowledge.",
      "Foster an environment for knowledge transfer."
    ]},
    { id: "P8", domain: "people", num: 8, title: "Plan and manage communication", enablers: [
      "Define a communication strategy.",
      "Promote transparency and collaboration.",
      "Establish a feedback loop.",
      "Understand reporting requirements.",
      "Create reports aligned with sponsors and stakeholder expectations.",
      "Support reporting and governance processes."
    ]},

    { id: "PR1", domain: "process", num: 1, title: "Develop an integrated project management plan and plan delivery", enablers: [
      "Assess project needs, complexity, and magnitude.",
      "Recommend a project management development approach (predictive, adaptive/agile, or hybrid).",
      "Determine critical information requirements (e.g., sustainability).",
      "Recommend a project execution strategy.",
      "Create an integrated project management plan.",
      "Estimate work effort and resource requirements.",
      "Assess consolidated project plans for dependencies, gaps, and continued business value.",
      "Maintain the integrated project management plan.",
      "Collect and analyze data to make informed project decisions."
    ]},
    { id: "PR2", domain: "process", num: 2, title: "Develop and manage project scope", enablers: [
      "Define scope.",
      "Obtain stakeholder agreement on project scope.",
      "Break down scope."
    ]},
    { id: "PR3", domain: "process", num: 3, title: "Help ensure value-based delivery", enablers: [
      "Identify value components with key stakeholders.",
      "Prioritize work based on value and stakeholder feedback.",
      "Assess opportunities to deliver value incrementally.",
      "Examine the business value throughout the project.",
      "Verify a measurement system is in place to track benefits.",
      "Evaluate delivery options to demonstrate value."
    ]},
    { id: "PR4", domain: "process", num: 4, title: "Plan and manage resources", enablers: [
      "Define and plan resources based on requirements.",
      "Manage and optimize resource needs and availability."
    ]},
    { id: "PR5", domain: "process", num: 5, title: "Plan and manage procurement", enablers: [
      "Plan procurement.",
      "Execute a procurement management plan.",
      "Select preferred contract types.",
      "Evaluate vendor performance.",
      "Verify objectives of the procurement agreement are met.",
      "Participate in agreement negotiations.",
      "Determine a negotiation strategy.",
      "Manage suppliers and contracts.",
      "Plan and manage the procurement strategy.",
      "Develop a delivery solution."
    ]},
    { id: "PR6", domain: "process", num: 6, title: "Plan and manage finance", enablers: [
      "Analyze project financial needs.",
      "Quantify risk and contingency financial allocations.",
      "Plan spend tracking throughout the project life cycle.",
      "Plan financial reporting.",
      "Anticipate future finance challenges.",
      "Monitor financial variations and work with the governance process.",
      "Manage financial reserves."
    ]},
    { id: "PR7", domain: "process", num: 7, title: "Plan and optimize quality of products/deliverables", enablers: [
      "Gather quality requirements for project deliverables.",
      "Plan quality processes and tools.",
      "Execute a quality management plan.",
      "Help ensure regulatory compliance.",
      "Manage cost of quality (CoQ) and sustainability.",
      "Conduct ongoing quality reviews.",
      "Implement continuous improvement."
    ]},
    { id: "PR8", domain: "process", num: 8, title: "Plan and manage schedule", enablers: [
      "Prepare a schedule based on the selected development approach.",
      "Coordinate with other projects and operations.",
      "Estimate project tasks (milestones, dependencies, story points).",
      "Utilize benchmarks and historical data.",
      "Create a project schedule.",
      "Baseline a project schedule.",
      "Execute a schedule management plan.",
      "Analyze schedule variation."
    ]},
    { id: "PR9", domain: "process", num: 9, title: "Evaluate project status", enablers: [
      "Develop project metrics, analysis, and reconciliation.",
      "Identify and tailor needed artifacts.",
      "Help ensure artifacts are created, reviewed, updated, and documented.",
      "Help ensure accessibility of artifacts.",
      "Assess current progress.",
      "Measure, analyze, and update project metrics.",
      "Communicate project status.",
      "Continually assess the effectiveness of artifact management."
    ]},
    { id: "PR10", domain: "process", num: 10, title: "Manage project closure", enablers: [
      "Obtain project stakeholder approval of project completion.",
      "Determine criteria to successfully close the project or phase.",
      "Validate readiness for transition (e.g., to operations team or next phase).",
      "Conclude activities to close the project or phase (e.g., final lessons learned, retrospectives, procurement, financials, resources)."
    ]},

    { id: "B1", domain: "business", num: 1, title: "Define and establish project governance", enablers: [
      "Describe and establish the structure, rules, procedures, reporting, ethics, and policies through the use of organizational process assets (OPAs).",
      "Define success metrics.",
      "Outline governance escalation paths and thresholds."
    ]},
    { id: "B2", domain: "business", num: 2, title: "Plan and manage project compliance", enablers: [
      "Confirm project compliance requirements (e.g., security, health and safety, sustainability, regulatory compliance).",
      "Classify compliance categories.",
      "Determine potential threats to compliance.",
      "Use methods to support compliance.",
      "Analyze the consequences of noncompliance.",
      "Determine the necessary approach and action(s) to address compliance needs.",
      "Measure the extent to which the project is in compliance."
    ]},
    { id: "B3", domain: "business", num: 3, title: "Manage and control changes", enablers: [
      "Execute the change control process.",
      "Communicate the status of proposed changes.",
      "Implement approved changes to the project.",
      "Update project documentation to reflect changes."
    ]},
    { id: "B4", domain: "business", num: 4, title: "Remove impediments and manage issues", enablers: [
      "Evaluate the impact of impediments.",
      "Prioritize and highlight impediments.",
      "Determine and apply an intervention strategy to remove/minimize impediments.",
      "Reassess continually to help ensure impediments, obstacles, and blockers for the team are being addressed.",
      "Recognize when a risk becomes an issue.",
      "Collaborate with relevant stakeholders on an approach to resolve the issues."
    ]},
    { id: "B5", domain: "business", num: 5, title: "Plan and manage risk", enablers: [
      "Identify risks.",
      "Analyze risks.",
      "Monitor and control risks.",
      "Develop a risk management plan.",
      "Maintain a risk register (e.g., poor IT security).",
      "Execute a risk management plan (e.g., risk response for security and managing sustainability risks).",
      "Communicate the status of a risk impact on the project."
    ]},
    { id: "B6", domain: "business", num: 6, title: "Continuous improvement", enablers: [
      "Utilize lessons learned.",
      "Help ensure continuous improvement processes are updated.",
      "Update organizational process assets (OPAs)."
    ]},
    { id: "B7", domain: "business", num: 7, title: "Support organizational change", enablers: [
      "Assess organizational culture.",
      "Evaluate the impact of organizational change on the project and determine required actions."
    ]},
    { id: "B8", domain: "business", num: 8, title: "Evaluate external business environment changes", enablers: [
      "Survey changes to the external business environment (e.g., regulations, technology, geopolitical, market).",
      "Assess and prioritize the impact on project scope/backlog based on changes in the external business environment.",
      "Continually review the external business environment for impacts on project scope/backlog."
    ]}
  ],
  principles: [
    { name: "Adopt a holistic view", desc: "See the project as part of a wider system of strategy, operations, stakeholders and value." },
    { name: "Focus on value", desc: "Prioritize outcomes and benefits over output and activity." },
    { name: "Embed quality into processes and deliverables", desc: "Build quality in rather than inspecting it at the end." },
    { name: "Be an accountable leader", desc: "Own decisions, ethics, transparency and results." },
    { name: "Integrate sustainability", desc: "Consider environmental, social and economic impacts across the life cycle." },
    { name: "Build an empowered culture", desc: "Create the conditions for teams to self-organize, learn and perform." }
  ],
  performanceDomains: [
    { name: "Governance", desc: "Oversight, decision rights, compliance, integration and alignment with strategy." },
    { name: "Scope", desc: "Requirements, boundaries, breakdown, validation and control of what is delivered." },
    { name: "Schedule", desc: "Sequencing, estimating, baselining and controlling the timeline." },
    { name: "Finance", desc: "Estimating, budgeting, funding, reserves and financial performance." },
    { name: "Stakeholders", desc: "Identification, engagement, communication and expectation management." },
    { name: "Resources", desc: "People, materials, equipment and facilities needed to deliver." },
    { name: "Risk", desc: "Identifying, analyzing, responding to and monitoring uncertainty." }
  ],
  focusAreas: ["Initiating", "Planning", "Executing", "Monitoring & Controlling", "Closing"],
  processMap: [
    { domain: "Governance", focus: "Initiating", name: "Initiate project or phase" },
    { domain: "Governance", focus: "Planning", name: "Integrate and align project plans" },
    { domain: "Governance", focus: "Planning", name: "Plan sourcing strategy" },
    { domain: "Governance", focus: "Executing", name: "Manage project execution" },
    { domain: "Governance", focus: "Executing", name: "Manage quality assurance" },
    { domain: "Governance", focus: "Executing", name: "Manage project knowledge" },
    { domain: "Governance", focus: "Monitoring & Controlling", name: "Monitor and control project performance" },
    { domain: "Governance", focus: "Monitoring & Controlling", name: "Assess and implement changes" },
    { domain: "Governance", focus: "Closing", name: "Close project or phase" },
    { domain: "Scope", focus: "Planning", name: "Plan scope management" },
    { domain: "Scope", focus: "Planning", name: "Elicit and analyze requirements" },
    { domain: "Scope", focus: "Planning", name: "Define scope" },
    { domain: "Scope", focus: "Planning", name: "Develop scope structure" },
    { domain: "Scope", focus: "Monitoring & Controlling", name: "Monitor and control scope" },
    { domain: "Scope", focus: "Monitoring & Controlling", name: "Validate scope" },
    { domain: "Schedule", focus: "Planning", name: "Plan schedule management" },
    { domain: "Schedule", focus: "Planning", name: "Develop schedule" },
    { domain: "Schedule", focus: "Monitoring & Controlling", name: "Monitor and control schedule" },
    { domain: "Finance", focus: "Planning", name: "Plan financial management" },
    { domain: "Finance", focus: "Planning", name: "Estimate costs" },
    { domain: "Finance", focus: "Planning", name: "Develop budget" },
    { domain: "Finance", focus: "Monitoring & Controlling", name: "Monitor and control finances" },
    { domain: "Stakeholders", focus: "Initiating", name: "Identify stakeholders" },
    { domain: "Stakeholders", focus: "Planning", name: "Plan stakeholder engagement" },
    { domain: "Stakeholders", focus: "Planning", name: "Plan communications management" },
    { domain: "Stakeholders", focus: "Executing", name: "Manage stakeholder engagement" },
    { domain: "Stakeholders", focus: "Executing", name: "Manage communications" },
    { domain: "Stakeholders", focus: "Monitoring & Controlling", name: "Monitor stakeholder engagement" },
    { domain: "Stakeholders", focus: "Monitoring & Controlling", name: "Monitor communications" },
    { domain: "Resources", focus: "Planning", name: "Plan resource management" },
    { domain: "Resources", focus: "Planning", name: "Estimate resources" },
    { domain: "Resources", focus: "Executing", name: "Acquire resources" },
    { domain: "Resources", focus: "Executing", name: "Lead the team" },
    { domain: "Resources", focus: "Monitoring & Controlling", name: "Monitor and control resourcing" },
    { domain: "Risk", focus: "Planning", name: "Plan risk management" },
    { domain: "Risk", focus: "Planning", name: "Identify risks" },
    { domain: "Risk", focus: "Planning", name: "Perform risk analysis" },
    { domain: "Risk", focus: "Planning", name: "Plan risk responses" },
    { domain: "Risk", focus: "Executing", name: "Implement risk responses" },
    { domain: "Risk", focus: "Monitoring & Controlling", name: "Monitor risks" }
  ]
};
