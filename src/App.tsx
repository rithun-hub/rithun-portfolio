import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  NAV_ITEMS,
  PROFILE,
  type CertificateItem,
  type ExperienceItem,
} from './data/portfolio';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PdfModal } from './components/PdfModal';

gsap.registerPlugin(ScrollTrigger);

interface ActiveDocument {
  title: string;
  subtitle?: string;
  pdfUrl: string;
  downloadFilename: string;
}

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeDocument, setActiveDocument] = useState<ActiveDocument | null>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleOpenResume = useCallback(() => {
    setActiveDocument({
      title: `${PROFILE.shortName} — Resume`,
      subtitle: 'Curriculum Vitae',
      pdfUrl: PROFILE.resumeUrl,
      downloadFilename: PROFILE.resumeFilename,
    });
  }, []);

  const handlePreviewCertificate = useCallback((cert: CertificateItem) => {
    setActiveDocument({
      title: cert.title,
      subtitle: `${cert.issuer} · ${cert.period}`,
      pdfUrl: cert.pdfUrl,
      downloadFilename: cert.filename,
    });
  }, []);

  const handlePreviewExperienceCert = useCallback((exp: ExperienceItem) => {
    setActiveDocument({
      title: exp.certificateLabel,
      subtitle: `${exp.company} · ${exp.period}`,
      pdfUrl: exp.certificateUrl,
      downloadFilename: `${exp.id}-certificate.pdf`,
    });
  }, []);

  // Scroll-based active section tracking
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -55% 0px',
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // GSAP subtle scroll-triggered section reveals
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('.reveal-section');
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F3F1EC]">
      <CinematicIntro onComplete={handleIntroComplete} />

      <Navbar activeSection={activeSection} onOpenResume={handleOpenResume} />

      <main>
        <Hero introDone={introDone} />
        <About onOpenResume={handleOpenResume} />
        <Expertise />
        <Experience onPreviewCertificate={handlePreviewExperienceCert} />
        <Projects />
        <Education />
        <Certifications
          onPreviewCertificate={handlePreviewCertificate}
          onOpenResume={handleOpenResume}
        />
        <Contact />
      </main>

      <Footer />

      <PdfModal
        isOpen={Boolean(activeDocument)}
        onClose={() => setActiveDocument(null)}
        title={activeDocument?.title ?? ''}
        subtitle={activeDocument?.subtitle}
        pdfUrl={activeDocument?.pdfUrl ?? ''}
        downloadFilename={activeDocument?.downloadFilename ?? 'document.pdf'}
      />
    </div>
  );
}

export default App;
