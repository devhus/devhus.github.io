// Project content, converted from the original static HTML pages.
// One entry per project; the detail pages are generated from this data, so
// adding a project means adding an object here.

export type ProjectCategory = 'web' | 'desktop' | 'games' | 'ar' | 'mobile'

export interface ProjectImage {
  src: string
  alt: string
}

export interface ProjectShot extends ProjectImage {
  caption: string
}

export interface ProjectFact {
  label: string
  value: string
}

export interface ProjectTestimonial {
  /** The client's own words. */
  quote: string
  /** Who said it. */
  name: string
  /** Their role and company. */
  role: string
  /**
   * True while the text above is a stand-in. The page then labels the block as
   * a sample, so nobody mistakes it for a real endorsement. Set it to false
   * once the client's own words replace it.
   */
  placeholder?: boolean
}

export interface Project {
  slug: string
  title: string
  /** The kind of work, e.g. "Web platform". */
  type: string
  /** Short label shown on the solid chip of the detail page. */
  categoryLabel: string
  tags: string[]
  categories: ProjectCategory[]
  summary: string
  thumbnail: ProjectImage
  hero: ProjectImage
  highlights: string[]
  facts: ProjectFact[]
  note: string | null
  shots: ProjectShot[]
  /** Optional client quote. Only the projects that carry one show the block. */
  testimonial?: ProjectTestimonial | null
}

