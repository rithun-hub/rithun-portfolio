import { Download, ExternalLink, Eye, FileText } from 'lucide-react';
import { CERTIFICATES, PROFILE, type CertificateItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface CertificationsProps {
  onPreviewCertificate: (cert: CertificateItem) => void;
  onOpenResume: () => void;
}

export function Certifications({
  onPreviewCertificate,
  onOpenResume,
}: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          label="Certifications & Resume"
          title="Verified Credentials"
          subtitle="Original internship completion documents and curriculum vitae."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between border border-[#C5C5C5]/14 bg-[#101010] p-7 sm:p-9"
            >
              <div>
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#C5C5C5]/12 pb-4">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#C8B08E]">
                    {cert.issuer}
                  </span>
                  <span className="font-mono-meta text-[11px] text-[#A5A5A5]">
                    Issued {cert.issuedDate}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-medium text-[#F3F1EC] sm:text-3xl">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm text-[#C5C5C5]">{cert.role}</p>
                <p className="mt-1 font-mono-meta text-xs text-[#A5A5A5]">
                  {cert.period}
                </p>

                {/* Embedded visual preview frame of the original PDF */}
                <div className="mt-6 overflow-hidden border border-[#C5C5C5]/12 bg-[#080808]">
                  <iframe
                    src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title={`${cert.issuer} certificate preview`}
                    className="pointer-events-none h-56 w-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#C5C5C5]/12 pt-5">
                <button
                  type="button"
                  onClick={() => onPreviewCertificate(cert)}
                  className="inline-flex items-center gap-2 bg-[#F3F1EC] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview Full
                </button>

                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#C5C5C5]/25 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F3F1EC] transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Open PDF
                </a>

                <a
                  href={cert.pdfUrl}
                  download={cert.filename}
                  className="inline-flex items-center gap-2 border border-[#C5C5C5]/15 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#C5C5C5] transition-colors hover:border-[#C8B08E] hover:text-[#F3F1EC]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Resume Band */}
        <div className="mt-12 flex flex-col justify-between gap-8 border border-[#C8B08E]/30 bg-[#101010] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden border border-[#C8B08E]/40 p-3 text-[#C8B08E] sm:block">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#C8B08E]">
                Curriculum Vitae
              </p>
              <h3 className="mt-1 font-display text-3xl font-medium text-[#F3F1EC]">
                {PROFILE.shortName} — Resume
              </h3>
              <p className="mt-2 text-sm text-[#A5A5A5]">
                Complete overview of technical skills, internships, deployed projects, and education.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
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
      </div>
    </section>
  );
}
