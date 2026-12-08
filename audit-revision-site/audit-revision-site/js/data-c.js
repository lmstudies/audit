/* =========================================================
   SECTION C CONTENT: one essay from two (30 marks)
   Five 'Topic for discussion' slides exist; the mock used two (C4, C5).
   ========================================================= */
window.PLANS = [
  {
    id:"C1", title:"Going concern: the auditor's role", priority:"hi", lectures:"Lecture 8, Week 9, ISA 570",
    answers:"Evaluate the auditor's role in assessing going concern · directors' vs auditors' responsibilities · indicators of going concern problems",
    thesis:"Under ISA 570 the auditor evaluates, rather than makes, management's going concern assessment. The role is a valuable early warning, but it is limited: it relies on management's forecasts, looks only about 12 months ahead, and auditors fear a self-fulfilling prophecy. Carillion shows the gap between what users expect and what the role delivers.",
    intro:"The going concern principle assumes an entity will continue in business for the foreseeable future, and it underpins how every balance is measured. When a company fails soon after a clean audit report, as Carillion did in 2018, the auditor's role is questioned. This essay sets out how responsibilities are split between directors and auditors, what the auditor does to assess going concern and how it is reported, then evaluates the strengths and limits of that role.",
    args:[
      { h:"Who is responsible for what", body:"Directors assess the entity's ability to continue and prepare the accounts on that basis, even where the framework has no explicit requirement; their judgement is affected by the size and complexity of the business and by uncertainty that grows the further ahead they look. The auditor obtains sufficient appropriate evidence about the appropriateness of management's use of the going concern basis and concludes whether a material uncertainty exists (ISA 570 para 6), remaining alert throughout the audit.", cites:["ISA 570","Dec 2021 mark scheme"] },
      { h:"How the auditor assesses it", body:"Risk assessment of indicators: financial (negative cash flows, net current liabilities, non-renewal of borrowings, covenant breaches), operating (loss of key customers, suppliers or management) and other (legal claims, regulation). Procedures: review cash flow forecasts and challenge assumptions, review financing and covenants, board minutes, post year-end trading, lawyers' letters, written representations; if management has not made an assessment, ask them to.", cites:["Lecture 8 indicator slides","Electric Co (Week 9)"] },
      { h:"How it is reported", body:"No material uncertainty: unmodified, with conclusions on going concern. Material uncertainty adequately disclosed: unmodified opinion plus a 'Material uncertainty related to going concern' section. Not adequately disclosed: qualified or adverse. Basis inappropriate: adverse. This gives users a graded signal rather than a simple pass/fail.", cites:["ISA 570","ISA 705"] },
      { h:"Strengths of the role", body:"An independent review adds credibility to directors' judgement and disciplines them to prepare realistic forecasts. The material uncertainty section gives investors and lenders early warning, serving the public interest that agency theory and the information hypothesis describe.", cites:["Agency theory","Information hypothesis"] },
      { h:"Limitations", body:"The future is inherently uncertain and the auditor cannot predict it; ISA 570 says the absence of a reference to material uncertainty is not a guarantee of survival. The auditor depends on management's own forecasts, which may be biased. A material uncertainty paragraph can itself trigger loss of credit (the self-fulfilling prophecy), which may make auditors reluctant to include one. The assessment horizon is only around 12 months.", cites:["ISA 570","ISA 200 inherent limitations"] },
      { h:"Evidence: corporate failures", body:"KPMG audited Carillion for 19 years without once qualifying its opinion; Carillion collapsed in January 2018 with around £7bn of liabilities. The FRC found KPMG failed to challenge management's judgements with enough professional scepticism. HW Fisher was fined for, among other things, failing to consider the appropriateness of the going concern assumption under ISA 570. These cases fuel the expectations gap.", cites:["Carillion / KPMG (FRC, 2023)","HW Fisher disciplinary case","Lecture 9 expectations gap"] }
    ],
    evaluate:"The role is necessary and has been strengthened, but it is an evaluation of management's assessment at one point in time. Its effectiveness depends on scepticism and on users understanding that a clean report is not a guarantee.",
    conclusion:"The auditor's going concern role is valuable but bounded. It gives users an independent, graded signal and pressures directors to plan realistically, yet it rests on uncertain forecasts and is constrained by the fear of a self-fulfilling prophecy. Cases such as Carillion suggest the weakness lies less in the standard than in how sceptically it is applied, so better enforcement of scepticism, rather than a guarantee of survival, is the realistic aim."
  },
  {
    id:"C2", title:"Control deficiencies and audit effectiveness", priority:"hi", lectures:"Lecture 4, Week 4, ISA 315, ISA 265",
    answers:"Evaluate the role of control deficiencies in the overall effectiveness of an audit",
    thesis:"Control deficiencies shape the whole audit: they raise control risk, push the auditor towards substantive testing, signal fraud opportunities and must be reported to those charged with governance. Handled well, they make the audit more effective and add value; misjudged or ignored, they are a common root of audit failure, as Enron showed.",
    intro:"Internal control is the process by which management seeks reasonable assurance over financial reporting, operations and compliance. Where controls are deficient, the risk of material misstatement rises. This essay evaluates how control deficiencies affect audit risk and approach, fraud risk and communication with the client, before considering the limits of the auditor's work on controls.",
    args:[
      { h:"Internal control and audit risk", body:"ISA 315 defines internal control and its five components (control environment, risk assessment, information system, control activities, monitoring). In the model Audit risk = IR × CR × DR, a deficiency raises control risk, so detection risk must fall: more substantive work.", cites:["ISA 315","Audit risk model"] },
      { h:"Effect on the audit approach", body:"If controls are effective, the auditor tests them and reduces substantive testing; if deficient, testing them is wasted effort, so a substantive approach is taken (Sheridan AV's weak control environment). Design deficiencies (control not capable of working) differ from operating deficiencies (well designed but not applied), and the auditor must spot both.", cites:["Lecture 4 vault example","Lydon (control testing reading)"] },
      { h:"Deficiencies as fraud opportunities", body:"In the fraud triangle, weak controls provide the opportunity. Lack of segregation of duties or authorisation (e.g. Omega's clerk ordering and processing invoices) allows misappropriation. The auditor responds with unpredictable tests, journal testing for management override and focus on judgemental areas.", cites:["ISA 240","Fraud triangle","Omega (Week 4)"] },
      { h:"Communication adds value", body:"ISA 265 requires significant deficiencies to be reported in writing to those charged with governance. The management letter helps the client fix weaknesses, and the audit committee uses it to monitor internal control under the UK Corporate Governance Code. This is where the audit adds value beyond the opinion.", cites:["ISA 265","UK Corporate Governance Code"] },
      { h:"Limits", body:"UK auditors do not give an opinion on internal control effectiveness, unlike US auditors under Sarbanes-Oxley s404; the ICAEW has questioned whether the UK should follow. Controls have inherent limits: collusion, management override, human error and cost-benefit. Smaller entities rely on informal controls, which are hard to evidence.", cites:["ICAEW 'Internal control effectiveness: who needs to know?'","SOX (2002)"] },
      { h:"Evidence: Enron", body:"Enron's collapse in 2001 involved special purpose entities and mark-to-market accounting. Key control failures were weak oversight of financial reporting, inadequate disclosure controls and a conflict of interest at its auditor, Arthur Andersen, which itself collapsed. The response, SOX, made control reporting central.", cites:["Enron / Arthur Andersen (Week 4 slides)"] }
    ],
    evaluate:"Deficiencies do not make an audit ineffective in themselves; the auditor's response does. An effective audit identifies them, adjusts the evidence plan and communicates them. Failures happen when deficiencies are recognised but not acted on, or when management override is underestimated.",
    conclusion:"Control deficiencies are central to audit effectiveness because they determine where risk lies and how evidence is gathered. They make the audit harder but, when properly identified and reported, also more valuable to the client. The UK's lack of an explicit opinion on controls remains a limitation, so the quality of the auditor's judgement is what ultimately decides whether deficiencies weaken or strengthen the audit."
  },
  {
    id:"C3", title:"Key activities of the final visit", priority:"hi", lectures:"Lectures 6–7, Weeks 7–8",
    answers:"Evaluate the key activities conducted during the final visit of an audit engagement",
    thesis:"The final visit turns the audit plan into an opinion. Substantive testing of year-end balances and the completion activities (subsequent events, going concern, written representations, evaluation of misstatements and final review) each add assurance, but all depend on judgement, time pressure and management cooperation.",
    intro:"An audit runs from planning and the interim visit to the final visit after the year end, when the auditor gathers the evidence that underpins the opinion. This essay evaluates the main final visit activities: substantive procedures, the review of subsequent events and contingencies, the re-assessment of going concern, written representations, and the evaluation of misstatements and final review.",
    args:[
      { h:"Substantive procedures on year-end balances", body:"Tests of detail and substantive analytical procedures, directed by the assertions, materiality and sampling: receivables circularisation, bank confirmations, inventory valuation, testing estimates such as R&D and provisions. They provide the bulk of the evidence, especially where controls are weak.", cites:["ISA 500","ISA 530","Pharmacy / Electric (Week 7)"] },
      { h:"Subsequent events and contingencies", body:"Events up to the report date must be identified and correctly treated: adjusting events change the figures, non-adjusting events are disclosed (ISA 560, IAS 10). The 'toolbox' includes board minutes, lawyers, management accounts and post year-end cash. Milhous (fire, faulty units) shows how late events can change the accounts and the report.", cites:["ISA 560","IAS 10","IAS 37","Milhous (Lecture 7)"] },
      { h:"Re-assessing going concern", body:"The auditor updates the assessment with post year-end information: forecasts, financing renewals, covenants. This links directly to the report (material uncertainty section or modification).", cites:["ISA 570","Electric (Week 9)"] },
      { h:"Written representations", body:"Management confirms its responsibilities and the completeness of information (ISA 580). Representations are necessary but weak evidence on their own; they cannot replace evidence that should be available.", cites:["ISA 580"] },
      { h:"Evaluating misstatements and the final review", body:"Misstatements are classified as factual, judgemental or projected (ISA 450) and management is asked to adjust. The final review checks that all matters are cleared, the accounts as a whole give a true and fair view (final analytical review), and documentation is complete (ISA 230), leading to the opinion and the report to the audit committee.", cites:["ISA 450","ISA 230","ISA 700/705"] },
      { h:"Limits and evidence of failure", body:"The final visit falls in the 'busy season' under deadline pressure. Estimates and judgements are the hardest areas: the FRC found KPMG failed to scrutinise Carillion's judgements. HW Fisher was fined for failures in documentation (ISA 230), evidence (ISA 500) and going concern (ISA 570), all final visit activities.", cites:["Carillion (FRC, 2023)","HW Fisher disciplinary case"] }
    ],
    evaluate:"Each activity is essential, but they are only as good as the scepticism applied. Time pressure and reliance on management (forecasts, representations, estimates) are the recurring weaknesses.",
    conclusion:"The final visit is where audit quality is won or lost. Its activities combine to support the opinion, from detailed testing of balances to the overall review of the accounts. They are well designed in the ISAs, but corporate failures show that their effectiveness depends on resisting deadline pressure and challenging management's judgements."
  },
  {
    id:"C4", title:"Audit risk and its significance", priority:"med", lectures:"Lectures 1, 3, 5; Week 3; mock C2",
    answers:"Discuss the concept of audit risk and its significance within the audit process",
    thesis:"Audit risk, the risk of an inappropriate opinion on materially misstated accounts, is the organising concept of the modern audit. It drives client acceptance, planning, materiality and the nature, timing and extent of evidence. The model is useful but simplistic and judgemental, and audit risk can only be reduced, never eliminated.",
    intro:"Modern audits are risk-based: rather than test everything, auditors direct effort to where misstatement is most likely. This essay defines audit risk and its components, explains its role at each stage of the audit, and discusses the strengths and limitations of the audit risk model.",
    args:[
      { h:"Definition and components", body:"ISA 200: audit risk is a function of inherent risk, control risk and detection risk. Inherent and control risk make up the risk of material misstatement (the client's); detection risk is the auditor's and the only component they control.", cites:["ISA 200"] },
      { h:"Risk-based auditing", body:"The aim is to reduce audit risk to an acceptably low level at minimum cost. ISA 315 requires understanding the entity and its environment, including business risk, which can feed into audit risk (Carillion's aggressive expansion and debt).", cites:["ISA 315","Carillion business risks"] },
      { h:"Significance at planning", body:"Risk assessment shapes client acceptance, materiality and performance materiality, team composition and the audit strategy and plan. Best Software's risks (IAS 38 capitalisation, covenant, returns) each produced a targeted response.", cites:["ISA 300","ISA 320","Best Software (Week 3)"] },
      { h:"Significance for evidence", body:"Control risk decides whether controls are tested or a substantive approach is taken; detection risk sets sample sizes and the persuasiveness of evidence. Sampling and non-sampling risk sit inside detection risk. Fraud risk requires specific responses.", cites:["ISA 330","ISA 530","ISA 240"] },
      { h:"Limitations of the model", body:"The multiplicative formula suggests precision but the inputs are qualitative judgements. Risks interact rather than being independent. Audit risk can't reach zero because of sampling, judgement and concealment, which is why assurance is reasonable not absolute, a source of the expectations gap.", cites:["ISA 200 inherent limitations","Expectations gap"] }
    ],
    evaluate:"Audit risk is significant because it makes audits efficient and focused, but its judgemental nature means poor risk assessment leads to poor audits. Carillion showed that identifying risks is not enough without a sceptical response.",
    conclusion:"Audit risk underpins every stage of the audit process, from deciding whether to accept a client to choosing sample sizes. Its value lies in directing effort; its weakness lies in the judgement it requires. Understood as a framework for thinking rather than a formula, it remains the most important concept in auditing."
  },
  {
    id:"C5", title:"Audit objective, IFAC principles and independence", priority:"med", lectures:"Lectures 1–2, Week 2; mock C1",
    answers:"Outline the primary objective of an audit and discuss whether compliance with the IFAC fundamental principles ensures independence",
    thesis:"The objective of an audit (ISA 200) is an opinion, with reasonable assurance, on whether the accounts are free from material misstatement and prepared in accordance with the framework. Complying with the five IFAC principles is necessary but not sufficient for independence: independence of mind can't be observed, threats are built into the audit relationship, and the framework relies on auditors' own judgement, which is why extra regulation exists.",
    intro:"An audit is only valuable if users believe the auditor is independent of the management whose accounts are examined. This essay outlines the objective of an audit, explains the IFAC Code's principles and conceptual framework, then discusses whether compliance with them is enough to guarantee independence.",
    args:[
      { h:"The primary objective", body:"ISA 200: obtain reasonable assurance that the financial statements as a whole are free from material misstatement, whether due to fraud or error, and express an opinion on whether they are prepared in all material respects in accordance with the framework (true and fair view). The opinion adds credibility, the reason audits exist under agency theory.", cites:["ISA 200","Agency theory"] },
      { h:"The IFAC principles and conceptual framework", body:"Integrity, objectivity, professional competence and due care, confidentiality, professional behaviour. The conceptual framework: identify threats, evaluate them using the reasonable and informed third party test, and eliminate or reduce them with safeguards.", cites:["IFAC / IESBA Code"] },
      { h:"Independence of mind and in appearance", body:"Objectivity requires independence of mind (unbiased judgement) and in appearance (what an informed third party would conclude). Principles govern the auditor's mind, but users can only see appearance.", cites:["Lecture 2"] },
      { h:"Why principles alone are not enough", body:"Threats are structural: the company pays the auditor, and management influences appointment (self-interest). Long tenure creates familiarity (KPMG audited Carillion for 19 years). Non-audit services create self-review and management threats. The framework relies on the auditor judging their own threats, which is itself a conflict.", cites:["Carillion","Six threats","Building Co (Week 2)"] },
      { h:"Additional safeguards and regulation", body:"The FRC Ethical Standard adds the management threat and fee limits; the EU Audit Regulation (537/2014) brought rotation and re-tendering for PIEs, non-audit service restrictions and fee caps. Audit committees, FRC monitoring and disciplinary action (the ACCA cases on integrity and objectivity) back this up.", cites:["FRC Ethical Standard","EU Audit Regulation 537/2014","ACCA disciplinary examples"] }
    ],
    evaluate:"Compliance with the principles is the foundation, but independence also needs external rules, governance and enforcement because self-assessment of threats is weak.",
    conclusion:"The audit's objective depends on independence, and the IFAC principles provide an essential ethical foundation. However, compliance cannot by itself ensure independence, because the threats are built into the economics of the audit and the framework relies on auditors' self-judgement. Independence is best protected by combining the principles with regulation, rotation, audit committees and enforcement."
  },
  {
    id:"C6", title:"Expectations gap and the purpose of audit (Brydon)", priority:"med", lectures:"Lectures 1, 9, 10",
    answers:"Expectations gap · Brydon's proposed purpose of audit · trust in audit · whether audit should be redefined",
    thesis:"The expectations gap persists because society's expectations of auditors (detect fraud, guarantee survival, check everything) exceed both what standards require and, at times, what auditors deliver. Brydon's redefinition of audit as helping establish 'deserved confidence' could narrow the gap, but widening audit's scope also risks raising expectations further.",
    intro:"Each corporate collapse, from Enron to Carillion and Wirecard, renews the question of what auditors are for. This essay explains the audit expectations gap and its causes, evaluates the profession's responses, and assesses the Brydon Review's argument that audit's purpose should be redefined.",
    args:[
      { h:"What audit actually provides", body:"ISA 200: reasonable (high, not absolute) assurance that the accounts as a whole are free from material misstatement. Audit evidence is persuasive rather than conclusive, and materiality means small errors are tolerated.", cites:["ISA 200"] },
      { h:"The gap and its components", body:"Porter's model in Gray et al.: the reasonableness gap (unreasonable expectations, e.g. verifying every transaction) and the performance gap, split into deficient standards (e.g. not reporting suspected management misconduct to regulators) and deficient performance (e.g. failing to report going concern doubts).", cites:["Porter (1993)","Gray et al. Fig 2.2"] },
      { h:"Causes", body:"Lack of competence and independence; deficient standards, with ISA 240 criticised because the public expects auditors to find material fraud; and changing societal expectations and technology.", cites:["Lecture 9","ISA 240"] },
      { h:"Responses so far", body:"Practising certificates, post-qualifying education, monitoring and disciplinary procedures, revised standards, extended auditor's reports with key audit matters, and fraud reporting duties for PIEs (ISA 240 UK, 2020).", cites:["Lecture 9","ISA 701"] },
      { h:"Brydon's redefinition", body:"Brydon (2019) proposed that 'the purpose of an audit is to help establish and maintain deserved confidence in a company, in its directors and in the information for which they have responsibility to report'. He called the focus on the gap a distraction, argued audit should cover information beyond the financial statements, and recommended a clear guide to what an audit report does and does not mean.", cites:["Brydon Review (2019)"] },
      { h:"Evaluation of Brydon", body:"For: matches what users want, recognises non-shareholder users, links audit to wider assurance such as ESG reporting (CSRD). Against: broader scope raises cost and liability, auditors may lack competence for non-financial areas, and new promises may widen the reasonableness gap if users expect even more.", cites:["CSRD","Lecture 10"] }
    ],
    evaluate:"The gap can be narrowed but not closed: better performance and clearer standards address the performance gap, while education and clearer reporting address the reasonableness gap.",
    conclusion:"The expectations gap reflects a real mismatch between public hopes and audit's design. Brydon's purpose statement is a useful reframing, but it will only build 'deserved' confidence if higher expectations are matched by better quality and clear communication of what audit can and cannot do."
  },
  {
    id:"C7", title:"Audit evidence: 'strongest possible evidence for every transaction'", priority:"med", lectures:"Lectures 3, 5–6; Dec 2021 C2",
    answers:"Agree or disagree that auditors must obtain the strongest possible evidence for every transaction regardless of cost",
    thesis:"Disagree. Auditing standards require sufficient appropriate evidence to give reasonable assurance on the accounts as a whole, not the strongest evidence for every transaction. Materiality, risk, sampling, controls testing and cost-benefit all shape what evidence is enough.",
    intro:"The statement describes something closer to a forensic investigation than an audit. This essay argues that it misunderstands the objective of an audit and the requirements of ISA 500, considering materiality and risk, the characteristics of evidence, sampling and controls, and the nature of balances that are estimates rather than transactions.",
    args:[
      { h:"Objective of an audit", body:"Reasonable assurance that the accounts as a whole are free from material misstatement and give a true and fair view, not that every transaction is accurate.", cites:["ISA 200"] },
      { h:"ISA 500: sufficient appropriate evidence", body:"Evidence must be enough to draw reasonable conclusions. Sufficiency (quantity) and appropriateness (relevance and reliability) trade off: higher quality evidence means less is needed. The auditor need not examine all evidence that exists.", cites:["ISA 500"] },
      { h:"Characteristics of evidence", body:"Reliability, availability, timeliness and cost-benefit. ISA 200 says the audit must be done in a reasonable time at reasonable cost; evidence is persuasive rather than conclusive. Audit evidence aims at reasonable assurance, unlike legal evidence aimed at guilt or innocence.", cites:["ISA 200 A47"] },
      { h:"Sampling, controls and analytical procedures", body:"Auditors test samples (ISA 530), rely on effective controls to reduce substantive testing, and use analytical review as an efficient alternative to detailed testing of transactions.", cites:["ISA 530","ISA 520"] },
      { h:"Not everything is a transaction", body:"Many balances are management estimates: provisions, depreciation, impairment. They need evaluation of judgement, not transaction evidence.", cites:["ISA 540"] },
      { h:"Expectations gap", body:"The statement reflects the reasonableness gap: a public belief that auditors check everything.", cites:["Porter (1993)"] }
    ],
    evaluate:"Demanding the strongest evidence for every transaction would make audits impossibly costly without adding meaningful assurance on material matters.",
    conclusion:"The statement is incorrect. Auditing standards require evidence that is sufficient and appropriate for the risk and materiality involved, gathered efficiently through sampling, controls and analytical procedures. The aim is reasonable assurance on the accounts as a whole, which is both achievable and what users actually need."
  },
  {
    id:"C8", title:"Guide to the audit process and fraud detection", priority:"lo", lectures:"Lectures 3–8; Section C practice sheet Q1",
    answers:"A guide for new graduates on the stages of the audit and how fraud detection should shape the team's work and attitude",
    thesis:"The audit moves through acceptance, planning, interim (controls), final (substantive) and completion and reporting stages. Fraud is not the auditor's primary responsibility, but ISA 240 requires the team to consider it at every stage with professional scepticism.",
    intro:"Graduates often know audit theory but not what happens on an engagement. This guide walks through each stage of the audit and explains how fraud risk should shape the team's work and attitude throughout.",
    args:[
      { h:"Acceptance and engagement", body:"Integrity of management, firm's competence and independence, communication with the previous auditor, engagement letter (ISA 210).", cites:["ISA 210"] },
      { h:"Planning", body:"Understand the entity, assess risks, set materiality, team discussion of fraud susceptibility (ISA 240), audit strategy and plan.", cites:["ISA 315","ISA 240"] },
      { h:"Interim visit", body:"Document and test controls; deficiencies are opportunities for fraud.", cites:["Lecture 4"] },
      { h:"Final visit", body:"Substantive procedures by assertion; journal testing, unpredictability, focus on judgemental areas for fraud risk.", cites:["Lecture 8"] },
      { h:"Completion and reporting", body:"Subsequent events, going concern, representations, final review, opinion; reporting fraud to management, TCWG and, for PIEs, authorities.", cites:["ISA 240 (UK) 2020"] },
      { h:"Attitude", body:"Professional scepticism, the fraud triangle as a lens, alertness to red flags (Carillion, Enron). Limits: collusion, concealment, sampling.", cites:["ISA 200","Fraud triangle"] }
    ],
    evaluate:"Scepticism throughout, not a separate fraud step, is what makes the team effective at spotting fraud.",
    conclusion:"Each stage of the audit has a fraud dimension. Graduates who understand the process and approach every task with scepticism will add most value, even though the audit can only provide reasonable assurance."
  },
  {
    id:"C9", title:"True and fair view and disagreements with clients", priority:"lo", lectures:"Lectures 1–2, 8; Section C practice sheet Q2",
    answers:"Is 'true and fair' a licence to depart from standards? The auditor's role, and how regulation helps in disagreements",
    thesis:"True and fair is not a licence: departures from standards are permitted only in extremely rare cases with full disclosure. The auditor's role is to judge whether the accounts as a whole give a true and fair view, and the regulatory framework (Companies Act rights, ISAs, the FRC, audit committees and the modified opinion) strengthens the auditor's position in disagreements.",
    intro:"The Companies Act requires accounts to give a true and fair view, and allows departure from standards where compliance would not. Critics say this lets companies diverge when it suits them. This essay discusses what true and fair means, the auditor's role, and how regulation supports auditors when they disagree with clients.",
    args:[
      { h:"Meaning and the override", body:"True and fair is an overriding requirement (Companies Act 2006, s393). Departure from a standard is allowed only in extremely rare circumstances and must be disclosed (IAS 1).", cites:["Companies Act 2006 s393","IAS 1"] },
      { h:"The auditor's role", body:"Form an opinion on whether the accounts give a true and fair view in all material respects (ISA 200, 700), with scepticism over management's judgements.", cites:["ISA 200","ISA 700"] },
      { h:"Statutory rights", body:"Access to books and explanations, offence to mislead auditors, right to speak at general meetings, statement of circumstances on resignation.", cites:["Companies Act 2006"] },
      { h:"Standards and reporting", body:"ISAs require modification where accounts are misstated: qualified or adverse opinions are the auditor's main lever.", cites:["ISA 705"] },
      { h:"Governance and oversight", body:"Audit committees mediate disagreements; the FRC monitors reporting and audit quality.", cites:["UK CG Code","FRC"] }
    ],
    evaluate:"The override is narrow and transparent; the bigger risk is aggressive use of judgement within standards, which auditors must challenge.",
    conclusion:"True and fair is a safeguard, not a loophole. Regulation gives auditors real power in disagreements, though its effectiveness depends on their willingness to use it."
  }
];

