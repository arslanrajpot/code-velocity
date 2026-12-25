import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/CtaSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowLink } from "@/components/ui/Button";
import { articles, getArticle } from "@/content/insights";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.published,
    mainEntityOfPage: `${site.url}/insights/${article.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <PageHero label={`${article.category} · ${article.readTime}`} title={article.title} intro={<p>{article.intro}</p>} />

      <article className="surface-light py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            {article.sections.map((section) => (
              <section key={section.heading} className="mb-14 last:mb-0">
                <h2 className="type-h3 text-balance">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-5 text-pretty text-lg leading-relaxed text-mute-ink">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 leading-relaxed">
                        <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 bg-lime-deep" />
                        <span className="text-pretty text-mute-ink">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside aria-label="Related pages" className="mt-16 border-t border-charcoal/15 pt-8">
              <p className="eyebrow mb-4 text-mute-ink">Related</p>
              <ul className="space-y-3">
                {article.related.map((link) => (
                  <li key={link.href}>
                    <ArrowLink href={link.href} className="text-charcoal">
                      {link.label}
                    </ArrowLink>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>

      <CtaSection ctaHref={`/contact?service=${article.contactService}`} />
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
    </>
  );
}
