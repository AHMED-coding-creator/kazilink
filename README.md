# KaziLink — A Web-Based System for Connecting Casual Workers with Employers

Complete offline-first web platform and submission hub for **Zanzibar University — Bachelor of Business Information Technology (Year 2)**, *Technological Innovation in Entrepreneurship — Practical Innovation Assignment* (20 coursework marks).

## Quick Setup (Zero Installation Required)
1. Open the folder `kazilink-website`.
2. Double-click **`index.html`** to launch KaziLink in Chrome, Edge, Firefox, or Safari.
3. No internet connection, server, npm install, or build step is required — all data saves locally in your browser (`localStorage`).

### Optional: Get a Live Public Link
- **Netlify Drop:** Drag the `kazilink-website` folder onto [Netlify Drop](https://app.netlify.com/drop).
- **GitHub Pages:** Upload this folder to a GitHub repository and enable **Settings → Pages → Deploy from `main`**.

## Admin Panel & Service Phone Setup (Sehemu ya Admin & Namba ya Huduma)
1. Click **Admin Panel** (or **Huduma & Mawasiliano → Edit in Admin**).
2. Enter the default demo PIN: **`1234`** (you can change the PIN inside Admin Settings).
3. Inside **Owner & Service Settings**, fill in your real details:
   - **Your Full Name (Jina Lako)**
   - **Service Phone Number (Namba ya Simu ya Huduma)**
   - **WhatsApp Number** (digits only, e.g. `255777123456`)
   - **Email, Office Location, Working Hours & Service Tagline**
4. Click **Save Owner & Service Details** — the hotline bar, header, footer, WhatsApp button, Service & Contact page, and Work Agreement receipts update immediately!
5. Other Admin features:
   - **Service Inbox:** View, update status (`Pending / In Progress / Resolved`), or delete requests submitted from **Service & Contact**.
   - **Verify Workers:** Approve/remove the **Verified ✓** ID badge on any worker, or delete worker accounts.
   - **Manage Jobs:** Moderate and remove spam/old job postings.
   - **Backups:** Download JSON backup or Jobs CSV anytime.

## Core Task Demo Flow (End-to-End)
1. Open **Live Platform → Post a Job** (Employer View).
2. Publish a job (e.g. *Unload Shop Delivery*, Tunguu, TZS 25,000, Urgent) → watch it appear live in **Find Jobs**.
3. Switch the role strip to **Worker View**, pick a worker, open **Find Jobs**, filter/search, and click **Apply Now** with a proposed daily wage and short message.
4. Open **Applications & Bookings** → click **Hire Worker** → a shareable **Work Agreement** receipt opens (with one-click copy for WhatsApp/SMS).
5. Test **Reopen Job** (if a worker cancels) or **Complete & Rate** (updates worker's verified star rating and completed job count live).
6. Use the **Workers** directory to invite/hire directly, **My Profile** to register/edit a worker, and **EN / SW** to switch between English and Kiswahili.

## Before Final Submission (Replace `[TEMPLATE]` Data)
Open **Assignment Hub** mode and replace starter template entries with your group's real work:
1. **Report & Live Demo:** Enter all 3 students' real names, registration numbers, and actual contributions.
2. **Problem & Evidence:** Enter real worker and employer interview findings.
3. **User Testing & Retest:** Record at least 3 real external user tests (consent checked, anonymous labels `Tester 1–3`), honest failures, fixes, and retest results.
4. **Commercialisation:** Update the real outreach/pilot step, customer response, and next step.
5. Click **Print / Save PDF Report** to generate a formatted submission PDF.

## Folder Structure
```
kazilink-website/
├── index.html          # Main SPA shell & print container
├── css/styles.css      # Marketplace design system, responsive UI & print styles
├── js/
│   ├── data.js         # Seed Zanzibar workers, jobs, EN/SW i18n & templates
│   ├── store.js        # localStorage state, hire/apply/rate/reopen logic & exports
│   ├── charts.js       # Offline inline SVG charts
│   ├── app.js          # Live Platform UI
│   └── hub.js          # Assignment Hub UI & printable PDF report generator
└── README.md           # Setup & submission instructions
```
