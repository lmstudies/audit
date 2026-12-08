/* =========================================================
   SECTION A CONTENT: the case study (40 marks)
   Built from the ACCN10009 lectures, seminar questions and
   indicative answers, the Dec 2021 paper and the mock.
   ========================================================= */
window.SITE = {
  course: "ACCN10009 Auditing",
  examDate: "",            /* e.g. "2026-12-16T09:30:00" (or set it on the Home page) */
  examLabel: "Set your exam date on this page"
};

/* ---------- The 13 question types ---------- */
window.QTYPES = [
  {
    id:"def", cluster:"Controls", title:"Control deficiencies and recommendations", freq:"hi",
    marks:"4 marks each (2 for the deficiency and its consequence, 2 for the control). 20 marks for five in Dec 2021.",
    asks:"Find weaknesses in a described system (sales, purchases, bank and cash, payroll, inventory, non-current assets) and recommend how to fix each one.",
    format:[
      "<b>Deficiency:</b> say exactly what the company does now, using the scenario's facts.",
      "<b>Consequence:</b> say what could go wrong for the business or the accounts: lost sales, fraud, paying for goods not received, misstated balances, bad debts, lost discounts.",
      "<b>Recommendation:</b> a specific control. Say who does it, what they do and how often.",
      "<b>Test of control</b> (only if asked): how the auditor would check the control operates."
    ],
    example:`<b>Deficiency:</b> GRNs are sent to the accounts department only every two weeks.<br><b>Consequence:</b> invoices cannot be matched promptly, so suppliers are paid late and prompt-payment discounts are lost; year-end liabilities may be understated.<br><b>Recommendation:</b> send GRNs to accounts daily, and have the accounts department sequence-check GRN numbers so none are missing.`,
    traps:["Vague fixes ('improve controls', 'train staff') score little. Name the control.","Explain the business consequence, not just 'risk of error' (Week 11 slide).","Don't split one deficiency into two points that say the same thing.","A process with NO control is a process deficiency; a control that exists but is weak is a control deficiency. Both count."],
    seen:"Tropical (sales), Omega (purchases, Week 4), Superbike (bank and cash, Lecture 5), Sheridan AV mid-term"
  },
  {
    id:"toc", cluster:"Controls", title:"Tests of control", freq:"hi",
    marks:"Usually 1–2 marks each, often a third column next to deficiencies.",
    asks:"Describe what the auditor does to check that a control is operating effectively.",
    format:[
      "Pick the tool: <b>inspect</b> documents for evidence, <b>observe</b> the control being done, <b>reperform</b> it, or <b>enquire</b> (weak on its own).",
      "Say what you inspect or observe, and for what evidence (a signature, a date, a sequence check).",
      "Use a sample where it makes sense: 'for a sample of…'."
    ],
    example:`Control: all purchase orders are authorised by the purchasing director.<br><b>Test:</b> for a sample of purchase orders from throughout the year, inspect each for the purchasing director's signature as evidence of authorisation.`,
    traps:["The control is the client's process; the test is what the auditor does. 'Observation' is a test, not a control (Week 11 slide).","Enquiry alone gives weak evidence. Pair it with inspection or observation.","Walk-through tests confirm the system works as described. They are not tests of control and give no evidence on balances."],
    seen:"Superbike (Lecture 5), mid-term brief, Lydon reading"
  },
  {
    id:"obj", cluster:"Controls", title:"Control objectives", freq:"med",
    marks:"1 mark each. 8 marks in Dec 2021.",
    asks:"State what the controls in a system are trying to achieve.",
    format:[
      "Start every point with <b>'To ensure that…'</b>.",
      "Work through the system stage by stage: ordering → despatch / receipt → invoicing → recording → payment / collection.",
      "Each objective should be a different outcome (completeness, accuracy, authorisation, timing, safeguarding)."
    ],
    example:`To ensure that goods are only supplied to customers with good credit ratings.<br>To ensure that all goods despatched are correctly invoiced.<br>To ensure that sales are recorded in the correct period.`,
    traps:["An objective is an aim, not a control. 'Credit checks are done' is a control; 'goods only supplied to creditworthy customers' is the objective."],
    seen:"Tropical part (c)"
  },
  {
    id:"doc", cluster:"Controls", title:"Documenting the system", freq:"med",
    marks:"3 marks to list the methods, 9 marks to describe each with an advantage and disadvantage (Dec 2021).",
    asks:"Name the methods auditors use to record a client's controls and evaluate each.",
    format:[
      "<b>Narrative notes:</b> written description of each stage and its controls. + simple, easy to write up after talking to staff. − long-winded for complex systems.",
      "<b>Flowcharts:</b> diagram with standard symbols for documents, controls and the flow of events. + whole system on one page, gaps easy to see. − any change may mean redrawing it.",
      "<b>Questionnaires:</b> ICQ asks whether controls exist; ICEQ evaluates whether they are effective. + every control considered, missing ones stand out. − a standard list may miss unusual controls.",
      "Apply each to the client's system ('narrative notes could describe how telephone orders are taken…'). After documenting, a <b>walk-through test</b> confirms the record is right."
    ],
    example:`<b>Flowcharts:</b> Tropical's sales system could be drawn from order receipt through despatch to invoicing, with symbols for the order form, despatch note and invoice. Advantage: the whole system is visible in one diagram. Disadvantage: if Tropical changes its process the chart may need redrawing.`,
    traps:["Part (b) wants the method applied to THIS client, not just a textbook definition."],
    seen:"Tropical parts (a) and (b), Lecture 4"
  },
  {
    id:"risk", cluster:"Risk and testing", title:"Audit risks and the auditor's response", freq:"hi",
    marks:"Usually 2 marks per risk (1 risk, 1 response). Five risks = 10 marks.",
    asks:"Identify what could make the financial statements materially wrong, and say what the auditor should do about each risk.",
    format:[
      "<b>Fact:</b> quote the scenario fact.",
      "<b>Risk:</b> name the balance at risk and why, usually an accounting standard not followed (IAS 38, IAS 16, IAS 37, IAS 2, IAS 10).",
      "<b>Direction:</b> say whether it is over- or understated, and what that does to profit.",
      "<b>Response:</b> a specific procedure aimed at that risk, not 'do more testing'.",
      "Detection risks count too: new client, tight deadline, poor inventory count control, a new finance director."
    ],
    example:`<b>Risk:</b> £1.5m of app development has been capitalised although projects are at different stages. Under IAS 38 only projects meeting all the criteria can be capitalised; the rest is research and must be expensed. Intangibles and profit may be overstated.<br><b>Response:</b> obtain a breakdown of the £1.5m and test each project against the IAS 38 criteria, agreeing costs to invoices and reviewing feasibility reports.`,
    traps:["'Increase testing' scores zero. Say which test (Week 3 brief).","Risk of material misstatement = a balance that could be wrong. A business risk (e.g. competition) only counts if you link it to the accounts.","Look for numbers: work out materiality (e.g. £1.5m ÷ £6.2m PBT = 24%)."],
    seen:"Best Software (Week 3), Sheridan AV planning task"
  },
  {
    id:"sub", cluster:"Risk and testing", title:"Substantive procedures", freq:"hi",
    marks:"1 mark per well-described procedure, often 5–6 per balance.",
    asks:"Describe procedures to obtain sufficient appropriate evidence for a balance or an event.",
    format:[
      "Open with the basics: obtain the schedule, cast it, agree it to the trial balance and financial statements.",
      "Then target the risk in the scenario: each procedure = <b>verb + document + purpose</b>.",
      "Mix tests of detail (agree, inspect, recalculate, confirm) with analytical procedures (compare to prior year, ratios).",
      "Finish with disclosure (review disclosures against the relevant IAS) and written representations where judgement is involved."
    ],
    example:`Directors' bonuses: recalculate each bonus as 5% of net assets excluding intangibles and agree the percentage to each director's contract; agree the October payments to the cashbook and bank statements; confirm the bonus is accrued as a year-end liability; review disclosures against local legislation.`,
    traps:["'Check the balance' is not a procedure. Say what you agree it TO and why.","Use the scenario's numbers and facts (the valuer is the FD's sister, so assess the valuer's independence)."],
    seen:"Pharmacy, Electric, Larisa (Week 7); Software inventory, Bottle (Week 8); Superbike bank"
  },
  {
    id:"assert", cluster:"Risk and testing", title:"Assertions", freq:"med",
    marks:"Usually 1 mark per procedure linked to the right assertion.",
    asks:"Give procedures for specific assertions, or name and explain the assertions for a balance.",
    format:[
      "Balances: <b>existence, completeness, rights and obligations, accuracy/valuation and allocation</b>, plus presentation (classification, understandability).",
      "Transactions: <b>occurrence, completeness, accuracy, cut-off, classification</b>.",
      "Direction matters: <b>vouch</b> from the ledger to source documents for existence/occurrence; <b>trace</b> from source documents to the ledger for completeness."
    ],
    example:`Receivables completeness: select GDNs from before the year end, agree to sales invoices and to inclusion in the receivables ledger.<br>Rights and obligations: review bank confirmations and loan agreements for any receivables pledged as security.`,
    traps:["Circularisation and after-date cash mainly give existence (and valuation for cash received). They do not prove completeness."],
    seen:"Bottle (Week 8), Lecture 6 inventory and receivables examples"
  },
  {
    id:"circ", cluster:"Risk and testing", title:"Receivables circularisation", freq:"med",
    marks:"About 1 mark per step.",
    asks:"Describe the steps in a positive receivables circularisation.",
    format:[
      "Obtain the client's (finance director's) permission.",
      "Obtain the year-end receivables list, cast it and agree it to the receivables ledger control account.",
      "Select a sample, including nil, old, credit and large balances.",
      "Prepare letters on the client's letterhead asking customers to confirm the balance and reply <b>directly to the auditor</b> in a prepaid envelope.",
      "Have the client sign the letters; the audit team posts them.",
      "Chase non-replies with a second letter or a call; if still none, use alternative procedures (after-date cash, invoices and GDNs).",
      "Reconcile replies to the client's records and investigate differences such as cash or goods in transit."
    ],
    example:`Positive = the customer is asked to reply in all cases. Negative = reply only if they disagree (weaker evidence).`,
    traps:["The auditor, not the client, sends the letters and receives the replies."],
    seen:"Bottle (Week 8); Electric (Week 7) when circularisation is not possible"
  },
  {
    id:"se", cluster:"Completion", title:"Subsequent events", freq:"hi",
    marks:"Explanation 4–5 marks; procedures 1 mark each.",
    asks:"An event happened after the year end. Is it adjusting or non-adjusting, what procedures would you do, and do the accounts need changing?",
    format:[
      "Give the date and what happened.",
      "Ask: did the <b>condition exist at the year end</b>? Yes = adjusting (change the figures). No = non-adjusting (disclose if material).",
      "Calculate materiality: % of profit before tax and of total assets.",
      "Conclude: adjust, disclose (nature of the event + estimate of financial effect), or nothing. If it threatens going concern, it becomes adjusting.",
      "Procedures: discuss with management, inspect documents (insurance policy, legal letters, board minutes), physically inspect damaged assets, review post year-end management accounts, obtain written representations."
    ],
    example:`Flood on 28 October damaged £1.2m of PPE and inventory, after the 30 September year end. The condition did not exist at the year end, so it is non-adjusting. £1.2m is 19% of PBT (£6.2m) and 5% of total assets, so it is material: no write-down this year, but disclose the nature of the flood and the £1.2m effect.`,
    traps:["A customer going bankrupt after the year end IS adjusting: the debt was already bad at the year end.","Fire/flood/dividend declared after the year end are non-adjusting."],
    seen:"Software flood (Weeks 8–9), Milhous fire and faulty units (Lectures 7–8)"
  },
  {
    id:"prov", cluster:"Completion", title:"Provisions and contingent liabilities", freq:"med",
    marks:"Explanation 3–4 marks; procedures 1 mark each.",
    asks:"Should a provision be recognised or only disclosed, and how would you audit it?",
    format:[
      "IAS 37: recognise a provision if there is a <b>present obligation from a past event</b>, an outflow is <b>probable</b> (more likely than not) and a <b>reliable estimate</b> can be made.",
      "Possible obligation, or not probable / not measurable → disclose a contingent liability. Remote → nothing.",
      "Procedures: discuss with directors (was the obligation announced before the year end?), board minutes, legal correspondence and solicitors, recalculate the estimate, post year-end payments, written representation, review disclosure."
    ],
    example:`Redundancy provision: confirm the closure was formally announced before the year end (present obligation); obtain the calculation by employee, recalculate and agree to contracts; compare with post year-end payments; review IAS 37 disclosure.`,
    traps:["A board decision alone, not communicated before the year end, is not a present obligation."],
    seen:"Bottle redundancy (Weeks 8–9), Milhous lawsuit (Lecture 7)"
  },
  {
    id:"report", cluster:"Completion", title:"Impact on the auditor's report", freq:"hi",
    marks:"Usually 5–6 marks per issue.",
    asks:"If an issue stays unresolved, what happens to the audit opinion?",
    format:[
      "<b>Issue:</b> explain the accounting problem and the correct treatment (which standard).",
      "<b>Materiality:</b> calculate % of PBT and of total assets (5% of PBT or more is material in the course answers).",
      "<b>Management action:</b> say what they should do to fix it.",
      "<b>Judgement:</b> material but not pervasive, or material and pervasive?",
      "<b>Opinion:</b> qualified 'except for', adverse or disclaimer, plus a 'Basis for qualified opinion' paragraph straight after the opinion explaining the issue."
    ],
    example:`£390k of R&D capitalised that fails IAS 38. It is 5.5% of PBT (£7.1m) and 0.9% of assets, so material. Management should expense it. If they refuse, it is material but not pervasive: qualified 'except for' opinion with a basis for qualified opinion paragraph explaining the misstatement.`,
    traps:["Misstatement + pervasive = adverse. Can't get evidence + pervasive = disclaimer. Don't swap them.","An Emphasis of Matter does NOT modify the opinion."],
    seen:"Week 9 (Pharmacy R&D, Bottle provision, Electric going concern), Milhous (Lecture 8)"
  },
  {
    id:"gc", cluster:"Completion", title:"Going concern", freq:"hi",
    marks:"Indicators 1 mark each; procedures 1 mark each; reporting 4–5 marks.",
    asks:"Spot going concern indicators, describe the auditor's procedures and explain the effect on the report.",
    format:[
      "<b>Indicators:</b> financial (negative cash flows, net current liabilities, overdraft or loan renewal uncertain, covenant breach, late loan repayments), operating (loss of key customer, supplier or management), other (legal claims, regulation).",
      "<b>Procedures:</b> review cash flow forecasts and test the assumptions, review loan and overdraft agreements and covenants, correspondence with the bank, board minutes, post year-end trading, discuss with directors, written representations.",
      "<b>Reporting:</b> no material uncertainty → unmodified. Material uncertainty adequately disclosed → unmodified + 'Material uncertainty related to going concern' section. Not adequately disclosed → qualified (or adverse). Going concern basis inappropriate → adverse."
    ],
    example:`Electric's overdraft renewal won't be decided until after the report is signed: a material uncertainty. If disclosed adequately, unmodified opinion with a Material Uncertainty section after the basis for opinion, cross-referring to the note. If not, qualified 'except for' (material, not pervasive).`,
    traps:["The auditor does not write the going concern disclosure; management does. The auditor assesses it.","A material uncertainty section is not a modified opinion."],
    seen:"Electric (Week 9), Best Software loan covenant (Week 3), Dec 2021 C1"
  },
  {
    id:"eth", cluster:"Ethics", title:"Ethical threats and safeguards", freq:"med",
    marks:"Usually 2 marks per threat (1 explain, 1 safeguard). Four threats = 8 marks.",
    asks:"Identify threats to independence in the scenario and give a safeguard for each.",
    format:[
      "<b>Threat:</b> name it (self-interest, self-review, advocacy, familiarity, intimidation, management).",
      "<b>Explain:</b> how it could change the auditor's behaviour (reluctant to challenge, too trusting, won't admit own errors).",
      "<b>Safeguard:</b> specific: decline, rotate, separate teams, cooling-off period, independent partner review, disclose to the audit committee, resign if it can't be reduced."
    ],
    example:`Luxury weekend away offered to the audit team: <b>self-interest</b>. The team may feel indebted and avoid raising issues. Gifts are only acceptable if trivial and inconsequential, so the offer should be politely declined.`,
    traps:["Don't just name the threat. The Week 2 hint says explain how it affects the auditor's behaviour."],
    seen:"Building Co (Week 2), Wonder plc (self-study), Tigger & Co (mock MCQs)"
  }
];

