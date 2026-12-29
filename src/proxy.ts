import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getDivision } from "@/content/divisions";
import { getFramework } from "@/content/frameworks";
import { getArticle } from "@/content/insights";
import { getProject } from "@/content/projects";

/**
 * Unknown slugs under the four dynamic sections answer with a real 404.
 * Without this, the hosted build returns a 500 for them instead of rendering
 * the not-found page, which looks broken to visitors and search engines.
 */
const exists: Record<string, (slug: string) => unknown> = {
  work: getProject,
  services: getDivision,
  frameworks: getFramework,
  insights: getArticle,
};

export function proxy(request: NextRequest) {
  const [section, slug] = request.nextUrl.pathname.split("/").filter(Boolean);
  const lookup = exists[section];
  if (lookup && slug && !lookup(slug)) {
    return NextResponse.rewrite(new URL("/_not-found-slug", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/work/:slug+", "/services/:slug+", "/frameworks/:slug+", "/insights/:slug+"],
};
