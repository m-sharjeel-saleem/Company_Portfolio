import { site as biz } from "./content";

/** The engineering section of heysharry.dev: personal and studio projects, written up for engineers and hiring teams. */
export const eng = {
  github: biz.github,
  linkedin: biz.linkedin,
  credly: biz.credly,
  email: biz.email,
  whatsapp: biz.whatsapp.replace(/\D/g, ""),
  cv: "/Sharjeel-Saleem-CV.pdf",
};

export const wa = (text: string) => `https://wa.me/${eng.whatsapp}?text=${encodeURIComponent(text)}`;

export type Shot = { src: string; alt: string; w: number; h: number; kind?: "browser" | "phone" | "plain" };
export type Status = { label: string; tone: "code" | "request" | "private" | "paused" };

export type CaseStudy = {
  slug: string;
  group: GroupId;
  name: string;
  short: string;
  year: string;
  platform: string;
  lead: string;
  facts: [string, string][];
  problem: string;
  solution: string;
  flow: { t: string; s: string }[];
  flowTitle: string;
  decisions: { t: string; d: string }[];
  features: string[];
  stack: string[];
  shots: Shot[];
  status: Status;
  links: { label: string; href: string }[];
};

export type GroupId = "agents" | "automation" | "mobile" | "rag" | "vision";

export const groups: { id: GroupId; no: string; name: string; line: string }[] = [
  { id: "agents", no: "01", name: "Agents and dev tools", line: "Multi-agent systems that review code, with checks that keep the AI honest." },
  { id: "automation", no: "02", name: "Automation", line: "Event-driven workers and agent pipelines that run without anyone watching." },
  { id: "mobile", no: "03", name: "Mobile apps", line: "Native iOS and Android apps with AI where it helps, and plain code where it matters." },
  { id: "rag", no: "04", name: "Document AI", line: "Answers from your own documents, with sources you can check." },
  { id: "vision", no: "05", name: "Vision and ML", line: "Models that see and predict, wrapped in tools people can use." },
];

const gh = (repo: string) => `${eng.github}/${repo}`;

