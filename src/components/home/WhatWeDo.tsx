import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionIntro";
import { SERVICE_GROUPS, servicesInGroup, type ServiceGroup } from "@/content/services";

const GROUP_ORDER: ServiceGroup[] = ["ai", "products", "engineering"];

/** Services at a glance, in three groups. Full detail lives on /services. */
export function WhatWeDo() {
  return (
    <section aria-labelledby="what-we-do" className="surface-dark bg-charcoal py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="mb-6 text-mute">Services</Eyebrow>
            <h2 id="what-we-do" className="type-h2 text-balance">
              What we can build for you.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-paper/70">
              From one focused automation to a complete product. Most projects use more than one of
              these, and you don&apos;t need to know which before we talk.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {GROUP_ORDER.map((group, i) => (
            <Reveal
              key={group}
              delay={i * 70}
              className="flex flex-col rounded-2xl border border-white/10 bg-ink/60 p-7 sm:p-8"
            >
              <span className="font-mono text-sm text-lime">0{i + 1}</span>
              <h3 className="type-h3 mt-6">{SERVICE_GROUPS[group].title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-paper/65">{SERVICE_GROUPS[group].summary}</p>
              <ul className="mt-6 border-t border-white/10">
                {servicesInGroup(group).map((service) => (
                  <li key={service.id} className="border-b border-white/10">
                    <Link
                      href={`/services#${service.id}`}
                      className="group flex items-center justify-between gap-4 py-3.5 text-[0.9375rem] text-paper/85 transition-colors hover:text-paper"
                    >
                      {service.title}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-paper/40 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-lime"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <ArrowLink href="/services" className="text-paper">
            What each service includes
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
