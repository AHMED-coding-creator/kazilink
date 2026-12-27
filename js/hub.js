/**
 * KaziLink — Assignment Submission Hub
 * Maps all 5 marking criteria (20 marks) + printable PDF group report.
 */

(function () {
  const Store = window.KaziStore;

  const CHECKLIST = [
    { key: 'c1', text: 'Casual-work community problem documented with 3+ real worker/employer interviews (Week 1).' },
    { key: 'c2', text: 'Working KaziLink website runs end-to-end (post -> apply -> hire -> agreement -> complete & rate).' },
    { key: 'c3', text: 'Short setup instructions & offline runnable files ready for examiner.' },
    { key: 'c4', text: 'Tested with at least 3 external intended users (with consent & anonymous labels Tester 1–3).' },
    { key: 'c5', text: 'Honest failures, improvements made, and retest results logged.' },
    { key: 'c6', text: 'One real commercialisation step completed (pitch / pilot / offer) with actual response.' },
    { key: 'c7', text: 'All 3 student names & registration numbers updated (replace [TEMPLATE] placeholders).' },
    { key: 'c8', text: '5–7 min live demonstration rehearsed with all 3 members speaking.' }
  ];

  const RUBRIC = [
    { criterion: 'Community problem and evidence of need', marks: 3, tab: 'problem', detail: 'Roadside casual work challenge in Zanzibar + interview logger.' },
    { criterion: 'Prototype functionality and suitability', marks: 5, tab: 'design', detail: 'Job board, workers directory, applications, hiring, agreements, ratings, EN/SW.' },
    { criterion: 'User testing, improvement and retest', marks: 4, tab: 'testing', detail: 'Consent-based Tester 1–3 logs, failures, fixes, and retest outcomes.' },
    { criterion: 'Business viability and commercialisation evidence', marks: 5, tab: 'business', detail: 'Competitors, TZS revenue model, break-even calculator & pilot tracker.' },
    { criterion: 'Report, demonstration and contributions', marks: 3, tab: 'report', detail: '3-member names/reg nos, demo script & one-click PDF print report.' }
  ];

  function fmtTzs(v) {
    return `TZS ${Number(v || 0).toLocaleString('en-US')}`;
  }

  function renderOverview() {
    const a = Store.getState().assignment;
    const done = CHECKLIST.filter((i) => a.checklist[i.key]).length;
    const pct = Math.round((done / CHECKLIST.length) * 100);

    return `
      <div class="hero-banner">
        <div>
          <span class="hero-kicker">Zanzibar University · BBIT Year 2</span>
          <h1>KaziLink — Practical Innovation Assignment Hub</h1>
          <p>Complete submission website covering every requirement of the <strong>20-mark coursework rubric</strong> alongside the live working <strong>KaziLink</strong> prototype.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-white" id="hubJumpAppBtn">Launch Live Platform</button>
          <button class="btn btn-emerald" id="printReportBtn">Print / Save PDF Report</button>
        </div>
      </div>

      <div class="notice-box">
        <strong>Academic Integrity Reminder:</strong> Items marked <code>[TEMPLATE]</code> (names, registration numbers, interviews, test outcomes, and outreach response) are starter examples showing the required structure. Replace them with your group's <strong>real interviews, real external user tests, and real customer pitch/pilot</strong> before submission.
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Marking Rubric Coverage (20 Marks)</h2>
            <span class="badge badge-blue">5 / 5 Mapped</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Criterion</th><th>Marks</th><th>Section</th></tr></thead>
              <tbody>
                ${RUBRIC.map((r) => `
                  <tr>
                    <td>
                      <strong>${escapeHtml(r.criterion)}</strong>
                      <div style="font-size:0.78rem;color:#64748b">${escapeHtml(r.detail)}</div>
                    </td>
                    <td><strong>${r.marks}</strong></td>
                    <td><button class="btn btn-sm btn-secondary" data-hub-jump="${r.tab}">Open</button></td>
                  </tr>
                `).join('')}
                <tr style="background:#eff6ff"><td><strong>Total Coursework Marks</strong></td><td><strong>20</strong></td><td><span class="badge badge-emerald">Ready</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Submission Readiness Checklist</h2>
            <strong style="color:#1d4ed8">${done}/${CHECKLIST.length} (${pct}%)</strong>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          ${CHECKLIST.map((item) => `
            <label class="checklist-item ${a.checklist[item.key] ? 'done' : ''}">
              <input type="checkbox" data-check-key="${item.key}" ${a.checklist[item.key] ? 'checked' : ''} />
              <span>${escapeHtml(item.text)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h2 class="card-title">Five-Week Work Plan Tracker</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Week</th><th>Task</th><th>Status</th></tr></thead>
            <tbody>
              ${a.weekPlan.map((w, idx) => `
                <tr>
                  <td><strong>Week ${w.week}</strong></td>
                  <td>${escapeHtml(w.title)}</td>
                  <td>
                    <select class="select" data-week-status="${idx}" style="width:140px;padding:0.35rem 0.5rem">
                      ${['Pending', 'In Progress', 'Done'].map((st) => `<option value="${st}" ${w.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderProblem() {
    const a = Store.getState().assignment;
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Community Problem & Evidence (3 Marks)</h1>
          <p class="page-desc">Why Zanzibar needs KaziLink — document your Week 1 interviews with casual workers and local employers.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="addInterviewBtn">+ Add Interview Entry</button>
        </div>
      </div>

      <div class="grid-equal">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:0.45rem">The Problem</h2>
          <p style="margin:0;font-size:0.9rem;color:#334155">
            In Zanzibar, casual workers (<em>vibarua</em> — plumbers, electricians, masons, painters, cleaners, movers, carpenters, and event helpers) still rely on <strong>waiting at roadside junctions</strong> or scattered word-of-mouth to find daily work.
          </p>
          <ul style="font-size:0.88rem;color:#334155;padding-left:1.2rem;margin:0.6rem 0 0">
            <li>Workers lose hours and transport money on days with zero hires.</li>
            <li>Employers (hostels, shops, homeowners) struggle to find verified, reliable help quickly.</li>
            <li>Lack of written agreements leads to wage misunderstandings after work ends.</li>
            <li>Good workers have no portable rating or job history to win repeat clients.</li>
          </ul>
        </div>
        <div class="card">
          <h2 class="card-title" style="margin-bottom:0.45rem">Target Users</h2>
          <p style="margin:0;font-size:0.9rem;color:#334155">
            <strong>Casual Workers:</strong> Skilled and unskilled daily workers looking for steady, transparent TZS wages near their neighbourhood (Tunguu, Fuoni, Stone Town, Chukwani, Mwanakwerekwe, Bububu).
          </p>
          <p style="margin:0.6rem 0 0;font-size:0.9rem;color:#334155">
            <strong>Local Employers:</strong> Student hostels, guesthouses, mini-marts, hardware shops, event organisers, landlords, and families needing short-term help on demand.
          </p>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Interview & Observation Evidence Log</h2>
          <span class="badge badge-amber">${a.interviews.length} record(s)</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Participant</th><th>Area</th><th>Pain Point</th><th>Frequency</th><th>Willing to Pay</th><th>Action</th></tr></thead>
            <tbody>
              ${a.interviews.map((i) => `
                <tr>
                  <td><strong>${escapeHtml(i.label)}</strong></td>
                  <td>${escapeHtml(i.location)}</td>
                  <td>${escapeHtml(i.painPoint)}<div style="font-size:0.75rem;color:#64748b">${escapeHtml(i.notes || '')}</div></td>
                  <td>${escapeHtml(i.frequency)}</td>
                  <td>${escapeHtml(i.willingToPay)}</td>
                  <td><button class="btn btn-sm btn-danger" data-del-interview="${i.id}">Del</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderDesign() {
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Solution Design & Setup Guide (5 Marks)</h1>
          <p class="page-desc">End-to-end architecture and instructions to run KaziLink locally or online.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="hubJumpJobsBtn">Try Job Board</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <h2 class="card-title" style="margin-bottom:0.8rem">Core Task End-to-End Flow</h2>
        <div class="flow-steps">
          <div class="flow-step"><div class="flow-num">1</div><strong>Post Job</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Employer posts a job with skill, Zanzibar area, TZS daily wage, and urgency.</p></div>
          <div class="flow-step"><div class="flow-num">2</div><strong>Apply</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Worker filters jobs, views details, and applies with proposed wage & pitch.</p></div>
          <div class="flow-step"><div class="flow-num">3</div><strong>Hire & Agree</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Employer hires applicant → generates shareable <strong>Work Agreement</strong> receipt.</p></div>
          <div class="flow-step"><div class="flow-num">4</div><strong>Complete & Rate</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Job is marked Completed; worker star rating & job count update live.</p></div>
        </div>
      </div>

      <div class="grid-equal">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:0.45rem">Technical Architecture</h2>
          <ul style="font-size:0.89rem;color:#334155;padding-left:1.2rem;margin:0">
            <li><strong>Pure Web Stack:</strong> HTML5, CSS3, modular Vanilla JS (no build step or dependencies).</li>
            <li><strong>Offline-First Storage:</strong> Persists jobs, workers, applications, ratings, and hub records in <code>localStorage</code>.</li>
            <li><strong>Exports & Charts:</strong> Built-in SVG analytics charts, Jobs CSV export, and full JSON backup.</li>
            <li><strong>Bilingual & Responsive:</strong> Works cleanly on smartphones with instant <strong>EN / SW</strong> toggle.</li>
          </ul>
        </div>
        <div class="card">
          <h2 class="card-title" style="margin-bottom:0.45rem">Short Setup Instructions</h2>
          <div class="code-block">1. Open the folder: kazilink-website/
2. Double-click index.html in Chrome, Edge, Firefox, or Safari.
3. No internet or server installation required!
4. Optional public URL: drag the folder onto Netlify Drop or push to GitHub Pages.
5. Core demo: Post a Job → switch to Worker View → Apply → switch to Employer → Hire → View Agreement → Complete & Rate.</div>
        </div>
      </div>
    `;
  }

  function renderTesting() {
    const a = Store.getState().assignment;
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">User Testing, Improvement & Retest (4 Marks)</h1>
          <p class="page-desc">Test with at least 3 external intended users (consent obtained, anonymous labels) and document honest failures & fixes.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="addTestBtn">+ Add Test Result</button>
        </div>
      </div>

      <div class="notice-box">
        The 3 starter rows show how real test failures led to KaziLink's <strong>EN/SW toggle</strong>, <strong>Work Agreement receipt</strong>, and <strong>Reopen Job</strong> button. Replace <code>[TEMPLATE]</code> rows with your actual external user tests.
      </div>

      <div class="card">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tester & Consent</th><th>Task</th><th>Expected vs Actual</th><th>Difficulty / Status</th><th>Improvement Made</th><th>Retest</th><th>Action</th></tr></thead>
            <tbody>
              ${a.testLogs.map((t) => `
                <tr>
                  <td><strong>${escapeHtml(t.testerLabel)}</strong><br /><span class="badge ${t.consent ? 'badge-emerald' : 'badge-red'}">${t.consent ? 'Consent Given' : 'No Consent'}</span></td>
                  <td>${escapeHtml(t.task)}</td>
                  <td style="font-size:0.81rem"><strong>Exp:</strong> ${escapeHtml(t.expected)}<br /><strong>Act:</strong> ${escapeHtml(t.actual)}</td>
                  <td style="font-size:0.81rem"><span class="badge ${t.status.includes('Fail') ? 'badge-red' : t.status === 'Partial' ? 'badge-amber' : 'badge-emerald'}">${escapeHtml(t.status)}</span><div style="margin-top:3px">${escapeHtml(t.difficulty)}</div></td>
                  <td style="font-size:0.82rem">${escapeHtml(t.changeMade)}</td>
                  <td style="font-size:0.82rem;color:#065f46;font-weight:600">${escapeHtml(t.retestResult)}</td>
                  <td><button class="btn btn-sm btn-danger" data-del-test="${t.id}">Del</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderBusiness() {
    const c = Store.getState().assignment.commercialisation;
    const rev = c.pricePerPlan * c.targetEmployers + c.featuredPosts * c.featuredPrice;
    const profit = rev - c.monthlyCost;
    const bePlans = Math.ceil(c.monthlyCost / Math.max(1, c.pricePerPlan));
    const pb = profit > 0 ? `${(c.startupCost / profit).toFixed(1)} mo` : 'N/A';

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Business Viability & Commercialisation (5 Marks)</h1>
          <p class="page-desc">Competitors, worker-free TZS revenue model, interactive calculator, and real local outreach evidence.</p>
        </div>
      </div>

      <div class="grid-equal">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:0.45rem">Paying Customers & Revenue Model</h2>
          <p style="font-size:0.89rem;color:#334155;margin:0">${escapeHtml(c.targetCustomer)}</p>
          <p style="font-size:0.87rem;color:#334155;margin:0.75rem 0 0"><strong>Pricing:</strong> ${escapeHtml(c.pricingModel)}</p>
        </div>
        <div class="card">
          <h2 class="card-title" style="margin-bottom:0.5rem">Competing Alternatives</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Alternative</th><th>Speed</th><th>Verified</th><th>Agreement</th><th>Cost</th></tr></thead>
              <tbody>
                <tr><td>Roadside Junction</td><td>Slow</td><td>No</td><td>No</td><td>Transport loss</td></tr>
                <tr><td>WhatsApp Groups</td><td>Messy</td><td>No</td><td>No</td><td>Free / Unorganised</td></tr>
                <tr><td>Informal Broker</td><td>Medium</td><td>Partial</td><td>Verbal</td><td>10–20% cut</td></tr>
                <tr style="background:#eff6ff"><td><strong>KaziLink</strong></td><td><strong>Fast</strong></td><td><strong>ID + Stars</strong></td><td><strong>Digital</strong></td><td><strong>Worker Free / 2k post</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <div class="card-header">
          <h2 class="card-title">Interactive Monthly Revenue & Break-Even Calculator (TZS)</h2>
          <span class="badge badge-blue">Live Model</span>
        </div>
        <div class="calc-grid">
          <div class="form-group"><label class="label">Startup Cost</label><input class="input" id="calcStartup" type="number" step="5000" value="${c.startupCost}" /></div>
          <div class="form-group"><label class="label">Monthly Op. Cost</label><input class="input" id="calcMonthly" type="number" step="5000" value="${c.monthlyCost}" /></div>
          <div class="form-group"><label class="label">Pro Plan (TZS/mo)</label><input class="input" id="calcPlanPrice" type="number" step="1000" value="${c.pricePerPlan}" /></div>
          <div class="form-group"><label class="label">Pro Employers</label><input class="input" id="calcEmployers" type="number" value="${c.targetEmployers}" /></div>
          <div class="form-group"><label class="label">Featured Posts / mo</label><input class="input" id="calcFeatured" type="number" value="${c.featuredPosts}" /></div>
          <div class="form-group"><label class="label">Price / Featured Post</label><input class="input" id="calcFeaturedPrice" type="number" step="500" value="${c.featuredPrice}" /></div>
        </div>
        <div class="kpi-grid" style="margin-bottom:0">
          <div class="kpi-card accent-blue"><span class="kpi-label">Est. Monthly Revenue</span><span class="kpi-value" id="resRev">${fmtTzs(rev)}</span></div>
          <div class="kpi-card accent-emerald"><span class="kpi-label">Monthly Net Profit</span><span class="kpi-value" id="resProfit">${fmtTzs(profit)}</span></div>
          <div class="kpi-card accent-navy"><span class="kpi-label">Break-Even (Plans only)</span><span class="kpi-value" id="resBE">${bePlans} employers</span></div>
          <div class="kpi-card accent-amber"><span class="kpi-label">Startup Payback</span><span class="kpi-value" id="resPB">${pb}</span></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h2 class="card-title">One Real Commercialisation Step (Pilot / Offer / Pitch)</h2><span class="badge badge-amber">Editable Evidence</span></div>
        <form id="outreachForm" class="form-grid">
          <div class="form-group full"><label class="label">Step Taken</label><textarea class="textarea" name="outreachStep">${escapeHtml(c.outreachStep)}</textarea></div>
          <div class="form-group full"><label class="label">Real Response Received</label><textarea class="textarea" name="outreachResponse">${escapeHtml(c.outreachResponse)}</textarea></div>
          <div class="form-group full"><label class="label">Next Step</label><textarea class="textarea" name="nextStep">${escapeHtml(c.nextStep)}</textarea></div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end"><button type="submit" class="btn btn-primary">Save Evidence</button></div>
        </form>
      </div>
    `;
  }

  function renderReport() {
    const g = Store.getState().assignment.groupInfo;
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Group Report, Contributions & Live Demo (3 Marks)</h1>
          <p class="page-desc">Add all 3 group members' names and registration numbers, review the demo script, and export a print-ready PDF report.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-emerald" id="printReportBtn2">Print / Save Full PDF Report</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem">
        <div class="card-header"><h2 class="card-title">Group Details & 3-Member Contributions</h2><span class="badge badge-blue">Exactly 3 Students</span></div>
        <form id="groupInfoForm">
          <div class="form-grid" style="margin-bottom:1rem">
            <div class="form-group"><label class="label">Target Community</label><input class="input" name="community" value="${escapeHtml(g.community)}" /></div>
            <div class="form-group"><label class="label">Submission Date</label><input class="input" name="submissionDate" type="date" value="${escapeHtml(g.submissionDate)}" /></div>
          </div>
          <div class="grid-3">
            ${g.members.map((m, idx) => `
              <div class="card" style="background:#f8fafc;padding:0.9rem">
                <div style="font-weight:800;font-size:0.86rem;color:#1d4ed8;margin-bottom:0.45rem">Member ${idx + 1}</div>
                <div class="form-group" style="margin-bottom:0.45rem"><label class="label">Full Name</label><input class="input" name="m${idx}_name" value="${escapeHtml(m.name)}" /></div>
                <div class="form-group" style="margin-bottom:0.45rem"><label class="label">Registration No.</label><input class="input" name="m${idx}_reg" value="${escapeHtml(m.regNo)}" /></div>
                <div class="form-group" style="margin-bottom:0.45rem"><label class="label">Role</label><input class="input" name="m${idx}_role" value="${escapeHtml(m.role)}" /></div>
                <div class="form-group"><label class="label">Contribution</label><textarea class="textarea" name="m${idx}_contrib" style="min-height:60px">${escapeHtml(m.contribution)}</textarea></div>
              </div>
            `).join('')}
          </div>
          <div style="display:flex;justify-content:flex-end"><button type="submit" class="btn btn-primary">Save Group Details</button></div>
        </form>
      </div>

      <div class="card">
        <div class="card-header"><h2 class="card-title">Live Demonstration Script (5–7 Minutes, All 3 Members)</h2></div>
        <div class="flow-steps">
          <div class="flow-step"><div class="flow-num">1</div><strong>Member 1 — Problem & Evidence (~1.5 min)</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Present the Zanzibar casual-worker problem and share real quotes from your worker & employer interviews.</p></div>
          <div class="flow-step"><div class="flow-num">2</div><strong>Member 2 — Live Core Task (~3 min)</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Post a job → switch to Worker View & apply → switch to Employer View, hire worker → show Work Agreement → toggle EN/SW → Complete & Rate.</p></div>
          <div class="flow-step"><div class="flow-num">3</div><strong>Member 3 — Business & Outreach (~2 min)</strong><p style="margin:0.25rem 0 0;font-size:0.83rem;color:#475569">Walk through competitor advantage, TZS pricing/calculator, and the real response from your pilot/pitch outreach.</p></div>
        </div>
      </div>
    `;
  }

  function printFullReport() {
    const state = Store.getState();
    const a = state.assignment;
    const g = a.groupInfo;
    const c = a.commercialisation;
    const m = Store.getMetrics();
    const rev = c.pricePerPlan * c.targetEmployers + c.featuredPosts * c.featuredPrice;

    document.getElementById('printReportRoot').innerHTML = `
      <h1>${escapeHtml(g.assignmentTitle)}</h1>
      <div class="print-meta">
        <strong>${escapeHtml(g.university)}</strong> · ${escapeHtml(g.program)}<br />
        Course: ${escapeHtml(g.course)} · Date: ${escapeHtml(g.submissionDate || new Date().toISOString().slice(0, 10))}
      </div>

      <h2>1. Group Members & Contributions</h2>
      <table>
        <thead><tr><th>Name</th><th>Registration No.</th><th>Role</th><th>Contribution</th></tr></thead>
        <tbody>${g.members.map((mem) => `<tr><td>${escapeHtml(mem.name)}</td><td>${escapeHtml(mem.regNo)}</td><td>${escapeHtml(mem.role)}</td><td>${escapeHtml(mem.contribution)}</td></tr>`).join('')}</tbody>
      </table>

      <h2>2. Community Problem & Evidence of Need</h2>
      <p><strong>Target Community:</strong> ${escapeHtml(g.community)}</p>
      <table>
        <thead><tr><th>Participant</th><th>Location</th><th>Pain Point</th><th>Willing to Pay</th></tr></thead>
        <tbody>${a.interviews.map((i) => `<tr><td>${escapeHtml(i.label)}</td><td>${escapeHtml(i.location)}</td><td>${escapeHtml(i.painPoint)}</td><td>${escapeHtml(i.willingToPay)}</td></tr>`).join('')}</tbody>
      </table>

      <h2>3. Solution Design — KaziLink Web Platform</h2>
      <p>KaziLink connects casual workers with employers through an offline-capable responsive web app featuring a Job Board, Worker Directory, Application & Hiring workflow, shareable Work Agreement receipts, Reopen Job handling, Star Ratings, and English/Swahili toggle. Current snapshot: ${m.totalJobs} jobs (${m.openJobs} open, ${m.completedJobs} completed), ${m.totalWorkers} workers (${m.verifiedWorkers} verified).</p>

      <h2>4. User Testing, Improvements & Retest Results</h2>
      <table>
        <thead><tr><th>Tester (Consent)</th><th>Task</th><th>Difficulty / Status</th><th>Improvement</th><th>Retest</th></tr></thead>
        <tbody>${a.testLogs.map((t) => `<tr><td>${escapeHtml(t.testerLabel)} (${t.consent ? 'Yes' : 'No'})</td><td>${escapeHtml(t.task)}</td><td>${escapeHtml(t.status)}: ${escapeHtml(t.difficulty)}</td><td>${escapeHtml(t.changeMade)}</td><td>${escapeHtml(t.retestResult)}</td></tr>`).join('')}</tbody>
      </table>

      <h2>5. Business Viability & Commercialisation Evidence</h2>
      <p><strong>Target Customer:</strong> ${escapeHtml(c.targetCustomer)}</p>
      <p><strong>Revenue Model:</strong> ${escapeHtml(c.pricingModel)}</p>
      <p><strong>Financial Snapshot:</strong> Startup ${fmtTzs(c.startupCost)} | Monthly Cost ${fmtTzs(c.monthlyCost)} | Projected Revenue ${fmtTzs(rev)}/mo.</p>
      <p><strong>Real Step Taken:</strong> ${escapeHtml(c.outreachStep)}</p>
      <p><strong>Customer Response:</strong> ${escapeHtml(c.outreachResponse)}</p>
      <p><strong>Next Step:</strong> ${escapeHtml(c.nextStep)}</p>
    `;
    window.print();
  }

  function showAddInterviewModal() {
    window.openKaziModal('Add Interview / Observation', `
      <form id="intForm" class="form-grid">
        <div class="form-group"><label class="label">Anonymous Label *</label><input class="input" name="label" required placeholder="Casual Worker 3" /></div>
        <div class="form-group"><label class="label">Area *</label><input class="input" name="location" required placeholder="Tunguu" /></div>
        <div class="form-group full"><label class="label">Pain Point Observed *</label><textarea class="textarea" name="painPoint" required></textarea></div>
        <div class="form-group"><label class="label">Frequency</label><input class="input" name="frequency" value="Daily" /></div>
        <div class="form-group"><label class="label">Willing to Pay?</label><input class="input" name="willingToPay" placeholder="Yes / No / Amount" /></div>
        <div class="form-group full"><label class="label">Notes</label><input class="input" name="notes" /></div>
        <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.5rem">
          <button type="button" class="btn btn-secondary" onclick="window.closeKaziModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Entry</button>
        </div>
      </form>
    `);
    document.getElementById('intForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target).entries());
      Store.getState().assignment.interviews.push({ id: `INT-${Date.now()}`, ...data });
      Store.save();
      window.closeKaziModal();
      window.showToast('Interview added.');
    });
  }

  function showAddTestModal() {
    window.openKaziModal('Add User Test Result', `
      <form id="tstForm" class="form-grid">
        <div class="form-group"><label class="label">Anonymous Label *</label><input class="input" name="testerLabel" required placeholder="Tester 4" /></div>
        <div class="form-group"><label class="label">Status</label>
          <select class="select" name="status"><option>Pass</option><option>Partial</option><option>Fail -> Fixed</option><option>Fail</option></select>
        </div>
        <div class="form-group full"><label style="display:flex;align-items:center;gap:0.5rem;font-size:0.86rem"><input type="checkbox" name="consent" checked /> Consent obtained (anonymous label used)</label></div>
        <div class="form-group full"><label class="label">Realistic Task *</label><textarea class="textarea" name="task" required></textarea></div>
        <div class="form-group"><label class="label">Expected Result *</label><textarea class="textarea" name="expected" required></textarea></div>
        <div class="form-group"><label class="label">Actual Result *</label><textarea class="textarea" name="actual" required></textarea></div>
        <div class="form-group full"><label class="label">Difficulty / Honest Failure</label><input class="input" name="difficulty" /></div>
        <div class="form-group"><label class="label">Change Made</label><input class="input" name="changeMade" /></div>
        <div class="form-group"><label class="label">Retest Result</label><input class="input" name="retestResult" /></div>
        <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.5rem">
          <button type="button" class="btn btn-secondary" onclick="window.closeKaziModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Test</button>
        </div>
      </form>
    `);
    document.getElementById('tstForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      Store.getState().assignment.testLogs.push({
        id: `TST-${Date.now()}`,
        testerLabel: fd.get('testerLabel'),
        consent: Boolean(fd.get('consent')),
        task: fd.get('task'),
        expected: fd.get('expected'),
        actual: fd.get('actual'),
        difficulty: fd.get('difficulty') || 'None',
        status: fd.get('status'),
        changeMade: fd.get('changeMade') || 'N/A',
        retestResult: fd.get('retestResult') || 'Pending'
      });
      Store.save();
      window.closeKaziModal();
      window.showToast('Test result saved.');
    });
  }

  window.KaziHub = {
    renderTab(tab) {
      if (tab === 'overview') return renderOverview();
      if (tab === 'problem') return renderProblem();
      if (tab === 'design') return renderDesign();
      if (tab === 'testing') return renderTesting();
      if (tab === 'business') return renderBusiness();
      if (tab === 'report') return renderReport();
      return renderOverview();
    },

    bindEvents(tab) {
      document.getElementById('hubJumpAppBtn')?.addEventListener('click', () => {
        window.KaziUI.mode = 'app'; window.KaziUI.appTab = 'home'; window.renderKazi();
      });
      document.getElementById('hubJumpJobsBtn')?.addEventListener('click', () => {
        window.KaziUI.mode = 'app'; window.KaziUI.appTab = 'jobs'; window.renderKazi();
      });
      document.querySelectorAll('[data-hub-jump]').forEach((btn) => {
        btn.addEventListener('click', () => { window.KaziUI.hubTab = btn.dataset.hubJump; window.renderKazi(); });
      });
      document.getElementById('printReportBtn')?.addEventListener('click', printFullReport);
      document.getElementById('printReportBtn2')?.addEventListener('click', printFullReport);

      if (tab === 'overview') {
        document.querySelectorAll('[data-check-key]').forEach((cb) => {
          cb.addEventListener('change', () => {
            Store.getState().assignment.checklist[cb.dataset.checkKey] = cb.checked; Store.save();
          });
        });
        document.querySelectorAll('[data-week-status]').forEach((sel) => {
          sel.addEventListener('change', () => {
            Store.getState().assignment.weekPlan[Number(sel.dataset.weekStatus)].status = sel.value; Store.save();
          });
        });
      }
      if (tab === 'problem') {
        document.getElementById('addInterviewBtn')?.addEventListener('click', showAddInterviewModal);
        document.querySelectorAll('[data-del-interview]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const a = Store.getState().assignment;
            a.interviews = a.interviews.filter((i) => i.id !== btn.dataset.delInterview);
            Store.save(); window.showToast('Entry deleted.');
          });
        });
      }
      if (tab === 'testing') {
        document.getElementById('addTestBtn')?.addEventListener('click', showAddTestModal);
        document.querySelectorAll('[data-del-test]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const a = Store.getState().assignment;
            a.testLogs = a.testLogs.filter((t) => t.id !== btn.dataset.delTest);
            Store.save(); window.showToast('Test log deleted.');
          });
        });
      }
      if (tab === 'business') {
        const recalc = () => {
          const c = Store.getState().assignment.commercialisation;
          c.startupCost = Number(document.getElementById('calcStartup').value) || 0;
          c.monthlyCost = Number(document.getElementById('calcMonthly').value) || 0;
          c.pricePerPlan = Math.max(1000, Number(document.getElementById('calcPlanPrice').value) || 1000);
          c.targetEmployers = Math.max(0, Number(document.getElementById('calcEmployers').value) || 0);
          c.featuredPosts = Math.max(0, Number(document.getElementById('calcFeatured').value) || 0);
          c.featuredPrice = Math.max(0, Number(document.getElementById('calcFeaturedPrice').value) || 0);
          const rev = c.pricePerPlan * c.targetEmployers + c.featuredPosts * c.featuredPrice;
          const profit = rev - c.monthlyCost;
          const be = Math.ceil(c.monthlyCost / c.pricePerPlan);
          document.getElementById('resRev').textContent = fmtTzs(rev);
          document.getElementById('resProfit').textContent = fmtTzs(profit);
          document.getElementById('resBE').textContent = `${be} employers`;
          document.getElementById('resPB').textContent = profit > 0 ? `${(c.startupCost / profit).toFixed(1)} mo` : 'N/A';
          localStorage.setItem(window.KAZILINK_DATA.STORE_KEY, JSON.stringify(Store.getState()));
        };
        ['calcStartup', 'calcMonthly', 'calcPlanPrice', 'calcEmployers', 'calcFeatured', 'calcFeaturedPrice'].forEach((id) => {
          document.getElementById(id)?.addEventListener('input', recalc);
        });
        document.getElementById('outreachForm')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const c = Store.getState().assignment.commercialisation;
          c.outreachStep = fd.get('outreachStep');
          c.outreachResponse = fd.get('outreachResponse');
          c.nextStep = fd.get('nextStep');
          Store.save(); window.showToast('Commercialisation evidence saved.');
        });
      }
      if (tab === 'report') {
        document.getElementById('groupInfoForm')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const g = Store.getState().assignment.groupInfo;
          g.community = fd.get('community');
          g.submissionDate = fd.get('submissionDate');
          g.members.forEach((m, idx) => {
            m.name = fd.get(`m${idx}_name`);
            m.regNo = fd.get(`m${idx}_reg`);
            m.role = fd.get(`m${idx}_role`);
            m.contribution = fd.get(`m${idx}_contrib`);
          });
          Store.save(); window.showToast('Group details saved!');
        });
      }
    }
  };
})();
