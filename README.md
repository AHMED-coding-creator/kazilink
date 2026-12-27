# KaziLink — Connecting Casual Workers with Trusted Employers

A clean, standalone web platform built to connect skilled casual workers (*vibarua*) with trusted local employers across Zanzibar.

**Live Website:** https://ahmed-coding-creator.github.io/kazilink/

## Key Features
- **Overview Dashboard:** Live statistics, job category charts, status breakdown, top areas, latest open jobs, and top-rated workers.
- **Find Jobs:** Search and filter by trade, Zanzibar area, and urgent badge; apply in one click with a proposed daily wage.
- **Workers Directory:** Browse workers by trade, availability, verified ID badge, and star rating; invite or hire directly.
- **Post a Job:** Publish new jobs live with daily pay (TZS), duration, workers needed, and urgency flag.
- **Applications & Bookings:** Review applicants, hire workers, copy shareable **Work Agreement** receipts (WhatsApp/SMS), reopen cancelled jobs, and mark jobs completed with star ratings.
- **My Profile:** Update worker details or register a new casual worker.
- **Service & Contact:** Direct Call (`tel:`), WhatsApp chat, email, office hours, and a live customer service request form routed to the Admin Inbox.
- **Admin Panel:** Protected by PIN — manage Owner Name, Service Phone Number, WhatsApp, Email, verify/unverify worker IDs, moderate jobs, manage customer inquiries, export CSV/JSON backups, and reset data.
- **Bilingual Support:** Instant English / Kiswahili (`EN / SW`) switch.

## Owner & Service Contact
- **Founder & Admin:** AHMED ISSA ALI
- **Phone / WhatsApp:** +255 678 894 244 (`0678894244`)
- **Email:** ahmedissaaly@gmail.com

## Folder Structure
```
kazilink-website/
├── index.html          # Main application shell
├── css/styles.css      # Responsive marketplace design system
├── js/
│   ├── data.js         # Seed Zanzibar workers, jobs, config & EN/SW dictionary
│   ├── store.js        # Local state persistence & business actions
│   ├── charts.js       # Inline SVG analytics charts
│   └── app.js          # Full platform UI, Service & Contact, and Admin Panel
└── README.md           # Project overview
```
