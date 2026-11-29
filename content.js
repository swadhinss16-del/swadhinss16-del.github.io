/*
 * ─────────────────────────────────────────────────────────────
 *  YOUR RESUME CONTENT — edit this file to update the website.
 * ─────────────────────────────────────────────────────────────
 *  • Text inside **double stars** shows in bold.
 *  • Dates use "YYYY-MM" (e.g. "2022-06"). Use "present" for a current job.
 *    Job lengths ("4 yrs 6 mos") and total years of experience are worked out automatically.
 *  • Bullets in `more` are hidden behind a "Show N more" button.
 *  • Keep the commas between items. If the page goes blank, a comma or quote is probably missing.
 *  • Also replace resume.pdf (and avatar.jpg for a new photo) in this folder.
 *  See README.md for the full guide.
 */
window.CONTENT = {

  /* ---------- Profile header ---------- */
  profile: {
    name: "Swadhin Nayak",
    title: "Senior Software Engineer",
    headline: "Senior Software Engineer @ Microsoft · I build",
    rotatingWords: ["Generative AI products", "accessible experiences", "fast full-stack apps", "cloud-scale services"],
    location: "Bangalore, Karnataka, India",
    email: "swadhin.ss16@gmail.com",
    linkedin: "https://www.linkedin.com/in/swadhin-nayak-504105127/",
    linkedinLabel: "linkedin.com/in/swadhin-nayak",
    currentOrg: { logo: "MS", color: "#2563eb", name: "Microsoft R&D India" },
    school: { logo: "BP", color: "#0f766e", name: "Biju Patnaik University of Technology" },
    openTo: "Consulting, technical advisory & collaborations in GenAI, full-stack and cloud",
    terminal: { role: "Sr. SWE @ Microsoft", loves: ["GenAI", "a11y", "fast UIs"], stack: ["C#", "TS", "Py"], open_to: "collabs" },
  },

  /* ---------- Impact numbers (animated) ---------- */
  impact: [
    { prefix: "$", value: 10, suffix: "M", label: "third-party cost removed" },
    { value: 2, suffix: "M+", label: "daily uses of a Teams feature I built" },
    { prefix: "+", value: 16, suffix: "pts", label: "apply conversion, 22% → 38% via GenAI" },
    { value: 30, suffix: "%", label: "faster careers site performance" },
  ],

  /* ---------- About ---------- */
  about: [
    "I'm a Senior Software Engineer at Microsoft. I lead the team building Microsoft's new in-house careers site, which removed $10M in third-party costs and is 30% faster, more accessible and fully localized.",
    "Recently I've been using Azure OpenAI to build AI features that people actually use. A job recommendation engine raised internal apply conversion from 22% to 38%, and a smart assistant for managers does summarization and intent analysis. I also built the Microsoft Teams name pronunciation feature, which is used over 2 million times a day.",
    "Over 11 years I've worked across healthcare (Cerner), e-commerce and fintech (Siemens), investment banking (JP Morgan) and big tech (Microsoft). I care about accessibility, performance and good engineering practice: testing, threat modeling, BCDR and keeping cloud costs down.",
  ],
  topSkills: ["Generative AI", "AI Agents & MCP", "RAG", "Azure OpenAI", "React / Next.js", "ASP.NET Core", "Microservices", "Azure"],

  /* ---------- Experience (newest first) ----------
     company: true for real employers (counted in "N companies" and shown in Career path). */
  experience: [
    {
      logo: "AI", color: "linear-gradient(135deg,#5b4cdb,#ff6b4a)", company: false,
      title: "AI Engineer & Architect", org: "Independent AI projects", type: "Part-time",
      dateLabel: "Alongside my role at Microsoft",
      bullets: [
        "Founder and architect of **ApplyIQ**, an AI resume engine with a multi-stage LLM pipeline, structured outputs, validators and an eval harness.",
        "Built **multi-agent systems** with MCP servers, A2A and Agent Skills, with human approval before actions.",
        "Built **RAG** with hybrid search, GraphRAG and a RAG testing suite (recall@k, MRR, nDCG, groundedness).",
      ],
      more: [
        "Designed an **AI gateway** with model routing, semantic caching, guardrails and red-teaming.",
        "Automated workflows with Logic Apps, multimodal input and browser agents.",
        "Studied the fundamentals hands-on: transformers, HNSW vector search, LoRA fine-tuning and quantization.",
      ],
      skills: ["Agents", "MCP", "RAG", "Evals", "AI system design", "LLMOps"],
      link: { label: "See projects →", href: "#ai-projects" },
    },
    {
      logo: "MS", color: "#2563eb", company: true, short: "Microsoft",
      title: "Senior Software Engineer", org: "Microsoft R&D India", type: "Full-time",
      start: "2022-06", end: "present", location: "Bangalore, India",
      bullets: [
        "Lead the GCS team building Microsoft's new in-house careers site: it cut **$10M** in third-party costs and is **30% faster**.",
        "Built a GenAI job recommendation engine that lifted apply conversion from **22% to 38%**.",
        "Built the Microsoft Teams name pronunciation feature, with **2M+ daily uses**.",
      ],
      more: [
        "First app in the org to reach **Accessibility Grade B**, reaching the 8% of customers with disabilities.",
        "Built a smart assistant for managers with summarization, intent analysis and domain knowledge.",
        "Drove engineering excellence: integration, performance and load testing, BCDR, threat modeling, Azure cost reduction and API latency.",
      ],
      skills: ["Azure OpenAI", "React", "ASP.NET Core", "Azure", "Accessibility"],
    },
    {
      logo: "JP", color: "#7c5c3b", company: true, short: "JP Morgan",
      title: "Senior Associate", org: "JP Morgan Technology Services", type: "Full-time",
      start: "2021-02", end: "2022-06",
      bullets: [
        "Designed service APIs and a workflow engine for SalesHub pitch-document tracking and validation.",
        "Migrated legacy architecture to the cloud, with **30%** better performance and usability.",
        "Built SMS and email notifications that grew returning customers by **~15%**.",
      ],
      skills: ["Microservices", "AWS", "Workflow engines"],
    },
    {
      logo: "SI", color: "#0e9f9f", company: true, short: "Siemens",
      title: "Senior Software Engineer", org: "Siemens Technology", type: "Full-time",
      start: "2019", end: "2021-02", dateLabel: "2019 – Feb 2021",
      bullets: [
        "Built a loyalty points program that increased e-commerce sales by **10%**.",
        "Built an in-page payment gateway for FD and MF products, reducing customer drop-offs.",
      ],
      more: [
        "Extended India services to the Singapore division, averaging **$100** revenue per application.",
        "Built market-fit and push tools for business users managing e-commerce products.",
      ],
      skills: ["E-commerce", "Payments", "Angular", ".NET"],
    },
    {
      logo: "CE", color: "#1e40af", company: true, short: "Cerner",
      title: "Software Development Engineer", org: "Cerner Corporation", type: "Full-time",
      start: "2016-09", end: "2019-02",
      bullets: [
        "Built a pharmacy ordering system with dose-validation APIs.",
        "Delivered major fixes and improvements to a supply-chain management app, cutting the backlog significantly.",
        "Moved all pharmacy apps to CI/CD, removing manual deployments.",
      ],
      skills: ["Healthcare IT", "CI/CD", "REST APIs"],
    },
    {
      logo: "SP", color: "#9333ea", company: true, short: "SPI",
      title: "Software Development Engineer", org: "SPI Pvt Ltd", type: "Full-time",
      start: "2015-04", end: "2016-08",
      bullets: [
        "Migrated a corporate imports and accounting app from mainframe IDMS to .NET.",
        "Designed a data store **~20% faster** than the existing SQL database.",
      ],
      skills: [".NET", "SQL", "Legacy modernization"],
    },
  ],

  /* ---------- AI projects ----------
     id becomes the section anchor (#proj-<id>). Optional: link: "https://github.com/..." adds a "View project" link. */
  projects: [
    {
      id: "applyiq", logo: "IQ", color: "linear-gradient(135deg,#5b4cdb,#ff6b4a)",
      name: "ApplyIQ", subtitle: "Founder & architect · AI SaaS · In development",
      summary: "Users keep one master career profile, and ApplyIQ creates a tailored resume for every job they apply to. The design rule is that **the LLM proposes and code decides**: AI handles the language, and deterministic code checks every claim against the user's real profile, so nothing is invented.",
      bullets: [
        "A 9-stage pipeline: resume parsing, job-description analysis, skill mapping, rewriting, validation and DOCX/PDF export.",
        "Structured outputs validated with zod, with an automatic repair retry. Prompts are versioned and results cached.",
        "A provider abstraction with **fast/quality model tiers**, chosen by an eval harness, with a cost budget of about $0.05 per resume.",
        "Eight validator rules plus an **LLM semantic check** against the source facts. Every AI run is logged with tokens, latency and cost.",
        "Postgres row-level security, and raw uploads deleted within 7 days.",
      ],
      tags: ["Next.js 15", "TypeScript", "LLM pipeline", "Structured output", "Evals", "Supabase", "Vitest"],
    },
    {
      id: "agentops", logo: "AO", color: "linear-gradient(135deg,#7c3aed,#06b6d4)",
      name: "AgentOps Copilot", subtitle: "Personal project · Multi-agent system",
      summary: "A team of AI agents for engineering operations. An orchestrator plans each task and hands it to specialist agents for incident triage, cloud cost analysis and release notes.",
      bullets: [
        "Specialist agents call internal systems through **MCP servers** (Azure DevOps, monitoring, cost APIs) and delegate to each other over **A2A**.",
        "Runbooks are packaged as **Agent Skills** that agents load on demand. Agents keep long-term memory of past incidents.",
        "A reasoning model plans and smaller models run the simple steps. **Human approval** in Teams is required before anything changes.",
        "Agent tests replay simulated incidents and score task success and tool-call accuracy.",
      ],
      tags: ["Microsoft Agent Framework", "Semantic Kernel", "MCP", "A2A", "Agent Skills", "Azure OpenAI"],
    },
    {
      id: "rag", logo: "KR", color: "linear-gradient(135deg,#059669,#3b82f6)",
      name: "Enterprise Knowledge RAG", subtitle: "Personal project · RAG + evaluation",
      summary: "Ask questions over internal docs, wikis and PDFs and get cited answers, with an evaluation suite that shows how good the answers actually are.",
      bullets: [
        "Structure-aware chunking and metadata, with **hybrid search** (BM25 + vectors) and semantic reranking on Azure AI Search.",
        "**GraphRAG** for questions that span many documents, and an agentic retriever that rewrites queries and does multi-hop lookups.",
        "**RAG testing**: a golden question set scored on recall@k, MRR, nDCG, groundedness and relevance, using RAGAS and Azure AI Foundry evaluations, and run in CI.",
        "OpenTelemetry tracing of every retrieval and model call.",
      ],
      tags: ["Azure AI Search", "pgvector", "GraphRAG", "RAGAS", "AI Foundry", "OpenTelemetry"],
    },
    {
      id: "gateway", logo: "GW", color: "linear-gradient(135deg,#0f766e,#22c55e)",
      name: "AI Gateway & Guardrails", subtitle: "Personal project · Reference architecture",
      summary: "One secure entry point for every AI call in an organization. It's a reference architecture for running LLMs safely and at a sensible cost.",
      bullets: [
        "**Model routing** by task and cost, failover between providers, rate limits and per-team cost dashboards on Azure API Management.",
        "A Redis **semantic cache** for repeated questions.",
        "**Guardrails**: prompt-injection detection, PII redaction and content-safety filters.",
        "A **red-team** suite of adversarial prompts runs on every release.",
      ],
      tags: ["Azure API Management", "Redis", "Content Safety", "AI system design"],
    },
    {
      id: "flow", logo: "FP", color: "linear-gradient(135deg,#db2777,#f97316)",
      name: "FlowPilot Automation", subtitle: "Personal project · AI workflow automation",
      summary: "Automates back-office requests from end to end: emails, voice notes and screenshots become structured, routed tickets.",
      bullets: [
        "Logic Apps and Service Bus pipelines that use an LLM to classify, extract and route requests.",
        "**Multimodal** input: speech-to-text for voice notes and vision for screenshots.",
        "A **browser agent** handles a legacy portal with no API. Risky steps wait for human approval.",
      ],
      tags: ["Logic Apps", "Service Bus", "Multimodal", "Computer use"],
    },
    {
      id: "lab", logo: "AL", color: "linear-gradient(135deg,#1e40af,#8b5cf6)",
      name: "AI Algorithms Lab", subtitle: "Personal project · Fundamentals",
      summary: "Hands-on experiments to understand how modern AI works underneath, not just how to call an API.",
      bullets: [
        "A small **transformer** built from scratch to understand attention and tokenization.",
        "**HNSW** vector search implemented and benchmarked against brute force and FAISS on speed and recall.",
        "**LoRA fine-tuning** and quantization of a small model for intent classification, compared with prompting on precision, recall and F1.",
      ],
      tags: ["Python", "PyTorch", "HNSW", "LoRA", "Quantization"],
    },
  ],

  /* ---------- Education ---------- */
  education: [
    { logo: "BP", color: "#0f766e", school: "Biju Patnaik University of Technology", degree: "B.Tech, Electronics & Telecommunication", years: "2010 – 2014" },
  ],

  /* ---------- Honors & awards ----------  count: how many times (used for the "N awards" total) */
  awards: [
    { icon: "🏆", count: 3, title: "Beacon Award ×3", where: "Microsoft · three in a row", text: "For delivering exceptional products: the job recommendation engine and the GCS careers site." },
    { icon: "🚀", count: 1, title: "People's Choice: Global Hackathon", where: "Microsoft · 2023", text: "Voted the favourite project at Microsoft's company-wide hackathon." },
    { icon: "⭐", count: 1, title: "Spot Award", where: "JP Morgan Technology Services", text: "For the smooth migration of the CB and TS lines of business into one." },
    { icon: "🎖️", count: 2, title: "Excellence Award ×2", where: "Siemens Technology", text: "Including one for extraordinary performance in a quarter." },
  ],

  /* ---------- Skills ----------
     Each category becomes a tab in the Skills card ("All" is built automatically).
     The first category is the one shown when the page loads. */
  skills: {
    "Generative AI": ["Azure OpenAI", "Prompt engineering", "Structured output", "Summarization", "Intent analysis", "AI recommendation systems", "Reasoning models", "Multimodal & voice AI", "Fine-tuning (LoRA, distillation, DPO)", "Small models & quantization", "Azure AI Foundry", "Azure AI Services", "Azure ML"],
    "Agents & Automation": ["Agentic AI", "Multi-agent systems", "Microsoft Agent Framework", "Semantic Kernel", "LangGraph", "MCP servers", "Tool use / function calling", "Agent Skills", "A2A protocol", "Agent memory", "Computer-use & browser agents", "Human-in-the-loop", "AI workflow automation", "AI-assisted development"],
    "RAG & Retrieval": ["RAG", "Context engineering", "Embeddings", "Vector databases", "Azure AI Search", "pgvector", "Hybrid search (BM25 + vector)", "Reranking", "Chunking & ingestion", "GraphRAG", "Knowledge graphs", "Agentic RAG"],
    "AI Testing & Evals": ["LLM evaluation", "RAG testing", "RAGAS", "Recall@k / MRR / nDCG", "Groundedness & faithfulness", "LLM-as-judge", "Golden datasets", "Prompt regression testing", "Agent testing", "OpenTelemetry tracing", "AI observability"],
    "AI Concepts & Algorithms": ["Transformers & attention", "Tokenization", "Embeddings & cosine similarity", "HNSW / IVF vector search", "Sampling (temperature, top-p)", "Classification & clustering", "Precision / recall / F1", "Ranking algorithms"],
    "AI Architecture & LLMOps": ["AI system design", "AI gateway", "Model routing & failover", "Semantic caching", "Cost & latency optimization", "LLMOps", "Prompt versioning", "Model lifecycle & A/B testing"],
    "AI Security": ["AI guardrails", "Prompt-injection defense", "Red-teaming", "PII protection", "Content safety", "Responsible AI", "EU AI Act awareness"],
    "Frontend": ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Redux", "Redux Saga", "MobX", "Micro-frontends", "jQuery"],
    "Backend": ["C#", "ASP.NET Core", "ASP.NET MVC", "Entity Framework", "Node.js", "Express", "Python", "SignalR", "Redis", "Nginx", "Microservices", "REST APIs"],
    "Data": ["SQL Server", "PostgreSQL", "Cosmos DB", "MongoDB", "DynamoDB", "Elasticsearch", "Azure Storage"],
    "Cloud": ["Azure", "AKS", "App Service", "Functions", "Logic Apps", "Service Bus", "Key Vault", "AAD / Entra ID", "AWS EC2", "S3", "Lambda", "RDS", "Elastic Beanstalk"],
    "DevOps": ["Docker", "Kubernetes", "Azure DevOps", "Terraform", "Bicep", "Jenkins", "GitHub Actions", "Travis CI", "SonarQube", "CI/CD"],
    "Practices": ["TDD", "BDD", "Agile / Scrum", "Threat modeling", "BCDR", "Accessibility", "Performance & load testing"],
  },
};
