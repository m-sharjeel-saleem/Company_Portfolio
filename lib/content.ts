export const site = {
  name: "Sharjeel Saleem",
  role: "Forward deployed AI engineer",
  tagline: "Forward Deployed AI Engineer · Claude Certified",
  linkedin: "https://www.linkedin.com/in/msharjeelsaleem/",
  credly: "https://www.credly.com/badges/cda40ef1-8a06-4e10-b01a-b61c5cc83201",
  github: "https://github.com/m-sharjeel-saleem",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sharry00010@gmail.com",
  booking: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  /** WhatsApp number in international format, digits only after the +. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+923233173213",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  countries: ["Australia", "the Netherlands", "Singapore", "Sri Lanka", "the UAE", "Pakistan"],
};

/** wa.me link with a short pre-filled first message. */
export function whatsappLink(text = "Hi Sharjeel, I found your site. I’d like to talk about automating part of my business.") {
  const n = site.whatsapp.replace(/[^0-9]/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : "";
}


export type Media =
  | { type: "web"; shots: { src: string; label: string; url: string; alt: string }[]; caption?: string }
  | { type: "app"; screens: string[]; pair: [number, number] }
  | { type: "flow"; steps: [string, string][]; caption: string };

export type Project = {
  slug: string;
  name: string;
  place: string;
  kind: string;
  logo?: string;
  logoSize?: [number, number];
  color: string;
  note: string;
  lead: string;
  numbers: [string, string][];
  before: string;
  did: string;
  after: string;
  built: [string, string][];
  tools: string[];
  url: string;
  urlLabel: string;
  /** Second store or site link, when there is one. */
  url2?: string;
  url2Label?: string;
  /** What I did and what others did, for team projects. */
  role?: string;
  /** Page title and description for search results. */
  seo: { title: string; description: string };
  media: Media;
};

export const projects: Project[] = [
  {
    slug: "zap-it-pest-control",
    name: "Zap It Pest Control",
    place: "Melbourne, Australia",
    kind: "Website, tracking and reporting",
    logo: "/logos/logo-zapit.png",
    logoSize: [338, 120],
    color: "#1D3A2B",
    note: "calls tracked back to the ad",
    lead: "A website that ranks, and reports that show where every lead comes from.",
    numbers: [["133", "pages built"], ["350+", "old links moved, rankings kept"], ["0", "errors at launch"]],
    before: "They wanted more calls from Google, and had no clear picture of which pages and ads were producing them.",
    did: "Rebuilt the site, moved every old link across, set up tracking on calls, forms and ads, and built one report.",
    after: "The owner opens one report and sees where every lead came from. Delivered within a fixed 45 hours.",
    built: [
      ["Website", "133 pages in Next.js on Cloudflare Pages."],
      ["Redirects", "350+ old links pointed to the right new pages, so Google rankings carried over."],
      ["Tracking", "Google Analytics, Google Ads conversions, Meta, Clarity, call tracking and lead forms, in Tag Manager."],
      ["Reporting", "A BigQuery warehouse in Australia behind a six-page Looker Studio report the client owns."],
      ["Handover", "Written guides for their own technical lead."],
    ],
    tools: ["Next.js", "Cloudflare Pages", "Google Tag Manager", "GA4", "BigQuery", "Looker Studio"],
    url: "https://zapitpestmelbourne.com.au/",
    urlLabel: "Visit the live site",
    seo: { title: "Zap It Pest Control: Website and Lead Tracking", description: "How a Melbourne pest control company got a 133-page website and one report that shows which page or ad every call came from." },
    media: { type: "web", shots: [{ src: "/work/zapit.webp", label: "Homepage", url: "zapitpestmelbourne.com.au", alt: "Zap It Pest Control homepage" }] },
  },
  {
    slug: "climate-master",
    name: "Climate Master",
    place: "Canberra, Australia",
    kind: "Sales dashboard",
    logo: "/logos/logo-climate.png",
    logoSize: [315, 120],
    color: "#0F2152",
    note: "found rebates never invoiced",
    lead: "Every sale, lead and rebate in one dashboard, instead of an Excel job book.",
    numbers: [["Hourly", "refresh from ServiceM8 and Xero"], ["4", "access levels"], ["0", "changes to their source data"]],
    before: "Sales and rebate figures were kept by hand in an Excel job book, so nobody had a live view of what was selling or what was owed.",
    did: "Connected ServiceM8 and Xero read-only, and built a private dashboard with access levels and an activity log.",
    after: "Live sales, conversion and lead-source numbers. Bringing the old job book across found rebate claims that had never been invoiced.",
    built: [
      ["Data sync", "Reads ServiceM8 and Xero every hour. Read-only, so it can never change their records."],
      ["Dashboard", "Revenue, conversion by product and lead source, job margins, overdue payments and unclaimed rebates."],
      ["Access", "Four access levels, and every action is logged."],
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "Vercel", "ServiceM8 API", "Xero API"],
    url: "https://www.climatemaster.com.au/",
    urlLabel: "Visit their website",
    seo: { title: "Climate Master: ServiceM8 and Xero Dashboard", description: "A private sales dashboard for a Canberra company. It reads ServiceM8 and Xero every hour and replaced an Excel job book." },
    media: {
      type: "web",
      shots: [{ src: "/work/climate-wide.webp", label: "Sign-in", url: "Climate Master sales dashboard (private)", alt: "Climate Master dashboard sign-in screen" }],
      caption: "Private dashboard, so only the sign-in is shown.",
    },
  },
  {
    slug: "yale-migration",
    name: "Yale Migration",
    place: "Brisbane, Australia",
    kind: "Website and deadline tracking",
    logo: "/logos/logo-yale.png",
    logoSize: [683, 120],
    color: "#8F231C",
    note: "every deadline checked twice",
    lead: "A website that brings in enquiries, and a back office that checks every legal deadline twice.",
    numbers: [["48 h", "to the first working version"], ["3", "mailboxes watched"], ["2", "independent checks per deadline"]],
    before: "Enquiries and Department letters were spread across three mailboxes, and legal deadlines were worked out by hand.",
    did: "Built the website, a client database, and a letter tracker that reads each letter and works out its deadline two ways.",
    after: "The team starts each day with one list of what’s due. If the two deadline checks disagree, it stops and asks a person.",
    built: [
      ["Website", "Public site with a free visa assessment form and an EOI points calculator."],
      ["Letter tracker", "Watches three mailboxes. Claude reads each letter and pulls out dates and actions."],
      ["Deadline check", "A second, independent calculation checks every deadline."],
      ["Daily list", "What needs action today. A registered migration agent makes every decision."],
    ],
    tools: ["Claude", "Make", "Google Sheets", "Apps Script", "Microsoft 365"],
    url: "https://yalemigration.com.au/",
    urlLabel: "Visit the live site",
    seo: { title: "Yale Migration: AI Letter and Deadline Tracker", description: "A Brisbane migration agency’s website, plus a system where Claude reads each letter and every legal deadline is checked twice." },
    media: {
      type: "web",
      shots: [
        { src: "/work/yale.webp", label: "Home", url: "yalemigration.com.au", alt: "Yale Migration homepage" },
        { src: "/work/yale-services.webp", label: "Services", url: "yalemigration.com.au", alt: "Yale Migration services page" },
      ],
    },
  },
  {
    slug: "hilltop-caring",
    name: "Hilltop Caring",
    place: "Brisbane, Australia",
    kind: "Document automation",
    logo: "/logos/logo-hilltop.png",
    logoSize: [138, 120],
    color: "#33305E",
    note: "reports file themselves",
    lead: "Incident reports and staff documents that file themselves.",
    numbers: [["2", "automations in production"], ["Auto", "filing to SharePoint"], ["Alerts", "on any failure"]],
    before: "Incident reports and staff documents arrived by email, and someone had to sort and file each one by hand.",
    did: "Built two automations that read the shared mailbox, classify each document and file it, with alerts on failure.",
    after: "Documents land in the right SharePoint folder with a row in the register. Anything unreadable waits for a person.",
    built: [
      ["Mailbox watch", "Checks a shared Microsoft 365 mailbox and remembers where it stopped."],
      ["Reading", "Claude works out what each document is and pulls out the details."],
      ["Filing", "Right SharePoint folder, plus a row in the Excel register."],
      ["Safety", "Unreadable items are held, and failures send an alert. Handed over into the company’s own GitHub."],
    ],
    tools: ["TypeScript", "Microsoft Graph", "SharePoint", "Claude", "GitHub Actions"],
    url: "https://www.hilltopcaring.com.au/",
    urlLabel: "Visit their website",
    seo: { title: "Hilltop Caring: AI Document Filing in SharePoint", description: "Two automations that read a shared Microsoft 365 mailbox, sort care documents with Claude and file them in SharePoint." },
    media: {
      type: "flow",
      steps: [
        ["An email arrives", "A report or document lands in the shared mailbox."],
        ["It is read", "Its type and key details are pulled out."],
        ["It is filed", "Right SharePoint folder, new row in the register."],
        ["A person handles the odd ones", "Anything unreadable is held and flagged."],
      ],
      caption: "Care records are private, so this shows the flow rather than a screen.",
    },
  },
  {
    slug: "creatorflow",
    name: "CreatorFlow",
    place: "Australia",
    kind: "Marketplace platform",
    logo: "/logos/logo-creatorflow.png",
    logoSize: [843, 120],
    color: "#103328",
    note: "brief to payout in one place",
    lead: "A marketplace where brands order videos and creators get paid.",
    numbers: [["4,000+", "videos delivered on the platform"], ["1,300+", "creators in the network"], ["Stripe", "payments and payouts"]],
    before: "Brands needed an easy way to order video content, and creators needed a reliable way to find work and get paid.",
    did: "Full-stack developer on the live platform: the website, the admin tools and the creator app.",
    after: "One platform covers the whole job: brief, applications, delivery, review and payout.",
    built: [
      ["My role", "Full-stack developer on the live platform."],
      ["Front end", "The website, admin tools and the creator mobile app."],
      ["Behind it", "Payments, video uploads, email and notifications, security, database changes and releases."],
    ],
    tools: ["Next.js", "TypeScript", "React Native", "Supabase", "Stripe"],
    url: "https://creatorflow.com.au/",
    urlLabel: "Visit the live site",
    seo: { title: "CreatorFlow: Marketplace Web and Mobile Platform", description: "Full-stack work on a live Australian marketplace where brands order videos and creators get paid through Stripe." },
    media: { type: "web", shots: [{ src: "/work/cf-hero.webp", label: "Home", url: "creatorflow.com.au", alt: "CreatorFlow homepage" }] },
  },
  {
    slug: "huzon",
    name: "Huzon",
    place: "Multan, Pakistan",
    kind: "Online phone shop",
    logo: "/logos/logo-huzon.png",
    logoSize: [403, 120],
    color: "#43238C",
    note: "the exact phone you get",
    lead: "A used-phone shop buyers can trust before they pay.",
    numbers: [["Own", "photos of every handset"], ["IMEI", "checked against the PTA"], ["24 h", "hold while you pay"]],
    before: "Buying a used phone online meant trusting stock photos and vague descriptions.",
    did: "Built a mobile-first shop where each phone has its own photos, checks and grade.",
    after: "Buyers see the exact phone they get, then pay by bank transfer with a 24-hour hold.",
    built: [
      ["Listings", "Each phone has its own photos."],
      ["Checks", "IMEI checked against the PTA, battery tested and graded."],
      ["Buying", "Bank transfer with a 24-hour hold, and WhatsApp for questions."],
    ],
    tools: ["Mobile-first website", "Catalogue", "WhatsApp"],
    url: "https://huzon.pk/",
    urlLabel: "Visit the live site",
    seo: { title: "Huzon: Online Used-Phone Shop", description: "A mobile-first phone shop where every handset has its own photos, an IMEI check and a 24-hour hold while you pay." },
    media: { type: "web", shots: [{ src: "/work/huzon.webp", label: "Home", url: "huzon.pk", alt: "Huzon homepage" }] },
  },
  {
    slug: "lulu",
    name: "Lulu",
    place: "Netherlands",
    kind: "Club chat app, Android",
    logo: "/logos/logo-lulu.png",
    logoSize: [77, 120],
    color: "#223C9A",
    note: "one place for the whole club",
    lead: "One place for a hockey club to talk.",
    numbers: [["Chat", "channels, DMs and threads"], ["2", "languages"], ["3", "ways to sign in"]],
    before: "Club communication was scattered across group chats and email.",
    did: "Built the Android app: channels, direct messages, threads, photos and video.",
    after: "Live on Google Play and the App Store in Dutch and English, with sign-in by Apple, Google or email.",
    built: [
      ["Sign-in", "Apple, Google or email."],
      ["Channels", "For teams, committees and the board, plus direct messages."],
      ["Threads and media", "Replies stay with their message. Photos and video in the chat."],
    ],
    tools: ["Android", "Kotlin", "Push notifications"],
    role: "Main Android developer. A colleague at Sideline built the iPhone version, and we kept both apps in step.",
    url: "https://play.google.com/store/apps/details?id=nl.lisa.lulu.app",
    urlLabel: "See it on Google Play",
    url2: "https://apps.apple.com/nl/app/lulu-lisa/id6748387211",
    url2Label: "App Store",
    seo: { title: "Lulu: Android Chat App for Dutch Hockey Clubs", description: "The Android app for Lulu, where Dutch hockey clubs talk in channels, direct messages and threads. In Dutch and English." },
    media: { type: "app", screens: ["/work/lisa-1.webp", "/work/lisa-2.webp", "/work/lisa-3.webp", "/work/lisa-4.webp", "/work/lisa-5.webp"], pair: [2, 3] },
  },
  {
    slug: "hockeyfood",
    name: "HockeyFood",
    place: "Netherlands",
    kind: "Coaching app, Android",
    color: "#2C1D52",
    note: "training matched to your role",
    lead: "A coaching library that knows who you are.",
    numbers: [["600+", "skill videos"], ["300+", "articles"], ["AI", "coaching chatbot"]],
    before: "Coaches had their exercises, videos and articles spread across folders and sites.",
    did: "Built the Android app: a personal timeline, a searchable library of exercises and courses, and a chatbot.",
    after: "Training matched to each coach’s role and age group, live on Google Play and the App Store.",
    built: [
      ["Timeline", "Recommended training by role and age group."],
      ["Library", "Exercises, skills, videos, articles, e-books and courses, with search."],
      ["Chatbot", "Quick answers to coaching questions. Sign-in with a club account."],
    ],
    tools: ["Android", "Kotlin", "AI chatbot"],
    role: "Main Android developer. A colleague at Sideline built the iPhone version, and we kept both apps in step.",
    url: "https://play.google.com/store/apps/details?id=com.sideline.hockeyfood",
    urlLabel: "See it on Google Play",
    url2: "https://apps.apple.com/nl/app/hockeyfood/id6751440772",
    url2Label: "App Store",
    seo: { title: "HockeyFood: Android Coaching App with AI Chatbot", description: "The Android app for HockeyFood, a Dutch coaching platform with 600+ skill videos, training by role and an AI chatbot." },
    media: { type: "app", screens: ["/work/hf-1.webp", "/work/hf-2.webp", "/work/hf-3.webp", "/work/hf-4.webp"], pair: [0, 1] },
  },
  {
    slug: "house-of-tennis",
    name: "House of Tennis",
    place: "Netherlands",
    kind: "Lesson app for teachers, Android",
    logo: "/logos/logo-tennis.png",
    logoSize: [220, 120],
    color: "#1B3FB8",
    note: "attendance in one tap",
    lead: "Lessons and attendance, one tap away.",
    numbers: [["1 tap", "attendance"], ["Day", "view of every lesson"], ["2", "languages"]],
    before: "Tennis teachers needed their day’s lessons at hand and a quick way to record who turned up.",
    did: "Built the Android app: a day view of lessons, one-tap attendance with absence reasons, and one-tap lesson planning.",
    after: "Live on Google Play and the App Store in English and Dutch.",
    built: [
      ["Today", "Lessons with group, level and number of students."],
      ["Attendance", "One tap, with absence reasons."],
      ["Planning", "A new lesson in one tap."],
    ],
    tools: ["Android", "Kotlin", "Scheduling"],
    role: "Main Android developer. A colleague at Sideline built the iPhone version, and we kept both apps in step.",
    url: "https://play.google.com/store/apps/details?id=nl.houseoftennis.app",
    urlLabel: "See it on Google Play",
    url2: "https://apps.apple.com/nl/app/house-of-tennis/id6743434920",
    url2Label: "App Store",
    seo: { title: "House of Tennis: Android App for Tennis Teachers", description: "The Android app Dutch tennis teachers use to see the day’s lessons and record attendance in one tap. In Dutch and English." },
    media: { type: "app", screens: ["/work/ht-1.webp", "/work/ht-2.webp", "/work/ht-3.webp"], pair: [1, 2] },
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const impact = [
  { value: 600, suffix: "+", label: "skill videos in", who: "HockeyFood", tail: ", a platform for more than 150 hockey clubs" },
  { value: 4000, suffix: "+", label: "videos delivered on", who: "CreatorFlow", tail: ", with 1,300+ creators" },
  { value: 350, suffix: "+", label: "old links moved for", who: "Zap It Pest Control", tail: ", with Google rankings kept" },
  { value: 48, suffix: " h", label: "to the first working version for", who: "Yale Migration", tail: "" },
];

export type Service = {
  title: string;
  tagline: string;
  description: string;
  flow: [string, string][];
  goodFor: string;
  get: string[];
  tools: string[];
  proof: string[];
};

export const services: Service[] = [
  {
    title: "AI agents and agentic workflows",
    tagline: "AI that does multi-step work for you",
    description: "An agent reads what comes in, decides the next step, uses your tools to do it, and hands over to a person when it isn’t sure. Built on Claude, with limits on what it can touch.",
    flow: [["Request in", "email, form or call"], ["Claude decides", "what it is, what’s next"], ["Uses your tools", "CRM, files, calendar"], ["Person approves", "anything that matters"]],
    goodFor: "Teams buried in requests, documents and follow-ups.",
    get: ["An agent built on Claude with tool use", "Connected to your email, documents, CRM or job software", "Guardrails, approval steps and a log of every action", "Tested on your real examples before it goes live"],
    tools: ["Claude", "Tool use", "MCP", "Python", "TypeScript"],
    proof: ["hilltop-caring", "yale-migration"],
  },
  {
    title: "Business automation",
    tagline: "Stop doing the same admin by hand",
    description: "The repetitive work between your systems, handled automatically: emails sorted, documents filed, records copied, reminders sent, deadlines tracked.",
    flow: [["Trigger", "form, email or schedule"], ["Rules and AI", "sort, check, enrich"], ["Systems updated", "CRM, sheets, accounts"], ["Alert on failure", "nothing fails quietly"]],
    goodFor: "Anyone copying data between tools by hand.",
    get: ["A map of how the work flows today", "The automation, built in your own accounts", "AI reading of emails, letters and documents where it helps", "Alerts if anything fails, and written guides"],
    tools: ["n8n", "Make", "Zapier", "Apps Script", "GitHub Actions"],
    proof: ["hilltop-caring", "yale-migration"],
  },
  {
    title: "AI assistants on your own knowledge",
    tagline: "Answers from your documents, not the internet",
    description: "A chat assistant that answers questions from your own manuals, policies or training material, for your team or your customers.",
    flow: [["Your documents", "manuals, policies, FAQs"], ["Indexed", "kept up to date"], ["Question asked", "by staff or customers"], ["Answer with sources", "or a hand-off"]],
    goodFor: "Teams answering the same questions every day.",
    get: ["Your documents loaded and kept up to date", "An assistant that shows where its answer came from", "Limits on what it will and won’t answer", "Built into your site, app or internal tools"],
    tools: ["Claude", "RAG", "Vector search", "Supabase"],
    proof: ["hockeyfood"],
  },
  {
    title: "Dashboards and reporting",
    tagline: "Know your numbers without a spreadsheet",
    description: "Your sales, leads and cash in one place, pulled automatically from the software you already use and refreshed every hour.",
    flow: [["Your systems", "ServiceM8, Xero, Ads"], ["Synced hourly", "read-only"], ["Checked", "against the source"], ["One dashboard", "by role"]],
    goodFor: "Owners still running the business from spreadsheets.",
    get: ["Connections to systems like ServiceM8, Xero and Google Ads", "A private dashboard, refreshed automatically", "Access levels, so people see only what they should", "Figures checked against the source"],
    tools: ["Next.js", "Supabase", "BigQuery", "Looker Studio"],
    proof: ["climate-master", "zap-it-pest-control"],
  },
  {
    title: "Websites, tracking and GTM",
    tagline: "A website that brings in work, with proof",
    description: "A fast site built to rank on Google, with every call, form and ad tracked, so you know which ones pay for themselves.",
    flow: [["Visitor", "from Google or ads"], ["Fast page", "built to rank"], ["Call or form", "the enquiry"], ["Tracked", "to the exact source"]],
    goodFor: "Businesses that rely on calls and enquiries.",
    get: ["A fast website built to rank", "Old links moved safely, so rankings carry over", "Tag Manager, Analytics, Ads conversions, Meta and call tracking", "A report you can read without a developer"],
    tools: ["Next.js", "Cloudflare", "Google Tag Manager", "GA4", "Looker Studio"],
    proof: ["zap-it-pest-control", "yale-migration", "huzon"],
  },
  {
    title: "Apps and platforms",
    tagline: "Apps your customers and members use",
    description: "iPhone and Android apps with the system behind them, from the first screen to the App Store.",
    flow: [["Your users", "members, customers, staff"], ["App", "iPhone, Android, web"], ["Backend", "accounts, data, payments"], ["Notifications", "at the right moment"]],
    goodFor: "Clubs, platforms and service businesses with users to look after.",
    get: ["iPhone and Android apps", "Accounts, data and notifications behind them", "Payments with Stripe when you need them", "Release to the App Store and Google Play"],
    tools: ["Kotlin", "React Native", "Next.js", "Supabase", "Stripe"],
    proof: ["lulu", "hockeyfood", "house-of-tennis", "creatorflow"],
  },
];

export type Role = { title: string; sub: string; description: string; hire: string[]; firstJob: string; tools: string[]; need: string; certified?: boolean; proof?: { href: string; label: string } };

export const roles: Role[] = [
  {
    title: "Forward Deployed AI Engineer",
    sub: "Embedded in your team",
    description: "I join your team for the length of the job, like one of your own. I sit in on the real work, find where the hours go, and ship AI agents and automations into your live systems, then stay until your people run them with confidence.",
    hire: ["Join your team for a set block of weeks or days a month", "Map how the work really gets done, with the people who do it", "Ship AI agents and automations into your live systems", "Test with evals before launch, with guardrails and monitoring after", "Train your team and hand over with a runbook"],
    firstJob: "Two weeks with your operations team, ending with one automation live and a ranked list of the next five.",
    tools: ["Claude API", "MCP", "n8n", "Python", "Your own stack"],
    need: "Forward deployed",
    proof: { href: "/work/hilltop-caring", label: "Hilltop Caring" },
  },
  {
    title: "AI Engineer",
    sub: "LLM apps, RAG and agents",
    description: "I design and build AI features that work on real business data: assistants that answer from your documents, agents that take actions, and the tests that prove they’re right.",
    hire: ["AI assistants over your documents (RAG)", "Agentic workflows with tool use", "Evaluation sets, so quality is measured, not guessed", "Model choice, cost and speed tuning", "AI features inside your existing app"],
    firstJob: "A document assistant your team can trust, with sources shown.",
    tools: ["Claude", "OpenAI", "LangGraph", "pgvector", "Python", "FastAPI"],
    need: "AI agent",
    proof: { href: "/engineering/docuchat", label: "DocuChat AI" },
  },
  {
    title: "Android Developer",
    sub: "Kotlin and Jetpack Compose",
    description: "I build native Android apps, from the first screen to the Google Play release. I was the main Android developer on four apps for Dutch sports clubs and coaches, all live today.",
    hire: ["Native apps in Kotlin and Jetpack Compose", "Chat, scheduling, video and push notifications", "Offline storage and background sync", "AI features inside the app", "Google Play release and updates"],
    firstJob: "One new feature in your existing app, shipped to a test group on Google Play.",
    tools: ["Kotlin", "Jetpack Compose", "Coroutines and Flow", "Room", "Hilt"],
    need: "App",
    proof: { href: "/work/lulu", label: "Lulu" },
  },
  {
    title: "Full-stack Developer",
    sub: "Web apps, mobile apps, platforms",
    description: "The product side: web apps, mobile apps, dashboards and the backend behind them, from first screen to launch.",
    hire: ["Web apps and client portals", "iPhone and Android apps", "Dashboards and admin tools", "Payments, accounts and notifications", "Launch and ongoing releases"],
    firstJob: "A client portal where customers see their jobs, invoices and documents.",
    tools: ["Next.js", "React Native", "TypeScript", "Supabase", "Postgres", "Stripe"],
    need: "App",
    proof: { href: "/work/creatorflow", label: "CreatorFlow" },
  },
  {
    title: "Claude Automation Engineer",
    sub: "Claude Certified Architect",
    description: "Claude is my main tool. I build with the Claude API, tool use and MCP, and set up Claude for teams so it works with their own systems safely.",
    hire: ["Claude API apps and agents with tool use", "MCP servers that connect Claude to your tools", "Claude for your team: projects, skills and workflows", "Prompt caching and batch jobs to cut cost", "Guardrails and human approval steps"],
    firstJob: "An agent that reads incoming documents and files them, with a person approving the odd ones.",
    tools: ["Claude API", "Tool use", "MCP", "Claude Code", "Skills"],
    need: "AI agent",
    certified: true,
    proof: { href: "/work/yale-migration", label: "Yale Migration" },
  },
  {
    title: "Automation Engineer",
    sub: "Workflows between your tools",
    description: "I connect the software you already pay for, so data moves on its own and nobody copies it by hand.",
    hire: ["Workflow audit: where the time goes", "Integrations between CRM, accounting, email and forms", "n8n, Make and Zapier, or custom code when needed", "Error handling and alerts", "Written guides for your team"],
    firstJob: "Leads from your forms land in your CRM and get a follow-up, automatically.",
    tools: ["n8n", "Make", "Zapier", "Apps Script", "Webhooks", "REST APIs"],
    need: "Automation",
    proof: { href: "/work/hilltop-caring", label: "Hilltop Caring" },
  },
  {
    title: "Voice AI Engineer",
    sub: "Agents that answer the phone",
    description: "Voice agents that pick up calls, answer common questions, book appointments and pass anything tricky to a person.",
    hire: ["After-hours and overflow call answering", "Booking into your calendar", "Call summaries sent to your team", "Hand-off to a person when needed", "Natural voices and accents"],
    firstJob: "A receptionist that never misses an after-hours call.",
    tools: ["Voice agents", "Telephony", "Speech to text", "Claude"],
    need: "AI agent",
  },
  {
    title: "Growth and Tracking Engineer",
    sub: "GTM, analytics and reporting",
    description: "I make sure you know where every lead and sale comes from, and that your ad platforms get the right conversion data.",
    hire: ["Google Tag Manager set-up and clean-up", "GA4, Google Ads and Meta conversion tracking", "Call and form tracking", "Looker Studio reporting", "BigQuery data warehouse"],
    firstJob: "A report that shows cost per lead by channel, every week.",
    tools: ["Google Tag Manager", "GA4", "Google Ads", "Meta", "Looker Studio", "BigQuery"],
    need: "Tracking / GTM",
    proof: { href: "/work/zap-it-pest-control", label: "Zap It Pest Control" },
  },
];

export const needs = ["Forward deployed", "AI agent", "Automation", "Dashboard", "Website", "Tracking / GTM", "App", "Ongoing help", "Not sure"];

export const engagements = [
  { tag: "Start here", title: "Automation audit", body: "A 20-minute call, then a short written list of what to automate first and what it would save your team.", points: ["Free first call", "Written list of quick wins", "No obligation"], cta: "Book the audit" },
  { tag: "Most common", title: "Fixed-scope project", body: "One defined job, like an AI agent, a dashboard or a website, built and handed over against a one-page plan.", points: ["Clear scope and timeline", "Built in your accounts", "Handover with guides"], cta: "Start a project" },
  { tag: "Ongoing", title: "Forward deployed engineer", body: "Set days each month inside your team, in your tools and your meetings. I keep your automations running and ship the next thing on your list.", points: ["Monthly plan and check-in", "Fixes and new builds", "Pause or stop any month"], cta: "Talk about embedding me", dark: true },
  { tag: "For dev teams", title: "Join your dev team", body: "I join your engineering team as a contract AI engineer, in your repos, your reviews and your stand-ups.", points: ["Works with your developers", "Your repos, your process", "Short or long contracts"], cta: "Discuss a contract" },
];

export const steps = [
  { title: "Listen first", body: "You walk me through the job that slows you down. I tell you straight whether it’s worth building.", you: "You: 20 minutes and a rough idea of the problem." },
  { title: "A one-page plan", body: "What gets built, what doesn’t, how unusual cases are handled, and when it’s ready.", you: "You: read it and say yes, or change it." },
  { title: "Ship into your systems", body: "Built in your accounts and tested on your real examples, including the awkward ones.", you: "You: a short written update from me every week." },
  { title: "Hand over, stay close", body: "A walkthrough and written guides, so your team can run it. I stay on for fixes and changes.", you: "You: a working system you own." },
];

export type FaqGroup = { group: string; items: [string, string][] };

/** Written from the questions owners actually ask before hiring automation help. Edit freely. */
export const faqGroups: FaqGroup[] = [
  {
    group: "Cost and risk",
    items: [
      ["How do you price a project?", "A fixed price for a defined scope, agreed in writing before I start. The work is split into milestones, and you see each one working before you pay for it. Ongoing help is a set number of days a month. I don’t bill surprise hours, and if the scope changes, I tell you what it changes before doing the work."],
      ["What if I’m not happy with what you build?", "The first milestone is covered by a simple promise: if it doesn’t do what our written plan says, I fix it at no cost. If I still can’t get it there, you don’t pay for that milestone. That sits on top of your normal consumer rights, not instead of them."],
      ["Will there be running costs after you finish?", "Usually small, and you’ll see them in the plan before we start. They’re things like AI usage, hosting and any tool subscriptions. They’re billed straight to your own accounts, with no markup from me, so you can see exactly what you’re paying for."],
      ["How long does a project take?", "It depends on the job, and the plan gives you a date. Most work is split so you’re testing something real within the first week or two, not waiting months for a big reveal. My fastest first version, for Yale Migration, was live in 48 hours."],
    ],
  },
  {
    group: "Working together",
    items: [
      ["Do I need someone technical on my side?", "No. I need one person who knows how the work is done today and can answer questions. Everything I hand over is written for the people who will use it, not for developers."],
      ["How does working with someone in Pakistan work day to day?", "My mornings are Australian afternoons and my working day covers Europe, so we get real overlap. We agree a regular call time, you get a short written update every week, and calls happen on Zoom, Teams or Google Meet, whichever you use."],
      ["What happens if you’re unavailable, or we stop working together?", "Nothing breaks. Everything is built in your accounts, the code sits in your GitHub, and the written guides explain how it works. Any competent developer can pick it up."],
      ["Can you work with our existing developer or IT provider?", "Yes. I often work alongside an in-house developer or an outside IT company. I keep to their conventions and access rules, and hand over in a way they can support."],
      ["Will you sign an NDA?", "Yes, before you share anything sensitive. I’m used to working with private data, including care records and legal documents."],
    ],
  },
  {
    group: "Data and AI",
    items: [
      ["Is our data safe? Where does it go?", "It stays in your systems. I ask for the least access the job needs, read-only where possible, and can keep your database and files in Australian or EU regions. Where I use Claude, it runs through Anthropic’s commercial API, which doesn’t use your data to train models by default."],
      ["What happens when the AI gets something wrong?", "I design for it. The AI reads and sorts, plain rules double-check it, and a person approves anything that matters. At Yale Migration, every legal deadline is worked out two ways. If the answers disagree, it stops and asks a person."],
      ["Will this replace my staff?", "It replaces the copying, sorting and chasing, not the people. In practice your team gets hours back for work that needs a person: customers, judgement calls and the jobs that were always being pushed to next week."],
      ["Is there anything you’d tell me not to automate?", "Yes. Anything that changes every few weeks, needs real judgement on every case, or only happens a few times a month is usually not worth it. I’ll tell you that on the first call rather than sell you something you don’t need."],
      ["Do we have to change the software we already use?", "No. I connect to what you already run, like Xero, ServiceM8, Microsoft 365 and Google Workspace. Switching tools only makes sense when the tool itself is the problem."],
    ],
  },
];

/** Questions only European clients ask. Shown on the Europe page. */
export const europeFaq: [string, string][] = [
  ["How do you handle GDPR?", "You stay in control of the data, and I only process it on your instructions. I ask for the least access the job needs, can keep your database and files in an EU region, and can sign your data processing agreement. AI processing may happen outside the EU, so we agree on that in writing before any personal data is used."],
  ["Do our working hours overlap?", "Yes, for your whole day. Nine to five in Amsterdam is early afternoon to evening in Islamabad, so I can join your stand-ups and answer the same day."],
  ["Do you work in Dutch or German?", "We work together in English. The apps I’ve helped build for Dutch clubs run in Dutch and English. For any other language, your team checks the final wording."],
  ["Can you join our development team?", "Yes, as an independent contractor, for a fixed project or month by month. I work in your repositories, follow your reviews and keep to your conventions."],
];

export const promises = [
  { tag: "Free", title: "Automation audit", body: "A 20-minute call, then a short written list of the three jobs most worth automating in your business. It’s yours to keep, even if you never hire me." },
  { tag: "Milestones", title: "See it, then pay", body: "Every project is split into milestones. You see each one working in your own accounts before you pay for it. No large payment up front." },
  { tag: "Promise", title: "The first-milestone promise", body: "If the first milestone doesn’t do what our written plan says, I fix it at no cost. If I still can’t get it there, you don’t pay for it." },
];

/** Public LinkedIn recommendations, shortened with ellipses. Ask each person before publishing. */
export const words = [
  {
    quote: "Both times he was the person I went to when a problem had no obvious answer. … He does not just call models and move on. He understands what is happening underneath, which shows up in the quality of what he ships and in how well it holds up once real users touch it. … I would work with him again without hesitation.",
    name: "Yasir Khan",
    role: "Worked with Sharjeel at two companies",
  },
  {
    quote: "Muhammad consistently demonstrated strong technical expertise across both full-stack development and AI-driven solutions. … He approaches challenges with a problem-solving mindset and is always willing to support teammates when needed.",
    name: "Ahsan Ali",
    role: "Worked with Sharjeel at Sideline Technologies",
  },
];
