import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolio';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDismissed(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onComplete();
        },
      });

      tl.fromTo(
        nameRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: 'power2.inOut' },
          '-=0.25'
        )
        .fromTo(
          roleRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
          '-=0.25'
        )
        .to({}, { duration: 0.35 })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.65,
          ease: 'power3.inOut',
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  const handleSkip = () => {
    if (containerRef.current) {
      gsap.killTweensOf(containerRef.current);
    }
    setDismissed(true);
    onComplete();
  };

  if (dismissed) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Portfolio introduction"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] px-6 text-[#F3F1EC]"
    >
      <div className="w-full max-w-2xl text-center">
        <div className="overflow-hidden">
          <div
            ref={nameRef}
            className="font-display text-4xl font-medium tracking-[0.12em] sm:text-6xl md:text-7xl"
          >
            {PROFILE.name}
          </div>
        </div>
        <div
          ref={lineRef}
          className="mx-auto my-5 h-px w-24 origin-center bg-[#C8B08E]/70"
        />
        <p
          ref={roleRef}
          className="font-mono-meta text-[11px] uppercase tracking-[0.28em] text-[#A5A5A5]"
        >
          {PROFILE.role} — {PROFILE.location}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="font-mono-meta absolute bottom-8 right-8 border border-[#C5C5C5]/20 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5] transition-colors hover:border-[#C8B08E] hover:text-[#F3F1EC]"
      >
        Skip Intro
      </button>
    </div>
  );
}
