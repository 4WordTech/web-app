export const site = {
  name: "4wordtech",
  shortName: "4word",
  tagline: "Software, built layer by layer",
  description:
    "4wordtech is an IT services studio that designs, builds and runs websites, web and mobile apps, cloud, AI and integrations for growing businesses.",
  email: "hello@4wordtech.com", // PLACEHOLDER
  phone: "+91 00000 00000", // PLACEHOLDER
  whatsapp: "https://wa.me/910000000000", // PLACEHOLDER
  calendarUrl: "https://calendly.com/4wordtech/intro", // PLACEHOLDER
  location: "India, remote-first", // PLACEHOLDER
  founded: "2026", // PLACEHOLDER
  socials: {
    linkedin: "https://linkedin.com/company/4wordtech", // PLACEHOLDER
    twitter: "https://x.com/4wordtech", // PLACEHOLDER
  },
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export const footerNav = {
  studio: [
    { href: "/work", label: "Work" },
    { href: "/process", label: "Process" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
  ],
  more: [
    { href: "/blog", label: "Insights" },
    { href: "/careers", label: "Careers" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
};

export type Tone = "white" | "sand" | "coal" | "iris" | "sky" | "sage" | "amber";

/** Isometric line drawings, defined in src/components/iso/Art.tsx. */
export type ArtKey =
  | "product" | "backend" | "data" | "ai" | "design" | "integrations" | "support"
  | "missing" | "mark"
  | "stage1" | "stage2" | "stage3" | "stage4"
  | "tier1" | "tier2" | "tier3";

/** Interface captures of the concept projects. */
export const screens = {
  payflow: { src: "/screens/pay.webp", width: 1600, height: 1000, alt: "Payflow payouts dashboard with a weekly chart and a table of vendor payouts" },
  careloop: { src: "/screens/care.webp", width: 1400, height: 1000, alt: "Careloop day view with follow-ups for three clinicians" },
  stackly: { src: "/screens/book.webp", width: 900, height: 1950, alt: "Stackly booking screen for a workshop bench" },
  stacklyDone: { src: "/screens/done.webp", width: 900, height: 1950, alt: "Stackly confirmation screen with a door code" },
} as const;

/** Blender renders printed as two-tone halftones. Built by 3d/prints.py. */
export type PrintKey = "payflow" | "careloop" | "stackly" | "integrations" | "ai" | "backend" | "data";

/** The five layers of the hero object, top to bottom, with the tools used in each. */
export const layers = [
  {
    key: "interface",
    name: "Interface",
    line: "What people see and touch",
    tools: ["React", "Next.js", "React Native", "Flutter", "Vue", "Angular", "Tailwind", "Figma"],
  },
  {
    key: "logic",
    name: "Logic",
    line: "The rules your business runs on",
    tools: ["TypeScript", "Node.js", "Python", "PHP", "Laravel"],
  },
  {
    key: "connections",
    name: "Connections",
    line: "Payments, messages and other systems",
    tools: ["Razorpay", "Stripe", "WhatsApp API", "Zapier", "n8n", "Shopify", "WordPress"],
  },
  {
    key: "data",
    name: "Data",
    line: "One place the numbers agree",
    tools: ["PostgreSQL", "MySQL", "Redis", "Prisma"],
  },
  {
    key: "cloud",
    name: "Cloud",
    line: "Where it lives, and stays up",
    tools: ["AWS", "Google Cloud", "Azure", "Docker", "CI/CD"],
  },
] as const;

export type Service = {
  slug: string;
  object: ArtKey;
  tone: Tone;
  project: string;
  symptom: string;
  title: string;
  benefit: string;
  summary: string;
  problem: string;
  solution: string;
  benefits: string[];
  outcomes: string[];
  offerings: string[];
};

export const services: Service[] = [
  {
    slug: "product-development",
    object: "product",
    tone: "iris",
    project: "payflow",
    symptom: "We have an idea, or an old product, and need something live.",
    title: "Product Development",
    benefit: "Websites and apps that launch in weeks and keep growing after.",
    summary:
      "Full-stack web and mobile products for businesses that need something live.",
    problem:
      "Businesses lose months to unclear scope, bloated agencies, or freelancers who disappear after the first invoice.",
    solution:
      "We take a brief from idea to launch: websites, MVPs, full-stack web apps, and mobile apps in React Native or Flutter, on an architecture that can grow with you.",
    benefits: [
      "A first version in weeks",
      "Clean codebase your team can own",
      "Web + mobile from one studio",
      "Direct, plain-language updates",
    ],
    outcomes: [
      "A live product or site your users can use",
      "A clear path from version one to version two",
      "Handover documents your next hire can follow",
    ],
    offerings: [
      "MVP development",
      "Full-stack web apps",
      "Mobile apps (React Native / Flutter)",
    ],
  },
  {
    slug: "backend-infrastructure",
    object: "backend",
    tone: "sky",
    project: "payflow",
    symptom: "It works, until too many people use it at once.",
    title: "Backend & Infrastructure",
    benefit: "APIs and cloud that stay fast when your traffic shows up.",
    summary:
      "Backends, APIs, cloud deployment and CI/CD, so your product doesn’t buckle on a good day.",
    problem:
      "Early backends are often glued together. They hold until the first real spike, and then every fix breaks something else.",
    solution:
      "We design APIs, data models and cloud infrastructure that are simple now and ready for later. Automated deploys and monitoring come as standard.",
    benefits: [
      "Reliable APIs & integrations",
      "Cloud that matches your stage",
      "Automated deploys, fewer 2am pages",
      "Security basics done properly",
    ],
    outcomes: [
      "Stable production environments",
      "Faster release cycles",
      "Room to grow users without a rewrite",
    ],
    offerings: [
      "API development & integrations",
      "Scalable backend architecture",
      "Cloud deployment (AWS, GCP)",
      "DevOps setup (CI/CD)",
    ],
  },
  {
    slug: "data-analytics",
    object: "data",
    tone: "sage",
    project: "payflow",
    symptom: "Nobody trusts the spreadsheet any more.",
    title: "Data & Analytics",
    benefit: "See what is working, then decide with numbers you trust.",
    summary:
      "Dashboards, reporting pipelines and business intelligence your team will open every Monday.",
    problem:
      "Growth conversations happen in spreadsheets, chat screenshots, and gut feel. Nobody trusts the numbers.",
    solution:
      "We connect the data you already have to dashboards and pipelines, and agree what each number means before we draw a chart.",
    benefits: [
      "One source of truth",
      "Business-ready dashboards",
      "Automated reporting",
      "Alerts when a number moves",
    ],
    outcomes: [
      "Clear product & revenue metrics",
      "Less time wrangling CSVs",
      "Decisions you can defend",
    ],
    offerings: [
      "Dashboard development",
      "Business intelligence systems",
      "Data pipelines & reporting",
    ],
  },
  {
    slug: "ai-automation",
    object: "ai",
    tone: "iris",
    project: "careloop",
    symptom: "The team spends its day copying things between tabs.",
    title: "AI & Automation",
    benefit: "Hand off the busywork. Put AI where it earns its keep.",
    summary:
      "Chatbots, workflow automation and custom LLM features, tied to a real job in your operations.",
    problem:
      "Teams drown in repetitive ops, or bolt on a chatbot that nobody uses because it was never tied to a real workflow.",
    solution:
      "We map the work that should not be manual, then ship automations and AI features that save hours and feel native to your product.",
    benefits: [
      "Hours back every week",
      "AI built into your product",
      "Zapier, n8n or custom code, whichever fits",
      "A person approves anything that matters",
    ],
    outcomes: [
      "Fewer manual ops",
      "Faster customer response",
      "Features that feel useful to users",
    ],
    offerings: [
      "AI chatbots",
      "Workflow automation (Zapier, n8n)",
      "Custom AI integrations (LLMs)",
    ],
  },
  {
    slug: "design-ux",
    object: "design",
    tone: "amber",
    project: "stackly",
    symptom: "People sign up, get lost, and leave.",
    title: "Design & UX",
    benefit: "Interfaces that look sharp, make sense and convert.",
    summary:
      "Design systems, landing pages and product redesigns, made by the people who build them.",
    problem:
      "Businesses either look generic, or they over-design and never launch. Users bounce before they understand the value.",
    solution:
      "We design for clarity and conversion: systems engineers can use, landing pages that sell, and redesigns that respect what already works.",
    benefits: [
      "Consistent design system",
      "Landing pages that convert",
      "Product UX that reduces drop-off",
      "Design + build in one loop",
    ],
    outcomes: [
      "A brand that feels intentional",
      "Higher signup / enquiry rates",
      "A UI your team can extend",
    ],
    offerings: [
      "UI/UX design systems",
      "Landing page design",
      "Product redesign",
    ],
  },
  {
    slug: "integrations",
    object: "integrations",
    tone: "amber",
    project: "stackly",
    symptom: "Our tools don’t talk to each other.",
    title: "Integrations",
    benefit: "Payments, CRM and WhatsApp, connected properly.",
    summary:
      "Payment gateways, WhatsApp automation and CRM connections that hold up in production.",
    problem:
      "Every tool your team loves becomes another brittle integration. Customers feel the cracks at checkout and in support.",
    solution:
      "We connect the tools you already chose, from Razorpay and Stripe to WhatsApp and your CRM, with error handling, retries and monitoring.",
    benefits: [
      "Checkout you can trust",
      "Support that actually replies",
      "CRM that stays in sync",
      "Failures you hear about first from us",
    ],
    outcomes: [
      "Payments collected reliably",
      "Ops running in one place",
      "Integrations you can hand to a new hire",
    ],
    offerings: [
      "Payment gateways (Razorpay, Stripe)",
      "WhatsApp automation",
      "CRM integrations",
    ],
  },
  {
    slug: "maintenance-support",
    object: "support",
    tone: "sky",
    project: "careloop",
    symptom: "Whoever built this has disappeared.",
    title: "Maintenance & Support",
    benefit: "Keep the product fast, fixed, and evolving after launch.",
    summary:
      "Ongoing maintenance, bug fixes and performance work, from people who know the codebase.",
    problem:
      "Most vendors vanish after the invoice. Bugs pile up, performance slips, and the client becomes accidental on-call.",
    solution:
      "We stay on as your IT partner, with a monthly retainer that covers fixes, performance and small features.",
    benefits: [
      "Someone accountable after launch",
      "Performance watched every week",
      "Small asks don’t become new projects",
      "Predictable monthly cost",
    ],
    outcomes: [
      "Uptime you can sell against",
      "A product that keeps getting better",
      "Your team back on customers, not tickets",
    ],
    offerings: [
      "Website / app maintenance",
      "Bug fixes",
      "Performance optimization",
    ],
  },
];

export const whyUs = [
  {
    title: "You talk to the builders",
    body: "We’re a startup ourselves. There’s no account manager between you and the person writing the code.",
  },
  {
    title: "You see it every week",
    body: "Weekly demos of the real product, from the first week of the build. Nobody waits three months for a big reveal.",
  },
  {
    title: "Version one isn’t throwaway",
    body: "The first release is built to take real traffic and new features, so growth doesn’t start with a rewrite.",
  },
  {
    title: "One studio, every layer",
    body: "Design, code, cloud and support sit with one team, so nothing falls between five vendors pointing at each other.",
  },
];

export const processSteps = [
  {
    key: "discovery",
    title: "Discovery",
    object: "stage1" as ArtKey,
    short: "We learn the real problem and agree what done looks like.",
    detail:
      "We start with the people who will use the product: a kickoff, a few interviews, and an audit of what already exists. That becomes a short written brief with scope, timeline, risks, and a clear yes or no on feasibility.",
    deliverables: ["Written scope", "Risk list", "Clickable outline", "Fixed estimate"],
    youDo: "Give us two or three hours with the people who know the work.",
    duration: "1 to 2 weeks", // PLACEHOLDER
    weight: 2,
  },
  {
    key: "build",
    title: "Build",
    object: "stage2" as ArtKey,
    short: "Design and engineering in one loop, demoed every week.",
    detail:
      "We ship in weekly increments you can click, with production-quality code from day one. You see the board we see. Changes are written down and priced before they are built.",
    deliverables: ["Weekly demo", "Shared board", "Staging site", "Your own code repository"],
    youDo: "Join a 30-minute demo each week and tell us what’s off.",
    duration: "4 to 12 weeks", // PLACEHOLDER
    weight: 8,
  },
  {
    key: "launch",
    title: "Launch",
    object: "stage3" as ArtKey,
    short: "Infrastructure, testing, analytics, and a calm go-live.",
    detail:
      "Staging moves to production against a checklist, with monitoring in place before the first real user arrives. We’re online with you on the day, so any surprise has a person attached.",
    deliverables: ["Launch checklist", "Monitoring", "Analytics", "Handover guide"],
    youDo: "Approve the go-live and tell your customers.",
    duration: "1 week", // PLACEHOLDER
    weight: 1.6,
  },
  {
    key: "support",
    title: "Support",
    object: "stage4" as ArtKey,
    short: "We stay, fix, tune and extend.",
    detail:
      "Bugs, performance and small features keep moving on a monthly retainer, or we hand over fully to your team. Either way, the code and accounts belong to you.",
    deliverables: ["Monthly report", "Agreed response times", "Small features", "Security updates"],
    youDo: "Send requests to one channel. We’ll sort and schedule them.",
    duration: "Ongoing",
    weight: 3,
  },
];

export const projects = [
  {
    slug: "payflow",
    name: "Payflow",
    kind: "Payments dashboard",
    sector: "Fintech",
    tone: "iris" as Tone,
    line: "Every vendor payout, approved and traced on one screen.",
    problem:
      "A finance team pays vendors from three bank portals and tracks approvals in a chat group. Nobody can say what has been paid without asking.",
    solution:
      "One dashboard for onboarding vendors, approving payouts and watching them settle. Each payout carries its own key, so a retry can never pay twice.",
    outcome:
      "Finance opens one screen in the morning. Approvals happen in the product, and the ledger is right by default.",
    features: [
      { title: "Two-step approval", body: "Large payouts wait for a second person, on web or phone." },
      { title: "Live settlement", body: "Status comes from the bank, not from somebody’s memory." },
      { title: "Clean ledger export", body: "Accounting gets the format it already uses." },
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "AWS"],
    plan: [
      { label: "Discovery", weeks: 1 },
      { label: "Core payouts", weeks: 3 },
      { label: "Approvals and ledger", weeks: 2 },
      { label: "Launch", weeks: 1 },
    ],
  },
  {
    slug: "careloop",
    name: "Careloop",
    kind: "Clinic follow-ups",
    sector: "Health",
    tone: "sage" as Tone,
    line: "Follow-ups that happen, without a wall of sticky notes.",
    problem:
      "A clinic runs follow-ups through WhatsApp, a spreadsheet, paper notes and an ageing app. Patients slip through whenever someone is on leave.",
    solution:
      "A shared day view for clinicians, a timeline for each patient, and WhatsApp reminders that patients can answer with one digit.",
    outcome:
      "Four tools become one. Staff can see who has confirmed, who hasn’t, and who to call.",
    features: [
      { title: "One shared day", body: "Every clinician and room on a single timeline." },
      { title: "Replies that update the plan", body: "A patient answers 1, and the slot is confirmed." },
      { title: "Access by role", body: "Reception, nurses and doctors each see what they need." },
    ],
    tech: ["React", "Node.js", "WhatsApp API", "Google Cloud"],
    plan: [
      { label: "Discovery", weeks: 2 },
      { label: "Day view", weeks: 3 },
      { label: "Reminders", weeks: 3 },
      { label: "Launch", weeks: 1 },
    ],
  },
  {
    slug: "stackly",
    name: "Stackly",
    kind: "Booking marketplace",
    sector: "Commerce",
    tone: "amber" as Tone,
    line: "Find a workshop bench, pay for it, and get the door code.",
    problem:
      "Workshops have empty benches and makers can’t find them. Bookings run on phone calls, and deposits on trust.",
    solution:
      "A mobile marketplace built around a single loop: find, book, pay, turn up. Availability, deposits and door codes are handled by the system.",
    outcome:
      "A working marketplace core that a small team can run without chasing anyone for money.",
    features: [
      { title: "Live availability", body: "A slot disappears the second someone takes it." },
      { title: "Deposits built in", body: "Held at booking and released after the session." },
      { title: "Door codes", body: "Sent on payment, and valid only for the booked hours." },
    ],
    tech: ["React Native", "Next.js", "Prisma", "Razorpay", "Redis"],
    plan: [
      { label: "Discovery", weeks: 2 },
      { label: "Search and booking", weeks: 4 },
      { label: "Payments", weeks: 3 },
      { label: "Launch", weeks: 2 },
    ],
  },
];

export const pricing = [
  {
    name: "Starter",
    object: "tier1" as ArtKey,
    intent: "Get online or test an idea",
    price: "₹1.5L", // PLACEHOLDER
    period: "Starting from",
    timeline: "3 to 5 weeks",
    description: "A focused website, landing flow or small MVP. Enough to launch and learn.",
    features: ["Discovery workshop", "Scope and architecture", "Core build", "Launch support", "2 weeks of fixes after launch"],
  },
  {
    name: "Growth",
    object: "tier2" as ArtKey,
    intent: "Run the business on it",
    price: "₹4L", // PLACEHOLDER
    period: "Starting from",
    timeline: "8 to 12 weeks",
    highlight: true,
    description: "The full product, connected to your tools, with a team that stays through launch.",
    features: ["Everything in Starter", "Design system and UX", "Payments, CRM or WhatsApp", "Analytics dashboard", "Cloud setup and CI/CD", "8-week retainer option"],
  },
  {
    name: "Scale",
    object: "tier3" as ArtKey,
    intent: "An IT team on call",
    price: "Let’s talk", // PLACEHOLDER
    period: "Custom scope",
    timeline: "Rolling, quarterly plan",
    description: "Several products, AI, data and ongoing IT services for a growing company.",
    features: ["Everything in Growth", "Mobile apps", "AI and automation", "Performance and security pass", "Dedicated team", "Quarterly roadmap"],
  },
];

export const pricingTable: { row: string; values: [string, string, string] }[] = [
  { row: "Discovery and written scope", values: ["Yes", "Yes", "Every quarter"] },
  { row: "Weekly demo", values: ["Yes", "Yes", "Yes"] },
  { row: "Design", values: ["Based on a proven layout", "Custom design system", "Custom, across products"] },
  { row: "Integrations", values: ["1", "Up to 3", "As needed"] },
  { row: "Mobile app", values: ["No", "Optional", "Yes"] },
  { row: "Fixes after launch", values: ["2 weeks", "4 weeks", "Continuous"] },
  { row: "You own the code", values: ["Yes", "Yes", "Yes"] },
];

export const priceFactors = [
  { title: "Raises it", items: ["Several user roles", "Moving old data across", "Offline or real-time features", "Regulated industries"] },
  { title: "Lowers it", items: ["One decision-maker", "Content ready on day one", "Tools with good APIs", "Launching in stages"] },
];

export const posts = [
  {
    slug: "briefing-an-it-studio",
    title: "How to brief an IT services studio (and get what you actually need)",
    excerpt:
      "The one-pager that saves both sides weeks: problem, users, constraints, and what ‘done’ means.",
    date: "2026-06-12",
    tag: "Clients",
    body: [
      "A good brief is not a 40-page requirements doc. It is a short, honest picture of the problem so an IT studio can say yes, no, or not yet — without burning a month on discovery theatre.",
      "Start with the problem in one paragraph. Who hurts today, what they do instead, and what “better” would look like in a week of real use. Skip feature lists until that sentence is clear. Studios that jump straight into screens will ship the wrong thing politely.",
      "Name the users and the constraints next. Budget band, launch date that actually matters, must-keep systems, and who will own the product after handoff. If legal, payments, or WhatsApp are in play, say so early — those integrations change architecture more than another colour on a button.",
      "Define done in observable terms: a URL someone can open, a flow a customer can complete, a report a manager trusts on Monday. “Make it modern” is not done. “Ops can create a job, assign it, and close it on mobile” is.",
      "At 4wordtech we treat that one-pager as the contract for the first two weeks. If we cannot restate your problem, users, constraints, and definition of done, we are not ready to build. If we can, you get a scoped path — not a vague retainer and hope.",
    ],
  },
  {
    slug: "first-two-weeks",
    title: "What the first two weeks with 4wordtech look like",
    excerpt:
      "Discovery, a written scope, and a yes/no on feasibility — before anyone writes a lot of code.",
    date: "2026-05-28",
    tag: "Process",
    body: [
      "The first two weeks exist to remove fog. You should leave them with a written scope, a realistic shape of the build, and a clear yes or no — not a pile of wireframes and a larger invoice.",
      "Week one is discovery with teeth. We talk to the people who will use the product, map the current workaround, and list what must stay (auth, payments, CRM, WhatsApp, accounting). We write risks in plain language: unclear ownership, missing data, or a deadline that fights the scope.",
      "Week two turns that into a decision. You get a scoped proposal: what is in v1, what waits, rough timeline, and how we will demo weekly. If the brief is thin or the constraints collide, we say so before writing a lot of code. A hard no early is cheaper than a soft maybe for three months.",
      "What we do not do in those two weeks: redesign your brand for sport, invent a six-month roadmap nobody asked for, or disappear into “architecture” without a clickable path to launch.",
      "If we proceed, the next phase is build with weekly demos of the real product. The first two weeks are the gate — so both sides know what shipping actually means.",
    ],
  },
  {
    slug: "ai-that-pays-for-itself",
    title: "AI that pays for itself (and AI that doesn’t)",
    excerpt:
      "A simple test for client projects: would you still want this if the model got 20% worse tomorrow?",
    date: "2026-04-09",
    tag: "AI",
    body: [
      "Useful AI on a client project is boring on purpose. It removes a repeatable cost — time, errors, or delay — that you can measure without a keynote. Flashy demos that only work on perfect input usually do not survive contact with real ops.",
      "Use this test before you fund a build: would you still want the workflow if the model got 20% worse tomorrow? If yes, you have a process with AI as a helper — review queues, draft replies, classify tickets, extract fields with a human in the loop. If no, you were buying magic, not a product.",
      "AI that tends to pay for itself: summarising long threads for a manager, drafting first-pass support replies, tagging inbound leads, or filling structured forms from messy documents — always with an escape hatch to a person. The model speeds the middle; your team still owns the edges.",
      "AI that usually does not: “autonomous agents” with no owner, chatbots that replace a broken FAQ, or replacing a core transaction path with a prompt. When the model drifts, those systems fail loudly and expensively.",
      "At 4wordtech we wire AI into client products only when the happy path is clear, failure is recoverable, and the metric (hours saved, error rate, time-to-reply) is agreed up front. If we cannot name that metric, we recommend shipping the non-AI version first.",
    ],
  },
  {
    slug: "own-your-code",
    title: "Seven things you should own when a project ends",
    excerpt:
      "The code is the obvious one. The domain, the cloud account and the app store listing are where people get stuck.",
    date: "2026-07-21",
    tag: "Clients",
    body: [
      "Ask any team that has changed vendors and you will hear the same story. The code arrived in a zip file, and everything around it stayed behind.",
      "Start with the accounts. The domain, the cloud provider, the app store listings and the payment gateway should all be registered to your company from the first day, with the studio invited as a guest. Moving them later takes weeks, and sometimes a lawyer.",
      "Then the working history. Ask for the repository itself, with its commits and issues. The history explains why something odd was done, which is what the next engineer will want to know.",
      "Last, the knowledge: a page on how to run the project, a page on how to release it, and a list of every paid service with its renewal date. If those three pages exist, you can change vendors in a week.",
      "We set projects up this way because it keeps us honest. You should stay with a studio for the work, and leaving should always be easy.",
    ],
  },
  {
    slug: "boring-architecture",
    title: "In praise of boring architecture",
    excerpt:
      "One database, one server and a queue will carry most businesses further than they expect.",
    date: "2026-08-18",
    tag: "Engineering",
    body: [
      "Early products rarely fail because the architecture was too simple. They fail because the team spent its best months building for traffic that never came.",
      "For most first versions we reach for the same small kit: one well-designed Postgres database, one application, a queue for slow jobs, and automated deploys. Every engineer you hire will know it, and one person can hold all of it in their head.",
      "Simple is different from careless. The parts that are painful to change later get real attention early: how data is modelled, how payments are recorded, who is allowed to see what, and how you find out something is broken.",
      "Splitting a system up makes sense when a specific part has a specific problem. Search is slow, or one job starves the others, or two teams keep blocking each other. When you can name the problem, the split is easy to design.",
      "Until then, boring is a feature. It is cheaper to run, faster to change, and quiet at two in the morning.",
    ],
  },
];

export const postObjects: Record<string, { object: ArtKey; tone: Tone }> = {
  "boring-architecture": { object: "backend", tone: "sky" },
  "own-your-code": { object: "stage2", tone: "sage" },
  "briefing-an-it-studio": { object: "design", tone: "amber" },
  "first-two-weeks": { object: "stage1", tone: "iris" },
  "ai-that-pays-for-itself": { object: "ai", tone: "iris" },
};

export const faqGroups = [
  {
    title: "Working with us",
    items: [
      { q: "Are you a new company?", a: "Yes. 4wordtech is a startup offering IT services. You work directly with the people building your product." },
      { q: "Who do you work with?", a: "Startups, small and mid-size businesses, and in-house teams that need extra engineering, design or support." },
      { q: "Where are you based?", a: "We’re remote-first and work on India time. We agree overlapping hours with you before the project starts." },
      { q: "How do we stay in touch?", a: "One Slack or WhatsApp channel for day-to-day questions, email for decisions, and a demo every week." },
    ],
  },
  {
    title: "The build",
    items: [
      { q: "Can you work with our existing codebase?", a: "Yes. We can take over a half-finished site, an agency handoff, or a no-code product that has hit a wall. We start with a short audit so you know what you have." },
      { q: "What does a typical engagement look like?", a: "Discovery, then a scoped build, then launch, then an optional retainer. At each step you know what’s in, what’s out and what’s next." },
      { q: "What if we change our mind halfway?", a: "That’s normal. We write the change down, tell you what it does to cost and timing, and build it once you say yes." },
    ],
  },
  {
    title: "Money and ownership",
    items: [
      { q: "How do payments work?", a: "Projects are split into milestones, and each one is tied to something you can see working. Retainers are billed monthly." },
      { q: "Who owns the code?", a: "You do. Repositories, domains and cloud accounts are set up in your company’s name from the start." },
      { q: "What happens after launch?", a: "Every project includes a period of free fixes. After that you can keep us on a retainer or take over with our handover guide." },
    ],
  },
];

export const faqs = faqGroups.flatMap((g) => g.items);

export const careers = [
  {
    title: "Founding Full-stack Engineer",
    type: "Full-time",
    place: "Remote, India time",
    blurb: "Build client products from the first commit to the first thousand users. High ownership, small team.", // PLACEHOLDER
    points: ["TypeScript, React and Node.js", "Comfortable talking to clients", "Has shipped something people use"],
  },
  {
    title: "Product Designer",
    type: "Contract",
    place: "Remote",
    blurb: "Design systems and product screens that get built the same week you draw them.", // PLACEHOLDER
    points: ["Strong interface and type skills", "Prototypes in Figma or code", "Can explain a decision simply"],
  },
];

export const about = {
  mission: "Clear, high-quality IT services, from the first brief to long after launch.",
  vision: "To be the studio businesses trust when they need software built and looked after.", // PLACEHOLDER
  story: [
    "4wordtech started with a simple frustration: too much software work gets sold by one group of people, built by another, and supported by nobody.",
    "So we set up a studio where those are the same people. We’re small on purpose. You explain the problem once, to someone who will write the code, and that person is still there after launch.",
    "We work on websites, apps, cloud, AI, integrations and maintenance. If your project needs something we’re not good at, we’ll tell you on the first call.",
  ], // PLACEHOLDER: replace with the real founder story
  mindset: [
    { title: "Clarity over theatre", body: "Plain language, written scopes, and demos you can click." },
    { title: "Ship, then sharpen", body: "Live beats perfect. We get to production, then we make it excellent." },
    { title: "Leave it better", body: "Good names, short documents, and code the next person can read." },
  ],
  skills: ["Product strategy", "UI and UX", "Full-stack engineering", "Mobile", "Cloud and DevOps", "AI integrations", "Data and analytics", "Payments and CRM"],
};

export const communicationStyle = [
  { title: "One channel", body: "Slack or WhatsApp for day-to-day questions. Email for decisions." }, // PLACEHOLDER
  { title: "Weekly demos", body: "Every week you click the real product. If we can’t demo it, it doesn’t count." },
  { title: "Written down", body: "Scopes, changes and launch checklists live in a shared document." },
];
