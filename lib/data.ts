export const profile = {
  name: "Kumail Raza",
  role: "Senior AI Engineer",
  focus: "LLM agents, evaluation, full-stack",
  tagline:
    "I build production LLM agents and the systems around them: multi-agent orchestration, tool calling, RAG, guardrails and replay-based evaluation, with full-stack delivery in Python, TypeScript and Next.js on AWS.",
  location: "Karachi, Pakistan (GMT+5)",
  availability: "Remote, or relocation to UAE, Saudi Arabia, Qatar",
  yearsExperience: "7",
  email: "kumailrawjani900@gmail.com",
  links: {
    github: "https://github.com/Kumail786",
    linkedin: "https://www.linkedin.com/in/kumail-raza-rawjani",
  },
};

export const stats = [
  { value: "7", label: "Years in software" },
  { value: "2,745", label: "Real conversations replayed before an agent launch" },
  { value: "76% → 96%", label: "Support agent self-resolution after the rebuild" },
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
      "Ported the Acttov customer-support agent from Mastra to AG2 on AWS Bedrock and gated the launch with a replay benchmark of 2,745 production conversations. Self-resolution (no human handoff) rose from 76.1% to 96.4% and escalations fell from 654 to 98, with 593 conversations fixed and 36 regressed.",
      "Built multi-tenant enterprise agent platforms (Dextruss, Acttov) on Bedrock AgentCore: LangGraph routing, AG2 agent loops, Pinecone retrieval tools and SSE token streaming, with tenant isolation across 13+ data models.",
      "Provisioned both platforms in AWS CDK (ECS Fargate, RDS PostgreSQL, Step Functions, EventBridge, per-tenant KMS) and shipped through migration-gated GitHub Actions deployments backed by 75+ automated test suites.",
      "Met enterprise security reviews with SSO across Cognito, Google and Microsoft Entra ID, AES-256-GCM secret encryption with key rotation, Bedrock Guardrails and CloudWatch/X-Ray tracing.",
      "Wave (buildwithwave.com), AI estimating for property restoration: built the line-item code assigner and the refinement agent, where Claude runs the conversation and a deterministic pricing engine does the arithmetic, plus floor-plan assembly in the iPhone LiDAR scanning app.",
      "Traced a scan-merge bug (rooms captured after the app was backgrounded were drawn separately) to wall matching that demanded exact coincidence. Rescored on overlap, bearing and wall-thickness gap and fixed it in both the iOS app and the PDF export, using real device captures as fixtures.",
      "Most senior engineer on the development team. Also shipped on Qove (qove.ai, AI end-to-end QA) and Casey (usecasey.com, AI investigations), 100+ commits each.",
    ],
  },
  {
    role: "Senior Full-Stack Engineer",
    company: "H2AI (France)",
    period: "2024 – 2025",
    location: "Remote",
    points: [
      "Built Arcade, a collaborative AI workspace for marketing intelligence (Next.js, FastAPI, MongoDB, Socket.io, Cognito): real-time collaboration and artifact editing across 5+ modules, with planner-based routing across 3+ LLM providers (Bedrock, Gemini), model fallback and cost tracking.",
      "Built CLEA, a conversational research platform (Next.js, FastAPI, Bedrock Claude, Turborepo, AWS CDK): streaming Claude research interviews with voice, image and PDF input, RBAC across 5 roles, 19 versioned migrations and 50+ pytest suites, deployed to staging and production via GitHub Actions.",
    ],
  },
  {
    role: "Senior Full-Stack Engineer",
    company: "Urban Treasure",
    period: "Jan 2023 – 2024",
    location: "Remote",
    points: [
      "Built iOS and Android features for an eBay-style resale platform with 10K+ active customers, where sellers photograph thrift-store finds and the app creates eBay listings automatically.",
    ],
  },
  {
    role: "Software Developer",
    company: "Kokopelli",
    period: "Jan 2022 – Nov 2022",
    location: "Remote",
    points: ["Built and maintained full-stack web applications for a remote product team."],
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
      "A BetterFuture Labs product for property restoration estimates. I built the line-item code assigner, the refinement agent and floor-plan assembly in the iPhone LiDAR scanning app.",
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
    tagline: "Customer-support agent, launched behind a replay benchmark",
    category: "Applied AI · Evaluation",
    status: "Private platform · BetterFuture Labs",
    blurb:
      "I ported a customer-support agent from Mastra to AG2 on AWS Bedrock and only launched it after replaying 2,745 real conversations. Self-resolution went from 76% to 96%.",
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
    tagline: "Multi-tenant enterprise agent platform",
    category: "Applied AI · Platform",
    status: "Private platform · BetterFuture Labs",
    blurb:
      "An enterprise agent platform on Bedrock AgentCore that I built at BetterFuture Labs, with tenant isolation across 13+ data models.",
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
    slug: "pqcheckup",
    name: "pqcheckup",
    tagline: "Post-quantum readiness scanner",
    category: "Open Source · Security",
    status: "Open source · I created it",
    blurb:
      "My own open source project. It checks websites, SSH and code for post-quantum readiness and runs as a CLI, GitHub Action, web app and MCP server.",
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
      "A BetterFuture Labs product for AI end-to-end QA. I shipped on it as part of the engineering team, with 100+ commits.",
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
      "A BetterFuture Labs product for AI investigations. I shipped on it as part of the engineering team, with 100+ commits.",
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
    tagline: "Conversational research platform",
    category: "Applied AI · Research",
    status: "Private client product · H2AI",
    blurb:
      "A research platform where Claude runs streaming interviews with voice, image and PDF input. I built it at H2AI.",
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
    tagline: "Collaborative AI workspace for marketing intelligence",
    category: "Applied AI · Platform",
    status: "Private client product · H2AI",
    blurb:
      "A real-time AI workspace with planner-based routing across 3+ LLM providers. I built it at H2AI.",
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
  {
    name: "pqcheckup",
    detail: "Creator. Post-quantum readiness scanner (CLI, GitHub Action, web app, MCP server).",
    href: "https://github.com/Kumail786/pqcheckup",
  },
  {
    name: "Edge computer vision",
    detail: "Client proofs of concept: pose estimation and tracking on RTSP streams, profiled to 3.1-3.6x faster; a distilled person re-ID model 4.3x faster end to end on CPU.",
  },
];
