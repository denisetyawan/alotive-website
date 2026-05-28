import {
  Zap, MessagesSquare, BookOpen, Globe, Layers, BarChart3,
  Network, Target, Users,
  Hand, Unplug, TrendingDown,
  Compass, Blocks, Hammer, Activity,
  type LucideIcon,
} from "lucide-react";

export type Capability = { name: string; desc: string };

export type Service = {
  id: string;
  slug: string;          // route segment: /services/<slug>
  number: string;        // "01"–"06"
  title: string;
  shortTitle: string;    // sidebar subtitle
  positioning: string;   // one-line value prop
  extended: string;      // longer hero description on detail page
  forWho: string;        // single line: who this is for
  metric: string;        // outcome highlight (e.g. "↓ 70% response time")
  icon: LucideIcon;
  capabilities: Capability[];
  outcomes: string[];    // 3–4 bullet outcomes for detail page
  workflow: string[];    // 5-step operational flow shown in the home-page preview
};

export const services: Service[] = [
  {
    id: "automation",
    slug: "intelligent-automation",
    number: "01",
    title: "Intelligent Automation",
    shortTitle: "Self-running operations",
    positioning:
      "Automate repetitive workflows, approvals, and operational tasks before they become extra headcount.",
    extended:
      "Most operations teams hit a ceiling not because of strategy but because of repetitive work. We engineer trigger-based systems that orchestrate qualification, follow-up, approvals, and CRM hygiene so your team operates as if it were twice the size — without the headcount cost.",
    forWho: "For ops leaders scaling output without scaling team size.",
    metric: "↑ 40% process efficiency",
    icon: Zap,
    capabilities: [
      { name: "Business workflow automation",     desc: "End-to-end operational sequences orchestrated through one engine." },
      { name: "AI workflow builder",              desc: "Compose multi-step AI-assisted workflows from a unified canvas." },
      { name: "Approval automation",              desc: "Multi-stage approval chains with audit-grade logging." },
      { name: "Data entry automation",            desc: "Capture, classify, and route inbound data without manual handling." },
      { name: "Operational process automation",   desc: "Cross-team processes orchestrated as one operational system." },
      { name: "Trigger-based task automation",    desc: "Event-driven systems that act on operational signals." },
    ],
    outcomes: [
      "Reclaim 20+ hours per week from repetitive operational work",
      "Reduce process error rates with deterministic workflows",
      "Scale operational throughput without proportional hiring",
    ],
    workflow: ["Form submission", "Data validation", "Approval workflow", "Notification sent", "Logged to system"],
  },
  {
    id: "communication",
    slug: "ai-communication-infrastructure",
    number: "02",
    title: "AI Communication Infrastructure",
    shortTitle: "Customer conversation layer",
    positioning:
      "Unify WhatsApp, web chat, and customer conversations into one AI-assisted operating layer.",
    extended:
      "Customer conversations live in too many places — WhatsApp, email, web chat, social DMs. We engineer a unified communication layer with AI agents handling tier-1, smart routing to the right team, and clean human handoff. Your team works from one inbox; your customers feel one company.",
    forWho: "For revenue and support teams unifying fragmented inbound channels.",
    metric: "↓ 70% response time",
    icon: MessagesSquare,
    capabilities: [
      { name: "Omnichannel inbox",          desc: "Unified workspace for every channel your customers reach you on." },
      { name: "WhatsApp API integration",   desc: "Official Business API deployment with automated workflows." },
      { name: "AI customer support agent",  desc: "Conversational AI that resolves tier-1 inquiries autonomously." },
      { name: "Human handoff",              desc: "Seamless escalation when AI context limits are reached." },
      { name: "Smart routing",              desc: "Intent-based conversation routing to the right team or system." },
      { name: "Shared team inbox",          desc: "Single source of truth for every customer interaction." },
      { name: "Multi-agent collaboration",  desc: "Internal teams collaborate on customer threads in real time." },
    ],
    outcomes: [
      "Cut first-response time by 60–80% across channels",
      "Resolve tier-1 inquiries autonomously, escalate only when needed",
      "Eliminate channel-juggling for support agents",
    ],
    workflow: ["WhatsApp inquiry", "AI qualification", "CRM update", "Sales follow-up", "Dashboard"],
  },
  {
    id: "knowledge",
    slug: "ai-knowledge-systems",
    number: "03",
    title: "AI Knowledge Systems",
    shortTitle: "Operationalized knowledge",
    positioning:
      "Turn SOPs, documents, and internal knowledge into AI assistants your team can actually use.",
    extended:
      "Institutional knowledge dies in shared drives no one searches. We train AI assistants on your SOPs, policies, and operational documents — then deploy them where your team works. Onboarding accelerates, tribal dependency drops, and the right answer is always one query away.",
    forWho: "For teams with deep institutional knowledge trapped in documents.",
    metric: "10× faster onboarding",
    icon: BookOpen,
    capabilities: [
      { name: "SOP-trained AI assistant",       desc: "AI fluent in your operational procedures and policies." },
      { name: "Internal knowledge base AI",     desc: "Natural language access to your full institutional library." },
      { name: "Document intelligence",          desc: "Extract, classify, and act on unstructured document content." },
      { name: "AI search and retrieval",        desc: "Semantic search across all internal systems and content." },
      { name: "Internal AI helpdesk",           desc: "24/7 first-line support for employee operational questions." },
      { name: "Employee support assistant",     desc: "Personal AI for daily operational and admin tasks." },
    ],
    outcomes: [
      "Cut new-hire ramp time from weeks to days",
      "Reduce repeated knowledge-transfer requests on senior staff",
      "Capture and operationalize tribal expertise before it walks out",
    ],
    workflow: ["Upload SOPs / docs", "AI indexing", "Employee asks", "AI answers", "Escalate if uncertain"],
  },
  {
    id: "web-app",
    slug: "website-and-app-development",
    number: "04",
    title: "Website & App Development",
    shortTitle: "Custom digital products",
    positioning:
      "Build high-performance digital products designed around business outcomes, not just interfaces.",
    extended:
      "Generic templates and off-the-shelf SaaS hit their limits fast. We engineer bespoke web and mobile applications, internal tools, and customer portals — designed around the measurable outcomes your business actually needs to move.",
    forWho: "For teams that have outgrown templates and need software engineered to fit.",
    metric: "Zero technical debt",
    icon: Globe,
    capabilities: [
      { name: "Company profile website",  desc: "Editorial-grade marketing sites engineered for conversion." },
      { name: "Landing page",             desc: "Focused single-purpose pages tuned for paid traffic and campaigns." },
      { name: "Web application",          desc: "Scalable browser-based applications with modern architecture." },
      { name: "Mobile application",       desc: "Native and cross-platform apps for operational scale." },
      { name: "Internal tools",           desc: "Bespoke operational tooling for teams that have outgrown SaaS." },
      { name: "Customer portal",          desc: "Self-serve portals that reduce support burden and accelerate retention." },
    ],
    outcomes: [
      "Ship production-grade systems in weeks, not quarters",
      "Eliminate SaaS subscription bloat with bespoke replacements",
      "Own the codebase and the operational intelligence it generates",
    ],
    workflow: ["Business goal", "UX flow", "Build & test", "Integration", "Launch"],
  },
  {
    id: "integration",
    slug: "system-integration",
    number: "05",
    title: "System Integration",
    shortTitle: "Unified operational stack",
    positioning:
      "Connect fragmented tools, databases, and APIs into one reliable operational stack.",
    extended:
      "Your CRM, ERP, payment processor, and WhatsApp all hold pieces of the same operational truth — they just don't talk to each other. We engineer the integration layer that turns fragmented tools into one coherent system, with data flowing where decisions need it.",
    forWho: "For teams running operations across CRMs, ERPs, payment, and messaging tools.",
    metric: "One operational source of truth",
    icon: Layers,
    capabilities: [
      { name: "CRM integration",        desc: "Two-way sync with HubSpot, Salesforce, Pipedrive, and custom CRMs." },
      { name: "ERP integration",        desc: "Connect operational data with NetSuite, Odoo, Xero, and others." },
      { name: "Payment integration",    desc: "Stripe, Xendit, Midtrans, and regional gateway connections." },
      { name: "WhatsApp integration",   desc: "Official Business API connections wired into existing systems." },
      { name: "Database integration",   desc: "Live sync between operational databases and downstream systems." },
      { name: "API integration",        desc: "Custom API orchestration for non-standard internal systems." },
      { name: "Dashboard integration",  desc: "Aggregate metrics from every system into a unified view." },
    ],
    outcomes: [
      "Eliminate manual copy-paste between operational tools",
      "Surface real-time data across CRM, ERP, and messaging",
      "Reduce reconciliation errors with automated sync",
    ],
    workflow: ["Source systems", "API connector", "Data normalization", "Unified workflow", "Dashboard"],
  },
  {
    id: "intelligence",
    slug: "operational-intelligence",
    number: "06",
    title: "Operational Intelligence",
    shortTitle: "Decision-ready data",
    positioning:
      "Transform scattered operational data into dashboards, summaries, and decision-ready insights.",
    extended:
      "Most teams aren't short on data — they're short on signal. We build live dashboards, AI summaries, and KPI tracking that surface what matters, when it matters. Leadership stops waiting for weekly slides; decisions get made on real operational truth.",
    forWho: "For leaders who need real-time visibility into the operations driving revenue.",
    metric: "Real-time decision data",
    icon: BarChart3,
    capabilities: [
      { name: "Live reporting dashboard",         desc: "Real-time operational metrics surfaced where decisions are made." },
      { name: "AI summaries",                     desc: "Auto-generated executive briefings from operational data streams." },
      { name: "Customer analytics",               desc: "Behavioral insights and segmentation across the customer journey." },
      { name: "Workflow performance monitoring",  desc: "Track throughput, bottlenecks, and SLAs across pipelines." },
      { name: "Operational KPI tracking",         desc: "Goal-aligned metrics measured against business outcomes." },
      { name: "Decision support system",          desc: "Data-grounded recommendations for time-sensitive choices." },
    ],
    outcomes: [
      "Replace weekly slide decks with always-current dashboards",
      "Detect operational issues before they hit revenue",
      "Ground every leadership decision in real data",
    ],
    workflow: ["Data sources", "Cleaned metrics", "AI summaries", "KPI dashboard", "Decision support"],
  },
];