/* ---------- Control bank: deficiencies by cycle ----------
   s = how it appears in a scenario, d = deficiency, c = consequence,
   r = recommended control, t = test of control                    */
window.CYCLES = [
  {
    id:"sales", name:"Sales and receivables",
    objectives:[
      "orders are recorded completely and accurately",
      "goods are only supplied to customers with good credit ratings",
      "goods are despatched promptly, in the right quantity and quality",
      "all despatches of goods are recorded",
      "all goods despatched are invoiced at the correct price",
      "discounts are only given to authorised customers at authorised rates",
      "sales are recorded in the correct period",
      "sales are recorded in the correct customer account",
      "customers are encouraged to pay promptly and overdue debts are chased",
      "credit notes are authorised and recorded"
    ],
    good:[
      "Online orders are checked automatically against inventory records before they are accepted.",
      "Sales prices are generated automatically by the invoicing system from an authorised price list.",
      "Customers sign a copy of the despatch note on delivery.",
      "A monthly aged receivables report is reviewed by the credit controller, who chases overdue balances."
    ],
    items:[
      { s:"For telephone orders, order clerks check inventory availability manually after the call and phone the customer back if goods are not available.",
        d:"Inventory availability is only checked after the order has been taken.", c:"Clerks may forget to call customers back, leading to unfulfilled orders, dissatisfied customers and lost sales.",
        r:"Order clerks should check inventory on the system during the call, before confirming the order.", t:"Observe order clerks taking telephone orders, or inspect a sample of order forms for evidence of the inventory check." },
      { s:"Clerks write order details on scrap paper during the call and fill in the pre-printed order form afterwards.",
        d:"Orders are not recorded on the order form at the time of the call.", c:"Details may be copied wrongly or lost, so the wrong goods are despatched.",
        r:"Orders should be entered directly onto the order form or system during the call and read back to the customer.", t:"Observe the order-taking process; for a sample of orders, agree details to the customer's confirmation." },
      { s:"Pre-printed order forms are not sequentially numbered and are passed by hand to the despatch department.",
        d:"Order forms are not sequentially numbered.", c:"Orders could be lost in transit and never fulfilled, with no way of detecting the gap.",
        r:"Use sequentially numbered order forms; despatch should run a sequence check and follow up any missing numbers.", t:"Inspect the despatch department's sequence checks for evidence of review and follow-up of gaps." },
      { s:"The warehouse picks goods from a daily despatch listing; goods are not compared with the original customer order.",
        d:"Goods despatched are not checked back to the original order.", c:"Wrong items or quantities may be sent, causing returns, credit notes and lost customers.",
        r:"Before despatch, an independent person should check goods picked against the original order (description, quantity, quality) and sign the despatch note.", t:"For a sample of despatch notes, inspect for the checker's signature and agree to the original order." },
      { s:"Where a discount has been agreed, the sales clerk types it onto the invoice manually.",
        d:"Sales discounts are entered manually by sales clerks.", c:"Unauthorised or wrong discounts could be given, and revenue and receivables misstated.",
        r:"Discounts should be generated by the system from authorised levels on the customer master file; manual overrides need manager approval.", t:"Inspect a sample of invoices with discounts and agree the rate to the authorised master file; review the master file change log for authorisation." },
      { s:"Because the sales team is overloaded, two administration clerks have been asked to help produce sales invoices temporarily.",
        d:"Inexperienced temporary staff are producing sales invoices.", c:"Errors in invoices, so revenue and receivables are mis- or understated.",
        r:"Recruit additional permanent sales clerks; until then, invoices prepared by temporary staff should be reviewed by an experienced sales clerk.", t:"Enquire who prepares invoices and inspect a sample of invoices for evidence of review." },
      { s:"New customers can be given credit straight away; no credit checks are carried out and credit limits are not set.",
        d:"No credit checks or credit limits for new customers.", c:"Goods may be sold to customers who cannot pay, causing irrecoverable debts and lower cash flow.",
        r:"Credit checks (references, credit agency) on all new customers, with limits authorised by the credit controller; the system should block orders that exceed the limit.", t:"Inspect a sample of new customer files for a credit check and authorised limit; attempt to enter a test order over the limit (test data)." },
      { s:"Signed despatch notes are filed by the warehouse team and are not sent to the accounts department.",
        d:"Despatch notes are not sent to accounts for invoicing.", c:"Goods could be despatched but never invoiced, so revenue and receivables are understated.",
        r:"Send a copy of each despatch note to accounts; match despatch notes to invoices and sequence-check them regularly.", t:"Sequence-check a sample of despatch notes and agree each to a sales invoice." },
      { s:"The receivables ledger is not reconciled to the control account, and customer statements are not sent.",
        d:"No reconciliation of the receivables ledger and no customer statements.", c:"Errors and fraud (e.g. teeming and lading) may go undetected.",
        r:"Reconcile the ledger to the control account monthly, reviewed by a senior person; send monthly statements to customers.", t:"Inspect a sample of monthly reconciliations for evidence of preparation and review." }
    ]
  },
  {
    id:"purch", name:"Purchases and payables",
    objectives:[
      "purchases are only made for authorised business needs",
      "orders are placed with approved suppliers at the best price",
      "goods received are checked for quantity and quality and recorded",
      "invoices are matched to orders and GRNs before payment",
      "all liabilities are recorded completely and in the correct period",
      "payments are only made for goods actually received and to genuine suppliers",
      "payments are authorised and for the correct amount",
      "supplier accounts are reconciled to supplier statements"
    ],
    good:[
      "The warehouse team agrees deliveries to the purchase order, checks quantity and quality, and completes a sequentially numbered GRN.",
      "Orders above £1,000 are authorised by the purchasing director.",
      "On receipt, each supplier invoice is matched to the related GRN."
    ],
    items:[
      { s:"Store managers cannot request goods from other stores; customers who want out-of-stock items are told to contact other stores themselves.",
        d:"No inter-branch transfer system.", c:"Customers are unlikely to chase other stores, so sales are lost, while slow-moving goods sit in other stores.",
        r:"Set up an inter-branch transfer system with a transfer form and a store-wide inventory view.", t:"Inspect a sample of transfer forms for completion and authorisation." },
      { s:"Purchase orders under £1,000 are processed by the purchase order clerk without authorisation. The same clerk also processes supplier invoices for payment.",
        d:"Orders under £1,000 are not authorised, and one clerk both orders and processes invoices.", c:"Non-business or fraudulent purchases up to £1,000 could be made and paid without detection (no segregation of duties).",
        r:"All orders should be authorised, with tiered authority limits; ordering and invoice processing should be done by different staff.", t:"For a sample of purchase orders below £1,000, inspect for authorisation; observe who processes invoices." },
      { s:"GRNs are sent to the accounts department every two weeks.",
        d:"GRNs are only sent to accounts every two weeks.", c:"Invoices cannot be matched promptly, so suppliers are paid late, discounts are lost and liabilities may be understated at the year end.",
        r:"Send GRNs to accounts daily; accounts should sequence-check GRNs to make sure none are missing.", t:"Inspect evidence of the daily sequence check and follow-up of gaps." },
      { s:"GRNs are only sent to the accounts department, not to the purchase ordering clerk.",
        d:"The ordering department is not told when goods arrive.", c:"Unfulfilled orders are not chased, leading to stock-outs and lost sales.",
        r:"Send a GRN copy to the ordering clerk, who marks the order complete and regularly reviews and chases outstanding orders.", t:"Inspect the outstanding orders report for evidence of regular review and chasing." },
      { s:"The finance director is given only the total of the payments list, which she authorises before making the bank payments.",
        d:"The finance director authorises payments by looking only at the total.", c:"Incorrect amounts or payments to fictitious suppliers could be made without detection.",
        r:"The FD should review the whole list against supporting invoices, check supplier names for duplicates or unfamiliar names, and sign the list.", t:"Inspect a sample of payment lists for the FD's signature; agree a sample of payments to invoices." },
      { s:"Due to staff shortages, supplier statement reconciliations are no longer performed.",
        d:"Supplier statement reconciliations are not done.", c:"Errors in purchases and payables (missing invoices, duplicates) go undetected.",
        r:"Reconcile supplier statements monthly for all suppliers, reviewed by a responsible official.", t:"Inspect a sample of reconciliations for preparation and review signatures." },
      { s:"Supplier invoices are posted for payment as soon as they arrive without being matched to purchase orders or GRNs.",
        d:"No three-way match before payment.", c:"The company may pay for goods it did not order or receive, or at the wrong price.",
        r:"Match each invoice to the authorised purchase order and the GRN before it is approved for payment.", t:"For a sample of paid invoices, inspect for evidence of the three-way match." },
      { s:"Any accounts clerk can add a new supplier to the payables master file.",
        d:"Changes to the supplier master file are not authorised.", c:"Fictitious suppliers could be set up and paid (fraud).",
        r:"Only a senior manager should authorise new suppliers and bank detail changes; review a monthly change report.", t:"Inspect the master file change report for evidence of authorisation and review." }
    ]
  },
  {
    id:"bank", name:"Bank and cash",
    objectives:[
      "all cash received is recorded and banked promptly",
      "payments are only made for authorised, valid liabilities",
      "cash and petty cash are safeguarded",
      "bank and cash records are reconciled regularly and differences investigated",
      "petty cash is only spent for business purposes"
    ],
    good:[
      "Petty cash is kept in a locked safe in the finance department.",
      "The finance director reviews the bank reconciliations and evidences the review."
    ],
    items:[
      { s:"Each week a list of supplier payments is produced; the finance director reviews the total and authorises it, then the financial controller processes the payments.",
        d:"Payments are authorised by reviewing only the total of the list.", c:"Incorrect or fictitious payments may be made.",
        r:"The FD should review each payment against invoices and supplier names before authorising, and sign the list.", t:"Inspect a sample of weekly payment lists for the FD's signature and agree payments to invoices." },
      { s:"Employees sign for petty cash for small purchases and are expected to return leftover cash, but no receipts are required.",
        d:"No receipts are required for petty cash spending.", c:"Cash could be spent on non-business items or misappropriated.",
        r:"Require receipts and a signed voucher for every payment; operate an imprest system reconciled by someone independent; make surprise counts.", t:"Inspect a sample of petty cash vouchers for receipts; perform a surprise petty cash count." },
      { s:"The main current account is reconciled monthly; the other three bank accounts are reconciled every four months.",
        d:"Three bank accounts are only reconciled every four months.", c:"Errors or fraud could go undetected for months.",
        r:"Reconcile all accounts monthly, with review evidenced by the FD.", t:"Inspect reconciliations for all accounts for each month, checking for review evidence." },
      { s:"The cashier records cash receipts, banks them and also prepares the bank reconciliation.",
        d:"No segregation of duties between recording cash and reconciling the bank.", c:"The cashier could take cash and hide it in the reconciliation.",
        r:"The reconciliation should be prepared by someone independent of cash handling and reviewed by a senior person.", t:"Inspect reconciliations to confirm the preparer is independent of cash recording." },
      { s:"Cash received at the branches is banked once a week.",
        d:"Cash is not banked promptly.", c:"Cash held on the premises could be stolen or misappropriated.",
        r:"Bank cash daily and intact; keep it in a safe until banked.", t:"Compare dates on cash receipt records with paying-in slips for a sample of days." }
    ]
  },
  {
    id:"payroll", name:"Payroll (likely variation)",
    objectives:[
      "only genuine employees are paid",
      "employees are paid only for work done, at authorised rates",
      "gross pay, deductions and net pay are calculated correctly",
      "tax deductions are paid to the tax authority on time",
      "payroll costs are recorded correctly in the ledger"
    ],
    good:["Employees clock in and out using an electronic swipe system."],
    items:[
      { s:"The payroll clerk can add new starters and remove leavers on the payroll system without any approval.",
        d:"Starters and leavers are not authorised by HR.", c:"Fictitious ('ghost') employees could be added and paid.",
        r:"Only HR should authorise changes to the payroll master file, using signed starter/leaver forms.", t:"For a sample of starters and leavers, inspect the authorised HR forms." },
      { s:"Overtime claimed on timesheets is paid without being approved.",
        d:"Overtime is not authorised.", c:"Employees could be paid for hours they did not work.",
        r:"Supervisors should approve timesheets and overtime before processing.", t:"Inspect a sample of timesheets for supervisor approval." },
      { s:"The payroll is paid as soon as it is calculated; nobody reviews it.",
        d:"No review of the payroll before payment.", c:"Calculation errors or fraud are not spotted.",
        r:"The FD should review the payroll against the prior month and budget, investigate variances and sign it before payment.", t:"Inspect payroll reports for evidence of the FD's review." },
      { s:"Pay rate changes are entered by the payroll clerk based on emails from managers.",
        d:"Pay rate changes are not formally authorised.", c:"Employees could be overpaid, deliberately or by mistake.",
        r:"Pay rate changes should be authorised in writing by HR and a senior manager.", t:"Inspect a sample of rate changes for written authorisation." }
    ]
  },
  {
    id:"inv", name:"Inventory (likely variation)",
    objectives:[
      "inventory is safeguarded from theft and damage",
      "recorded inventory agrees to physical inventory",
      "inventory movements are authorised and recorded",
      "slow-moving and damaged inventory is identified and written down",
      "cut-off is correct at the year end"
    ],
    good:["Count teams work in pairs, with one person counting and the other recording."],
    items:[
      { s:"Goods continued to be received and despatched while the year-end inventory count was taking place.",
        d:"Goods moved in and out during the count.", c:"Items could be double-counted or missed, misstating inventory.",
        r:"Stop movements during the count; if unavoidable, segregate and clearly record goods in transit and note the last GRN and GDN numbers.", t:"Attend the count, observe that movements are stopped and record the last GRN/GDN numbers for cut-off testing." },
      { s:"Count sheets are not sequentially numbered and the warehouse staff count the areas they work in.",
        d:"Count sheets are not controlled and counters are not independent.", c:"Sheets could be lost, and staff could hide shortages in their own area.",
        r:"Use sequentially numbered count sheets, issued and returned under control; counters should be independent of the area counted.", t:"Observe the count and inspect the sheet sequence log." },
      { s:"There is no review of slow-moving or damaged inventory.",
        d:"Slow-moving and damaged items are not identified.", c:"Inventory could be overvalued above net realisable value.",
        r:"Review an aged inventory report regularly and flag damaged goods during counts for write-down.", t:"Inspect the aged inventory report for evidence of review and write-down decisions." },
      { s:"The warehouse has no access restrictions and no CCTV.",
        d:"Poor physical security over inventory.", c:"Inventory could be stolen.",
        r:"Restrict access to authorised staff, install CCTV and alarms.", t:"Observe access controls during a visit." }
    ]
  },
  {
    id:"nca", name:"Non-current assets (likely variation)",
    objectives:[
      "capital expenditure is authorised",
      "all assets are recorded in an asset register that agrees to the ledger",
      "assets exist and are safeguarded",
      "disposals are authorised and recorded",
      "depreciation is calculated correctly using reasonable useful lives"
    ],
    good:["Capital expenditure above £10,000 is approved by the board."],
    items:[
      { s:"There is no non-current asset register; assets are recorded only in the general ledger.",
        d:"No asset register.", c:"Assets could be lost or stolen without detection, and depreciation may be wrong.",
        r:"Maintain an asset register and reconcile it to the general ledger monthly.", t:"Inspect the monthly reconciliation for evidence of review." },
      { s:"Assets are never physically checked against the records.",
        d:"No physical verification of assets.", c:"Missing or scrapped assets stay on the books, overstating assets.",
        r:"Carry out periodic physical checks by someone independent and investigate differences.", t:"Inspect records of physical checks and follow-up." },
      { s:"Department managers can dispose of equipment without approval.",
        d:"Disposals are not authorised.", c:"Assets could be sold below value or stolen; the register is not updated.",
        r:"Require authorised disposal forms and update the register promptly.", t:"For a sample of disposals, inspect authorised forms and agree to the register." },
      { s:"Useful lives were set when the assets were bought and have never been reviewed.",
        d:"Useful lives are not reviewed.", c:"Depreciation may be misstated (IAS 16 requires an annual review).",
        r:"Review useful lives and residual values annually, approved by the FD.", t:"Inspect evidence of the annual review." }
    ]
  }
];

