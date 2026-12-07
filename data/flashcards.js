/* Flashcard deck: 300 cards across the three scored domains. */
(function () {
  "use strict";

  /* ================= PEOPLE — 80 ================= */

  /* P1 — 10 */
  F("people","P1","What is a project vision?","A concise picture of the future state the project exists to create, including who benefits and why it matters.",["vision"]);
  F("people","P1","How do you test whether a vision is useful?","Ask two stakeholders to make a trade-off using it. If they reach opposite conclusions, it is not yet a vision.",["vision"]);
  F("people","P1","What is a product goal?","The longer-term objective the product backlog works toward; it translates the vision into product direction.",["vision","agile"]);
  F("people","P1","Name the alignment layers from vision to daily work.","Vision → mission/objectives → product goal → iteration goal → daily work.",["vision","alignment"]);
  F("people","P1","Why co-create the vision with stakeholders?","Involvement builds ownership, improves quality and surfaces conflicting assumptions before they harden.",["vision"]);
  F("people","P1","How should a leader promote a vision?","Repeat it in different forms and connect it to real prioritization decisions, not just announcements.",["vision","communication"]);
  F("people","P1","When should a vision change?","When the business problem, target customer or strategy changes—not merely when a deliverable slips.",["vision","change"]);
  F("people","P1","What are common root causes of vision misunderstanding?","Missing information, ambiguous language, misaligned incentives, excluded stakeholders or historical conflict.",["vision","root cause"]);
  F("people","P1","What should you check before blaming communication for misalignment?","Whether incentives, decision rights or exclusion are rewarding a different outcome.",["vision","incentives"]);
  F("people","P1","Exam rule for vision scenarios.","If stakeholders understand the direction differently, facilitate shared understanding before escalating or replanning.",["vision","exam"]);

  /* P2 — 10 */
  F("people","P2","Is all conflict dysfunctional?","No. Task conflict about ideas can improve decisions; relationship conflict about people erodes trust.",["conflict"]);
  F("people","P2","Distinguish task, process and relationship conflict.","Task = goals or technical approach; process = how work is done or who decides; relationship = personal friction or values.",["conflict"]);
  F("people","P2","What is the difference between a position and an interest?","A position is a stated demand; an interest is the underlying need, which can often be satisfied another way.",["conflict","negotiation"]);
  F("people","P2","Name the five conflict modes.","Collaborating, compromising, accommodating, competing, avoiding.",["conflict"]);
  F("people","P2","When is collaborating appropriate?","When the issue is important, there is time to explore, and the relationship matters.",["conflict"]);
  F("people","P2","When is competing appropriate?","In safety, compliance or urgent decisions where you have authority and delay is unacceptable.",["conflict"]);
  F("people","P2","When is avoiding appropriate?","When the issue is trivial, emotions are hot, or more information is needed—not as a permanent default.",["conflict"]);
  F("people","P2","What are ground rules?","Explicit team norms for behavior, communication, meetings and decision-making, created with the team.",["conflict","team"]);
  F("people","P2","How should a ground-rule violation be handled?","Promptly, privately and proportionately; describe the behavior and impact, listen, and apply consequences consistently.",["conflict","team"]);
  F("people","P2","Exam rule for conflict scenarios.","If the project manager has not spoken with the parties, the first step is usually to understand the conflict—not reassign, escalate or discipline.",["conflict","exam"]);

  /* P3 — 10 */
  F("people","P3","What is a team charter?","A document defining the team's purpose, roles, norms and working agreements.",["team","leadership"]);
  F("people","P3","Define empowerment in a project.","Giving the team authority to decide how to do its work within agreed boundaries for scope, budget, quality and risk.",["leadership","empowerment"]);
  F("people","P3","What is the difference between empowerment and abdication?","Empowerment sets boundaries and support; abdication removes oversight and accountability.",["leadership"]);
  F("people","P3","What is situational leadership?","Adapting the amount of direction and support to the team's competence and commitment for a specific task.",["leadership"]);
  F("people","P3","In a RACI matrix, what does accountable mean?","The single person who owns the outcome and has final decision authority for the work.",["team","raci"]);
  F("people","P3","Define servant leadership.","Leading by removing obstacles, developing people and creating conditions for the team to succeed.",["leadership"]);
  F("people","P3","Why is psychological safety important?","People report risks, mistakes and bad news early, which enables learning and prevents surprises.",["team","safety"]);
  F("people","P3","What are the Tuckman stages?","Forming, storming, norming, performing, adjourning.",["team"]);
  F("people","P3","Why should decision rights be explicit?","Ambiguity about who decides causes delay, conflict and rework. Clear rights let the team move.",["team","governance"]);
  F("people","P3","Exam rule for leadership scenarios.","Clarify roles and expectations before doing the work for the team; delegate with boundaries when the team is capable.",["leadership","exam"]);

  /* P4 — 10 */
  F("people","P4","Who is a stakeholder?","Anyone who can affect, be affected by, or perceive themselves affected by the project.",["stakeholders"]);
  F("people","P4","What belongs in a stakeholder register?","Stakeholder identity, role, influence, interest, impact, attitude, engagement level and engagement approach.",["stakeholders"]);
  F("people","P4","How do power and interest guide engagement?","High power/high interest: manage closely; high power/low interest: keep satisfied; low power/high interest: keep informed; low/low: monitor.",["stakeholders"]);
  F("people","P4","Name the five engagement levels.","Unaware, resistant, neutral, supportive, leading.",["stakeholders"]);
  F("people","P4","What does tailoring communication mean?","Choosing channel, format, detail and timing to fit a stakeholder's decisions and needs while keeping facts consistent.",["communication","stakeholders"]);
  F("people","P4","How is trust built with stakeholders?","Consistency, delivered commitments, honesty, early bad news and respect for expertise.",["trust"]);
  F("people","P4","What is the first step with a resistant stakeholder?","Meet to understand their concerns and interests before escalating or campaigning.",["stakeholders","resistance"]);
  F("people","P4","What is influence without authority?","Affecting decisions through credibility, evidence, relationships and alignment—not formal power.",["influence"]);
  F("people","P4","Why revisit stakeholder analysis?","Stakeholders, influence and attitudes change as the project becomes visible and the organization changes.",["stakeholders"]);
  F("people","P4","Exam rule for stakeholder scenarios.","Diagnose and engage before escalating. A distribution list is not engagement.",["stakeholders","exam"]);

  /* P5 — 10 */
  F("people","P5","Distinguish an expectation from a requirement.","An expectation is a belief about what will happen; a requirement is a documented condition the deliverable must meet.",["expectations"]);
  F("people","P5","Name common stakeholder categories.","Decision makers, influencers, contributors, recipients, gatekeepers, affected bystanders.",["stakeholders"]);
  F("people","P5","Which question best surfaces unspoken expectations?","What would make this project a failure for you?",["expectations"]);
  F("people","P5","What is a forced-choice trade-off?","Making the constraint explicit so stakeholders choose which outcome matters most instead of demanding everything.",["expectations","tradeoff"]);
  F("people","P5","Define alignment.","Shared agreement on objectives, priorities, trade-off rules and decision rights—not consensus on everything.",["alignment"]);
  F("people","P5","When is mentoring appropriate?","When someone needs to develop capability over time, with goals, structure and protected time.",["mentoring"]);
  F("people","P5","Why keep a decision record?","It captures what was decided, why, who owns it and when to revisit, preventing relitigation.",["decision","knowledge"]);
  F("people","P5","What should happen when a new stakeholder joins mid-project?","Onboard them to objectives and decisions, surface their expectations and assess gaps.",["stakeholders","alignment"]);
  F("people","P5","What makes a success measure usable?","A baseline, target, measurement method, owner and review cadence.",["benefits","metrics"]);
  F("people","P5","Exam rule for expectation scenarios.","Make trade-offs explicit and facilitate agreement; do not overpromise or silently choose one stakeholder's definition.",["expectations","exam"]);

  /* P6 — 10 */
  F("people","P6","Who is an internal customer?","A person or team inside the organization that uses, operates, supports or depends on the project output.",["customers"]);
  F("people","P6","Distinguish leading and lagging customer indicators.","Leading: support tickets, adoption trends, abandoned sessions. Lagging: survey scores, renewals, revenue.",["customers","metrics"]);
  F("people","P6","What is adoption?","The degree to which intended users actually use the delivered product in their work.",["customers","change"]);
  F("people","P6","Distinguish verification and validation for customers.","Verification = built to specification; validation = meets the customer's actual need.",["quality","customers"]);
  F("people","P6","What should be agreed for post-launch support?","Service levels, support ownership, escalation path, response times and measurement.",["customers","operations"]);
  F("people","P6","What does customer silence usually mean?","A risk that expectations are not being validated—not automatic satisfaction.",["customers"]);
  F("people","P6","How should you respond to customer dissatisfaction?","Listen, acknowledge impact, gather facts, explain options, commit to follow-up and fix the root cause.",["customers"]);
  F("people","P6","What makes customer success measurable?","A baseline, target, measurement method and owner, agreed before or during planning.",["customers","benefits"]);
  F("people","P6","What should happen when a customer's business model changes?","Assess impact on scope, benefits and delivery, then use governance to decide the response.",["customers","change"]);
  F("people","P6","Exam rule for customer scenarios.","Diagnose the gap between expectation and outcome before defending scope or adding features.",["customers","exam"]);

  /* P7 — 10 */
  F("people","P7","What is tacit knowledge?","Knowledge that is hard to write down: judgment, intuition, relationships and pattern recognition.",["knowledge"]);
  F("people","P7","What is explicit knowledge?","Knowledge that can be codified in documents, procedures, models or test results.",["knowledge"]);
  F("people","P7","Why are decision records valuable?","They capture the decision, context, alternatives and revisit conditions—what future teams actually need.",["knowledge","decision"]);
  F("people","P7","What is a community of practice?","A group that shares expertise and learns together across projects or functions.",["knowledge"]);
  F("people","P7","How does psychological safety support knowledge transfer?","People admit uncertainty and share near misses without fear, so knowledge surfaces early.",["knowledge","safety"]);
  F("people","P7","How do you verify a handover?","Have the receiver perform the work and demonstrate understanding, not just receive documents.",["knowledge","transition"]);
  F("people","P7","What is the knowledge half-life problem?","Project knowledge decays or leaves with people; transfer must be continuous, not a closure task.",["knowledge"]);
  F("people","P7","When should lessons be captured?","Continuously at milestones, incidents, releases and retrospectives—not only at closure.",["knowledge","lessons"]);
  F("people","P7","Why do incentives matter for knowledge sharing?","If only delivery is rewarded, documentation, mentoring and cross-training get deferred.",["knowledge","incentives"]);
  F("people","P7","Exam rule for knowledge scenarios.","Plan transfer with a receiver, method and verification before an expert leaves; do not rely on last-minute documents.",["knowledge","exam"]);

  /* P8 — 10 */
  F("people","P8","What is the communication channels formula?","n(n − 1) / 2, where n is the number of stakeholders.",["communication","formula"]);
  F("people","P8","What does a communication management plan define?","Who needs what information, why, when, in what format, through which channel, with what feedback and owner.",["communication"]);
  F("people","P8","What makes a feedback loop complete?","A message is sent, the receiver confirms understanding, and the sender acts on the response.",["communication"]);
  F("people","P8","What is an information radiator?","A visible, easily accessible display of project information, such as a team board or dashboard.",["communication","agile"]);
  F("people","P8","Why tailor reports by audience?","Different stakeholders make different decisions and need different detail, format and cadence.",["communication","reporting"]);
  F("people","P8","What does transparency require?","Truth is findable without hunting, bad news arrives early, and facts, assumptions and opinions are distinguished.",["communication","transparency"]);
  F("people","P8","Why keep a decision log?","It records decisions and rationale, closes the communication loop and prevents divergent interpretations.",["communication","decision"]);
  F("people","P8","What should a reporting requirement specify?","Content, frequency, format, distribution, retention and the decision the report supports.",["communication","reporting"]);
  F("people","P8","How should distributed teams communicate?","Use explicit working agreements, asynchronous norms and purposeful overlapping synchronous time.",["communication","virtual"]);
  F("people","P8","Exam rule for communication scenarios.","Review stakeholder needs and tailor communication; do not confuse more messages with better communication.",["communication","exam"]);

  /* ================= PROCESS — 120 ================= */

  /* PR1 — 12 */
  F("process","PR1","What is an integrated project management plan?","The unified plan linking scope, schedule, cost, quality, resources, risk, procurement, stakeholders and communication to objectives.",["planning"]);
  F("process","PR1","What factors shape the delivery approach?","Magnitude, complexity, uncertainty, urgency, risk, capability and governance context.",["approach"]);
  F("process","PR1","When does predictive delivery fit best?","When requirements are stable, well understood and control or compliance is critical.",["approach","predictive"]);
  F("process","PR1","When does adaptive delivery fit best?","When requirements are emergent, feedback is available and early value or learning matters.",["approach","agile"]);
  F("process","PR1","What is analogous estimating?","Estimating from a similar past project. Fast but less accurate; useful early.",["estimate"]);
  F("process","PR1","What is parametric estimating?","Estimating using a statistical relationship between variables, such as cost per square meter.",["estimate"]);
  F("process","PR1","What is bottom-up estimating?","Estimating detailed work packages and rolling them up. Accurate but slow; fits committed scope.",["estimate"]);
  F("process","PR1","What is the PERT expected duration formula?","TE = (O + 4M + P) / 6.",["estimate","formula"]);
  F("process","PR1","Distinguish contingency and management reserve.","Contingency covers identified risks and sits in the baseline; management reserve covers unknown unknowns and sits outside it.",["risk","finance"]);
  F("process","PR1","What is a critical information requirement?","Information the project must have to make safe, valuable decisions, such as a regulatory threshold.",["planning"]);
  F("process","PR1","What is rolling wave planning?","Planning near-term work in detail while later work remains at a higher level.",["planning","agile"]);
  F("process","PR1","When is re-baselining appropriate?","When a permanent, approved change makes the old baseline invalid; it is a governance decision, not a quiet edit.",["planning","change"]);

  /* PR2 — 12 */
  F("process","PR2","What belongs in a scope statement?","Objectives, deliverables, acceptance criteria, exclusions, assumptions and constraints.",["scope"]);
  F("process","PR2","Distinguish product scope and project scope.","Product scope = features and functions; project scope = the work required to deliver them.",["scope"]);
  F("process","PR2","Why are exclusions important?","They define what is not included and prevent silent scope expansion.",["scope"]);
  F("process","PR2","Distinguish functional and nonfunctional requirements.","Functional = what it does; nonfunctional = how well it does it (performance, security, usability, availability).",["requirements"]);
  F("process","PR2","What is a WBS?","A deliverable-oriented hierarchical decomposition of project scope.",["scope","wbs"]);
  F("process","PR2","What is a WBS dictionary?","A description of each WBS component's scope, deliverables, acceptance criteria, owner and assumptions.",["scope","wbs"]);
  F("process","PR2","What is a work package?","The lowest WBS level at which work can be estimated, assigned and controlled.",["scope","wbs"]);
  F("process","PR2","How are scope items represented in agile?","As epics, user stories and tasks in an ordered backlog, with acceptance criteria.",["scope","agile"]);
  F("process","PR2","What is gold plating?","Adding unrequested features that create cost, quality and scope risk.",["scope"]);
  F("process","PR2","What is scope creep?","Uncontrolled expansion of scope through small, unmanaged additions.",["scope","change"]);
  F("process","PR2","Distinguish validation and verification.","Validation = meets the customer's need; verification = conforms to specified requirements.",["scope","quality"]);
  F("process","PR2","What should happen when a new scope request arrives?","Assess value and impact, then route it through change control rather than accepting or rejecting immediately.",["scope","change"]);

  /* PR3 — 12 */
  F("process","PR3","Distinguish output from value.","Output is what is produced; value is the benefit or outcome stakeholders realize.",["value"]);
  F("process","PR3","What is an MVP?","The smallest product slice that delivers a coherent, testable outcome.",["value","agile"]);
  F("process","PR3","What is cost of delay?","The economic impact of delaying a unit of value for a period.",["value","formula"]);
  F("process","PR3","What is WSJF?","Weighted shortest job first: cost of delay divided by job size. Higher scores prioritize earlier.",["value","agile"]);
  F("process","PR3","What does MoSCoW stand for?","Must have, should have, could have, will not have this time.",["value","requirements"]);
  F("process","PR3","What does the Kano model distinguish?","Must-be needs, performance needs and delighter needs.",["value","requirements"]);
  F("process","PR3","What belongs in a benefits register?","Benefit, baseline, target, metric, data source, owner, timing and review cadence.",["benefits"]);
  F("process","PR3","Why does every benefit need a business owner?","Benefits are realized after the project; without an owner, measurement and realization usually lapse.",["benefits"]);
  F("process","PR3","How should increments be sliced?","By end-to-end user journey or business outcome, not by technical layer.",["value","agile"]);
  F("process","PR3","What is value stream mapping?","Visualizing the steps and delays that create and deliver value to find waste and improve flow.",["value","improvement"]);
  F("process","PR3","What is negative value?","Cost, risk or harm created by a change, which must be weighed against positive benefits.",["value","risk"]);
  F("process","PR3","When should the business case be rechecked?","At phase gates, major releases and external changes; a project that no longer justifies its cost should be challenged.",["value","business"]);

  /* PR4 — 12 */
  F("process","PR4","What should resource planning match?","Demand to capacity, capability, timing and location—not just headcount.",["resources"]);
  F("process","PR4","Why build a resource calendar?","It reflects holidays, part-time allocation, shifts and other commitments so availability is realistic.",["resources"]);
  F("process","PR4","In RACI, distinguish responsible and accountable.","Responsible does the work; accountable owns the outcome and should be singular.",["resources","raci"]);
  F("process","PR4","What is resource leveling?","Adjusting dates to resolve over-allocation, often extending the schedule.",["resources","schedule"]);
  F("process","PR4","What is resource smoothing?","Adjusting resource demand within float without extending the critical path.",["resources","schedule"]);
  F("process","PR4","Why is 100% utilization risky?","It leaves no capacity for collaboration, review, unplanned work or learning and creates queues.",["resources","flow"]);
  F("process","PR4","How should a project acquire resources?","Through internal assignment, hiring, contracting or partnering, with explicit negotiation for availability and skills.",["resources"]);
  F("process","PR4","How should a project develop the team?","Onboarding, training, mentoring, pairing, stretch assignments and communities of practice.",["resources","development"]);
  F("process","PR4","What drives knowledge-worker retention?","Clear expectations, growth, fair recognition, sustainable workload and removed blockers.",["resources","retention"]);
  F("process","PR4","What are signs of burnout?","Long hours, declining quality, cynicism and disengagement. Address workload and systemic pressure early.",["resources","burnout"]);
  F("process","PR4","How should shared scarce resources be managed?","Coordinate priorities across projects with the resource manager and PMO using portfolio criteria.",["resources","portfolio"]);
  F("process","PR4","Why release resources deliberately?","Recognition, performance input and transition support protect trust and knowledge.",["resources","closure"]);

  /* PR5 — 12 */
  F("process","PR5","What is a make-or-buy decision?","The choice to produce internally or acquire from an external supplier based on capability, cost, risk and strategy.",["procurement"]);
  F("process","PR5","When is fixed price appropriate?","When scope is well defined and stable, placing cost risk largely on the seller.",["procurement","contract"]);
  F("process","PR5","When is cost reimbursable appropriate?","When scope is uncertain or exploratory, placing cost risk largely on the buyer.",["procurement","contract"]);
  F("process","PR5","What risk does T&M place on the buyer?","The risk that the work takes more hours or longer than expected.",["procurement","contract"]);
  F("process","PR5","What is FPIF?","Fixed price incentive fee: a fixed-price contract with shared savings or overruns within a band.",["procurement","contract"]);
  F("process","PR5","What is the PTA formula?","PTA = (ceiling price − target price) / buyer share + target cost.",["procurement","formula"]);
  F("process","PR5","What is a bidder conference?","A meeting where all prospective sellers receive the same information and can ask questions.",["procurement"]);
  F("process","PR5","What is weighted scoring?","Evaluating proposals against multiple weighted criteria such as quality, capability, price and risk.",["procurement","analysis"]);
  F("process","PR5","What should a statement of work include?","Deliverables, standards, schedule, acceptance criteria, responsibilities and assumptions.",["procurement"]);
  F("process","PR5","Why do claims often originate at signature?","Ambiguous scope, unrealistic schedules or unclear acceptance criteria create disputes later.",["procurement","claims"]);
  F("process","PR5","How should contract changes be handled?","Through the contract change control procedure, documented and reflected in the agreement.",["procurement","change"]);
  F("process","PR5","What belongs to procurement closure?","Deliverable acceptance, final payments, warranties, supplier evaluation and records.",["procurement","closure"]);

  /* PR6 — 12 */
  F("process","PR6","What is the cost baseline?","The approved time-phased budget excluding management reserve, used to measure performance.",["finance","evm"]);
  F("process","PR6","What is contingency reserve?","Funds for identified risks with planned responses, controlled within project tolerance.",["finance","risk"]);
  F("process","PR6","What is management reserve?","Funds for unknown unknowns, controlled by governance outside the cost baseline.",["finance","risk"]);
  F("process","PR6","What is EMV?","Expected monetary value = probability × impact; sum EMVs to estimate aggregate exposure.",["finance","risk","formula"]);
  F("process","PR6","Define PV, EV and AC.","PV = budget for work scheduled; EV = budget for work completed; AC = actual cost of work completed.",["evm"]);
  F("process","PR6","What do CV and SV mean?","CV = EV − AC (positive under budget); SV = EV − PV (positive ahead of schedule).",["evm","formula"]);
  F("process","PR6","What do CPI and SPI mean?","CPI = EV / AC (cost efficiency); SPI = EV / PV (schedule efficiency). Above 1 is favorable.",["evm","formula"]);
  F("process","PR6","When use EAC = BAC / CPI?","When current cost efficiency is expected to continue.",["evm","formula"]);
  F("process","PR6","When use EAC = AC + (BAC − EV)?","When the current variance is atypical and remaining work will proceed at plan.",["evm","formula"]);
  F("process","PR6","What are ETC and VAC?","ETC = EAC − AC (remaining cost); VAC = BAC − EAC (expected final under- or overrun).",["evm","formula"]);
  F("process","PR6","What is TCPI?","The efficiency required on remaining work to meet a cost target: (BAC − EV) / (BAC − AC).",["evm","formula"]);
  F("process","PR6","What should happen when variance exceeds tolerance?","Analyze cause, quantify impact and escalate with options through governance.",["finance","variance"]);

  /* PR7 — 12 */
  F("process","PR7","Distinguish grade and quality.","Grade is a category of features; quality is conformance and fitness for use. Low grade can still be high quality.",["quality"]);
  F("process","PR7","Distinguish quality assurance and quality control.","Assurance is process-focused; control is product-focused inspection and testing.",["quality"]);
  F("process","PR7","What is cost of quality?","Prevention + appraisal + internal failure + external failure costs.",["quality","formula"]);
  F("process","PR7","Why is prevention usually cheaper than failure?","External failures add reputation, safety, legal and remediation costs that prevention avoids.",["quality"]);
  F("process","PR7","What is root cause analysis?","Finding and eliminating the underlying reason a problem occurred, not just its symptom.",["quality","improvement"]);
  F("process","PR7","What is a Pareto chart?","A frequency bar chart ordered from largest to smallest, highlighting the vital few causes.",["quality"]);
  F("process","PR7","What is a control chart?","A run chart with statistical limits used to distinguish common-cause from special-cause variation.",["quality"]);
  F("process","PR7","What is design of experiments?","A statistical method for testing how multiple factors and interactions affect an outcome.",["quality"]);
  F("process","PR7","What is the purpose of a quality audit?","To independently verify that processes and standards are being followed and to identify improvements.",["quality","audit"]);
  F("process","PR7","How should sustainability be treated in quality?","As a requirement with measurable criteria, data sources and verification.",["quality","sustainability"]);
  F("process","PR7","What is continuous improvement?","Ongoing, incremental improvement of products, processes and systems, often through retrospectives and lessons.",["quality","improvement"]);
  F("process","PR7","What should happen when a corrective action is closed?","Verify its effectiveness; recurrence means the cause was not addressed.",["quality","improvement"]);

  /* PR8 — 12 */
  F("process","PR8","Name the four dependency types.","Finish-to-start, start-to-start, finish-to-finish, start-to-finish.",["schedule"]);
  F("process","PR8","What is a mandatory dependency?","A dependency required by contract, law or physical reality; also called hard logic.",["schedule"]);
  F("process","PR8","What is the critical path?","The longest path through the network, which determines the shortest project duration.",["schedule"]);
  F("process","PR8","What is total float?","The time an activity can slip without delaying the project finish: LS − ES or LF − EF.",["schedule","formula"]);
  F("process","PR8","What is free float?","The time an activity can slip without delaying its earliest successor: ES(successor) − EF(activity).",["schedule","formula"]);
  F("process","PR8","What does a forward pass calculate?","Earliest start and earliest finish for each activity.",["schedule"]);
  F("process","PR8","What does a backward pass calculate?","Latest start and latest finish, which determine float.",["schedule"]);
  F("process","PR8","What is crashing?","Adding resources or overtime to critical activities to shorten duration, usually increasing cost.",["schedule"]);
  F("process","PR8","What is fast tracking?","Overlapping sequential activities, which can increase rework and coordination risk.",["schedule"]);
  F("process","PR8","What is velocity?","The amount of work a team completes per iteration, used for forecasting—not as a productivity score.",["agile","metrics"]);
  F("process","PR8","Distinguish cycle time and lead time.","Cycle time = start to finish; lead time = request to delivery.",["agile","metrics"]);
  F("process","PR8","What is Monte Carlo simulation?","Repeated random sampling of uncertain inputs to produce a range of schedule or cost outcomes.",["schedule","risk"]);

  /* PR9 — 12 */
  F("process","PR9","What is a leading metric?","A measure that predicts future outcomes, such as WIP, blocked time or defect trends.",["metrics"]);
  F("process","PR9","What is a lagging metric?","A measure of results already achieved, such as cost variance or realized benefits.",["metrics"]);
  F("process","PR9","What should a metric definition include?","Formula, data source, owner, frequency, threshold and the decision it supports.",["metrics"]);
  F("process","PR9","What makes an artifact effective?","It is current, accessible, owned, used and supports decisions—not merely stored.",["artifacts"]);
  F("process","PR9","What is a definition of done?","The shared quality criteria every increment must meet before it is considered complete.",["quality","agile"]);
  F("process","PR9","What is watermelon reporting?","Status that appears green externally but is red internally, often due to fear or unclear completion criteria.",["reporting"]);
  F("process","PR9","What does a stalled 90% complete usually signal?","Unclear completion criteria, hidden rework or blockers; investigate and forecast from evidence.",["reporting"]);
  F("process","PR9","Why reconcile data sources before reporting?","Finance, accruals and project systems can disagree; unexplained gaps destroy credibility and decisions.",["reporting"]);
  F("process","PR9","What should a strong status report answer?","Where are we against the outcome, what changed, what is the forecast, what are the risks and what decision is needed?",["reporting"]);
  F("process","PR9","What does a burn-up chart show?","Completed work against total scope over time, making scope growth visible.",["agile","metrics"]);
  F("process","PR9","What does a cumulative flow diagram show?","Work in each state over time; widening bands reveal queues and bottlenecks.",["agile","metrics"]);
  F("process","PR9","When should a metric be retired?","When it no longer informs a decision or rewards the wrong behavior.",["metrics"]);

  /* PR10 — 12 */
  F("process","PR10","When should closure criteria be defined?","Early, ideally in the charter and plan, so the finish line is not renegotiated at the end.",["closure"]);
  F("process","PR10","What does informed acceptance require?","Walking the customer through what was delivered, what was not, and any residual issues.",["closure"]);
  F("process","PR10","What is transition readiness?","Confirmation that the receiving organization can operate, support and sustain the deliverable.",["closure","transition"]);
  F("process","PR10","How is transition readiness verified?","By observing the receiving team perform the work and confirming support ownership, not by attendance.",["closure","transition"]);
  F("process","PR10","What is residual risk?","Risk remaining after responses; it must be documented and assigned an owner at closure.",["risk","closure"]);
  F("process","PR10","What belongs to financial closure?","Final costs, reserve release, asset capitalization and reconciliation of purchase orders and accruals.",["closure","finance"]);
  F("process","PR10","What belongs to procurement closure?","Contract settlement, final payments, warranties, supplier evaluation and records.",["closure","procurement"]);
  F("process","PR10","What should a final lessons-learned session focus on?","What to repeat and what to change, with owners and actions—not blame.",["closure","lessons"]);
  F("process","PR10","Why release the team deliberately?","Recognition, performance input and transition support protect trust and retain knowledge.",["closure","resources"]);
  F("process","PR10","What is required for early closure?","Acceptance of what exists, contract settlement, knowledge capture and honest communication.",["closure"]);
  F("process","PR10","What should a final project report include?","Outcomes, variances, residual risks, lessons and the benefits measurement plan.",["closure","reporting"]);
  F("process","PR10","Why is a launch not closure?","Acceptance, transition, contracts, finance and knowledge activities remain after launch.",["closure"]);

  /* ================= BUSINESS — 100 ================= */

  /* B1 — 13 */
  F("business","B1","Define project governance.","The structure of authority, decision rights, policies, reporting and oversight that guides the project.",["governance"]);
  F("business","B1","What are organizational process assets?","Templates, policies, procedures, standards, historical data and lessons the project draws on.",["governance","opa"]);
  F("business","B1","Why are decision rights important?","They make clear who decides what, reducing delay, conflict and unauthorized decisions.",["governance"]);
  F("business","B1","What makes an escalation threshold effective?","It is objective, documented and tied to impact, risk or financial thresholds.",["governance","escalation"]);
  F("business","B1","How should a conflict of interest be handled?","Disclose it and remove the conflicted person from the decision, usually through recusal.",["ethics"]);
  F("business","B1","What does a PMO do?","It standardizes practices and provides oversight, support or direction, depending on its mandate.",["governance","pmo"]);
  F("business","B1","What is a phase gate?","A decision checkpoint that authorizes continuation, change or closure based on evidence.",["governance"]);
  F("business","B1","What is the steering committee's proper focus?","Outcomes, risk, forecast, exceptions and strategic decisions—not daily task assignment.",["governance"]);
  F("business","B1","Why tailor governance?","To match rigor to the project's size, risk, delivery approach and organizational context.",["governance","tailoring"]);
  F("business","B1","What is a good governance success metric?","Timely decisions within authority and outcome progress—not meeting or report volume.",["governance","metrics"]);
  F("business","B1","What is the sponsor's role?","Authorize, fund, remove organizational barriers and make or escalate key decisions.",["governance","sponsor"]);
  F("business","B1","What is governance latency?","The delay between needing a decision and getting it; high latency slows delivery and increases risk.",["governance"]);
  F("business","B1","How should governance work in agile?","Focus on outcomes, boundaries and decision rights while letting teams self-organize within them.",["governance","agile"]);

  /* B2 — 13 */
  F("business","B2","Define compliance.","Conformance to laws, regulations, standards, contracts, policies and ethical commitments.",["compliance"]);
  F("business","B2","Name major compliance categories.","Regulatory, security, health and safety, environmental, labor and ethics, contractual, organizational.",["compliance"]);
  F("business","B2","What belongs in a compliance register?","Obligation, source, applicability, owner, control, evidence, frequency, consequence and status.",["compliance"]);
  F("business","B2","What is a control?","A safeguard designed to prevent or detect nonconformance.",["compliance"]);
  F("business","B2","What is the strongest compliance evidence?","Logs, approvals, test results and audit findings showing the control actually operated.",["compliance"]);
  F("business","B2","What is segregation of duties?","Separating authorization, execution and review to reduce fraud and error risk.",["compliance"]);
  F("business","B2","What is the purpose of a compliance audit?","Independent verification that obligations and controls are being met and effective.",["compliance","audit"]);
  F("business","B2","Name consequences of noncompliance.","Fines, penalties, contract termination, launch delay, legal liability, reputational harm and harm to people.",["compliance"]);
  F("business","B2","How should compliance be measured?","Percentage of controls tested and passing, with open findings tracked to closure.",["compliance","metrics"]);
  F("business","B2","How does compliance extend to vendors?","Through contract clauses, audit rights, security requirements and evidence of controls.",["compliance","procurement"]);
  F("business","B2","What should happen when regulation changes?","Assess applicability and impact, update controls and escalate material changes.",["compliance","change"]);
  F("business","B2","Distinguish a compliance requirement from a preference.","A requirement is mandatory by law, regulation, contract or policy; a preference is optional.",["compliance"]);
  F("business","B2","What should happen when a mandatory control is untested before launch?","Assess exposure, inform governance and compliance, and test or remediate before launch.",["compliance","launch"]);

  /* B3 — 13 */
  F("business","B3","What is the purpose of change control?","To make change impact explicit and decide it through proper authority, then update the plan.",["change"]);
  F("business","B3","What is a change request?","A formal proposal to modify a document, baseline, deliverable or plan.",["change"]);
  F("business","B3","What does a change control board do?","Reviews and decides change requests within its delegated authority.",["change","governance"]);
  F("business","B3","What belongs in a change log?","Request, requester, date, rationale, impact, decision, decision-maker, status and implementation.",["change"]);
  F("business","B3","What should an impact assessment cover?","Scope, schedule, cost, quality, risk, benefits, resources and affected stakeholders.",["change"]);
  F("business","B3","How should an emergency change be handled?","Act immediately to protect safety or compliance, then document and review retrospectively.",["change","emergency"]);
  F("business","B3","How does change work in agile?","The product owner orders the backlog; the team assesses capacity and sprint impact; large commitments still use governance.",["change","agile"]);
  F("business","B3","What happens if a change is approved but the baseline is not updated?","Two versions of truth emerge and performance reporting becomes misleading.",["change","baseline"]);
  F("business","B3","How should a rejected change be communicated?","Explain the decision, criteria and any alternative path for the underlying need.",["change","communication"]);
  F("business","B3","Distinguish a change from an issue.","A change alters scope or plans by choice; an issue is a current problem affecting the project.",["change","issue"]);
  F("business","B3","Why verify an implemented change?","To confirm it achieved its intended outcome and did not create unplanned side effects.",["change"]);
  F("business","B3","What is the hybrid change boundary?","Product-level decisions can move fast through the backlog; baseline or commitment changes go through formal governance.",["change","hybrid"]);
  F("business","B3","What makes a change process healthy?","It is proportionate: fast for low-impact changes and rigorous for structural ones.",["change"]);

  /* B4 — 13 */
  F("business","B4","Distinguish a risk and an issue.","A risk might happen; an issue is happening now. Occurred risks move to the issue log.",["risk","issue"]);
  F("business","B4","What is an impediment?","Anything blocking the team from making progress.",["impediment"]);
  F("business","B4","How should impediments be prioritized?","By impact and cost of delay—critical path, sprint goal, idle capacity, quality or compliance.",["impediment"]);
  F("business","B4","What are the intervention levels for impediments?","Team-solvable, organizational, external and beyond authority.",["impediment","escalation"]);
  F("business","B4","What should an escalation brief include?","Impact, cause, options, recommendation, decision needed and deadline.",["escalation"]);
  F("business","B4","What is the hero trap?","Personally clearing every blocker, becoming the bottleneck and preventing team capability from growing.",["impediment","leadership"]);
  F("business","B4","What is a risk trigger?","A condition indicating a risk has occurred or a contingency response is needed.",["risk","trigger"]);
  F("business","B4","What belongs in an issue log?","Description, impact, owner, priority, status, actions and resolution.",["issue"]);
  F("business","B4","What does a recurring blocker usually indicate?","A systemic process, capacity or dependency problem that should be fixed at the cause.",["impediment","root cause"]);
  F("business","B4","How is impediment resolution verified?","By observing the blocked work move, not by meeting attendance or log updates.",["impediment"]);
  F("business","B4","Why make impediments visible?","Visibility enables decisions, resources and escalation; hidden blockers persist.",["impediment","communication"]);
  F("business","B4","How should complex cross-functional issues be resolved?","Bring affected stakeholders together to agree criteria, options, ownership and review points.",["issue","collaboration"]);
  F("business","B4","What is the best measure of impediment management?","Reduced blocked time and faster restoration of flow.",["impediment","metrics"]);

  /* B5 — 13 */
  F("business","B5","Define risk.","An uncertain event or condition that, if it occurs, has a positive or negative effect on objectives.",["risk"]);
  F("business","B5","What are the parts of a good risk statement?","Cause, uncertain event and effect.",["risk"]);
  F("business","B5","What does a risk management plan define?","Roles, appetite, thresholds, methods, reporting, escalation and review cadence.",["risk","planning"]);
  F("business","B5","Name common risk identification sources.","Brainstorming, assumptions, constraints, dependencies, checklists, lessons, experts and external scans.",["risk"]);
  F("business","B5","What does qualitative risk analysis produce?","A prioritized view of risks by probability and impact.",["risk","analysis"]);
  F("business","B5","What does quantitative risk analysis produce?","Numerical exposure estimates, ranges, EMV, simulation and contingency guidance.",["risk","analysis"]);
  F("business","B5","What is the EMV formula?","EMV = probability × impact.",["risk","formula"]);
  F("business","B5","What is a probability and impact matrix?","A grid for prioritizing risks by likelihood and consequence.",["risk"]);
  F("business","B5","Name the threat responses.","Avoid, mitigate, transfer, accept, escalate.",["risk"]);
  F("business","B5","Name the opportunity responses.","Exploit, enhance, share, accept, escalate.",["risk"]);
  F("business","B5","Distinguish contingency response and fallback plan.","Contingency activates on a trigger; fallback applies if the primary response fails.",["risk"]);
  F("business","B5","Distinguish secondary and residual risk.","Secondary risk is created by the response; residual risk remains after responses.",["risk"]);
  F("business","B5","Why assess aggregate risk exposure?","Correlated risks can compound; individual scores may understate total exposure.",["risk","portfolio"]);

  /* B6 — 12 */
  F("business","B6","When are lessons learned most valuable?","When captured continuously and converted into owned actions and process changes.",["lessons"]);
  F("business","B6","What is a blameless review?","A review focused on system causes so people report honestly, with genuine negligence handled separately.",["lessons","safety"]);
  F("business","B6","How do lessons become organizational learning?","By updating process assets, templates, checklists and training, then verifying use.",["lessons","opa"]);
  F("business","B6","What is a retrospective?","A recurring team reflection to inspect how work is done and choose improvements.",["improvement","agile"]);
  F("business","B6","What is an after-action review?","A structured debrief after an event to capture what happened, why and what to change.",["improvement"]);
  F("business","B6","Why limit the number of improvement actions?","A team that commits to many changes implements none; focus on high-leverage experiments.",["improvement"]);
  F("business","B6","How should improvement be measured?","By a change in cycle time, defects, cost, risk or another outcome metric.",["improvement","metrics"]);
  F("business","B6","What makes a knowledge repository useful?","Curation, ownership, searchability and current, trustworthy content.",["knowledge","opa"]);
  F("business","B6","What does recurrence across projects suggest?","An organizational process or capability gap that should be fixed at the OPA level.",["improvement","root cause"]);
  F("business","B6","What is value stream mapping used for?","Finding waste, delays and bottlenecks in the flow that creates value.",["improvement","flow"]);
  F("business","B6","How should improvements be prioritized?","By expected impact on value, risk, quality or flow relative to effort.",["improvement"]);
  F("business","B6","What is the test of continuous improvement?","What changed because of what was learned, and did it help?",["improvement"]);

  /* B7 — 12 */
  F("business","B7","Why can a technically successful project fail?","Because people do not adopt the new way of working, so benefits are not realized.",["change","adoption"]);
  F("business","B7","Why assess organizational culture?","It reveals how decisions, risk, collaboration and change actually work, beyond espoused values.",["change","culture"]);
  F("business","B7","What does ADKAR stand for?","Awareness, desire, knowledge, ability, reinforcement.",["change","adkar"]);
  F("business","B7","What does Kotter emphasize?","Urgency, coalition, vision, communication, short-term wins and anchoring change.",["change","kotter"]);
  F("business","B7","How should resistance be treated?","As information about a real cost, concern or barrier—not automatically as irrationality.",["change","resistance"]);
  F("business","B7","Why do incentives matter in change?","People follow what is rewarded; misaligned incentives undermine training and communication.",["change","incentives"]);
  F("business","B7","Why is executive sponsorship important?","Visible leadership provides legitimacy, resources and decisions that overcome resistance.",["change","sponsor"]);
  F("business","B7","What does change readiness include?","Awareness, desire, capability, capacity, incentives and leadership support.",["change","readiness"]);
  F("business","B7","What is the best adoption metric?","Sustained use of the new behavior with the intended outcome—not training attendance.",["change","metrics"]);
  F("business","B7","How is change reinforced?","Through metrics, recognition, governance, support and follow-up.",["change","reinforcement"]);
  F("business","B7","What is change saturation?","Reduced capacity to absorb more change due to multiple simultaneous initiatives.",["change","saturation"]);
  F("business","B7","How should change communication work?","Two-way engagement that addresses concerns, not one-way broadcasting.",["change","communication"]);

  /* B8 — 11 */
  F("business","B8","What is PESTLE?","A scan of political, economic, social, technological, legal and environmental factors.",["external"]);
  F("business","B8","Why scan the external environment regularly?","External change can invalidate the business case, alter requirements or create risk and opportunity.",["external"]);
  F("business","B8","How should a regulatory change be handled?","Assess applicability, timing and impact, then update scope, controls and governance as needed.",["external","compliance"]);
  F("business","B8","How can market change affect a project?","It can shift customer expectations, priorities and the value proposition.",["external","market"]);
  F("business","B8","What risk does technology end-of-life create?","Technical, schedule and cost risk from migration, replacement or redesign.",["external","technology"]);
  F("business","B8","How should supply shocks be managed?","Assess impact, activate contingency and evaluate alternative sources.",["external","supply"]);
  F("business","B8","How does inflation affect fixed-price contracts?","It can stress the seller, creating delivery, quality or dispute risk.",["external","procurement"]);
  F("business","B8","How should sustainability expectations be treated?","As requirements or value drivers with measurable criteria.",["external","sustainability"]);
  F("business","B8","What should an external impact assessment consider?","Likelihood, timing, magnitude and effects on scope, risk and benefits.",["external","analysis"]);
  F("business","B8","What is scenario planning?","Exploring plausible futures to test strategy and readiness.",["external","risk"]);
  F("business","B8","Why document environmental assumptions and triggers?","They signal when the environment has invalidated the plan and reassessment is needed.",["external","assumptions"]);

  /* Cross-domain bonus cards keep the total at 300. */
})();
