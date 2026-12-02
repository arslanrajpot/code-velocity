import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveWake } from "@/components/work/LiveWake";
import { getProject, projects } from "@/content/projects";

// Only projects whose demo sleeps on a free host get a wake-up page.
export function generateStaticParams() {
  return projects.filter((project) => project.live?.wakeUrl).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]/live">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `Opening ${project.name}` : "Opening demo",
    robots: { index: false, follow: false },
  };
}

export default async function LiveDemoPage({ params }: PageProps<"/work/[slug]/live">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.live?.wakeUrl) notFound();

  return (
    <LiveWake
      name={project.name}
      href={project.live.href}
      wakeUrl={project.live.wakeUrl}
      caseStudyHref={`/work/${project.slug}`}
    />
  );
}
