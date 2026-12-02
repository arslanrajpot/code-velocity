/**
 * Portfolio content. Every fact here was taken from the founder's published
 * portfolio (https://arslan-arshad.netlify.app/) or from the linked source
 * repositories. Do not add metrics, clients or outcomes that are not verified.
 *
 * Attribution rules:
 * - "founder-experience": built by the founder while employed elsewhere.
 * - "independent": built independently by the founder, not for a client.
 * - "client": a verified Code Velocity client engagement (none yet).
 *
 * `plain` is the version for non-technical readers: keep it free of jargon.
 */

import type { Project } from "./project-types";
import { CATEGORIES, type Category } from "./project-types";

export * from "./project-types";

const PORTFOLIO = {
  label: "Founder portfolio",
  href: "https://arslan-arshad.netlify.app/",
};

const allProjects: Project[] = [
  {
    slug: "ai-market-research-platform",
    name: "AI Market Research Platform",
    plain: {
      audience: "Consulting and research teams that produce market reports for their clients.",
      problem:
        "Each report took an analyst four or more hours of searching, reading and writing. Off-the-shelf AI tools were no shortcut: they filled the gaps with made-up facts.",
      built:
        "A team of AI \"researchers\" that gathers real sources, checks its own findings for gaps, and writes a structured, client-ready report.",
      result:
        "A report that took four hours now takes under ten minutes. The platform went out to more than eight enterprise clients.",
    },
    category: "AI & Automation",
    categories: ["AI & Automation", "Web Applications"],
    attribution: {
      type: "founder-experience",
      context:
        "Built by our founder, Arslan Arshad, in a previous full-time role. Shown as founder experience, not as a Code Velocity client engagement. The linked repository is published by the founder.",
    },
    period: "2023 – 2024",
    tagline: "Four hours of research, done in ten minutes.",
    summary:
      "An AI research team-in-a-box that gathers sources, checks its findings and writes client-ready market reports in minutes.",
    overview:
      "A research platform that automates market research from start to finish. It gathers evidence, checks it and writes a polished, structured report, and every insight comes from a real source, not from an AI's memory.",
    challenge:
      "Manual market research took analysts four hours or more per report. Generic LLM research tools were no shortcut: they tend to hallucinate or produce shallow, generic output that can't be put in front of enterprise clients.",
    solution:
      "A coordinated set of AI “researchers”, each with one job: plan, gather evidence, combine findings, critique, write. They only work from sources they actually found. Teams generate, review and manage reports in a simple web app.",
    features: [
      "Covers the whole research job: planning, gathering evidence, combining findings, critique and writing",
      "Works from real sources it has found, including live web data, never from the AI's memory",
      "Checks how strong its evidence is and searches again before writing anything weak",
      "Report templates for different kinds of research and analysis",
      "Report history, search and analytics for the whole team",
      "Secure sign-in, including Google login",
    ],
    approach: [
      "Agents are separated by responsibility instead of one long prompt. A Scout plans the research and gathers evidence (including live web data), a Synthesizer structures findings, a Critic reviews them for gaps and weak evidence, and a Reporter writes the final report. Each piece is easier to debug and extend.",
      "Confidence scoring sits between retrieval and generation: when the context is weak, the query is rewritten automatically before anything gets written.",
      "The graph uses SQLite-backed LangGraph checkpointing so long-running research jobs can resume reliably.",
      "The FastAPI backend keeps services and agents separate, validates every request with Pydantic, and uses Redis caching with SQLAlchemy persistence.",
    ],
    stack: [
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Pinecone",
      "Groq",
      "LLaMA",
      "HuggingFace embeddings",
      "React",
      "Redis",
      "Docker",
    ],
    outcomes: [
      { value: "10 min", label: "Per report, down from 4+ hours of analyst time" },
      { value: "8+", label: "Enterprise clients the platform was rolled out to" },
    ],
    outcomeSummary:
      "The automated workflow completes in under ten minutes and was rolled out to more than eight enterprise clients while the founder worked on it.",
    signal: { value: "10 min", label: "Per research report, down from 4+ hours" },
    systems: [
      {
        id: "research-agent",
        label: "Multi-agent RAG",
        title: "Plan, retrieve, check, then generate.",
        summary:
          "The pipeline plans the research task, retrieves grounded context, checks its confidence, and only then writes the report.",
        steps: [
          { title: "Research request", detail: "A market question and report template" },
          { title: "Scout agent", detail: "Plans the research and gathers evidence" },
          { title: "Pinecone retrieval", detail: "Semantic chunking and vector search" },
          { title: "Confidence scoring", detail: "Rewrites the query if retrieval is weak" },
          { title: "Synthesize & critique", detail: "Merges findings, then checks for gaps" },
          { title: "Reporter agent", detail: "Structured report via FastAPI + React" },
        ],
        decisions: [
          "Weak evidence triggers an automatic rewrite of the search, never a made-up answer.",
          "One job per agent, which makes each easier to debug and extend.",
          "Checkpointed graph state so long-running research jobs resume rather than restart.",
        ],
      },
    ],
    repo: "https://github.com/arslanrajpot/Research_analyst",
    repoTree: `backend/
├── agents/        scout · enhanced_scout · synthesizer · critic · reporter
├── routers/       FastAPI route definitions
├── services/      business logic
├── models/        data models
├── db/            database layer
├── tools/         agent tools (web retrieval)
└── main.py        FastAPI entrypoint
frontend/src/
├── components/    UI components
├── context/       auth and research state
├── pages/         dashboard · generator · reports · profile
└── services/      API client`,
    gallery: [],
    sources: [
      PORTFOLIO,
      { label: "Repository README", href: "https://github.com/arslanrajpot/Research_analyst" },
    ],
  },
  {
    slug: "candor",
    name: "Candor",
    plain: {
      audience:
        "Job seekers. The same approach suits any business that has to sift a large daily flow of listings, leads or applications.",
      problem:
        "Hundreds of new job postings arrive every week. Reading each one properly is a full-time job, and running AI over all of them gets slow and expensive.",
      built:
        "An assistant that checks company career pages every morning, throws out obvious mismatches with simple rules, has AI score the rest against a real CV, and prepares tailored drafts. A person always presses the final button.",
      result:
        "Over a quarter of the backlog (186 of 692 postings) was cleared automatically at zero AI cost, and a hand check found no wrong rejections. What's left is a short daily list worth reading.",
    },
    category: "AI & Automation",
    categories: ["AI & Automation", "Web Applications"],
    attribution: {
      type: "independent",
      context:
        "Designed, extended and operated by our founder, Arslan Arshad. Candor is built on career-ops, an open-source (MIT-licensed) job-search engine. The product layer described here is our founder's work: the daily automation, the rules pre-filter, the low-cost Gemini worker, cloud scheduling, the secured web dashboard and the multi-user RoleScore tool. That's roughly 7,000 lines of code across 121 files. It is not a client engagement.",
    },
    period: "2026",
    tagline: "Hundreds of postings in. A shortlist worth your time out.",
    summary:
      "An AI job-search assistant that scans company career pages every morning, scores each role honestly against a real CV, drafts the paperwork, and never presses submit on its own.",
    overview:
      "Candor turns an open-source job-search engine into a product that runs itself: it checks job boards every morning, sorts out clear mismatches with simple rules, has AI score the rest, and prepares a short digest and draft applications, all behind a password-protected dashboard. It also includes RoleScore, a separate tool where anyone can score their fit for a job.",
    challenge:
      "A serious job search is a triage problem. Hundreds of postings arrive across company boards, most are a poor fit, and each one deserves an honest read and a tailored CV. Doing that by hand doesn't scale, and sending every posting through an AI model costs real money and time, even when a simple rule would have ruled it out.",
    solution:
      "A daily routine that does the cheap work first: simple fixed rules throw out clear mismatches before any AI is used, then AI scores what's left, writes a short digest and prepares drafts. The dashboard is password-protected, and the same routine can run on free cloud servers, with personal data kept in a separate, private store.",
    features: [
      "Checks company career pages and job boards every morning",
      "Simple rules throw out clear mismatches before any AI cost",
      "AI scoring, a daily digest and draft applications, all chained automatically",
      "Honest scoring against a real CV, with gaps flagged and stale postings caught",
      "Never submits on its own: forms are prefilled, a person presses apply",
      "Password-protected dashboard that locks out repeated guessing",
      "RoleScore: a separate tool where anyone can score their fit for a job with their own AI account",
      "Runs on its own every morning, on a home computer or free cloud servers",
    ],
    approach: [
      "Rules before models: a deterministic pre-filter encodes only the clear-cut cases (location restrictions, on-site-only roles, out-of-scope titles), and any exemption signal such as \"remote\" always blocks a skip. Applied to the real backlog, it cleared 186 of 692 postings (27%) with zero false positives on manual review. The rules are covered by 43 tests.",
      "A low-cost AI path: a direct Gemini API worker runs the daily sweeps on a free API key. The model gets no tool access at all. Scripts read the inputs and write the outputs themselves, so there is nothing for it to misuse.",
      "Fail fast, not slow: automation that previously could hang for hours on a usage limit now stops immediately and reports why.",
      "Security on the public dashboard: a single-password gate with per-client and global login throttling, and safe redirects so the login can't be abused to send people elsewhere.",
      "RoleScore keeps users apart: each account's AI key is encrypted at rest (AES-256-GCM), sign-in is by single-use magic link, and evaluation and sign-in requests are rate-limited.",
      "Public code, private data: the cloud workflow checks out a separate private repository for personal data, runs, and commits results back. Nothing personal is ever committed to the public fork.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Google Gemini",
      "Playwright",
      "SQLite",
      "GitHub Actions",
      "Tailscale",
    ],
    outcomes: [
      { value: "27%", label: "Of job postings filtered out by simple rules, before any AI cost (186 of 692)" },
      { value: "0", label: "Wrong rejections found when those automatic decisions were checked by hand" },
      { value: "Daily", label: "Runs on its own every morning. Nobody has to press start" },
    ],
    outcomeSummary:
      "A job search that runs itself every morning: simple rules clear the obvious mismatches, AI reads only what needs judgment, and a person makes every final decision.",
    signal: { value: "27%", label: "Of job postings filtered out by simple rules, before any AI cost" },
    systems: [
      {
        id: "daily-pipeline",
        label: "Daily pipeline",
        title: "Cheap work first, AI only where it counts.",
        summary:
          "Every morning the pipeline scans, filters with rules, and only then spends AI effort. It ends with drafts a person reviews and sends.",
        steps: [
          { title: "Morning scan", detail: "Career pages and job boards" },
          { title: "Rules pre-filter", detail: "Clear mismatches removed at zero cost" },
          { title: "AI triage", detail: "Remaining roles scored against the CV" },
          { title: "Daily digest", detail: "A short list of roles worth reading" },
          { title: "Draft applications", detail: "Tailored CV and cover letter" },
          { title: "You press apply", detail: "Prefilled, never auto-submitted" },
        ],
        decisions: [
          "Deterministic rules run before any model, and an exemption signal always blocks a skip.",
          "The AI worker has no tool access; scripts handle every read and write.",
          "Submitting an application is always a human action.",
        ],
      },
      {
        id: "rolescore",
        label: "RoleScore",
        title: "Multi-user, bring your own key.",
        summary:
          "A separate tool inside Candor where anyone can paste a resume once and score their fit for any job description, using their own AI provider.",
        steps: [
          { title: "Magic-link sign-in", detail: "Single-use, 15-minute link" },
          { title: "Resume, once", detail: "Stored per account" },
          { title: "Own AI key", detail: "OpenAI, Anthropic, Gemini or OpenRouter" },
          { title: "Encrypted at rest", detail: "AES-256-GCM, never logged" },
          { title: "Paste a job", detail: "Any job description" },
          { title: "Fit score", detail: "Score, verdict, strengths, gaps, risks" },
        ],
        decisions: [
          "Every call carries its own resume and job description. Nothing is shared between accounts.",
          "Rate limits on evaluations (20 per hour) and on sign-in links.",
          "Optional invite codes to control who can sign up.",
        ],
      },
    ],
    repo: "https://github.com/arslanrajpot/candor",
    repoTree: `scripts/
├── shortlist-sweep.sh       daily AI triage → digest → drafts
├── apply-hard-dq-filter.mjs rules pre-filter on the backlog
├── run-gemini-worker.mjs    tool-less Gemini API worker
└── draft-apply-sweep.sh     prepares application drafts
lib/
├── hard-dq-filters.mjs      the pre-filter rules (43 tests)
└── gemini-text-worker.mjs
web/src/
├── app/rolescore/           multi-user fit scoring
├── app/dashboard-login/     password gate
└── lib/login-throttle.mjs   brute-force protection
.github/workflows/sweeps.yml cloud schedule, private data overlay`,
    gallery: [
      {
        src: "/work/candor/welcome.webp",
        alt: "Candor's welcome page: the headline 'Your job search, clearly.' over a soft teal gradient, with buttons to open the dashboard and see how it works.",
        width: 1440,
        height: 900,
        caption: "The public welcome page.",
      },
      {
        src: "/work/candor/features.webp",
        alt: "Four feature cards: Finds roles at scale, Scores them honestly, Drafts the paperwork, and You press apply.",
        width: 1040,
        height: 520,
        caption: "What Candor does, in four steps.",
      },
      {
        src: "/work/candor/how-it-works.webp",
        alt: "A three-step explanation: add your CV, wake up to a shortlist, review and apply, followed by an 'Honest by design' panel.",
        width: 1040,
        height: 600,
        caption: "How it works, as explained to users.",
      },
      {
        src: "/work/candor/rolescore.webp",
        alt: "RoleScore sign-in screen: paste your resume once, bring your own AI key, and sign in with a one-time email link.",
        width: 800,
        height: 500,
        caption: "RoleScore, the multi-user fit-scoring tool.",
      },
    ],
    live: {
      href: "https://career-ops-dashboard-sp0o.onrender.com/welcome",
      label: "Visit Candor",
      note: "Free-hosted demo: if nobody has used it recently, it takes about a minute to wake, and we show progress while it does. The dashboard is password-protected.",
      wakeUrl: "https://career-ops-dashboard-sp0o.onrender.com/api/health",
    },
    sources: [
      { label: "Repository", href: "https://github.com/arslanrajpot/candor" },
      { label: "Open-source engine (career-ops)", href: "https://github.com/career-ops-hq/career-ops" },
    ],
  },
  {
    slug: "reviewpulse",
    name: "ReviewPulse",
    plain: {
      audience: "Restaurant owners and hospitality groups.",
      problem:
        "Hundreds of reviews spread across platforms, no time to read them all, and no easy way to see how you compare with the restaurant down the street.",
      built:
        "A subscription app that collects your reviews and your nearest competitors', then answers questions like \"what do customers dislike about our service?\" from what customers actually wrote.",
      result:
        "Answers based on real customer reviews, not AI guesswork. Plans, billing and usage limits stay correct when customers upgrade or cancel.",
    },
    category: "AI & Automation",
    categories: ["AI & Automation", "Web Applications", "Backend Systems"],
    attribution: {
      type: "independent",
      context:
        "An independent project designed and built by our founder, Arslan Arshad. It is a complete, production-ready SaaS build. It is not a Code Velocity client engagement.",
    },
    period: "2026",
    tagline: "Real reviews in. Straight answers out.",
    summary:
      "A subscription app that shows restaurant owners what customers really think of them and of the competition, by answering plain-English questions from real reviews.",
    overview:
      "A platform that gives restaurant owners a practical way to understand what their customers are actually saying, about them and about nearby competitors. No more scrolling through hundreds of reviews by hand or asking a generic AI chatbot that has no real data to work from.",
    challenge:
      "Restaurant owners have hundreds of reviews spread across platforms but no practical way to answer questions like \"what do customers dislike about our service?\" or \"how do we compare with competitors nearby?\" Reading reviews by hand doesn't scale, and generic AI chatbots don't have the restaurant's actual review data, so they make answers up.",
    solution:
      "On signup, the app finds the restaurant and its closest competitors on Google Maps, collects their reviews, and answers the owner's questions using only what customers actually wrote. A dashboard and monthly subscription plans sit around it.",
    features: [
      "Finds your restaurant and up to 5 nearby competitors automatically at signup",
      "Collects up to 50 reviews per restaurant in one go",
      "Answers plain-English questions from real reviews, not AI guesswork",
      "A guided library of ready-made questions with follow-ups",
      "Learns each owner's preferred answer style from thumbs-up and thumbs-down",
      "Dashboard with rating breakdowns and review metrics",
      "Monthly plans with a message allowance",
      "Billing that handles upgrades, failed payments and cancellations correctly",
    ],
    approach: [
      "Retrieval over fine-tuning: every answer is grounded in a restaurant's live review data, so a new restaurant can be added instantly with no retraining. The agent searches the verified review data first and only falls back to the model's general knowledge when the data lacks an answer, cutting down on made-up answers.",
      "A small local embedding model (384-dimension Sentence-Transformers/MiniLM) keeps embedding cost and latency predictable, paired with a serverless Pinecone index for search.",
      "Stripe is the source of truth: webhooks drive every account-tier change, checked against stale and out-of-order events so an old event can never downgrade a user who has already upgraded.",
      "Usage metering deducts each message from the monthly allowance in a single atomic database update, so parallel requests can't overspend it, and refunds the message automatically if the underlying AI call fails.",
      "Clear module boundaries: users, restaurants, subscription, FAQ and AI assistants are each split into routes, business logic and database access, keeping the codebase testable and easy to extend.",
      "A full security and reliability audit covered authentication, per-user data isolation, billing correctness, XSS and dependency vulnerabilities, including a critical Next.js dependency upgrade.",
    ],
    stack: [
      "FastAPI",
      "LangChain",
      "OpenAI GPT-4o",
      "Pinecone",
      "Sentence-Transformers",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Stripe",
      "SerpAPI",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Docker",
    ],
    outcomes: [
      { value: "5", label: "Nearby competitors found and compared automatically" },
      { value: "Refunded", label: "A message is credited back automatically if the AI fails to answer" },
    ],
    outcomeSummary:
      "A complete subscription product where answers stay based on a restaurant's real reviews, billing stays correct through upgrades, failed payments and cancellations, and usage limits hold even when many questions arrive at once.",
    signal: { value: "5 competitors", label: "Found and compared automatically for every restaurant" },
    systems: [
      {
        id: "review-rag",
        label: "Review RAG",
        title: "Database first, model second.",
        summary:
          "Onboarding auto-discovers the restaurant and its competitors, indexes their reviews, and answers every question from that grounded data before ever falling back to the model's general knowledge.",
        steps: [
          { title: "Restaurant signup", detail: "Business found automatically via Google Maps" },
          { title: "Competitor discovery", detail: "Up to 5 competitors matched by cuisine and location" },
          { title: "Review collection", detail: "Up to 50 reviews per restaurant, collected in parallel" },
          { title: "Embed & index", detail: "MiniLM embeddings into a serverless Pinecone index" },
          { title: "RAG agent", detail: "LangChain + GPT-4o, grounded in retrieved reviews" },
          { title: "Guided Q&A", detail: "Question library with templated prompts and follow-ups" },
        ],
        decisions: [
          "Retrieval before generation. The agent falls back to general knowledge only when the data has no answer.",
          "A small local embedding model keeps cost and speed predictable without a hosted embeddings API.",
          "Thumbs-up/down feedback adjusts the assistant's tone and depth per user.",
        ],
      },
      {
        id: "billing-lifecycle",
        label: "Billing lifecycle",
        title: "Stripe as the source of truth.",
        summary:
          "Every account-tier change is driven by Stripe webhooks, guarded against the stale and out-of-order events that make subscription billing easy to get wrong.",
        steps: [
          { title: "Stripe Checkout", detail: "Tiered Pro/Premium plans with monthly message allowances" },
          { title: "Webhook events", detail: "Drive every tier change, not client-side state" },
          { title: "Upgrades", detail: "Prorated mid-cycle, applied immediately" },
          { title: "Failed payments", detail: "Grace period while Stripe retries" },
          { title: "Cancellation", detail: "Effective at period end, reversible, syncs with Stripe dashboard cancels" },
          { title: "Usage metering", detail: "Atomic per-message deduction; auto-refunded if the AI call fails" },
        ],
        decisions: [
          "Stale and out-of-order webhook events are checked against plan state so an old event can never downgrade a newer plan.",
          "Each message is deducted from the allowance in a single database update, so concurrent requests can't overspend it.",
          "Cancellations made directly in the Stripe dashboard stay in sync with the app.",
        ],
      },
    ],
    repo: "https://github.com/arslanrajpot/restaurant-reviews",
    repoTree: `BE/
├── ai_assistants/   LangChain RAG agent over restaurant reviews
├── restaurants/     model · repository · routers · schema · services
├── subscription/    Stripe lifecycle — model · repository · routers
├── users/           authentication & profiles
├── faq/             guided question library
├── rag_embeddings/  embedding + Pinecone indexing
├── alembic/         versioned schema migrations
├── scheduler.py     subscription-expiry background jobs
└── app.py           FastAPI entrypoint
FE/src/
├── app/             Next.js 15 App Router pages
├── service/         API client
├── hooks/           data & auth hooks
└── shared/          shared UI components`,
    gallery: [],
    live: {
      href: "https://restaurant-reviews-zeta.vercel.app",
      label: "Open ReviewPulse",
      note: "One-click demo, no sign-up. Free-hosted: if nobody has used it recently, the server takes about a minute to wake, and the app shows progress while it does.",
    },
    sources: [
      { label: "Live app", href: "https://restaurant-reviews-zeta.vercel.app" },
      { label: "Repository", href: "https://github.com/arslanrajpot/restaurant-reviews" },
    ],
  },
  {
    slug: "ballogy-platform",
    unpublished:
      "Built for the founder's current employer. Hidden so the site doesn't name or expose that employer.",
    name: "Ballogy Training Platform",
    plain: {
      audience: "A sports-technology company whose training app serves athletes.",
      problem:
        "The app was growing into several systems that had to share one login, stay fast under heavy use, and offer an AI coach without costs running away.",
      built:
        "The engine behind the app: four connected services with a single sign-in, heavy background work kept away from the part users touch, and a fair-use AI coaching feature.",
      result:
        "Each part of the platform can be updated on its own, and a production slowdown was fixed by reorganising the system, not by paying for bigger servers.",
    },
    category: "Backend Systems",
    categories: ["Backend Systems", "AI & Automation"],
    attribution: {
      type: "founder-experience",
      context:
        "Backend and AI-integration engineering led by our founder as Senior Software Engineer (Backend & AI Architecture) at Kinetic Intelligence, Dubai, UAE. Shown as founder experience, not as a Code Velocity client engagement. The system is proprietary, so no source code or screenshots are published.",
    },
    period: "2024 – present",
    tagline: "One login, four connected systems, an AI coach.",
    summary:
      "The engine behind an athlete training app: four connected parts with one login, plus a fair-use AI coach.",
    overview:
      "The engine behind Ballogy, an athlete training platform: four connected parts (accounts, training and notifications) plus the layer that connects athletes to an AI coaching assistant.",
    challenge:
      "As the app grew, it split into several systems that all had to recognise the same athlete without slowing down. Heavy background work began competing with the app itself. And athletes needed an AI coach with fair limits for each person.",
    solution:
      "One central login that every part of the app trusts, heavy background work moved away from what athletes interact with, and a layer that manages each athlete's AI coaching allowance, chat history and the training data the coach sees.",
    features: [
      "One account and login across the whole platform",
      "Drills, assessments and shot-tracking",
      "Push and in-app notifications",
      "A free AI coaching allowance per athlete and per sport",
      "Chat history for the mobile app",
      "Each part of the platform updated and released on its own",
    ],
    approach: [
      "Identity sits in one service: ballogy-users issues the JWT and the other three services decode it with shared-secret middleware, removing a callback on every request.",
      "API and background work never share a pod: Celery and django-q workers and beat schedulers run as separate Kubernetes deployments from the web API.",
      "A production database connection-pool exhaustion incident on the training service was resolved by splitting API, worker and beat processes into separate deployments with tuned pool sizes, without adding hardware.",
      "The platform doesn't generate AI responses itself. It owns identity, quota, history and context assembly, and bridges to a separate generative AI service over HTTP.",
      "Coaching quota is scoped per profile and per sport rather than pooled across an account. That fixed a real bug where limits leaked across profiles.",
      "Context sent to the AI agent is capped at the last ten days of reports, so grounding stays relevant without an unbounded payload.",
    ],
    stack: [
      "Django",
      "FastAPI",
      "Celery",
      "Redis",
      "PostgreSQL",
      "MongoDB",
      "JWT",
      "Kubernetes",
      "AWS EKS",
    ],
    outcomes: [
      { value: "4", label: "Parts of the platform, each updated and released on its own" },
      { value: "0", label: "New servers needed to fix a production slowdown" },
    ],
    outcomeSummary:
      "A platform where each part can be updated on its own, athletes sign in once for everything, and heavy background work no longer slows down the app people use.",
    signal: { value: "1 login", label: "Across four connected parts of the app" },
    systems: [
      {
        id: "microservices",
        label: "Microservices",
        title: "Four services, one identity.",
        summary:
          "Independently deployed services trust a single identity provider instead of re-authenticating on every call, with background work isolated into its own pods.",
        steps: [
          { title: "ballogy-users", detail: "Django: identity, auth & profiles" },
          { title: "JWT middleware", detail: "Shared secret, no callback per request" },
          { title: "training / tests", detail: "FastAPI: drills, assessments, shot-tracking" },
          { title: "notification", detail: "Django: push and in-app notifications" },
          { title: "Celery · Redis · django-q", detail: "Workers in separate pods from the API" },
          { title: "AWS EKS", detail: "Bitbucket → ECR → kubectl, per service" },
        ],
        decisions: [
          "One service issues identity; the rest verify tokens locally.",
          "API, workers and schedulers run as separate Kubernetes deployments.",
          "A pool-exhaustion incident was fixed by process separation and tuned pool sizes.",
        ],
      },
      {
        id: "ai-coaching-bridge",
        label: "AI coaching bridge",
        title: "Auth and context, not just a chat window.",
        summary:
          "The platform owns the identity, quota and context assembly around a separate generative AI service.",
        steps: [
          { title: "Athlete opens chat", detail: "From the daily training-report screen" },
          { title: "Freemium gate", detail: "Per-profile, per-sport monthly quota" },
          { title: "Context assembly", detail: "Last 10 days of reports + history" },
          { title: "External AI agent", detail: "Generates the grounded response" },
          { title: "Response bridge", detail: "Saved to MongoDB via a wrapper service" },
          { title: "Chat history API", detail: "Session and history endpoints for mobile" },
        ],
        decisions: [
          "Quota scoped per profile and sport, never pooled across an account.",
          "Context capped at ten days of reports to keep grounding relevant.",
          "The LLM call lives in a separate service the platform bridges to over HTTP.",
        ],
      },
    ],
    gallery: [],
    sources: [PORTFOLIO],
  },
  {
    slug: "insightrag",
    name: "InsightRAG",
    plain: {
      audience: "Compliance, legal and support teams who answer questions from long documents.",
      problem:
        "Most AI chatbots answer everything with the same confidence, even when they are guessing. In regulated work, a confident wrong answer is a real risk.",
      built:
        "A document assistant that answers questions from your own PDFs and tells you how sure it is about each answer.",
      result:
        "Every answer carries a confidence score, so the shaky ones can go to a person to check.",
    },
    category: "AI & Automation",
    categories: ["AI & Automation", "Backend Systems"],
    attribution: {
      type: "independent",
      context:
        "An independent project designed and built by our founder, Arslan Arshad. It is a technical demonstration, not a client engagement.",
    },
    period: "2025",
    tagline: "Answers that know when they're not sure.",
    summary:
      "A document assistant for compliance-heavy work. It answers from your PDFs and tells you how confident it is.",
    overview:
      "A document assistant: upload PDFs, ask questions in plain language, and get answers based on the documents, each with a confidence score so people know how far to trust it.",
    challenge:
      "Standard RAG chatbots answer every question with the same confidence, even when the retrieved evidence is weak or irrelevant. In compliance-critical workflows, that kind of confident hallucination is unacceptable.",
    solution:
      "An assistant that sharpens each question, searches your uploaded documents, checks whether what it found really answers the question, searches again if not, and attaches a confidence score to every answer.",
    features: [
      "Upload PDFs and ask questions the way you'd ask a colleague",
      "Finds the most relevant passages across your documents",
      "Rewords unclear questions before searching",
      "Grades its own evidence and searches again when it falls short",
      "A confidence score and label on every answer",
      "Remembers the conversation, so follow-up questions work",
    ],
    approach: [
      "Confidence blends three signals: vector similarity from FAISS distances, lexical overlap between the question and the retrieved context, and the LLM grader's verdict, scaled conservatively to avoid inflated scores.",
      "When evidence is insufficient, the agent refines the query and retries; answers that remain low-confidence are surfaced as such so they can be routed to human review instead of being trusted blindly.",
      "A modular FastAPI structure (routers, services, models and utilities) built to extend to new document types and retrieval strategies.",
    ],
    stack: ["FastAPI", "LangGraph", "LangChain", "FAISS", "Groq", "HuggingFace embeddings", "PyPDF"],
    outcomes: [
      { value: "3 checks", label: "Behind every confidence score, so it's more than the AI's own opinion" },
    ],
    outcomeSummary:
      "A working document assistant that checks its own evidence and admits when it's unsure.",
    signal: { value: "Every answer", label: "Comes with a confidence score, so guesses get flagged" },
    systems: [
      {
        id: "self-grading-rag",
        label: "Self-grading RAG",
        title: "Grade the evidence before answering.",
        summary:
          "Every question passes through rewriting, retrieval and grading before an answer and its confidence score are produced.",
        steps: [
          { title: "Upload PDF", detail: "Parsed, chunked and embedded" },
          { title: "Rewrite & classify", detail: "Sharpens the question for retrieval" },
          { title: "Retrieve", detail: "Top matches from the FAISS index" },
          { title: "Grade evidence", detail: "Relevant · needs refinement · irrelevant" },
          { title: "Refine or answer", detail: "Loops back when evidence falls short" },
          { title: "Confidence score", detail: "Vector + lexical + grader blend" },
        ],
        decisions: [
          "Three independent signals feed the confidence score, not the LLM's own opinion alone.",
          "Weak evidence sends it back to search again. It doesn't guess.",
          "Low-confidence answers are labelled so people can review them.",
        ],
      },
    ],
    repo: "https://github.com/arslanrajpot/InsightRAG-Chatbot-",
    repoTree: `backend/app/
├── main.py                  FastAPI entrypoint
├── config.py                configuration
├── models/schemas.py        request & response models
├── routers/api.py           API routes
├── services/rag_service.py  LangGraph RAG pipeline
├── services/memory_service.py  conversation memory
└── utils/pdf_utils.py       PDF text extraction`,
    gallery: [],
    sources: [
      PORTFOLIO,
      { label: "Repository README & source", href: "https://github.com/arslanrajpot/InsightRAG-Chatbot-" },
    ],
  },
  {
    slug: "youtube-talker",
    name: "YouTube Talker",
    plain: {
      audience: "Trainers, researchers and content teams who work with long video recordings.",
      problem: "Finding one answer inside a multi-hour recording means scrubbing through it by hand.",
      built:
        "Paste a video link and ask questions in your own words. Answers come from what was actually said in the video.",
      result: "Finding an answer drops from roughly 45 minutes of searching to about 30 seconds.",
    },
    category: "AI & Automation",
    categories: ["AI & Automation", "Web Applications"],
    attribution: {
      type: "independent",
      context:
        "An independent project designed and built by our founder, Arslan Arshad. It is not a client engagement.",
    },
    period: "2025",
    tagline: "Chat with any video instead of watching it.",
    summary:
      "Paste a video link, ask questions, and get answers from what was actually said. No more scrubbing through hours of footage.",
    overview:
      "An AI web application that turns any YouTube video into a searchable conversation. Paste a link, ask questions in your own words, and get answers grounded in the video's transcript.",
    challenge:
      "Long recordings, from one hour to six or more, are slow to review. Finding a single answer can mean scrubbing through an entire recording.",
    solution:
      "A web app that pulls a video's captions (or transcribes the audio when there are none), organises what was said, and answers questions from it. If one AI provider is down, it switches to another automatically.",
    features: [
      "Works with any public YouTube video, with or without captions",
      "Transcribes the audio in multiple languages when there are no captions",
      "Answers free-form questions from what was actually said",
      "Keeps the surrounding context so answers aren't cut off mid-thought",
      "Switches AI provider automatically if one fails",
      "Ready to deploy on several hosting platforms",
    ],
    approach: [
      "Transcript retrieval tries the video's published captions first and only falls back to downloading and transcribing the audio with Whisper when needed, which keeps the common case fast.",
      "Both embeddings and generation have fallbacks: Google embeddings fall back to HuggingFace sentence-transformers, and Gemini and Groq (Llama 3.1) fail over to each other.",
      "Transcripts are split into overlapping chunks (1,000 characters with a 200-character overlap) before indexing, so answers keep their surrounding context.",
    ],
    stack: [
      "Flask",
      "LangChain",
      "Whisper",
      "Google Gemini",
      "Groq",
      "FAISS",
      "HuggingFace embeddings",
      "Docker",
    ],
    outcomes: [
      { value: "30 sec", label: "To find an answer that took about 45 minutes of scrubbing" },
    ],
    outcomeSummary:
      "Real-time answers from long videos, cutting the time to find something from roughly 45 minutes of scrubbing to about 30 seconds.",
    signal: { value: "30 sec", label: "To find an answer. It used to take about 45 minutes" },
    systems: [
      {
        id: "video-rag",
        label: "Video RAG",
        title: "From a URL to grounded answers.",
        summary:
          "Captions first, transcription only when needed, then retrieval-grounded answers with provider failover.",
        steps: [
          { title: "YouTube URL", detail: "Any public video" },
          { title: "Transcript", detail: "Captions, or Whisper when none exist" },
          { title: "Chunk & embed", detail: "Overlapping chunks, Gemini or HF embeddings" },
          { title: "FAISS index", detail: "Vector store per video" },
          { title: "Retrieve context", detail: "Relevant passages for each question" },
          { title: "Answer", detail: "Gemini ⇄ Groq with automatic failover" },
        ],
        decisions: [
          "Fast path first: published captions before audio transcription.",
          "Provider fallbacks at both the embedding and generation steps.",
          "Overlapping chunks so retrieved passages keep their context.",
        ],
      },
    ],
    repo: "https://github.com/arslanrajpot/ai-youtube-video-chatbot",
    repoTree: `app.py                              Flask entrypoint
services/
├── youtube_service.py              captions + transcription fallback
├── audio_transcription_service.py  Whisper transcription
└── rag_service.py                  chunking, FAISS, LLM failover
templates/index.html                web interface
Dockerfile · render.yaml · railway.json · vercel.json`,
    gallery: [],
    sources: [
      PORTFOLIO,
      { label: "Repository README & source", href: "https://github.com/arslanrajpot/ai-youtube-video-chatbot" },
    ],
  },
  {
    slug: "interview-question-predictor",
    name: "AI Interview Question Predictor",
    plain: {
      audience: "Recruiters, hiring teams and job candidates.",
      problem: "Generic interview question lists ignore both the person and the actual job.",
      built:
        "Upload a CV and a job description and get the questions most likely to come up in that interview.",
      result: "A targeted shortlist of questions, matched to the role and the candidate's seniority.",
    },
    category: "AI & Automation",
    categories: ["AI & Automation", "Web Applications"],
    attribution: {
      type: "independent",
      context:
        "An independent project designed and built by our founder, Arslan Arshad. It is not a client engagement.",
    },
    period: "2025",
    tagline: "Interview prep, matched to the real job.",
    summary:
      "A tool that predicts the interview questions a candidate is most likely to face, from their real CV and the actual job.",
    overview:
      "An AI tool for recruiters, hiring teams and candidates that predicts the interview questions a person is most likely to face, based on their real CV, the target role and the specific job description.",
    challenge:
      "Interview preparation usually relies on generic question lists that ignore a candidate's actual background and the job they're applying for.",
    solution:
      "Upload a CV and job description: the tool reads both, understands the experience described, and picks the most relevant questions from a curated bank organised by role and seniority.",
    features: [
      "Reads CVs straight from PDF",
      "Matches the candidate's experience to relevant questions",
      "Curated question bank by role and level: intern, associate, experienced",
      "Finds the closest-matching questions automatically",
      "A simple upload-and-view web page",
    ],
    approach: [
      "Small, single-purpose modules for CV processing, embedding, vector storage and question matching, so new roles, levels or question sets can be added without touching the pipeline.",
      "Questions are retrieved from a curated, segmented bank rather than freely generated, which keeps the shortlist relevant to the candidate's seniority.",
    ],
    stack: ["Flask", "Google Gemini", "RAG", "Vector Search", "PDF Parsing"],
    outcomes: [
      { value: "Tailored", label: "Question lists matched to the job and the candidate's seniority" },
    ],
    outcomeSummary:
      "Candidates get a short list of questions matched to their real background and the actual job. No generic lists.",
    signal: { value: "Tailored", label: "Questions matched to the job and seniority" },
    systems: [
      {
        id: "question-rag",
        label: "Question RAG",
        title: "From a CV to a targeted shortlist.",
        summary:
          "The CV and job description are embedded and matched against a curated, segmented question bank.",
        steps: [
          { title: "CV + job description", detail: "PDF upload and role selection" },
          { title: "Text extraction", detail: "CV parsed from PDF" },
          { title: "Gemini embeddings", detail: "gemini-embedding-001" },
          { title: "Vector search", detail: "Similarity over the question bank" },
          { title: "Question matching", detail: "Filtered by role and level" },
          { title: "Shortlist", detail: "Predicted interview questions" },
        ],
        decisions: [
          "Retrieval from a curated bank keeps questions realistic.",
          "Segmentation by role and seniority before matching.",
          "Single-purpose modules make the pipeline easy to extend.",
        ],
      },
    ],
    repo: "https://github.com/arslanrajpot/ai-question-predictor-rag",
    repoTree: `main.py              Flask entrypoint
api.py               API routes
cv_processor.py      extracts text from the uploaded CV
embedder.py          Gemini embeddings
vector_store.py      stores and searches question embeddings
question_matcher.py  matches CV + job description to questions
questions/           intern · associate · experienced × MERN · Python
templates/           web interface`,
    gallery: [],
    sources: [
      PORTFOLIO,
      { label: "Repository README", href: "https://github.com/arslanrajpot/ai-question-predictor-rag" },
    ],
  },
];

/** Published projects only. Everything on the site reads from this list. */
export const projects: Project[] = allProjects.filter((project) => !project.unpublished);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Only categories that at least one project actually belongs to. */
export function getActiveCategories(list: Project[] = projects): Category[] {
  return CATEGORIES.filter((category) =>
    list.some((project) => project.categories.includes(category)),
  );
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
