export type Experience = {
  slug: string
  title: string
  company: string
  /** Path under /public, or "" to fall back to a monogram tile. */
  logo: string
  location: string
  period: string
  /** Compact period for minimal/bento layouts, e.g. "2024 — Now". */
  periodShort: string
  /** One-line headline shown in every collapsed/summary view. */
  summary: string
  /** Punchy, quantified outcomes for at-a-glance scanning. */
  impact: string[]
  responsibilities: string[]
  skills: string[]
}

/** Skills rendered as primary (lavender) accents; everything else is secondary. */
export const coreSkills = new Set([
  "RAG", "Hybrid Search", "Cross-Encoder Reranking", "LangGraph", "DeepAgents",
  "MCP", "DeepEval", "RAGAS", "Langfuse", "pgvector", "FastAPI", "Python",
  "Temporal", "Redis Streams", "LangMem", "FAISS", "LiteLLM",
])

export const experiences: Experience[] = [
  {
    slug: "intapp",
    title: "AI Engineer",
    company: "Intapp",
    logo: "/logos/intapp.png",
    location: "Palo Alto, CA",
    period: "July 2026 — Present",
    periodShort: "2026 — Now",
    summary:
      "I built Desks, shared workspaces where a lead agent divides research among AI coworkers, tracks progress, and automatically messages you in Microsoft Teams, Slack, or Outlook when it needs a decision.",
    impact: ["Multi-agent orchestration", "Episodic memory", "Hybrid tool search", "Code sandboxes"],
    responsibilities: [
      "Built episodic memory so agents can recall past decisions and their outcomes across conversations. Each user’s history stays private to their account and firm.",
      "Mapped client aliases, relationships, and business rules into a versioned knowledge model so agents interpret questions using each firm’s own definitions.",
      "Combined BM25 keyword search and FAISS vector search to shortlist up to 10 tools an agent can use, even when a firm connects hundreds.",
      "Built isolated Azure sandboxes where AI agents execute Python, access user files on demand, and persist generated artifacts to Azure Blob Storage using SHA-256 content hashing to sync only modified files.",
    ],
    skills: [
      "LangGraph", "Temporal", "LangMem", "pgvector", "Entity Resolution",
      "BM25", "FAISS", "Python", "Azure Container Apps", "Azure Blob Storage", "SHA-256",
    ],
  },
  {
    slug: "futurepath",
    title: "Founding AI Engineer",
    company: "FuturePath AI",
    logo: "/logos/futurepath.png",
    location: "Cupertino, CA",
    period: "January 2024 — July 2026",
    periodShort: "2024 — 2026",
    summary:
      "Built AI agents that handled 100+ IT and operations tickets a day for Fortune 500 pharma and finance teams.",
    impact: ["100+ tickets/day", "80+ integrations", "10K+ documents"],
    responsibilities: [
      "Built search across 10,000+ documents using pgvector and BM25, then reranked passages with a cross-encoder.",
      "Connected agents to ServiceNow, Splunk, Kubernetes, and SAP via MCP with client-specific credentials.",
      "Orchestrated specialists with LangGraph and DeepAgents, saving the planner’s context to disk between steps.",
      "Benchmarked GPT, Claude, and Gemini on 200+ cases per client, scoring tool use, task completion, and evidence for each answer.",
    ],
    skills: [
      "Hybrid Search", "pgvector", "BM25", "Cross-Encoder Reranking", "MCP",
      "LangGraph", "DeepAgents", "DeepEval", "RAGAS", "Langfuse",
    ],
  },
  {
    slug: "nagarro",
    title: "Software Engineering Intern",
    company: "Nagarro",
    logo: "/logos/nagarro.png",
    location: "Gurugram, India",
    period: "March 2023 — July 2023",
    periodShort: "2023",
    summary:
      "Shipped a full-stack product community platform end-to-end with Java, Spring Boot, Hibernate & Angular.",
    impact: ["End-to-end delivery", "Latency-optimized APIs"],
    responsibilities: [
      "Built a full-stack product community web application end-to-end using Java, Spring Boot, Hibernate, MySQL, and Angular, delivering modular services for user registration, product browsing, and review management.",
      "Designed and implemented RESTful APIs with Spring Boot for user authentication, product search, and review workflows, applying caching and connection pooling to optimize response latency.",
      "Engineered Hibernate ORM data models with MySQL — relational schema design, lazy loading, and indexed queries for product and review entities.",
      "Developed responsive Angular interfaces with component-based architecture, reactive forms, and client-side state management for product browsing and review submission flows.",
    ],
    skills: ["Java", "Spring Boot", "Hibernate", "MySQL", "Angular", "RESTful APIs"],
  },
]