/* ---------- Substantive procedures bank ---------- */
window.SUBSTANTIVE = [
  { id:"rec", name:"Trade receivables", src:"Electric (Wk 7), Bottle (Wk 8)", procs:[
    ["Obtain the aged receivables listing, cast it and agree to the receivables control account and trial balance.","Accuracy / completeness"],
    ["Perform a positive circularisation of a sample of balances and reconcile replies.","Existence, rights"],
    ["Review after-date cash receipts for a sample of year-end balances.","Existence, valuation"],
    ["Review the aged listing for old or slow balances and discuss recoverability with the credit controller.","Valuation"],
    ["Review customer correspondence and board minutes for disputed or doubtful balances.","Valuation"],
    ["Recalculate the allowance for doubtful debts and compare it to potentially irrecoverable balances.","Valuation"],
    ["Calculate receivable days and compare to prior year; investigate significant changes.","Valuation (analytical)"],
    ["Inspect post year-end credit notes for returns relating to pre year-end sales.","Existence / cut-off"],
    ["Select GDNs before and after the year end and agree to the correct period in the ledger.","Cut-off, completeness"],
    ["Review bank confirmations and loan agreements for receivables pledged as security.","Rights and obligations"],
    ["Review the ledger for credit balances and consider reclassifying them as payables.","Presentation"]
  ]},
  { id:"bank", name:"Bank and cash", src:"Electric (Wk 7), Superbike (L5)", procs:[
    ["Obtain a bank confirmation letter for all accounts.","Existence, rights, completeness"],
    ["Agree all accounts on the confirmation to the reconciliations and trial balance.","Completeness"],
    ["Obtain the year-end bank reconciliation, cast it and agree the bank balance to the statement and the confirmation.","Accuracy, existence"],
    ["Agree the cashbook balance on the reconciliation to the year-end cashbook.","Accuracy"],
    ["Trace outstanding lodgements to the pre year-end cashbook and post year-end bank statements.","Existence / cut-off"],
    ["Trace unpresented cheques to the post year-end statements; investigate unusual delays.","Completeness / cut-off"],
    ["Examine old unpresented cheques to see whether they should be written back.","Valuation"],
    ["Review the cashbook and statements for large or unusual transfers around the year end (window dressing).","Cut-off"],
    ["Check the confirmation for security given or rights of set-off that need disclosure.","Presentation"],
    ["Review classification of overdrafts as current liabilities.","Presentation"]
  ]},
  { id:"inv", name:"Inventory valuation", src:"Software (Wk 8), Tumult (L6)", procs:[
    ["Attend the year-end count; observe controls and perform test counts both ways (sheets → floor, floor → sheets).","Existence, completeness"],
    ["For a sample of items, agree raw material cost to purchase invoices, labour to timesheets, and check overheads are production-related.","Valuation"],
    ["Compare cost with post year-end sales invoices to check NRV is above cost.","Valuation"],
    ["Review aged inventory reports for slow-moving items and discuss write-downs with management.","Valuation"],
    ["For work in progress, agree stage of completion to count records and assess costs to complete.","Valuation"],
    ["For damaged items (e.g. bespoke batch cost £562k, NRV £115k), review plans to sell and confirm the £447k write-down.","Valuation"],
    ["Follow up last GRN/GDN numbers from the count to check cut-off.","Cut-off"],
    ["Review purchase invoices/agreements for goods held for third parties.","Rights and obligations"]
  ]},
  { id:"rd", name:"Research and development (IAS 38)", src:"Pharmacy (Wk 7)", procs:[
    ["Obtain and cast the intangibles schedule (opening, additions, amortisation, closing) and agree to the TB.","Accuracy"],
    ["For each project, discuss stage of development and whether it was capitalised or expensed.","Classification"],
    ["For capitalised projects, confirm technical feasibility (feasibility reports, development managers).","Existence / valuation"],
    ["Review market research to confirm the product can be sold and will bring future benefits.","Valuation"],
    ["Agree costs to invoices and timesheets; for research costs agree they were expensed.","Accuracy, classification"],
    ["Discuss the reasonableness of the four-year useful life.","Valuation"],
    ["Recalculate amortisation, checking it starts only when production begins.","Accuracy"],
    ["Review disclosures against IAS 38.","Presentation"]
  ]},
  { id:"dep", name:"PPE: depreciation and useful lives", src:"Pharmacy (Wk 7)", procs:[
    ["Discuss with management the reasons for changes to useful lives, rates, methods and residual values.","Valuation"],
    ["Compare revised lives and rates with industry norms and knowledge of the business.","Valuation"],
    ["Review capital expenditure budgets to see whether asset lives match planned replacement.","Valuation"],
    ["Recalculate depreciation for a sample of assets using the new rates.","Accuracy"],
    ["Perform a proof in total for categories with few additions or disposals.","Accuracy (analytical)"],
    ["Review profits/losses on disposal as an indicator of whether rates are reasonable.","Valuation"],
    ["Review disclosure of the change in estimate (IAS 16 / IAS 8).","Presentation"]
  ]},
  { id:"ppe", name:"PPE: additions, existence and title", src:"Dunbat Golf Club (L6)", procs:[
    ["Agree the asset register to the general ledger.","Completeness, accuracy"],
    ["Agree opening balances to last year's audited accounts.","Accuracy"],
    ["Select assets from the register and physically inspect them.","Existence"],
    ["Select assets seen on site and trace to the register.","Completeness"],
    ["Agree additions to purchase invoices and cashbook.","Existence, valuation, rights"],
    ["Inspect title deeds or registration documents.","Rights and obligations"],
    ["Agree disposals to sales invoices and recalculate profit or loss on disposal.","Accuracy"],
    ["Review repairs expense for capital items wrongly expensed (and vice versa).","Completeness, classification"]
  ]},
  { id:"reval", name:"PPE: revaluation", src:"Larisa (Wk 7)", procs:[
    ["Obtain the schedule of revalued assets, cast it and agree to the TB and financial statements.","Accuracy"],
    ["Assess the valuer's competence: qualifications, professional membership, experience.","Valuation"],
    ["Assess the valuer's objectivity: the valuer is the FD's sister, so consider any financial interest.","Valuation"],
    ["Agree revalued amounts to the valuation report.","Valuation"],
    ["Check that all assets in the same class were revalued (IAS 16).","Valuation"],
    ["Recalculate the revaluation surplus and agree it to equity.","Accuracy"],
    ["Recalculate depreciation on the revalued amounts.","Accuracy"],
    ["Review IAS 16 revaluation disclosures.","Presentation"]
  ]},
  { id:"loan", name:"Bank loan", src:"Larisa (Wk 7), Best Software (Wk 3)", procs:[
    ["Agree the opening balance to the prior-year file.","Accuracy"],
    ["Agree loan receipts and repayments to the cashbook and bank statements.","Existence, accuracy"],
    ["Obtain direct confirmation of the balance and any security from the lender.","Existence, completeness"],
    ["Review the loan agreement for covenants and recalculate them for breaches.","Presentation (GC risk)"],
    ["Recalculate interest and agree to the loan agreement; check accruals.","Completeness"],
    ["Review bank correspondence for late payment penalties.","Completeness"],
    ["Check the current / non-current split and disclosure.","Presentation"]
  ]},
  { id:"bonus", name:"Directors' bonuses", src:"Pharmacy (Wk 7)", procs:[
    ["Obtain and cast the schedule of bonuses and agree to the amounts disclosed.","Accuracy"],
    ["Recalculate each bonus (5% of net assets excluding intangibles) and agree terms to directors' contracts.","Accuracy"],
    ["Agree payments to payroll records, the cashbook and bank statements.","Occurrence"],
    ["Confirm the bonus is accrued as a year-end liability.","Completeness, cut-off"],
    ["Review board minutes for any further amounts agreed.","Completeness"],
    ["Obtain a written representation on the completeness of directors' remuneration.","Completeness"],
    ["Review disclosure by director against local legislation.","Presentation"]
  ]},
  { id:"prov", name:"Redundancy provision", src:"Bottle (Wk 8)", procs:[
    ["Discuss with directors whether the closure was formally announced before the year end (present obligation).","Existence"],
    ["Inspect announcement documents and board minutes.","Existence"],
    ["Obtain the calculation by employee, cast it and agree to the TB.","Accuracy"],
    ["Recalculate and agree components to employee contracts.","Valuation"],
    ["Compare post year-end payments with the amount provided.","Valuation"],
    ["Obtain written representation on completeness.","Completeness"],
    ["Review IAS 37 disclosure.","Presentation"]
  ]},
  { id:"pay", name:"Trade payables", src:"Lecture 6", procs:[
    ["Agree the payables list to the general ledger and financial statements.","Completeness, accuracy"],
    ["Reconcile supplier statements to ledger balances for a sample of suppliers.","Completeness, existence"],
    ["Inspect after-date payments and invoices received after the year end for unrecorded liabilities.","Completeness"],
    ["Select GRNs just before the year end and check they are in payables.","Cut-off"],
    ["Compare payables and accruals with the prior year list; investigate missing suppliers.","Completeness (analytical)"]
  ]},
  { id:"rev", name:"Revenue", src:"Lecture 6", procs:[
    ["Select GDNs before and after the year end and check revenue is in the correct period.","Cut-off"],
    ["Recalculate discounts and sales tax on a sample of invoices.","Accuracy"],
    ["Trace a sample of customer orders to despatch notes and sales invoices.","Completeness"],
    ["Inspect post year-end credit notes for reversals of year-end sales.","Occurrence"],
    ["Compare revenue and gross margin to prior year and budget; investigate differences.","Occurrence, completeness (analytical)"]
  ]}
];

