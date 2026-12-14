import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

interface ImageLightboxProps {
  isOpen: boolean;
  projectTitle: string;
  images: LightboxImage[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function ImageLightbox({
  isOpen,
  projectTitle,
  images,
  currentIndex,
  onSelectIndex,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, currentIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen || images.length === 0) return null;

  const active = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot viewer`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808]/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#C8B08E]">
            {projectTitle} — {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(images.length).padStart(2, '0')}
          </p>
          <p className="mt-1 text-sm text-[#C5C5C5]">{active.caption}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close screenshot viewer"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#C5C5C5]/20 text-[#F3F1EC] transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex - 1 + images.length) % images.length)}
            aria-label="Previous screenshot"
            className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#C5C5C5]/20 bg-[#080808]/80 text-[#F3F1EC] transition-colors hover:border-[#C8B08E] sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={active.src}
          alt={active.alt}
          className="max-h-[72vh] w-auto max-w-full border border-[#C5C5C5]/15 object-contain"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex + 1) % images.length)}
            aria-label="Next screenshot"
            className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#C5C5C5]/20 bg-[#080808]/80 text-[#F3F1EC] transition-colors hover:border-[#C8B08E] sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        className="mx-auto flex w-full max-w-6xl justify-center gap-2.5 overflow-x-auto pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => onSelectIndex(idx)}
            aria-label={`View screenshot ${idx + 1}: ${img.caption}`}
            className={`h-14 w-24 shrink-0 overflow-hidden border transition-all ${
              idx === currentIndex
                ? 'border-[#C8B08E] opacity-100'
                : 'border-[#C5C5C5]/15 opacity-50 hover:opacity-85'
            }`}
          >
            <img
              src={img.src}
              alt=""
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
