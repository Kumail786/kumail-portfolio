export const profile = {
  name: "Kumail Raza",
  role: "Senior AI Engineer",
  focus: "AI agents and the systems that make them reliable",
  tagline:
    "I take AI from impressive demo to dependable product: customer-support agents, AI estimating tools, and the safety, cost and reliability layers behind them. I measure before I ship, so teams know an AI change helps before customers see it.",
  location: "Karachi, Pakistan (GMT+5)",
  availability: "Remote: full EU workday, about 6 hours of US overlap",
  yearsExperience: "7",
  email: "kumailrawjani900@gmail.com",
  links: {
    github: "https://github.com/Kumail786",
    linkedin: "https://www.linkedin.com/in/kumail-raza-rawjani",
  },
};

export const stats = [
  { value: "7", label: "Years in software" },
  { value: "2,745", label: "Real conversations used to test a support agent before launch" },
  { value: "76% → 96%", label: "Conversations resolved without handing off to a human" },
  { value: "10K+", label: "Active customers on a resale app I built features for" },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "AI / LLM",
    items: ["AWS Bedrock (Claude)", "Bedrock AgentCore", "AG2 / AutoGen", "LangGraph", "Mastra", "Multi-agent orchestration", "Tool calling", "MCP servers"],
  },
  {
    title: "Retrieval & Evaluation",
    items: ["RAG", "Embeddings", "Pinecone", "Replay benchmarks", "LLM judges", "Bedrock Guardrails", "SSE streaming"],
  },
  {
    title: "Backend",
    items: ["Python", "FastAPI", "Node.js", "Express", "REST APIs", "WebSockets", "Microservices"],
  },
  {
    title: "Frontend & Mobile",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "iOS and Android features"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS CDK", "ECS Fargate", "Lambda", "RDS", "S3", "Cognito", "KMS", "Step Functions", "EventBridge", "CloudWatch / X-Ray", "Docker", "GitHub Actions"],
  },
  {
    title: "Data & Ways of Working",
    items: ["PostgreSQL", "Supabase", "MongoDB", "Redis", "SQL", "Eval-gated releases", "Claude Code daily", "Written async communication"],
  },
];

export const marqueeSkills = [
  "AWS Bedrock", "Claude", "AgentCore", "AG2", "LangGraph", "RAG", "MCP", "Evaluation", "Python",
  "FastAPI", "TypeScript", "Next.js", "AWS CDK", "PostgreSQL", "Pinecone", "Docker",
];

export type Job = {
  role: string;
  company: string;
  type?: string;
  period: string;
  location: string;
  points: string[];
  current?: boolean;
};