/* ---------- Audit risk bank (used by the practice generator) ---------- */
window.RISKS = [
  { f:"The previous finance director was dismissed during the year after it was found he had claimed fraudulent expenses for eight years.",
    r:"He may have made other fraudulent transactions that are still in the accounts. Expenses could be misstated.",
    a:"Ask the new FD what was done to identify other frauds; maintain professional scepticism and extend testing of transactions he authorised." },
  { f:"The new finance director joined from a bank and has no experience of this industry.",
    r:"She may lack the knowledge to prepare the financial statements correctly, increasing the risk of errors, especially in judgements.",
    a:"Pay close attention to changes in accounting policies and to key judgements and estimates made this year." },
  { f:"£1.5m spent developing new products is all included in intangible assets, although projects are at different stages.",
    r:"Projects not meeting the IAS 38 criteria should be expensed. Intangibles and profit may be overstated.",
    a:"Obtain a breakdown by project and test each against the IAS 38 criteria; agree costs to invoices; review feasibility reports." },
  { f:"A new £1.7m eight-year bank loan was taken out during the year.",
    r:"The loan may not be split correctly between current and non-current liabilities, and finance costs may be omitted, overstating profit.",
    a:"Agree the receipt to bank statements; review the split and disclosure; recalculate interest and agree to the loan agreement." },
  { f:"The loan has a covenant requiring a minimum profit level.",
    r:"There is an incentive to overstate profit. If breached, the loan becomes repayable, so it would be a current liability and there may be going concern issues.",
    a:"Recalculate covenants; review cash flow forecasts; be sceptical of profit-increasing judgements; review loan classification." },
  { f:"After the year end, sales returns rose sharply; £0.6m of goods sold before the year end were returned in the first month.",
    r:"Revenue may be overstated and inventory understated if the returns have not been reversed.",
    a:"Review post year-end returns and credit notes and confirm that pre year-end sales were reversed; discuss the reason with management (NRV)." },
  { f:"Goods were moving in and out of the warehouse during the year-end inventory count.",
    r:"Goods could have been counted twice or missed, so inventory may be over- or understated.",
    a:"Follow GRNs and GDNs from the count date through to the inventory records to confirm correct inclusion." },
  { f:"A profit on disposal of £250,000 was recorded on surplus plant.",
    r:"The profit may be miscalculated, overstating profit, and large disposal profits suggest depreciation rates are too high.",
    a:"Recalculate the profit on disposal; agree proceeds; discuss the depreciation policy with the FD." },
  { f:"Just before the count, bespoke items costing £562,000 failed quality checks; management expects to sell them for £115,000.",
    r:"Inventory must be at the lower of cost and NRV. Inventory may be overstated by £447,000.",
    a:"Review the write-down, discuss plans to sell, and check post year-end sales invoices for the items." },
  { f:"All property was revalued this year by a valuer who is the sister of the finance director.",
    r:"The valuer may not be objective, and not all assets in the class may have been revalued. PPE may be misstated.",
    a:"Assess the valuer's competence and objectivity; agree values to the report; check all assets in the class were revalued; recalculate the surplus." },
  { f:"The company changed the useful lives and residual values of many assets this year, significantly changing depreciation.",
    r:"Depreciation may be misstated if the new estimates are not reasonable, possibly to manage profit.",
    a:"Discuss the rationale; compare to industry norms and replacement plans; recalculate depreciation for a sample." },
  { f:"Directors receive a bonus of 5% of net assets (excluding intangibles).",
    r:"Directors have an incentive to overstate net assets; the bonus must also be accrued and disclosed.",
    a:"Be sceptical of judgements affecting net assets; recalculate the bonus; confirm the accrual and disclosure." },
  { f:"The overdraft, essential for daily operations, is due for renewal after the year end and the bank has not yet decided.",
    r:"There may be a material uncertainty over going concern that needs adequate disclosure.",
    a:"Review correspondence with the bank, cash flow forecasts and board minutes; assess the adequacy of disclosures." },
  { f:"The company was late paying its August and September loan repayments.",
    r:"This indicates cash flow problems and possible going concern issues; penalties may not be recorded; the loan may need to be shown as current.",
    a:"Review bank correspondence for penalties and defaults; review cash flow forecasts; confirm classification." },
  { f:"Receivables circularisation will not be done this year because response rates were low.",
    r:"Detection risk increases for the existence of receivables.",
    a:"Perform alternative procedures: after-date cash receipts and agreeing balances to invoices and GDNs." },
  { f:"A major customer went into liquidation after the year end owing £0.6m, which is still in receivables.",
    r:"This is an adjusting event; receivables and profit are overstated if not written off.",
    a:"Confirm the liquidation date and amount; review correspondence; ensure the balance is written off or provided for." },
  { f:"This is the firm's first year auditing the company.",
    r:"Detection risk is higher: the team lacks knowledge of the client and opening balances may be misstated.",
    a:"Contact the previous auditor and review their working papers; extend testing of opening balances; allow more time for planning." },
  { f:"Allowance for doubtful debts rose from £321,000 to £508,000, and receivables rose from £3.1m to £4m.",
    r:"Receivables may still be overstated if the allowance is not sufficient; or the allowance may be wrongly estimated.",
    a:"Recalculate receivable days; review the aged listing and after-date cash; assess the allowance against irrecoverable balances." },
  { f:"A new accounting system was introduced halfway through the year.",
    r:"Data could have been lost or wrongly transferred, and controls over the new system are untested.",
    a:"Test the transfer of balances from the old system to the new; document and test controls over the new system." },
  { f:"Management wants the audit completed in six weeks, two weeks earlier than last year.",
    r:"Detection risk increases because of time pressure.",
    a:"Plan carefully, allocate experienced staff, do more work at the interim visit, and agree deadlines with management." },
  { f:"A significant amount of inventory is held at a third-party warehouse.",
    r:"Inventory may not exist or may not be owned by the company.",
    a:"Obtain direct confirmation from the warehouse; consider attending a count there." }
];

