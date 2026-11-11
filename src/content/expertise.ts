/**
 * Technologies demonstrated in the founder's shipped work and the projects on
 * this site. Do not add tools that haven't been used in real work. `use` says
 * what the group is for, in plain words.
 */
export const expertise = [
  {
    group: "AI & Intelligence",
    use: "Assistants, agents and research tools that answer from your own data.",
    items: ["OpenAI", "Anthropic Claude", "Google Gemini", "LLaMA", "LangChain", "LangGraph", "RAG", "Vector Search", "Pinecone", "FAISS", "Hugging Face"],
  },
  {
    group: "Backend",
    use: "The systems, APIs and background jobs your product runs on.",
    items: ["Python", "Django", "Django REST Framework", "FastAPI", "Flask", "Node.js", "GraphQL", "Celery"],
  },
  {
    group: "Frontend",
    use: "The screens your customers and team actually use.",
    items: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    group: "Data & Infrastructure",
    use: "Where your data lives, and how your software is hosted and kept running.",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Docker", "Kubernetes", "AWS"],
  },
  {
    group: "Payments & Security",
    use: "Taking payments, messaging customers and keeping accounts secure.",
    items: ["Stripe", "Plaid", "Twilio", "OAuth 2.0", "JWT", "RBAC"],
  },
] as const;
