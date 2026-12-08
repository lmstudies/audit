/* =========================================================
   Section A practice generators
   ========================================================= */
const R = {
  int(min, max){ return Math.floor(min + Math.random()*(max-min+1)); },
  pick(a){ return a[Math.floor(Math.random()*a.length)]; },
  chance(p){ return Math.random() < p; },
  step(min, max, step){ const n = Math.round((max-min)/step); return +(min + step*Math.floor(Math.random()*(n+1))).toFixed(6); }
};
const fmtK = n => n >= 1000 ? "£" + (n/1000).toLocaleString("en-GB",{maximumFractionDigits:2}) + "m" : "£" + Math.round(n).toLocaleString("en-GB") + "k";
const COMPANIES = ["Larkspur Ltd","Harbour Foods Ltd","Corvid Logistics Ltd","Pennant Pharma Ltd","Brightwater Ltd","Nimbus Software Ltd","Arden Retail Ltd","Kestrel Engineering Ltd","Solace Healthcare Ltd","Tidewell Media Ltd","Glenmore Bikes Ltd","Fernhill Furniture Ltd"];
const PRODUCTS = ["kitchen appliances","outdoor clothing","office furniture","bicycles","garden tools","packaged snacks","electronic components","skincare products"];
let PRACTICE_TIMER = null;

function practiceTimer(el, minutes){
  clearInterval(PRACTICE_TIMER);
  const end = Date.now() + minutes*60000;
  const tick = () => {
    const s = Math.max(0, Math.round((end-Date.now())/1000));
    const c = $("#prTimer", el); if(!c){ clearInterval(PRACTICE_TIMER); return; }
    c.textContent = String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
    if(s<=0) clearInterval(PRACTICE_TIMER);
  };
  tick(); PRACTICE_TIMER = setInterval(tick, 500);
}