/* ---------- Report impact templates (practice generator) ----------
   kind: "mis" (misstatement) | "scope" (unable to obtain evidence) | "gc"
   pervasive: true/false/null(decided by generator)                          */
window.REPORT_ISSUES = [
  { kind:"mis", t:"Development costs of £{X} were capitalised, but the project does not meet the IAS 38 criteria. The finance director refuses to expense them.",
    fix:"Remove the amount from intangibles and expense it (IAS 38)." },
  { kind:"mis", t:"The audit team calculates the redundancy provision should be £{X} higher than recorded. The directors will not adjust.",
    fix:"Increase the provision to the correct amount (IAS 37)." },
  { kind:"mis", t:"A customer owing £{X} went into liquidation shortly after the year end. Management will not write the balance off.",
    fix:"Write off or provide for the receivable: it is an adjusting event (IAS 10)." },
  { kind:"mis", t:"Inventory with a cost of £{X} is obsolete and has no realisable value, but management will not write it down.",
    fix:"Write inventory down to NRV (IAS 2)." },
  { kind:"mis", t:"Depreciation of £{X} has not been charged on a new building. Management will not correct it.",
    fix:"Charge the depreciation (IAS 16)." },
  { kind:"scope", t:"A fire destroyed the sales records for two months of the year. Revenue of £{X} cannot be verified by any other procedure.",
    fix:"Management cannot fix this; the auditor tries alternative procedures." },
  { kind:"scope", t:"The auditors were appointed after the year end and could not attend the inventory count. Inventory of £{X} cannot be verified by alternative procedures.",
    fix:"Management cannot fix this; the auditor tries alternative procedures (e.g. a later count rolled back)." },
  { kind:"gc_adequate", t:"The company's main loan facility expires after the year end and renewal is uncertain. The directors have included full, clear disclosure of the material uncertainty.",
    fix:"No change needed: the uncertainty is adequately disclosed." },
  { kind:"gc_inadequate", t:"Renewal of the company's overdraft is uncertain, creating a material uncertainty over going concern. The directors refuse to disclose it.",
    fix:"Disclose the material uncertainty in the notes." }
];

