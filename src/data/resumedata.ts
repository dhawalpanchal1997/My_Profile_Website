export const site = {
  name: "Dhawal Panchal",
  url: "https://dhawalpanchal.vercel.app",
  jobTitle: "Senior Software Engineer, AI/ML",
  email: "dhawalpanchal12@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhawalpanchalcloud/",
  github: "https://github.com/dhawalpanchal1997",
  resumeUrl: "/Dhawal_Panchal_Resume.pdf",
  location: "Dallas, TX • Open to Relocate",
}

export const hero = {
  subheadline:
    "I design agentic workflows, scalable APIs, and full-stack platforms that ship reliably—focused on latency, quality, and real-world impact.",
  optimizeFor: [
    {
      title: "Faster delivery",
      body: "Turning multi-step workflows into reliable systems with lower latency and clearer orchestration.",
    },
    {
      title: "Grounded outputs",
      body: "Improving quality with stronger context handling, structured generation, and enterprise traceability.",
    },
    {
      title: "Adoption at scale",
      body: "Designing around real team workflows so new AI systems fit delivery instead of disrupting it.",
    },
    {
      title: "Measurable outcomes",
      body: "Results I can put numbers on: dossiers in 5–7 minutes, not 1–2 weeks; test generation in 2 minutes, not 20.",
    },
    {
      title: "Safe by default",
      body: "Guardrails for PII safety and other risks on every AI workflow, with a handoff to a person when the system isn't sure.",
    },
    {
      title: "Fits existing tools",
      body: "Teams bots, SharePoint documents, and Zoho, Jira, and Zephyr integrations: AI that plugs into the tools people already use.",
    },
  ],
}

type StarScenario = {
  id: string
  title: string
  short: string
  situation: string
  task: string
  action: string
  result: string
  impact: string
  note?: string
  flow: string[]
}

