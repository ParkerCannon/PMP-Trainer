/* Extra questions: formulas, agile, judgment and domain cross-checks. */
(function () {
  "use strict";

  Q({id:"MIX-65", d:"people", t:"P8", a:"any", diff:2, s:"A project has 12 stakeholders.", stem:"How many communication channels exist?", o:["24","66","132","144"], c:[1], e:"Channels = n(n − 1) / 2 = 12 × 11 / 2 = 66.", r:"Formulas · Communication channels"});

  Q({id:"MIX-66", d:"process", t:"PR8", a:"predictive", diff:2, s:"An activity has O = 5, M = 8, P = 17 days.", stem:"What is the PERT expected duration?", o:["8 days","9 days","10 days","11 days"], c:[1], e:"TE = (O + 4M + P) / 6 = (5 + 32 + 17) / 6 = 54 / 6 = 9 days.", r:"Formulas · PERT"});

  Q({id:"MIX-67", d:"business", t:"B5", a:"any", diff:2, s:"A risk has a 25% chance of a −$120,000 impact.", stem:"What is the expected monetary value?", o:["−$30,000","−$120,000","−$3,000","+$30,000"], c:[0], e:"EMV = 0.25 × −$120,000 = −$30,000.", r:"Formulas · EMV"});

  Q({id:"MIX-68", d:"process", t:"PR6", a:"any", diff:2, s:"BAC = $250,000, EV = $80,000, AC = $100,000, and current cost efficiency is expected to continue.", stem:"What is the EAC?", o:["$312,500","$270,000","$330,000","$250,000"], c:[0], e:"CPI = 80,000 / 100,000 = 0.80. EAC = BAC / CPI = 250,000 / 0.80 = $312,500.", r:"Formulas · EAC"});

  Q({id:"MIX-69", d:"process", t:"PR6", a:"any", diff:3, s:"BAC = $400,000, EV = $150,000, AC = $200,000.", stem:"What is the TCPI against BAC?", o:["1.25","0.80","1.33","0.75"], c:[0], e:"TCPI = (BAC − EV) / (BAC − AC) = 250,000 / 200,000 = 1.25.", r:"Formulas · TCPI"});

  Q({id:"MIX-70", d:"process", t:"PR8", a:"predictive", diff:2, s:"An activity has ES = 20, LS = 25, EF = 26, LF = 31.", stem:"What is the total float?", o:["5 days","6 days","11 days","0 days"], c:[0], e:"Total float = LS − ES = 25 − 20 = 5 days (also LF − EF = 31 − 26 = 5).", r:"Formulas · Total float"});

  Q({id:"MIX-71", d:"process", t:"PR5", a:"any", diff:3, s:"A fixed-price incentive contract has a ceiling price of $160,000, target price $150,000, buyer share 80%, and target cost $130,000.", stem:"What is the point of total assumption?", o:["$142,500","$150,000","$137,500","$160,000"], c:[0], e:"PTA = (ceiling − target price) / buyer share + target cost = (10,000 / 0.80) + 130,000 = $142,500.", r:"Formulas · PTA"});

  Q({id:"MIX-72", d:"process", t:"PR3", a:"any", diff:2, s:"Benefits are $450,000 and costs are $300,000.", stem:"What is the benefit-cost ratio?", o:["0.67","1.5","1.0","2.5"], c:[1], e:"BCR = benefits / costs = 450,000 / 300,000 = 1.5. Above 1 is favorable.", r:"Formulas · BCR"});

  Q({id:"MIX-73", d:"process", t:"PR3", a:"any", diff:2, s:"An investment of $150,000 returns $180,000 in one year at a 20% discount rate.", stem:"What is the NPV?", o:["$0","$30,000","$25,000","$36,000"], c:[0], e:"PV = 180,000 / 1.20 = $150,000. NPV = 150,000 − 150,000 = $0.", r:"Formulas · NPV"});

  Q({id:"MIX-74", d:"people", t:"P4", a:"any", diff:2, stem:"A stakeholder is aware of the project but actively opposes it. Their engagement level is:", o:["Unaware","Resistant","Neutral","Supportive"], c:[1], e:"Resistant means aware and opposed. Unaware means lacking information, not opposition.", r:"P4 · Stakeholder engagement"});

  Q({id:"MIX-75", d:"people", t:"P2", a:"any", diff:2, s:"Two team members disagree about a technical design, and the decision is important but not urgent.", stem:"Which conflict mode is most appropriate?", o:["Avoiding","Competing","Collaborating","Accommodating"], c:[2], e:"Collaborating explores both positions and seeks a solution that addresses the underlying interests. The issue is important and there is time.", r:"P2 · Conflict management"});

  Q({id:"MIX-76", d:"people", t:"P3", a:"any", diff:2, s:"A new team is polite, uncertain about roles and dependent on the project manager for direction.", stem:"Which team stage is most likely?", o:["Forming","Storming","Norming","Performing"], c:[0], e:"Forming is characterized by orientation, politeness and dependence on the leader for structure.", r:"P3 · Team development"});

  Q({id:"MIX-77", d:"people", t:"P7", a:"any", diff:2, s:"A subject-matter expert is leaving in one month, and a successor has been named.", stem:"What is the best knowledge-transfer approach?", o:["Ask the expert to write a final report", "Pair the successor with the expert on real work and verify the successor can perform it", "Record one handover meeting", "Store the expert's files in the repository"], c:[1], e:"Transfer requires practice and verification, not just documents. Pairing on real work builds capability before departure.", r:"P7 · Knowledge transfer"});

  Q({id:"MIX-78", d:"business", t:"B1", a:"any", diff:2, s:"A project manager has authority to approve changes up to $25,000, but approves a $60,000 change alone.", stem:"What is the governance issue?", o:["The change was too small", "The decision exceeded delegated authority", "The sponsor was not informed of routine work", "The change log was optional"], c:[1], e:"Decision rights define thresholds. Approving beyond delegated authority bypasses governance and accountability.", r:"B1 · Governance"});

  Q({id:"MIX-79", d:"business", t:"B2", a:"any", diff:2, s:"A team says a security control is working, but there are no logs, approvals or test results.", stem:"What should the project manager conclude?", o:["The control is effective", "There is no evidence that the control operated", "The control is unnecessary", "The vendor owns the control"], c:[1], e:"Compliance requires evidence of operation. Assertion without logs, approvals or tests is not sufficient.", r:"B2 · Compliance evidence"});

  Q({id:"MIX-80", d:"business", t:"B3", a:"any", diff:2, s:"A change request is approved, but the team starts work before the schedule and budget are updated.", stem:"What is the most likely consequence?", o:["Improved control", "The baseline becomes inaccurate and reporting misleads", "The change is automatically rejected", "The team gains capacity"], c:[1], e:"Approved changes must flow into the affected baselines. Otherwise performance is measured against an obsolete plan.", r:"B3 · Change control"});

  Q({id:"MIX-81", d:"business", t:"B5", a:"any", diff:2, s:"A project team buys insurance for a liability it cannot eliminate.", stem:"Which risk response is this?", o:["Avoid","Mitigate","Transfer","Accept"], c:[2], e:"Insurance transfers the financial consequence to a third party. The risk event can still occur.", r:"B5 · Risk response"});

  Q({id:"MIX-82", d:"business", t:"B8", a:"any", diff:2, s:"A key supplier's country introduces export restrictions that may delay components.", stem:"What should the project manager do first?", o:["Wait for the supplier to confirm", "Assess likelihood, timing and impact, then activate contingency and evaluate alternatives", "Reduce quality", "Ignore it because it is external"], c:[1], e:"External restrictions require timely impact assessment and contingency planning, not passive waiting.", r:"B8 · External environment"});

  Q({id:"MIX-83", d:"process", t:"PR10", a:"any", diff:2, s:"A project is closing, and the operations team has been trained but has never run the process.", stem:"What should the project manager do?", o:["Close because training is complete", "Observe operations perform the work and confirm ownership and support before closure", "Extend the project indefinitely", "Transfer all risk to operations without discussion"], c:[1], e:"Readiness is demonstrated by capability, not attendance. Verify the receiving team can operate and support the deliverable.", r:"PR10 · Transition readiness"});

  Q({id:"MIX-84", d:"process", t:"PR9", a:"any", diff:2, s:"A dashboard shows 95% complete, but the remaining 5% contains all the highest-risk integration work.", stem:"What is the best interpretation?", o:["The project is nearly finished", "Percent complete hides remaining risk and effort; forecast from remaining work", "The team is underperforming", "The dashboard should be removed"], c:[1], e:"Percent complete can mislead when remaining work is complex. Forecast from the nature and risk of what remains.", r:"PR9 · Status evaluation"});
})();
