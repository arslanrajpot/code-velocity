import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.positioning}`,
    template: `%s — ${site.name}`,
  },
  description: site.shortDescription,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#08101f",
  colorScheme: "dark light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: site.name,
  url: site.url,
  email: site.contact.email,
  slogan: site.tagline,
  description: site.description,
  founder: {
    "@type": "Person",
    name: site.founder.name,
    image: `${site.url}/team/arslan-arshad.webp`,
    sameAs: [site.founder.linkedin, site.founder.github],
  },
  areaServed: ["United States", "United Kingdom", "Europe", "Saudi Arabia", "Middle East"],
  contactPoint: {
    "@type": "ContactPoint",
    email: site.contact.email,
    contactType: "sales",
    areaServed: "Worldwide",
  },
  knowsAbout: [
    "Cybersecurity consulting",
    "Security gap assessments",
    "ISO 27001 readiness",
    "SOC 2 readiness",
    "GDPR compliance support",
    "HIPAA readiness",
    "Saudi PDPL compliance support",
    "SAMA Cyber Security Framework readiness",
    "NCA Essential Cybersecurity Controls readiness",
    "PCI DSS readiness",
    "AI security assessment",
    "LLM application security",
    "RAG security",
    "AI governance",
    "Enterprise AI development",
    "AI automation",
    "Custom software development",
    "SaaS development",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.shortDescription,
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        {/* Enables scroll-reveal styles only when JS runs, so content is never hidden without it. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-sm bg-lime px-4 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </body>
    </html>
  );
}