export const experience: Job[] = [
  {
    role: "Senior AI Engineer",
    company: "BetterFuture Labs",
    period: "2025 – Present",
    location: "Remote",
    current: true,
    points: [
      "Rebuilt a client's AI customer-support agent and tested it on 2,745 real past conversations before launch. Conversations resolved without handing off to a human rose from 76% to 96%, and handoffs to staff fell from 654 to 98.",
      "Built two enterprise AI platforms (Dextruss and Acttov) that serve several client companies from one system, with each company's data kept separate, company sign-in (Microsoft, Google) and the security controls large customers ask for.",
      "Built the AI behind Wave (buildwithwave.com), an estimating tool for property-damage restoration: a contractor describes the job, AI drafts the line items, and a fixed pricing engine does the math so every estimate is consistent and auditable for insurers.",
      "Fixed a long-standing bug in Wave's iPhone room scanner that split multi-room homes into separate drawings, in both the app and its PDF reports.",
      "Most senior engineer on the development team; also delivered features for Qove (AI quality testing) and Casey (AI investigations).",
    ],
  },
  {
    role: "Senior Full-Stack Engineer",
    company: "H2AI (France)",
    period: "2024 – 2025",
    location: "Remote",
    points: [
      "Built Arcade, a shared AI workspace where marketing research teams work on the same documents in real time. It picks between several AI providers, switches automatically if one fails, and tracks AI spend.",
      "Built CLEA, a platform that runs customer research interviews automatically by text or voice, with images and documents, from a single codebase taken to production.",
    ],
  },
  {
    role: "Senior Full-Stack Engineer",
    company: "Urban Treasure",
    period: "Jan 2023 – 2024",
    location: "Remote",
    points: [
      "Built features for the iOS and Android apps of a resale marketplace with 10,000+ active customers, where sellers photograph thrift-store finds and the app lists them on eBay automatically.",
    ],
  },
  {
    role: "Software Developer",
    company: "Kokopelli",
    period: "Jan 2022 – Nov 2022",
    location: "Remote",
    points: ["Built and maintained web applications for a US product team."],
  },
  {
    role: "Software Engineer",
    company: "trades.org",
    period: "Dec 2020 – Dec 2021",
    location: "Earlier role",
    points: [],
  },
  {
    role: "Frontend Developer",
    company: "Element Softworks",
    period: "Apr 2020 – Oct 2020",
    location: "Earlier role",
    points: [],
  },
  {
    role: "Junior Web Developer",
    company: "Panacloud",
    period: "Dec 2019 – Apr 2020",
    location: "Earlier role",
    points: [],
  },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  /** Short honest label: whose product it is and whether it is public. */
  status: string;
  blurb: string;
  /** What the product is. */
  summary: string;
  /** What Kumail personally built or contributed. */
  role: string;
  features: string[];
  stack: string[];
  tags: string[];
  links?: ProjectLink[];
  /** Shown instead of links for private products. */
  privateNote?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "wave",
    name: "Wave",
    tagline: "AI estimating for property restoration",
    category: "Applied AI · Agents",
    status: "Live product · BetterFuture Labs",
    blurb:
      "A contractor describes the job, AI drafts the line items, and a fixed pricing engine does the math, so every estimate is consistent. I built the AI and the floor plans in its iPhone room scanner.",
    summary:
      "Wave is AI estimating software for property restoration, built at BetterFuture Labs. It pairs an iPhone LiDAR scanning app with an AI estimating flow. The product belongs to the company; the parts below are the ones I built.",
    role:
      "I built the line-item code assigner and the refinement agent, where Claude runs the conversation and a deterministic pricing engine does the arithmetic. I also built floor-plan assembly in the iPhone LiDAR scanning app.",
    features: [
      "Line-item code assigner for restoration estimates",
      "Refinement agent: Claude handles the conversation, a deterministic pricing engine does the math",
      "Floor-plan assembly from iPhone LiDAR room scans",
      "Fixed rooms scanned after the app was backgrounded being drawn separately, by rescoring wall matching on overlap, bearing and wall-thickness gap",
      "Same fix shipped in the iOS app and the PDF export",
      "Real device captures used as test fixtures",
    ],
    stack: ["Claude", "LLM agents", "iOS LiDAR scanning", "PDF export"],
    tags: ["Claude", "Agents", "iOS LiDAR"],
    links: [{ label: "buildwithwave.com", href: "https://buildwithwave.com" }],
    accent: "from-violet-500/25 to-fuchsia-400/10",
  },
  {
    slug: "acttov",
    name: "Acttov",
    tagline: "Customer-support agent, tested before launch",
    category: "Applied AI · Evaluation",
    status: "Private platform · BetterFuture Labs",
    blurb:
      "I rebuilt a customer-support agent and only launched it after testing on 2,745 real past conversations. Those resolved without a human handoff went from 76% to 96%.",
    summary:
      "Acttov is a multi-tenant enterprise agent platform at BetterFuture Labs, with a customer-support agent running on it. It is private, so there is no public link.",
    role:
      "I ported the support agent from Mastra to AG2 on AWS Bedrock and built the replay benchmark that gated its launch. I also built the platform itself on Bedrock AgentCore.",
    features: [
      "Replay benchmark of 2,745 production conversations gated the launch",
      "Self-resolution (no human handoff) rose from 76.1% to 96.4%",
      "Escalations fell from 654 to 98: 593 conversations fixed, 36 regressed",
      "LangGraph routing, AG2 agent loops, Pinecone retrieval tools, SSE token streaming",
      "AES-256-GCM secret encryption with key rotation",
      "Bedrock Guardrails and CloudWatch/X-Ray tracing",
    ],
    stack: ["AWS Bedrock (Claude)", "Bedrock AgentCore", "AG2", "Mastra", "LangGraph", "Pinecone", "AWS CDK"],
    tags: ["AG2", "Replay eval", "Bedrock"],
    privateNote: "Private platform, no public link.",
    accent: "from-sky-500/25 to-cyan-400/10",
  },
  {
    slug: "dextruss",
    name: "Dextruss",
    tagline: "AI agent platform for several companies",
    category: "Applied AI · Platform",
    status: "Private platform · BetterFuture Labs",
    blurb:
      "One AI platform serving several client companies, with each company's data kept separate, company sign-in and the security controls large customers ask for.",
    summary:
      "Dextruss is a multi-tenant enterprise agent platform at BetterFuture Labs. It shares its foundations with Acttov. It is private, so there is no public link.",
    role:
      "I built the platform: agent runtime, infrastructure in AWS CDK, the deployment pipeline and the security work needed to pass enterprise reviews.",
    features: [
      "Agents on Bedrock AgentCore with LangGraph routing and AG2 agent loops",
      "Pinecone retrieval tools and SSE token streaming",
      "Tenant isolation across 13+ data models",
      "AWS CDK: ECS Fargate, RDS PostgreSQL, Step Functions, EventBridge, per-tenant KMS",
      "Migration-gated GitHub Actions deployments backed by 75+ automated test suites",
      "SSO across Cognito, Google and Microsoft Entra ID",
    ],
    stack: ["Bedrock AgentCore", "AG2", "LangGraph", "Pinecone", "AWS CDK", "ECS Fargate", "RDS PostgreSQL", "GitHub Actions"],
    tags: ["AgentCore", "Multi-tenant", "AWS CDK"],
    privateNote: "Private platform, no public link.",
    accent: "from-emerald-500/25 to-teal-400/10",
  },
  {
    slug: "support-agent-bench",
    name: "Support agent that hands off less often",
    tagline: "Half the needless escalations to staff",
    category: "Open Source · Customer support",
    status: "Open source · I created it",
    blurb:
      "Tested on 672 realistic customer conversations: it halved needless escalations to human staff while solving just as many customer requests.",
    summary:
      "An AI support agent with safety checks and rules for when to pass a customer to a person, tested against a baseline on a public customer-service benchmark. The repository includes the results that did not improve as well as the ones that did.",
    role: "I created it: the agent, its safety checks, the test runs and the analysis.",
    features: [
      "Needless handoffs to staff fell from 33 to 17 in 180 conversations",
      "Solved about as many customer requests as the original agent",
      "Still made only 5 of the 12 handoffs the tasks required, the same as the original; the next thing to fix",
      "Showed that replaying past conversations, a common pre-launch test, predicts real results only about two thirds of the time",
    ],
    stack: ["Python", "Claude", "tau2-bench"],
    tags: ["AI agents", "Testing", "Open source"],
    links: [{ label: "GitHub", href: "https://github.com/Kumail786/support-agent-bench" }],
    accent: "from-teal-500/25 to-emerald-400/10",
  },
  {
    slug: "llm-gateway-bench",
    name: "Reliability and cost layer for AI products",
    tagline: "Keeps an AI app running when a provider fails",
    category: "Open Source · Reliability",
    status: "Open source · I created it",
    blurb:
      "Served over 1 million requests in a 3-hour test with one in ten provider calls failing: 99.98% succeeded, with zero double charges.",
    summary:
      "A layer that sits between an app and its AI providers. When one provider fails it switches to another, it makes sure a retried request is never billed twice, and it reuses answers to repeated questions to cut spend.",
    role: "I created it: the gateway, the failure tests and the cost analysis.",
    features: [
      "Over 1 million requests in 3 hours, against simulated providers with 10% of calls failing",
      "99.98% of requests succeeded, zero double charges",
      "On 830,000+ real user questions, the estimated saving in AI costs was about 13%",
      "The saving comes from word-for-word repeats only",
    ],
    stack: ["Python", "FastAPI", "Redis", "Prometheus"],
    tags: ["Reliability", "Cost", "Open source"],
    links: [{ label: "GitHub", href: "https://github.com/Kumail786/llm-gateway-bench" }],
    accent: "from-indigo-500/25 to-violet-400/10",
  },
  {
    slug: "mcp-guard",
    name: "Safety layer for AI assistants",
    tagline: "Stops an AI taking harmful actions",
    category: "Open Source · Safety",
    status: "Open source · I created it",
    blurb:
      "Asks a person to approve risky actions and enforces business rules the AI cannot override. In testing it stopped about 80% of 13,400 harmful actions.",
    summary:
      "mcp-guard sits between an AI assistant and the tools it can use. Safe actions pass, risky ones wait for a person, forbidden ones are blocked, and every decision is logged.",
    role: "I created it: the guard, the rule system, the approval flow and the tests.",
    features: [
      "Stopped 79.8% of 13,400 harmful test actions; 2,700 got through, and the repository lists which kinds",
      "Handled more than 5 million actions with no noticeable slowdown",
      "Large refunds and similar actions wait for human sign-off",
      "Every decision is recorded for later review",
    ],
    stack: ["Python", "MCP"],
    tags: ["AI safety", "MCP", "Open source"],
    links: [{ label: "GitHub", href: "https://github.com/Kumail786/mcp-guard" }],
    accent: "from-red-500/25 to-orange-400/10",
  },
  {
    slug: "evalgate",
    name: "Quality check for AI updates",
    tagline: "Blocks AI updates that got worse",
    category: "Open Source · AI quality",
    status: "Open source · I created it",
    blurb:
      "Shows how many test runs a team needs to catch a drop in AI quality before release. In real runs it caught 7 of 10 quality drops with no false alarms.",
    summary:
      "evalgate tests an AI agent before each release and blocks the update if quality dropped. It also shows that the usual single test pass misses most drops, and how many runs are needed instead.",
    role: "I created it: the test runner, the release gate and the study behind it.",
    features: [
      "Worked out across 1.4 million simulated releases how many test runs a team needs",
      "In real runs it caught 7 of 10 quality drops with no false alarms",
      "Its AI grader was checked against 4,600+ human judgments",
    ],
    stack: ["Python", "Claude", "GitHub Actions"],
    tags: ["AI quality", "Release gate", "Open source"],
    links: [{ label: "GitHub", href: "https://github.com/Kumail786/evalgate" }],
    accent: "from-lime-500/25 to-green-400/10",
  },
  {
    slug: "pqcheckup",
    name: "pqcheckup",
    tagline: "Quantum-safe readiness checker",
    category: "Open Source · Security",
    status: "Open source · I created it",
    blurb:
      "Free tool that tells a company whether its website, servers and code are ready for the move to quantum-safe encryption, with step-by-step fixes.",
    summary:
      "pqcheckup checks whether websites, SSH servers and code are ready for post-quantum cryptography. It detects hybrid ML-KEM key exchange, grades A to F with platform-specific fixes, and exports CycloneDX CBOM and SARIF. It is published on PyPI under Apache-2.0.",
    role: "I created it: the scanner, the CLI, the GitHub Action, the hosted web app and the MCP server.",
    features: [
      "Detects hybrid ML-KEM key exchange",
      "Grades A to F with platform-specific fixes",
      "Exports CycloneDX CBOM and SARIF",
      "Runs as a CLI, GitHub Action, hosted web app and MCP server",
      "MCP server listed on Glama",
      "Published on PyPI, Apache-2.0",
    ],
    stack: ["Python", "OpenSSL 3.5", "MCP"],
    tags: ["Python", "MCP", "Open source"],
    links: [
      { label: "pqcheckup.com", href: "https://pqcheckup.com" },
      { label: "GitHub", href: "https://github.com/Kumail786/pqcheckup" },
    ],
    accent: "from-blue-500/25 to-indigo-400/10",
  },
  {
    slug: "qove",
    name: "Qove",
    tagline: "AI end-to-end QA",
    category: "Applied AI · Testing",
    status: "Live product · BetterFuture Labs",
    blurb:
      "A BetterFuture Labs product for AI end-to-end QA. I delivered features for it as part of the engineering team.",
    summary:
      "Qove is an AI end-to-end QA product built at BetterFuture Labs. The product belongs to the company.",
    role: "I was one of the engineers shipping on it, with 100+ commits.",
    features: ["AI end-to-end QA product (qove.ai)", "100+ commits from me"],
    stack: [],
    tags: ["AI QA", "100+ commits"],
    links: [{ label: "qove.ai", href: "https://qove.ai" }],
    accent: "from-rose-500/25 to-pink-400/10",
  },
  {
    slug: "casey",
    name: "Casey",
    tagline: "AI investigations",
    category: "Applied AI · Investigations",
    status: "Live product · BetterFuture Labs",
    blurb:
      "A BetterFuture Labs product for AI investigations. I delivered features for it as part of the engineering team.",
    summary:
      "Casey is an AI investigations product built at BetterFuture Labs. The product belongs to the company.",
    role: "I was one of the engineers shipping on it, with 100+ commits.",
    features: ["AI investigations product (usecasey.com)", "100+ commits from me"],
    stack: [],
    tags: ["AI investigations", "100+ commits"],
    links: [{ label: "usecasey.com", href: "https://usecasey.com" }],
    accent: "from-amber-500/25 to-yellow-400/10",
  },
  {
    slug: "clea",
    name: "CLEA",
    tagline: "Automated customer research interviews",
    category: "Applied AI · Research",
    status: "Private client product · H2AI",
    blurb:
      "Runs customer research interviews automatically, by text or voice, with images and documents. I built it at H2AI and took it to production.",
    summary:
      "CLEA runs research interviews as streaming conversations with Claude. Respondents can answer by voice, image or PDF as well as text. It is a private H2AI product, so there is no public link.",
    role: "I built it on Next.js, FastAPI, Bedrock Claude and AWS CDK, and shipped it to staging and production through GitHub Actions.",
    features: [
      "Streaming Claude research interviews on AWS Bedrock",
      "Voice, image and PDF input",
      "RBAC across 5 roles",
      "19 versioned migrations and 50+ pytest suites",
      "Turborepo monorepo",
      "Deployed to staging and production via GitHub Actions",
    ],
    stack: ["Next.js", "FastAPI", "AWS Bedrock (Claude)", "Turborepo", "AWS CDK", "GitHub Actions"],
    tags: ["Next.js", "FastAPI", "Bedrock"],
    privateNote: "Private client product, no public link.",
    accent: "from-fuchsia-500/25 to-purple-400/10",
  },
  {
    slug: "arcade",
    name: "Arcade",
    tagline: "Shared AI workspace for marketing research",
    category: "Applied AI · Platform",
    status: "Private client product · H2AI",
    blurb:
      "A shared AI workspace where marketing research teams work on the same documents live. It switches AI provider if one fails and tracks spend.",
    summary:
      "Arcade is a collaborative AI workspace for marketing intelligence, with real-time collaboration and artifact editing across 5+ modules. It is a private H2AI product, so there is no public link.",
    role: "I built it on Next.js, FastAPI, MongoDB, Socket.io and Cognito, including the real-time collaboration and the multi-provider LLM routing.",
    features: [
      "Real-time collaboration and artifact editing across 5+ modules",
      "Planner-based routing across 3+ LLM providers (Bedrock, Gemini)",
      "Model fallback and cost tracking",
      "Socket.io for live updates",
      "Cognito auth",
    ],
    stack: ["Next.js", "FastAPI", "MongoDB", "Socket.io", "AWS Cognito", "AWS Bedrock", "Gemini"],
    tags: ["Next.js", "FastAPI", "Multi-LLM"],
    privateNote: "Private client product, no public link.",
    accent: "from-orange-500/25 to-amber-400/10",
  },
];

export const education = {
  degree: "BS, Computer Science",
  school: "University of Karachi",
  period: "2018 – 2022",
  project: "Final-year project: Escrow, a blockchain escrow payments platform that holds buyer funds until delivery is confirmed.",
};

export const openSource = [
  { name: "support-agent-bench", detail: "Support agent that hands off to humans less often.", href: "https://github.com/Kumail786/support-agent-bench" },
  { name: "llm-gateway-bench", detail: "Reliability and cost layer for AI products.", href: "https://github.com/Kumail786/llm-gateway-bench" },
  { name: "mcp-guard", detail: "Safety layer that stops AI assistants taking harmful actions.", href: "https://github.com/Kumail786/mcp-guard" },
  { name: "evalgate", detail: "Quality check that blocks AI updates which got worse.", href: "https://github.com/Kumail786/evalgate" },
  { name: "pqcheckup", detail: "Quantum-safe readiness checker for websites, servers and code.", href: "https://github.com/Kumail786/pqcheckup" },
];