export const totalCapabilities = services.reduce((sum, s) => sum + s.capabilities.length, 0);

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

// Problems
export const problems: { title: string; desc: string; icon: LucideIcon }[] = [
  {
    title: "Manual processes",
    desc: "Teams stuck in repetitive work that slows time-to-market and increases the chance of missing growth.",
    icon: Hand,
  },
  {
    title: "Disconnected systems",
    desc: "Siloed tools create data fragmentation, leading to expensive errors and untracked operational expense.",
    icon: Unplug,
  },
  {
    title: "Unscalable operations",
    desc: "Without scalable automation, you're forced to turn down opportunities your internal ops can't service.",
    icon: TrendingDown,
  },
];

// Process steps
export const processSteps: {
  num: string; title: string; desc: string; activities: string[]; icon: LucideIcon;
}[] = [
  {
    num: "01",
    title: "Discover & Align",
    desc: "Two-week operational audit. We map your existing systems, surface friction points, and align on the outcomes that will move your numbers.",
    activities: ["Operations audit", "Cost-of-delay analysis", "Outcomes alignment"],
    icon: Compass,
  },
  {
    num: "02",
    title: "Design & Blueprint",
    desc: "We design the system blueprint — pillars, integrations, data flows — with measurable ROI as the design constraint, not an afterthought.",
    activities: ["System blueprint", "Integration design", "ROI modeling"],
    icon: Blocks,
  },
  {
    num: "03",
    title: "Build & Integrate",
    desc: "Agile delivery cycles ship working systems in weeks. Every milestone is measurable against the target outcomes and stakeholder demos.",
    activities: ["Weekly shipping", "Outcome validation", "Stakeholder demos"],
    icon: Hammer,
  },
  {
    num: "04",
    title: "Launch & Optimize",
    desc: "We stay embedded post-launch — running, tuning, and extending the systems we built so ROI compounds quarter over quarter.",
    activities: ["Ongoing optimization", "KPI monitoring", "Quarterly reviews"],
    icon: Activity,
  },
];

