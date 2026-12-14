import { FileCheck2 } from 'lucide-react';
import { EXPERIENCES, type ExperienceItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  onPreviewCertificate: (exp: ExperienceItem) => void;
}

export function Experience({ onPreviewCertificate }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="Professional Experience"
          title="Internships"
          subtitle="Verified industry internship experience in full-stack web development."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              className="flex flex-col justify-between border border-[#C5C5C5]/14 bg-[#080808] p-7 sm:p-9"
            >
              <div>
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#C5C5C5]/12 pb-4">
                  <span className="font-mono-meta text-xs uppercase tracking-[0.2em] text-[#C8B08E]">
                    0{idx + 1} / Internship
                  </span>
                  <span className="font-mono-meta text-xs text-[#A5A5A5]">
                    {exp.duration}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-medium tracking-wide text-[#F3F1EC] sm:text-4xl">
                  {exp.company}
                </h3>
                <p className="mt-2 text-base font-medium text-[#C5C5C5]">
                  {exp.position}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#C5C5C5]/12 pt-5">
                <span className="font-mono-meta text-xs text-[#A5A5A5]">
                  {exp.period}
                </span>

                <button
                  type="button"
                  onClick={() => onPreviewCertificate(exp)}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F3F1EC] transition-colors hover:text-[#C8B08E]"
                >
                  <FileCheck2 className="h-4 w-4 text-[#C8B08E]" aria-hidden="true" />
                  View Certificate
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
