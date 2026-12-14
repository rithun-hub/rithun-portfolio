import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <section
      id="contact"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="07"
          label="Contact"
          title="Get in Touch"
          subtitle="Open to software engineering internships, full-stack development roles, and meaningful technical collaborations."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="mt-3 block break-all font-display text-3xl font-medium text-[#F3F1EC] transition-colors hover:text-[#C8B08E] sm:text-5xl"
            >
              {PROFILE.contact.email}
            </a>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2.5 bg-[#F3F1EC] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Email
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 border border-[#C5C5C5]/25 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F3F1EC] transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#C8B08E]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-[#C5C5C5]/12 border-t border-b border-[#C5C5C5]/12">
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#C8B08E]"
              >
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                    GitHub
                  </p>
                  <p className="mt-1 text-base text-[#F3F1EC] group-hover:text-[#C8B08E]">
                    {PROFILE.contact.githubHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#A5A5A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B08E]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#C8B08E]"
              >
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-base text-[#F3F1EC] group-hover:text-[#C8B08E]">
                    {PROFILE.contact.linkedinHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#A5A5A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8B08E]"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center justify-between py-5">
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                    Location
                  </p>
                  <p className="mt-1 text-base text-[#F3F1EC]">
                    {PROFILE.location}
                  </p>
                </div>
                <MapPin className="h-4 w-4 text-[#C8B08E]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