/* ---------- Question bank ---------- */
window.QUESTIONS_C = [
  { q:"Evaluate the role of an auditor in assessing an entity's ability to continue as a going concern.", plan:"C1", src:"Topic for discussion (Week 9)" },
  { q:"Discuss the roles and responsibilities of directors and auditors when reporting on going concern, and provide examples of events or conditions which indicate the existence of going concern problems.", plan:"C1", src:"Dec 2021" },
  { q:"Evaluate the role of control deficiencies in the overall effectiveness of an audit.", plan:"C2", src:"Topic for discussion (Week 4)" },
  { q:"Evaluate the key activities conducted during the final visit of an audit engagement.", plan:"C3", src:"Topic for discussion (Week 7)" },
  { q:"Discuss the concept of audit risk and its significance within the audit process.", plan:"C4", src:"Mock" },
  { q:"Outline the primary objective of an audit of financial statements and discuss whether compliance with the fundamental ethical principles of the IFAC Code of Ethics will ensure that auditors conduct an audit with independence.", plan:"C5", src:"Mock" },
  { q:"Sir Donald Brydon argued that the purpose of an audit is to help establish and maintain deserved confidence in a company, in its directors and in the information for which they have responsibility to report. Explain whether you agree.", plan:"C6", src:"Lecture 10" },
  { q:"\"Gathering audit evidence in accordance with Auditing Standards requires the auditor to obtain the strongest possible evidence for every transaction in the financial year regardless of cost.\" State whether you agree or disagree, discussing the reasons.", plan:"C7", src:"Dec 2021" },
  { q:"Draft a guide for new recruits explaining the main stages of the audit process, and how fraud detection should influence the work and attitude of the audit team.", plan:"C8", src:"Practice sheet" },
  { q:"It has been argued that the concept of True and Fair view simply gives companies a licence to diverge from accounting standards when it suits them. Discuss the role auditors play in ensuring accounts show a true and fair view, and how the regulatory framework helps them in disagreements with clients.", plan:"C9", src:"Practice sheet" },
  { q:"Critically evaluate whether the auditor's going concern responsibilities are adequate in the light of recent corporate failures.", plan:"C1", src:"Predicted" },
  { q:"\"Strong internal controls make the external audit unnecessary.\" Discuss.", plan:"C2", src:"Predicted" },
  { q:"Evaluate the importance of subsequent events and written representations in completing an audit.", plan:"C3", src:"Predicted" },
  { q:"Discuss how the risk-based approach helps auditors balance audit quality and cost.", plan:"C4", src:"Predicted" },
  { q:"Evaluate the threats to auditor independence arising from the provision of non-audit services and long audit tenure, and the safeguards available.", plan:"C5", src:"Predicted" },
  { q:"Discuss the causes of the audit expectations gap and evaluate whether it can ever be closed.", plan:"C6", src:"Predicted" },
  { q:"Evaluate the auditor's responsibilities for detecting fraud.", plan:"C8", src:"Predicted" }
];