/* ---------- 1. Deficiency spotter ---------- */
function mountDefSpotter(el){
  let cycleId = Store.get("pr.def.cycle", "sales"), withTests = Store.get("pr.def.toc", false), q = null, revealed = false;
  function gen(){
    const cyc = CYCLES.find(c=>c.id===cycleId) || CYCLES[0];
    const n = Math.min(5, cyc.items.length);
    const defs = shuffle(cyc.items).slice(0, n).map(x=>Object.assign({type:"def"}, x));
    const goods = shuffle(cyc.good).slice(0, Math.min(2, cyc.good.length)).map(s=>({type:"good", s}));
    q = { co: R.pick(COMPANIES), prod: R.pick(PRODUCTS), cyc, lines: shuffle(defs.concat(goods)), n, perDef: withTests ? 5 : 4 };
    revealed = false; render();
  }
  function render(){
    const total = q.n * q.perDef;
    el.innerHTML = `
      <div class="toolbar">
        <label>System <select id="dsCycle">${CYCLES.map(c=>`<option value="${c.id}" ${c.id===cycleId?"selected":""}>${c.name}</option>`).join("")}</select></label>
        <label><input type="checkbox" id="dsToc" ${withTests?"checked":""}> Also ask for tests of control</label>
        <button class="btn small" id="dsNew">New scenario</button>
        <span class="timer-inline">Suggested time ${Math.round(total*1.8)} min · <span id="prTimer">--:--</span></span>
        <button class="btn small ghost" id="dsTime">Start timer</button>
      </div>
      <div class="exam-paper">
        <p class="muted small">SECTION A · ${total} marks</p>
        <p>You are the audit senior on the audit of <b>${q.co}</b>, which makes and sells ${q.prod}. The audit manager has asked you to review the company's <b>${q.cyc.name.toLowerCase()}</b> system. Extracts from the systems notes are below.</p>
        ${q.lines.map(l=>`<p>${l.s}</p>`).join("")}
        <h3>Required</h3>
        <p>In respect of ${q.co}'s ${q.cyc.name.toLowerCase()} system:<br>(i) identify and explain ${["","ONE","TWO","THREE","FOUR","FIVE"][q.n]} deficiencies;<br>(ii) recommend a control to address each deficiency${withTests?";<br>(iii) describe a test of control the external auditor should perform to assess whether each control, if implemented, is operating effectively":""}. <b>(${total} marks)</b></p>
      </div>
      <div style="margin-top:14px"><div class="eyebrow">Your answer</div><textarea id="dsAns" rows="14" placeholder="Deficiency | Consequence | Recommendation${withTests?" | Test of control":""}">${esc(Store.get("pr.def.draft",""))}</textarea></div>
      <div class="row-btns" style="margin-top:10px">${revealed?"":`<button class="btn" id="dsRev">Reveal the model answer</button>`}</div>
      <div id="dsModel"></div>`;
    $("#dsCycle",el).onchange = e => { cycleId = e.target.value; Store.set("pr.def.cycle", cycleId); gen(); };
    $("#dsToc",el).onchange = e => { withTests = e.target.checked; Store.set("pr.def.toc", withTests); gen(); };
    $("#dsNew",el).onclick = () => { Store.set("pr.def.draft",""); gen(); };
    $("#dsTime",el).onclick = () => practiceTimer(el, Math.round(total*1.8));
    $("#dsAns",el).oninput = e => Store.set("pr.def.draft", e.target.value);
    if(!revealed) $("#dsRev",el).onclick = () => { revealed = true; const v = $("#dsAns",el).value; render(); $("#dsAns",el).value = v; showModel(); };
    else showModel();
  }
  function showModel(){
    const defs = q.lines.filter(l=>l.type==="def"), goods = q.lines.filter(l=>l.type==="good");
    const box = $("#dsModel",el);
    box.innerHTML = `<div class="card" style="margin-top:14px"><h3>Model answer and marking</h3>
      <p class="muted small">Tick the marks you earned: 1 for identifying, 1 for explaining the consequence, 2 for a specific recommendation${withTests?", 1 for a valid test of control":""}.</p>
      <div class="table-wrap"><table><thead><tr><th>Deficiency</th><th>Consequence</th><th>Recommendation</th>${withTests?"<th>Test of control</th>":""}<th>Marks</th></tr></thead><tbody>
      ${defs.map((d,i)=>`<tr><td>${d.d}</td><td>${d.c}</td><td>${d.r}</td>${withTests?`<td>${d.t}</td>`:""}<td class="checklist" style="white-space:nowrap">${[...Array(q.perDef)].map(()=>`<input type="checkbox" class="mk">`).join(" ")}</td></tr>`).join("")}
      </tbody></table></div>
      ${goods.length?`<div class="tip small" style="margin-top:10px"><b>Not deficiencies (no marks for these):</b><br>${goods.map(g=>g.s).join("<br>")}</div>`:""}
      <p style="margin-top:10px">Score: <span class="score" id="dsScore">0</span> / ${q.n*q.perDef}</p>
      <div class="row-btns"><button class="btn small" id="dsAgain">New scenario</button></div></div>`;
    const upd = () => { $("#dsScore",el).textContent = $$(".mk",el).filter(x=>x.checked).length; };
    $$(".mk",el).forEach(x=>x.onchange = upd);
    $("#dsAgain",el).onclick = () => { Store.set("pr.def.draft",""); gen(); };
  }
  gen();
}

