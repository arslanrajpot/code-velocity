"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  // Close the menu whenever the route changes.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const closeOnDesktop = () => window.innerWidth >= 1280 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", closeOnDesktop);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", closeOnDesktop);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="surface-dark sticky top-0 z-50">
      {/* The blur lives on this bar, not the header: backdrop-filter would trap the fixed menu. */}
      <div
        className={cn(
          "border-b transition-colors duration-300",
          open ? "bg-ink" : scrolled ? "bg-ink/85 backdrop-blur-md" : "bg-ink/30 backdrop-blur-md",
          scrolled || open ? "border-white/10" : "border-transparent",
        )}
      >
      <div className="container-site flex h-16 items-center justify-between gap-6 xl:h-[4.5rem]">
        <Link href="/" aria-label={`${site.name} — home`} className="relative z-10">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav
              .filter((item) => item.href !== "/contact")
              .map((item) => {
                const active = isActive(pathname, item.href);
                const link = (
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center gap-1 px-3 text-[0.9375rem] transition-colors duration-300",
                      active ? "text-paper" : "text-paper/65 hover:text-paper",
                    )}
                  >
                    {item.label}
                    {item.children && <ChevronDown aria-hidden="true" className="size-3.5 opacity-60" />}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-1.5 h-px origin-left bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)]",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                );
                if (!item.children) return <li key={item.href}>{link}</li>;
                return (
                  <li key={item.href} className="group relative">
                    {link}
                    {/* Opens on hover and on keyboard focus, so it needs no script. */}
                    <div className="invisible absolute left-0 top-full z-20 w-72 pt-2 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <ul className="border border-white/10 bg-ink p-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={pathname === child.href ? "page" : undefined}
                              className={cn(
                                "block px-3 py-2.5 text-[0.9375rem] transition-colors hover:bg-white/[0.05] hover:text-paper",
                                pathname === child.href ? "text-lime" : "text-paper/75",
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Wrapped: the button's own inline-flex would override `hidden`. */}
          <span className="hidden sm:block">
            <ButtonLink href={site.cta.href}>{site.cta.label}</ButtonLink>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="relative z-10 grid size-11 place-items-center border border-white/15 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[1.5px] w-5 bg-paper transition-transform duration-300",
                  open && "translate-y-[5.25px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-[1.5px] w-5 bg-paper transition-transform duration-300",
                  open && "-translate-y-[5.25px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-ink xl:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-10 pt-6">
              <ul className="flex-1 border-t border-white/10">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i + 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-white/10"
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-4"
                      >
                        <span
                          className={cn(
                            "font-display text-[1.75rem] font-medium leading-none tracking-[-0.03em]",
                            active ? "text-lime" : "text-paper",
                          )}
                        >
                          {item.label}
                        </span>
                        <ArrowRight aria-hidden="true" className="size-5 text-paper/40" />
                      </Link>
                      {item.children && (
                        <ul className="mb-4 space-y-1 border-l border-white/10 pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpen(false)}
                                aria-current={pathname === child.href ? "page" : undefined}
                                className={cn(
                                  "block py-2 text-base",
                                  pathname === child.href ? "text-lime" : "text-paper/70",
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-10 space-y-3">
                <ButtonLink href={site.cta.href} size="lg" className="w-full">
                  {site.cta.label}
                </ButtonLink>
                <ButtonLink href={site.booking.url} external size="lg" variant="secondary" className="w-full">
                  {site.booking.label}
                </ButtonLink>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="block pt-3 text-center font-mono text-sm text-paper/60"
                >
                  {site.contact.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