/* ---------- Paragraph drill ---------- */
window.PARAS = [
  { plan:"C1", claim:"The auditor's going concern role adds credibility to directors' judgements.",
    mech:"Users can't verify forecasts themselves; an independent evaluation under ISA 570 reduces information asymmetry between management and shareholders.",
    ev:"Agency theory; ISA 570 para 6; the graded reporting (material uncertainty section, modification).",
    eval:"But the auditor relies on management's own forecasts, and ISA 570 says no reference to uncertainty is not a guarantee of survival." },
  { plan:"C1", claim:"Fear of a self-fulfilling prophecy limits the effectiveness of going concern reporting.",
    mech:"A material uncertainty section can lead lenders and suppliers to withdraw credit, causing the failure it warns about, so auditors may hesitate.",
    ev:"Carillion: unmodified opinions for 19 years before collapse; FRC criticism of scepticism.",
    eval:"However, silence harms users more; ISA 570 and FRC revisions push auditors to report, so the issue is applying scepticism." },
  { plan:"C2", claim:"Control deficiencies change the whole audit approach.",
    mech:"Higher control risk means the auditor can't rely on controls and must lower detection risk through more substantive testing.",
    ev:"Audit risk model; ISA 315; Sheridan AV substantive approach; Lydon reading.",
    eval:"This makes the audit more expensive but not necessarily less effective, provided the substantive work targets the right assertions." },
  { plan:"C2", claim:"Reporting deficiencies is where the audit adds value beyond the opinion.",
    mech:"The management letter tells those charged with governance what to fix, improving future reporting and reducing fraud opportunity.",
    ev:"ISA 265; UK Corporate Governance Code (audit committee monitors internal control).",
    eval:"But in the UK the auditor gives no opinion on control effectiveness, unlike SOX s404, so users see little of this." },
  { plan:"C3", claim:"Subsequent events review is essential to a reliable opinion.",
    mech:"Events after the year end can reveal conditions that existed at the year end (adjusting) or need disclosure (non-adjusting).",
    ev:"ISA 560; IAS 10; Milhous fire and faulty units; Software flood.",
    eval:"Its effectiveness depends on management telling the auditor; procedures like board minutes and lawyers' letters reduce but don't remove that reliance." },
  { plan:"C3", claim:"Written representations are necessary but weak evidence.",
    mech:"They come from management, the party whose accounts are being audited, so they lack independence.",
    ev:"ISA 580: they support but cannot replace other evidence; reliability hierarchy (Lecture 3).",
    eval:"They are still valuable because they formalise management's responsibility and can be used if management later disputes facts." },
  { plan:"C4", claim:"Audit risk makes audits efficient.",
    mech:"By concentrating work where misstatement is likely, auditors reduce audit risk to an acceptable level at minimum cost.",
    ev:"Lecture 3 risk-based approach; Best Software risks and targeted responses.",
    eval:"But a wrong risk assessment directs effort to the wrong places, and the model's formula hides how judgemental it is." },
  { plan:"C5", claim:"Compliance with the IFAC principles cannot guarantee independence.",
    mech:"Threats are built into the relationship (the client pays the fee) and the framework relies on auditors judging their own threats.",
    ev:"Six threats; KPMG's 19-year tenure at Carillion; need for EU rotation rules (537/2014).",
    eval:"The principles remain the foundation; combined with regulation, rotation and audit committees they give reasonable protection." },
  { plan:"C6", claim:"The reasonableness gap is the hardest part of the expectations gap to close.",
    mech:"It arises from public expectations beyond what audits are designed to do, such as checking every transaction or guaranteeing survival.",
    ev:"Porter (1993); Dec 2021 MCQ on reasonable assurance; Brydon's 'polyphony' of expectations.",
    eval:"Education and clearer reports (Brydon's guide to what an audit report means) can narrow it; expanding audit's scope might widen it." },
  { plan:"C7", claim:"Auditors do not need the strongest evidence for every transaction.",
    mech:"The objective is reasonable assurance on the accounts as a whole, so evidence only needs to be sufficient and appropriate for the risk.",
    ev:"ISA 200, ISA 500, ISA 530 sampling; cost-benefit (ISA 200 A47).",
    eval:"For high-risk material areas the auditor should seek stronger evidence, so the statement contains a grain of truth about risk." }
];