// Proof tabs — 3 categories with their own metric sets
export type ProofMetric = {
  value: number;
  suffix?: string;     // "%", "x", "+", etc.
  prefix?: string;     // "↓", "↑", etc.
  decimals?: number;
  unit?: string;       // " hrs", " /5", etc.
  caption: string;
};

export type ProofTab = {
  id: string;
  label: string;
  blurb: string;
  metrics: ProofMetric[];
};

export const proofTabs: ProofTab[] = [
  {
    id: "automation",
    label: "Automation",
    blurb: "Operational workflows engineered to reclaim time and reduce manual error rates.",
    metrics: [
      { value: 20, suffix: "+", unit: " hrs", caption: "Reclaimed per team / week" },
      { value: 40, suffix: "%",                 caption: "Less manual operational work" },
      { value: 3,  suffix: "×",                 caption: "Faster approval cycles" },
    ],
  },
  {
    id: "communication",
    label: "Communication",
    blurb: "AI-assisted customer conversation infrastructure with measurable response uplift.",
    metrics: [
      { value: 65, suffix: "%", prefix: "↓ ",   caption: "Faster first-response time" },
      { value: 2.4, decimals: 1, suffix: "×",   caption: "More consistent follow-ups" },
      { value: 80, suffix: "%",                 caption: "Lead-qualification accuracy" },
    ],
  },
  {
    id: "internal",
    label: "Internal Tools",
    blurb: "Bespoke dashboards and internal tools that replace fragmented SaaS dependencies.",
    metrics: [
      { value: 3.5, decimals: 1, suffix: "×",   caption: "Faster reporting cycles" },
      { value: 6,                                caption: "SaaS tools consolidated, on avg" },
      { value: 92, suffix: "%",                 caption: "Less spreadsheet dependency" },
    ],
  },
];