/* ---------- 2. Audit risk scenario ---------- */
function mountRiskPractice(el){
  let q = null, revealed = false;
  function gen(){
    const rev = R.step(12, 60, 0.5), pbt = +(rev*R.step(0.08,0.25,0.01)).toFixed(1), ta = +(rev*R.step(0.7,1.4,0.1)).toFixed(1);
    q = { co: R.pick(COMPANIES), prod: R.pick(PRODUCTS), rev, pbt, ta, facts: shuffle(RISKS).slice(0,5), ye: R.pick(["31 March","30 June","30 September","31 December"]) };
    revealed = false; render();
  }
  function render(){
    el.innerHTML = `
      <div class="toolbar"><button class="btn small" id="rkNew">New scenario</button><span class="timer-inline">Suggested time 18 min · <span id="prTimer">--:--</span></span><button class="btn small ghost" id="rkTime">Start timer</button></div>
      <div class="exam-paper">
        <p class="muted small">SECTION A · 10 marks</p>
        <p>You are the audit manager planning the audit of <b>${q.co}</b>, which makes and sells ${q.prod}. The year end is ${q.ye}. Draft financial statements show revenue of £${q.rev}m, profit before tax of £${q.pbt}m and total assets of £${q.ta}m. The following matters have come to your attention at the planning meeting:</p>
        <ol>${q.facts.map(f=>`<li>${f.f}</li>`).join("")}</ol>
        <h3>Required</h3><p>Describe FIVE audit risks and explain the auditor's response to each risk in planning the audit of ${q.co}. <b>(10 marks)</b></p>
      </div>
      <div style="margin-top:14px"><div class="eyebrow">Your answer</div><textarea id="rkAns" rows="14" placeholder="Audit risk | Auditor's response"></textarea></div>
      <div class="row-btns" style="margin-top:10px">${revealed?"":`<button class="btn" id="rkRev">Reveal the model answer</button>`}</div>
      <div id="rkModel"></div>`;
    $("#rkNew",el).onclick = gen;
    $("#rkTime",el).onclick = () => practiceTimer(el, 18);
    if(!revealed){ $("#rkRev",el).onclick = () => { const v = $("#rkAns",el).value; revealed = true; render(); $("#rkAns",el).value = v; show(); }; } else show();
  }
  function show(){
    $("#rkModel",el).innerHTML = `<div class="card" style="margin-top:14px"><h3>Model answer</h3>
      <p class="muted small">1 mark for a well-explained risk (balance, why, direction) and 1 for a specific response.</p>
      <div class="table-wrap"><table><thead><tr><th>Audit risk</th><th>Auditor's response</th><th>Marks</th></tr></thead><tbody>
      ${q.facts.map(f=>`<tr><td>${f.r}</td><td>${f.a}</td><td><input type="checkbox" class="mk"> <input type="checkbox" class="mk"></td></tr>`).join("")}</tbody></table></div>
      <div class="tip small">Materiality check: use the numbers. For example, a £1m item here would be ${(100/q.pbt).toFixed(1)}% of PBT.</div>
      <p>Score: <span class="score" id="rkScore">0</span> / 10</p></div>`;
    $$(".mk",el).forEach(x=>x.onchange = () => { $("#rkScore",el).textContent = $$(".mk",el).filter(y=>y.checked).length; });
  }
  gen();
}

