import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Expertise() {
  return (
    <section
      id="expertise"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Technical Expertise"
          title="Stack & Capabilities"
          subtitle="Technologies and tools used across full-stack, real-time, and database-driven web applications."
        />

        <div className="divide-y divide-[#C5C5C5]/12 border-t border-b border-[#C5C5C5]/12">
          {SKILL_CATEGORIES.map((group, index) => (
            <div
              key={group.id}
              className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-[#101010]/70 md:grid-cols-12 md:items-baseline md:gap-8 md:px-4"
            >
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="font-mono-meta text-xs text-[#C8B08E]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-medium tracking-wide text-[#F3F1EC] sm:text-lg">
                  {group.category}
                </h3>
              </div>

              <div className="md:col-span-8">
                <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-[#C5C5C5] transition-colors group-hover:text-[#F3F1EC] sm:text-base"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
