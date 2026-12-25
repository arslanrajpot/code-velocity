import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { divisions } from "@/content/divisions";
import { frameworks } from "@/content/frameworks";
import { site } from "@/content/site";

/** Cached so reading the clock doesn't opt the shared footer out of prerendering. */
async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const linkClass = "link-underline text-paper/65 transition-colors hover:text-paper";

export function SiteFooter() {
  return (
    <footer className="surface-dark border-t border-white/10 bg-ink">
      <div className="container-site grid gap-14 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${site.name} — home`} className="inline-block">
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm text-pretty text-paper/65">
            {site.positioning}. We help organizations strengthen cybersecurity, navigate
            compliance, secure AI systems and build intelligent software.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-lime">{site.tagline}</p>
          <a
            href={`mailto:${site.contact.email}`}
            className="link-underline mt-8 inline-block font-mono text-sm text-paper"
          >
            {site.contact.email}
          </a>
          <p className="mt-3 text-sm text-paper/50">Replies {site.contact.replyTime}.</p>
          <a
            href={site.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-6 inline-block text-[0.9375rem] text-lime"
          >
            {site.booking.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-paper/50">
            {site.availability.base}.<br />
            {site.availability.hours}.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
          <div>
            <h2 className="eyebrow mb-5 text-paper/55">Services</h2>
            <ul className="space-y-3 text-[0.9375rem]">
              {divisions.map((division) => (
                <li key={division.slug}>
                  <Link href={`/services/${division.slug}`} className={linkClass}>
                    {division.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={linkClass}>
                  All services
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-5 text-paper/55">Frameworks</h2>
            <ul className="space-y-3 text-[0.9375rem]">
              {["iso-27001", "soc-2", "gdpr", "hipaa", "pdpl", "sama-csf", "nca-ecc", "pci-dss"].map((slug) => {
                const framework = frameworks.find((item) => item.slug === slug);
                return framework ? (
                  <li key={slug}>
                    <Link href={`/frameworks/${slug}`} className={linkClass}>
                      {framework.name}
                    </Link>
                  </li>
                ) : null;
              })}
              <li>
                <Link href="/frameworks" className={linkClass}>
                  All frameworks
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-5 text-paper/55">Company</h2>
            <ul className="space-y-3 text-[0.9375rem]">
              <li>
                <Link href="/industries" className={linkClass}>
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/work" className={linkClass}>
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/demonstrations" className={linkClass}>
                  Demonstrations
                </Link>
              </li>
              <li>
                <Link href="/solutions" className={linkClass}>
                  Software solutions
                </Link>
              </li>
              <li>
                <Link href="/insights" className={linkClass}>
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Founder on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved. Code Velocity is a consultancy, not a certification body or audit firm.
          </p>
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
