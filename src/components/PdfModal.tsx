import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  pdfUrl: string;
  downloadFilename: string;
}

export function PdfModal({
  isOpen,
  onClose,
  title,
  subtitle,
  pdfUrl,
  downloadFilename,
}: PdfModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-5xl flex-col border border-[#C5C5C5]/20 bg-[#101010]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5C5C5]/14 px-5 py-4">
          <div>
            <h3 className="font-display text-xl font-medium text-[#F3F1EC] sm:text-2xl">
              {title}
            </h3>
            {subtitle && (
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#C5C5C5]/25 px-3 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#C5C5C5] transition-colors hover:border-[#C8B08E] hover:text-[#F3F1EC]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open Tab
            </a>

            <a
              href={pdfUrl}
              download={downloadFilename}
              className="inline-flex items-center gap-1.5 bg-[#F3F1EC] px-3.5 py-1.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.14em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close document preview"
              className="inline-flex h-8 w-8 items-center justify-center border border-[#C5C5C5]/20 text-[#C5C5C5] transition-colors hover:border-[#F3F1EC] hover:text-[#F3F1EC]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#161616]">
          <iframe
            src={`${pdfUrl}#view=FitH`}
            title={title}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
