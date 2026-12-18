export type ProjectCategory = "ai-automation" | "coursework" | "research";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  originLabel: string;
  summary: string;
  myRole: string;
  highlights: string[];
  tools: string[];
  githubUrl?: string;
  liveUrl?: string;
  statusNote?: string;
}

export interface WorkflowTrace {
  id: string;
  label: string;
  repoUrl: string;
  promptSnippet: string;
  steps: {
    index: string;
    actor: string;
    title: string;
    detail: string;
    result: string;
  }[];
}

export const PROFILE = {
  name: "Arunavo Das",
  location: "Dhaka, Bangladesh",
  availability: "Available for roles & collaborations",
  email: "dasarunavo30@gmail.com",
  phone: "+880 1685-900181",
  linkedin: "https://www.linkedin.com/in/arunavo-das",
  github: "https://github.com/Arunavo-ProjectIdea",
  cvPath: "./Arunavo_Das_CV.pdf",
  portraitPath: "./arunavo-portrait.jpg",
  heroHeadline: "AI agents, workflow automation, and full-stack web apps",
  heroSubhead:
    "CSE undergraduate at East West University in Dhaka. I own the product idea, architecture direction, specs, prompts, and testing while directing AI coding agents to ship full-stack software and automation tools.",
  languages: "Bangla (Native) · English (Professional)",
  education: [
    {
      school: "East West University",
      degree: "B.Sc. in Computer Science and Engineering",
      period: "2023 – Present",
      note: "Relevant coursework: Software Engineering (CSE412), Systems Analysis & Design (CSE347), Computer Networks (CSE405), UI/UX Design, and Capstone Research (CSE400B).",
    },
    {
      school: "Willes Little Flower School & College",
      degree: "Higher Secondary Certificate (HSC)",
      period: "Completed 2021",
      note: "Completed higher secondary education in Dhaka, Bangladesh.",
    },
    {
      school: "Willes Little Flower School & College",
      degree: "Secondary School Certificate (SSC)",
      period: "Completed 2019",
      note: "Completed secondary school education in Dhaka, Bangladesh.",
    },
  ],
  technicalInterests: [
    "Agentic AI Software Workflows",
    "Autonomous Web & Browser Automation",
    "Local-First LLM Developer Tooling",
    "Interactive Full-Stack Product Engineering",
    "Applied Clinical Machine Learning",
  ],
};

export const CORE_STRENGTHS = [
  {
    name: "AI-assisted full-stack development",
    detail: "Directing AI coding agents from raw product idea to shipped full-stack software",
  },
  {
    name: "AI agents and agentic workflows",
    detail: "Designing multi-step automation loops, tool chains, and MCP servers",
  },
  {
    name: "Prompt engineering and specs",
    detail: "Turning open-ended ideas into clear constraints and verification checks",
  },
  {
    name: "Workflow and web automation",
    detail: "Browser automation, structured extraction, and task orchestration",
  },
  {
    name: "UI/UX and interactive web apps",
    detail: "Building responsive interfaces and 3D/interactive user flows quickly",
  },
  {
    name: "Model Context Protocol (MCP)",
    detail: "Persistent memory and local codebase indexing for coding agents",
  },
];

export const ECOSYSTEM_TOOLS = [
  "Python",
  "TypeScript",
  "JavaScript",
  "SQL",
  "Antigravity",
  "Claude Code",
  "MCP",
  "Ollama",
  "LiteLLM",
  "Vercel AI SDK",
  "Groq",
  "Next.js",
  "React",
  "FastAPI",
  "Playwright",
  "Scrapling",
  "Tailwind CSS",
  "Three.js",
  "Framer Motion",
  "Supabase",
  "PostgreSQL",
  "SQLite",
  "tree-sitter",
  "Vitest",
  "Docker",
  "Git",
  "Vercel",
];

export const VIBE_CODING_PROCESS = [
  {
    step: "01",
    title: "Frame the problem",
    description:
      "Start from a real bottleneck—like coding agents losing context across sessions or scrapers breaking on layout changes—and define what working looks like.",
  },
  {
    step: "02",
    title: "Write the spec and prompt",
    description:
      "Translate the idea into concrete full-stack workflow steps, constraints, and edge cases, then direct AI coding agents to implement clean modules.",
  },
  {
    step: "03",
    title: "Test and push back",
    description:
      "Run the build in real conditions, spot broken interactions or brittle assumptions, and steer the agent until the behavior holds up.",
  },
  {
    step: "04",
    title: "Deploy and ship",
    description:
      "Publish with clean Git history, concise documentation, and live deployments so reviewers and users can try the app directly.",
  },
];