export const projects: Project[] = [
  {
    slug: "aladham-learning",
    title: "Aladham Learning Platform",
    type: "E-learning platform",
    categoryLabel: "Web Platforms",
    tags: ["E-learning", "Courses", "Exams", "Student accounts"],
    categories: ["web"],
    summary: "An e-learning platform for publishing courses and exams: recorded lectures with their files, timed tests that grade themselves skill by skill, student accounts that buy a course and follow it, and an admin panel that runs every course, lecture and subscription.",
    thumbnail: { src: "/assets/img/projects/aladham-learning/1.webp", alt: "Aladham Learning Platform screenshot" },
    hero: { src: "/assets/img/projects/aladham-learning/1.webp", alt: "Aladham Learning Platform main screen" },
    highlights: [
      "Courses sold one by one, each with its minutes of video, its lecture count and its price, and the whole content listed before buying.",
      "Every lecture comes with its files: a PDF model for each new lesson and an electronic test on it.",
      "Practice tests that cover every skill the course teaches.",
      "Student accounts that sign in with Telegram, keep what the student bought, and list it under the student's own courses.",
      "A course page that states the level, the duration, the lecture count and the attached files before the price.",
      "Student testimonials on the home page, and a support path for anyone who asks before buying.",
      "A student area that lists every course bought with its status, lecturer, category, access expiry date and study plan, beside the account menu.",
      "A course player that keeps the lectures in a side list with their lengths, the video, the lecture's attached file and its test on one screen.",
      "Tests built from sections: each section says how many questions it holds and how many were answered before the result opens.",
      "A timed test screen with the question, its image, four answers, the section name and the time left at the top.",
      "A result page after every test: time taken, score out of the full mark, percentage, right and wrong answers, a bar for each skill, and a download of the questions answered wrong.",
      "An admin dashboard with members, success rate, earnings, active and finished courses, paid and expired subscriptions, and the yearly performance of each course.",
      "A course builder covering title, access validity, publishing, price, category, lecturer, level, dates, cover image and a rich-text description.",
      "A lecture editor that builds the course as sections of lectures, each with its length, video, attached files and tests, and can hide a section until the student owns the course."
    ],
    facts: [
      { label: "Type", value: "E-learning platform" },
      { label: "Platform", value: "Web" },
      { label: "Screens", value: "13" },
      { label: "Status", value: "Live" },
    ],
    note: "The code is not public, so there is no repo link here.",
    // Stand-in until the client sends their own words: the page labels it as a
    // sample while `placeholder` is true, so it cannot read as a real quote.
    testimonial: {
      quote: "The platform does what we hoped it would, and our students stopped asking us where to find their courses.",
      name: "[Client name]",
      role: "[Role, company]",
      placeholder: true
    },
    shots: [
      { src: "/assets/img/projects/aladham-learning/1.webp", alt: "Aladham Learning Platform — The home page: the course pitch beside the teacher's reach on YouTube and TikTok, then the three promises the platform makes to a student.", caption: "The home page: the course pitch beside the teacher's reach on YouTube and TikTok, then the three promises the platform makes to a student." },
      { src: "/assets/img/projects/aladham-learning/2.webp", alt: "Aladham Learning Platform — The course cards on the home page, each with its minutes of video, lecture count, price in riyals and the pound equivalent, and what the course covers.", caption: "The course cards on the home page, each with its minutes of video, lecture count, price in riyals and the pound equivalent, and what the course covers." },
      { src: "/assets/img/projects/aladham-learning/3.webp", alt: "Aladham Learning Platform — All courses on one page, each card carrying its own cover, the level it starts at, its duration and its price.", caption: "All courses on one page, each card carrying its own cover, the level it starts at, its duration and its price." },
      { src: "/assets/img/projects/aladham-learning/4.webp", alt: "Aladham Learning Platform — A course page: level, duration, lecture count and attached files on one side, what the course covers on the other, and the price with the lecturer beside them.", caption: "A course page: level, duration, lecture count and attached files on one side, what the course covers on the other, and the price with the lecturer beside them." },
      { src: "/assets/img/projects/aladham-learning/5.webp", alt: "Aladham Learning Platform — The about page: what the platform is, the four features it lists, and the numbers behind it: students, lectures, years of teaching and satisfaction.", caption: "The about page: what the platform is, the four features it lists, and the numbers behind it: students, lectures, years of teaching and satisfaction." },
      { src: "/assets/img/projects/aladham-learning/6.webp", alt: "Aladham Learning Platform — The student's own courses: each purchase with its status, lecturer, category, access expiry date and study plan, and the account menu beside it leading to settings, the courses, the admin panel and sign-out.", caption: "The student's own courses: each purchase with its status, lecturer, category, access expiry date and study plan, and the account menu beside it leading to settings, the courses, the admin panel and sign-out." },
      { src: "/assets/img/projects/aladham-learning/7.webp", alt: "Aladham Learning Platform — The course player: the lectures in a list down the side with each one's length, the video, the lecture's attached file and its test with its questions and sections, and the days left on the subscription.", caption: "The course player: the lectures in a list down the side with each one's length, the video, the lecture's attached file and its test with its questions and sections, and the days left on the subscription." },
      { src: "/assets/img/projects/aladham-learning/8.webp", alt: "Aladham Learning Platform — The end of a test: a card for each section with its question count and how many were answered, and the button that opens the result.", caption: "The end of a test: a card for each section with its question count and how many were answered, and the button that opens the result." },
      { src: "/assets/img/projects/aladham-learning/9.webp", alt: "Aladham Learning Platform — Inside a test: the question with its image, four answers to pick from, the section name and the countdown at the top, and the question number below.", caption: "Inside a test: the question with its image, four answers to pick from, the section name and the countdown at the top, and the question number below." },
      { src: "/assets/img/projects/aladham-learning/10.webp", alt: "Aladham Learning Platform — The result page: time taken, the score out of the full mark, the percentage, right and wrong answers, a bar for each skill the test covers, and a download of the questions answered wrong.", caption: "The result page: time taken, the score out of the full mark, the percentage, right and wrong answers, a bar for each skill the test covers, and a download of the questions answered wrong." },
      { src: "/assets/img/projects/aladham-learning/11.webp", alt: "Aladham Learning Platform — The admin dashboard: members, success rate, earnings, active and finished courses, paid and expired subscriptions, the yearly performance of each course, and the courses most subscribed.", caption: "The admin dashboard: members, success rate, earnings, active and finished courses, paid and expired subscriptions, the yearly performance of each course, and the courses most subscribed." },
      { src: "/assets/img/projects/aladham-learning/12.webp", alt: "Aladham Learning Platform — The course form in the admin panel: title, access validity, published switch, short description, price, category, lecturer, level, start and end dates, cover image and description.", caption: "The course form in the admin panel: title, access validity, published switch, short description, price, category, lecturer, level, start and end dates, cover image and description." },
      { src: "/assets/img/projects/aladham-learning/13.webp", alt: "Aladham Learning Platform — The lecture editor: the course built as sections, each with its lectures and their lengths, the video field, attached files and tests, and a switch that hides a section until the student owns the course.", caption: "The lecture editor: the course built as sections, each with its lectures and their lengths, the video field, attached files and tests, and a switch that hides a section until the student owns the course." },
    ]
  },
  {
    slug: "spidercrm",
    title: "SpiderCRM",
    type: "Cross-platform SaaS app",
    categoryLabel: "Web Platforms",
    tags: ["Multi-tenant", "CRM", "ERP", "One-stop solution", "+30 modules"],
    categories: ["web"],
    summary: "A multi-tenant SaaS platform that runs a whole business from one place: more than 30 CRM and ERP modules, an AI assistant inside every screen, and a visual builder for the automations behind them.",
    thumbnail: { src: "/assets/img/projects/spidercrm/3.webp", alt: "SpiderCRM screenshot" },
    hero: { src: "/assets/img/projects/spidercrm/2.webp", alt: "SpiderCRM main screen" },
    highlights: [
      "More than 30 modules under one login: CRM, sales, finance, inventory, HR, after-sales, education centres, hotels and trips.",
      "Multi-tenant by design, with an isolated workspace for every client and a branch switcher inside the app.",
      "Clients on a journey board, from first contact through quotations, preview, contract and delivery.",
      "Sales pipelines that put every call, visit, meeting, WhatsApp message, SMS and email on one timeline.",
      "Advanced search across the tenant records: access type, team, industry, tags, status, country and city, combinable on one screen.",
      "Invoicing with installment and cash terms, collection status, profit per invoice and bulk settlement.",
      "After-sales service orders and spare parts, from intake through the engineering queue.",
      "Warehouses and receiving notes tied to the purchase invoice or inventory transaction behind them.",
      "Employee attendance for the month on a single colour-coded grid: delay, overtime, holidays, vacations and missions.",
      "Task management with groups, assignees, priorities, timers and comment counts, in table, board or calendar view.",
      "Education centres: study groups with their students, schedules and public or private visibility.",
      "Hotel and trip reservations with rooms, nights, guests, meal plans and settlement status.",
      "A forms builder with a live preview, and a website builder with drag-and-drop sections and per-device preview.",
      "An AI assistant that opens over any screen and takes a question in plain language, typed or spoken.",
      "An autotask builder that draws automations as a flow: production request, stock check, cost check, then bill of materials or inventory request.",
      "API clients with scoped permissions, so third-party apps can read and change a tenant's data."
    ],
    facts: [
      { label: "Type", value: "Cross-platform SaaS app" },
      { label: "Model", value: "Multi-tenant SaaS" },
      { label: "Modules", value: "+30" },
      { label: "Screens", value: "17" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/spidercrm/1.webp", alt: "SpiderCRM — The sign-in screen every tenant starts from: email and password, reCAPTCHA and password recovery.", caption: "The sign-in screen every tenant starts from: email and password, reCAPTCHA and password recovery." },
      { src: "/assets/img/projects/spidercrm/2.webp", alt: "SpiderCRM — Home: the whole catalogue in one grid, CRM apps above and ERP apps below, one tap from any module.", caption: "Home: the whole catalogue in one grid, CRM apps above and ERP apps below, one tap from any module." },
      { src: "/assets/img/projects/spidercrm/3.webp", alt: "SpiderCRM — CRM clients on a journey board, from first contact through quotations, preview, contract and delivery, with calls and visits counted on every card.", caption: "CRM clients on a journey board, from first contact through quotations, preview, contract and delivery, with calls and visits counted on every card." },
      { src: "/assets/img/projects/spidercrm/4.webp", alt: "SpiderCRM — Advanced search over clients: access type, team, industry, tags, sales status, country and city, all combinable on one screen.", caption: "Advanced search over clients: access type, team, industry, tags, sales status, country and city, all combinable on one screen." },
      { src: "/assets/img/projects/spidercrm/5.webp", alt: "SpiderCRM — Sales pipelines: every call, visit, meeting, WhatsApp message, SMS and email on one timeline, with probability, forecast, items and the result of each action.", caption: "Sales pipelines: every call, visit, meeting, WhatsApp message, SMS and email on one timeline, with probability, forecast, items and the result of each action." },
      { src: "/assets/img/projects/spidercrm/6.webp", alt: "SpiderCRM — Sales invoices: total, profit, payment type and collection status per invoice, with installment and cash terms on each row.", caption: "Sales invoices: total, profit, payment type and collection status per invoice, with installment and cash terms on each row." },
      { src: "/assets/img/projects/spidercrm/7.webp", alt: "SpiderCRM — After-sales service orders: repair and spare-part orders moving from intake to the engineering queue, with device, serial number and repair days.", caption: "After-sales service orders: repair and spare-part orders moving from intake to the engineering queue, with device, serial number and repair days." },
      { src: "/assets/img/projects/spidercrm/8.webp", alt: "SpiderCRM — Warehouses: receiving notes and receiving requests, each one linked to the purchase invoice or inventory transaction behind it.", caption: "Warehouses: receiving notes and receiving requests, each one linked to the purchase invoice or inventory transaction behind it." },
      { src: "/assets/img/projects/spidercrm/9.webp", alt: "SpiderCRM — Employee attendance for the month on one grid: check-in, delay, early checkout, overtime, holidays, vacations and missions, colour-coded per day.", caption: "Employee attendance for the month on one grid: check-in, delay, early checkout, overtime, holidays, vacations and missions, colour-coded per day." },
      { src: "/assets/img/projects/spidercrm/10.webp", alt: "SpiderCRM — Task management: groups with completion counters, assignees, priorities, timers and comment counts, in table, board or calendar view.", caption: "Task management: groups with completion counters, assignees, priorities, timers and comment counts, in table, board or calendar view." },
      { src: "/assets/img/projects/spidercrm/11.webp", alt: "SpiderCRM — Education centres: study groups with their students, start and end dates, and public or private visibility.", caption: "Education centres: study groups with their students, start and end dates, and public or private visibility." },
      { src: "/assets/img/projects/spidercrm/12.webp", alt: "SpiderCRM — Hotels and trips: a reservation with its rooms, nights, guests, meal plan and settlement status, across hotel, transport and internal-trip tabs.", caption: "Hotels and trips: a reservation with its rooms, nights, guests, meal plan and settlement status, across hotel, transport and internal-trip tabs." },
      { src: "/assets/img/projects/spidercrm/13.webp", alt: "SpiderCRM — Forms builder: the editor on one side and the live form on the other, with fields, steps and published or draft visibility.", caption: "Forms builder: the editor on one side and the live form on the other, with fields, steps and published or draft visibility." },
      { src: "/assets/img/projects/spidercrm/14.webp", alt: "SpiderCRM — The AI assistant: it opens over any screen and takes a question in plain language, typed or by voice.", caption: "The AI assistant: it opens over any screen and takes a question in plain language, typed or by voice." },
      { src: "/assets/img/projects/spidercrm/15.webp", alt: "SpiderCRM — Website builder: drag-and-drop sections with an inspector for images, styles and advanced settings, previewed per device and published in place.", caption: "Website builder: drag-and-drop sections with an inspector for images, styles and advanced settings, previewed per device and published in place." },
      { src: "/assets/img/projects/spidercrm/16.webp", alt: "SpiderCRM — API clients: credentials with scoped permissions that let third-party apps read and change a tenant's data.", caption: "API clients: credentials with scoped permissions that let third-party apps read and change a tenant's data." },
      { src: "/assets/img/projects/spidercrm/17.webp", alt: "SpiderCRM — The autotask builder: an automation drawn as a flow, from a production request through stock and cost conditions to the bill of materials or an inventory request.", caption: "The autotask builder: an automation drawn as a flow, from a production request through stock and cost conditions to the bill of materials or an inventory request." },
    ]
  },
  {
    slug: "spidercrm-mobile",
    title: "SpiderCRM Mobile",
    type: "Cross-platform mobile app",
    categoryLabel: "Mobile",
    tags: ["Multi-tenant", "CRM", "ERP", "Offline mode", "Native features"],
    categories: ["mobile"],
    summary: "The mobile companion to SpiderCRM: every module in your pocket, an offline mode that records work until the connection returns, and native phone-call handling.",
    thumbnail: { src: "/assets/img/projects/sb_erp_mobile/2.webp", alt: "SpiderCRM Mobile screenshot" },
    hero: { src: "/assets/img/projects/sb_erp_mobile/2.webp", alt: "SpiderCRM Mobile main screen" },
    highlights: [
      "Offline mode to help you work with no internet connection, Records your data once your connection returns online.",
      "Native feeling & features made from one code-base.",
      "The application includes all of the ERP system modules, Such as CRM, AfterSales, Financial, and much more.",
      "Native phone-call management to keep your employees on track with the clients.",
    ],
    facts: [
      { label: "Type", value: "Cross-platform mobile app" },
      { label: "Platform", value: "iOS & Android" },
      { label: "Screens", value: "3" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/sb_erp_mobile/1.webp", alt: "SpiderCRM Mobile — Cross-platform application for the tenancy-based SpiderCRM, manage your tenant's systems through your mobile.", caption: "Cross-platform application for the tenancy-based SpiderCRM, manage your tenant's systems through your mobile." },
      { src: "/assets/img/projects/sb_erp_mobile/2.webp", alt: "SpiderCRM Mobile — Offline mode to help you work with no internet connection, Records your data once your connection returns online.", caption: "Offline mode to help you work with no internet connection, Records your data once your connection returns online." },
      { src: "/assets/img/projects/sb_erp_mobile/3.webp", alt: "SpiderCRM Mobile — Native feeling & features made from one code-base.", caption: "Native feeling & features made from one code-base." },
    ]
  },
  {
    slug: "bnaturalia",
    title: "Bnaturalia",
    type: "Web platform",
    categoryLabel: "Web Platforms",
    tags: ["E-commerce", "Booking", "Payments"],
    categories: ["web"],
    summary: "A healthcare platform that sells products and books consultations in one place: a store with variants, checkout with payment gateways, an appointment calendar and a full admin dashboard.",
    thumbnail: { src: "/assets/img/projects/bnaturalia/1.webp", alt: "Bnaturalia screenshot" },
    hero: { src: "/assets/img/projects/bnaturalia/1.webp", alt: "Bnaturalia main screen" },
    highlights: [
      "Store's smart search with saving recent searches for easier browsing.",
      "Products & variants listing for full browse",
      "Detailed store product view that includes: custom sections, variants that has different price/details",
      "Ordering & Checkout system that is integrated with multiple payment gateways.",
      "Detailed consulting plans to book an appointment for online zoom/meet sessions.",
      "User's appointments listing & reminders through realtime notifications.",
      "Timezone-based booking calendar synced with healthcare experts availability preferences.",
      "Admin dashboard that includes features for each systems such as analytics, settings, cruds... etc.",
      "Highly detailed products editor with the ability to set custom description sections, variants of the product, offers, and much more...",
      "Smart & optimized file manager for handling files for the systems.",
      "Consultation appointments tracking & listing with smart realtime notifications.",
      "Consultation appointments availability preferences for healthcare experts.",
      "Realtime chatting system, For customer services and user guidance.",
    ],
    facts: [
      { label: "Type", value: "Web platform" },
      { label: "Platform", value: "Web" },
      { label: "Screens", value: "14" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/bnaturalia/1.webp", alt: "Bnaturalia — Health care platform, ECommerce system for selling healthcare products, And Consulting system for booking appointments.", caption: "Health care platform, ECommerce system for selling healthcare products, And Consulting system for booking appointments." },
      { src: "/assets/img/projects/bnaturalia/2.webp", alt: "Bnaturalia — Store's smart search with saving recent searches for easier browsing.", caption: "Store's smart search with saving recent searches for easier browsing." },
      { src: "/assets/img/projects/bnaturalia/3.webp", alt: "Bnaturalia — Products & variants listing for full browse", caption: "Products & variants listing for full browse" },
      { src: "/assets/img/projects/bnaturalia/4.webp", alt: "Bnaturalia — Detailed store product view that includes: custom sections, variants that has different price/details", caption: "Detailed store product view that includes: custom sections, variants that has different price/details" },
      { src: "/assets/img/projects/bnaturalia/5.webp", alt: "Bnaturalia — Ordering & Checkout system that is integrated with multiple payment gateways.", caption: "Ordering & Checkout system that is integrated with multiple payment gateways." },
      { src: "/assets/img/projects/bnaturalia/6.webp", alt: "Bnaturalia — Detailed consulting plans to book an appointment for online zoom/meet sessions.", caption: "Detailed consulting plans to book an appointment for online zoom/meet sessions." },
      { src: "/assets/img/projects/bnaturalia/7.webp", alt: "Bnaturalia — User's appointments listing & reminders through realtime notifications.", caption: "User's appointments listing & reminders through realtime notifications." },
      { src: "/assets/img/projects/bnaturalia/8.webp", alt: "Bnaturalia — Timezone-based booking calendar synced with healthcare experts availability preferences.", caption: "Timezone-based booking calendar synced with healthcare experts availability preferences." },
      { src: "/assets/img/projects/bnaturalia/9.webp", alt: "Bnaturalia — Admin dashboard that includes features for each systems such as analytics, settings, cruds... etc.", caption: "Admin dashboard that includes features for each systems such as analytics, settings, cruds... etc." },
      { src: "/assets/img/projects/bnaturalia/10.webp", alt: "Bnaturalia — Highly detailed products editor with the ability to set custom description sections, variants of the product, offers, and much more...", caption: "Highly detailed products editor with the ability to set custom description sections, variants of the product, offers, and much more..." },
      { src: "/assets/img/projects/bnaturalia/11.webp", alt: "Bnaturalia — Smart & optimized file manager for handling files for the systems.", caption: "Smart & optimized file manager for handling files for the systems." },
      { src: "/assets/img/projects/bnaturalia/12.webp", alt: "Bnaturalia — Consultation appointments tracking & listing with smart realtime notifications.", caption: "Consultation appointments tracking & listing with smart realtime notifications." },
      { src: "/assets/img/projects/bnaturalia/13.webp", alt: "Bnaturalia — Consultation appointments availability preferences for healthcare experts.", caption: "Consultation appointments availability preferences for healthcare experts." },
      { src: "/assets/img/projects/bnaturalia/14.webp", alt: "Bnaturalia — Realtime chatting system, For customer services and user guidance.", caption: "Realtime chatting system, For customer services and user guidance." },
    ]
  },
  {
    slug: "nerdin",
    title: "Nerdin",
    type: "Web platform",
    categoryLabel: "Web Platforms",
    tags: ["Laravel + Angular", "Booking", "Realtime"],
    categories: ["web"],
    summary: "A health consulting platform for booking appointments and meeting experts online, with expert profiles, consulting plans, calendar availability and realtime notifications.",
    thumbnail: { src: "/assets/img/projects/nerdin/1.webp", alt: "Nerdin screenshot" },
    hero: { src: "/assets/img/projects/nerdin/1.webp", alt: "Nerdin main screen" },
    highlights: [
      "Browsing worldwide experts contracted with the platform.",
      "Auth & Account management system",
      "Appointments listing",
      "Smart admin panel for tracking experts activity.",
      "Global system settings.",
      "Expert profile settings & preferences.",
      "Consulting plans system",
      "Appointments & calendar view",
      "Realtime notifications system",
      "Fully responsive for mobiles",
      "Booking system",
      "Integration with payment gateways",
    ],
    facts: [
      { label: "Type", value: "Web platform" },
      { label: "Platform", value: "Web" },
      { label: "Screens", value: "18" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/nerdin/1.webp", alt: "Nerdin — Health consulting platform, For booking appointments and meeting with health experts online. (Laravel + Angular)", caption: "Health consulting platform, For booking appointments and meeting with health experts online. (Laravel + Angular)" },
      { src: "/assets/img/projects/nerdin/2.webp", alt: "Nerdin — Health, privacy and security: the three promises on the home page, with the sign-up call to action under them.", caption: "Health, privacy and security: the three promises on the home page, with the sign-up call to action under them." },
      { src: "/assets/img/projects/nerdin/3.webp", alt: "Nerdin — Browsing worldwide experts contracted with the platform.", caption: "Browsing worldwide experts contracted with the platform." },
      { src: "/assets/img/projects/nerdin/4.webp", alt: "Nerdin — Auth & Account management system", caption: "Auth & Account management system" },
      { src: "/assets/img/projects/nerdin/5.webp", alt: "Nerdin — Appointments listing", caption: "Appointments listing" },
      { src: "/assets/img/projects/nerdin/6.webp", alt: "Nerdin — Smart admin panel for tracking experts activity.", caption: "Smart admin panel for tracking experts activity." },
      { src: "/assets/img/projects/nerdin/7.webp", alt: "Nerdin — Global system settings.", caption: "Global system settings." },
      { src: "/assets/img/projects/nerdin/8.webp", alt: "Nerdin — Expert profile settings & preferences.", caption: "Expert profile settings & preferences." },
      { src: "/assets/img/projects/nerdin/9.webp", alt: "Nerdin — The expert's account page: profile details, education, bio, categories and languages in one preferences form.", caption: "The expert's account page: profile details, education, bio, categories and languages in one preferences form." },
      { src: "/assets/img/projects/nerdin/10.webp", alt: "Nerdin — Consulting plans system", caption: "Consulting plans system" },
      { src: "/assets/img/projects/nerdin/11.webp", alt: "Nerdin — Appointments & calendar view", caption: "Appointments & calendar view" },
      { src: "/assets/img/projects/nerdin/12.webp", alt: "Nerdin — An appointment's full record: who booked it, when, the payment reference and amount, its status, and the answers the client gave.", caption: "An appointment's full record: who booked it, when, the payment reference and amount, its status, and the answers the client gave." },
      { src: "/assets/img/projects/nerdin/13.webp", alt: "Nerdin — Realtime notifications system", caption: "Realtime notifications system" },
      { src: "/assets/img/projects/nerdin/14.webp", alt: "Nerdin — Fully responsive for mobiles", caption: "Fully responsive for mobiles" },
      { src: "/assets/img/projects/nerdin/15.webp", alt: "Nerdin — The mobile home screen: the upcoming appointments, then the experts on offer with a book button on each card.", caption: "The mobile home screen: the upcoming appointments, then the experts on offer with a book button on each card." },
      { src: "/assets/img/projects/nerdin/16.webp", alt: "Nerdin — Privacy and security settings on the phone: changing the password, with the email update link under it.", caption: "Privacy and security settings on the phone: changing the password, with the email update link under it." },
      { src: "/assets/img/projects/nerdin/17.webp", alt: "Nerdin — Booking system", caption: "Booking system" },
      { src: "/assets/img/projects/nerdin/18.webp", alt: "Nerdin — Integration with payment gateways", caption: "Integration with payment gateways" },
    ]
  },
  {
    slug: "qenite-games",
    title: "Qenite Games",
    type: "Company website",
    categoryLabel: "Web Platforms",
    tags: ["Company site", "Games listing"],
    categories: ["web"],
    summary: "The company website for a games publisher: the studio identity, the games line-up and a home for everything the team ships.",
    thumbnail: { src: "/assets/img/projects/qenite/1.webp", alt: "Qenite Games screenshot" },
    hero: { src: "/assets/img/projects/qenite/1.webp", alt: "Qenite Games main screen" },
    highlights: [
      "Games listing",
      "Company identity",
    ],
    facts: [
      { label: "Type", value: "Company website" },
      { label: "Platform", value: "Web" },
      { label: "Screens", value: "5" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/qenite/1.webp", alt: "Qenite Games — Company website", caption: "Company website" },
      { src: "/assets/img/projects/qenite/2.webp", alt: "Qenite Games — Games listing", caption: "Games listing" },
      { src: "/assets/img/projects/qenite/3.webp", alt: "Qenite Games — Company identity", caption: "Company identity" },
      { src: "/assets/img/projects/qenite/4.webp", alt: "Qenite Games — Why Qenite: the three values the studio names (creativity, transparency, skill), and the goals section under them.", caption: "Why Qenite: the three values the studio names (creativity, transparency, skill), and the goals section under them." },
      { src: "/assets/img/projects/qenite/5.webp", alt: "Qenite Games — The partners section: the logos of the companies that worked with the studio, then a closing word of thanks to the players.", caption: "The partners section: the logos of the companies that worked with the studio, then a closing word of thanks to the players." },
    ]
  },
  {
    slug: "qenite-help",
    title: "Qenite Help",
    type: "Web platform",
    categoryLabel: "Web Platforms",
    tags: ["PHP", "Ticketing", "Knowledge base"],
    categories: ["web"],
    summary: "A help centre with a player ticketing system and a knowledge base of guides, plus a simple admin panel to manage both.",
    thumbnail: { src: "/assets/img/projects/qenite_help/1.webp", alt: "Qenite Help screenshot" },
    hero: { src: "/assets/img/projects/qenite_help/1.webp", alt: "Qenite Help main screen" },
    highlights: [
      "Ticking system for players reports & feedback.",
      "Knowledge base for games and systems guide articles.",
      "Simple admin panel to manage tickets & articles",
    ],
    facts: [
      { label: "Type", value: "Web platform" },
      { label: "Platform", value: "Web" },
      { label: "Screens", value: "4" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/qenite_help/1.webp", alt: "Qenite Help — Help Center, Players ticketing system and knowledge base (PHP)", caption: "Help Center, Players ticketing system and knowledge base (PHP)" },
      { src: "/assets/img/projects/qenite_help/2.webp", alt: "Qenite Help — Ticking system for players reports & feedback.", caption: "Ticking system for players reports & feedback." },
      { src: "/assets/img/projects/qenite_help/3.webp", alt: "Qenite Help — Knowledge base for games and systems guide articles.", caption: "Knowledge base for games and systems guide articles." },
      { src: "/assets/img/projects/qenite_help/4.webp", alt: "Qenite Help — Simple admin panel to manage tickets & articles", caption: "Simple admin panel to manage tickets & articles" },
    ]
  },
  {
    slug: "qenite-accounts",
    title: "Qenite Accounts",
    type: "Web platform",
    categoryLabel: "Web Platforms",
    tags: ["PHP", "One account", "Invoicing"],
    categories: ["web"],
    summary: "One account for every game and service: profile sync across titles, activity logging, credit purchases and invoicing.",
    thumbnail: { src: "/assets/img/projects/qenite_accounts/1.webp", alt: "Qenite Accounts screenshot" },
    hero: { src: "/assets/img/projects/qenite_accounts/1.webp", alt: "Qenite Accounts main screen" },
    highlights: [
      "Creates and manages player one account for all games and services.",
      "Updates & sync account information and activity between all games and services.",
      "Logs players activity on all of the company's services and games.",
      "Game credits purchase and invoicing system, Allowing players to buy in-game currency.",
    ],
    facts: [
      { label: "Type", value: "Web platform" },
      { label: "Platform", value: "Web" },
      { label: "Screens", value: "5" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/qenite_accounts/1.webp", alt: "Qenite Accounts — Account management web application (PHP)", caption: "Account management web application (PHP)" },
      { src: "/assets/img/projects/qenite_accounts/2.webp", alt: "Qenite Accounts — Creates and manages player one account for all games and services.", caption: "Creates and manages player one account for all games and services." },
      { src: "/assets/img/projects/qenite_accounts/3.webp", alt: "Qenite Accounts — Updates & sync account information and activity between all games and services.", caption: "Updates & sync account information and activity between all games and services." },
      { src: "/assets/img/projects/qenite_accounts/4.webp", alt: "Qenite Accounts — Logs players activity on all of the company's services and games.", caption: "Logs players activity on all of the company's services and games." },
      { src: "/assets/img/projects/qenite_accounts/5.webp", alt: "Qenite Accounts — Game credits purchase and invoicing system, Allowing players to buy in-game currency.", caption: "Game credits purchase and invoicing system, Allowing players to buy in-game currency." },
    ]
  },
  {
    slug: "arcan-games-portal",
    title: "Arcan Games Portal",
    type: "Desktop app",
    categoryLabel: "Desktop Apps",
    tags: ["C# WPF", "TCP", "Voice chat"],
    categories: ["desktop"],
    summary: "A desktop portal for players to download and manage the publisher's games, with a TCP-based social layer: friends, group chats and voice calls.",
    thumbnail: { src: "/assets/img/projects/arcan_portal/1.webp", alt: "Arcan Games Portal screenshot" },
    hero: { src: "/assets/img/projects/arcan_portal/1.webp", alt: "Arcan Games Portal main screen" },
    highlights: [
      "Installs & manage games local files.",
      "TCP-based communication system, Friends and group chats. along with voice calls system.",
    ],
    facts: [
      { label: "Type", value: "Desktop app" },
      { label: "Platform", value: "Windows · C# WPF" },
      { label: "Screens", value: "4" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/arcan_portal/1.webp", alt: "Arcan Games Portal — Games portal for players to download and manage the publisher games (C# WPF)", caption: "Games portal for players to download and manage the publisher games (C# WPF)" },
      { src: "/assets/img/projects/arcan_portal/2.webp", alt: "Arcan Games Portal — Installs & manage games local files.", caption: "Installs & manage games local files." },
      { src: "/assets/img/projects/arcan_portal/3.webp", alt: "Arcan Games Portal — TCP-based communication system, Friends and group chats. along with voice calls system.", caption: "TCP-based communication system, Friends and group chats. along with voice calls system." },
      { src: "/assets/img/projects/arcan_portal/5.webp", alt: "Arcan Games Portal — The app's settings: notification toasts, sound volume, and a table that picks a toast and a sound for each event.", caption: "The app's settings: notification toasts, sound volume, and a table that picks a toast and a sound for each event." },
    ]
  },
  {
    slug: "dnz-game-launcher",
    title: "DNZ Game Launcher",
    type: "Desktop app",
    categoryLabel: "Desktop Apps",
    tags: ["C# WPF", "Patcher", "Installer"],
    categories: ["desktop"],
    summary: "A launcher that downloads game files, installs packages, updates through the patch server and manages player login and settings.",
    thumbnail: { src: "/assets/img/projects/dn_launch/1.webp", alt: "DNZ Game Launcher screenshot" },
    hero: { src: "/assets/img/projects/dn_launch/1.webp", alt: "DNZ Game Launcher main screen" },
    highlights: [
      "Modify game's settings.",
      "Downloads and installs the game files on the system.",
      "Updates the game through patches server.",
    ],
    facts: [
      { label: "Type", value: "Desktop app" },
      { label: "Platform", value: "Windows · C# WPF" },
      { label: "Screens", value: "5" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/dn_launch/1.webp", alt: "DNZ Game Launcher — Desktop game launcher for downloading game files and updating its patches as well as logging players to the game & managing its settings. (C# WPF)", caption: "Desktop game launcher for downloading game files and updating its patches as well as logging players to the game & managing its settings. (C# WPF)" },
      { src: "/assets/img/projects/dn_launch/2.webp", alt: "DNZ Game Launcher — Modify game's settings.", caption: "Modify game's settings." },
      { src: "/assets/img/projects/dn_launch/3.webp", alt: "DNZ Game Launcher — Downloads and installs the game files on the system.", caption: "Downloads and installs the game files on the system." },
      { src: "/assets/img/projects/dn_launch/4.webp", alt: "DNZ Game Launcher — Updates the game through patches server.", caption: "Updates the game through patches server." },
      { src: "/assets/img/projects/dn_launch/5.webp", alt: "DNZ Game Launcher — The launcher's news panel: the patch notes, events and notices the team publishes, with the download and start button underneath.", caption: "The launcher's news panel: the patch notes, events and notices the team publishes, with the download and start button underneath." },
    ]
  },
  {
    slug: "infinity-nest-game-launcher",
    title: "Infinity Nest Game Launcher",
    type: "Desktop app",
    categoryLabel: "Desktop Apps",
    tags: ["C# WPF", "Patcher", "Installer"],
    categories: ["desktop"],
    summary: "A second launcher build for a different title: file download and install, patch updates, login and in-game settings.",
    thumbnail: { src: "/assets/img/projects/infinity_launch/1.webp", alt: "Infinity Nest Game Launcher screenshot" },
    hero: { src: "/assets/img/projects/infinity_launch/1.webp", alt: "Infinity Nest Game Launcher main screen" },
    highlights: [
      "Downloads and installs the game files on the system.",
      "Modify game's settings.",
      "Downloads and install game's packages.",
    ],
    facts: [
      { label: "Type", value: "Desktop app" },
      { label: "Platform", value: "Windows · C# WPF" },
      { label: "Screens", value: "5" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/infinity_launch/1.webp", alt: "Infinity Nest Game Launcher — Desktop game launcher for downloading game files and updating its patches as well as logging players to the game & managing its settings. (C# WPF)", caption: "Desktop game launcher for downloading game files and updating its patches as well as logging players to the game & managing its settings. (C# WPF)" },
      { src: "/assets/img/projects/infinity_launch/2.webp", alt: "Infinity Nest Game Launcher — Downloads and installs the game files on the system.", caption: "Downloads and installs the game files on the system." },
      { src: "/assets/img/projects/infinity_launch/3.webp", alt: "Infinity Nest Game Launcher — Modify game's settings.", caption: "Modify game's settings." },
      { src: "/assets/img/projects/infinity_launch/4.webp", alt: "Infinity Nest Game Launcher — Downloads and install game's packages.", caption: "Downloads and install game's packages." },
      { src: "/assets/img/projects/infinity_launch/5.webp", alt: "Infinity Nest Game Launcher — Chat customisation in the patcher: a colour and a background for each chat type, with a live preview of every line.", caption: "Chat customisation in the patcher: a colour and a background for each chat type, with a live preview of every line." },
    ]
  },
  {
    slug: "cma-painting",
    title: "CMA Painting",
    type: "Game",
    categoryLabel: "Games",
    tags: ["JavaScript", "Touch screen", "Multi-language"],
    categories: ["games"],
    summary: "A painting game for kids visiting a Romanian museum: they paint a drawing, sign it on a touch keyboard, and read the story behind the original.",
    thumbnail: { src: "/assets/img/projects/cma_paint/1.webp", alt: "CMA Painting screenshot" },
    hero: { src: "/assets/img/projects/cma_paint/1.webp", alt: "CMA Painting main screen" },
    highlights: [
      "Touch screen-keyboard to record player name to print it as signature on paints.",
      "Painting screen and tools to paint a colorless version of an original drawing in the museum.",
      "Level completion screen to sign player name on the paint and tell a story behind the original drawing.",
    ],
    facts: [
      { label: "Type", value: "Game" },
      { label: "Platform", value: "Desktop · JavaScript" },
      { label: "Screens", value: "4" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/cma_paint/1.webp", alt: "CMA Painting — Desktop painting game, Played by kids visiting a Romanian museum (Javascript)", caption: "Desktop painting game, Played by kids visiting a Romanian museum (Javascript)" },
      { src: "/assets/img/projects/cma_paint/2.webp", alt: "CMA Painting — Touch screen-keyboard to record player name to print it as signature on paints.", caption: "Touch screen-keyboard to record player name to print it as signature on paints." },
      { src: "/assets/img/projects/cma_paint/3.webp", alt: "CMA Painting — Painting screen and tools to paint a colorless version of an original drawing in the museum.", caption: "Painting screen and tools to paint a colorless version of an original drawing in the museum." },
      { src: "/assets/img/projects/cma_paint/4.webp", alt: "CMA Painting — Level completion screen to sign player name on the paint and tell a story behind the original drawing.", caption: "Level completion screen to sign player name on the paint and tell a story behind the original drawing." },
    ]
  },
  {
    slug: "cma-puzzle",
    title: "CMA Puzzle",
    type: "Game",
    categoryLabel: "Games",
    tags: ["JavaScript", "Levels", "Multi-language"],
    categories: ["games"],
    summary: "A puzzle game for the same museum, with level selection across its drawings, celebration screens and multi-language support.",
    thumbnail: { src: "/assets/img/projects/cma_puzzle/1.webp", alt: "CMA Puzzle screenshot" },
    hero: { src: "/assets/img/projects/cma_puzzle/1.webp", alt: "CMA Puzzle main screen" },
    highlights: [
      "Puzzle screen to solve an image of an original drawing in the museum.",
      "Level completion screen to congrats players and tell a story behind the original drawing.",
      "Level selection to select from different original drawings that exists in the museum.",
      "Multi-lang support",
    ],
    facts: [
      { label: "Type", value: "Game" },
      { label: "Platform", value: "Desktop · JavaScript" },
      { label: "Screens", value: "5" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/cma_puzzle/1.webp", alt: "CMA Puzzle — Desktop puzzle game, Played by kids visiting a Romanian museum (Javascript)", caption: "Desktop puzzle game, Played by kids visiting a Romanian museum (Javascript)" },
      { src: "/assets/img/projects/cma_puzzle/2.webp", alt: "CMA Puzzle — Puzzle screen to solve an image of an original drawing in the museum.", caption: "Puzzle screen to solve an image of an original drawing in the museum." },
      { src: "/assets/img/projects/cma_puzzle/3.webp", alt: "CMA Puzzle — Level completion screen to congrats players and tell a story behind the original drawing.", caption: "Level completion screen to congrats players and tell a story behind the original drawing." },
      { src: "/assets/img/projects/cma_puzzle/4.webp", alt: "CMA Puzzle — Level selection to select from different original drawings that exists in the museum.", caption: "Level selection to select from different original drawings that exists in the museum." },
      { src: "/assets/img/projects/cma_puzzle/5.webp", alt: "CMA Puzzle — Multi-lang support", caption: "Multi-lang support" },
    ]
  },
  {
    slug: "cma-ar",
    title: "CMA AR App",
    type: "AR experience",
    categoryLabel: "AR",
    tags: ["Web AR", "Camera", "Animation"],
    categories: ["ar"],
    summary: "A web AR app: point a phone at a drawing in the museum and an animated version plays, following the drawing in the camera view.",
    thumbnail: { src: "/assets/img/projects/cma_ar/1.webp", alt: "CMA AR App screenshot" },
    hero: { src: "/assets/img/projects/cma_ar/1.webp", alt: "CMA AR App main screen" },
    highlights: [
      "Wait while initializing app core.",
      "Uses your camera to scan any drawing that exists in the museum",
      "Once scanned, The app plays an animated version of the drawing that follows the drawing on your camera.",
    ],
    facts: [
      { label: "Type", value: "AR experience" },
      { label: "Platform", value: "Web AR" },
      { label: "Screens", value: "4" },
      { label: "Status", value: "Shipped" },
    ],
    note: "Client work. The code is not public, so there is no repo link here.",
    shots: [
      { src: "/assets/img/projects/cma_ar/1.webp", alt: "CMA AR App — Web AR-based application, Scan a drawing in the museum to see an animated version.", caption: "Web AR-based application, Scan a drawing in the museum to see an animated version." },
      { src: "/assets/img/projects/cma_ar/2.webp", alt: "CMA AR App — Wait while initializing app core.", caption: "Wait while initializing app core." },
      { src: "/assets/img/projects/cma_ar/3.webp", alt: "CMA AR App — Uses your camera to scan any drawing that exists in the museum", caption: "Uses your camera to scan any drawing that exists in the museum" },
      { src: "/assets/img/projects/cma_ar/4.webp", alt: "CMA AR App — Once scanned, The app plays an animated version of the drawing that follows the drawing on your camera.", caption: "Once scanned, The app plays an animated version of the drawing that follows the drawing on your camera." },
    ]
  },
]

export const projectCategories: { key: ProjectCategory; label: string }[] = [
  { key: 'web', label: 'Web Platforms' },
  { key: 'desktop', label: 'Desktop Apps' },
  { key: 'games', label: 'Games' },
  { key: 'ar', label: 'AR' },
  { key: 'mobile', label: 'Mobile' }
]

// The three projects the home page features, in display order.
export const featuredSlugs = ['spidercrm', 'aladham-learning', 'bnaturalia']

export const featuredProjects: Project[] = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project))

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function countByCategory(category: ProjectCategory): number {
  return projects.filter((project) => project.categories.includes(category)).length
}

// Previous and next project, wrapping around like the original pager did.
export function getProjectNeighbours(slug: string): { previous: Project; next: Project } | undefined {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return undefined
  const previous = projects[(index - 1 + projects.length) % projects.length]!
  const next = projects[(index + 1) % projects.length]!
  return { previous, next }
}


/**
 * Arabic text for a project. Every field is optional: whatever is missing falls
 * back to the English record above, and a project with no entry at all is shown
 * in English inside the Arabic site rather than being hidden.
 */
export interface ProjectTranslation {
  title?: string
  type?: string
  categoryLabel?: string
  tags?: string[]
  summary?: string
  highlights?: string[]
  facts?: ProjectFact[]
  note?: string | null
  /** Captions in the same order as `shots`. */
  shots?: string[]
  testimonial?: ProjectTestimonial
}
