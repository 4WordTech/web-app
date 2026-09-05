export const site = {
  name: "4wordtech",
  shortName: "4word",
  tagline: "IT services for businesses that need to ship",
  description:
    "4wordtech is a startup providing IT services to clients — websites, web and mobile apps, cloud, AI, integrations, and ongoing support.",
  email: "hello@4wordtech.com", // PLACEHOLDER
  phone: "+91 00000 00000", // PLACEHOLDER
  whatsapp: "https://wa.me/910000000000", // PLACEHOLDER
  calendarUrl: "https://calendly.com/4wordtech/intro", // PLACEHOLDER
  location: "India · Remote-first", // PLACEHOLDER
  founded: "2026", // PLACEHOLDER
  socials: {
    linkedin: "https://linkedin.com/company/4wordtech", // PLACEHOLDER
    twitter: "https://x.com/4wordtech", // PLACEHOLDER
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerNav = {
  explore: [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/process", label: "Process" },
    { href: "/pricing", label: "Pricing" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/careers", label: "Careers" },
    { href: "/blog", label: "Insights" },
    { href: "/faq", label: "FAQ" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
};

export const services = [
  {
    slug: "product-development",
    title: "Product Development",
    eyebrow: "01",
    benefit: "Websites and apps for your business — built to launch, then grow.",
    summary:
      "Full-stack web and mobile products for clients who need something live, not another slide deck.",
    problem:
      "Businesses lose months to unclear scope, bloated agencies, or freelancers who disappear after the first invoice.",
    solution:
      "We take a client brief from idea to ship: websites, MVPs, full-stack web apps, and React Native / Flutter mobile — with architecture that can grow with you.",
    benefits: [
      "Launch in weeks, not quarters",
      "Clean codebase your team can own",
      "Web + mobile from one studio",
      "Direct, plain-language updates",
    ],
    outcomes: [
      "A live product or site your users can use",
      "A clear path from v1 → next version",
      "Handover docs, not a black box",
    ],
    offerings: [
      "MVP development",
      "Full-stack web apps",
      "Mobile apps (React Native / Flutter)",
    ],
  },
  {
    slug: "backend-infrastructure",
    title: "Backend & Infrastructure",
    eyebrow: "02",
    benefit: "APIs and cloud that stay fast when your traffic shows up.",
    summary:
      "Scalable backends, APIs, cloud deployment, and CI/CD — so a client product does not buckle on a good day.",
    problem:
      "Early backends are often glued together. They work until the first real spike — then everything is on fire.",
    solution:
      "We design APIs, data models, and cloud infrastructure that are simple now and ready later. AWS / GCP, CI/CD, observability included.",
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
    title: "Data & Analytics",
    eyebrow: "03",
    benefit: "See what is working — then decide with numbers, not guesswork.",
    summary:
      "Dashboards, reporting pipelines, and BI so client teams stop guessing and start steering.",
    problem:
      "Growth conversations happen in spreadsheets, chat screenshots, and gut feel. Nobody trusts the numbers.",
    solution:
      "We wire up the data you already have into dashboards and pipelines your team will actually open every Monday.",
    benefits: [
      "One source of truth",
      "Business-ready dashboards",
      "Automated reporting",
      "Insights, not just charts",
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
    title: "AI & Automation",
    eyebrow: "04",
    benefit: "Automate the busywork. Put AI where it actually earns its keep.",
    summary:
      "Chatbots, workflow automation, and custom LLM integrations — practical AI for client operations, not slide-deck AI.",
    problem:
      "Teams drown in repetitive ops, or bolt on a chatbot that nobody uses because it was never tied to a real workflow.",
    solution:
      "We map the work that should not be manual, then ship automations and AI features that save hours and feel native to your product.",
    benefits: [
      "Hours back every week",
      "AI inside your product, not beside it",
      "Zapier / n8n / custom — right tool, not hype",
      "Human-in-the-loop where it matters",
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
    title: "Design & UX",
    eyebrow: "05",
    benefit: "Interfaces that look sharp and convert — not just pretty Figma files.",
    summary:
      "UI/UX systems, landing pages, and product redesigns built to ship for clients, not to sit in a deck.",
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
    title: "Integrations",
    eyebrow: "06",
    benefit: "Payments, CRM, WhatsApp — connected without the duct tape.",
    summary:
      "Payment gateways, WhatsApp automation, and CRM wiring that just works in production.",
    problem:
      "Every tool your team loves becomes another brittle integration. Customers feel the cracks at checkout and in support.",
    solution:
      "We integrate the stack you already chose — Razorpay, Stripe, WhatsApp, CRMs — with error handling, webhooks, and monitoring.",
    benefits: [
      "Checkout you can trust",
      "Support that actually replies",
      "CRM that stays in sync",
      "Fewer ‘it works on staging’ bugs",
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
    title: "Maintenance & Support",
    eyebrow: "07",
    benefit: "Keep the product fast, fixed, and evolving after launch.",
    summary:
      "Ongoing IT maintenance, bug fixes, and performance work so launch day is not the last day anyone cares.",
    problem:
      "Most vendors vanish after the invoice. Bugs pile up, performance slips, and the client becomes accidental on-call.",
    solution:
      "We stay on as your IT services partner: retainers for fixes, performance, small features, and peace of mind.",
    benefits: [
      "Someone accountable after launch",
      "Performance watched, not hoped for",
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
    title: "Client-first",
    body: "We are a startup ourselves. You work with the people building — not a ticket queue, an account manager, or a sales layer between you and the work.",
  },
  {
    title: "Fast delivery",
    body: "Tight loops and weekly demos. You see a working product in days, not a big reveal after three silent months of ‘we’re still on it.’",
  },
  {
    title: "Scalable architecture",
    body: "Launch now, grow later. We build so the first version can take traffic and new features — without throwing it in the bin the day you get traction.",
  },
  {
    title: "End-to-end IT",
    body: "Design, build, ship, and stay on. One studio for the full stack of your IT work, so nothing falls between five vendors pointing at each other.",
  },
];

export const processSteps = [
  {
    key: "discovery",
    title: "Discovery",
    short: "We learn the real problem, the constraints, and what ‘done’ looks like.",
    detail:
      "We start with the people who will actually use the product — kickoff, stakeholder interviews, and an audit of what already exists. From that we write a sharp brief: the real problem, the constraints, and a clear picture of done. You leave this phase with scope, timeline, and a yes/no on feasibility — not a vague deck.",
    duration: "1–2 weeks", // PLACEHOLDER
  },
  {
    key: "build",
    title: "Build",
    short: "We design and ship in weekly increments you can click.",
    detail:
      "Design and engineering run in one loop, not a handoff. We ship in weekly increments you can click — a shared board, production-quality code from day one, and no ‘we’ll clean it up later.’ Every week you see a demo. Every week the product is more real.",
    duration: "4–12 weeks", // PLACEHOLDER
  },
  {
    key: "launch",
    title: "Launch",
    short: "We get you live: infra, QA, analytics, and a calm go-live.",
    detail:
      "We get you live: infrastructure, QA, analytics, and a calm go-live. Staging moves to production against a launch checklist, with monitoring in place before the first real user shows up. We sit with you on go-live day so surprises have a human attached.",
    duration: "1 week", // PLACEHOLDER
  },
  {
    key: "support",
    title: "Support",
    short: "We stay. Fix, tune, and grow the product after launch.",
    detail:
      "We stay after launch. Bugs, performance, small features, and an IT partner on call when the next request hits — retainer or milestone, whichever fits. The product keeps moving instead of freezing the day it ships.",
    duration: "Ongoing",
  },
];

export const projects = [
  {
    slug: "payflow",
    name: "Payments dashboard",
    category: "Example · Fintech",
    year: "Sample",
    problem:
      "A client needs a B2B payouts dashboard — something their team can demo quickly, without a six-month build.",
    solution:
      "We would scope a focused MVP: onboarding, payouts, and a live ops admin. Stripe + a clean Next.js dashboard, shipped in weekly increments.",
    outcome:
      "A live tool the client can put in front of customers — with a codebase that can grow after v1.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "AWS"],
    metrics: [
      { label: "Typical MVP", value: "6–8 wks" },
      { label: "Team", value: "Small pod" },
      { label: "Handover", value: "Full" },
    ],
    color: "#204C99",
  },
  {
    slug: "careloop",
    name: "Care ops platform",
    category: "Example · Health",
    year: "Sample",
    problem:
      "A clinic client is juggling WhatsApp, spreadsheets, and an old app to manage follow-ups.",
    solution:
      "We would replace the mess with a simple care-ops product: patient timeline, automated WhatsApp nudges, and a role-based dashboard.",
    outcome:
      "One system for staff instead of four tools — and follow-ups that actually happen.",
    tech: ["React", "Node.js", "WhatsApp API", "GCP"],
    metrics: [
      { label: "Tools replaced", value: "4 → 1" },
      { label: "Typical build", value: "8–10 wks" },
      { label: "Support", value: "Retainer" },
    ],
    color: "#030C1A",
  },
  {
    slug: "stackly",
    name: "Marketplace core",
    category: "Example · Commerce",
    year: "Sample",
    problem:
      "A client has a landing page and no reliable way to match supply with demand or take payment.",
    solution:
      "We would build matching, payments, and a lightweight admin. Focus on the transaction loop first — discover, book, pay, review.",
    outcome:
      "A working marketplace core the client can run without a daily ops fire drill.",
    tech: ["Next.js", "Prisma", "Razorpay", "Redis"],
    metrics: [
      { label: "Focus", value: "Txn loop" },
      { label: "Typical build", value: "10–12 wks" },
      { label: "Payments", value: "Live" },
    ],
    color: "#3B82F6",
  },
];

export const techCategories = [
  {
    title: "Single",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind", icon: "tailwind" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Shopify", icon: "shopify" },
      { name: "Figma", icon: "figma" },
    ],
  },
  {
    title: "Middle",
    items: [
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Laravel", icon: "laravel" },
      { name: "vue", icon: "vue" },
      { name: "PHP", icon: "php" },
      { name: "mySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgres" },
    ],
  },
  {
    title: "Enterprise",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Node.js", icon: "node" },
      { name: "Python", icon: "python" },
      { name: "Angular", icon: "angular" },
      { name: "Azure", icon: "azure" },
      { name: "AWS", icon: "aws" },
      { name: "Docker", icon: "docker" },
      { name: "React Native", icon: "reactnative" },
    ],
  },
] as const;

export const pricing = [
  {
    name: "Starter",
    intent: "Get online / validate",
    price: "₹1.5L+", // PLACEHOLDER
    period: "starting from",
    description:
      "A focused website, landing flow, or small MVP. Enough for a client to launch and learn.",
    features: [
      "Discovery workshop",
      "Scope & architecture",
      "Core build",
      "Launch support",
      "2 weeks post-launch fixes",
    ],
  },
  {
    name: "Growth",
    intent: "Run the business on it",
    price: "₹4L+", // PLACEHOLDER
    period: "starting from",
    highlight: true,
    description:
      "Full product surface, integrations, and an IT team that stays through launch.",
    features: [
      "Everything in Starter",
      "Design system + UX",
      "Payments / CRM / WhatsApp",
      "Analytics dashboards",
      "CI/CD + cloud setup",
      "8 weeks retainer option",
    ],
  },
  {
    name: "Scale",
    intent: "Embedded IT partner",
    price: "Let’s talk", // PLACEHOLDER
    period: "custom",
    description:
      "Multi-surface products, AI, data, and ongoing IT services for a growing client.",
    features: [
      "Everything in Growth",
      "Mobile apps",
      "AI & automation",
      "Performance & security pass",
      "Dedicated pod",
      "Quarterly roadmap",
    ],
  },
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
];

export const faqs = [
  {
    q: "Are you a new company?",
    a: "Yes. 4wordtech is a startup offering IT services. You work directly with the people building — not a large agency account team.", // PLACEHOLDER
  },
  {
    q: "Who do you work with?",
    a: "Clients who need IT work done: startups, small and mid-size businesses, and teams that need extra engineering, design, or support.", // PLACEHOLDER
  },
  {
    q: "Can you work with our existing codebase?",
    a: "Yes. We can inherit a half-finished site, an agency handoff, or a no-code stack that has hit a wall — after a short audit.", // PLACEHOLDER
  },
  {
    q: "What does a typical engagement look like?",
    a: "Discovery → scoped build or monthly pod → launch → optional retainer. You always know what’s in, what’s out, and what’s next.", // PLACEHOLDER
  },
  {
    q: "Where are you based?",
    a: "Remote-first, India timezone. We overlap on working hours that actually work for the client.", // PLACEHOLDER
  },
];

export const careers = [
  {
    title: "Founding Full-stack Engineer",
    type: "Full-time · Remote",
    blurb: "Build IT products for clients. High ownership, small team, low politics.", // PLACEHOLDER
  },
  {
    title: "Product Designer",
    type: "Contract · Remote",
    blurb: "Design systems and client landing pages that get built the same week.", // PLACEHOLDER
  },
];

export const about = {
  mission:
    "Provide clear, high-quality IT services to clients — from first brief to launch and support.",
  vision:
    "Become the IT studio businesses trust when they need software built and looked after.", // PLACEHOLDER
  story: [
    "4wordtech is a startup. We started it to offer IT services the way we’d want them: a small team, plain language, and work that actually goes live.",
    "We help clients with websites, apps, cloud, AI, integrations, and maintenance. You talk to the people building — not a sales layer.",
    "If you need an IT services partner that will move with you — not a giant agency — that’s us.",
  ], // PLACEHOLDER — replace with real founder story
  mindset: [
    { title: "Builders, not a black box", body: "We take taste and tradeoffs personally. Your project is not a ticket." },
    { title: "Clarity over theatre", body: "Plain language, written scopes, and demos you can click. No fog." },
    { title: "Ship, then sharpen", body: "Live beats perfect. We get to production, then we make it excellent." },
  ],
  skills: [
    "Product strategy",
    "UI / UX",
    "Full-stack engineering",
    "Mobile",
    "Cloud & DevOps",
    "AI integrations",
    "Data & analytics",
    "Payments & CRM",
  ],
};

export const communicationStyle = [
  {
    title: "One channel",
    body: "Slack or WhatsApp for day-to-day. Email for decisions. No mystery portals.", // PLACEHOLDER
  },
  {
    title: "Weekly demos",
    body: "Every week you click the real product. If we can’t demo it, it doesn’t count.",
  },
  {
    title: "Written > verbal",
    body: "Scopes, change requests, and launch checklists live in a shared doc — not in someone’s memory.",
  },
];