export const starScenarios: StarScenario[] = [
  {
    id: "01",
    title: "Agentic RPA for Insurance Case Processing",
    short: "Insurance cases",
    situation:
      "Processing one insurance case took about an hour. People read documents, looked up records in web systems, checked business rules, and typed data into mainframe screens.",
    task:
      "Prove that one automated workflow could handle a case from end to end, and send uncertain cases to a person.",
    action:
      "I built the document extraction, web automation, mainframe automation, and the rules and orchestration that connect them. When the system is unsure or finds a mismatch, the case stops for human review before anything is submitted.",
    result:
      "In a proof of concept, processing time dropped from 1 hour to 5–7 minutes per case, at over 96.5% accuracy.",
    impact: "1 hour to 5–7 min",
    note: "Proof of concept",
    flow: ["Documents", "Web records", "Rules", "Mainframe"],
  },
  {
    id: "02",
    title: "Account Dossier for Sales Teams",
    short: "Account dossiers",
    situation:
      "Sales teams built target-account dossiers by hand, an estimated 1–2 weeks of one person's time.",
    task:
      "Automate account research and planning, and deliver it inside Teams so the AI feels like a coworker, not another tool.",
    action:
      "I built an AI pipeline that researches an account in real time from several perspectives, drafts a tailored plan and strategy, and generates next actions. A Teams bot classifies input, identifies the target account, and reuses prior research, with guardrails for PII safety and other risks.",
    result:
      "Dossiers now take 5–7 minutes per target account instead of 1–2 weeks of one person's time, arriving in SharePoint as business-format documents that follow design and marketing guidelines.",
    impact: "5–7 min per account",
    flow: ["Teams bot", "Research", "Strategy", "SharePoint"],
  },
  {
    id: "03",
    title: "Company General AI Assistant",
    short: "AI assistant",
    situation:
      "Employees had day-to-day questions spanning many topics and teams, and needed a direct way to get accurate answers.",
    task:
      "Build one assistant that routes each question to the right expertise, backs answers with evidence, and knows when to hand off to a person.",
    action:
      "I built a team of specialized AI agents behind a supervisor agent that routes each request to the right one, giving each custom tools, MCP integrations, and documents for thorough answers, with guardrails for PII safety and other risks.",
    result:
      "Employees message the bot directly with any query and get an evidence-backed answer, or a handoff to the right point of contact or SME when the bot isn't sure.",
    impact: "Evidence-backed answers",
    flow: ["Question", "Supervisor", "Specialists", "Answer or SME"],
  },
  {
    id: "04",
    title: "Hiring Assistant for HR Teams",
    short: "Hiring",
    situation:
      "ATS scans filtered candidates by keyword selection and percent match with the job summary, screening out a good pool of talented candidates.",
    task:
      "Evaluate candidates holistically against a rubric HR controls, whatever the role or job board.",
    action:
      "I built an AI workflow where a supervisor agent coordinates worker agents for skills, experience, social presence and reviews, and CV matching, then combines them into one score against the HR rubric, with guardrails for PII safety and other risks.",
    result:
      "HR gets a holistic score for technical and non-technical hires alike, with more control over scoring, filtering, and screening, across jobs posted on Zoho Recruit, LinkedIn, and the careers portal.",
    impact: "Holistic rubric scoring",
    flow: ["Candidate", "Supervisor", "Worker agents", "HR score"],
  },
  {
    id: "05",
    title: "Built RAG Pipelines for Complex Enterprise Context",
    short: "RAG pipelines",
    situation:
      "AI workflows needed reliable context from large, unstructured enterprise assets including model files, code, PDFs, Word docs, spreadsheets, Jira attachments, local storage, and Git repositories.",
    task:
      "Give the LLM high-quality, grounded context so downstream generation stayed accurate and domain-aware instead of generic or hallucinatory.",
    action:
      "I created format-specific RAG and ingestion pipelines with tailored chunking, embeddings, retrieval, cleaning, categorization, and relationship preservation across linked enterprise artifacts.",
    result:
      "Output quality improved by 80–90%, and the platform became reliable enough to support large documents, multi-sheet spreadsheets, and cross-linked project data in production workflows.",
    impact: "80–90% quality lift",
    flow: ["Files", "Chunk", "Embed", "Retrieve"],
  },
  {
    id: "06",
    title: "Parallelized GenAI Test Generation",
    short: "Test generation",
    situation:
      "A user-story-to-test-case workflow needed 20 minutes to generate 30–40 test cases with only 30–40% coverage, while each LLM call consumed about 8K tokens.",
    task:
      "Improve coverage, speed, and cost efficiency without losing traceability.",
    action:
      "I redesigned the flow into smaller stages, generated role-based acceptance criteria in one pass, and used an async fan-out/fan-in pattern so scenarios produced test cases in parallel instead of sequentially.",
    result:
      "Turnaround dropped to 2 minutes, coverage rose to 85–90%, and token usage fell from about 8K to 2K per call.",
    impact: "85–90% coverage",
    flow: ["User story", "Criteria", "Parallel calls", "Test cases"],
  },
  {
    id: "07",
    title: "Drove Adoption of GenAI Automation Workflows",
    short: "Adoption",
    situation:
      "Automation testers were hesitant to adopt the GenAI platform because their release process depended on established NIST and Dyna BDD workflows and multiple intermediate artifacts.",
    task:
      "Win stakeholder trust without disrupting delivery timelines or forcing teams to abandon the tools and outputs they depended on.",
    action:
      "I partnered directly with testers, captured their non-negotiable workflow needs, mirrored core NIST and Dyna BDD capabilities inside the GenAI platform, and added AI-assisted model comparison and merge support.",
    result:
      "The platform gained adoption across 50+ testers, cut manual artifact preparation by 40–50%, and improved model comparison and merge efficiency by 60%.",
    impact: "40–50% less manual effort",
    flow: ["User needs", "BDD support", "AI merge", "Adoption"],
  },
  {
    id: "08",
    title: "Scaled Zephyr Ingestion Across Millions of Records",
    short: "Zephyr sync",
    situation:
      "The Zephyr integration had to synchronize deeply hierarchical data from 5–10 REST and ZQL endpoints across 15+ projects over a six-month window.",
    task:
      "Build an ingestion layer that could handle 1–2 million records without throttling APIs or slowing downstream reporting.",
    action:
      "I built an asynchronous ingestion framework with aiohttp and asyncio, added batched concurrent fetching, reused shared HTTP sessions, and leaned on high-volume ZQL queries to reduce unnecessary endpoint calls.",
    result:
      "The integration synchronized 1–2 million records reliably, reduced fetch latency, lowered API overhead, and created a stable base for analytics and traceability at scale.",
    impact: "1–2M records synced",
    flow: ["Zephyr API", "Async fetch", "Batches", "Synced data"],
  },
  {
    id: "09",
    title: "Onboarding AI Assistant",
    short: "Onboarding",
    situation:
      "New hires join different teams with different roles and experience levels, and each needs training that fits plus help when they get stuck.",
    task:
      "Give each new employee a personalized training path with Q&A support and understanding checks at every step.",
    action:
      "I built an assistant that creates curated training milestones from each employee's role, experience, and joining team, answers questions at every step, and quizzes them on each module, correcting wrong answers, with guardrails for PII safety and other risks.",
    result:
      "Every new hire gets a milestone plan built for their role and team, Q&A support at each step, and a check that they understood the module, with corrections when they didn't.",
    impact: "Personalized training paths",
    flow: ["Role", "Milestones", "Q&A", "Quiz"],
  },
  {
    id: "10",
    title: "Employee Time Tracking",
    short: "Time tracking",
    situation:
      "Finance exported timesheets to Excel every week to build reports, project managers tracked hours against project allocation by hand, and nothing validated reported hours against allocation.",
    task:
      "Automate reporting for finance, leads, and PMs, and add a system that validates reported hours.",
    action:
      "I built a timesheet sync pipeline and curated reports with role-specific KPIs, visuals, and views, plus AI compliance reports for invalid hours, missing timesheets, holiday reporting, and invalid or unapproved leaves, with guardrails for PII safety and other risks.",
    result:
      "Finance, team leads, and project managers get weekly, monthly, and date-range reports without manual exports, and compliance exceptions surface automatically.",
    impact: "Automated compliance",
    flow: ["Timesheets", "Sync", "AI checks", "Reports"],
  },
  {
    id: "11",
    title: "Improved Test Data Integrity Across Zephyr and Jira",
    short: "Data cleanup",
    situation:
      "Zephyr and Jira payloads arrived with 50+ nested structures and inconsistent fields, making synchronized test data noisy and hard to trust for reporting.",
    task:
      "Ensure the integration produced clean, meaningful data for downstream analytics and lifecycle tracking.",
    action:
      "I analyzed both payloads, filtered low-value attributes, mapped the fields that mattered for integrity and linkage, and built in-app analytics to expose sync quality, coverage, and traceability gaps.",
    result:
      "The integration became a practical TDLC enabler for 50+ testing teams, improving traceability and giving teams cleaner data for decisions and reporting.",
    impact: "50+ teams supported",
    flow: ["Payloads", "Filter", "Map fields", "Analytics"],
  },
]