window.ESSAY_CHECK = [
  "Introduction gives context and outlines the themes",
  "Answers the instruction word (evaluate / discuss / agree or disagree)",
  "Each paragraph makes one point and links back to the question",
  "Cites relevant ISAs (e.g. ISA 570, 315, 240, 500)",
  "Uses at least one real case (Carillion, Enron, HW Fisher)",
  "Includes limitations or counter-arguments",
  "Conclusion takes a clear position and goes beyond a summary"
];

/* ---------- Flashcards (Section C) ---------- */
window.FLASH_C = {
  cases: { name:"Cases and evidence for essays", cards:[
    {front:"Carillion: what happened", back:"Construction company; liquidation January 2018 with about £7bn of debt. KPMG audited it for 19 years (about £29m in fees) without qualifying its opinion."},
    {front:"Carillion: the FRC's findings against KPMG", back:"Failed to obtain sufficient appropriate evidence and failed to act with professional scepticism: didn't challenge management's judgements and estimates even when they looked unreasonable (FRC, 2023)."},
    {front:"Carillion: red flags auditors should have noticed", back:"Receivables rising faster than sales, falling margins, cash dependent on delayed contracts, growth by acquisition building debt, high dividends, among the most shorted stocks, £580m pension deficit."},
    {front:"Enron", back:"US energy company, bankrupt 2001, audited by Arthur Andersen. Used special purpose entities and mark-to-market accounting. Control failures: weak oversight, inadequate disclosure controls, auditor conflict of interest. Led to SOX 2002."},
    {front:"HW Fisher disciplinary case", back:"Severely reprimanded and fined £63,000 for audits not conducted in accordance with ISA 230 (documentation), ISA 500 (evidence) and ISA 570 (going concern)."},
    {front:"Brydon Review (2019): purpose of audit", back:"'To help establish and maintain deserved confidence in a company, in its directors and in the information for which they have responsibility to report, including the financial statements.'"},
    {front:"Brydon: other recommendations", back:"Audit should be able to cover information beyond the financial statements; auditors free to include original information; a concise guide to what an audit report means and does not mean; ARGA to oversee."},
    {front:"Other corporate failures named in Lecture 10", back:"Enron, WorldCom, Lehman Brothers, RBS, Carillion, Thomas Cook, Patisserie Valerie, Wirecard."}
  ]},
  frameworks: { name:"Theories and frameworks", cards:[
    {front:"Agency theory", back:"Shareholders (principals) employ managers (agents) who may pursue their own interests; an independent audit is a cost-effective monitoring device that makes management's report credible."},
    {front:"Information hypothesis", back:"Audit improves the value of information in the financial statements by making it more reliable."},
    {front:"Insurance hypothesis", back:"Audit acts as an insurance policy: users can claim against auditors if the accounts are wrong."},
    {front:"Porter's expectation-performance gap", back:"Reasonableness gap (unreasonable expectations) + performance gap = deficient standards + deficient performance."},
    {front:"Key concepts of auditing (Gray et al.)", back:"Credibility (independence and ethics, competence, due care) · process (evidence, risk, judgement, materiality) · communication (reporting, true and fair, association) · performance (standards, quality control)."},
    {front:"Fraud triangle", back:"Incentive / pressure · opportunity · rationalisation."},
    {front:"UK Corporate Governance Code: five sections", back:"Leadership and purpose · division of responsibilities · composition, succession and evaluation · audit, risk and internal control · remuneration. 'Comply or explain'."},
    {front:"Ways to limit auditor liability", back:"Proportionate liability (reform of joint and several), contractual limitation (s534 CA 2006, shareholder-approved), limited liability partnerships."},
    {front:"Double materiality (CSRD)", back:"Reporting both how sustainability issues affect the company (outside-in) and the company's impact on people and the environment (inside-out)."}
  ]},
  isas: { name:"ISAs to cite", cards:[
    {front:"ISA 200", back:"Overall objectives of the auditor; reasonable assurance; professional scepticism; inherent limitations (evidence persuasive not conclusive)."},
    {front:"ISA 240", back:"The auditor's responsibilities relating to fraud. Management's primary responsibility; auditor assesses and responds to fraud risk; UK PIE reporting to authorities (2020)."},
    {front:"ISA 265", back:"Communicating deficiencies in internal control to those charged with governance and management."},
    {front:"ISA 315", back:"Identifying and assessing risks of material misstatement through understanding the entity, its environment and internal control."},
    {front:"ISA 320", back:"Materiality in planning and performing an audit."},
    {front:"ISA 450", back:"Evaluation of misstatements: factual, judgemental, projected."},
    {front:"ISA 500", back:"Audit evidence: sufficient appropriate evidence to draw reasonable conclusions."},
    {front:"ISA 530", back:"Audit sampling."},
    {front:"ISA 560", back:"Subsequent events."},
    {front:"ISA 570", back:"Going concern: evidence about management's use of the basis; conclude on material uncertainty."},
    {front:"ISA 580", back:"Written representations."},
    {front:"ISA 610", back:"Using the work of internal auditors; the external auditor keeps sole responsibility."},
    {front:"ISA 700 / 701 / 705 / 706", back:"Forming the opinion / key audit matters / modified opinions / emphasis of matter and other matter paragraphs."}
  ]},
  theses: { name:"Essay plan theses", cards: [] }
};
FLASH_C.theses.cards = PLANS.map(p => ({ sub:p.id, front:p.title, back:`<b>Thesis:</b> ${p.thesis}<br><br><b>Arguments:</b><ol>${p.args.map(a=>`<li>${a.h}</li>`).join("")}</ol>` }));

