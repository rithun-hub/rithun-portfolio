import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] py-12 text-[#A5A5A5]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#C5C5C5]/12 pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-medium tracking-wide text-[#F3F1EC]">
              {PROFILE.shortName}
            </p>
            <p className="mt-1 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs uppercase tracking-[0.16em] text-[#A5A5A5] transition-colors hover:text-[#F3F1EC]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 font-mono-meta text-[11px] sm:flex-row sm:items-center">
          <p>© {year} {PROFILE.shortName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F1EC]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F1EC]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="transition-colors hover:text-[#F3F1EC]"
            >
              {PROFILE.contact.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
