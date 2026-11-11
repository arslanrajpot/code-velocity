import {
  Box,
  Cable,
  Cloud,
  Cpu,
  Database,
  Landmark,
  MessageSquare,
  Sparkles,
  Gauge,
  LockKeyhole,
  ShieldAlert,
  GitBranch,
  KeyRound,
  Network,
  ScanSearch,
  ShieldCheck,
  TextSearch,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { getTechIcon } from "@/content/tech";
import { cn } from "@/lib/cn";

/**
 * Practices, concepts and brands without a published icon get a neutral glyph
 * for their kind of tool, so every badge has an icon and none is improvised.
 */
const CONCEPT_ICONS: Record<string, LucideIcon> = {
  OpenAI: Sparkles,
  "OpenAI GPT-4o": Sparkles,
  LLaMA: Sparkles,
  Groq: Cpu,
  Pinecone: Database,
  FAISS: Database,
  AWS: Cloud,
  "AWS EKS": Cloud,
  Plaid: Landmark,
  Twilio: MessageSquare,
  RAG: TextSearch,
  "Vector Search": ScanSearch,
  LangGraph: Workflow,
  WebSockets: Cable,
  "CI/CD": GitBranch,
  "OAuth 2.0": KeyRound,
  RBAC: ShieldCheck,
  Microservices: Network,
  "Rate limiting": Gauge,
  "AES-256-GCM": LockKeyhole,
  "Prompt-injection defence": ShieldAlert,
};

/** Technology chip with its brand icon or a neutral glyph. */
export function TechBadge({
  name,
  tone = "dark",
  className,
}: {
  name: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const icon = getTechIcon(name);
  const Concept = CONCEPT_ICONS[name] ?? Box;
  const iconClass = cn(
    "size-4 shrink-0 transition-colors duration-300",
    tone === "dark" ? "opacity-80 group-hover/tech:text-lime" : "opacity-75",
  );

  return (
    <span
      className={cn(
        "group/tech inline-flex h-10 items-center gap-2.5 border px-3 text-sm transition-colors duration-300",
        tone === "dark"
          ? "border-white/10 text-paper/85 hover:border-lime/50 hover:text-paper"
          : "border-charcoal/15 text-charcoal/85 hover:border-charcoal/50 hover:text-charcoal",
        className,
      )}
    >
      {icon ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={cn(iconClass, "fill-current")}>
          <path d={icon.path} />
        </svg>
      ) : (
        <Concept aria-hidden="true" strokeWidth={1.75} className={iconClass} />
      )}
      <span>{name}</span>
    </span>
  );
}
