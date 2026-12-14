import { MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          label="Education"
          title="Academic Foundation"
        />

        <div className="grid grid-cols-1 gap-8 border border-[#C5C5C5]/14 bg-[#080808] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono-meta text-xs uppercase tracking-[0.2em] text-[#C8B08E]">
              {EDUCATION.period} · {EDUCATION.status}
            </p>
            <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#F3F1EC] sm:text-4xl">
              {EDUCATION.institution}
            </h3>
            <p className="mt-3 text-lg text-[#C5C5C5]">{EDUCATION.degree}</p>
          </div>

          <div className="border-t border-[#C5C5C5]/12 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
              Location
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-[#F3F1EC]">
              <MapPin className="h-4 w-4 text-[#C8B08E]" aria-hidden="true" />
              {EDUCATION.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
