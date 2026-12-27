/**
 * KaziLink — Seed Data, EN/SW Translations & Assignment Templates
 * "A Web-Based System for Connecting Casual Workers with Employers"
 * Zanzibar University — BBIT Year 2 Practical Innovation Assignment
 */

window.KAZILINK_DATA = {
  STORE_KEY: 'kazilink_state_v5',

  defaultSiteConfig: {
    siteName: 'KaziLink',
    tagline: 'Connecting Casual Workers with Trusted Employers',
    ownerName: 'AHMED ISSA ALI',
    ownerTitle: 'Founder & System Administrator',
    servicePhone: '+255 678 894 244',
    whatsappNumber: '255678894244',
    serviceEmail: 'ahmedissaaly@gmail.com',
    officeAddress: 'Tunguu, near Zanzibar University, Zanzibar',
    workingHours: 'Mon – Sun: 7:00 AM – 8:00 PM',
    adminPin: '1234',
    serviceNote: 'Call or WhatsApp Ahmed Issa Ali (0678894244) for worker verification, urgent job posting, payment help, or dispute support.'
  },

  defaultInquiries: [
    {
      id: 'SR-301',
      name: 'Ali Khamis (Sample)',
      phone: '+255 778 300 411',
      type: 'Worker Verification',
      message: 'Naomba kuthibitisha akaunti yangu ya fundi umeme (ID verification).',
      status: 'Pending',
      createdAt: new Date(Date.now() - 3 * 3600000).toISOString()
    }
  ],

  categories: [
    'Plumbing',
    'Electrical',
    'Masonry & Construction',
    'Painting',
    'Cleaning & Housekeeping',
    'Moving & Loading',
    'Gardening & Yard',
    'Carpentry',
    'Event Setup & Helper',
    'Delivery / Boda Helper'
  ],

  locations: [
    'Tunguu',
    'Fuoni',
    'Stone Town',
    'Chukwani',
    'Mwanakwerekwe',
    'Bububu',
    'Mpendae',
    'Nungwi',
    'Kendwa',
    'Paje'
  ],

  defaultWorkers: [
    {
      id: 'w1',
      name: 'Hassan Juma',
      trade: 'Plumbing',
      location: 'Tunguu',
      dailyRate: 30000,
      phone: '+255 777 110 201',
      experience: '5 years',
      available: true,
      verified: true,
      rating: 4.9,
      completedJobs: 18,
      skills: ['Pipe repair', 'Water tank install', 'Leak fixing'],
      bio: 'Reliable plumber around Tunguu and Fuoni. Brings basic tools for quick home or hostel repairs.'
    },
    {
      id: 'w2',
      name: 'Amina Said',
      trade: 'Cleaning & Housekeeping',
      location: 'Chukwani',
      dailyRate: 20000,
      phone: '+255 777 224 309',
      experience: '4 years',
      available: true,
      verified: true,
      rating: 4.8,
      completedJobs: 26,
      skills: ['Deep cleaning', 'Hostel turnover', 'Laundry'],
      bio: 'Experienced house and guest-house cleaner available for single-day or weekly bookings.'
    },
    {
      id: 'w3',
      name: 'Salum Mwinyi',
      trade: 'Electrical',
      location: 'Fuoni',
      dailyRate: 35000,
      phone: '+255 778 441 512',
      experience: '6 years',
      available: true,
      verified: true,
      rating: 4.7,
      completedJobs: 14,
      skills: ['Socket wiring', 'Lighting install', 'Fan repair'],
      bio: 'Certified technician for safe residential wiring, solar light setup, and troubleshooting.'
    },
    {
      id: 'w4',
      name: 'Juma Ally',
      trade: 'Masonry & Construction',
      location: 'Mwanakwerekwe',
      dailyRate: 32000,
      phone: '+255 779 305 118',
      experience: '7 years',
      available: false,
      verified: true,
      rating: 4.6,
      completedJobs: 21,
      skills: ['Block laying', 'Plastering', 'Tiling'],
      bio: 'Hard-working fundi ujenzi experienced in wall repairs, plastering, and compound paving.'
    },
    {
      id: 'w5',
      name: 'Fatma Rashid',
      trade: 'Event Setup & Helper',
      location: 'Stone Town',
      dailyRate: 18000,
      phone: '+255 776 519 884',
      experience: '3 years',
      available: true,
      verified: false,
      rating: 4.5,
      completedJobs: 9,
      skills: ['Chair setup', 'Serving', 'Registration desk'],
      bio: 'Punctual helper for university events, weddings, workshops, and conference setups.'
    },
    {
      id: 'w6',
      name: 'Bakari Khamis',
      trade: 'Moving & Loading',
      location: 'Mpendae',
      dailyRate: 22000,
      phone: '+255 773 882 140',
      experience: '4 years',
      available: true,
      verified: true,
      rating: 4.8,
      completedJobs: 15,
      skills: ['Furniture moving', 'Shop offloading', 'Packing'],
      bio: 'Strong and careful mover for student hostel relocations and retail stock deliveries.'
    },
    {
      id: 'w7',
      name: 'Yusuf Omar',
      trade: 'Painting',
      location: 'Bububu',
      dailyRate: 28000,
      phone: '+255 772 609 421',
      experience: '5 years',
      available: true,
      verified: true,
      rating: 4.6,
      completedJobs: 12,
      skills: ['Interior walls', 'Exterior paint', 'Wall prep'],
      bio: 'Clean finish painter for apartments, shops, and guesthouses. Works fast and leaves no mess.'
    },
    {
      id: 'w8',
      name: 'Mussa Abdalla',
      trade: 'Carpentry',
      location: 'Stone Town',
      dailyRate: 35000,
      phone: '+255 774 912 307',
      experience: '8 years',
      available: true,
      verified: true,
      rating: 4.9,
      completedJobs: 23,
      skills: ['Door hinges', 'Bed repair', 'Shelving'],
      bio: 'Skilled fundi seremala specializing in wooden doors, shelves, shop counters, and repairs.'
    }
  ],

  buildDefaultJobs: function () {
    const now = Date.now();
    const hour = 3600000;
    const mk = (hrsAgo) => new Date(now - hrsAgo * hour).toISOString();
    const tomorrow = new Date(now + 24 * hour).toISOString().slice(0, 10);
    const today = new Date(now).toISOString().slice(0, 10);
    const inTwoDays = new Date(now + 48 * hour).toISOString().slice(0, 10);

    return [
      {
        id: 'JB-101',
        title: 'Fix Leaking Bathroom Pipe & Sink',
        category: 'Plumbing',
        location: 'Tunguu',
        employerName: 'Karibu Student Hostel',
        employerPhone: '+255 777 900 111',
        wage: 32000,
        duration: '1 day',
        workersNeeded: 1,
        dateNeeded: today,
        urgent: true,
        description: 'Need an experienced plumber to replace a leaking elbow joint under a hostel washbasin and check water pressure.',
        status: 'Open',
        assignedWorkerId: null,
        createdAt: mk(2),
        ratingGiven: null
      },
      {
        id: 'JB-102',
        title: 'Deep Clean 3-Bedroom Apartment',
        category: 'Cleaning & Housekeeping',
        location: 'Chukwani',
        employerName: 'Mama Zainab Homes',
        employerPhone: '+255 778 212 440',
        wage: 22000,
        duration: '1 day',
        workersNeeded: 2,
        dateNeeded: tomorrow,
        urgent: false,
        description: 'Post-tenant cleaning: floors, kitchen cabinets, windows, and 2 bathrooms. Cleaning supplies provided on site.',
        status: 'Open',
        assignedWorkerId: null,
        createdAt: mk(5),
        ratingGiven: null
      },
      {
        id: 'JB-103',
        title: 'Install 6 LED Ceiling Lights & 2 Fans',
        category: 'Electrical',
        location: 'Fuoni',
        employerName: 'Baraka Mini-Mart',
        employerPhone: '+255 779 551 920',
        wage: 40000,
        duration: '1 day',
        workersNeeded: 1,
        dateNeeded: tomorrow,
        urgent: true,
        description: 'New shop extension needs lighting fixtures mounted and two ceiling fans wired cleanly. Materials ready.',
        status: 'Assigned',
        assignedWorkerId: 'w3',
        createdAt: mk(14),
        ratingGiven: null
      },
      {
        id: 'JB-104',
        title: 'Offload Cement Bags & Shop Stock',
        category: 'Moving & Loading',
        location: 'Mwanakwerekwe',
        employerName: 'Al-Noor Hardware',
        employerPhone: '+255 773 102 889',
        wage: 20000,
        duration: 'Half day (4 hrs)',
        workersNeeded: 2,
        dateNeeded: today,
        urgent: true,
        description: 'Assist unloading a delivery truck into our ground-floor store. Paid immediately on completion via Cash or Mobile Money.',
        status: 'Open',
        assignedWorkerId: null,
        createdAt: mk(3),
        ratingGiven: null
      },
      {
        id: 'JB-105',
        title: 'Paint Front Shop Wall & Door Frame',
        category: 'Painting',
        location: 'Stone Town',
        employerName: 'Zanzi Coffee Corner',
        employerPhone: '+255 776 443 700',
        wage: 30000,
        duration: '2 days',
        workersNeeded: 1,
        dateNeeded: inTwoDays,
        urgent: false,
        description: 'Refresh exterior cafe wall (two coats) and varnish front wooden frame. Paint and brushes supplied.',
        status: 'Open',
        assignedWorkerId: null,
        createdAt: mk(20),
        ratingGiven: null
      },
      {
        id: 'JB-106',
        title: 'Campus Seminar Chair & Tent Setup',
        category: 'Event Setup & Helper',
        location: 'Tunguu',
        employerName: 'ZU Entrepreneurship Club',
        employerPhone: '+255 774 330 225',
        wage: 18000,
        duration: '1 day',
        workersNeeded: 3,
        dateNeeded: inTwoDays,
        urgent: false,
        description: 'Arrange 120 chairs, sound table, and banners for student innovation showcase. Lunch included.',
        status: 'Open',
        assignedWorkerId: null,
        createdAt: mk(9),
        ratingGiven: null
      },
      {
        id: 'JB-107',
        title: 'Repair Hostel Wooden Door Locks',
        category: 'Carpentry',
        location: 'Stone Town',
        employerName: 'Old Fort Guesthouse',
        employerPhone: '+255 772 800 510',
        wage: 35000,
        duration: '1 day',
        workersNeeded: 1,
        dateNeeded: new Date(now - 24 * hour).toISOString().slice(0, 10),
        urgent: false,
        description: 'Fix 3 loose door hinges and replace 2 wooden room locks.',
        status: 'Completed',
        assignedWorkerId: 'w8',
        createdAt: mk(48),
        ratingGiven: 5,
        reviewComment: 'Fast, neat, and arrived on time.'
      }
    ];
  },

  defaultApplications: [
    {
      id: 'AP-201',
      jobId: 'JB-101',
      workerId: 'w1',
      workerName: 'Hassan Juma',
      proposedWage: 30000,
      message: 'I live 10 minutes from Tunguu and have wrenches & pipe tape ready today.',
      status: 'Pending',
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 'AP-202',
      jobId: 'JB-103',
      workerId: 'w3',
      workerName: 'Salum Mwinyi',
      proposedWage: 40000,
      message: 'I have installed fans and LED panels in 5 shops around Fuoni.',
      status: 'Accepted',
      createdAt: new Date(Date.now() - 10 * 3600000).toISOString()
    },
    {
      id: 'AP-203',
      jobId: 'JB-102',
      workerId: 'w2',
      workerName: 'Amina Said',
      proposedWage: 22000,
      message: 'Available tomorrow morning from 8:00 AM. High standard deep cleaning.',
      status: 'Pending',
      createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
    },
    {
      id: 'AP-204',
      jobId: 'JB-107',
      workerId: 'w8',
      workerName: 'Mussa Abdalla',
      proposedWage: 35000,
      message: 'Can replace all locks and align hinges in one visit.',
      status: 'Accepted',
      createdAt: new Date(Date.now() - 40 * 3600000).toISOString()
    }
  ],

  defaultAssignment: {
    groupInfo: {
      university: 'Zanzibar University',
      program: 'Bachelor of Business Information Technology (Year 2)',
      course: 'Technological Innovation in Entrepreneurship',
      assignmentTitle: 'KaziLink — Connecting Casual Workers with Employers',
      community: 'Casual day workers (vibarua) and local employers in Zanzibar (Tunguu, Fuoni, Stone Town, Chukwani)',
      submissionDate: '',
      members: [
        { name: 'AHMED ISSA ALI', regNo: '252030466', role: 'Lead Developer, Admin & System Owner', contribution: 'Built KaziLink web platform, Admin Panel, Service & Contact workflow, and coordinated final deployment.' },
        { name: 'Natasha', regNo: '2520101540', role: 'Problem Research & UI/UX Lead', contribution: 'Conducted worker/employer interviews, refined KaziLink user journey, compiled report documentation.' },
        { name: 'Naifat', regNo: '2520101531', role: 'Testing, Business Model & Commercialisation Lead', contribution: 'Led external user testing & retesting, prepared TZS pricing/competitor analysis, pitched pilot to local employers.' }
      ]
    },

    interviews: [
      {
        id: 'INT-1',
        label: 'Casual Worker 1 [TEMPLATE]',
        location: 'Tunguu Junction (Sample)',
        painPoint: 'Waits 3–5 hours roadside for daily work; loses transport money on days without getting hired.',
        frequency: 'Daily',
        willingToPay: 'Free profile preferred; willing to pay TZS 500–1,000 when a job is secured',
        notes: 'Replace this template with your real anonymous interview finding.'
      },
      {
        id: 'INT-2',
        label: 'Employer / Hostel Manager [TEMPLATE]',
        location: 'Fuoni (Sample)',
        painPoint: 'Struggles to find a trustworthy plumber or cleaner quickly; worried about reliability and fair pricing.',
        frequency: '2–3 times/month',
        willingToPay: 'Yes (TZS 2,000–5,000 urgent posting or TZS 15,000/mo business plan)',
        notes: 'Replace this template with your real anonymous interview finding.'
      },
      {
        id: 'INT-3',
        label: 'Casual Worker 2 [TEMPLATE]',
        location: 'Mwanakwerekwe (Sample)',
        painPoint: 'Word-of-mouth jobs are irregular and clients sometimes dispute the agreed wage after work is finished.',
        frequency: 'Weekly',
        willingToPay: 'Yes if verified badge brings steady repeat employers',
        notes: 'Replace this template with your real anonymous interview finding.'
      }
    ],

    testLogs: [
      {
        id: 'TST-1',
        testerLabel: 'Tester 1 [TEMPLATE]',
        consent: true,
        task: 'As a casual worker, find a Plumbing job in Tunguu and apply with your proposed daily wage.',
        expected: 'Filter jobs quickly, submit application in under 45 seconds, and see confirmation in My Applications.',
        actual: 'Completed in 52 seconds; asked for Kiswahili labels so workers understand buttons faster.',
        difficulty: 'Initial prototype used English-only navigation labels.',
        status: 'Partial',
        changeMade: 'Added one-click EN / SW (English / Kiswahili) toggle across navigation and core actions.',
        retestResult: 'Pass — Tester applied in 24 seconds using Swahili mode.'
      },
      {
        id: 'TST-2',
        testerLabel: 'Tester 2 [TEMPLATE]',
        consent: true,
        task: 'As an employer, post an urgent job, review the applicant, and hire the worker with an agreed wage.',
        expected: 'Clear proof of agreed daily wage, start date, and phone number to avoid payment disputes.',
        actual: 'First version updated job status only — lacked a shareable Work Agreement summary.',
        difficulty: 'Both parties wanted written confirmation they can copy to WhatsApp/SMS.',
        status: 'Fail -> Fixed',
        changeMade: 'Built Booking / Work Agreement Receipt modal with one-click Copy for WhatsApp/SMS.',
        retestResult: 'Pass — Employer hired worker, copied agreement text, and marked job completed + 5-star rated.'
      },
      {
        id: 'TST-3',
        testerLabel: 'Tester 3 [TEMPLATE]',
        consent: true,
        task: 'Handle a situation where a hired worker becomes unavailable before the job starts.',
        expected: 'Employer can reopen the job to hire another applicant without retyping the whole post.',
        actual: 'First version had no Cancel/Reopen button for Assigned jobs.',
        difficulty: 'Employers would lose time reposting urgent work.',
        status: 'Fail -> Fixed',
        changeMade: 'Added "Reopen Job" action in Bookings & Applications that safely resets status back to Open.',
        retestResult: 'Pass — Employer reopened job and immediately hired the next applicant.'
      }
    ],

    commercialisation: {
      targetCustomer: 'Local employers (hostels, guesthouses, small businesses, landlords, event organisers, contractors) AND skilled/unskilled casual workers across Zanzibar.',
      pricingModel: 'Worker-Free Freemium + Employer Revenue: Casual workers register & apply FREE. Employers get 2 free job posts/month → Pay-per-urgent/featured post: TZS 2,000 | Employer Pro Plan (unlimited posts, direct worker invites, priority verified list): TZS 15,000/month | Optional ID Verification badge for workers: TZS 3,000 one-time.',
      outreachStep: '[TEMPLATE] Demonstrated KaziLink to 3 local employers (a student hostel, mini-mart, and guesthouse) and 5 casual workers near Tunguu / Fuoni with a live phone demo.',
      outreachResponse: '[TEMPLATE] Replace with real response: e.g., 2 employers offered to post real cleaning/repair tasks during a 2-week free pilot; 4 workers asked to add their phone numbers immediately.',
      nextStep: '[TEMPLATE] Run the 2-week pilot with verified ID checks, collect 5+ completed ratings, and introduce TZS 2,000 urgent featured postings via mobile money (M-Pesa / Mixx by Yas).',
      startupCost: 150000,
      monthlyCost: 60000,
      pricePerPlan: 15000,
      targetEmployers: 20,
      featuredPosts: 30,
      featuredPrice: 2000
    },

    checklist: {
      c1: false,
      c2: true,
      c3: true,
      c4: false,
      c5: false,
      c6: false,
      c7: false,
      c8: false
    },

    weekPlan: [
      { week: 1, title: 'Identify casual-work problem & interview workers + employers in Zanzibar.', status: 'In Progress' },
      { week: 2, title: 'Sketch KaziLink flows, define success tests & identify paying customer.', status: 'Done' },
      { week: 3, title: 'Build working KaziLink website & test post → apply → hire → rate end-to-end.', status: 'Done' },
      { week: 4, title: 'Test with 3+ external users, improve, retest & pitch pilot to local employers.', status: 'In Progress' },
      { week: 5, title: 'Submit website, test logs & commercialisation evidence; deliver 3-member demo.', status: 'Pending' }
    ]
  },

  i18n: {
    en: {
      appMode: 'Live Platform',
      hubMode: 'Assignment Hub',
      navHome: 'Overview',
      navJobs: 'Find Jobs',
      navWorkers: 'Workers',
      navPost: 'Post a Job',
      navManage: 'Applications & Bookings',
      navProfile: 'My Profile',
      navContact: 'Service & Contact',
      navAdmin: 'Admin Panel',
      roleWorker: 'Worker View',
      roleEmployer: 'Employer View',
      openJobs: 'Open Jobs',
      activeHires: 'Active Bookings',
      verifiedWorkers: 'Verified Workers',
      agreedWages: 'Total Wages Agreed',
      applyNow: 'Apply Now',
      applied: 'Applied',
      hireWorker: 'Hire Worker',
      decline: 'Decline',
      markDone: 'Complete & Rate',
      reopenJob: 'Reopen Job',
      agreement: 'Work Agreement',
      publishJob: 'Publish Job Live',
      saveProfile: 'Save Profile',
      urgent: 'Urgent',
      verified: 'Verified',
      available: 'Available',
      busy: 'Busy'
    },
    sw: {
      appMode: 'Mfumo (KaziLink)',
      hubMode: 'Ripoti & Kazi',
      navHome: 'Muhtasari',
      navJobs: 'Tafuta Kazi',
      navWorkers: 'Wafanyakazi',
      navPost: 'Tangaza Kazi',
      navManage: 'Maombi & Mikataba',
      navProfile: 'Wasifu Wangu',
      navContact: 'Huduma & Mawasiliano',
      navAdmin: 'Admin',
      roleWorker: 'Upande wa Mfanyakazi',
      roleEmployer: 'Upande wa Mwajiri',
      openJobs: 'Kazi Zilizo Wazi',
      activeHires: 'Kazi Zinazoendelea',
      verifiedWorkers: 'Wafanyakazi Waliothibitishwa',
      agreedWages: 'Jumla ya Malipo',
      applyNow: 'Omba Kazi',
      applied: 'Umeshaomba',
      hireWorker: 'Mwajiri',
      decline: 'Kataa',
      markDone: 'Kamilisha & Kadiria',
      reopenJob: 'Fungua Tena Kazi',
      agreement: 'Mkataba wa Kazi',
      publishJob: 'Chapisha Kazi Sasa',
      saveProfile: 'Hifadhi Wasifu',
      urgent: 'Haraka',
      verified: 'Imethibitishwa',
      available: 'Anapatikana',
      busy: 'Yuko Kazini'
    }
  }
};