export const cases: CaseStudy[] = [
  {
    slug: "casara",
    group: "agents",
    name: "CASARA",
    short: "Security review for pull requests that grounds AI agents in real scanner findings",
    year: "2026",
    platform: "GitHub app and web dashboard",
    lead: "A GitHub-native pull request reviewer that runs five security scanners, hands their findings to specialist AI agents as evidence, and blocks risky merges automatically.",
    facts: [["5", "deterministic scanners"], ["7", "specialist and review agents"], ["1,200", "PR benchmark dataset"]],
    problem: "AI code reviewers sound confident and are often wrong. Plain scanners are reliable but noisy, and neither one tells a team which finding actually matters before a merge.",
    solution: "CASARA runs CodeQL, Semgrep, Trivy, Bandit and Gitleaks first, then gives their findings to specialist agents as verified grounding. A critic agent challenges every claim, a triage agent ranks what is left by real-world exploitability, and the result lands on the pull request as a GitHub check that passes or blocks the merge.",
    flowTitle: "From pull request to merge decision",
    flow: [
      { t: "Pull request opened", s: "GitHub webhook" },
      { t: "Five scanners run", s: "CodeQL, Semgrep, Trivy, Bandit, Gitleaks" },
      { t: "Specialist agents review", s: "Security, logic, AI-code, privacy, IaC" },
      { t: "Critic and triage", s: "Challenge claims, rank by EPSS and KEV" },
      { t: "Risk score", s: "Calibrated composite score" },
      { t: "GitHub check", s: "Pass, or block the merge" },
    ],
    decisions: [
      { t: "Scanners first, AI second", d: "Agents only reason about findings a deterministic tool already produced, which cuts the false positives that make teams ignore AI reviewers." },
      { t: "A critic in the loop", d: "A separate agent argues against each finding before it reaches the developer. Anything it cannot defend is dropped." },
      { t: "Rank by exploitability, not severity", d: "EPSS and CISA KEV data push issues that are actually exploited in the wild to the top of the list." },
    ],
    features: [
      "GitHub-native: results appear as a check and a pull request comment",
      "Automatic merge blocking through the GitHub Checks API",
      "Calibrated composite risk score per pull request",
      "Longitudinal developer profiles to spot repeat patterns",
      "Public 1,200-PR benchmark dataset for evaluation",
      "Dashboard, findings inbox, policy editor and rule calibration",
    ],
    stack: ["Python", "FastAPI", "Multi-agent LLMs", "CodeQL", "Semgrep", "Trivy", "Bandit", "Gitleaks", "GitHub Checks API", "Next.js", "SQLite"],
    shots: [
      { src: "/engineering/casara-pr.webp", alt: "CASARA comment on a GitHub pull request, blocking a merge with two critical findings", w: 1440, h: 780, kind: "browser" },
      { src: "/engineering/casara-dashboard.webp", alt: "CASARA dashboard with posture grade, blocked merges and live review feed", w: 1440, h: 1060, kind: "browser" },
      { src: "/engineering/casara-inbox.webp", alt: "CASARA findings inbox", w: 1440, h: 1060, kind: "browser" },
      { src: "/engineering/casara-detail.webp", alt: "CASARA review detail for a single pull request", w: 1440, h: 1060, kind: "browser" },
    ],
    status: { label: "Private code, walkthrough on request", tone: "private" },
    links: [],
  },
  {
    slug: "codeatlas",
    group: "agents",
    name: "CodeAtlas",
    short: "A team of AI agents that explains and reviews any public GitHub repository",
    year: "2026",
    platform: "Web app and API",
    lead: "Point CodeAtlas at a public GitHub repository and a team of agents maps its architecture, answers questions about the code and runs a verified security, performance and logic review, with every step and cost visible.",
    facts: [["6", "agents in one LangGraph pipeline"], ["MCP", "GitHub integration"], ["Live", "token, latency and cost trace"]],
    problem: "Reading an unfamiliar codebase takes days, and AI chat over code tends to invent functions that do not exist.",
    solution: "A router agent classifies each question, a retriever runs hybrid search over the code in pgvector, three reviewers work in parallel, and a critic checks every finding against the actual source before it is shown. The dashboard streams each agent step with its token use, latency and cost.",
    flowTitle: "How a question is answered",
    flow: [
      { t: "Question or review request", s: "Any public GitHub repo" },
      { t: "Router", s: "Classifies the intent" },
      { t: "Retriever", s: "Hybrid search over pgvector" },
      { t: "Three reviewers", s: "Security, performance, logic in parallel" },
      { t: "Critic", s: "Verifies each finding against the source" },
      { t: "Streamed answer", s: "With trace, tokens and cost" },
    ],
    decisions: [
      { t: "Verify before showing", d: "The critic agent rereads the source for every finding, so the review does not cite code that is not there." },
      { t: "GitHub through MCP", d: "Repository access goes through the Model Context Protocol, which keeps tools swappable and permissions explicit." },
      { t: "Hard cost caps", d: "Each session has a spending limit and prompt-injection defences, because the input is code written by strangers." },
    ],
    features: [
      "Chat with any public repository",
      "Architecture map of modules and dependencies",
      "Parallel security, performance and logic review",
      "Hybrid RAG over code with pgvector",
      "Prompt-injection defence and per-session cost caps",
      "Next.js dashboard streaming every agent step",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Google Gemini", "pgvector", "Supabase", "Redis", "MCP", "Next.js", "TypeScript"],
    shots: [],
    status: { label: "Code on GitHub", tone: "code" },
    links: [{ label: "Code on GitHub", href: gh("CodeAtlas") }],
  },
  {
    slug: "github-workflow-automation",
    group: "automation",
    name: "GitHub Workflow Automation",
    short: "An event-driven service that reviews every pull request and comments fixes inline",
    year: "2026",
    platform: "Backend service",
    lead: "A webhook service that wakes up on every pull request, runs parallel Claude agents in background workers, and leaves inline comments with ready-to-use fix prompts.",
    facts: [["HMAC", "verified, idempotent webhooks"], ["3", "parallel review agents"], ["SSE", "live notifications via Redis"]],
    problem: "Review automation that runs inside the request cycle times out, double-processes retried webhooks and loses work when a worker crashes.",
    solution: "FastAPI verifies each GitHub webhook signature and records it once, Celery workers pick up the job and run LangGraph agents in parallel on the diff, and results come back as inline review comments. Redis pub/sub streams progress to anyone watching.",
    flowTitle: "From webhook to inline comment",
    flow: [
      { t: "GitHub webhook", s: "Signature checked with HMAC" },
      { t: "Stored once", s: "Idempotency key in PostgreSQL" },
      { t: "Queued", s: "Celery background worker" },
      { t: "Agents in parallel", s: "Static, logic and security" },
      { t: "Inline comments", s: "With fix prompts on the diff" },
      { t: "Live status", s: "Redis pub/sub to SSE" },
    ],
    decisions: [
      { t: "Idempotent by design", d: "GitHub retries webhooks. Each delivery is keyed and stored once, so a retry never produces duplicate reviews." },
      { t: "Work off the request path", d: "The webhook returns immediately and the slow AI work runs in Celery, so GitHub never sees a timeout." },
      { t: "Comments people can act on", d: "Every finding is attached to the exact line, with a fix prompt the developer can paste into their editor." },
    ],
    features: [
      "FastAPI webhook listener with HMAC verification",
      "Celery workers running LangGraph agents in parallel",
      "Diff analysis through the GitHub API",
      "Inline review comments with fix prompts",
      "Real-time notifications over Redis pub/sub and SSE",
    ],
    stack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "LangGraph", "Claude API", "GitHub API"],
    shots: [],
    status: { label: "Code on GitHub", tone: "code" },
    links: [{ label: "Code on GitHub", href: gh("Github_Workflow_Automation") }],
  },
  {
    slug: "ai-research-analyst",
    group: "automation",
    name: "AI Research Analyst",
    short: "Five agents that plan, research, write and fact-check a report on any topic",
    year: "2026",
    platform: "CLI pipeline",
    lead: "A five-agent pipeline that takes a topic and returns a sourced research report, with a critic agent that sends the draft back for revision when it finds claims the research does not support.",
    facts: [["5", "agents with conditional routing"], ["40+", "tool calls per run"], ["1,000–1,500", "word reports"]],
    problem: "Single-prompt research gives fluent text with no way to tell which claims came from a source and which were made up.",
    solution: "A planner breaks the topic down, a researcher makes dozens of tool calls to search, read and save notes, an analyst synthesises with confidence levels, a writer drafts, and a critic cross-checks the draft against the saved research. LangGraph routes the report to publish or back for revision.",
    flowTitle: "Topic to checked report",
    flow: [
      { t: "Topic", s: "One line from the user" },
      { t: "Planner", s: "Breaks it into questions" },
      { t: "Researcher", s: "Search, read, save notes" },
      { t: "Analyst", s: "Synthesis with confidence levels" },
      { t: "Writer", s: "1,000–1,500 word report" },
      { t: "Critic", s: "Publish, or send back to revise" },
    ],
    decisions: [
      { t: "Notes are the source of truth", d: "The researcher saves structured notes as it goes, and the critic checks the report against those notes rather than against its own memory." },
      { t: "A loop, not a line", d: "Conditional routing lets the critic send the report back, so weak drafts are fixed before anyone reads them." },
      { t: "Narrow agents", d: "Each agent has one job and its own tools, which makes failures easy to trace to a single step." },
    ],
    features: [
      "Planner, researcher, analyst, writer and critic agents",
      "Autonomous web search, page extraction and note saving",
      "Hallucination check against the saved research",
      "Publish or revise routing in LangGraph",
    ],
    stack: ["Python", "Claude API", "LangGraph", "LangChain", "DuckDuckGo search", "BeautifulSoup"],
    shots: [],
    status: { label: "Code on GitHub", tone: "code" },
    links: [{ label: "Code on GitHub", href: gh("Automated_AI_Research_Analyst") }],
  },
  {
    slug: "fitcore",
    group: "mobile",
    name: "FitCore",
    short: "A native iOS app that builds a personal meal plan and training week",
    year: "2026",
    platform: "iOS app (SwiftUI) with a FastAPI backend",
    lead: "A native iOS fitness and nutrition app that turns a short onboarding into a full Monday-to-Sunday meal plan and training week, with AI used only where it is safe to use it.",
    facts: [["2,319", "backend tests passing"], ["82", "foods in the meal catalogue"], ["68", "exercises with offline guides"]],
    problem: "Most AI fitness apps let a language model invent calorie and macro numbers, which is the one part that has to be exact.",
    solution: "Every number comes from a deterministic engine: Mifflin-St Jeor for base metabolism, an activity multiplier and a goal-adjusted deficit or surplus. Claude only screens free-text health answers, picks ingredient combinations from a fixed catalogue and names the meals. If Claude is unavailable, a fallback composer still produces a plan.",
    flowTitle: "Onboarding to weekly plan",
    flow: [
      { t: "Onboarding", s: "Body, goals, food preferences" },
      { t: "Health screening", s: "Claude reads free-text answers" },
      { t: "Targets", s: "Deterministic calories and macros" },
      { t: "Meal plan", s: "4 meals a day from 82 foods" },
      { t: "Training week", s: "68 exercises, scaled loads" },
      { t: "iOS app", s: "Offline guides for every movement" },
    ],
    decisions: [
      { t: "AI never sets a number", d: "Calories, macros, sets and reps are calculated in code. The model only chooses and names things from a fixed list." },
      { t: "A plan always generates", d: "A deterministic fallback composer means the app works even when the AI provider is down." },
      { t: "No third-party iOS dependencies", d: "SwiftUI with MVVM and a repository layer keeps the app small and easy to maintain." },
    ],
    features: [
      "Full onboarding with health screening",
      "Weekly meal plan with AI-named dishes",
      "Weekly training plan with sets, reps and loads",
      "Offline exercise and meal preparation guides",
      "Sign in with Apple, email verification and account deletion",
    ],
    stack: ["Swift", "SwiftUI", "MVVM", "FastAPI", "Python", "Async SQLAlchemy", "Supabase", "PostgreSQL", "Anthropic Claude", "Render"],
    shots: [{ src: "/engineering/fitcore.webp", alt: "FitCore iOS screens: today view, meal plan and workouts", w: 1024, h: 1024, kind: "plain" }],
    status: { label: "TestFlight on request", tone: "request" },
    links: [],
  },
  {
    slug: "baatcheet",
    group: "mobile",
    name: "BaatCheet",
    short: "A multilingual AI chat platform on web, Android and iOS",
    year: "2024–2025",
    platform: "Web, Android (Kotlin) and iOS (Swift)",
    lead: "An AI assistant that works in Urdu, Roman Urdu, Hindi and English, built three times: a React web app, a native Android app and a native iOS app, all on one streaming backend.",
    facts: [["3", "platforms, all native"], ["7", "specialised AI modes"], ["4", "languages, including Roman Urdu"]],
    problem: "Most AI assistants treat Urdu and Roman Urdu as an afterthought, and most side projects stop at a web demo.",
    solution: "One Node.js backend routes each message to the right mode and model provider and streams the answer over SSE. The web app is React and TypeScript, the Android app is Kotlin with Jetpack Compose, and the iOS app is Swift with SwiftUI, each following its platform's own patterns.",
    flowTitle: "One backend, three native clients",
    flow: [
      { t: "Message in", s: "Urdu, Roman Urdu, Hindi or English" },
      { t: "Mode router", s: "Chat, code, research, image and more" },
      { t: "Model provider", s: "Groq, OpenRouter, DeepSeek, Gemini" },
      { t: "Streamed reply", s: "Server-sent events" },
      { t: "Clients", s: "React web, Kotlin Android, Swift iOS" },
    ],
    decisions: [
      { t: "Native, not wrapped", d: "Android uses Compose, Room, Hilt and Clean Architecture. iOS uses SwiftUI, CoreData and Face ID. Each feels like it belongs on the phone." },
      { t: "Several model providers", d: "Routing across providers keeps the app working when one is slow or down, and keeps costs low." },
      { t: "Offline first on mobile", d: "Conversations are stored locally, so history loads instantly and survives a bad connection." },
    ],
    features: [
      "Seven AI modes: chat, code, research, image, tutor, creative, maths",
      "Voice chat with text-to-speech",
      "Image generation with several models",
      "Team workspaces with admin, moderator and viewer roles",
      "Offline storage on Android (Room) and iOS (CoreData)",
      "Distributed through Firebase App Distribution and TestFlight",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Kotlin", "Jetpack Compose", "Hilt", "Room", "Swift", "SwiftUI", "CoreData", "SSE"],
    shots: [
      { src: "/engineering/baatcheet-web.webp", alt: "BaatCheet web home page: Your AI that speaks your language", w: 1600, h: 739, kind: "browser" },
    ],
    status: { label: "Code on GitHub, app builds on request", tone: "code" },
    links: [
      { label: "Web code", href: gh("BaatCheet") },
      { label: "Android code", href: gh("BaatCheet_Android") },
      { label: "iOS code", href: gh("BaatCheet_iOS") },
    ],
  },
  {
    slug: "docuchat",
    group: "rag",
    name: "DocuChat AI",
    short: "Chat with PDFs and images, with every answer tied to its source",
    year: "2025",
    platform: "Web app",
    lead: "Upload PDFs or images and ask questions about them. Answers stream back with citations to the exact document they came from.",
    facts: [["70 / 30", "semantic and keyword search"], ["1,000", "character chunks, 200 overlap"], ["RLS", "row-level security per user"]],
    problem: "Pure vector search misses exact terms like invoice numbers and names, and answers without sources cannot be trusted.",
    solution: "Documents are OCR'd, chunked and embedded into PostgreSQL with pgvector. Retrieval blends 70% semantic search with 30% keyword matching, Gemini answers from the retrieved chunks only, and each answer shows its sources with relevance scores.",
    flowTitle: "Upload to cited answer",
    flow: [
      { t: "Upload", s: "PDF or image" },
      { t: "Extract and chunk", s: "OCR, 1,000 chars, 200 overlap" },
      { t: "Embed", s: "text-embedding-3-small" },
      { t: "Store", s: "PostgreSQL with pgvector" },
      { t: "Hybrid search", s: "70% semantic, 30% keyword" },
      { t: "Cited answer", s: "Gemini, streamed with sources" },
    ],
    decisions: [
      { t: "Hybrid retrieval", d: "Keyword matching catches exact references that embeddings blur, so questions about specific numbers and names still work." },
      { t: "Sources on every answer", d: "Each reply lists the documents it used with a relevance score, so a user can check it in seconds." },
      { t: "Security in the database", d: "Row-level security in Supabase means one user's documents can never appear in another user's search." },
    ],
    features: [
      "PDF and image upload with OCR",
      "Streaming answers over SSE",
      "Source citations with relevance scores",
      "Google sign-in and conversation history",
      "Analytics dashboard",
    ],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "pgvector", "Google Gemini", "OpenAI embeddings", "shadcn/ui"],
    shots: [{ src: "/engineering/docuchat.webp", alt: "DocuChat AI conversation about a PDF with a cited source", w: 1480, h: 816, kind: "browser" }],
    status: { label: "Code on GitHub, demo paused", tone: "paused" },
    links: [{ label: "Code on GitHub", href: gh("docuchat-ai") }],
  },
  {
    slug: "autopilot-pro",
    group: "vision",
    name: "Autopilot Pro",
    short: "Camera-based detection of vehicles, pedestrians, lights and signs",
    year: "2024",
    platform: "Python models with a web dashboard",
    lead: "A road safety system that uses YOLOv8 on ordinary camera feeds to detect vehicles, pedestrians, traffic lights and signs, as a low-cost alternative to LIDAR and radar.",
    facts: [["93%", "detection accuracy"], ["50 ms", "response time"], ["4", "detection models"]],
    problem: "LIDAR and radar make driver assistance expensive. Cameras are cheap, but only if the detection is fast and accurate enough to act on.",
    solution: "Separate YOLOv8 models detect light and heavy vehicles, pedestrians, traffic lights and traffic signs. A web dashboard lets anyone test each model live and see its performance.",
    flowTitle: "Camera frame to alert",
    flow: [
      { t: "Camera frame", s: "Standard HD camera" },
      { t: "YOLOv8 models", s: "Vehicles, pedestrians, lights, signs" },
      { t: "Classify", s: "Light or heavy vehicle, sign type" },
      { t: "Alert", s: "About 50 ms end to end" },
      { t: "Dashboard", s: "Live testing and model stats" },
    ],
    decisions: [
      { t: "One model per task", d: "Separate detectors for each object type were easier to train, test and improve than one model for everything." },
      { t: "Cameras over sensors", d: "Designing for ordinary cameras keeps the hardware cost close to zero." },
      { t: "Testable in the browser", d: "The dashboard lets non-engineers try each model on their own images." },
    ],
    features: [
      "Light and heavy vehicle detection and classification",
      "Pedestrian, traffic light and traffic sign detection",
      "Live model testing in a web dashboard",
      "Per-model performance view",
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "React", "TypeScript"],
    shots: [{ src: "/engineering/autopilot.webp", alt: "Autopilot Pro dashboard with detection accuracy and response time", w: 1600, h: 901, kind: "browser" }],
    status: { label: "Code on GitHub, demo paused", tone: "paused" },
    links: [{ label: "Code on GitHub", href: gh("Autopilot-pro") }],
  },
];

