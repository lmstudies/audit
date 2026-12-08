/* =========================================================
   App: routing and pages
   ========================================================= */
const SUBNAV = {
  a: [["learn","Question types"],["controls","Control bank"],["substantive","Substantive bank"],["reporting","Reporting guide"],"|",
      ["flashcards","Flashcards"],["recall","Active recall"],["rearrange","Rearrange"],["quiz","Quiz"],["practice","Practice"]],
  b: [["facts","Fact sheet"],["traps","Traps"],"|",["quiz","MCQ bank"],["exam","Exam mode"],["flashcards","Flashcards"]],
  c: [["plans","Essay plans"],["questions","Question bank"],"|",["timed","Timed essay"],["paragraph","Paragraph drill"],["introcon","Intros & conclusions"],["flashcards","Flashcards"],["recall","Active recall"],["rearrange","Rearrange"]]
};
let ESSAY_TIMER = null, EXAM_TIMER = null;

function parseHash(){
  const h = location.hash.replace(/^#\/?/, "") || "home";
  const [path, qs] = h.split("?");
  return { parts: path.split("/"), params: Object.fromEntries(new URLSearchParams(qs||"")) };
}
function route(){
  clearInterval(ESSAY_TIMER); clearInterval(EXAM_TIMER); clearInterval(PRACTICE_TIMER); KEY_HANDLER = null;
  const { parts, params } = parseHash();
  const sec = parts[0], page = parts[1];
  document.body.className = ["a","b","c"].includes(sec) ? "sec-"+sec : "";
  $$("#mainnav a").forEach(a => a.classList.toggle("on", a.dataset.sec===sec));
  const wrap = $("#subnavWrap"), sub = $("#subnav");
  if(SUBNAV[sec]){
    wrap.hidden = false;
    const cur = page || SUBNAV[sec][0][0];
    sub.innerHTML = SUBNAV[sec].map(x => x==="|" ? `<span class="sep"></span>` : `<a href="#/${sec}/${x[0]}" class="${x[0]===cur?"on":""}">${x[1]}</a>`).join("");
  } else wrap.hidden = true;
  const app = $("#app");
  const fn = (PAGES[sec] && (typeof PAGES[sec]==="function" ? PAGES[sec] : PAGES[sec][page || Object.keys(PAGES[sec])[0]])) || PAGES.home;
  app.innerHTML = ""; fn(app, params);
  window.scrollTo(0,0);
}
window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);

const head = (eyebrow, title, intro) => `<div class="page-head"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${intro?`<p>${intro}</p>`:""}</div>`;
const PRI = {hi:"High",med:"Medium",lo:"Low"};
const clusterOrder = ["Controls","Risk and testing","Completion","Ethics"];