// Testimonials
export const testimonials = [
  {
    quote:
      "Alotive replaced six disconnected tools with one operational layer. Our ops team got their week back.",
    name: "Sarah Lim",
    role: "COO, Meridian Holdings",
  },
  {
    quote:
      "We've worked with three agencies before. None thought in systems. Alotive does — and the ROI shows.",
    name: "James Reyes",
    role: "VP Operations, Northgate Group",
  },
  {
    quote:
      "The team didn't just deliver software. They delivered a measurable, durable operational uplift.",
    name: "Priya Nair",
    role: "CFO, Linden Capital",
  },
];

export const clientLogos: { name: string; src?: string; alt?: string }[] = [
  { name: "Meridian" },
  { name: "Northgate" },
  { name: "Linden" },
  { name: "Aperture" },
  { name: "Northwind" },
  { name: "Cascade" },
];

// Differentiators
export const differentiators: { title: string; desc: string; icon: LucideIcon }[] = [
  {
    title: "Systems Thinking",
    desc: "We design connected operational architectures, not point solutions. Every component is built to integrate with the next.",
    icon: Network,
  },
  {
    title: "ROI-First",
    desc: "Every engagement starts with a measurable target. We don't ship features — we ship outcomes that move your numbers.",
    icon: Target,
  },
  {
    title: "Modern Stack",
    desc: "Built on production-grade primitives — modern cloud, modern AI, modern languages. No legacy SaaS lock-in.",
    icon: Layers,
  },
  {
    title: "Long-Term Partnership",
    desc: "We stay embedded after launch. ROI compounds when the team that built the system is the team running it.",
    icon: Users,
  },
];
