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
  "Temporal", "Redis Streams", "Microsoft Graph",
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
      "I build AI agents for Microsoft Teams and email at Intapp. They coordinate tasks across a firm’s tools, keep track of work across conversations, and ask people to approve sensitive actions.",
    impact: ["6 Azure regions", "~1,190 automated tests", "Parallel workflows"],
    responsibilities: [
      "Took the Teams agent from prototype to production as its primary developer. It streams answers with citations and uses Microsoft Graph to handle attachments and OneDrive exports.",
      "Replaced serial email processing with a Temporal workflow per conversation. Independent threads run in parallel while messages within each thread stay in order.",
      "Built private approval cards in Teams. Each decision applies to one tool call, and Redis locks keep two workers from recording the same decision twice.",
      "Stopped the orchestrator from calling the LLM repeatedly on unchanged projects. Added per-tenant call limits and metrics that explain when it runs or skips a model call.",
      "Used asyncio to load tools from up to 10 MCP servers concurrently. Alongside other changes, this helped cut median time to first response in development from 64–91 seconds to about 7 seconds.",
    ],
    skills: [
      "Temporal", "Redis Streams", "Microsoft Graph", "Adaptive Cards",
      "MCP", "OAuth 2.0", "PostgreSQL", "Azure DevOps",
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
