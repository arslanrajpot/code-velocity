export type SectionNavItem = { href: string; label: string };

/** Compact in-page navigation for long service pages. */
export function SectionNav({ items }: { items: SectionNavItem[] }) {
  return (
    <nav
      aria-label="On this page"
      className="surface-dark sticky top-16 z-30 border-y border-white/10 bg-ink/90 backdrop-blur"
    >
      <ul className="container-site flex gap-1 overflow-x-auto py-2 text-sm [scrollbar-width:none]">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <a
              href={item.href}
              className="inline-flex h-11 items-center px-4 text-paper/70 transition-colors hover:text-paper focus-visible:text-paper"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
