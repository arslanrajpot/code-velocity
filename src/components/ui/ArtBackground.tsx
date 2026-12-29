import Image from "next/image";
import { cn } from "@/lib/cn";

const ART = {
  hero: { src: "/art/hero.webp", width: 2560, height: 1440 },
  aurora: { src: "/art/aurora.webp", width: 2560, height: 1100 },
  cta: { src: "/art/cta.webp", width: 2560, height: 1200 },
} as const;

/**
 * Full-bleed background artwork for a dark section. The artwork is original,
 * rendered by scripts/art/generate-art.html. Place inside a `relative` parent.
 */
export function ArtBackground({
  art,
  priority = false,
  className,
  position = "center",
}: {
  art: keyof typeof ART;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  const { src } = ART[art];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        sizes="100vw"
        className="object-cover"
        // The artwork was drawn green; this shifts it towards the navy palette.
        style={{ objectPosition: position, filter: "hue-rotate(50deg) saturate(0.9)" }}
      />
    </div>
  );
}
