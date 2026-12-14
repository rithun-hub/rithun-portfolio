import { useEffect, useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#C5C5C5]/12 bg-[#080808]/90 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-baseline gap-3 text-[#F3F1EC]"
            aria-label="Rithun Sakthivel — Back to top"
          >
            <span className="font-display text-2xl font-medium tracking-wider">
              {PROFILE.initials}
            </span>
            <span className="hidden font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#A5A5A5] transition-colors group-hover:text-[#C8B08E] sm:inline">
              {PROFILE.shortName}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-xs uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-[#F3F1EC]'
                      : 'text-[#A5A5A5] hover:text-[#F3F1EC]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#C8B08E] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-2 border border-[#C5C5C5]/25 px-3.5 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#F3F1EC] transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C5C5C5]/20 text-[#F3F1EC] lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#080808] px-6 pt-24 pb-10 lg:hidden"
        >
          <nav className="flex flex-col gap-5">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-baseline justify-between border-b border-[#C5C5C5]/10 pb-3 transition-colors ${
                    isActive ? 'text-[#C8B08E]' : 'text-[#F3F1EC]'
                  }`}
                >
                  <span className="font-display text-3xl tracking-wide">{item.label}</span>
                  <span className="font-mono-meta text-xs text-[#A5A5A5]">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col gap-3 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex w-full items-center justify-center gap-2 border border-[#C8B08E]/60 py-3 font-mono-meta text-xs uppercase tracking-[0.2em] text-[#F3F1EC]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Resume
            </button>
            <p className="text-center font-mono-meta text-[11px] text-[#A5A5A5]">
              {PROFILE.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