/* ---------- Active recall (Section C) ---------- */
window.RECALL_C = PLANS.map(p => ({
  id:p.id, name:`${p.id} · ${p.title}`,
  points: [`<b>Thesis:</b> ${p.thesis}`].concat(p.args.map(a => `<b>${a.h}</b>${a.cites.length?` <span class="cite small">${a.cites.join(" · ")}</span>`:""}`)).concat([`<b>Evaluation:</b> ${p.evaluate}`])
}));

/* ---------- Rearrange (Section C) ---------- */
window.REARRANGE_C = [
  { id:"essay", name:"Essay structure", cards:[
    "Introduction: brief [[context]] for the topic",
    "Introduction: outline the [[themes]] you will discuss",
    "Main body: one [[point]] per paragraph, linked to the question",
    "Support each point with [[evidence]]: ISAs, cases, theory",
    "Add [[limitations]] or counter-arguments",
    "Conclusion: take a clear [[position]] that goes beyond a summary"
  ]},
  { id:"ifac", name:"IFAC conceptual framework", cards:[
    "[[Identify]] threats to compliance with the fundamental principles",
    "[[Evaluate]] the threats using the reasonable and informed third party test",
    "Apply [[safeguards]] to eliminate the threats or reduce them to an acceptable level",
    "If no safeguards work, [[decline]] or end the engagement"
  ]},
  { id:"gc", name:"Going concern: auditor's work in order", cards:[
    "Stay alert for going concern [[indicators]] throughout the audit",
    "Evaluate management's [[assessment]] (or ask them to make one)",
    "Review [[cash flow forecasts]] and challenge assumptions",
    "Review financing, [[covenants]] and bank correspondence",
    "Obtain [[written representations]]",
    "Conclude whether a [[material uncertainty]] exists",
    "Decide the effect on the auditor's [[report]]"
  ]}
];