export const bySlug = (slug: string) => cases.find((c) => c.slug === slug);

/** Search result titles: the name plus what someone would search for, kept near 50 characters. */
export const seoTitle: Record<string, string> = {
  casara: "CASARA: AI Security Review for Pull Requests",
  codeatlas: "CodeAtlas: Multi-Agent Code Review for GitHub",
  "github-workflow-automation": "GitHub PR Review Automation with Claude Agents",
  "ai-research-analyst": "AI Research Analyst: A Five-Agent Report Pipeline",
  fitcore: "FitCore: iOS Meal Plan and Training App",
  baatcheet: "BaatCheet: Urdu AI Chat for Web, Android and iOS",
  docuchat: "DocuChat AI: Chat with PDFs, with Cited Answers",
  "autopilot-pro": "Autopilot Pro: Road Object Detection with YOLOv8",
};

export const experiments: { name: string; what: string; group: string; stack: string; href?: string }[] = [
  { name: "Multi-Agent Code Reviewer", what: "Logic, security and performance agents with a supervisor and a precision and recall test suite", group: "Agents", stack: "LangGraph, Claude, PyGithub", href: gh("Automated_Code_Reviewer") },
  { name: "GitHub MCP Server", what: "Model Context Protocol server that gives AI tools safe access to repos, PRs and issues", group: "Agents", stack: "TypeScript, MCP, GitHub API", href: gh("github-mcp-server") },
  { name: "CodeSentinel AI", what: "AI-assisted code review aimed at OWASP Top 10 issues", group: "Agents", stack: "TypeScript, Claude, GitHub Actions" },
  { name: "Omnichannel Content Repurposer", what: "Turns a YouTube transcript into a blog post, X thread and LinkedIn post", group: "Automation", stack: "LangGraph, Claude", href: gh("Autoamted_Omnichannel_Content_Repurposer") },
  { name: "AI Dev Updates", what: "News for AI developers from 29 sources, categorised by Llama 3 with two-layer caching", group: "Automation", stack: "Next.js, Groq", href: gh("AI_News_Reporter") },
  { name: "HealthScribe AI", what: "Turns messy health documents into structured, reviewable summaries", group: "Document AI", stack: "React, FastAPI, OpenAI" },
  { name: "DocConverter Pro", what: "In-browser document conversion across 15+ formats", group: "Document AI", stack: "React, TypeScript", href: gh("Doc-Converter-pro") },
  { name: "ImagePro", what: "In-browser image conversion, editing and OCR", group: "Document AI", stack: "React, WebAssembly", href: gh("Image-pro") },
  { name: "Learn RAG from Basics", what: "A RAG pipeline built step by step for engineers, with a Streamlit UI", group: "Document AI", stack: "Python, ChromaDB, Groq", href: gh("Learn_RAG_from_Basics") },
  { name: "Student Performance Predictor", what: "Seven regression models compared, best one served through Flask", group: "ML", stack: "scikit-learn, XGBoost, Flask", href: gh("student-performance-predictor") },
  { name: "Face Recognition Attendance", what: "Attendance by face recognition with a desktop app and MySQL", group: "ML", stack: "OpenCV, Tkinter, MySQL" },
  { name: "ModelScope AI", what: "Compares and recommends LLMs, with an API playground and cost calculator", group: "Web", stack: "React 19, Groq", href: gh("ModelScope_AI") },
  { name: "LLM Foundations", what: "A 14-chapter course from tokenisation to agents, with 30 interview questions", group: "Web", stack: "HTML, CSS, JavaScript", href: gh("Learn_LLM_foundations_from_Basics") },
  { name: "StudyFlow", what: "Gamified learning with AI-generated quizzes and leaderboards", group: "Web", stack: "React, TypeScript" },
  { name: "LangGraph ChatBot", what: "Streaming chatbot with Wikipedia and arXiv tools", group: "Web", stack: "LangGraph, Groq", href: gh("Langgraph-ChatBot") },
  { name: "Prompt Craft Cursor", what: "Role-based rules and system prompts for the Cursor editor", group: "Web", stack: "Prompt engineering", href: gh("prompt_craft_cursor") },
];