/* ---------- Subsequent events sorter ---------- */
window.EVENTS = [
  ["A major customer went into liquidation three weeks after the year end, owing a material balance.","adj","The customer was already unable to pay at the year end, so the condition existed then."],
  ["A fire after the year end destroyed 70% of inventory held for sale; going concern is not affected.","non","The fire happened after the year end, so the condition did not exist at the reporting date. Disclose if material."],
  ["Inventory held at the year end was sold after the year end for less than its cost.","adj","It is evidence of the NRV of inventory at the year end."],
  ["A court case that was ongoing at the year end was settled after the year end for more than the provision.","adj","The obligation existed at the year end; the settlement gives evidence of its amount."],
  ["The directors declared a dividend after the year end.","non","IAS 10: dividends declared after the reporting period are not a liability at the year end. Disclose."],
  ["A flood at the offsite warehouse a month after the year end damaged £1.2m of assets with no insurance cover.","non","The flood happened after the year end. Material, so disclose the nature and financial effect."],
  ["After the year end, the auditors discovered that the inventory count had been overstated by fraud.","adj","Discovery of fraud or errors showing the accounts were wrong at the year end."],
  ["The company bought another business two months after the year end.","non","A new transaction after the year end. Disclose if material."],
  ["After the year end, the company issued new shares to raise cash.","non","New event after the year end. Disclose if material."],
  ["After the year end, it became clear that the company will cease trading because its bank withdrew funding.","adj","If the going concern basis is no longer appropriate, the accounts must be prepared on a different basis: adjusting."],
  ["A government ban on one of the company's products came in after the year end, making year-end inventory of it unsaleable.","non","The ban is a new condition after the year end (Lecture 7 timeline example). Consider disclosure; review going concern."],
  ["Sales returns after the year end related to goods sold before the year end.","adj","They show that revenue recorded before the year end did not occur as stated."],
  ["A customer sued the company after the year end for damages from a faulty product sold before the year end.","adj","The faulty sale (past event) happened before the year end. If a provision is required under IAS 37 it is adjusting; otherwise disclose a contingent liability."],
  ["The final bonus for the year was agreed by the board after the year end, based on year-end profits.","adj","Gives evidence of a liability that existed at the year end."],
  ["Exchange rates moved significantly after the year end.","non","Market changes after the reporting date reflect conditions that arose later."]
];

/* ---------- Opinion decision table ---------- */
window.OPINIONS = [
  ["No material misstatement, sufficient evidence","Unmodified","No extra paragraph"],
  ["Material misstatement, NOT pervasive","Qualified ('except for')","Basis for qualified opinion"],
  ["Material misstatement, pervasive","Adverse","Basis for adverse opinion"],
  ["Cannot obtain sufficient evidence, material but NOT pervasive","Qualified ('except for')","Basis for qualified opinion"],
  ["Cannot obtain sufficient evidence, material and pervasive","Disclaimer of opinion","Basis for disclaimer of opinion"],
  ["Going concern material uncertainty, adequately disclosed","Unmodified","'Material uncertainty related to going concern' section"],
  ["Going concern material uncertainty, NOT adequately disclosed","Qualified or adverse","Basis for qualified / adverse opinion"],
  ["Going concern basis not appropriate","Adverse","Basis for adverse opinion"],
  ["Matter properly disclosed that users need to notice","Unmodified","Emphasis of matter paragraph (ISA 706)"]
];

/* ---------- Flashcards (Section A) ---------- */
window.FLASH_A = {
  formats: { name:"Answer formats for each question type", cards:[
    {sub:"Deficiencies", front:"The 3-part format for a control deficiency", back:"<b>Deficiency</b> (what happens now, from the scenario) → <b>consequence</b> (what could go wrong for the business or accounts) → <b>recommendation</b> (specific control: who, what, how often). 4 marks: 2 + 2."},
    {sub:"Tests of control", front:"How to write a test of control", back:"Tool (inspect / observe / reperform / enquire) + what you look at + the evidence you want. E.g. 'For a sample of POs, inspect for the purchasing director's signature.'"},
    {sub:"Control objectives", front:"How every control objective starts", back:"'To ensure that…' then an outcome, e.g. 'goods are only supplied to customers with good credit ratings'. 1 mark each."},
    {sub:"Audit risk", front:"The 4 parts of an audit risk answer", back:"Scenario fact → balance at risk and why (which IAS) → over/understated → specific auditor response."},
    {sub:"Substantive procedures", front:"The shape of a substantive procedure", back:"Verb + document + purpose. Start with schedule → cast → agree to TB, then target the scenario's risk, end with disclosure / written rep."},
    {sub:"Subsequent events", front:"The question to ask for every subsequent event", back:"Did the CONDITION exist at the year end? Yes → adjusting. No → non-adjusting, disclose if material. Then calculate materiality."},
    {sub:"Report impact", front:"The 5 steps for 'impact on the auditor's report'", back:"Issue + correct treatment → materiality % (PBT, assets) → what management should do → material vs pervasive → opinion type + basis paragraph placement."},
    {sub:"Ethics", front:"The 3 parts of an ethical threat answer", back:"Name the threat → explain how it could affect the auditor's behaviour → specific safeguard."},
    {sub:"Documentation", front:"The 3 methods for documenting controls", back:"Narrative notes, flowcharts, questionnaires (ICQ / ICEQ). Walk-through test afterwards confirms the record."},
    {sub:"Circularisation", front:"Who sends the letters and who receives the replies in a circularisation?", back:"The auditor sends them (signed by the client, on client letterhead) and replies come directly to the auditor."}
  ]},
  controls: { name:"Internal control concepts", cards:[
    {front:"ISA 315 definition of internal control", back:"A process, effected by the board, management and other personnel, designed to provide reasonable assurance about achieving objectives in: reliability of financial reporting, effectiveness and efficiency of operations, compliance with laws and regulations."},
    {front:"The 5 components of internal control", back:"Control environment · entity's risk assessment process · information system · control activities · monitoring of controls."},
    {front:"The control environment", back:"The overall attitude and actions of management: philosophy and operating style, integrity and ethical values, commitment to competence, organisational structure, HR policies. 'Tone at the top'."},
    {front:"The main control activities", back:"Authorisation · performance reviews · information processing (completeness and accuracy, e.g. sequence checks) · physical controls · segregation of duties."},
    {front:"Segregation of duties: which functions to separate", back:"Authorisation, execution, custody of assets and recording. No one person should handle a transaction from start to finish."},
    {front:"General controls vs application controls", back:"General: over the whole IT environment (system development and maintenance, organisational, security, quality assurance). Application: over individual programs (valid, complete, accurate processing, e.g. arithmetic checks, matching to master files)."},
    {front:"Design deficiency vs operating deficiency", back:"Design: the control as designed would not prevent the problem (e.g. one person can open the vault alone). Operating: a well-designed control isn't applied consistently (e.g. access granted without authorisation)."},
    {front:"The steps in auditing controls (Lecture 4)", back:"Identify and understand relevant controls → decide which to test → assess design → decide how to test (nature, timing, extent) → test the controls."},
    {front:"Why test controls at all?", back:"If controls are effective, control risk is lower, so the auditor can accept higher detection risk and do less substantive testing. Substantive testing can be reduced but never eliminated."},
    {front:"ICQ vs ICEQ", back:"ICQ: asks whether specific controls exist (yes/no). ICEQ: key questions that evaluate whether controls achieve their objectives; used after recording the system."},
    {front:"Walk-through test", back:"Following a transaction through the system to confirm the auditor's understanding and documentation are correct. Done before tests of control; gives no evidence on balances."},
    {front:"ISA 265", back:"Communicating deficiencies in internal control: significant deficiencies must be reported in writing to those charged with governance (the management letter)."}
  ]},
  assertions: { name:"Assertions and evidence", cards:[
    {front:"Assertions about account balances", back:"Existence · completeness · rights and obligations · accuracy, valuation and allocation."},
    {front:"Assertions about classes of transactions", back:"Occurrence · completeness · accuracy · cut-off · classification."},
    {front:"Presentation assertions", back:"Occurrence and rights · completeness · accuracy and valuation · classification and understandability."},
    {front:"Vouching vs tracing", back:"Vouching: ledger → source document, tests existence/occurrence. Tracing: source document → ledger, tests completeness."},
    {front:"The procedures for obtaining evidence", back:"Inspection of records/documents · inspection of tangible assets · observation · enquiry · confirmation · recalculation · reperformance · analytical procedures."},
    {front:"Recalculation vs reperformance", back:"Recalculation: checking the arithmetic of documents or records. Reperformance: the auditor independently carries out a control or procedure the client did."},
    {front:"Sufficient vs appropriate evidence", back:"Sufficient = quantity (more needed when risk is higher; less when quality is higher). Appropriate = quality: relevance and reliability."},
    {front:"More reliable evidence is…", back:"External, from an independent source, produced by an effective system, obtained directly by the auditor, documentary, original, about the past, corroborated by other evidence."},
    {front:"Three stages where analytical procedures are used", back:"Preliminary (planning), substantive analytical procedures (testing), final analytical procedures (overall review)."},
    {front:"Attending the inventory count mainly tests…", back:"Existence (floor → sheets also tests completeness). Also observe condition (valuation) and record cut-off details."},
    {front:"After-date cash receipts test…", back:"Existence and valuation (recoverability) of receivables."},
    {front:"Reviewing loan agreements for pledged receivables tests…", back:"Rights and obligations."}
  ]},
  completion: { name:"Completion, going concern and reporting", cards:[
    {front:"Adjusting event", back:"Gives evidence of a condition that existed at the year end. Change the figures. E.g. customer insolvent after year end; inventory sold below cost; discovery of fraud; going concern no longer appropriate."},
    {front:"Non-adjusting event", back:"A condition that arose after the year end. Disclose if material (nature + estimate of financial effect). E.g. fire, flood, dividend declared, acquisition, share issue."},
    {front:"ISA 560 auditor responsibilities", back:"Obtain sufficient appropriate evidence that events up to the date of the auditor's report are identified and properly reflected; respond to facts that become known after that date."},
    {front:"IAS 37: when to recognise a provision", back:"Present obligation from a past event + probable outflow (more likely than not) + reliable estimate."},
    {front:"Contingent liability", back:"Possible obligation confirmed only by uncertain future events, or a present obligation where outflow isn't probable or can't be measured reliably. Disclose, don't recognise (unless remote: nothing)."},
    {front:"Material but not pervasive misstatement", back:"Qualified 'except for' opinion + 'Basis for qualified opinion' paragraph after the opinion."},
    {front:"Material and pervasive misstatement", back:"Adverse opinion: the financial statements do NOT give a true and fair view."},
    {front:"Material and pervasive inability to obtain evidence", back:"Disclaimer of opinion: the auditor does not express an opinion."},
    {front:"Going concern: material uncertainty adequately disclosed", back:"Unmodified opinion + 'Material uncertainty related to going concern' section, cross-referring to the disclosure note."},
    {front:"Going concern: material uncertainty NOT adequately disclosed", back:"Qualified (or adverse) opinion: the disclosure is a material misstatement."},
    {front:"Emphasis of matter", back:"A paragraph drawing attention to something properly presented or disclosed that is fundamental to users' understanding. The opinion is NOT modified (ISA 706)."},
    {front:"ISA 450: three types of misstatement", back:"Factual (no doubt), judgemental (management's estimates the auditor disagrees with), projected (extrapolated from a sample)."},
    {front:"ISA 580 written representations", back:"Management confirms it has fulfilled its responsibility for the financial statements and provided all information; supports other evidence. Not a substitute for evidence that should be available."},
    {front:"Rule of thumb for materiality in the course answers", back:"5% of profit before tax or more = material (also 1–2% of total assets). Planning materiality 5–10% of PBT; performance materiality 50–75% of that."}
  ]},
  ethics: { name:"Ethics for Section A", cards:[
    {front:"Self-interest threat", back:"A financial or other interest could influence judgement. E.g. high fee dependence, gifts, overdue fees, a family relationship with client staff, a loan to/from the client."},
    {front:"Self-review threat", back:"The auditor reviews work the firm did. E.g. preparing the accounts, a former client employee joining the audit team, a secondment to the client."},
    {front:"Advocacy threat", back:"The auditor promotes the client's position. E.g. attending meetings with potential investors, acting for the client in a dispute."},
    {front:"Familiarity threat", back:"A close or long relationship makes the auditor too sympathetic or trusting. E.g. long tenure, friendship with the FD, a former audit manager now the client's FD."},
    {front:"Intimidation threat", back:"Pressure (actual or perceived) stops the auditor acting objectively. E.g. 'finish quickly with minimal questions or lose the non-audit work'."},
    {front:"Management threat (FRC Ethical Standard)", back:"The auditor makes management decisions. E.g. deciding to close a division, designing accounting systems."},
    {front:"Safeguards for long association", back:"Rotate the engagement partner and senior staff; independent (engagement quality) review."},
    {front:"The 15% fee rule used in the course", back:"If fees from one client exceed 15% of the firm's income for two consecutive years, disclose to those charged with governance and consider safeguards (independent review) or whether to continue."},
    {front:"Gifts and hospitality", back:"Only acceptable if clearly trivial and inconsequential. Otherwise decline."},
    {front:"Ex-client employee joining the audit firm", back:"Must not work on that audit until a cooling-off period has passed; appoint someone else (e.g. a different review partner)."}
  ]}
};

