/**
 * KaziLink — Main Live Prototype UI & Router
 */

(function () {
  const DATA = window.KAZILINK_DATA;
  const Store = window.KaziStore;

  const ui = {
    mode: 'app', // 'app' | 'hub'
    appTab: 'home', // home | jobs | workers | post | manage | profile | contact | admin
    hubTab: 'overview', // overview | problem | design | testing | business | report
    adminUnlocked: false,
    adminSubTab: 'settings', // settings | inbox | workers | jobs
    jobSearch: '',
    jobCategory: 'All',
    jobLocation: 'All',
    jobUrgentOnly: false,
    workerSearch: '',
    workerTrade: 'All',
    workerAvailableOnly: false,
    manageFilter: 'all'
  };
  window.KaziUI = ui;

  function t(key) {
    const lang = Store.getState().lang;
    return (DATA.i18n[lang] && DATA.i18n[lang][key]) || DATA.i18n.en[key] || key;
  }

  function fmtTzs(v) {
    return `TZS ${Number(v || 0).toLocaleString('en-US')}`;
  }

  function initials(name) {
    return String(name || 'W').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  }

  function toast(msg, type = 'ok') {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }
  window.showToast = toast;

  function openModal(title, html) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = html;
    document.getElementById('modalBackdrop').classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }
  window.openKaziModal = openModal;
  window.closeKaziModal = closeModal;

  function renderHeader() {
    const state = Store.getState();
    const cfg = state.siteConfig;
    const telClean = cfg.servicePhone.replace(/[^\d+]/g, '');
    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(`Hello ${cfg.siteName}, I need assistance with your service.`)}`;

    const serviceBar = document.getElementById('serviceBar');
    if (serviceBar) {
      serviceBar.innerHTML = `
        <div>
          <span>Owner / Admin: <strong>${escapeHtml(cfg.ownerName)}</strong> · ${escapeHtml(cfg.workingHours)}</span>
        </div>
        <div class="service-bar-links">
          <a class="service-link" href="tel:${escapeHtml(telClean)}">📞 Service: ${escapeHtml(cfg.servicePhone)}</a>
          <a class="service-link wa" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener">WhatsApp</a>
          <button class="link-btn" style="color:#fde68a;font-size:0.78rem" id="topAdminShortcut">Admin Panel</button>
        </div>
      `;
      document.getElementById('topAdminShortcut')?.addEventListener('click', () => {
        ui.mode = 'app';
        ui.appTab = 'admin';
        render();
      });
    }

    const brandTitle = document.querySelector('.brand-title');
    const brandSub = document.querySelector('.brand-sub');
    if (brandTitle) brandTitle.textContent = cfg.siteName;
    if (brandSub) brandSub.textContent = cfg.tagline;

    const fab = document.getElementById('fabWhatsapp');
    if (fab) {
      fab.href = waUrl;
      fab.textContent = `WhatsApp · ${cfg.servicePhone}`;
    }

    const footer = document.getElementById('siteFooter');
    if (footer) {
      footer.innerHTML = `
        <div>
          <strong>${escapeHtml(cfg.siteName)}</strong> · Managed by <strong>${escapeHtml(cfg.ownerName)}</strong> · Service: <a href="tel:${escapeHtml(telClean)}" style="color:#1d4ed8;font-weight:700;text-decoration:none">${escapeHtml(cfg.servicePhone)}</a> · ${escapeHtml(cfg.officeAddress)}
        </div>
        <div class="footer-links">
          <button class="link-btn" id="footerContactBtn">Service & Contact</button>
          <button class="link-btn" id="footerAdminBtn">Admin</button>
          <button class="link-btn" id="footerResetBtn">Reset Demo Data</button>
        </div>
      `;
      document.getElementById('footerContactBtn')?.addEventListener('click', () => { ui.mode = 'app'; ui.appTab = 'contact'; render(); });
      document.getElementById('footerAdminBtn')?.addEventListener('click', () => { ui.mode = 'app'; ui.appTab = 'admin'; render(); });
      document.getElementById('footerResetBtn')?.addEventListener('click', () => {
        if (confirm('Reset all demo jobs, workers, applications, and templates?')) {
          Store.resetDemo(); toast('Demo data reset.');
        }
      });
    }

    document.getElementById('modeAppBtn').classList.toggle('active', ui.mode === 'app');
    document.getElementById('modeHubBtn').classList.toggle('active', ui.mode === 'hub');
    document.getElementById('modeAppBtn').setAttribute('aria-selected', String(ui.mode === 'app'));
    document.getElementById('modeHubBtn').setAttribute('aria-selected', String(ui.mode === 'hub'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.getElementById('langToggleBtn').innerHTML = state.lang === 'en'
      ? `<span>EN</span> / <span class="muted-lang">SW</span>`
      : `<span class="muted-lang">EN</span> / <span>SW</span>`;
  }

  function renderSubnav() {
    const subnav = document.getElementById('subnav');
    const m = Store.getMetrics();
    if (ui.mode === 'app') {
      const tabs = [
        { id: 'home', label: t('navHome') },
        { id: 'jobs', label: t('navJobs'), badge: m.openJobs || null },
        { id: 'workers', label: t('navWorkers'), badge: m.totalWorkers || null },
        { id: 'post', label: t('navPost') },
        { id: 'manage', label: t('navManage'), badge: m.pendingApps || null, badgeCls: 'amber' },
        { id: 'profile', label: t('navProfile') },
        { id: 'contact', label: t('navContact') },
        { id: 'admin', label: t('navAdmin'), badge: m.pendingInquiries || null, badgeCls: 'amber' }
      ];
      subnav.innerHTML = tabs.map((tab) => `
        <button class="nav-tab ${ui.appTab === tab.id ? 'active' : ''}" data-app-tab="${tab.id}">
          ${escapeHtml(tab.label)}
          ${tab.badge ? `<span class="nav-badge ${tab.badgeCls || ''}">${tab.badge}</span>` : ''}
        </button>
      `).join('');
    } else {
      const tabs = [
        { id: 'overview', label: '1. Overview & Rubric' },
        { id: 'problem', label: '2. Problem & Evidence' },
        { id: 'design', label: '3. Design & Setup' },
        { id: 'testing', label: '4. User Testing & Retest' },
        { id: 'business', label: '5. Commercialisation' },
        { id: 'report', label: '6. Report & Live Demo' }
      ];
      subnav.innerHTML = tabs.map((tab) => `
        <button class="nav-tab ${ui.hubTab === tab.id ? 'active' : ''}" data-hub-tab="${tab.id}">
          ${escapeHtml(tab.label)}
        </button>
      `).join('');
    }
  }

  function renderRoleStrip() {
    const strip = document.getElementById('roleStrip');
    const state = Store.getState();
    if (ui.mode !== 'app') {
      strip.classList.add('hidden');
      return;
    }
    strip.classList.remove('hidden');
    const currentWorker = state.workers.find((w) => w.id === state.currentWorkerId);
    strip.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap">
        <strong style="color:#1e3a8a">Active Demo Mode:</strong>
        <div class="role-toggle">
          <button class="role-btn ${state.activeRole === 'worker' ? 'active' : ''}" data-set-role="worker">${escapeHtml(t('roleWorker'))}</button>
          <button class="role-btn ${state.activeRole === 'employer' ? 'active' : ''}" data-set-role="employer">${escapeHtml(t('roleEmployer'))}</button>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap">
        ${state.activeRole === 'worker'
          ? `<span>Signed in as:</span>
             <select class="select" id="switchWorkerSelect" style="width:auto;padding:0.25rem 0.5rem;font-size:0.8rem">
               ${state.workers.map((w) => `<option value="${w.id}" ${w.id === state.currentWorkerId ? 'selected' : ''}>${escapeHtml(w.name)} (${escapeHtml(w.trade)})</option>`).join('')}
             </select>`
          : `<span>Employer: <strong>${escapeHtml(state.currentEmployerName)}</strong> · <button class="link-btn" data-jump-tab="post">+ Post New Job</button></span>`
        }
      </div>
    `;
  }

  function renderHome() {
    const state = Store.getState();
    const m = Store.getMetrics();
    const latestOpen = state.jobs.filter((j) => j.status === 'Open').slice(0, 3);
    const topWorkers = [...state.workers].sort((a, b) => b.rating - a.rating || b.completedJobs - a.completedJobs).slice(0, 3);

    return `
      <div class="hero-banner">
        <div>
          <span class="hero-kicker">Zanzibar Digital Labour Marketplace</span>
          <h1>Connecting Casual Workers with Trusted Employers — Fast.</h1>
          <p><strong>KaziLink</strong> helps skilled day workers (<em>vibarua</em>) find reliable work without waiting roadside, while local employers hire verified workers with clear TZS daily pay and written work agreements.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-white btn-lg" data-jump-tab="jobs">Browse ${m.openJobs} Open Jobs</button>
          <button class="btn btn-emerald btn-lg" data-jump-tab="post">+ Post a Job</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card accent-blue">
          <span class="kpi-label">${escapeHtml(t('openJobs'))}</span>
          <span class="kpi-value">${m.openJobs}</span>
          <span class="kpi-sub">Ready for applications now</span>
        </div>
        <div class="kpi-card accent-amber">
          <span class="kpi-label">${escapeHtml(t('activeHires'))}</span>
          <span class="kpi-value">${m.assignedJobs}</span>
          <span class="kpi-sub">${m.pendingApps} pending application(s)</span>
        </div>
        <div class="kpi-card accent-emerald">
          <span class="kpi-label">${escapeHtml(t('verifiedWorkers'))}</span>
          <span class="kpi-value">${m.verifiedWorkers} / ${m.totalWorkers}</span>
          <span class="kpi-sub">${m.completedJobs} job(s) completed & rated</span>
        </div>
        <div class="kpi-card accent-navy">
          <span class="kpi-label">${escapeHtml(t('agreedWages'))}</span>
          <span class="kpi-value">${fmtTzs(m.agreedWages)}</span>
          <span class="kpi-sub">Across assigned & completed work</span>
        </div>
      </div>

      <div class="grid-3">
        <div class="card">
          <div class="card-header"><h2 class="card-title">Jobs by Skill Category</h2></div>
          ${window.KaziCharts.renderCategoryBars(state.jobs)}
        </div>
        <div class="card">
          <div class="card-header"><h2 class="card-title">Job Status Breakdown</h2></div>
          ${window.KaziCharts.renderStatusDonut(state.jobs)}
        </div>
        <div class="card">
          <div class="card-header"><h2 class="card-title">Top Zanzibar Areas</h2></div>
          ${window.KaziCharts.renderAreaChart(state.jobs)}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Latest Open Jobs</h2>
            <button class="link-btn" data-jump-tab="jobs">View all →</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.7rem">
            ${latestOpen.map((j) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;padding:0.7rem;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc">
                <div>
                  <div style="font-weight:700;color:#0f172a">
                    ${escapeHtml(j.title)}
                    ${j.urgent ? `<span class="badge badge-amber" style="margin-left:4px">${escapeHtml(t('urgent'))}</span>` : ''}
                  </div>
                  <div style="font-size:0.8rem;color:#64748b">${escapeHtml(j.category)} · ${escapeHtml(j.location)} · ${escapeHtml(j.duration)}</div>
                </div>
                <div style="text-align:right;flex-shrink:0">
                  <div style="font-weight:800;color:#047857">${fmtTzs(j.wage)}</div>
                  <button class="btn btn-sm btn-primary" data-open-apply="${j.id}" style="margin-top:3px">${escapeHtml(t('applyNow'))}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Top-Rated Casual Workers</h2>
            <button class="link-btn" data-jump-tab="workers">Directory →</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.7rem">
            ${topWorkers.map((w) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.65rem;border:1px solid #e2e8f0;border-radius:10px">
                <div style="display:flex;align-items:center;gap:0.65rem">
                  <div class="avatar" style="width:40px;height:40px;font-size:0.85rem">${initials(w.name)}</div>
                  <div>
                    <div style="font-weight:700">${escapeHtml(w.name)} ${w.verified ? '<span class="badge badge-emerald">✓</span>' : ''}</div>
                    <div style="font-size:0.79rem;color:#475569">${escapeHtml(w.trade)} · ${escapeHtml(w.location)}</div>
                  </div>
                </div>
                <div style="text-align:right">
                  <div class="stars">★ ${w.rating}</div>
                  <div style="font-size:0.75rem;color:#64748b">${w.completedJobs} jobs</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderJobs() {
    const state = Store.getState();
    const q = ui.jobSearch.trim().toLowerCase();
    const filtered = state.jobs.filter((j) => {
      const matchQ = !q || j.title.toLowerCase().includes(q) || j.description.toLowerCase().includes(q) || j.employerName.toLowerCase().includes(q);
      const matchCat = ui.jobCategory === 'All' || j.category === ui.jobCategory;
      const matchLoc = ui.jobLocation === 'All' || j.location === ui.jobLocation;
      const matchUrg = !ui.jobUrgentOnly || j.urgent;
      return matchQ && matchCat && matchLoc && matchUrg;
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navJobs'))}</h1>
          <p class="page-desc">Browse verified casual jobs across Zanzibar. Apply in one click with your proposed daily wage.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="exportJobsCsvBtn">↓ Export Jobs CSV</button>
          <button class="btn btn-emerald" data-jump-tab="post">+ ${escapeHtml(t('navPost'))}</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.1rem">
        <div class="toolbar" style="margin-bottom:0">
          <input class="input search-box" id="jobSearchInput" type="search" placeholder="Search job title, skill or employer..." value="${escapeHtml(ui.jobSearch)}" />
          <select class="select" id="jobCategorySelect" style="width:auto;min-width:175px">
            <option value="All">All Categories</option>
            ${DATA.categories.map((c) => `<option value="${escapeHtml(c)}" ${ui.jobCategory === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
          <select class="select" id="jobLocationSelect" style="width:auto;min-width:145px">
            <option value="All">All Areas</option>
            ${DATA.locations.map((l) => `<option value="${escapeHtml(l)}" ${ui.jobLocation === l ? 'selected' : ''}>${escapeHtml(l)}</option>`).join('')}
          </select>
          <label style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.84rem;font-weight:600;cursor:pointer;white-space:nowrap">
            <input type="checkbox" id="jobUrgentCheck" ${ui.jobUrgentOnly ? 'checked' : ''} />
            Urgent Only
          </label>
        </div>
      </div>

      <div class="job-grid">
        ${filtered.map((j) => {
          const appsCount = state.applications.filter((a) => a.jobId === j.id).length;
          const alreadyApplied = state.applications.some((a) => a.jobId === j.id && a.workerId === state.currentWorkerId);
          const statusCls = j.status === 'Open' ? 'badge-blue' : j.status === 'Assigned' ? 'badge-amber' : 'badge-emerald';
          return `
            <article class="job-card ${j.urgent ? 'urgent' : ''}">
              <div class="job-top">
                <div>
                  <span class="badge ${statusCls}">${escapeHtml(j.status)}</span>
                  ${j.urgent ? `<span class="badge badge-amber" style="margin-left:3px">${escapeHtml(t('urgent'))}</span>` : ''}
                </div>
                <span style="font-size:0.76rem;color:#64748b">${escapeHtml(j.id)}</span>
              </div>
              <h3 class="job-title">${escapeHtml(j.title)}</h3>
              <div class="job-meta">
                <span><strong>${escapeHtml(j.category)}</strong></span>
                <span>📍 ${escapeHtml(j.location)}</span>
                <span>⏱ ${escapeHtml(j.duration)}</span>
                <span>📅 ${escapeHtml(j.dateNeeded)}</span>
              </div>
              <p class="job-desc">${escapeHtml(j.description)}</p>
              <div style="font-size:0.8rem;color:#475569">
                Employer: <strong>${escapeHtml(j.employerName)}</strong> · ${appsCount} applicant(s)
              </div>
              <div class="job-foot">
                <div>
                  <div class="job-wage">${fmtTzs(j.wage)}</div>
                  <div style="font-size:0.73rem;color:#64748b">${j.workersNeeded} worker(s) needed</div>
                </div>
                <div style="display:flex;gap:0.4rem">
                  ${j.status === 'Open'
                    ? (alreadyApplied
                        ? `<button class="btn btn-sm btn-secondary" disabled>✓ ${escapeHtml(t('applied'))}</button>`
                        : `<button class="btn btn-sm btn-primary" data-open-apply="${j.id}">${escapeHtml(t('applyNow'))}</button>`)
                    : `<button class="btn btn-sm btn-secondary" data-view-agreement="${j.id}">${escapeHtml(t('agreement'))}</button>`
                  }
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
      ${filtered.length === 0 ? '<div class="card"><p class="empty-muted">No jobs match your filters. Try clearing a filter or post a new job.</p></div>' : ''}
    `;
  }

  function renderWorkers() {
    const state = Store.getState();
    const q = ui.workerSearch.trim().toLowerCase();
    const filtered = state.workers.filter((w) => {
      const matchQ = !q || w.name.toLowerCase().includes(q) || w.location.toLowerCase().includes(q) || w.skills.some((s) => s.toLowerCase().includes(q));
      const matchTrade = ui.workerTrade === 'All' || w.trade === ui.workerTrade;
      const matchAvail = !ui.workerAvailableOnly || w.available;
      return matchQ && matchTrade && matchAvail;
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navWorkers'))} Directory</h1>
          <p class="page-desc">Browse local casual workers by trade, rating, verification status, and Zanzibar location. Invite directly to an open job.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" data-jump-tab="profile">+ Add / Edit Worker Profile</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.1rem">
        <div class="toolbar" style="margin-bottom:0">
          <input class="input search-box" id="workerSearchInput" type="search" placeholder="Search worker name, skill or area..." value="${escapeHtml(ui.workerSearch)}" />
          <select class="select" id="workerTradeSelect" style="width:auto;min-width:190px">
            <option value="All">All Trades</option>
            ${DATA.categories.map((c) => `<option value="${escapeHtml(c)}" ${ui.workerTrade === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
          <label style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.84rem;font-weight:600;cursor:pointer">
            <input type="checkbox" id="workerAvailCheck" ${ui.workerAvailableOnly ? 'checked' : ''} />
            Available Today
          </label>
        </div>
      </div>

      <div class="worker-grid">
        ${filtered.map((w) => `
          <div class="worker-card">
            <div class="worker-head">
              <div class="avatar">${initials(w.name)}</div>
              <div>
                <div class="worker-name">${escapeHtml(w.name)}</div>
                <div class="worker-trade">${escapeHtml(w.trade)}</div>
              </div>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center">
              <span class="badge ${w.available ? 'badge-emerald' : 'badge-slate'}">${w.available ? t('available') : t('busy')}</span>
              ${w.verified ? `<span class="badge badge-blue">✓ ${escapeHtml(t('verified'))}</span>` : ''}
              <span class="stars">★ ${w.rating} (${w.completedJobs})</span>
            </div>
            <div style="font-size:0.81rem;color:#475569">📍 ${escapeHtml(w.location)} · ${escapeHtml(w.experience)} exp.</div>
            <p style="margin:0;font-size:0.84rem;color:#334155">${escapeHtml(w.bio)}</p>
            <div class="chip-row">${w.skills.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}</div>
            <div class="job-foot">
              <div>
                <div style="font-weight:800;color:#0f172a">${fmtTzs(w.dailyRate)}</div>
                <div style="font-size:0.72rem;color:#64748b">per day (negotiable)</div>
              </div>
              <button class="btn btn-sm btn-primary" data-invite-worker="${w.id}">Invite / Hire</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderPostJob() {
    const state = Store.getState();
    const today = new Date().toISOString().slice(0, 10);
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navPost'))}</h1>
          <p class="page-desc">Core Employer Task: publish a casual job below and watch it appear live in <strong>Find Jobs</strong> immediately.</p>
        </div>
      </div>

      <div class="card" style="max-width:780px">
        <form id="postJobForm" class="form-grid">
          <div class="form-group full">
            <label class="label">Job Title *</label>
            <input class="input" name="title" required placeholder="e.g. Unload 40 Bags of Rice at Shop" />
          </div>
          <div class="form-group">
            <label class="label">Skill Category *</label>
            <select class="select" name="category">
              ${DATA.categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="label">Location (Zanzibar Area) *</label>
            <select class="select" name="location">
              ${DATA.locations.map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="label">Daily Wage / Budget (TZS) *</label>
            <input class="input" name="wage" type="number" min="1000" step="1000" value="25000" required />
          </div>
          <div class="form-group">
            <label class="label">Duration *</label>
            <input class="input" name="duration" value="1 day" required placeholder="e.g. Half day, 1 day, 2 days" />
          </div>
          <div class="form-group">
            <label class="label">Workers Needed</label>
            <input class="input" name="workersNeeded" type="number" min="1" max="20" value="1" />
          </div>
          <div class="form-group">
            <label class="label">Start Date</label>
            <input class="input" name="dateNeeded" type="date" value="${today}" />
          </div>
          <div class="form-group">
            <label class="label">Employer / Business Name *</label>
            <input class="input" name="employerName" required value="${escapeHtml(state.currentEmployerName)}" />
          </div>
          <div class="form-group">
            <label class="label">Phone / WhatsApp *</label>
            <input class="input" name="employerPhone" required value="${escapeHtml(state.currentEmployerPhone)}" />
          </div>
          <div class="form-group full">
            <label class="label">Job Description *</label>
            <textarea class="textarea" name="description" required placeholder="Describe tasks, tools provided, meeting point, and payment timing..."></textarea>
          </div>
          <div class="form-group full">
            <label style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.88rem;font-weight:600;cursor:pointer">
              <input type="checkbox" name="urgent" />
              Mark as Urgent (highlight at top of job board)
            </label>
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.6rem;margin-top:0.4rem">
            <button type="button" class="btn btn-secondary" data-jump-tab="jobs">Cancel</button>
            <button type="submit" class="btn btn-emerald btn-lg">${escapeHtml(t('publishJob'))}</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderManage() {
    const state = Store.getState();
    const myApps = state.applications.filter((a) => a.workerId === state.currentWorkerId);
    const activeWorker = state.workers.find((w) => w.id === state.currentWorkerId);

    const openOrAssignedJobs = state.jobs.filter((j) => {
      if (ui.manageFilter === 'all') return true;
      return j.status === ui.manageFilter;
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navManage'))}</h1>
          <p class="page-desc">Review incoming applicants, hire a worker, copy the <strong>Work Agreement</strong>, reopen cancelled jobs, or mark completed & rate.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-emerald" data-jump-tab="post">+ Post a Job</button>
        </div>
      </div>

      <div class="info-box">
        <strong>Testing-Driven Features Live Here:</strong> Every hired job produces a shareable <strong>Work Agreement</strong> (with agreed TZS wage & phone), supports <strong>Reopen Job</strong> if a worker becomes unavailable, and updates worker star ratings on completion.
      </div>

      <div class="card" style="margin-bottom:1.1rem">
        <div class="card-header">
          <h2 class="card-title">Employer Hub — Incoming Applicants & Bookings</h2>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
            ${['all', 'Open', 'Assigned', 'Completed'].map((st) => `
              <button class="btn btn-sm ${ui.manageFilter === st ? 'btn-dark' : 'btn-secondary'}" data-manage-filter="${st}">${st === 'all' ? 'All' : st}</button>
            `).join('')}
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job</th>
                <th>Area & Wage</th>
                <th>Status</th>
                <th>Applicants / Assigned Worker</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${openOrAssignedJobs.map((j) => {
                const apps = state.applications.filter((a) => a.jobId === j.id);
                const assignedW = state.workers.find((w) => w.id === j.assignedWorkerId);
                const statusBadge = j.status === 'Open' ? 'badge-blue' : j.status === 'Assigned' ? 'badge-amber' : 'badge-emerald';
                return `
                  <tr>
                    <td>
                      <strong>${escapeHtml(j.title)}</strong>
                      <div style="font-size:0.76rem;color:#64748b">${escapeHtml(j.id)} · ${escapeHtml(j.employerName)}</div>
                    </td>
                    <td>
                      <div>${escapeHtml(j.location)}</div>
                      <strong style="color:#047857">${fmtTzs(j.wage)}</strong>
                    </td>
                    <td>
                      <span class="badge ${statusBadge}">${escapeHtml(j.status)}</span>
                      ${j.ratingGiven ? `<div class="stars" style="margin-top:3px">★ ${j.ratingGiven}/5</div>` : ''}
                    </td>
                    <td>
                      ${j.status === 'Open'
                        ? (apps.length === 0
                            ? '<span style="color:#64748b;font-size:0.82rem">No applicants yet</span>'
                            : apps.map((a) => `
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.3rem 0;border-bottom:1px dashed #e2e8f0">
                                  <div style="font-size:0.82rem">
                                    <strong>${escapeHtml(a.workerName)}</strong> · ${fmtTzs(a.proposedWage)}
                                    <span class="badge ${a.status === 'Pending' ? 'badge-amber' : a.status === 'Cancelled' ? 'badge-red' : 'badge-slate'}" style="margin-left:3px">${escapeHtml(a.status)}</span>
                                    <div style="font-size:0.75rem;color:#64748b">"${escapeHtml(a.message)}"</div>
                                  </div>
                                  ${a.status === 'Pending' ? `
                                    <div style="display:flex;gap:0.25rem;flex-shrink:0">
                                      <button class="btn btn-sm btn-emerald" data-hire-app="${a.id}">${escapeHtml(t('hireWorker'))}</button>
                                      <button class="btn btn-sm btn-danger" data-decline-app="${a.id}">✕</button>
                                    </div>
                                  ` : ''}
                                </div>
                              `).join(''))
                        : `<strong>${assignedW ? escapeHtml(assignedW.name) : 'Worker'}</strong>
                           <div style="font-size:0.76rem;color:#64748b">${assignedW ? escapeHtml(assignedW.phone) : ''}</div>`
                      }
                    </td>
                    <td>
                      <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
                        ${j.status === 'Assigned' ? `
                          <button class="btn btn-sm btn-emerald" data-complete-job="${j.id}">${escapeHtml(t('markDone'))}</button>
                          <button class="btn btn-sm btn-secondary" data-view-agreement="${j.id}">${escapeHtml(t('agreement'))}</button>
                          <button class="btn btn-sm btn-danger" data-reopen-job="${j.id}">${escapeHtml(t('reopenJob'))}</button>
                        ` : j.status === 'Completed' ? `
                          <button class="btn btn-sm btn-secondary" data-view-agreement="${j.id}">${escapeHtml(t('agreement'))}</button>
                        ` : `<button class="btn btn-sm btn-secondary" data-open-apply="${j.id}">Test Apply</button>`}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">My Applications — ${activeWorker ? escapeHtml(activeWorker.name) : 'Worker'}</h2>
          <span class="badge badge-blue">${myApps.length} application(s)</span>
        </div>
        ${myApps.length === 0
          ? '<p class="empty-muted">This worker has not applied to any job yet. Open <strong>Find Jobs</strong> to apply!</p>'
          : `<div class="table-wrap">
              <table>
                <thead><tr><th>Job</th><th>Location</th><th>Proposed Wage</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${myApps.map((a) => {
                    const job = state.jobs.find((j) => j.id === a.jobId);
                    if (!job) return '';
                    const badgeCls = a.status === 'Accepted' ? 'badge-emerald' : a.status === 'Pending' ? 'badge-amber' : 'badge-red';
                    return `
                      <tr>
                        <td><strong>${escapeHtml(job.title)}</strong><div style="font-size:0.76rem;color:#64748b">${escapeHtml(job.employerName)}</div></td>
                        <td>${escapeHtml(job.location)}</td>
                        <td><strong>${fmtTzs(a.proposedWage)}</strong></td>
                        <td><span class="badge ${badgeCls}">${escapeHtml(a.status)}</span></td>
                        <td>
                          ${a.status === 'Pending'
                            ? `<button class="btn btn-sm btn-danger" data-withdraw-app="${a.id}">Withdraw</button>`
                            : a.status === 'Accepted'
                              ? `<button class="btn btn-sm btn-secondary" data-view-agreement="${job.id}">${escapeHtml(t('agreement'))}</button>`
                              : '—'
                          }
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>`
        }
      </div>
    `;
  }

  function renderProfile() {
    const state = Store.getState();
    const w = state.workers.find((x) => x.id === state.currentWorkerId) || state.workers[0];
    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navProfile'))}</h1>
          <p class="page-desc">Edit the active worker's profile or register a brand-new casual worker on KaziLink.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="newWorkerProfileBtn">+ Create New Worker</button>
        </div>
      </div>

      <div class="card" style="max-width:740px">
        <div class="card-header">
          <h2 class="card-title">Editing: ${escapeHtml(w.name)} ${w.verified ? '<span class="badge badge-blue">✓ Verified</span>' : ''}</h2>
          <span class="stars">★ ${w.rating} · ${w.completedJobs} completed</span>
        </div>
        <form id="workerProfileForm" class="form-grid">
          <input type="hidden" name="id" value="${escapeHtml(w.id)}" />
          <div class="form-group">
            <label class="label">Full Name *</label>
            <input class="input" name="name" required value="${escapeHtml(w.name)}" />
          </div>
          <div class="form-group">
            <label class="label">Phone / WhatsApp *</label>
            <input class="input" name="phone" required value="${escapeHtml(w.phone)}" />
          </div>
          <div class="form-group">
            <label class="label">Main Trade / Skill</label>
            <select class="select" name="trade">
              ${DATA.categories.map((c) => `<option value="${escapeHtml(c)}" ${w.trade === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="label">Location</label>
            <select class="select" name="location">
              ${DATA.locations.map((l) => `<option value="${escapeHtml(l)}" ${w.location === l ? 'selected' : ''}>${escapeHtml(l)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="label">Typical Daily Rate (TZS)</label>
            <input class="input" name="dailyRate" type="number" min="5000" step="1000" value="${w.dailyRate}" />
          </div>
          <div class="form-group">
            <label class="label">Experience</label>
            <input class="input" name="experience" value="${escapeHtml(w.experience)}" />
          </div>
          <div class="form-group full">
            <label class="label">Skills (comma separated)</label>
            <input class="input" name="skills" value="${escapeHtml(w.skills.join(', '))}" />
          </div>
          <div class="form-group full">
            <label class="label">Short Bio</label>
            <textarea class="textarea" name="bio">${escapeHtml(w.bio)}</textarea>
          </div>
          <div class="form-group full">
            <label style="display:inline-flex;align-items:center;gap:0.5rem;font-size:0.88rem;font-weight:600;cursor:pointer">
              <input type="checkbox" name="available" ${w.available ? 'checked' : ''} />
              Available for work today
            </label>
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end">
            <button type="submit" class="btn btn-primary">${escapeHtml(t('saveProfile'))}</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderContact() {
    const cfg = Store.getState().siteConfig;
    const telClean = cfg.servicePhone.replace(/[^\d+]/g, '');
    const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(`Hello ${cfg.ownerName} (${cfg.siteName}), I need help with your service.`)}`;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navContact'))}</h1>
          <p class="page-desc">Reach our service desk directly for worker verification, urgent hiring help, or payment support.</p>
        </div>
        <div class="header-actions">
          <a class="btn btn-primary" href="tel:${escapeHtml(telClean)}">📞 Call ${escapeHtml(cfg.servicePhone)}</a>
          <a class="btn btn-emerald" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener">WhatsApp Support</a>
        </div>
      </div>

      <div class="owner-card">
        <div class="owner-avatar">${initials(cfg.ownerName)}</div>
        <div style="flex:1;min-width:220px">
          <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;color:#93c5fd;font-weight:700">${escapeHtml(cfg.ownerTitle)}</div>
          <div style="font-size:1.35rem;font-weight:800;margin:2px 0">${escapeHtml(cfg.ownerName)}</div>
          <div style="font-size:0.88rem;color:#dbeafe">${escapeHtml(cfg.serviceNote)}</div>
        </div>
        <button class="btn btn-white btn-sm" id="editOwnerShortcutBtn">Edit in Admin</button>
      </div>

      <div class="contact-hero-grid">
        <div class="contact-tile">
          <span class="contact-tile-label">Service Phone Number</span>
          <span class="contact-tile-val">${escapeHtml(cfg.servicePhone)}</span>
          <a class="link-btn" href="tel:${escapeHtml(telClean)}">Call now →</a>
        </div>
        <div class="contact-tile">
          <span class="contact-tile-label">WhatsApp Hotline</span>
          <span class="contact-tile-val">+${escapeHtml(cfg.whatsappNumber)}</span>
          <a class="link-btn" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener">Start WhatsApp chat →</a>
        </div>
        <div class="contact-tile">
          <span class="contact-tile-label">Email Address</span>
          <span class="contact-tile-val">${escapeHtml(cfg.serviceEmail)}</span>
          <a class="link-btn" href="mailto:${escapeHtml(cfg.serviceEmail)}">Send email →</a>
        </div>
        <div class="contact-tile">
          <span class="contact-tile-label">Office & Hours</span>
          <span class="contact-tile-val" style="font-size:0.95rem">${escapeHtml(cfg.officeAddress)}</span>
          <span style="font-size:0.8rem;color:#64748b">${escapeHtml(cfg.workingHours)}</span>
        </div>
      </div>

      <div class="card" style="max-width:740px">
        <div class="card-header">
          <h2 class="card-title">Send a Service / Help Request (Inbox → Admin Panel)</h2>
        </div>
        <form id="inquiryForm" class="form-grid">
          <div class="form-group">
            <label class="label">Your Full Name *</label>
            <input class="input" name="name" required placeholder="e.g. Asha Suleiman" />
          </div>
          <div class="form-group">
            <label class="label">Your Phone Number *</label>
            <input class="input" name="phone" required placeholder="+255 777 ..." />
          </div>
          <div class="form-group full">
            <label class="label">Service Needed</label>
            <select class="select" name="type">
              <option>Worker Verification (ID Badge)</option>
              <option>Urgent Job Assistance</option>
              <option>Employer Registration / Pro Plan</option>
              <option>Payment or Dispute Support</option>
              <option>General Question</option>
            </select>
          </div>
          <div class="form-group full">
            <label class="label">Message / Details *</label>
            <textarea class="textarea" name="message" required placeholder="Describe how we can help you..."></textarea>
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end">
            <button type="submit" class="btn btn-primary btn-lg">Send Request to Admin</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderAdmin() {
    const state = Store.getState();
    const cfg = state.siteConfig;
    const m = Store.getMetrics();

    if (!ui.adminUnlocked) {
      return `
        <div class="card admin-login-card">
          <div style="width:52px;height:52px;border-radius:14px;background:#dbeafe;color:#1d4ed8;display:grid;place-items:center;margin:0 auto 0.85rem;font-size:1.35rem;font-weight:800">🔒</div>
          <h1 style="margin:0 0 0.35rem;font-size:1.35rem;color:#0f172a">Admin Panel Login</h1>
          <p style="margin:0 0 1.2rem;font-size:0.87rem;color:#64748b">
            Manage owner name, service phone number, worker ID verification, job postings, and customer inquiries.
          </p>
          <form id="adminLoginForm" class="form-group" style="text-align:left;gap:0.65rem">
            <label class="label">Admin PIN</label>
            <input class="input" name="pin" type="password" inputmode="numeric" required placeholder="Enter PIN (default: 1234)" style="text-align:center;font-size:1.1rem;letter-spacing:0.25em" />
            <button type="submit" class="btn btn-primary btn-lg" style="width:100%">Unlock Admin Panel</button>
          </form>
          <p style="margin:0.85rem 0 0;font-size:0.78rem;color:#64748b">Demo default PIN: <code>1234</code> (you can change it inside Admin Settings).</p>
        </div>
      `;
    }

    let bodyHtml = '';

    if (ui.adminSubTab === 'settings') {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">My Personal Details & Service Settings (Owner Info)</h2>
            <span class="badge badge-emerald">Updates Entire Website Live</span>
          </div>
          <form id="siteConfigForm" class="form-grid">
            <div class="form-group">
              <label class="label">Your Full Name (Jina Lako) *</label>
              <input class="input" name="ownerName" required value="${escapeHtml(cfg.ownerName)}" placeholder="Enter your full name" />
            </div>
            <div class="form-group">
              <label class="label">Your Title / Role</label>
              <input class="input" name="ownerTitle" value="${escapeHtml(cfg.ownerTitle)}" />
            </div>
            <div class="form-group">
              <label class="label">Service Phone Number (Namba ya Simu ya Huduma) *</label>
              <input class="input" name="servicePhone" required value="${escapeHtml(cfg.servicePhone)}" placeholder="+255 777 ..." />
            </div>
            <div class="form-group">
              <label class="label">WhatsApp Number (digits only, e.g. 255777...)</label>
              <input class="input" name="whatsappNumber" value="${escapeHtml(cfg.whatsappNumber)}" placeholder="255777..." />
            </div>
            <div class="form-group">
              <label class="label">Service Email</label>
              <input class="input" name="serviceEmail" type="email" value="${escapeHtml(cfg.serviceEmail)}" />
            </div>
            <div class="form-group">
              <label class="label">Office / Service Location</label>
              <input class="input" name="officeAddress" value="${escapeHtml(cfg.officeAddress)}" />
            </div>
            <div class="form-group">
              <label class="label">Website / Brand Name</label>
              <input class="input" name="siteName" value="${escapeHtml(cfg.siteName)}" />
            </div>
            <div class="form-group">
              <label class="label">Working Hours</label>
              <input class="input" name="workingHours" value="${escapeHtml(cfg.workingHours)}" />
            </div>
            <div class="form-group full">
              <label class="label">Tagline</label>
              <input class="input" name="tagline" value="${escapeHtml(cfg.tagline)}" />
            </div>
            <div class="form-group full">
              <label class="label">Service Support Message</label>
              <textarea class="textarea" name="serviceNote">${escapeHtml(cfg.serviceNote)}</textarea>
            </div>
            <div class="form-group">
              <label class="label">Change Admin PIN</label>
              <input class="input" name="adminPin" value="${escapeHtml(cfg.adminPin)}" />
            </div>
            <div class="form-group" style="justify-content:flex-end">
              <button type="submit" class="btn btn-primary btn-lg">Save Owner & Service Details</button>
            </div>
          </form>
        </div>
      `;
    } else if (ui.adminSubTab === 'inbox') {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Customer Service Requests (${state.inquiries.length})</h2>
          </div>
          ${state.inquiries.length === 0
            ? '<p class="empty-muted">No service requests yet. Test submitting one from the Service & Contact tab!</p>'
            : `<div class="table-wrap">
                <table>
                  <thead><tr><th>Ref</th><th>Sender</th><th>Service Type</th><th>Message</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    ${state.inquiries.map((inq) => `
                      <tr>
                        <td><code>${escapeHtml(inq.id)}</code></td>
                        <td><strong>${escapeHtml(inq.name)}</strong><div style="font-size:0.78rem"><a href="tel:${escapeHtml(inq.phone.replace(/[^\d+]/g, ''))}" style="color:#1d4ed8">${escapeHtml(inq.phone)}</a></div></td>
                        <td>${escapeHtml(inq.type)}</td>
                        <td style="font-size:0.84rem">${escapeHtml(inq.message)}<div style="font-size:0.72rem;color:#64748b">${new Date(inq.createdAt).toLocaleString('en-GB')}</div></td>
                        <td>
                          <select class="select" data-inq-status="${inq.id}" style="width:125px;padding:0.32rem 0.45rem;font-size:0.8rem">
                            ${['Pending', 'In Progress', 'Resolved'].map((st) => `<option ${inq.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                          </select>
                        </td>
                        <td><button class="btn btn-sm btn-danger" data-del-inq="${inq.id}">Del</button></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>`
          }
        </div>
      `;
    } else if (ui.adminSubTab === 'workers') {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Manage & Verify Workers (${state.workers.length})</h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Trade & Area</th><th>Phone</th><th>Rating</th><th>ID Verified</th><th>Actions</th></tr></thead>
              <tbody>
                ${state.workers.map((w) => `
                  <tr>
                    <td><strong>${escapeHtml(w.name)}</strong></td>
                    <td>${escapeHtml(w.trade)} · ${escapeHtml(w.location)}</td>
                    <td>${escapeHtml(w.phone)}</td>
                    <td class="stars">★ ${w.rating} (${w.completedJobs})</td>
                    <td>${w.verified ? '<span class="badge badge-blue">✓ Verified</span>' : '<span class="badge badge-slate">Unverified</span>'}</td>
                    <td>
                      <div style="display:flex;gap:0.35rem;flex-wrap:wrap">
                        <button class="btn btn-sm ${w.verified ? 'btn-secondary' : 'btn-emerald'}" data-admin-verify="${w.id}">${w.verified ? 'Unverify' : 'Verify ID'}</button>
                        <button class="btn btn-sm btn-danger" data-admin-del-worker="${w.id}">Delete</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">Moderate All Job Postings (${state.jobs.length})</h2>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Title</th><th>Employer</th><th>Wage</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${state.jobs.map((j) => `
                  <tr>
                    <td><code>${escapeHtml(j.id)}</code></td>
                    <td><strong>${escapeHtml(j.title)}</strong><div style="font-size:0.75rem;color:#64748b">${escapeHtml(j.category)} · ${escapeHtml(j.location)}</div></td>
                    <td>${escapeHtml(j.employerName)}<div style="font-size:0.75rem;color:#64748b">${escapeHtml(j.employerPhone)}</div></td>
                    <td><strong>${fmtTzs(j.wage)}</strong></td>
                    <td><span class="badge ${j.status === 'Open' ? 'badge-blue' : j.status === 'Assigned' ? 'badge-amber' : 'badge-emerald'}">${escapeHtml(j.status)}</span></td>
                    <td><button class="btn btn-sm btn-danger" data-admin-del-job="${j.id}">Remove</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(t('navAdmin'))} — Control Center</h1>
          <p class="page-desc">Administrator: <strong>${escapeHtml(cfg.ownerName)}</strong> · Hotline: <strong>${escapeHtml(cfg.servicePhone)}</strong></p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="adminBackupBtn">↓ Download JSON Backup</button>
          <button class="btn btn-secondary" id="adminCsvBtn">↓ Export Jobs CSV</button>
          <button class="btn btn-danger" id="adminLockBtn">Lock Admin</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card accent-blue"><span class="kpi-label">Total Jobs</span><span class="kpi-value">${m.totalJobs}</span><span class="kpi-sub">${m.openJobs} open · ${m.assignedJobs} assigned</span></div>
        <div class="kpi-card accent-emerald"><span class="kpi-label">Verified Workers</span><span class="kpi-value">${m.verifiedWorkers} / ${m.totalWorkers}</span></div>
        <div class="kpi-card accent-amber"><span class="kpi-label">Pending Service Requests</span><span class="kpi-value">${m.pendingInquiries}</span></div>
        <div class="kpi-card accent-navy"><span class="kpi-label">Completed & Rated</span><span class="kpi-value">${m.completedJobs}</span></div>
      </div>

      <div class="admin-tabs">
        <button class="btn btn-sm ${ui.adminSubTab === 'settings' ? 'btn-primary' : 'btn-secondary'}" data-admin-sub="settings">Owner & Service Settings</button>
        <button class="btn btn-sm ${ui.adminSubTab === 'inbox' ? 'btn-primary' : 'btn-secondary'}" data-admin-sub="inbox">Service Inbox (${m.pendingInquiries})</button>
        <button class="btn btn-sm ${ui.adminSubTab === 'workers' ? 'btn-primary' : 'btn-secondary'}" data-admin-sub="workers">Verify Workers (${m.totalWorkers})</button>
        <button class="btn btn-sm ${ui.adminSubTab === 'jobs' ? 'btn-primary' : 'btn-secondary'}" data-admin-sub="jobs">Manage Jobs (${m.totalJobs})</button>
      </div>

      ${bodyHtml}
    `;
  }

  function showApplyModal(jobId) {
    const state = Store.getState();
    const job = state.jobs.find((j) => j.id === jobId);
    const worker = state.workers.find((w) => w.id === state.currentWorkerId);
    if (!job || !worker) return;

    openModal(`Apply — ${job.title}`, `
      <div style="font-size:0.85rem;color:#475569;margin-bottom:0.85rem">
        Applying as <strong>${escapeHtml(worker.name)}</strong> (${escapeHtml(worker.trade)}) · Employer: <strong>${escapeHtml(job.employerName)}</strong> (${escapeHtml(job.location)})
      </div>
      <form id="applyJobForm" class="form-group" style="gap:0.65rem">
        <div>
          <label class="label">Your Proposed Daily Wage (TZS)</label>
          <input class="input" name="wage" type="number" min="1000" step="500" value="${job.wage}" required />
        </div>
        <div>
          <label class="label">Short Message to Employer</label>
          <textarea class="textarea" name="message" placeholder="State your availability, experience, or tools you will bring..."></textarea>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:0.4rem">
          <button type="button" class="btn btn-secondary" onclick="window.closeKaziModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit Application</button>
        </div>
      </form>
    `);

    document.getElementById('applyJobForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = Store.applyForJob(job.id, fd.get('wage'), fd.get('message'));
      if (!res.ok) return toast(res.error, 'error');
      closeModal();
      toast(`Application sent for "${job.title}"!`);
    });
  }

  function showInviteWorkerModal(workerId) {
    const state = Store.getState();
    const worker = state.workers.find((w) => w.id === workerId);
    const openJobs = state.jobs.filter((j) => j.status === 'Open');
    if (!worker) return;
    if (!openJobs.length) {
      toast('Post an open job first before inviting a worker.', 'warn');
      ui.appTab = 'post';
      render();
      return;
    }

    openModal(`Invite & Hire — ${worker.name}`, `
      <p style="margin-top:0;font-size:0.86rem;color:#475569">Select an open job to immediately assign <strong>${escapeHtml(worker.name)}</strong> (${escapeHtml(worker.trade)}, ${fmtTzs(worker.dailyRate)}/day).</p>
      <form id="inviteForm" class="form-group">
        <label class="label">Open Job</label>
        <select class="select" name="jobId">
          ${openJobs.map((j) => `<option value="${j.id}">${escapeHtml(j.id)} — ${escapeHtml(j.title)} (${escapeHtml(j.location)})</option>`).join('')}
        </select>
        <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:1rem">
          <button type="button" class="btn btn-secondary" onclick="window.closeKaziModal()">Cancel</button>
          <button type="submit" class="btn btn-emerald">Confirm Hire</button>
        </div>
      </form>
    `);

    document.getElementById('inviteForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const jobId = new FormData(e.target).get('jobId');
      const res = Store.inviteWorkerToJob(worker.id, jobId);
      if (!res.ok) return toast(res.error, 'error');
      closeModal();
      toast(`${worker.name} hired for ${jobId}!`);
      showAgreementModal(jobId);
    });
  }

  function showCompleteModal(jobId) {
    const job = Store.getState().jobs.find((j) => j.id === jobId);
    if (!job) return;
    openModal(`Complete & Rate — ${job.title}`, `
      <form id="completeForm" class="form-group" style="gap:0.7rem">
        <div>
          <label class="label">Rate Worker Performance (1–5 Stars)</label>
          <select class="select" name="stars">
            <option value="5">★★★★★ (5) — Excellent</option>
            <option value="4">★★★★ (4) — Good</option>
            <option value="3">★★★ (3) — Satisfactory</option>
            <option value="2">★★ (2) — Needs improvement</option>
            <option value="1">★ (1) — Poor</option>
          </select>
        </div>
        <div>
          <label class="label">Review Comment</label>
          <textarea class="textarea" name="comment" placeholder="e.g. Punctual, clean work, fair pay completed."></textarea>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:0.5rem">
          <button type="button" class="btn btn-secondary" onclick="window.closeKaziModal()">Cancel</button>
          <button type="submit" class="btn btn-emerald">Confirm Completion</button>
        </div>
      </form>
    `);
    document.getElementById('completeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = Store.completeAndRateJob(job.id, fd.get('stars'), fd.get('comment'));
      closeModal();
      if (res.ok) toast(`Job completed! ${res.worker ? res.worker.name + ' rating updated.' : ''}`);
    });
  }

  function showAgreementModal(jobId) {
    const state = Store.getState();
    const cfg = state.siteConfig;
    const job = state.jobs.find((j) => j.id === jobId);
    if (!job) return;
    const worker = state.workers.find((w) => w.id === job.assignedWorkerId);
    const html = `
      <div class="agreement-box">
        <div style="text-align:center;margin-bottom:0.65rem">
          <strong style="font-size:1.06rem;color:#1d4ed8">${escapeHtml(cfg.siteName.toUpperCase())} WORK AGREEMENT</strong><br />
          <span style="font-size:0.78rem;color:#64748b">Ref: ${escapeHtml(job.id)} · Status: ${escapeHtml(job.status)} · Support: ${escapeHtml(cfg.servicePhone)}</span>
        </div>
        <div class="agreement-row"><span>Job Title</span><strong>${escapeHtml(job.title)}</strong></div>
        <div class="agreement-row"><span>Location</span><strong>${escapeHtml(job.location)}</strong></div>
        <div class="agreement-row"><span>Employer</span><strong>${escapeHtml(job.employerName)} (${escapeHtml(job.employerPhone)})</strong></div>
        <div class="agreement-row"><span>Assigned Worker</span><strong>${worker ? `${escapeHtml(worker.name)} (${escapeHtml(worker.phone)})` : '—'}</strong></div>
        <div class="agreement-row"><span>Date & Duration</span><strong>${escapeHtml(job.dateNeeded)} · ${escapeHtml(job.duration)}</strong></div>
        <div class="agreement-row"><span>Agreed Daily Wage</span><strong style="color:#047857">${fmtTzs(job.wage)}</strong></div>
        ${job.ratingGiven ? `<div class="agreement-row"><span>Rating</span><strong class="stars">★ ${job.ratingGiven}/5 — ${escapeHtml(job.reviewComment || '')}</strong></div>` : ''}
      </div>
      <div style="display:flex;justify-content:flex-end;gap:0.5rem;margin-top:1rem">
        <button class="btn btn-secondary" onclick="window.closeKaziModal()">Close</button>
        <button class="btn btn-primary" id="copyAgreementBtn">Copy for WhatsApp / SMS</button>
      </div>
    `;
    openModal(`Work Agreement — ${job.id}`, html);

    document.getElementById('copyAgreementBtn')?.addEventListener('click', () => {
      const txt = [
        `KAZILINK WORK AGREEMENT (${job.id})`,
        `Job: ${job.title}`,
        `Location: ${job.location}`,
        `Employer: ${job.employerName} (${job.employerPhone})`,
        `Worker: ${worker ? worker.name + ' (' + worker.phone + ')' : 'N/A'}`,
        `Start: ${job.dateNeeded} | Duration: ${job.duration}`,
        `Agreed Pay: ${fmtTzs(job.wage)}`,
        `Status: ${job.status}`
      ].join('\n');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(txt).then(() => toast('Agreement copied for WhatsApp/SMS!'));
      } else {
        toast('Agreement ready to share.');
      }
    });
  }

  function render() {
    renderHeader();
    renderSubnav();
    renderRoleStrip();

    const main = document.getElementById('mainContent');
    if (ui.mode === 'app') {
      if (ui.appTab === 'home') main.innerHTML = renderHome();
      else if (ui.appTab === 'jobs') main.innerHTML = renderJobs();
      else if (ui.appTab === 'workers') main.innerHTML = renderWorkers();
      else if (ui.appTab === 'post') main.innerHTML = renderPostJob();
      else if (ui.appTab === 'manage') main.innerHTML = renderManage();
      else if (ui.appTab === 'profile') main.innerHTML = renderProfile();
      else if (ui.appTab === 'contact') main.innerHTML = renderContact();
      else if (ui.appTab === 'admin') main.innerHTML = renderAdmin();
      bindAppEvents();
    } else if (window.KaziHub) {
      main.innerHTML = window.KaziHub.renderTab(ui.hubTab);
      window.KaziHub.bindEvents(ui.hubTab);
    }
  }
  window.renderKazi = render;

  function bindAppEvents() {
    document.querySelectorAll('[data-jump-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        ui.appTab = el.dataset.jumpTab;
        render();
      });
    });

    // Role strip controls
    document.querySelectorAll('[data-set-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.setRole(btn.dataset.setRole);
        toast(`Switched to ${btn.dataset.setRole === 'employer' ? 'Employer View' : 'Worker View'}.`);
      });
    });
    document.getElementById('switchWorkerSelect')?.addEventListener('change', (e) => {
      Store.setCurrentWorker(e.target.value);
    });

    // Job filters
    document.getElementById('jobSearchInput')?.addEventListener('input', (e) => {
      ui.jobSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('jobSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    document.getElementById('jobCategorySelect')?.addEventListener('change', (e) => {
      ui.jobCategory = e.target.value; render();
    });
    document.getElementById('jobLocationSelect')?.addEventListener('change', (e) => {
      ui.jobLocation = e.target.value; render();
    });
    document.getElementById('jobUrgentCheck')?.addEventListener('change', (e) => {
      ui.jobUrgentOnly = e.target.checked; render();
    });
    document.getElementById('exportJobsCsvBtn')?.addEventListener('click', () => {
      Store.exportJobsCsv(); toast('Jobs exported to CSV.');
    });

    // Worker filters
    document.getElementById('workerSearchInput')?.addEventListener('input', (e) => {
      ui.workerSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('workerSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    document.getElementById('workerTradeSelect')?.addEventListener('change', (e) => {
      ui.workerTrade = e.target.value; render();
    });
    document.getElementById('workerAvailCheck')?.addEventListener('change', (e) => {
      ui.workerAvailableOnly = e.target.checked; render();
    });

    // Actions
    document.querySelectorAll('[data-open-apply]').forEach((btn) => {
      btn.addEventListener('click', () => showApplyModal(btn.dataset.openApply));
    });
    document.querySelectorAll('[data-invite-worker]').forEach((btn) => {
      btn.addEventListener('click', () => showInviteWorkerModal(btn.dataset.inviteWorker));
    });
    document.querySelectorAll('[data-hire-app]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = Store.hireApplicant(btn.dataset.hireApp);
        if (res.ok) {
          toast(`Hired ${res.app.workerName}! Work Agreement ready.`);
          showAgreementModal(res.job.id);
        }
      });
    });
    document.querySelectorAll('[data-decline-app]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.declineApplicant(btn.dataset.declineApp);
        toast('Applicant declined.');
      });
    });
    document.querySelectorAll('[data-withdraw-app]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.withdrawApplication(btn.dataset.withdrawApp);
        toast('Application withdrawn.');
      });
    });
    document.querySelectorAll('[data-complete-job]').forEach((btn) => {
      btn.addEventListener('click', () => showCompleteModal(btn.dataset.completeJob));
    });
    document.querySelectorAll('[data-reopen-job]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (confirm('Reopen this job so other applicants can be hired?')) {
          const res = Store.reopenJob(btn.dataset.reopenJob);
          if (res.ok) toast('Job reopened! Remaining applicants restored to Pending.');
        }
      });
    });
    document.querySelectorAll('[data-view-agreement]').forEach((btn) => {
      btn.addEventListener('click', () => showAgreementModal(btn.dataset.viewAgreement));
    });
    document.querySelectorAll('[data-manage-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.manageFilter = btn.dataset.manageFilter; render();
      });
    });

    // Post job form
    document.getElementById('postJobForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = Object.fromEntries(fd.entries());
      data.urgent = Boolean(fd.get('urgent'));
      const res = Store.postJob(data);
      if (res.ok) {
        toast(`Published "${res.job.title}" live!`);
        ui.appTab = 'jobs';
        render();
      }
    });

    // Profile form
    document.getElementById('workerProfileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = Object.fromEntries(fd.entries());
      data.available = Boolean(fd.get('available'));
      Store.saveWorkerProfile(data);
      toast('Worker profile saved!');
    });

    document.getElementById('newWorkerProfileBtn')?.addEventListener('click', () => {
      openModal('Register New Casual Worker', `
        <form id="newWorkerForm" class="form-grid">
          <div class="form-group">
            <label class="label">Full Name *</label>
            <input class="input" name="name" required placeholder="e.g. Ali Haji" />
          </div>
          <div class="form-group">
            <label class="label">Phone *</label>
            <input class="input" name="phone" required placeholder="+255 777 ..." />
          </div>
          <div class="form-group">
            <label class="label">Trade</label>
            <select class="select" name="trade">${DATA.categories.map((c) => `<option>${escapeHtml(c)}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <label class="label">Location</label>
            <select class="select" name="location">${DATA.locations.map((l) => `<option>${escapeHtml(l)}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <label class="label">Daily Rate (TZS)</label>
            <input class="input" name="dailyRate" type="number" value="22000" />
          </div>
          <div class="form-group">
            <label class="label">Experience</label>
            <input class="input" name="experience" value="2 years" />
          </div>
          <div class="form-group full">
            <label class="label">Skills (comma separated)</label>
            <input class="input" name="skills" placeholder="e.g. Grass cutting, Hedge trimming" />
          </div>
          <div class="form-group full">
            <label class="label">Short Bio</label>
            <textarea class="textarea" name="bio" required placeholder="Describe your reliability and experience..."></textarea>
          </div>
          <div class="form-group full" style="display:flex;flex-direction:row;justify-content:flex-end;gap:0.5rem">
            <button type="button" class="btn btn-secondary" onclick="window.closeKaziModal()">Cancel</button>
            <button type="submit" class="btn btn-primary">Register Worker</button>
          </div>
        </form>
      `);
      document.getElementById('newWorkerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target).entries());
        data.available = true;
        Store.saveWorkerProfile(data);
        closeModal();
        toast(`Registered ${data.name} on KaziLink!`);
      });
    });

    // Contact & Service events
    document.getElementById('editOwnerShortcutBtn')?.addEventListener('click', () => {
      ui.appTab = 'admin';
      ui.adminSubTab = 'settings';
      render();
    });
    document.getElementById('inquiryForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target).entries());
      const inq = Store.submitInquiry(data);
      e.target.reset();
      toast(`Request ${inq.id} sent to Admin Panel! Our team will contact you.`);
    });

    // Admin Panel events
    document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = new FormData(e.target).get('pin');
      if (pin === Store.getState().siteConfig.adminPin) {
        ui.adminUnlocked = true;
        toast('Admin Panel unlocked!');
        render();
      } else {
        toast('Wrong PIN! Default demo PIN is 1234.', 'error');
      }
    });
    document.getElementById('adminLockBtn')?.addEventListener('click', () => {
      ui.adminUnlocked = false;
      toast('Admin Panel locked.');
      render();
    });
    document.getElementById('adminBackupBtn')?.addEventListener('click', () => {
      Store.exportJsonBackup(); toast('Backup downloaded (JSON).');
    });
    document.getElementById('adminCsvBtn')?.addEventListener('click', () => {
      Store.exportJobsCsv(); toast('Jobs exported to CSV.');
    });
    document.querySelectorAll('[data-admin-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.adminSubTab = btn.dataset.adminSub; render();
      });
    });
    document.getElementById('siteConfigForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target).entries());
      Store.updateSiteConfig(data);
      toast('Owner name, service phone & website settings updated live!');
    });
    document.querySelectorAll('[data-inq-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        Store.updateInquiryStatus(sel.dataset.inqStatus, sel.value);
        toast(`Request ${sel.dataset.inqStatus} marked ${sel.value}.`);
      });
    });
    document.querySelectorAll('[data-del-inq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.deleteInquiry(btn.dataset.delInq);
        toast('Service request removed.');
      });
    });
    document.querySelectorAll('[data-admin-verify]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = Store.toggleWorkerVerified(btn.dataset.adminVerify);
        if (w) toast(`${w.name} is now ${w.verified ? 'Verified ✓' : 'Unverified'}.`);
      });
    });
    document.querySelectorAll('[data-admin-del-worker]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (confirm('Delete this worker profile?')) {
          const res = Store.deleteWorker(btn.dataset.adminDelWorker);
          if (!res.ok) toast(res.error, 'error');
          else toast('Worker deleted.');
        }
      });
    });
    document.querySelectorAll('[data-admin-del-job]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (confirm('Remove this job posting and its applications?')) {
          Store.deleteJob(btn.dataset.adminDelJob);
          toast('Job removed.');
        }
      });
    });
  }

  function init() {
    document.getElementById('modeAppBtn').addEventListener('click', () => { ui.mode = 'app'; render(); });
    document.getElementById('modeHubBtn').addEventListener('click', () => { ui.mode = 'hub'; render(); });
    document.querySelector('.brand').addEventListener('click', () => { ui.mode = 'app'; ui.appTab = 'home'; render(); });
    document.getElementById('subnav').addEventListener('click', (e) => {
      const a = e.target.closest('[data-app-tab]');
      const h = e.target.closest('[data-hub-tab]');
      if (a) { ui.appTab = a.dataset.appTab; render(); }
      else if (h) { ui.hubTab = h.dataset.hubTab; render(); }
    });
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      const next = Store.getState().lang === 'en' ? 'sw' : 'en';
      Store.setLang(next);
      toast(next === 'sw' ? 'Lugha imebadilishwa kuwa Kiswahili.' : 'Language switched to English.');
    });
    document.getElementById('quickBackupBtn').addEventListener('click', () => {
      Store.exportJsonBackup(); toast('Full KaziLink backup downloaded.');
    });
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    Store.subscribe(render);
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