export const experience = [
  {
    role: "AI Developer",
    org: "Roar Global",
    href: "https://roar.global/",
    when: "Oct 2026 – Present",
    where: "Singapore, remote contract",
    points: [
      "Work on CreatorFlow, a live Australian creator marketplace: the website, the mobile app, Stripe Connect payouts, and the AI and integration layer.",
      "Put LLM agents and automation into client operations through REST APIs and webhooks, in place of manual review work.",
    ],
  },
  {
    role: "AI Automation Engineer",
    org: "Apex AI",
    when: "Apr 2026 – Present",
    where: "Sydney, remote, part-time",
    points: [
      "Build and deploy AI agents and voice agents that run daily client work in sales, support and the back office.",
      "Scope with stakeholders, write evals before shipping, and hand over every deployment with a runbook and monitoring.",
    ],
  },
  {
    role: "Full-Stack AI Engineer",
    org: "Sideline Technologies",
    href: "https://sidelineagency.nl/",
    when: "Jul 2025 – Oct 2026",
    where: "Islamabad, on-site",
    points: [
      "Main Android developer in the team behind HockeyFood, Lulu, Trainingsmanager and House of Tennis, for Dutch sports clubs and coaches.",
      "Built chat, scheduling and video features in Kotlin and Jetpack Compose, connected to REST and real-time backends.",
      "Shipped every two weeks with product and design, across web and mobile.",
    ],
  },
  {
    role: "Applied AI Engineer",
    org: "ReactiveSpace",
    when: "May 2025 – Jun 2025",
    where: "Islamabad, on-site",
    points: ["Built a Next.js and TypeScript web app, and an NLP chatbot for lead qualification that writes to a structured database."],
  },
  {
    role: "Python Developer Intern",
    org: "Dataventiv LLC",
    when: "Jul 2024 – Sep 2024",
    where: "United States, remote",
    points: ["Built a Python Modbus simulator for testing without hardware.", "Built SCADA dashboards in Ignition Perspective for real-time industrial data."],
  },
];