export const WORKFLOW_TRACES: WorkflowTrace[] = [
  {
    id: "hypercrawl",
    label: "HyperCrawl",
    repoUrl: "https://github.com/Arunavo-ProjectIdea/HyperCrawl",
    promptSnippet:
      "Turn a plain-English research prompt into structured web data without writing fragile CSS selectors by hand",
    steps: [
      {
        index: "01",
        actor: "Idea",
        title: "Define the fallback problem",
        detail:
          "Standard scrapers break when markup shifts or basic HTTP requests get blocked.",
        result: "4-tier fetch strategy",
      },
      {
        index: "02",
        actor: "Spec",
        title: "Set workflow and safety rules",
        detail:
          "Specified tiered fetching (HTTP, TLS spoof, Playwright Stealth), prompt sanitization, and SQLite checkpoints.",
        result: "Zero-URL prompt mode",
      },
      {
        index: "03",
        actor: "Agent",
        title: "Build with AI coding agents",
        detail:
          "Directed agents to implement the Python core, Ollama and LiteLLM routing, SSE stream, and 8-tab web dashboard.",
        result: "CLI, API, and Web UI",
      },
      {
        index: "04",
        actor: "Ship",
        title: "Verify and publish",
        detail:
          "Verified crash-recoverable runs, standalone script export, and published the repository on GitHub.",
        result: "17 E2E checks passing",
      },
    ],
  },
  {
    id: "mcp-server",
    label: "Agent Context MCP",
    repoUrl: "https://github.com/Arunavo-ProjectIdea/Agent-Context-MCP-Server",
    promptSnippet:
      "Keep AI coding agents from forgetting prior decisions or re-reading the same codebase files on every fresh session",
    steps: [
      {
        index: "01",
        actor: "Idea",
        title: "Spot context loss while building",
        detail:
          "Fresh agent sessions repeatedly lost architectural decisions, open questions, and active tasks.",
        result: "Cross-session memory",
      },
      {
        index: "02",
        actor: "Spec",
        title: "Design local-first MCP tools",
        detail:
          "Defined a tool-agnostic MCP server using local SQLite memory plus incremental AST symbol indexing.",
        result: "Editor-agnostic setup",
      },
      {
        index: "03",
        actor: "Agent",
        title: "Iterate via vibe coding",
        detail:
          "Directed coding agents to build MCP handlers, tree-sitter indexing for Python, JS, and TS, and simple CLI startup.",
        result: "Local SQLite + AST",
      },
      {
        index: "04",
        actor: "Ship",
        title: "Use in daily workflows",
        detail:
          "Tested across Antigravity, Claude Code, and OpenCode sessions and shared publicly on GitHub.",
        result: "Open-source MCP server",
      },
    ],
  },
  {
    id: "dn-smart-trade",
    label: "DN Smart Trade ERP",
    repoUrl: "https://github.com/Arunavo-ProjectIdea/dn-smart-trade-erp",
    promptSnippet:
      "Build a full-stack customs brokerage and freight web app with role-based views, AI HS-code lookup, and duty calculation",
    steps: [
      {
        index: "01",
        actor: "Idea",
        title: "Scope university full-stack build",
        detail:
          "Planned a complete customs brokerage platform for CSE412 covering Admin, Employee, and Client workflows.",
        result: "3-role web platform",
      },
      {
        index: "02",
        actor: "Spec",
        title: "Map workflows and AI assistant",
        detail:
          "Defined shipment timelines, 7-tax duty calculations, Supabase data rules, and Groq-backed HS-code lookup.",
        result: "Next.js + Supabase",
      },
      {
        index: "03",
        actor: "Agent",
        title: "Ship via AI-assisted development",
        detail:
          "Directed AI coding agents across frontend pages, server actions, database policies, and automated tests.",
        result: "Full-stack app",
      },
      {
        index: "04",
        actor: "Ship",
        title: "Deploy live on Vercel",
        detail:
          "Verified workflows end to end and deployed the full-stack app live for course presentation.",
        result: "Live web deployment",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "hypercrawl",
    index: "01",
    title: "HyperCrawl",
    subtitle: "Autonomous AI web scraping and browser automation app",
    category: "ai-automation",
    categoryLabel: "AI & automation",
    originLabel: "Personal · Vibe-coded",
    summary:
      "Turns natural-language prompts into structured web data using a 4-tier anti-bot fallback chain, crash-recoverable SQLite checkpoints, and a live 8-tab SSE dashboard.",
    myRole:
      "Conceived the product workflow, 4-tier fetch fallback, and safety requirements; directed AI coding agents to build, debug, and test the CLI, API, and dashboard.",
    highlights: [
      "Zero-URL prompt-to-scrape workflow backed by local Ollama or cloud LLM APIs",
      "4-tier fallback chain from Scrapling Fast HTTP up to Playwright Stealth browser automation",
      "Crash-recoverable SQLite checkpoints, 8-tab live SSE dashboard, and 17/17 passing tests",
    ],
    tools: ["AI agents", "FastAPI", "Playwright", "Scrapling", "Ollama", "Python", "Docker"],
    githubUrl: "https://github.com/Arunavo-ProjectIdea/HyperCrawl",
  },
  {
    id: "agent-context-mcp",
    index: "02",
    title: "Agent Context MCP Server",
    subtitle: "Cross-session memory and local code index for AI coding agents",
    category: "ai-automation",
    categoryLabel: "AI & automation",
    originLabel: "Personal · Vibe-coded",
    summary:
      "A local, tool-agnostic Model Context Protocol server giving coding agents persistent working memory and incremental AST symbol lookup across sessions.",
    myRole:
      "Identified the context-loss problem during daily vibe coding, wrote the tool specs, and directed AI agents to build and test it across Antigravity and Claude Code.",
    highlights: [
      "SQLite working memory tracking tasks, decisions, progress logs, and open questions",
      "Incremental local code-structure graph (Python, JS, TS) with symbol and call tracing",
      "Compatible with Antigravity, Claude Code, and OpenCode without cloud dependencies",
    ],
    tools: ["MCP", "AI agents", "Python", "TypeScript", "Prompt engineering"],
    githubUrl: "https://github.com/Arunavo-ProjectIdea/Agent-Context-MCP-Server",
  },
  {
    id: "dn-smart-trade-erp",
    index: "03",
    title: "DN Smart Trade ERP",
    subtitle: "Full-stack customs brokerage and AI web app (CSE412)",
    category: "coursework",
    categoryLabel: "University coursework",
    originLabel: "University team project · Vibe-coded",
    summary:
      "A 4-student East West University full-stack web app exploring customs brokerage workflows with role-based views, AI-assisted HS-code lookup, and a 7-tax customs duty calculator.",
    myRole:
      "Coordinated team scope, product workflows, and AI-assisted full-stack development for the CSE412 software engineering course, deployed live on Vercel.",
    highlights: [
      "Three-role full-stack app (Admin, Employee, Client) backed by Supabase",
      "AI-assisted Harmonized System code lookup, Groq chat assistant, and 7-tax duty calculator",
      "Deployed live on Vercel for university course presentation and walkthroughs",
    ],
    tools: ["Next.js", "TypeScript", "React", "Supabase", "Groq", "Tailwind CSS"],
    githubUrl: "https://github.com/Arunavo-ProjectIdea/dn-smart-trade-erp",
    liveUrl: "https://dn-smart-trade-erp.vercel.app",
  },
  {
    id: "muncho-dinetable",
    index: "04",
    title: "MUNCHO DineTable",
    subtitle: "3D QR table-ordering UI/UX course project",
    category: "coursework",
    categoryLabel: "University coursework",
    originLabel: "UI/UX course project · Vibe-coded",
    summary:
      "An interactive restaurant UI/UX course concept pairing 3D burger visuals and QR table links with synchronized Customer, Kitchen, Waiter, and Owner screens.",
    myRole:
      "Designed the user flow and interface concept for the course assignment, directing AI coding agents to build the 3D scenes and cross-tab sync.",
    highlights: [
      "Interactive 3D menu visuals paired with QR table parameter routing (?table=)",
      "Four role views synchronized live across browser tabs using BroadcastChannel",
      "Built as an interactive UI/UX exploration for university coursework",
    ],
    tools: ["UI/UX design", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    githubUrl: "https://github.com/Arunavo-ProjectIdea/muncho-dinetable",
  },
  {
    id: "ongoing-research",
    index: "05",
    title: "Undergraduate research tracks",
    subtitle: "FractureFuseNet, PRISM-MI, and Parkinson's acoustic screening",
    category: "research",
    categoryLabel: "Ongoing research",
    originLabel: "Work in progress · Not submitted",
    statusNote:
      "All three manuscripts are active university works in progress and are not yet ready for submission.",
    summary:
      "Collaborating with classmates and faculty advisors at East West University on three ongoing undergraduate research manuscripts exploring medical imaging, clinical modeling, and voice screening.",
    myRole:
      "Collaborating on experimental workflows, documentation, and supporting software while learning disciplined empirical evaluation.",
    highlights: [
      "FractureFuseNet: ongoing bone fracture radiograph and MRI study (in progress)",
      "PRISM-MI: B.Sc. CSE400B capstone exploration of myocardial infarction data (in progress)",
      "Parkinson's acoustic screening: cross-lingual voice study and leakage audit (in progress)",
    ],
    tools: ["Research collaboration", "Python", "Documentation"],
  },
];
