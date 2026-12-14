interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, label, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#C5C5C5]/14 pb-8 md:mb-16 md:flex-row md:items-end">
      <div>
        <div className="mb-3 flex items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#C8B08E]">
          <span>{index}</span>
          <span className="h-px w-6 bg-[#C8B08E]/50" aria-hidden="true" />
          <span className="text-[#A5A5A5]">{label}</span>
        </div>
        <h2 className="font-display text-4xl font-medium tracking-tight text-[#F3F1EC] sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md text-sm leading-relaxed text-[#A5A5A5] md:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
