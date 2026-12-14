import { Download, Eye } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface AboutProps {
  onOpenResume: () => void;
}

export function About({ onOpenResume }: AboutProps) {
  return (
    <section
      id="about"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          label="About Me"
          title="Background & Focus"
          subtitle="Engineering practical full-stack software with clarity, structure, and real-time capability."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-display text-2xl leading-[1.38] text-[#F3F1EC] sm:text-3xl md:text-[2rem]">
              {PROFILE.aboutParagraph}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 bg-[#F3F1EC] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                View Resume
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2.5 border border-[#C5C5C5]/25 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F3F1EC] transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-[#C5C5C5]/12 border-t border-b border-[#C5C5C5]/12">
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                  Role
                </dt>
                <dd className="text-right text-sm text-[#F3F1EC]">
                  Full Stack Developer
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                  Location
                </dt>
                <dd className="text-right text-sm text-[#F3F1EC]">
                  {PROFILE.location}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                  Academic Track
                </dt>
                <dd className="text-right text-sm text-[#F3F1EC]">
                  {EDUCATION.degree} ({EDUCATION.status})
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                  Core Interests
                </dt>
                <dd className="text-right text-sm text-[#F3F1EC]">
                  Real-Time Apps, Responsive UI, Backend Systems
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
