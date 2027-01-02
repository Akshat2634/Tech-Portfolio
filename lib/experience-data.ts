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
      "Intapp helps law firms and financial services teams manage client relationships and deals. I build the workflows that coordinate AI coworkers on each Desk.",
    impact: ["Multi-agent orchestration", "Long-term memory", "Human approvals"],
    responsibilities: [
      "Used Temporal to check task dependencies, skip LLM calls on unchanged projects, and discard stale decisions after edits.",
      "Coordinated up to five specialist agents in parallel and reused their completed results when replaying a workflow.",
      "Combined pgvector search with recency ranking so agents recall past decisions within each user’s account and firm.",
      "Parallelized MCP tool discovery, helping cut median time to first response in development from 64–91 seconds to about 7 seconds.",
      "Integrated Microsoft Teams and email for task updates, review requests, and replies.",
    ],
    skills: [
      "LangGraph", "LangMem", "pgvector", "Temporal", "Redis Streams",
      "MCP", "FAISS", "BM25", "LiteLLM", "Azure",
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
