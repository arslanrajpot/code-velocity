import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Code Velocity: we help businesses work smarter with AI and custom software.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "AI & Software Solutions",
    title: "We help businesses work smarter with AI and custom software.",
    subtitle: "AI assistants, business automation, custom software and SaaS products.",
  });
}
