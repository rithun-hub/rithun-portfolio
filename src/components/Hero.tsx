import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  introDone: boolean;
}

export function Hero({ introDone }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!introDone) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.hero-portrait',
        { scale: 1.04, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen border-b border-[#C5C5C5]/12 bg-[#080808] pt-24 pb-16 sm:pt-28 lg:flex lg:items-center lg:pt-24 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#A5A5A5]">
              <span className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] text-[#C8B08E]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="text-[#C5C5C5]/30" aria-hidden="true">
                /
              </span>
              <span className="font-mono-meta text-[11px] text-[#A5A5A5]">
                {PROFILE.role}
              </span>
            </div>

            <h1 className="hero-stagger font-display text-5xl font-medium leading-[0.94] tracking-[-0.015em] text-[#F3F1EC] sm:text-7xl md:text-8xl xl:text-[6.25rem]">
              RITHUN
              <br />
              SAKTHIVEL
            </h1>

            <div className="hero-stagger mt-8 max-w-xl border-l border-[#C8B08E]/50 pl-5">
              <p className="text-base leading-relaxed text-[#C5C5C5] sm:text-lg">
                {PROFILE.heroStatement}
              </p>
            </div>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 bg-[#F3F1EC] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
              >
                Selected Projects
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 border border-[#C5C5C5]/25 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F3F1EC] transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E]"
              >
                Contact
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Editorial Portrait Column */}
          <div className="lg:col-span-5">
            <div className="hero-portrait relative mx-auto max-w-md lg:ml-auto lg:max-w-none">
              <div className="relative overflow-hidden border border-[#C5C5C5]/15 bg-[#101010]">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
              </div>

              <div className="mt-3 flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                <span>{PROFILE.shortName}</span>
                <span>B.Tech IT · 2024–2028</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
