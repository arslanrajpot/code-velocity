import type { MetadataRoute } from "next";
import { divisions } from "@/content/divisions";
import { frameworks } from "@/content/frameworks";
import { articles } from "@/content/insights";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/frameworks", "/industries", "/insights", "/demonstrations", "/solutions", "/work", "/about", "/contact", "/privacy"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/privacy" ? 0.3 : 0.8,
  }));

  const caseStudies = projects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const divisionPages = divisions.map((division) => ({
    url: `${site.url}/services/${division.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const frameworkPages = frameworks.map((framework) => ({
    url: `${site.url}/frameworks/${framework.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articlePages = articles.map((article) => ({
    url: `${site.url}/insights/${article.slug}`,
    lastModified: new Date(`${article.published}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...divisionPages, ...frameworkPages, ...articlePages, ...caseStudies];
}