/* ---------- Active recall topics (Section A) ---------- */
window.RECALL_A = [
  { id:"doc", name:"Documenting controls: methods, advantages and disadvantages", points:[
    "Narrative notes: written description of the system and controls at each stage",
    "Narrative advantage: simple; interviews with staff are easily written up",
    "Narrative disadvantage: cumbersome for complex systems",
    "Flowcharts: diagram with standard symbols showing documents, controls and the sequence of events",
    "Flowchart advantage: whole system in one diagram, easy to see gaps",
    "Flowchart disadvantage: amendments may require redrawing the whole chart",
    "Questionnaires: ICQ (do controls exist?) and ICEQ (are they effective?)",
    "Questionnaire advantage: all controls considered, missing controls highlighted",
    "Questionnaire disadvantage: standard questions may miss unusual controls",
    "Walk-through test confirms the documented system is correct"
  ]},
  { id:"ic", name:"Internal control: definition, components and activities", points:[
    "ISA 315 definition: a process by the board, management and staff giving reasonable assurance",
    "Three objectives: financial reporting, operations, compliance",
    "Control environment",
    "Entity's risk assessment process",
    "Information system",
    "Control activities",
    "Monitoring of controls",
    "Activities: authorisation",
    "Activities: performance reviews / reconciliations",
    "Activities: information processing (sequence checks, matching)",
    "Activities: physical controls",
    "Activities: segregation of duties",
    "General vs application IT controls"
  ]},
  { id:"salesobj", name:"Sales cycle: 8 control objectives", points: CYCLES[0].objectives.map(o=>"To ensure that "+o) },
  { id:"purchdef", name:"Purchases cycle: common deficiencies and controls", points: CYCLES[1].items.map(i=>`<b>${i.d}</b> → ${i.r}`) },
  { id:"bankdef", name:"Bank and cash: deficiencies and controls", points: CYCLES[2].items.map(i=>`<b>${i.d}</b> → ${i.r}`) },
  { id:"rec", name:"Substantive procedures: trade receivables", points: SUBSTANTIVE[0].procs.map(p=>`${p[0]} <span class="muted small">(${p[1]})</span>`) },
  { id:"bank", name:"Substantive procedures: bank and cash", points: SUBSTANTIVE[1].procs.map(p=>`${p[0]} <span class="muted small">(${p[1]})</span>`) },
  { id:"inv", name:"Substantive procedures: inventory valuation", points: SUBSTANTIVE[2].procs.map(p=>`${p[0]} <span class="muted small">(${p[1]})</span>`) },
  { id:"rd", name:"Substantive procedures: R&D (IAS 38)", points: SUBSTANTIVE[3].procs.map(p=>p[0]) },
  { id:"reval", name:"Substantive procedures: PPE revaluation", points: SUBSTANTIVE[6].procs.map(p=>p[0]) },
  { id:"circ", name:"Steps in a positive receivables circularisation", points:[
    "Obtain the client's permission",
    "Obtain the receivables list, cast it and agree to the control account",
    "Select a sample including nil, old, credit and large balances",
    "Letters on client letterhead, replies sent directly to the auditor (prepaid envelope)",
    "Client signs the letters; audit team posts them",
    "Chase non-replies (second letter / phone call), then alternative procedures",
    "Reconcile replies and investigate differences (cash or goods in transit)"
  ]},
  { id:"se", name:"Subsequent events: approach and procedures", points:[
    "Definition: events between the year end and the date the accounts are authorised",
    "Adjusting: evidence of a condition existing at the year end → amend figures",
    "Non-adjusting: condition arose after the year end → disclose if material",
    "Going concern no longer appropriate after the year end → adjusting",
    "Calculate materiality (% PBT, % total assets)",
    "Disclosure: nature of the event and estimate of financial effect",
    "Procedures: discuss with management / directors",
    "Procedures: review board minutes and post year-end management accounts",
    "Procedures: inspect insurance policies, legal correspondence",
    "Procedures: physically inspect damaged assets",
    "Procedures: written representations"
  ]},
  { id:"report", name:"Impact on the auditor's report: the full approach", points:[
    "Explain the issue and the correct accounting treatment (name the standard)",
    "Calculate materiality as % of PBT and of total assets",
    "Say what management should do to correct it",
    "Decide material but not pervasive vs pervasive",
    "Misstatement, not pervasive → qualified 'except for'",
    "Misstatement, pervasive → adverse",
    "Insufficient evidence, not pervasive → qualified; pervasive → disclaimer",
    "Basis for qualified/adverse/disclaimer paragraph placed after the opinion paragraph",
    "Going concern MU adequately disclosed → unmodified + Material Uncertainty section",
    "Emphasis of matter does not modify the opinion"
  ]},
  { id:"gc", name:"Going concern: indicators, procedures and reporting", points:[
    "Financial: negative operating cash flows / operating losses",
    "Financial: net current liabilities / net liabilities",
    "Financial: inability to pay creditors / non-renewal of borrowings / covenant breaches",
    "Operating: loss of key management, key customer or principal supplier; labour shortages",
    "Other: legal proceedings, regulatory change, non-compliance",
    "Procedures: review cash flow forecasts and test assumptions",
    "Procedures: review loan/overdraft agreements, covenants and bank correspondence",
    "Procedures: board minutes, post year-end trading, discuss with directors",
    "Procedures: written representations",
    "Reporting: MU adequately disclosed → unmodified + MU section",
    "Reporting: MU not adequately disclosed → qualified/adverse",
    "Reporting: basis inappropriate → adverse"
  ]},
  { id:"eth", name:"Ethical threats with examples and safeguards", points:[
    "Self-interest: fees, gifts, family/financial interests → decline, fee review, remove staff",
    "Self-review: preparing accounts, ex-client staff, secondments → separate teams, don't assign to audit",
    "Advocacy: promoting the client to investors → decline",
    "Familiarity: long tenure, friendships → rotation, independent review",
    "Intimidation: pressure to cut corners → insist on ISAs, consider resigning",
    "Management: making decisions for the client → decline the work",
    "Fee dependence above 15% for two years → disclose to TCWG, independent review",
    "Gifts acceptable only if trivial and inconsequential"
  ]}
];