/* ---------- 3. Report impact calculator ---------- */
const PERVASIVE_ISSUES = [
  { kind:"mis", perv:true, t:"The audit team found that the accounting records for the whole year are unreliable: errors totalling £{X} affect revenue, receivables, inventory and payables. Management will not correct them.", fix:"Correct the errors across the affected balances." },
  { kind:"scope", perv:true, t:"A cyber-attack destroyed the accounting records for the whole year. Most balances, including revenue of £{X}, cannot be verified by any other procedure.", fix:"Management cannot fix this; the auditor cannot obtain evidence for most of the accounts." }
];
function mountReportPractice(el){
  let q = null, checked = false;
  function gen(){
    const pool = REPORT_ISSUES.concat(R.chance(0.25) ? PERVASIVE_ISSUES : []);
    const it = R.pick(pool);
    const pbt = R.int(20, 160) * 100;            /* £k */
    const ta = Math.round(pbt * R.step(2.5, 6, 0.5) / 100) * 100;
    let ratio = it.perv ? R.step(0.6, 1.5, 0.1) : (R.chance(0.2) ? R.step(0.01, 0.04, 0.005) : R.step(0.05, 0.14, 0.005));
    const X = Math.round(pbt * ratio);
    q = { it, pbt, ta, X, co: R.pick(COMPANIES), gc: it.kind.startsWith("gc") };
    q.pct = X / pbt * 100;
    q.material = q.gc ? true : q.pct >= 5;
    q.perv = !!it.perv;
    if(it.kind==="gc_adequate"){ q.op = "unmod"; q.para = "mu"; }
    else if(it.kind==="gc_inadequate"){ q.op = "qual"; q.para = "basis"; }
    else if(!q.material){ q.op = "unmod"; q.para = "none"; }
    else if(it.kind==="mis"){ q.op = q.perv ? "adverse" : "qual"; q.para = "basis"; }
    else { q.op = q.perv ? "disclaimer" : "qual"; q.para = "basis"; }
    checked = false; render();
  }
  const OPS = [["unmod","Unmodified"],["qual","Qualified ('except for')"],["adverse","Adverse"],["disclaimer","Disclaimer of opinion"]];
  const PARAS = [["none","No extra paragraph"],["basis","Basis for modified opinion paragraph (after the opinion)"],["mu","Material uncertainty related to going concern section"],["eom","Emphasis of matter paragraph"]];
  function render(){
    const text = q.it.t.replace("{X}", fmtK(q.X).replace("£",""));
    el.innerHTML = `
      <div class="toolbar"><button class="btn small" id="rpNew">New issue</button></div>
      <div class="exam-paper">
        <p>You are the audit manager of <b>${q.co}</b>. Draft financial statements show profit before tax of <b>${fmtK(q.pbt)}</b> and total assets of <b>${fmtK(q.ta)}</b>. The audit is nearly complete.</p>
        <p>${text}</p>
        <h3>Required</h3><p>Discuss the issue and describe the impact on the auditor's report, if any, should the issue remain unresolved.</p>
      </div>
      <div class="card" style="margin-top:14px">
        <div class="ans-grid">
          ${q.gc ? "" : `<label class="ans">Amount as % of PBT<input type="text" id="rpPct" placeholder="e.g. 5.5"></label>
          <label class="ans">Material?<select id="rpMat"><option value="">Choose</option><option value="y">Yes</option><option value="n">No</option></select></label>
          <label class="ans">Pervasive?<select id="rpPerv"><option value="">Choose</option><option value="y">Yes</option><option value="n">No</option></select></label>`}
          <label class="ans">Opinion<select id="rpOp"><option value="">Choose</option>${OPS.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select></label>
          <label class="ans">Extra paragraph / section<select id="rpPara"><option value="">Choose</option>${PARAS.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select></label>
        </div>
        <div class="row-btns" style="margin-top:12px"><button class="btn" id="rpCheck">Check</button><span class="score" id="rpScore"></span></div>
        <div id="rpModel"></div>
      </div>`;
    $("#rpNew",el).onclick = gen;
    $("#rpCheck",el).onclick = check;
  }
  function mark(id, ok){ const x = $("#"+id, el); if(x){ x.classList.toggle("ok", ok); x.classList.toggle("no", !ok); x.style.borderColor = ok ? "var(--good)" : "var(--bad)"; x.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)"; } return ok ? 1 : 0; }
  function check(){
    let s = 0, n = 0;
    if(!q.gc){
      n += 3;
      const p = parseFloat(($("#rpPct",el).value||"").replace("%",""));
      s += mark("rpPct", Math.abs(p - q.pct) <= 0.2);
      s += mark("rpMat", $("#rpMat",el).value === (q.material?"y":"n"));
      s += mark("rpPerv", $("#rpPerv",el).value === (q.perv && q.material ? "y" : "n"));
    }
    n += 2;
    s += mark("rpOp", $("#rpOp",el).value === q.op);
    s += mark("rpPara", $("#rpPara",el).value === q.para);
    $("#rpScore",el).textContent = `${s} / ${n}`;
    const opName = OPS.find(o=>o[0]===q.op)[1], paraName = PARAS.find(o=>o[0]===q.para)[1];
    let model;
    if(q.gc){
      model = q.it.kind==="gc_adequate"
        ? `There is a material uncertainty that may cast significant doubt on the company's ability to continue as a going concern. Because the directors' disclosure is <b>adequate</b>, the financial statements are not misstated. The opinion is <b>unmodified</b>, and the report includes a <b>'Material uncertainty related to going concern'</b> section after the basis for opinion, stating the opinion is not modified and cross-referring to the disclosure note.`
        : `There is a material uncertainty over going concern that the directors refuse to disclose. The missing disclosure is a <b>material misstatement</b>. It is likely to be material but not pervasive, so the opinion is <b>qualified 'except for'</b> (adverse if judged pervasive). A <b>basis for qualified opinion</b> paragraph after the opinion explains that a material uncertainty exists and is not adequately disclosed.`;
    } else {
      model = `${q.it.fix} The amount is ${fmtK(q.X)}, which is <b>${q.pct.toFixed(1)}% of PBT</b> (${fmtK(q.X)} ÷ ${fmtK(q.pbt)}) and ${(q.X/q.ta*100).toFixed(1)}% of total assets. `;
      if(!q.material) model += `This is below 5% of PBT, so it is <b>not material</b>. The auditor would ask management to correct it, but the opinion is <b>unmodified</b>.`;
      else if(q.it.kind==="mis") model += `It is <b>material</b>${q.perv ? " and <b>pervasive</b> because it affects many areas of the accounts" : " but <b>not pervasive</b> because it is confined to one balance"}. If management refuses to adjust, the opinion is <b>${opName}</b>, with a <b>${q.perv?"basis for adverse opinion":"basis for qualified opinion"}</b> paragraph after the opinion explaining the misstatement and its effect.`;
      else model += `The auditor cannot obtain sufficient appropriate evidence. The possible effect is <b>material</b>${q.perv ? " and <b>pervasive</b>" : " but <b>not pervasive</b>"}, so the opinion is <b>${opName}</b>, with a <b>${q.perv?"basis for disclaimer of opinion":"basis for qualified opinion"}</b> paragraph explaining the limitation.`;
    }
    $("#rpModel",el).innerHTML = `<div class="note" style="margin-top:12px"><b>Model answer.</b> ${model}<br><span class="muted small">Correct: ${opName} · ${paraName}</span></div>`;
  }
  gen();
}

/* ---------- 4. Subsequent events sorter ---------- */
function mountEventSorter(el){
  let order, i, score, answered;
  function start(){ order = shuffle(EVENTS); i = 0; score = 0; render(); }
  function render(){
    if(i >= order.length){
      el.innerHTML = `<div class="card quiz"><h3>Done: ${score} / ${order.length}</h3><p class="muted">${score/order.length>=0.8?"Solid. The key test is always whether the condition existed at the year end.":"Review the explanations and try again."}</p><button class="btn" id="evAgain">Go again</button></div>`;
      $("#evAgain",el).onclick = start; return;
    }
    const e = order[i]; answered = false;
    el.innerHTML = `<div class="quiz">
      <div class="toolbar"><span class="muted small">Event ${i+1} of ${order.length} · Score ${score}</span></div>
      <div class="progress" style="margin:0 0 14px"><div style="width:${(i/order.length*100).toFixed(1)}%"></div></div>
      <div class="card"><div class="eyebrow">The year end was 31 December. The auditor's report is not yet signed.</div><h3>${e[0]}</h3>
        <div class="row-btns" style="margin-top:12px"><button class="btn" data-v="adj">Adjusting</button><button class="btn warm" data-v="non">Non-adjusting</button></div>
        <div id="evExp"></div></div></div>`;
    $$("[data-v]",el).forEach(b => b.onclick = () => {
      if(answered) return; answered = true;
      const ok = b.dataset.v === e[1]; if(ok) score++;
      $("#evExp",el).innerHTML = `<div class="${ok?"note":"trap"}" style="margin-top:12px"><b>${ok?"Correct":"Not quite"}: ${e[1]==="adj"?"adjusting":"non-adjusting"}.</b> ${e[2]}</div><button class="btn" id="evNext" style="margin-top:8px">Next →</button>`;
      $("#evNext",el).onclick = () => { i++; render(); };
    });
  }
  start();
}
