import type { Metadata } from "next";
import { site } from "@/content/site";

/** The site-wide social image, rendered by src/app/opengraph-image.tsx. */
const DEFAULT_IMAGE = "/opengraph-image";

/** Keeps a meta description under the length search engines display. */
export function clampDescription(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, "")}…`;
}

/**
 * Complete metadata for a page. Next merges `openGraph` and `twitter`
 * shallowly, so a page that sets either must repeat the shared fields; this
 * builds them in one place so no page loses its social image.
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  image = DEFAULT_IMAGE,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Title for social previews; defaults to "<title> — Code Velocity". */
  socialTitle?: string;
  image?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  const shareTitle = socialTitle ?? (absoluteTitle ? title : `${title} — ${site.name}`);
  const desc = clampDescription(description);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: shareTitle,
      description: desc,
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: desc,
      images: [image],
    },
  };
}
