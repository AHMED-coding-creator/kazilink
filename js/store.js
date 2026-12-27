/**
 * KaziLink — State Management & localStorage Persistence
 */

(function () {
  const DATA = window.KAZILINK_DATA;

  function buildInitialState() {
    return {
      lang: 'en',
      activeRole: 'worker', // 'worker' | 'employer'
      currentWorkerId: 'w1',
      currentEmployerName: 'Karibu Student Hostel',
      currentEmployerPhone: '+255 678 894 244',
      workers: JSON.parse(JSON.stringify(DATA.defaultWorkers)),
      jobs: DATA.buildDefaultJobs(),
      applications: JSON.parse(JSON.stringify(DATA.defaultApplications)),
      siteConfig: JSON.parse(JSON.stringify(DATA.defaultSiteConfig)),
      inquiries: JSON.parse(JSON.stringify(DATA.defaultInquiries)),
      assignment: JSON.parse(JSON.stringify(DATA.defaultAssignment))
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(DATA.STORE_KEY);
      if (!raw) return buildInitialState();
      const parsed = JSON.parse(raw);
      const base = buildInitialState();
      return {
        ...base,
        ...parsed,
        siteConfig: {
          ...base.siteConfig,
          ...(parsed.siteConfig || {})
        },
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : base.inquiries,
        assignment: {
          ...base.assignment,
          ...(parsed.assignment || {}),
          groupInfo: {
            ...base.assignment.groupInfo,
            ...((parsed.assignment && parsed.assignment.groupInfo) || {})
          },
          commercialisation: {
            ...base.assignment.commercialisation,
            ...((parsed.assignment && parsed.assignment.commercialisation) || {})
          },
          checklist: {
            ...base.assignment.checklist,
            ...((parsed.assignment && parsed.assignment.checklist) || {})
          }
        }
      };
    } catch (e) {
      return buildInitialState();
    }
  }

  let state = loadState();
  const listeners = [];

  function save() {
    try {
      localStorage.setItem(DATA.STORE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage save failed', e);
    }
    listeners.forEach((fn) => fn(state));
  }

  window.KaziStore = {
    getState: () => state,
    subscribe: (fn) => listeners.push(fn),
    save,

    setLang(lang) {
      state.lang = lang === 'sw' ? 'sw' : 'en';
      save();
    },

    setRole(role) {
      state.activeRole = role === 'employer' ? 'employer' : 'worker';
      save();
    },

    setCurrentWorker(workerId) {
      state.currentWorkerId = workerId;
      save();
    },

    resetDemo() {
      state = buildInitialState();
      save();
    },

    // --- Core Task 1: Employer Posts a Job ---
    postJob(data) {
      const job = {
        id: `JB-${101 + state.jobs.length}`,
        title: data.title.trim(),
        category: data.category,
        location: data.location,
        employerName: data.employerName.trim(),
        employerPhone: data.employerPhone.trim(),
        wage: Math.max(1000, Number(data.wage) || 20000),
        duration: data.duration.trim() || '1 day',
        workersNeeded: Math.max(1, Math.floor(Number(data.workersNeeded) || 1)),
        dateNeeded: data.dateNeeded || new Date().toISOString().slice(0, 10),
        urgent: Boolean(data.urgent),
        description: data.description.trim(),
        status: 'Open',
        assignedWorkerId: null,
        createdAt: new Date().toISOString(),
        ratingGiven: null,
        reviewComment: ''
      };
      state.currentEmployerName = job.employerName;
      state.currentEmployerPhone = job.employerPhone;
      state.jobs.unshift(job);
      save();
      return { ok: true, job };
    },

    // --- Core Task 2: Worker Applies for a Job ---
    applyForJob(jobId, proposedWage, message) {
      const job = state.jobs.find((j) => j.id === jobId);
      const worker = state.workers.find((w) => w.id === state.currentWorkerId);
      if (!job || job.status !== 'Open') return { ok: false, error: 'This job is no longer open.' };
      if (!worker) return { ok: false, error: 'Select a worker profile first.' };

      const already = state.applications.find((a) => a.jobId === jobId && a.workerId === worker.id);
      if (already) return { ok: false, error: 'You already applied for this job.' };

      const app = {
        id: `AP-${201 + state.applications.length}`,
        jobId,
        workerId: worker.id,
        workerName: worker.name,
        proposedWage: Number(proposedWage) || job.wage,
        message: (message || '').trim() || `Ready for this ${job.category} task in ${job.location}.`,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      state.applications.unshift(app);
      save();
      return { ok: true, application: app };
    },

    withdrawApplication(appId) {
      state.applications = state.applications.filter((a) => a.id !== appId);
      save();
    },

    // --- Direct Hire / Invite from Workers Directory ---
    inviteWorkerToJob(workerId, jobId) {
      const job = state.jobs.find((j) => j.id === jobId);
      const worker = state.workers.find((w) => w.id === workerId);
      if (!job || !worker || job.status !== 'Open') return { ok: false, error: 'Select an open job.' };

      let app = state.applications.find((a) => a.jobId === jobId && a.workerId === workerId);
      if (!app) {
        app = {
          id: `AP-${201 + state.applications.length}`,
          jobId,
          workerId: worker.id,
          workerName: worker.name,
          proposedWage: worker.dailyRate,
          message: 'Direct invitation accepted via Employer directory.',
          status: 'Pending',
          createdAt: new Date().toISOString()
        };
        state.applications.unshift(app);
      }
      return this.hireApplicant(app.id);
    },

    // --- Core Task 3: Employer Hires Applicant ---
    hireApplicant(appId) {
      const app = state.applications.find((a) => a.id === appId);
      if (!app) return { ok: false, error: 'Application not found.' };
      const job = state.jobs.find((j) => j.id === app.jobId);
      if (!job) return { ok: false, error: 'Job not found.' };

      // Mark chosen accepted, others declined
      state.applications.forEach((a) => {
        if (a.jobId === job.id) {
          a.status = a.id === appId ? 'Accepted' : 'Declined';
        }
      });
      job.status = 'Assigned';
      job.assignedWorkerId = app.workerId;
      job.wage = app.proposedWage || job.wage;
      save();
      return { ok: true, job, app };
    },

    declineApplicant(appId) {
      const app = state.applications.find((a) => a.id === appId);
      if (!app) return;
      app.status = 'Declined';
      save();
    },

    // --- Improvement from Testing: Reopen Cancelled/Unavailable Job ---
    reopenJob(jobId) {
      const job = state.jobs.find((j) => j.id === jobId);
      if (!job || job.status !== 'Assigned') return { ok: false, error: 'Only assigned jobs can be reopened.' };
      const prevWorkerId = job.assignedWorkerId;
      job.status = 'Open';
      job.assignedWorkerId = null;
      state.applications.forEach((a) => {
        if (a.jobId === jobId) {
          a.status = a.workerId === prevWorkerId ? 'Cancelled' : 'Pending';
        }
      });
      save();
      return { ok: true, job };
    },

    // --- Core Task 4: Complete Job & Rate Worker ---
    completeAndRateJob(jobId, stars, comment) {
      const job = state.jobs.find((j) => j.id === jobId);
      if (!job) return { ok: false, error: 'Job not found.' };
      const ratingVal = Math.min(5, Math.max(1, Number(stars) || 5));
      job.status = 'Completed';
      job.ratingGiven = ratingVal;
      job.reviewComment = (comment || '').trim();

      const worker = state.workers.find((w) => w.id === job.assignedWorkerId);
      if (worker) {
        const totalScore = worker.rating * worker.completedJobs + ratingVal;
        worker.completedJobs += 1;
        worker.rating = Number((totalScore / worker.completedJobs).toFixed(1));
      }
      save();
      return { ok: true, job, worker };
    },

    // --- Worker Profile Create / Update ---
    saveWorkerProfile(profile) {
      const existing = state.workers.find((w) => w.id === profile.id);
      if (existing) {
        existing.name = profile.name.trim();
        existing.trade = profile.trade;
        existing.location = profile.location;
        existing.dailyRate = Number(profile.dailyRate) || existing.dailyRate;
        existing.phone = profile.phone.trim();
        existing.experience = profile.experience.trim() || existing.experience;
        existing.available = Boolean(profile.available);
        existing.bio = profile.bio.trim();
        if (profile.skills) {
          existing.skills = profile.skills.split(',').map((s) => s.trim()).filter(Boolean);
        }
        save();
        return existing;
      }
      const worker = {
        id: `w${state.workers.length + 1}-${Date.now().toString().slice(-3)}`,
        name: profile.name.trim(),
        trade: profile.trade,
        location: profile.location,
        dailyRate: Number(profile.dailyRate) || 20000,
        phone: profile.phone.trim(),
        experience: profile.experience.trim() || '1 year',
        available: Boolean(profile.available),
        verified: false,
        rating: 5.0,
        completedJobs: 0,
        skills: (profile.skills || '').split(',').map((s) => s.trim()).filter(Boolean),
        bio: profile.bio.trim()
      };
      state.workers.unshift(worker);
      state.currentWorkerId = worker.id;
      save();
      return worker;
    },

    exportJobsCsv() {
      const rows = [
        ['Job ID', 'Title', 'Category', 'Location', 'Employer', 'Wage (TZS)', 'Duration', 'Date Needed', 'Status', 'Assigned Worker']
      ];
      state.jobs.forEach((j) => {
        const w = state.workers.find((x) => x.id === j.assignedWorkerId);
        rows.push([
          j.id,
          `"${j.title.replace(/"/g, '""')}"`,
          j.category,
          j.location,
          `"${j.employerName.replace(/"/g, '""')}"`,
          j.wage,
          `"${j.duration}"`,
          j.dateNeeded,
          j.status,
          w ? `"${w.name}"` : ''
        ]);
      });
      const csv = rows.map((r) => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kazilink-jobs-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    },

    exportJsonBackup() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kazilink-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    },

    // --- Admin & Service Config ---
    updateSiteConfig(updates) {
      const cleanWa = String(updates.whatsappNumber || state.siteConfig.whatsappNumber).replace(/[^\d]/g, '');
      state.siteConfig = {
        ...state.siteConfig,
        siteName: (updates.siteName || state.siteConfig.siteName).trim(),
        tagline: (updates.tagline || state.siteConfig.tagline).trim(),
        ownerName: (updates.ownerName || '').trim() || state.siteConfig.ownerName,
        ownerTitle: (updates.ownerTitle || '').trim() || state.siteConfig.ownerTitle,
        servicePhone: (updates.servicePhone || '').trim() || state.siteConfig.servicePhone,
        whatsappNumber: cleanWa || state.siteConfig.whatsappNumber,
        serviceEmail: (updates.serviceEmail || '').trim() || state.siteConfig.serviceEmail,
        officeAddress: (updates.officeAddress || '').trim() || state.siteConfig.officeAddress,
        workingHours: (updates.workingHours || '').trim() || state.siteConfig.workingHours,
        serviceNote: (updates.serviceNote || '').trim() || state.siteConfig.serviceNote,
        adminPin: (updates.adminPin || '').trim() || state.siteConfig.adminPin
      };
      save();
      return state.siteConfig;
    },

    toggleWorkerVerified(workerId) {
      const worker = state.workers.find((w) => w.id === workerId);
      if (!worker) return null;
      worker.verified = !worker.verified;
      save();
      return worker;
    },

    deleteWorker(workerId) {
      if (state.workers.length <= 1) return { ok: false, error: 'Cannot delete the last worker profile.' };
      state.workers = state.workers.filter((w) => w.id !== workerId);
      state.applications = state.applications.filter((a) => a.workerId !== workerId);
      if (state.currentWorkerId === workerId) {
        state.currentWorkerId = state.workers[0].id;
      }
      save();
      return { ok: true };
    },

    deleteJob(jobId) {
      state.jobs = state.jobs.filter((j) => j.id !== jobId);
      state.applications = state.applications.filter((a) => a.jobId !== jobId);
      save();
      return { ok: true };
    },

    submitInquiry(data) {
      const inq = {
        id: `SR-${301 + state.inquiries.length}`,
        name: data.name.trim(),
        phone: data.phone.trim(),
        type: data.type || 'General Service',
        message: data.message.trim(),
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      state.inquiries.unshift(inq);
      save();
      return inq;
    },

    updateInquiryStatus(id, status) {
      const inq = state.inquiries.find((i) => i.id === id);
      if (!inq) return;
      inq.status = status;
      save();
    },

    deleteInquiry(id) {
      state.inquiries = state.inquiries.filter((i) => i.id !== id);
      save();
    },

    getMetrics() {
      const openJobs = state.jobs.filter((j) => j.status === 'Open').length;
      const assignedJobs = state.jobs.filter((j) => j.status === 'Assigned').length;
      const completedJobs = state.jobs.filter((j) => j.status === 'Completed').length;
      const verifiedWorkers = state.workers.filter((w) => w.verified).length;
      const agreedWages = state.jobs
        .filter((j) => j.status === 'Assigned' || j.status === 'Completed')
        .reduce((acc, j) => acc + j.wage, 0);
      const pendingApps = state.applications.filter((a) => a.status === 'Pending').length;
      const pendingInquiries = state.inquiries.filter((i) => i.status === 'Pending').length;
      return {
        openJobs,
        assignedJobs,
        completedJobs,
        verifiedWorkers,
        totalWorkers: state.workers.length,
        agreedWages,
        pendingApps,
        pendingInquiries,
        totalJobs: state.jobs.length
      };
    }
  };
})();