export const skills: [string, string[]][] = [
  ["AI and agents", ["Claude API", "OpenAI", "Gemini", "LangGraph", "LangChain", "MCP", "RAG", "pgvector", "ChromaDB", "Tool use", "Structured output", "Evals", "Guardrails", "Voice agents"]],
  ["Automation", ["n8n", "Make", "Zapier", "Webhooks", "Celery", "Redis", "REST APIs", "Microsoft Graph", "Stripe"]],
  ["Web and backend", ["TypeScript", "Python", "Next.js", "React", "Node.js", "FastAPI", "PostgreSQL", "Supabase", "BigQuery"]],
  ["Mobile", ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "React Native"]],
  ["ML and vision", ["YOLOv8", "OpenCV", "scikit-learn", "PyTorch", "Pandas"]],
  ["Delivery", ["Git", "GitHub Actions", "CI/CD", "Docker", "Vercel", "Cloudflare", "Netlify", "Render"]],
  ["AI-assisted development", ["Claude Code", "Claude Desktop with MCP", "Cursor", "GitHub Copilot"]],
];

export const certifications = [
  { name: "Claude Certified Architect – Foundations", by: "Anthropic", when: "2026", href: eng.credly, featured: true },
  { name: "Google Cloud Certified Program – GenAI", by: "Google Cloud", when: "Mar 2026" },
  { name: "Discover the Art of Prompting", by: "Coursera", when: "Mar 2026" },
  { name: "Maximize Productivity with AI Tools", by: "Coursera", when: "Mar 2026" },
  { name: "The Data Analyst Course", by: "Udemy", when: "Jul 2026" },
  { name: "Python 101 for Data Science", by: "IBM Cognitive Class", when: "Jul 2024" },
  { name: "Postman API Fundamentals Student Expert", by: "Postman", when: "Jun 2024" },
];