export const experience = [
  {
    role: "Senior Software Engineer – AI/ML",
    company: "Kaya Global, Inc",
    location: "Dallas, TX",
    duration: "Sep 2026 – Present",
    focus: "Agentic RPA, finance automation, and onboarding, hiring, and assistant platforms",
    highlights: ["Agentic RPA", "RAG + Multi-Agent", "Zoho APIs", "FastAPI + Next.js"],
    points: [
      "Built an agentic RPA system across web, PDF, SharePoint, and mainframe applications; in a proof of concept, it cut insurance case processing from 1 hour to 5–7 minutes at over 96.5% accuracy.",
      "Built a multi-entity account consolidation solution on Zoho Books and QuickBooks, automating currency conversion, intercompany eliminations, and financial checks.",
      "Engineered an Agentic Onboarding Platform using Python, FastAPI, and Next.js, automating employee provisioning and training workflows to reduce onboarding time by 40%.",
      "Designed an AI Hiring Assistant leveraging RAG and multi-agent orchestration to evaluate candidate profiles, run contextual match scoring against job specs, and accelerate shortlisting.",
      "Developed a General-Purpose Enterprise AI Assistant integrated with internal and Zoho APIs to automate daily employee workflows, including leave applications, payslip retrieval, and policy Q&A.",
      "Built a Centralized Knowledge Hub and launchpad, managing internal applications and their docs, structured onboarding training modules, and dynamic AI-powered FAQs.",
      "Integrated Zoho Timesheets API to create real-time time-tracker compliance dashboards and automated audit reporting across internal engineering teams.",
    ],
  },
  {
    role: "Software Engineer – AI/ML",
    company: "Kaya Global, Inc",
    location: "Dallas, TX",
    duration: "Feb 2025 – Sep 2026",
    focus: "Enterprise AI intelligence platform: multi-agent workflows and RAG ingestion",
    highlights: ["Supervisor–Worker Agents", "RAG Ingestion", "pgvector", "SLM Fine-Tuning"],
    points: [
      "Built an enterprise AI intelligence platform using multi-agent orchestration, RAG pipelines, LLM workflows, and AI-native backend architecture.",
      "Created an account dossier generation workflow for sales teams using Supervisor–Worker agents, routing research tasks across company overview, IT landscape, AI agenda, executive signals, and final dossier synthesis.",
      "Built RAG ingestion pipelines for PDFs, DOCX, Excel/CSV, images, JSON, Java, model files, and feature files using parsing, OCR, chunking, embeddings, metadata enrichment, and pgvector retrieval.",
      "Supported SLM fine-tuning through dataset preparation, synthetic instruction data generation, prompt-response cleanup, validation set design, and base-vs-tuned model evaluation.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Citi",
    via: "Kaya Global, Inc",
    location: "Irving, TX",
    duration: "Mar 2025 – Mar 2026",
    focus: "Enterprise GenAI platform: LangGraph pipelines, RAG, async ingestion",
    highlights: ["LangGraph", "FastAPI", "pgvector Hybrid Search", "Async Fan-out/Fan-in"],
    points: [
      "Architected an enterprise-grade AI test intelligence platform using LLMs, LangGraph, FastAPI, pgvector, and Next.js to modernize end-to-end software testing workflows.",
      "Engineered GenAI pipelines converting Jira, Zephyr, and PRDs into structured Gherkin test cases; re-architected to async fan-out/fan-in processing, cutting generation time from 20 mins to 2 mins and boosting coverage to 85–90%.",
      "Built multi-format RAG pipelines (PDFs, code, sheets) using OCR, semantic chunking, and pgvector hybrid search to deliver highly contextual test scenarios.",
      "Developed async FastAPI microservices featuring CDC-based data sync, task orchestration, and real-time observability to handle high-volume Jira and Zephyr data ingestion.",
      "Specialized in multi-provider LLM routing, structured output validation, database optimization, and scalable AI-driven QA automation.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Community School of the Arts Foundation",
    location: "Dallas, TX",
    duration: "Aug 2024 – Feb 2025",
    focus: "Full-stack event, user, and payment platform for an education nonprofit",
    highlights: ["Full-Stack", "RBAC", "Payments", "API Contracts"],
    points: [
      "Built a full-stack web application for an education nonprofit, streamlining event registration, user management, and digital payment workflows.",
      "Engineered role-based authentication (RBAC) and access controls across frontend interfaces and backend APIs for admins, staff, and end users.",
      "Implemented reusable components, structured API contracts, and scalable database schemas to replace manual event operations and boost reliability.",
      "Managed end-to-end SDLC execution—from requirements and UI/API development to payment gateway integration, deployment support, and technical documentation.",
    ],
  },
  {
    role: "Application Development Analyst",
    company: "Accenture",
    location: "Mumbai, India",
    duration: "Sep 2021 – Jul 2022",
    focus: "SAP configuration and analytics for a major energy company",
    highlights: ["SAP IS-U", "SAP FI", "SAP SD", "Analytics"],
    points: [
      "Handled SAP configuration (IS-U, FI, SD) and supported analytics for a major energy company.",
      "Worked with stakeholders across testing, release, and defect resolution.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "Accenture",
    location: "Mumbai, India",
    duration: "Jul 2019 – Sep 2021",
    focus: "SQL, dashboard reporting, and data migration",
    highlights: ["SQL", "Dashboards", "API Connections", "Data Migration"],
    points: [
      "Developed SQL queries and 5+ dashboard reports with API connections, saving 1–2 hours of daily preparation.",
      "Supported a data migration project for a global insurance client.",
    ],
  },
]

export const education = [
  {
    degree: "MS Information Technology Management",
    school: "University of Texas at Dallas",
    period: "Aug 2022 – Aug 2024",
    honors: "GPA 4.0/4.0 · Scholar with High Distinction",
  },
  {
    degree: "BTech Electronics and Telecommunications",
    school: "KJ Somaiya College of Engineering, Vidyavihar",
    period: "Aug 2015 – Mar 2019",
  },
]
