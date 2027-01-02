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
      "I helped build Desks at Intapp. Each Desk has a coordinating agent that assigns work to AI coworkers, tracks dependencies, and brings decisions back to the team.",
    impact: ["Autonomous AI coworkers", "Human approvals", "Episodic memory"],
    responsibilities: [
      "Built Temporal workflows that check task dependencies and skip LLM calls when no project has changed. If someone edits a project while the model is deciding, the workflow discards the outdated decision.",
      "Built autonomous AI coworkers that respond to task assignments and @mentions. A run can pause for up to 24 hours for approval, then resume with permission to execute only the tool call the reviewer saw.",
      "Built long-term user memory with Temporal and pgvector. Retrieval ranks past decisions by relevance and recency within each user’s account and firm. Background jobs check recent deletions before saving a memory again.",
      "Developed a versioned ontology for each firm. Hybrid search maps names and aliases to business entities so agents can apply the right relationships, metrics, and business rules.",
      "Built an orchestrator that can run up to five specialist agents in parallel. They share files but keep separate conversation histories. Replaying the parent run reuses completed results.",
      "Combined BM25 and FAISS rankings with reciprocal rank fusion. Agents can search hundreds of permitted tools without loading every definition into the prompt.",
      "Made agent runs resumable with Redis Streams and PostgreSQL checkpoints. Users can switch devices and pick up a live task without losing progress or starting over.",
      "Parallelized tool discovery across MCP servers with asyncio. This contributed to a drop in median time to first response in development from 64–91 seconds to about 7 seconds.",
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
      "Built agents that searched internal documents and handled IT and operations tickets for Fortune 500 pharma and finance teams.",
    impact: ["100+ tickets/day", "80+ integrations", "10K+ documents"],
    responsibilities: [
      "Built multimodal RAG over 10,000+ documents. Reciprocal rank fusion merged vector and keyword matches from pgvector and BM25, then a cross-encoder reranked the passages.",
      "Connected agents to ServiceNow, Splunk, Kubernetes, and SAP through MCP. The integration layer selected tools per request and used credentials scoped to each client.",
      "Defined specialist agents in configuration files and used LangGraph and DeepAgents to delegate work. The planner kept context on disk between steps.",
      "Compared GPT, Claude, and Gemini on 200+ test cases per client. Our evaluation pipeline scored tool use, task completion, and whether the source documents supported each answer.",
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
