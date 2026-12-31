/* ------------------------------------------------------------------
   EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.

   - Text goes between the "quotes".
   - Leave a value as "" to hide it (demo links, resume, location...).
   - Empty a list ( [] ) to hide that whole section. The menu and the
     section numbers update themselves.

   This version is made to be linked from Upwork, so it shows no email,
   phone, LinkedIn or other outside contact details. Keep it that way.
   ------------------------------------------------------------------ */
window.CONTENT = {

  // Main colours for each theme. The sun/moon button in the header switches them.
  theme: {
    dark:  { accent: "#38bdf8", accent2: "#6366f1" },
    light: { accent: "#0369a1", accent2: "#4f46e5" }
  },

  person: {
    name: "Steve Kravchenko",
    role: "Principal AI, Full-Stack & Data Engineer",
    intro: "I've been writing production code for 30 years across healthcare, insurance and industrial systems. I build data platforms, the applications that run on them, and AI features that hold up under real load.",
    photo: "",                       // e.g. "images/steve.jpg": a portrait beside the introduction. Empty = the satellite.
    // Upwork achievements, shown under the title and in the contact section
    badges: [
      { icon: "award", label: "Top Rated Plus", note: "Top 3% on Upwork" }
    ],
    github: "https://github.com/SteveKravchenko",
    upwork: "",                      // Paste the Upwork profile link here to show the button.
    resume: "",                      // e.g. "resume.pdf". Use one without contact details.
    // The tour button beside "View programs": short clips from the project videos. Delete it to hide the button.
    tour: { video: "videos/tour.mp4", poster: "images/tour-poster.webp", length: "1:28" },
    // Shown at the bottom of the page. Visits are counted with GoatCounter (index.html), which sets no cookies.
    privacy: "Visits are counted anonymously, with no cookies and no personal data."
  },

  stats: [
    { value: "30",  label: "Years shipping code" },
    { value: "12M", label: "Rows in 4 seconds" },
    { value: "$5M", label: "Saved per year" }
  ],

  // The satellite beside the introduction. Each part is one kind of work, labelled with a result,
  // in this order: left wing (data), antenna (AI), ground link (devices), right wing (apps)
  satellite: [
    { name: "Data engineering", proof: "12M rows: 13 min to 4 s" },
    { name: "AI & ML",          proof: "99%+ edge cases solved" },
    { name: "IoT & APIs",       proof: "2,500 devices, 350 req/s" },
    { name: "Full-stack apps",  proof: "Used by 4,000+ reps" }
  ],

  about: {
    title: "Mission Profile",
    subtitle: "Who I am, what I work on, and how I approach it.",
    text: [
      "Right now I'm deep in AI: language models in production systems, search that answers questions from company documents, and agents that stop and ask a person when judgment is needed.",
      "Projects rarely fail on the code. They fail on the assumptions nobody checked. So I ask the right questions early, give you an honest estimate, and keep you in the loop."
    ],
    // wide: true puts the item on its own line
    facts: [
      { icon: "cloud",       label: "Clouds",     value: "Azure, AWS, Google Cloud", wide: true },
      { icon: "factory",     label: "Sectors",    value: "Healthcare, insurance, manufacturing, logistics, finance, legal, real estate", wide: true }
    ]
  },

  skills: {
    title: "Core Domains",
    subtitle: "The disciplines and tools I work across.",
    // icon: any name from the "ui" list in js/icons.js
    items: [
      { icon: "brain",    name: "AI & Machine Learning", text: "Language models wired into real systems: document search with cited answers, forecasting and fine-tuning.", tools: ["Azure OpenAI", "LangChain", "RAG", "PyTorch", "TensorFlow", "Hugging Face", "LoRA"] },
      { icon: "bot",      name: "AI Agents & Agentic Coding", text: "Agents that use tools to finish real work, with a person approving the risky steps. MCP servers that connect models to company systems, and Claude Code with custom skills for fast, reviewed delivery.", tools: ["Claude Code", "MCP", "Claude Agent SDK", "Agent Skills", "LangGraph", "Tool calling", "Human approval", "Multi-agent"] },
      { icon: "workflow", name: "Data Engineering",      text: "Batch and streaming pipelines, warehouses and lakehouses, dimensional models and data quality checks.",                       tools: ["Databricks", "PySpark", "Snowflake", "dbt", "Azure Synapse", "SSIS"] },
      { icon: "database", name: "Databases",             text: "Schema design, stored procedures and fast queries, across relational databases and document stores.",                         tools: ["SQL", "SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Supabase", "Oracle"] },
      { icon: "server",   name: "Backend",               text: "APIs, async messaging and distributed services that stay fast under heavy load.",                                             tools: ["C#", "ASP.NET Core", "Python", "FastAPI", "Node.js", "REST APIs", "Microservices"] },
      { icon: "monitor",  name: "Frontend",              text: "Web apps, dashboards and Microsoft Teams apps, plus Windows desktop software when the job calls for it.",                     tools: ["React", "Next.js", "Angular", "JavaScript", "WPF"] },
      { icon: "cloud",    name: "Cloud",                 text: "Applications, data pipelines and AI services built and deployed across the three major clouds, with automated releases.",       tools: ["Azure", "AWS", "Google Cloud", "Azure SQL", "Azure DevOps", "CI/CD"] },
      { icon: "layers",   name: "Architecture & Launch Readiness", text: "System architecture for new products, audits of code and infrastructure already in place, and reviews before a production launch: security, performance under load, monitoring and recovery plans.", tools: ["System design", "Architecture reviews", "Code audits", "Security reviews", "Load testing", "Monitoring", "Production readiness"] }
    ]
  },

  experience: {
    title: "Mission Timeline",
    subtitle: "Where I've worked and what changed because of it.",
    // Newest first. mark = the one number to highlight (optional).
    items: [
      { dates: "Now", role: "Independent Engineer", company: "Freelance on Upwork", mark: "Top Rated Plus",
        text: "Contract work on Databricks data pipelines, a membership platform back end and a wellness app rebuilt for phones. Top Rated Plus, with 5-star feedback on recent contracts." },
      { dates: "Jul 2025 – Feb 2026", role: "Sr. Software Engineer", company: "Real Estate Business Analytics (REBA)",
        text: "Full-stack and machine learning work on a real estate analytics platform.",
        points: ["Built Python models into the core property data pipelines", "Set up the data infrastructure for model training and inference"] },
      { dates: "Feb 2022 – Mar 2025", role: "Sr. Software Engineer", company: "Medical Mutual of Ohio", mark: "13 min to 4 s",
        text: "Full-stack and data work at one of Ohio's largest health insurers.",
        points: ["Rebuilt the business-rule pipeline in C#, taking 12 million rows from 13 minutes to 4 seconds", "Added an Azure OpenAI layer that replaced fragile manual parsing of provider data", "Built ASP.NET Core applications and the ETL behind provider and claims data"] },
      { dates: "Jul 2020 – Dec 2021", role: "Sr. Software Engineer", company: "Litigation Management, Inc.",
        text: "A litigation platform in a regulated legal environment.",
        points: ["Applied machine learning to document classification and case processing", "Built and maintained high-volume case and document pipelines on SQL Server"] },
      { dates: "Jan 2020 – May 2020", role: "Sr. Software Consultant", company: "Cleveland Clinic",
        text: "React features and REST API integrations for internal clinical applications, built to HIPAA requirements." },
      { dates: "Jun 2019 – Dec 2019", role: "Sr. Web Developer", company: "University Hospitals", mark: "40% faster",
        text: "A patient discharge system for one of the region's largest hospital networks.",
        points: ["Supported 1,000+ patient encounters a day and cut processing time by 40%", "Built with Angular, Node.js and NgRx inside the AllScripts Sunrise EMR"] },
      { dates: "Nov 2016 – Apr 2019", role: "Sr. Software Engineer", company: "Lincoln Electric", mark: "350+ req/s",
        text: "Architected a global IoT platform for industrial welding machines.",
        points: ["Handled 350+ requests a second from 2,500 devices, routed to 8 destinations at once", "Built a near real-time dashboard of device health", "Wrote a stress-test harness that simulated full production load"] },
      { dates: "Jun 2015 – Aug 2016", role: "Sr. Software Engineer", company: "Summa Care", mark: "22 file types",
        text: "Compliance systems for a regional health insurer, on government deadlines.",
        points: ["Generated IRS 1095-B coverage reports across several insurance vendors", "Parsed 22 kinds of XML file into one relational schema"] },
      { dates: "Mar 2007 – May 2015", role: "Lead Application Developer", company: "Progressive Insurance", mark: "$5M saved a year",
        text: "Eight years on document systems and high-volume processing.",
        points: ["Cut document delivery from 36 hours to 5 minutes for 4,000+ service reps, saving $5M a year", "Raised document engine throughput by 250% across 126+ projects", "Halved regression test time with parallel test runs"] },
      { dates: "1998 – 2007", role: "Earlier roles", company: "Logistics, finance, manufacturing and retail",
        text: "",
        earlier: [
          { name: "Lubrizol",        dates: "2005 – 2006", text: "Global intranet and extranet application for 800+ users" },
          { name: "Ernst & Young",   dates: "2005",        text: "State tax credit calculations across 50+ US jurisdictions" },
          { name: "OfficeMax",       dates: "2004 – 2005", text: "30+ Oracle workflows for 500+ enterprise users" },
          { name: "Penske Logistics", dates: "2001 – 2004", text: "Order processing scaled to 642,000+ orders a day" },
          { name: "Chase Bank",      dates: "2000 – 2001", text: "10+ data sources combined into one live reporting application" },
          { name: "MRI",             dates: "1998 – 2000", text: "Accounting applications for purchasing, receiving and invoicing" }
        ] }
    ]
  },

  projects: {
    title: "Featured Programs",
    subtitle: "Grouped by field: full-stack and mobile products, data engineering, AI and automation, and WooCommerce.",
    // The fields. Filter buttons and the line above each project's name come from this list.
    // A field with no projects stays hidden, unless it has show: true. Then its button shows the "empty" line.
    categories: {
      fullstack: { label: "Full Stack",       icon: "layers" },
      mobile:    { label: "Mobile",           icon: "smartphone" },
      data:      { label: "Data Engineering", icon: "database" },
      ai:        { label: "AI & Automation",  icon: "brain" },
      woocommerce: { label: "WooCommerce",    icon: "shopping-cart" }
    },
    internalNote: "This is an internal company system, so there is no public version.",
    /* Each project:
       type    the field: "fullstack", "mobile", "data", "ai" or "woocommerce".
               For more than one field, a list: ["fullstack", "mobile"]. The card then shows in both filters.
       labels  short words shown after the field, such as the industry: ["Healthcare", "Microsoft"]
       internal  true = a private company system. The pop-up then says why there is no public version.
       cover   a drawing from js/covers.js
       images  real screenshots, e.g. ["images/rag-1.jpg", "images/rag-2.jpg"].
               When this has any, the first one replaces the drawing.
       phones  phone screenshots, same idea as images. They show in phone frames.
       video   a demo video (MP4), e.g. "videos/rag.mp4". It replaces the screenshots: the card shows
               poster (a still from the video) with a play sign, and the pop-up plays the video.
       length  the video's length, e.g. "1:40", shown on the card
       views   other media for one field filter, e.g. views: { mobile: { video, poster, length, text } }.
               When that filter is on, the card and its pop-up use these instead.
       wide    true = a large card across both columns

       These three add a button on the card and in the pop-up. Empty = no button.
       live    link to the live system
       demo    link to a demo
       code    link to the GitHub repo

       upwork  true = an Upwork job. The card gets an "Upwork project" label.
               A project with feedback gets the label on its own, so this is only needed before the review arrives.

       feedback   the client's Upwork review. The card shows only the "Upwork project" label; the review itself,
                  with its stars, shows when the project is opened, and in the Testimonials section:
                  { rating: 5, name: "Client name", title: "Founder, Company", date: "Dec 2026", text: "The client's words." }
                  For several paragraphs, use text: ["First paragraph.", "Second paragraph."]
                  Copy the words exactly as the client wrote them. text: "" shows only the stars.

       draft   true = hidden from visitors. To see drafts, open the site with ?drafts at the end of the address,
               e.g. index.html?drafts. They show with a dashed border and their "todo" list.
               Delete draft (and todo) when the project is real and ready to show. */
    items: [
      { type: ["fullstack", "mobile"], labels: ["Fintech"], wide: true, name: "Cashloop: Invoicing & Cash-Flow App", role: "Full-Stack & Mobile Developer", cover: "",
        video: "videos/cashloop.mp4", poster: "images/cashloop-poster.webp", length: "2:18",
        views: { mobile: { video: "videos/cashloop-mobile.mp4", poster: "images/cashloop-mobile-poster.webp", length: "1:55",
          text: "Invoicing and cash flow for freelancers and small businesses, on the web and on iPhone and Android, all on one API. Clients pay invoices online, receipts are read by OCR, and bank transactions are matched to invoices and expenses. The video follows the phone app with a demo business on my machine: a new invoice, a check recorded, a receipt read by OCR and bank lines reviewed by swiping." } },
        text: "Invoicing and cash flow for freelancers and small businesses, on the web and on iPhone and Android, all on one API. Clients pay invoices online, receipts are read by OCR, and bank transactions are matched to invoices and expenses. The video follows a demo business on my machine, from a new invoice to the client paying it, then the phone app.",
        details: ["Invoices with saved products and services, taxes, discounts and PDFs, sent with a payment link, automatic reminders and recurring billing", "Clients pay by card or US bank account, in full or in part, through Stripe Connect straight into the user's own account; refunds and disputes are tracked", "Bank feeds from Plaid or CSV statements with suggested matches and rules, and a double-entry ledger that is checked every night", "Profit and loss, receivables aging, sales tax and cash-flow reports, with exports for an accountant", "The phone app captures receipts offline, reviews bank transactions by swiping, and locks with Face ID or a fingerprint", "Several businesses per person, roles, two-factor sign-in and an audit log; runs on AWS, set up in Terraform"],
        tools: ["TypeScript", "NestJS", "Next.js", "React Native", "Expo", "PostgreSQL", "Redis", "Stripe", "Plaid", "AWS", "Terraform"], live: "", demo: "", code: "https://github.com/SteveKravchenko/cashloop", private: true },
      { type: ["mobile", "fullstack"], labels: ["Fire Safety"], wide: true, name: "TagRound: Offline Fire Extinguisher Inspections", role: "Full-Stack & Mobile Developer", cover: "",
        video: "videos/taground.mp4", poster: "images/taground-poster.webp", length: "2:33",
        text: "Software for small fire-protection companies. Technicians scan the QR tag on each extinguisher and record the inspection on their phone, even in a basement without signal. The building gets its report by itself, and anything that failed becomes a quote the customer approves online. The video follows one visit with a fictional company on my machine, from the scan to the approved work.",
        details: ["The technician app keeps the route and the units on the phone in an encrypted SQLite database; work done without signal is sent later, exactly once and in order", "Scan a tag, tap All passed and scan the next one; mark only what fails, with photos, and add, swap or move units on site", "The technician and the customer sign on the phone; after sync, a PDF report with the license number is emailed to the building", "The office keeps customers, sites and equipment, imports them from CSV, prints QR label sheets, plans visits and sees what is overdue", "Quotes come from the company's price list; the customer approves them line by line from an email link, without a password", "Each company's data is kept apart by PostgreSQL row-level security; finished inspections are never changed, only corrected beside the original", "Playwright tests drive the phone, office and portal together, and a load test syncs 500 phones at once"],
        tools: ["TypeScript", "React Native", "Expo", "SQLite", "NestJS", "PostgreSQL", "Redis", "Next.js", "Playwright"], live: "", demo: "", code: "https://github.com/SteveKravchenko/fire-inspection-platform", private: true },
      { type: "woocommerce", labels: ["Wholesale"], wide: true, name: "TradeTerms: B2B Net Terms & Invoicing for WooCommerce", role: "WordPress & WooCommerce Developer", cover: "",
        video: "videos/tradeterms.mp4", poster: "images/tradeterms-poster.webp", length: "2:37",
        text: "A WordPress plugin that lets wholesale WooCommerce stores sell on credit. Approved business buyers order now and pay in 15, 30 or 60 days. The store sees every open invoice, holds orders that go over a credit limit and records what comes in. The video follows a fictional building-supply store on my machine, from approving a trade account to recording a check.",
        details: [
          "Trade account applications: staff approve a buyer with terms and a credit limit, ask for more information or reject, and the buyer gets an email",
          "Pay by invoice in both the WooCommerce Checkout block and the classic checkout, with the due date shown before ordering and the PO number on the invoice",
          "Invoice numbers that never repeat, even when two are issued at the same moment, and PDF invoices sent with the order email",
          "Credit limits checked on the server: orders over the limit or with a long-overdue invoice wait for a manager, who must leave a note to release or reject them",
          "Payments split across invoices oldest first, part payments, credit notes for refunds and returned payments that reopen an invoice, all in an append-only ledger kept in cents",
          "A receivables dashboard with aging, days sales outstanding and largest debtors, plus follow-ups, reminders, statements and CSV exports; buyers see their balance and can pay invoices online",
          "PHPUnit unit and integration tests, including races between two real processes, and Playwright and axe tests, run in CI on four combinations of PHP, WordPress and WooCommerce"
        ],
        tools: ["WordPress", "WooCommerce", "PHP", "React", "TypeScript", "MySQL", "Playwright"], live: "", demo: "", code: "https://github.com/SteveKravchenko/b2b-net-terms-invoicing", private: true },
      { type: ["ai", "fullstack"], labels: ["Healthcare"], name: "CredVoice: Voice AI Agent for Provider Credentialing", role: "AI Engineer & Full-Stack Developer", cover: "",
        video: "videos/credvoice.mp4", poster: "images/credvoice-poster.webp", length: "1:40",
        text: "AI agents keep clinicians' credentials current for medical billing companies and multi-site practices, and a voice agent phones insurance companies to check on enrollment applications. Anything adverse waits for a person to approve. The video shows a demo practice and a simulated payer phone line.",
        details: ["The voice agent works the payer's phone menu, waits on hold without spending model time, talks to the representative and records the status, reference number, effective date and missing items", "Claude runs the conversation and reads the results; Twilio ConversationRelay carries real calls", "Checks licenses, DEA registrations, board certifications, malpractice cover and CAQH attestations against the NPPES registry, the OIG exclusion list and state boards", "LangGraph workflows are checkpointed in PostgreSQL, so a run pauses at a review gate and picks up where it stopped", "Nothing adverse is written to a record until a person approves it, and every change goes into a hash-chained audit log", "Runs fully offline with a scripted agent and a payer phone simulator; deploys to Azure Container Apps with Bicep"],
        tools: ["Python", "FastAPI", "LangGraph", "Claude", "Twilio", "PostgreSQL", "React", "TypeScript", "Azure"], live: "", demo: "", code: "https://github.com/SteveKravchenko/provider-credentialing-voice-agent", private: true },
      { type: ["ai", "fullstack"], labels: ["Logistics"], name: "Freight Status Assistant: MCP Server for Claude", role: "Full-Stack Developer & AI Engineer", cover: "",
        video: "videos/freight.mp4", poster: "images/freight-poster.webp", length: "1:33",
        text: "Answers \"where is my shipment?\" for small freight brokers from live TMS data, in three places: inside Claude and other AI assistants through a remote MCP server, in the support inbox with drafted replies, and on a branded portal for shippers. The video shows a demo brokerage on the built-in sandbox TMS.",
        details: ["A remote MCP server with six read-only tools for loads, ETAs, late loads, proof of delivery and shipment history; staff connect Claude with OAuth 2.1, and scripts use personal API tokens", "The email assistant reads the shared inbox, spots status questions, looks the loads up and drafts a reply with Claude; a person approves every reply before it is sent", "Each shipper signs in to a portal with the broker's logo and colors, sees only its own loads, downloads PODs and gets late and delivery alerts", "Shippers never see carrier names or internal notes, and every lookup, reply and download goes into the audit log", "Each broker's data is kept apart by PostgreSQL row-level security, and TMS and inbox passwords are stored encrypted", "Stripe plans with a 30-day pilot; browser tests cover sign-up, the inbox, the portal and the MCP sign-in on every pull request"],
        tools: ["TypeScript", "Node.js", "Express", "MCP", "OAuth 2.1", "Claude", "PostgreSQL", "React", "Stripe"], live: "", demo: "", code: "https://github.com/SteveKravchenko/freight-status-assistant", private: true },
      { type: "fullstack", labels: ["Logistics"], name: "Multi-Tenant Shipment Tracking Portal", role: "Full-Stack Developer & SaaS Architect", cover: "saas",
        video: "videos/shipment-portal.mp4", poster: "images/tenant-poster.webp", length: "1:49",
        text: "One codebase, one database and one deployment that give every customer of a freight broker its own branded tracking portal at its own subdomain, plus an admin dashboard for staff. The video sets up a new customer from start to finish, on demo data.",
        details: ["Each customer gets its own subdomain, logo, colors and time zone, with a readable-contrast check", "Customer data is kept apart twice: in the code and by PostgreSQL row-level security", "Staff sign in with Google to manage accounts, users, alert emails and a full change history", "AWS infrastructure in Terraform, with browser tests run against the full stack on every push"],
        tools: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "AWS", "Terraform"], live: "", demo: "", code: "https://github.com/SteveKravchenko/multi-tenant-shipment-tracking-portal", private: true },
      { type: "fullstack", labels: ["Payments"], name: "Voyage for Good: Membership & Sweepstakes Platform", role: "Back-End Developer", cover: "membership",
        video: "videos/voyage.mp4", poster: "images/voyage-poster.webp", length: "1:35",
        text: "I built the back end for a travel membership platform, where members pay monthly or yearly, support a nonprofit and earn entries into quarterly prize drawings. The video shows the live site, then the back end running on my machine with fictional members.",
        details: ["Works behind a Framer front end made by the client's designer", "Recurring billing with secure customer profiles and payment webhooks", "Entry rules for each membership tier, with a full audit trail", "Clean entry exports for the independent sweepstakes administrator"],
        tools: ["React", "Node.js", "Supabase", "Authorize.Net", "REST APIs", "Webhooks", "Framer", "Klaviyo"], live: "", demo: "", code: "https://github.com/SteveKravchenko/sweepstakes-membership-backend",
        feedback: { rating: 5, name: "Elena Garcia", title: "Founder, Voyage for Good", date: "", text: [
            "Steve built the entire backend for our online platform across multiple milestones, and the work was excellent from start to finish. He is the most organized person I have ever worked with. I consider myself organized, but he is on another level!",
            "Every milestone began with a clear written list of what would be delivered and which decisions were mine to make, so I always knew what to expect. He answered every question fully and gave his honest opinion and a recommendation when I needed help deciding, instead of leaving me to guess. He explained technical points in plain English, which mattered a great deal because I am not a technical person.",
            "I would gladly hire Steve again and recommend him without hesitation."
          ] } },
      { type: ["fullstack", "mobile"], labels: ["Health & Wellness"], wide: true, name: "NeuroTransform Pro: Wellness Mobile App", role: "Mobile App Developer", cover: "",
        video: "videos/neurotransform.mp4", poster: "images/neuro-poster.webp", length: "1:17",
        text: "A wellness app that puts 17 tools in one place, from guided meditation and CBT worksheets to a weekly planner. On phones its text was cut off, so I went into the code, rebuilt the layout for mobile and took it live within a week.",
        details: ["Rebuilt the entire layout for phones in React and TypeScript", "Added a working mobile menu that reaches all 17 tools", "Delivered a live web app the client could test on their own phone"],
        tools: ["React", "TypeScript", "Supabase", "Tailwind CSS", "Vite"], live: "https://meditate-calm-growth-1.deploypad.app/", demo: "", code: "https://github.com/SteveKravchenko/NeuroTransform-Pro",
        feedback: { rating: 5, name: "Gregory Brunner", title: "", date: "", text: [
            "I could not have asked for a more comprehensive, time honored partnership in this endeavor.",
            "Steve delivered exactly what I needed with exceptional speed and precision. I hired him to fix critical mobile responsiveness issues in my meditation and personal growth app, and he diagnosed the root cause immediately from screenshots alone. Within one week, he rebuilt the entire layout for mobile devices, eliminated all cut-off text, implemented a functional navigation menu, and delivered a fully working web app that I could test on my phone.",
            "Communication was clear and direct throughout. Steve stayed available, provided regular updates, and when he said the work was done, it was actually done—no back-and-forth debugging or excuses. He understood the vision for the app and executed the foundation work that allows us to move forward with more advanced feature integration.",
            "This was Phase 1 of what will be an ongoing project. Steve has already expressed interest in continuing to Phase 2 (AI integration, enhanced features), and I'm confident moving forward with him based on this experience. If you need a developer who listens, executes efficiently, and communicates like a professional, Steve is your guy. Highly recommended."
          ] } },
      { type: "fullstack", labels: ["Microsoft"], name: "Equipment Requests for Microsoft Teams", role: "Full-Stack Developer", cover: "teams",
        video: "videos/equipment.mp4", poster: "images/equipment-poster.webp", length: "2:14",
        text: "Employees at a consulting company request laptops, monitors and software inside Teams, and admins approve them in a secure web portal. The repo runs with made-up staff and six months of demo requests; the video runs it on my machine, with the Teams tabs shown in a browser.",
        details: ["Staff pick from the catalog inside Teams and see the cost and the approval path before they submit", "Each request moves through manager approval, IT review and fulfillment, with an SLA on every step", "Live updates in the tab, and Teams activity-feed alerts through Microsoft Graph", "Admins manage fiscal-year department budgets, inventory and reports with CSV exports, and every change is in an audit log", "Teams single sign-on with Microsoft Entra ID roles; the Azure setup is Bicep, deployed by GitHub Actions", "Replaced a process run on email and spreadsheets"],
        tools: ["C#", "ASP.NET Core", "SignalR", "React", "TypeScript", "Azure SQL", "Microsoft Teams", "Microsoft Entra ID", "Azure"], live: "", demo: "", code: "https://github.com/SteveKravchenko/equiprequest-teams-app", private: true },
      { type: "fullstack", labels: ["Healthcare", "Microsoft"], name: "Narrative Report Generator", role: "Full-Stack Desktop Developer", cover: "report",
        video: "videos/narrative.mp4", poster: "images/narrative-poster.webp", length: "1:32",
        text: "A Windows app that helps psychologists write evaluation reports for veterans' disability claims. The evaluator fills in 20 clinical forms, and the app writes the full report in clinical prose as Word and PDF. The video runs the app on my machine with a fictional case.",
        details: ["20 forms, from military and medical history to the symptom checklist and medical opinion, all built from one form catalog on the server", "Writes sentences, not form dumps: pronouns follow the Veteran's gender, denied histories read as denials, and empty forms are skipped", "Word and PDF come from one report model, so both always say the same thing", "Report creation cut from hours to minutes", "One self-contained Windows download that runs on SQLite, or on a shared MySQL database", "148 Python and .NET tests share the same fixtures, so a form change that breaks the app fails the build"],
        tools: ["C#", ".NET", "WPF", "Python", "FastAPI", "MySQL", "DOCX & PDF"], live: "", demo: "", code: "https://github.com/SteveKravchenko/narrative-report-generator", private: true },
      { type: "data", internal: true, labels: ["Healthcare", "Microsoft"], name: "AI-Augmented ETL for Provider Data", role: "AI Engineer & Data Pipeline Architect", cover: "etl",
        images: ["images/etl-architecture.webp", "images/etl-record.webp"],
        text: "Processes 12 million provider records per cycle for a health insurance carrier. Azure OpenAI cleans up inconsistent formats, then a parallel C# engine applies the business rules.",
        details: ["Code fixes the formats it knows; Azure OpenAI sees only the edge cases, and repeated values come from a cache", "Over 99% of edge cases resolved automatically, each with a confidence score; the rest wait for a data steward", "Business rules run in parallel in C#, cutting rule processing from 13 minutes to 4 seconds", "Loads into Azure Synapse, with every change logged for audit"],
        tools: ["Azure OpenAI", "Python", "C#", "SQL Server", "Azure Data Factory", "Azure Synapse"], demo: "", code: "" },
      { type: "data", labels: ["Marketing"], name: "Databricks Campaign Data Operations", role: "Senior Data Engineer", cover: "campaign",
        images: ["images/campaign-stack.webp", "images/campaign-architecture.webp", "images/campaign-verification.webp"],
        text: "Data engineering behind large marketing campaigns: person-level data, audience rules and the production files that go out the door.",
        details: ["Audience, eligibility, suppression and deduplication logic", "Quality checks and reconciliation before each release", "Business rules traced from complex Excel workbooks into SQL and Python"],
        tools: ["Databricks", "PySpark", "SQL", "Python", "Snowflake"], live: "", demo: "", code: "",
        feedback: { rating: 5, name: "Michael Meadows", title: "Managing Partner, Limetree", date: "", text: [
            "Steve brings extensive experience and practical knowledge in data management and list building. He understands the complexities of working with different data sources, building targeted lists, and managing the details required to produce accurate outputs.",
            "Based on this project, Steve is particularly well suited for organizations looking for an experienced resource to either build out a process and/or execute list builds against defined requirements, including audience selection, exclusions, and data preparation. He knows his craft, and I believe he'd be a valuable resource for anyone needing that expertise. I'd be comfortable recommending him for that type of work."
          ] } },
      { type: "data", labels: ["Healthcare", "Microsoft"], name: "EMR Integration & Clinical Notes", role: "Integration Architect & Backend Developer", cover: "emr",
        images: ["images/emr-final-note.webp", "images/emr-note-template.webp"],
        text: "Automates clinical notes for a urology practice with 120 workstations across 300 miles. An AI-drafted chart and live patient records merge into one finished Word note, so nothing is copied by hand. The repo is a smaller working version that runs on made-up patients.",
        details: ["Checks each chart XML from the ambient listening platform against a schema, then stages it in SQL", "Merges the chart with vitals, demographics, medications and allergies from the live EMR into the practice's note template", "Bad files go to quarantine with a line-by-line report, and nothing merges if the record number or birth date doesn't match", "Finished notes are fixed documents, and logs keep only IDs and counts, never patient details", "100 .NET and Python tests and a full end-to-end demo run on every pull request"],
        tools: ["C#", ".NET", "ASP.NET Core", "SQL Express", "XML & XSD", "OpenXML", "VBA", "Python"], live: "", demo: "", code: "https://github.com/SteveKravchenko/emr-xml-integration", private: true },
      { type: "ai", labels: ["Retail", "Microsoft"], name: "AI Retail Sales Forecasting", role: "Full-Stack Developer & ML Engineer", cover: "forecast",
        video: "videos/forecasting.mp4", poster: "images/forecasting-poster.webp", length: "2:17",
        text: "A Windows app that turns past sales into 3, 6 and 12-month forecasts, so retail buyers can plan their inventory. GPT cleans up the sales data first, using a built-in model, gpt-oss or OpenAI's latest. The video runs it on my machine on the repo's demo sales file, with the built-in GPT-2.",
        details: ["Reads messy sales exports and finds the right columns, even under unusual names", "GPT cleans up category names and turns store notes into promotion and disruption signals", "Choice of GPT in Settings: built-in GPT-2 that works offline, gpt-oss on the buyer's own PC, or the latest OpenAI models. If the chosen one can't be reached, GPT-2 takes over", "Tests Prophet on recent months in several setups and keeps the most accurate", "One-click installer, light and dark themes, and export to Excel, CSV, PNG and PDF"],
        tools: ["C#", "WPF", "Python", "FastAPI", "Prophet", "OpenAI API", "gpt-oss", "MySQL"], live: "", demo: "", code: "https://github.com/SteveKravchenko/AI-Retail-Sales-Forecasting-Desktop-Application" },
      { type: "ai", labels: ["Healthcare"], name: "Enterprise RAG Knowledge Base", role: "AI Engineer & Full-Stack Developer", cover: "rag",
        video: "videos/rag.mp4", poster: "images/rag-poster.webp", length: "1:07",
        text: "Healthcare staff ask questions in plain English and get answers from provider, credentialing, claims and compliance documents, with every statement citing the file and page it came from. The repo is a smaller working version that runs on made-up documents; the video shows it in offline mode.",
        details: ["Lookups that took hours now take seconds", "Azure OpenAI answers only from the retrieved passages, cites every statement, and says so when the documents don't hold the answer", "PDFs, spreadsheets and Word files keep their page, sheet rows or section, so each citation points to an exact place", "pgvector searches one knowledge base at a time, and every question is logged for audit with its sources, timing and tokens", "Runs offline, without Azure or a database, for demos and tests; CI builds the Docker stack and asks it a real question on every pull request"],
        tools: ["Azure OpenAI", "RAG", "Python", "FastAPI", "PostgreSQL", "pgvector", "Next.js", "Docker"], demo: "", code: "https://github.com/SteveKravchenko/healthcare-rag-knowledge-base", private: true }
    ]
  },

  /* Upwork reviews come from each project's "feedback" above, so you only write them once.
     LinkedIn recommendations go here, copied word for word.
     photo: a square picture of the person. Empty = first initial.
     screenshot: a picture of the original. When set, the card gets a "View original" button. */
  testimonials: {
    title: "Mission Log",
    subtitle: "Words from people I have worked with.",
    sources: {
      upwork:   { label: "Upwork",   heading: "Client feedback on Upwork" },
      linkedin: { label: "LinkedIn", heading: "Recommendations on LinkedIn" }
    },
    // The order of the Upwork reviews (they are written on their projects). Names must match the reviews.
    // A review not listed here comes after these.
    upworkOrder: ["Elena Garcia", "Michael Meadows", "Gregory Brunner"],
    items: [
      { source: "linkedin", date: "Jun 2026", name: "Kal Aras", title: "Senior IT Business Leader", photo: "images/reviewer-kal-aras.png", screenshot: "images/linkedin-kal-aras.png",
        text: "I had the pleasure of working with Steve during our time at Penske Logistics. Steve consistently approached challenges with a structured, thoughtful mindset and was known for producing reliable, well-designed software that addressed real business needs. He is a collaborative teammate who willingly shares knowledge, communicates effectively, and remains focused on achieving successful outcomes. His dedication to quality and continuous improvement made him a valued member of the technology organization." },
      { source: "linkedin", date: "Jan 2015", name: "Patrick Renier", title: "Director, Talent Solutions at MCPC", photo: "images/reviewer-patrick-renier.png", screenshot: "images/linkedin-patrick-renier.png",
        text: "I have worked with Steve for a few years now and appreciate his hard work, deep technical expertise and commitment to his customer. Steve is a true example of the type of employee Cynergies wants, the best and brightest. Thanks Steve for all you do." },
      { source: "linkedin", date: "Mar 2009", name: "Roman Khmaladze", title: "Principal Enterprise & Solution Architect", photo: "images/reviewer-roman-khmaladze.png", screenshot: "images/linkedin-roman-khmaladze.png",
        text: "I know Mr. Kravchenko for many years. He has excellent written and verbal communication skills, is extremely organized, can work independently and is able to follow through to ensure that the job gets done right. Mr. Kravchenko has deep knowledge of latest technologies available from Microsoft, like .NET framework and advance SQL skills. Mr. Kravchenko would be an asset to any employer and I recommend him for any endeavor he chooses to pursue." },
      { source: "linkedin", date: "Jul 2008", name: "Dmitriy Khmaladze", title: "Senior Full Stack Architect", photo: "images/reviewer-dmitriy-khmaladze.png", screenshot: "images/linkedin-dmitriy-khmaladze.png",
        text: "Mr. Kravchenko helped our team to cut QA time in half - we were working on mission critical 837 medical billing project and Steve invented automated unit-testing solution just for our billing program. Helped a ton! Thanks Steve!" }
    ]
  },

  contact: {
    title: "Open Comms",
    subtitle: "Open to new projects and long-term work.",
    heading: "Message me on Upwork",
    note: "It keeps our conversation, files and contract in one place.",
    cards: [
      { title: "Helpful to include", items: ["What you're building and who will use it", "What you have today, even if it's messy", "When you need it working"] },
      { title: "What you can expect", items: ["The right questions, early", "An honest estimate", "Regular updates, so you never have to chase me"] }
    ]
  }
};