/* ---------- Rearrange sets (Section A) — [[ ]] marks the hard-mode blank ---------- */
window.REARRANGE_A = [
  { id:"process", name:"The audit process (Week 11 / Lecture 7)", cards:[
    "Client [[acceptance]] / continuance: legal and financial stability, integrity, ability to audit, contact previous auditor",
    "Agree the terms in an [[engagement letter]] (ISA 210)",
    "Planning: understand the entity and assess [[risks]] (inherent, control, detection)",
    "Interim visit: document and test [[controls]]",
    "Final visit: [[substantive]] procedures on year-end balances",
    "Completion: subsequent events, [[going concern]], written representations",
    "Final review of the financial statements and working papers; form the [[opinion]]",
    "Issue the [[auditor's report]] and report to those charged with governance"
  ]},
  { id:"def", name:"Answering a deficiency question", cards:[
    "Read the scenario and underline each step of the [[system]]",
    "Ask at each step: is there a control? Is it [[weak]] or missing?",
    "State the [[deficiency]] using the scenario's own facts",
    "Explain the [[consequence]] for the business or the accounts",
    "Recommend a specific [[control]]: who, what, how often",
    "If asked, describe a [[test of control]] the auditor would perform"
  ]},
  { id:"ctrl", name:"Auditing controls (Lecture 4)", cards:[
    "Identify and [[understand]] the controls relevant to the audit",
    "Decide which controls to [[test]]",
    "Assess the control [[design]]",
    "Determine how to test the control: timing, [[nature]] and extent",
    "Test the controls for operating [[effectiveness]]"
  ]},
  { id:"circ", name:"Positive receivables circularisation", cards:[
    "Obtain the client's [[permission]]",
    "Obtain the receivables list, cast it and agree to the [[control account]]",
    "Select a [[sample]] including nil, old, credit and large balances",
    "Prepare letters on client [[letterhead]] asking for replies direct to the auditor",
    "Client signs; the [[audit team]] posts the letters",
    "Chase [[non-replies]]; use alternative procedures if needed",
    "[[Reconcile]] replies and investigate differences"
  ]},
  { id:"report", name:"Impact on the auditor's report", cards:[
    "Explain the issue and the correct [[accounting treatment]]",
    "Calculate materiality as a % of [[profit before tax]] and total assets",
    "State what [[management]] should do to correct it",
    "Decide whether it is [[pervasive]]",
    "Conclude on the [[opinion]] type",
    "Describe the [[basis for]] qualified / adverse opinion paragraph after the opinion"
  ]},
  { id:"se", name:"Subsequent event question", cards:[
    "State what happened and the [[date]]",
    "Decide whether the condition existed at the [[year end]]",
    "Classify as [[adjusting]] or non-adjusting",
    "Calculate [[materiality]]",
    "Conclude: adjust, [[disclose]] or no action",
    "List audit [[procedures]] to confirm the facts and amounts"
  ]},
  { id:"final", name:"Completing the audit (Lecture 7)", cards:[
    "Review for [[contingent]] liabilities and commitments",
    "Identify [[subsequent events]]",
    "Re-assess the [[going concern]] assumption",
    "Obtain [[written representations]] from management",
    "Final review of the financial statements, evidence and [[working papers]]",
    "Prepare a highlights [[memorandum]]",
    "Report to the board / [[audit committee]]",
    "Prepare the [[audit report]]"
  ]},
  { id:"bank", name:"Bank substantive procedures (logical order)", cards:[
    "Obtain a bank [[confirmation]] letter for all accounts",
    "Agree all accounts on the confirmation to the [[trial balance]]",
    "Obtain the bank reconciliation and [[cast]] it",
    "Agree the bank balance to the year-end [[statement]] and confirmation",
    "Trace outstanding lodgements and unpresented cheques to [[post year-end]] statements",
    "Review for unusual transfers around the year end ([[window dressing]])",
    "Review [[disclosure]] and classification of overdrafts"
  ]}
];

/* ---------- Quiz (Section A concepts) ---------- */
window.QUIZ_A = [
  { q:"Which of these is a test of control rather than a control?", o:["Inspecting a sample of purchase orders for the director's signature","Purchase orders authorised by the purchasing director","Sequential numbering of GRNs","Monthly supplier statement reconciliations"], a:0, e:"The control is the client's process. Inspecting for evidence that it happened is the auditor's test." },
  { q:"GRNs are sent to accounts only every two weeks. Which consequence is MOST relevant?", o:["Late supplier payments and liabilities understated at the year end","Customers buying on credit they can't repay","Inventory being stolen from stores","Revenue recognised in the wrong period"], a:0, e:"Delayed GRNs mean invoices can't be matched, so payments and recorded liabilities lag." },
  { q:"A flood after the year end destroys uninsured inventory. Going concern is not affected. What should the accounts show?", o:["No adjustment; disclose if material","Write the inventory down at the year end","A provision for the loss","Nothing at all"], a:0, e:"The flood is a non-adjusting event. Disclose the nature and effect if material." },
  { q:"£390k of R&D wrongly capitalised; PBT £7.1m, total assets £42.3m. Management refuses to adjust. Opinion?", o:["Qualified 'except for'","Adverse","Disclaimer","Unmodified with emphasis of matter"], a:0, e:"5.5% of PBT is material but not pervasive, so a qualified opinion." },
  { q:"Which procedure gives evidence of COMPLETENESS of receivables?", o:["Trace pre year-end GDNs to invoices and the receivables ledger","Circularise customers","Review after-date cash receipts","Vouch ledger balances to invoices"], a:0, e:"Tracing from source documents into the ledger tests completeness." },
  { q:"In a positive circularisation, customers are asked to reply…", o:["In all cases, directly to the auditor","Only if they disagree","To the client's finance director","Only for balances over materiality"], a:0, e:"Positive = always reply. Negative = reply only if they disagree." },
  { q:"A redundancy provision is only valid at the year end if…", o:["The closure was announced before the year end, creating a present obligation","The board discussed it after the year end","Employees have already been paid","The auditor agrees the amount"], a:0, e:"IAS 37 needs a present obligation from a past event at the year end." },
  { q:"Going concern material uncertainty is adequately disclosed. The opinion is…", o:["Unmodified, with a Material Uncertainty Related to Going Concern section","Qualified","Adverse","Disclaimer"], a:0, e:"Adequate disclosure means no misstatement; the auditor draws attention in a separate section." },
  { q:"Which is the best response to the risk 'development costs may not meet IAS 38'?", o:["Test each capitalised project against the IAS 38 criteria using feasibility reports","Increase sample sizes across all balances","Discuss with the bank","Attend the inventory count"], a:0, e:"The response must target the specific risk." },
  { q:"A customer goes into liquidation two weeks after the year end owing a material balance. This is…", o:["An adjusting event","A non-adjusting event","A contingent asset","Irrelevant to the accounts"], a:0, e:"The debt was already irrecoverable at the year end." },
  { q:"Which documentation method is best for showing the whole system in one view?", o:["Flowchart","Narrative notes","ICQ","Walk-through test"], a:0, e:"Flowcharts show the flow on one page; their downside is redrawing when things change." },
  { q:"The valuer used for a PPE revaluation is the FD's sister. What should the auditor mainly assess?", o:["The valuer's objectivity and competence","The bank confirmation","Receivable days","Inventory cut-off"], a:0, e:"Using an expert's work requires assessing competence, capability and objectivity." },
  { q:"An auditor cannot verify revenue because records were destroyed; the effect is material and pervasive. Opinion?", o:["Disclaimer","Adverse","Qualified","Unmodified"], a:0, e:"Inability to obtain evidence + pervasive = disclaimer." },
  { q:"Which is a DETECTION risk rather than a risk of material misstatement?", o:["It is the firm's first year auditing the client","Development costs capitalised incorrectly","A loan covenant creating an incentive to overstate profit","Post year-end sales returns"], a:0, e:"Detection risk is the risk the auditor fails to detect misstatement, e.g. lack of knowledge of a new client." },
  { q:"The best control for manual discounts typed onto invoices is…", o:["System-generated discounts from authorised customer master file levels","Asking clerks to be careful","Monthly bank reconciliations","Attending the inventory count"], a:0, e:"Remove the manual step and make authorised discounts automatic." },
  { q:"Goods moved during the inventory count. Which assertion is most at risk?", o:["Existence and completeness of inventory (cut-off)","Rights over receivables","Accuracy of payroll","Classification of loans"], a:0, e:"Items could be counted twice or missed." }
];

/* ---------- Past paper guides (rendered on the Papers page) ---------- */
window.PAPERS = [
  { id:"dec21", title:"December 2021 exam (online, open book)", 
    note:"Section A: Tropical Ltd sales and despatch controls (40). Section B: 15 MCQs. Section C: going concern OR audit evidence. Note this sitting had a 1,000-word limit; your exam is in the hall.",
    guide:`<h3>Section A: Tropical Ltd (40 marks)</h3>
      <table><thead><tr><th>Part</th><th>Marks</th><th>What scored</th></tr></thead><tbody>
      <tr><td>(a) Three documentation methods</td><td>3</td><td>Narrative notes, flowcharts, questionnaires. 1 each.</td></tr>
      <tr><td>(b) Describe each for Tropical + advantage + disadvantage</td><td>9</td><td>3 per method. See Section A → Learn → Documenting the system.</td></tr>
      <tr><td>(c) Eight control objectives</td><td>8</td><td>1 per 'to ensure that…' objective.</td></tr>
      <tr><td>(d) Five deficiencies + recommendations</td><td>20</td><td>4 each (2 + 2): late inventory check, form completed after call, unnumbered forms, goods not checked to order, temporary invoicing clerks, manual discounts.</td></tr></tbody></table>
      <h3 style="margin-top:14px">Section B answers</h3><p>1 c · 2 b · 3 d · 4 a · 5 a · 6 a · 7 True · 8 c · 9 b · 10 a · 11 d · 12 a · 13 b · 14 c · 15 c <span class="muted small">(numbering as in the Learn MCQ file)</span></p>
      <h3>Section C</h3><p><b>C1 Going concern:</b> 22 marks for directors' vs auditors' responsibilities, 8 for indicators. See Section C plan C1.<br><b>C2 Audit evidence:</b> disagree. Reasonable assurance, materiality, ISA 500 'sufficient appropriate', reliability, cost/benefit, sampling, controls testing, analytical review, estimates aren't transactions. See plan C7.</p>` },
  { id:"mock", title:"Mock exam paper (in-hall format)", 
    note:"Same Tropical case as Dec 2021 in Section A, new MCQs, and two essays taken from the Week 2 and Week 3 'Topic for discussion' slides. No official answers: the answers below are worked from the course material.",
    guide:`<h3>Section A</h3><p>Same as December 2021 (Tropical Ltd). Use the Dec 2021 solutions.</p>
      <h3>Section B answers (unofficial)</h3><p>1 False · 2 d · 3 a · 4 d (least certain) · 5 d · 6 d · 7 d · 8 b · 9 False · 10 False · 11 c · 12 b (options misnumbered) · 13 a · 14 c · 15 c</p>
      <h3>Section C</h3><p><b>C1</b> Objective of an audit + do the IFAC principles ensure independence? → plan C5.<br><b>C2</b> Audit risk and its significance → plan C4.</p>` }
];