const PAGES = {
  /* ---------------- HOME ---------------- */
  home(app){
    const aRows = QTYPES.map(t=>`<tr><td>${t.title}</td><td><span class="pill ${t.freq}">${PRI[t.freq]}</span></td><td>${trafficLight("a."+t.id)}</td></tr>`).join("");
    const bRows = Object.entries(MCQ_TOPICS).map(([k,v])=>`<tr><td>${v}</td><td>${trafficLight("b."+k)}</td></tr>`).join("");
    const cRows = PLANS.map(p=>`<tr><td><b>${p.id}</b> ${p.title}</td><td><span class="pill ${p.priority}">${PRI[p.priority]}</span></td><td>${trafficLight("c."+p.id)}</td></tr>`).join("");
    const saved = Store.get("examDate", SITE.examDate || "");
    app.innerHTML = `
      ${head(SITE.course, "Everything for the auditing exam, in one place", "Learn every Section A question type and drill the answer formats, sharpen the facts for the MCQs, then build and rehearse the Section C essays.")}
      <div class="grid g4">
        <div class="card kpi"><span class="lbl">Exam</span><span class="big-num countdown" id="cd">–</span><span class="lbl"><input type="datetime-local" id="examDate" value="${esc(saved)}" style="font-size:.8rem;padding:3px 6px;margin-top:4px"></span></div>
        <div class="card kpi tint-a"><span class="lbl">Section A</span><span class="big-num" style="color:var(--accent)">40</span><span class="lbl">case study, answer everything</span></div>
        <div class="card kpi tint-g"><span class="lbl">Section B</span><span class="big-num" style="color:var(--gold)">30</span><span class="lbl">15 MCQs × 2 marks</span></div>
        <div class="card kpi tint-b"><span class="lbl">Section C</span><span class="big-num" style="color:var(--warm)">30</span><span class="lbl">one essay from two</span></div>
      </div>
      <h2 style="margin-top:26px">Start here</h2>
      <div class="grid g3">
        <a class="card" href="#/a/learn"><div class="tool-ico">①</div><h3>Section A: case study</h3><p class="muted small">The 13 question types with answer formats, plus control and substantive banks and practice scenarios that mark themselves.</p></a>
        <a class="card" href="#/b/quiz"><div class="tool-ico" style="color:var(--gold)">②</div><h3>Section B: MCQs</h3><p class="muted small">The 30 past-paper questions plus about 70 new ones by topic, a fact sheet and a timed 15-question exam mode.</p></a>
        <a class="card" href="#/c/plans"><div class="tool-ico" style="color:var(--warm)">③</div><h3>Section C: essays</h3><p class="muted small">Nine essay plans built from the lectures, then timed essays, paragraph drills and intro/conclusion practice.</p></a>
      </div>
      <div class="grid g3" style="margin-top:16px">
        <div class="card tint-a"><h4>How marks are won in A</h4><p class="small">Use the scenario's facts in every point. Deficiency → consequence → control. 'Do more testing' scores zero.</p></div>
        <div class="card tint-g"><h4>How marks are won in B</h4><p class="small">Watch absolutes and 'which of i–iv' combinations. Judge each statement alone first.</p></div>
        <div class="card tint-b"><h4>How marks are won in C</h4><p class="small">Answer the instruction word. Intro with themes, one point per paragraph with ISAs and a case, a conclusion that takes a view.</p></div>
      </div>
      <div class="note" style="margin-top:16px"><b>Essay tip-off:</b> both mock essays were copied from the 'Topic for discussion' slides (Weeks 2 and 3). The unused ones are going concern (C1), control deficiencies (C2) and the final visit (C3).</div>
      <div class="grid g3" style="margin-top:20px">
        <div class="card"><h3>Rate yourself: Section A</h3><table><tbody>${aRows}</tbody></table></div>
        <div class="card"><h3>Rate yourself: Section B</h3><table><tbody>${bRows}</tbody></table></div>
        <div class="card"><h3>Rate yourself: Section C</h3><table><tbody>${cRows}</tbody></table></div>
      </div>`;
    const cd = $("#cd");
    const upd = () => { const v = Store.get("examDate", ""); if(!v){ cd.textContent = "Set date"; return; } const ms = new Date(v) - Date.now(); if(ms<=0){ cd.textContent="Today"; return; } const d = Math.floor(ms/864e5), h = Math.floor(ms%864e5/36e5); cd.textContent = `${d}d ${h}h`; };
    $("#examDate").onchange = e => { Store.set("examDate", e.target.value); upd(); };
    upd();
  },

  /* ---------------- PAPERS ---------------- */
  papers(app){
    app.innerHTML = head("Past papers", "Past papers & answer guides", "Answer guides for the December 2021 paper and the mock. Use your own copies of the papers from Learn. The mock has no official answers; the guide gives answers worked from the course material.") +
      PAPERS.map(p=>`
        <div class="card" style="margin-bottom:16px">
          <h2>${p.title}</h2><p class="muted">${p.note}</p>
          <div class="row-btns"><button class="btn ghost" data-guide="${p.id}">Show answer guide</button></div>
          <div class="hidden" id="guide_${p.id}" style="margin-top:14px">${p.guide}</div>
        </div>`).join("");
    $$("[data-guide]",app).forEach(b=>b.onclick=()=>$("#guide_"+b.dataset.guide).classList.toggle("hidden"));
  },

  /* ---------------- SECTION A ---------------- */
  a: {
    learn(app, params){
      app.innerHTML = head("Section A · Case study (40 marks)", "Every question type", "One scenario, about four linked parts. The questions fall into four clusters. Learn the answer format for each type: the model answers follow it every time.") + `
        <div class="grid g3">
          <div class="card tint-a"><h4>Mark rule of thumb</h4><p class="small">'List' / 'state' = 1 mark per point. 'Explain' / 'describe' / 'recommend' = 2–4 marks per point.</p></div>
          <div class="card tint-g"><h4>Use the scenario</h4><p class="small">Every point should mention a fact from the case. Generic textbook points score little.</p></div>
          <div class="card"><h4>Week 11 revision slide</h4><p class="small">Controls are the client's processes; tests are what the auditor does. Explain the business impact of deficiencies.</p></div>
        </div>` +
        clusterOrder.map(cl => `<h2 style="margin-top:26px">${cl}</h2><div class="stack">${QTYPES.filter(t=>t.cluster===cl).map(t=>`
          <details ${params.t===t.id?"open":""} id="qt_${t.id}"><summary>${t.title} <span class="pill ${t.freq}" style="margin-left:6px">${PRI[t.freq]}</span> <span style="float:right">${trafficLight("a."+t.id)}</span></summary>
            <p><b>Asks:</b> ${t.asks}</p><p class="muted small"><b>Marks:</b> ${t.marks}</p>
            <h4>Answer format</h4><ol>${t.format.map(f=>`<li>${f}</li>`).join("")}</ol>
            <div class="tip"><b>Model answer:</b><br>${t.example}</div>
            ${t.traps.map(x=>`<div class="trap">${x}</div>`).join("")}
            <p class="muted small"><b>Seen in:</b> ${t.seen}</p>
          </details>`).join("")}</div>`).join("") +
        `<div class="row-btns" style="margin-top:20px"><a class="btn" href="#/a/practice">Try a practice scenario →</a><a class="btn ghost" href="#/a/flashcards">Drill the formats →</a></div>`;
      if(params.t){ const el = $("#qt_"+params.t); if(el) setTimeout(()=>el.scrollIntoView({block:"start"}),50); }
    },
    controls(app, params){
      const cur = CYCLES.find(c=>c.id===params.c) || CYCLES[0];
      app.innerHTML = head("Section A · Controls", "Control bank", "Common deficiencies by system, each with its consequence, the recommended control and a test of control. The first three systems come from the seminars; the rest are likely variations.") + `
        <div class="toolbar">${CYCLES.map(c=>`<a class="btn small ${c.id===cur.id?"":"ghost"}" href="#/a/controls?c=${c.id}">${c.name}</a>`).join("")}</div>
        <div class="grid g2">
          <div class="card"><h3>Control objectives: 'To ensure that…'</h3><ol>${cur.objectives.map(o=>`<li>${o}</li>`).join("")}</ol></div>
          <div class="card tint-g"><h3>How to spot deficiencies</h3><ul class="small">
            <li>No authorisation, or only above a high limit</li><li>One person doing incompatible jobs</li><li>Documents not sequentially numbered</li><li>Delays in passing documents on</li>
            <li>A check done after the event instead of before</li><li>Reviewer looks only at totals</li><li>Manual entry where the system could do it</li><li>Temporary or inexperienced staff on key tasks</li><li>Reconciliations missing or infrequent</li></ul></div>
        </div>
        <h2 style="margin-top:22px">Deficiencies → controls → tests</h2>
        <div class="table-wrap card"><table><thead><tr><th>In the scenario</th><th>Deficiency and consequence</th><th>Recommended control</th><th>Test of control</th></tr></thead><tbody>
          ${cur.items.map(i=>`<tr><td class="muted small">${i.s}</td><td><b>${i.d}</b><br>${i.c}</td><td>${i.r}</td><td>${i.t}</td></tr>`).join("")}</tbody></table></div>
        <div class="row-btns" style="margin-top:14px"><a class="btn" href="#/a/practice?m=def">Practise spotting deficiencies →</a></div>`;
    },
    substantive(app, params){
      const cur = SUBSTANTIVE.find(s=>s.id===params.s) || SUBSTANTIVE[0];
      app.innerHTML = head("Section A · Risk and testing", "Substantive procedures bank", "Procedures for each balance from the seminar answers, tagged with the assertion they test. Each procedure = verb + document + purpose.") + `
        <div class="toolbar">${SUBSTANTIVE.map(s=>`<a class="btn small ${s.id===cur.id?"":"ghost"}" href="#/a/substantive?s=${s.id}">${s.name}</a>`).join("")}</div>
        <div class="card"><h2>${cur.name}</h2><p class="muted small">From: ${cur.src}</p>
          <table><thead><tr><th>Procedure</th><th>Assertion</th></tr></thead><tbody>${cur.procs.map(p=>`<tr><td>${p[0]}</td><td class="muted small">${p[1]}</td></tr>`).join("")}</tbody></table></div>
        <div class="grid g2" style="margin-top:16px">
          <div class="card tint-a"><h3>Assertions</h3><p class="small"><b>Balances:</b> existence · completeness · rights and obligations · accuracy, valuation and allocation<br><b>Transactions:</b> occurrence · completeness · accuracy · cut-off · classification<br><b>Presentation:</b> classification and understandability</p><p class="small"><b>Vouch</b> ledger → source = existence. <b>Trace</b> source → ledger = completeness.</p></div>
          <div class="card"><h3>Receivables circularisation</h3><ol class="small">${QTYPES.find(t=>t.id==="circ").format.map(f=>`<li>${f}</li>`).join("")}</ol></div>
        </div>`;
    },
    reporting(app){
      app.innerHTML = head("Section A · Completion", "Completion & reporting guide", "Decision tables for subsequent events, provisions, going concern and the opinion.") + `
        <div class="grid g2">
          <div class="card"><h3>Subsequent events (IAS 10, ISA 560)</h3>
            <div class="note small"><b>The test:</b> did the condition exist at the year end?</div>
            <p class="small"><b>Adjusting</b> (change the figures): customer insolvent after the year end · inventory sold below cost after the year end · settlement of a court case that existed at the year end · discovery of fraud or errors · going concern no longer appropriate.</p>
            <p class="small"><b>Non-adjusting</b> (disclose nature + financial effect if material): fire or flood after the year end · dividends declared after the year end · acquisitions · share issues · market changes.</p>
            <p class="small"><b>Timing:</b> active procedures up to the date of the auditor's report; after that, respond to facts that come to light.</p></div>
          <div class="card"><h3>Provisions (IAS 37)</h3>
            <table><thead><tr><th>Situation</th><th>Treatment</th></tr></thead><tbody>
              <tr><td>Present obligation, probable outflow, reliable estimate</td><td>Recognise a provision</td></tr>
              <tr><td>Possible obligation, or outflow not probable / not measurable</td><td>Disclose a contingent liability</td></tr>
              <tr><td>Remote</td><td>Nothing</td></tr>
              <tr><td>Contingent asset, virtually certain</td><td>Recognise the asset</td></tr>
              <tr><td>Contingent asset, probable</td><td>Disclose</td></tr></tbody></table></div>
        </div>
        <div class="card" style="margin-top:16px"><h3>The opinion</h3>
          <table><thead><tr><th>Situation</th><th>Opinion</th><th>Extra paragraph / section</th></tr></thead><tbody>${OPINIONS.map(o=>`<tr><td>${o[0]}</td><td><b>${o[1]}</b></td><td class="small">${o[2]}</td></tr>`).join("")}</tbody></table>
          <div class="tip small" style="margin-top:10px"><b>Materiality in the course answers:</b> 5% of PBT or more is material (Pharmacy 5.5%, Bottle 5.1%); also look at % of total assets.</div></div>
        <div class="grid g2" style="margin-top:16px">
          <div class="card"><h3>Going concern indicators</h3><p class="small"><b>Financial:</b> negative cash flows, operating losses, net current liabilities, inability to pay creditors, non-renewal of borrowings, covenant breaches, reduced dividends.<br><b>Operating:</b> loss of key management, key customer or principal supplier, labour shortages, strong competitors.<br><b>Other:</b> non-compliance with laws, legal proceedings, regulatory change, major share price fall.</p></div>
          <div class="card"><h3>Completing the audit (Lecture 7)</h3><ol class="small"><li>Review for contingent liabilities and commitments</li><li>Identify subsequent events</li><li>Re-assess going concern</li><li>Obtain written representations</li><li>Final review, evaluate misstatements (factual, judgemental, projected)</li><li>Highlights memorandum</li><li>Report to the board / audit committee</li><li>Prepare the auditor's report</li></ol></div>
        </div>
        <div class="row-btns" style="margin-top:14px"><a class="btn" href="#/a/practice?m=report">Practise report impact →</a><a class="btn ghost" href="#/a/practice?m=events">Sort subsequent events →</a></div>`;
    },
    flashcards(app){ app.innerHTML = head("Section A", "Flashcards", "Answer formats, control concepts, assertions, completion and ethics. Mark what you know and filter to the rest.") + `<div id="tool"></div>`; mountFlashcards($("#tool"), FLASH_A, "a"); },
    recall(app, params){ app.innerHTML = head("Section A", "Active recall", "Pick a topic, write everything you remember on the left, then reveal the full list and tick what you got.") + `<div id="tool"></div>`; mountRecall($("#tool"), RECALL_A, "a", params.t); },
    rearrange(app){ app.innerHTML = head("Section A", "Rearrange", "Put the jumbled steps in order. Hard mode blanks out a key word on each card.") + `<div id="tool"></div>`; mountRearrange($("#tool"), REARRANGE_A, "a"); },
    quiz(app){ app.innerHTML = head("Section A", "Quiz", "Quick checks on Section A judgement calls.") + `<div id="tool"></div>`; mountQuiz($("#tool"), ()=>QUIZ_A, "a", {n:12}); },
    practice(app, params){
      const modes = [["def","Deficiency spotter"],["risk","Audit risk scenario"],["report","Report impact"],["events","Subsequent events sorter"]];
      const m = modes.find(x=>x[0]===params.m) ? params.m : "def";
      const intro = {def:"A fresh system description each time, with real deficiencies and some genuine controls mixed in. Write your answer, then reveal the model and mark yourself out of 20 (or 25 with tests of control).",
        risk:"A new company with five planning matters. Describe five audit risks and responses, then compare with the model (10 marks).",
        report:"A random unresolved issue with random numbers. Work out materiality and the opinion; it marks itself.",
        events:"Adjusting or non-adjusting? Quick-fire, with the reason each time."}[m];
      app.innerHTML = head("Section A", "Practice questions", intro) + `<div class="toolbar">${modes.map(x=>`<a class="btn small ${x[0]===m?"":"ghost"}" href="#/a/practice?m=${x[0]}">${x[1]}</a>`).join("")}</div><div id="tool"></div>`;
      ({def:mountDefSpotter, risk:mountRiskPractice, report:mountReportPractice, events:mountEventSorter})[m]($("#tool"));
    }
  },

  /* ---------------- SECTION B ---------------- */
  b: {
    facts(app){
      app.innerHTML = head("Section B · MCQs (30 marks)", "Fact sheet", "The definitions, rules and numbers MCQs test. Print it, cover the right column and test yourself.") +
        `<div class="row-btns" style="margin-bottom:14px"><button class="btn small ghost" onclick="window.print()">Print</button><a class="btn small" href="#/b/quiz" style="background:var(--gold);border-color:var(--gold)">Test yourself →</a></div>
        <div class="grid g2">${FACTS.map(g=>`<div class="card"><h3>${g.h}</h3><table><tbody>${g.rows.map(r=>`<tr><td style="width:36%"><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join("")}</tbody></table></div>`).join("")}</div>`;
    },
    traps(app){ app.innerHTML = head("Section B", "MCQ traps", "The patterns the past questions use to catch people out.") + `<div class="card"><ol>${TRAPS_B.map(t=>`<li style="margin:8px 0">${t}</li>`).join("")}</ol></div>`; },
    quiz(app){
      let topic = "all", src = "all", n = 15;
      const pool = () => MCQS.filter(q=>(topic==="all"||q.t===topic) && (src==="all" || (src==="past" ? q.src!=="New" : q.src==="New")));
      app.innerHTML = head("Section B", "MCQ bank", `${MCQS.length} questions: ${MCQS.filter(q=>q.src!=="New").length} from the December 2021 and mock papers, the rest written from the lectures. Every answer has an explanation.`) + `
        <div class="toolbar"><label>Topic <select id="mqT"><option value="all">All topics</option>${Object.entries(MCQ_TOPICS).map(([k,v])=>`<option value="${k}">${v} (${MCQS.filter(q=>q.t===k).length})</option>`).join("")}</select></label>
          <label>Source <select id="mqS"><option value="all">All</option><option value="past">Past papers only</option><option value="new">New only</option></select></label>
          <label>Questions <select id="mqN"><option>10</option><option selected>15</option><option>25</option><option value="999">All</option></select></label>
          <button class="btn small" id="mqGo" style="background:var(--gold);border-color:var(--gold)">Start</button></div><div id="tool"></div>`;
      const go = () => { if(!pool().length){ $("#tool").innerHTML = `<p class="muted">No questions match.</p>`; return; } mountQuiz($("#tool"), pool, "b", {n}); };
      $("#mqT").onchange = e => { topic = e.target.value; go(); };
      $("#mqS").onchange = e => { src = e.target.value; go(); };
      $("#mqN").onchange = e => { n = +e.target.value; go(); };
      $("#mqGo").onclick = go;
      go();
    },
    exam(app){
      let mins = Store.get("b.exam.mins", 27), qs = [], ends = 0, done = false;
      function newPaper(){ qs = shuffle(MCQS).slice(0,15).map(q=>Object.assign({}, q, {opts: shuffle(q.o.map((t,k)=>({t, ok:k===q.a})))})); done = false; render(false); }
      function render(started){
        const hist = Store.get("b.exam.hist", []);
        app.innerHTML = head("Section B", "Exam mode", "15 random questions on one page, like the real Section B, against the clock. Submit to see your mark, the explanations and your weakest topics.") + `
          <div class="toolbar"><label>Minutes <input type="number" id="exMin" value="${mins}" min="5" max="90" style="width:70px"></label>
            ${started||done?"":`<button class="btn" id="exStart" style="background:var(--gold);border-color:var(--gold)">Start the clock</button>`}
            <span class="timer-inline big-num" id="exClock" style="font-size:1.4rem">${String(mins).padStart(2,"0")}:00</span>
            <button class="btn small ghost" id="exNew">New paper</button>
            ${hist.length?`<span class="muted small">Last scores: ${hist.slice(-5).map(h=>h+"/30").join(" · ")}</span>`:""}</div>
          <div class="exam-paper" style="${started||done?"":"filter:blur(5px);pointer-events:none;user-select:none"}">
            ${qs.map((q,i)=>`<div class="exq" style="margin-bottom:16px"><h3>${i+1}. ${q.q} <span class="pill">${q.src}</span></h3>
              ${q.opts.map((o,k)=>`<label class="opt" style="display:flex;gap:8px"><input type="radio" name="q${i}" value="${k}" ${done?"disabled":""}> <span>${String.fromCharCode(97+k)}. ${o.t}</span></label>`).join("")}<div class="exexp"></div></div>`).join("")}
            ${done?"":`<button class="btn" id="exSubmit" style="background:var(--gold);border-color:var(--gold)">Submit</button>`}
          </div><div id="exResult"></div>`;
        $("#exMin").onchange = e => { mins = Math.max(5, Math.min(90, +e.target.value||27)); Store.set("b.exam.mins", mins); };
        $("#exNew").onclick = () => { clearInterval(EXAM_TIMER); newPaper(); };
        if($("#exStart")) $("#exStart").onclick = () => { ends = Date.now()+mins*60000; render(true); tick(); EXAM_TIMER = setInterval(tick, 500); };
        if($("#exSubmit")) $("#exSubmit").onclick = submit;
      }
      function tick(){ const c = $("#exClock"); if(!c){ clearInterval(EXAM_TIMER); return; } const s = Math.max(0, Math.round((ends-Date.now())/1000)); c.textContent = String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); if(s<=0){ clearInterval(EXAM_TIMER); submit(); } }
      function submit(){
        clearInterval(EXAM_TIMER);
        const picks = qs.map((q,i)=>{ const r = $(`input[name=q${i}]:checked`); return r ? +r.value : -1; });
        let score = 0; const byTopic = {};
        qs.forEach((q,i)=>{ const ok = picks[i]>=0 && q.opts[picks[i]].ok; if(ok) score++; byTopic[q.t] = byTopic[q.t]||[0,0]; byTopic[q.t][1]++; if(ok) byTopic[q.t][0]++; });
        done = true; render(true);
        $$(".exq").forEach((el,i)=>{
          const q = qs[i]; const labels = $$("label.opt", el);
          labels.forEach((l,k)=>{ const inp = $("input",l); inp.disabled = true; if(k===picks[i]) inp.checked = true; if(q.opts[k].ok) l.classList.add("ok"); else if(k===picks[i]) l.classList.add("no"); });
          $(".exexp",el).innerHTML = `<div class="${picks[i]>=0&&q.opts[picks[i]].ok?"note":"trap"} small">${q.e}</div>`;
        });
        const hist = Store.get("b.exam.hist", []); hist.push(score*2); Store.set("b.exam.hist", hist.slice(-20));
        $("#exResult").innerHTML = `<div class="card" style="margin-top:16px"><h3>Score: ${score}/15 = ${score*2}/30 marks</h3><p class="muted">${score>=12?"That's 80%+ territory.":"Aim for 12/15. Revise the topics below, then try a new paper."}</p>
          <table><thead><tr><th>Topic</th><th>Correct</th></tr></thead><tbody>${Object.entries(byTopic).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,v])=>`<tr><td>${MCQ_TOPICS[k]}</td><td>${v[0]} / ${v[1]}</td></tr>`).join("")}</tbody></table></div>`;
        window.scrollTo(0,0);
      }
      newPaper();
    },
    flashcards(app){ app.innerHTML = head("Section B", "Flashcards", "Definitions, numbers and 'who is responsible for what'. Section A's decks are useful for MCQs too.") + `<div id="tool"></div>`; mountFlashcards($("#tool"), Object.assign({}, FLASH_B, {aEthics:FLASH_A.ethics, aAssert:FLASH_A.assertions, aComp:FLASH_A.completion}), "b"); }
  },

  /* ---------------- SECTION C ---------------- */
  c: {
    plans(app, params){
      const cur = PLANS.find(p=>p.id===params.p) || PLANS[0];
      app.innerHTML = head("Section C · Essay (30 marks, one from two)", "Essay plans", "One plan per likely topic, built from the lectures, readings and the cases in your files. Learn the thesis, the headings and one piece of evidence per heading.") + `
        <div class="toolbar">${PLANS.map(p=>`<a class="btn small ${p.id===cur.id?"warm":"warm ghost"}" href="#/c/plans?p=${p.id}" title="${esc(p.title)}">${p.id}</a>`).join("")}</div>
        <div class="card">
          <div class="row-btns" style="justify-content:space-between"><div><span class="pill ${cur.priority}">${PRI[cur.priority]} priority</span> <span class="muted small">${cur.lectures}</span></div>${trafficLight("c."+cur.id)}</div>
          <h2 style="margin-top:10px">${cur.id} · ${cur.title}</h2>
          <p class="muted small"><b>Answers:</b> ${cur.answers}</p>
          <div class="note"><b>Thesis:</b> ${cur.thesis}</div>
          <details><summary>Model introduction</summary><p>${cur.intro}</p></details>
          <div class="stack" style="margin-top:14px">${cur.args.map((a,i)=>`<div class="step"><div class="step-num">${i+1}</div><div><h3>${a.h}</h3><p>${a.body}</p>${a.cites.length?`<p class="cite small">${a.cites.join(" · ")}</p>`:""}</div></div>`).join("")}</div>
          <div class="tip" style="margin-top:14px"><b>Evaluate:</b> ${cur.evaluate}</div>
          <details><summary>Model conclusion</summary><p>${cur.conclusion}</p></details>
          <h4 style="margin-top:14px">Questions this plan answers</h4>
          <ul>${QUESTIONS_C.filter(q=>q.plan===cur.id).map(q=>`<li>${q.q} <span class="pill">${q.src}</span></li>`).join("")}</ul>
          <div class="row-btns"><a class="btn warm" href="#/c/recall?t=${cur.id}">Recall this plan →</a><a class="btn warm ghost" href="#/c/timed?plan=${cur.id}">Timed essay on this topic →</a></div>
        </div>`;
    },
    questions(app){
      let f = "all";
      const render = () => {
        const list = QUESTIONS_C.filter(q=>f==="all" || q.plan===f || (f==="past" && q.src!=="Predicted"));
        $("#qlist").innerHTML = list.map(q=>{ const i = QUESTIONS_C.indexOf(q); return `<div class="card" style="margin-bottom:10px"><div class="row-btns" style="justify-content:space-between"><span><span class="pill ${q.src==="Predicted"?"":"b"}">${q.src}</span> <span class="pill">Plan ${q.plan}</span></span><span class="row-btns"><a class="btn small warm ghost" href="#/c/plans?p=${q.plan}">Plan</a><a class="btn small warm" href="#/c/timed?q=${i}">Practise</a></span></div><p style="margin:8px 0 0">${q.q}</p></div>`; }).join("");
      };
      app.innerHTML = head("Section C", "Question bank", "Past and mock questions, the 'Topic for discussion' slides, the practice sheet and predicted variations.") + `
        <div class="toolbar"><label>Filter <select id="qf"><option value="all">All questions</option><option value="past">Real questions only</option>${PLANS.map(p=>`<option value="${p.id}">${p.id} · ${p.title}</option>`).join("")}</select></label>
        <button class="btn small warm" id="qRand">Random question → timed essay</button></div><div id="qlist"></div>`;
      $("#qf").onchange = e => { f = e.target.value; render(); };
      $("#qRand").onclick = () => { location.hash = "#/c/timed?q=" + Math.floor(Math.random()*QUESTIONS_C.length); };
      render();
    },
    timed(app, params){
      let qi = params.q!==undefined ? +params.q : null;
      if(qi===null){ const pool = QUESTIONS_C.map((q,i)=>i).filter(i=>!params.plan || QUESTIONS_C[i].plan===params.plan); qi = pool[Math.floor(Math.random()*pool.length)]; }
      const q = QUESTIONS_C[qi]; const plan = PLANS.find(p=>p.id===q.plan);
      let phase = "ready", ends = 0;
      let planMin = Store.get("c.planMin", 5), writeMin = Store.get("c.writeMin", 35);
      const draftKey = "c.essay."+qi;
      function render(){
        const d = Store.get(draftKey, {plan:"", essay:""});
        app.innerHTML = head("Section C", "Timed essay", "Plan, then write against the clock, then compare with the model plan and mark yourself. Set the times to match your exam (30 marks of the paper).") + `
          <div class="card tint-b"><div class="row-btns" style="justify-content:space-between"><span class="pill b">${q.src}</span><button class="btn small warm ghost" id="tNew">Different question</button></div><h3 style="margin-top:8px">${q.q}</h3></div>
          <div class="row-btns" style="margin:14px 0">
            ${phase==="ready"?`<label class="small muted">Plan <input type="number" id="tPm" value="${planMin}" min="1" max="20" style="width:60px"> min</label><label class="small muted">Write <input type="number" id="tWm" value="${writeMin}" min="5" max="90" style="width:60px"> min</label>`:""}
            <span class="essay-phase">${{ready:"Ready",plan:"Planning",write:"Writing",review:"Review"}[phase]}</span><span class="timer-inline big-num" id="tClock" style="font-size:1.6rem">${phase==="ready"?String(planMin+writeMin)+":00":""}</span>
            ${phase==="ready"?`<button class="btn warm" id="tStart">Start planning</button>`:""}
            ${phase==="plan"?`<button class="btn warm ghost" id="tSkip">Start writing now</button>`:""}
            ${phase==="write"?`<button class="btn warm ghost" id="tSkip">Finish & review</button>`:""}
          </div>
          ${phase==="review" ? reviewHTML(d) : `
          <div class="grid g2">
            <div><div class="eyebrow">Plan (thesis, themes, evidence)</div><textarea id="tPlan" rows="16" ${phase==="ready"?"disabled":""} placeholder="Thesis:\n1.\n2.\n3.\n4.\nCases / ISAs:\nConclusion:">${esc(d.plan)}</textarea></div>
            <div><div class="eyebrow">Essay</div><textarea id="tEssay" rows="16" ${phase!=="write"?"disabled":""} placeholder="Write your essay here once the planning time is up.">${esc(d.essay)}</textarea><div class="muted small" id="tWords"></div></div>
          </div>`}`;
        $("#tNew").onclick = () => { location.hash = "#/c/timed?q=" + Math.floor(Math.random()*QUESTIONS_C.length) + "&r=" + Date.now(); };
        if($("#tPm")){ $("#tPm").onchange = e => { planMin = Math.max(1,+e.target.value||5); Store.set("c.planMin", planMin); render(); }; $("#tWm").onchange = e => { writeMin = Math.max(5,+e.target.value||35); Store.set("c.writeMin", writeMin); render(); }; }
        const save = () => Store.set(draftKey, {plan: ($("#tPlan")||{}).value ?? d.plan, essay: ($("#tEssay")||{}).value ?? d.essay});
        if($("#tPlan")) $("#tPlan").oninput = save;
        if($("#tEssay")){ const wc=()=>{ const v=$("#tEssay").value.trim(); $("#tWords").textContent=(v?v.split(/\s+/).length:0)+" words"; }; $("#tEssay").oninput = ()=>{save(); wc();}; wc(); }
        if($("#tStart")) $("#tStart").onclick = () => go("plan");
        if($("#tSkip")) $("#tSkip").onclick = () => { save(); go(phase==="plan"?"write":"review"); };
        if(phase==="review"){
          const upd = () => { const all = $$(".rv input",app); $("#rvScore").textContent = Math.round(all.filter(i=>i.checked).length/all.length*100)+"%"; };
          $$(".rv input",app).forEach(i=>i.onchange=upd);
          $("#rvSave").onclick = () => { const h = Store.get("c.essayScores", []); h.push({q:qi, s:parseInt($("#rvScore").textContent), d:Date.now()}); Store.set("c.essayScores", h.slice(-50)); $("#rvSave").textContent="Saved ✓"; };
          $("#rvAgain").onclick = () => { Store.set(draftKey,{plan:"",essay:""}); phase="ready"; render(); };
        }
      }
      function reviewHTML(d){
        return `<div class="grid g2">
          <div class="card"><h3>Your plan & essay</h3><div class="small" style="white-space:pre-wrap">${esc(d.plan||"(no plan)")}</div><hr style="border:0;border-top:1px solid var(--line)"><div class="small" style="white-space:pre-wrap">${esc(d.essay||"(no essay)")}</div></div>
          <div class="card rv"><h3>Model plan: ${plan.id} ${plan.title}</h3>
            <div class="note small"><b>Thesis:</b> ${plan.thesis}</div>
            <h4>Did you cover these points?</h4>
            <div class="checklist">${plan.args.map(a=>`<label><input type="checkbox"><span><b>${a.h}</b>${a.cites.length?` <span class="cite small">${a.cites.slice(0,3).join("; ")}</span>`:""}</span></label>`).join("")}</div>
            <h4 style="margin-top:12px">Quality checklist</h4>
            <div class="checklist">${ESSAY_CHECK.map(c=>`<label><input type="checkbox"><span>${c}</span></label>`).join("")}</div>
            <p style="margin-top:12px">Self-score: <span class="score" id="rvScore">0%</span></p>
            <div class="row-btns"><button class="btn warm small" id="rvSave">Save score</button><button class="btn warm ghost small" id="rvAgain">Try again</button><a class="btn warm ghost small" href="#/c/plans?p=${plan.id}">Full plan</a></div>
          </div></div>`;
      }
      function go(p){
        phase = p; clearInterval(ESSAY_TIMER);
        if(p==="plan" || p==="write"){
          ends = Date.now() + (p==="plan"?planMin:writeMin)*60000; render();
          ESSAY_TIMER = setInterval(()=>{
            const c = $("#tClock"); if(!c){ clearInterval(ESSAY_TIMER); return; }
            const s = Math.max(0, Math.round((ends-Date.now())/1000));
            c.textContent = String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
            if(s<=0){ clearInterval(ESSAY_TIMER); go(phase==="plan"?"write":"review"); }
          }, 500);
        } else render();
      }
      render();
    },
    paragraph(app){
      let planF = "all", cur = null;
      function pickNext(){ const pool = PARAS.filter(p=>planF==="all"||p.plan===planF); cur = pool[Math.floor(Math.random()*pool.length)]; render(false); }
      function render(rev){
        app.innerHTML = head("Section C", "Paragraph drill", "Paragraphs win the marks. You get the claim; write the mechanism (why), the evidence (ISAs, cases) and an evaluation. Then compare.") + `
          <div class="toolbar"><label>Topic <select id="pf"><option value="all">All</option>${PLANS.filter(p=>PARAS.some(x=>x.plan===p.id)).map(p=>`<option value="${p.id}" ${planF===p.id?"selected":""}>${p.id} · ${p.title}</option>`).join("")}</select></label><button class="btn small warm" id="pNext">Next claim</button></div>
          <div class="card tint-b"><div class="eyebrow">Claim · Plan ${cur.plan}</div><h3>${cur.claim}</h3></div>
          <div class="grid g3" style="margin-top:14px">
            ${[["m","Mechanism: why / how?"],["e","Evidence: ISAs, cases, theory"],["v","Evaluation: but… / depends on…"]].map(x=>`<div><div class="eyebrow">${x[1]}</div><textarea id="p_${x[0]}" rows="7"></textarea>${rev?`<div class="note small" style="margin-top:8px">${{m:cur.mech,e:cur.ev,v:cur.eval}[x[0]]}</div>`:""}</div>`).join("")}
          </div>
          <div class="row-btns" style="margin-top:12px">${rev?"":`<button class="btn warm" id="pRev">Reveal model paragraph</button>`}</div>`;
        $("#pf").onchange = e => { planF = e.target.value; pickNext(); };
        $("#pNext").onclick = pickNext;
        if(!rev) $("#pRev").onclick = () => { const v = {m:$("#p_m").value, e:$("#p_e").value, x:$("#p_v").value}; render(true); $("#p_m").value=v.m; $("#p_e").value=v.e; $("#p_v").value=v.x; };
      }
      pickNext();
    },
    introcon(app, params){
      let cur = PLANS.find(p=>p.id===params.p) || PLANS[0], shown = {i:false, c:false};
      function render(){
        const vals = {i:($("#icI")||{}).value||"", c:($("#icC")||{}).value||""};
        app.innerHTML = head("Section C", "Intros & conclusions", "The exam advice asks for a short intro that gives context and outlines themes, and a conclusion that goes beyond a summary. Write yours, then compare.") + `
          <div class="toolbar">${PLANS.map(p=>`<button class="btn small ${p.id===cur.id?"warm":"warm ghost"}" data-p="${p.id}">${p.id}</button>`).join("")}</div>
          <div class="card tint-b"><div class="eyebrow">${cur.id} · ${cur.title}</div><h3>${(QUESTIONS_C.find(q=>q.plan===cur.id)||{}).q||cur.title}</h3></div>
          <div class="grid g2" style="margin-top:14px">
            <div><div class="eyebrow">Your introduction</div><textarea id="icI" rows="8"></textarea><div class="row-btns" style="margin-top:8px"><button class="btn small warm" id="icRi">${shown.i?"Hide":"Reveal"} model intro</button></div>${shown.i?`<div class="note small" style="margin-top:8px">${cur.intro}</div>`:""}</div>
            <div><div class="eyebrow">Your conclusion</div><textarea id="icC" rows="8"></textarea><div class="row-btns" style="margin-top:8px"><button class="btn small warm" id="icRc">${shown.c?"Hide":"Reveal"} model conclusion</button></div>${shown.c?`<div class="note small" style="margin-top:8px">${cur.conclusion}</div>`:""}</div>
          </div>
          <div class="tip small" style="margin-top:12px"><b>Check:</b> does your intro name the themes? Does your conclusion answer the question with a position, rather than repeat the paragraphs?</div>`;
        $("#icI").value = vals.i; $("#icC").value = vals.c;
        $$("[data-p]",app).forEach(b=>b.onclick=()=>{ cur = PLANS.find(p=>p.id===b.dataset.p); shown={i:false,c:false}; $("#icI").value=""; $("#icC").value=""; render(); });
        $("#icRi").onclick = () => { shown.i = !shown.i; render(); };
        $("#icRc").onclick = () => { shown.c = !shown.c; render(); };
      }
      render();
    },
    flashcards(app){ app.innerHTML = head("Section C", "Flashcards", "Cases, theories, ISAs and each plan's thesis and headings.") + `<div id="tool"></div>`; mountFlashcards($("#tool"), FLASH_C, "c"); },
    recall(app, params){ app.innerHTML = head("Section C", "Active recall", "Pick a plan, write it out from memory (thesis, headings, evidence), then reveal and tick what you got.") + `<div id="tool"></div>`; mountRecall($("#tool"), RECALL_C, "c", params.t); },
    rearrange(app){ app.innerHTML = head("Section C", "Rearrange", "Essay structure and frameworks you'll use in arguments. Hard mode blanks out key words.") + `<div id="tool"></div>`; mountRearrange($("#tool"), REARRANGE_C, "c"); }
  }
};
