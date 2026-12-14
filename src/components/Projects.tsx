import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ImageLightbox } from './ImageLightbox';

interface ProjectGalleryProps {
  project: ProjectItem;
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenLightbox: (idx: number) => void;
}

function ProjectGallery({
  project,
  activeIndex,
  onSelectIndex,
  onOpenLightbox,
}: ProjectGalleryProps) {
  const current = project.screenshots[activeIndex];

  return (
    <div className="space-y-3">
      <div className="group relative overflow-hidden border border-[#C5C5C5]/15 bg-[#101010]">
        <img
          src={current.src}
          alt={current.alt}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
        />
        <button
          type="button"
          onClick={() => onOpenLightbox(activeIndex)}
          aria-label={`Expand ${project.name} screenshot`}
          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-[#C5C5C5]/25 bg-[#080808]/85 px-3 py-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#F3F1EC] backdrop-blur-sm transition-colors hover:border-[#C8B08E] hover:text-[#C8B08E]"
        >
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          Inspect
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-meta text-[11px] text-[#A5A5A5]">
          {current.caption}
        </span>

        <div className="flex items-center gap-2">
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-label={`Show ${project.name} view ${idx + 1}`}
              className={`h-11 w-16 overflow-hidden border transition-all ${
                idx === activeIndex
                  ? 'border-[#C8B08E] opacity-100'
                  : 'border-[#C5C5C5]/15 opacity-55 hover:opacity-90'
              }`}
            >
              <img
                src={shot.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectMeta({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-col justify-between">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono-meta text-xs uppercase tracking-[0.2em]">
          <span className="text-[#C8B08E]">Project {project.number}</span>
          <span className="text-[#C5C5C5]/30" aria-hidden="true">
            /
          </span>
          <span className="text-[#A5A5A5]">{project.category}</span>
        </div>

        <h3 className="font-display text-4xl font-medium tracking-tight text-[#F3F1EC] sm:text-5xl">
          {project.name}
        </h3>

        <p className="mt-5 text-base leading-relaxed text-[#C5C5C5]">
          {project.description}
        </p>

        {project.technologies && project.technologies.length > 0 && (
          <div className="mt-6">
            <p className="mb-2.5 font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#A5A5A5]">
              Stack
            </p>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#C5C5C5]/18 px-3 py-1 font-mono-meta text-[11px] text-[#F3F1EC]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-8">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 bg-[#F3F1EC] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
        >
          Live Demo
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedScreenshots, setSelectedScreenshots] = useState<Record<string, number>>({});
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectItem;
    index: number;
  } | null>(null);

  const getIndex = (id: string) => selectedScreenshots[id] ?? 0;
  const setIndex = (id: string, idx: number) =>
    setSelectedScreenshots((prev) => ({ ...prev, [id]: idx }));

  return (
    <section
      id="projects"
      className="reveal-section border-b border-[#C5C5C5]/12 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          label="Selected Projects"
          title="Built & Deployed"
          subtitle="Five production-deployed web platforms spanning real-time communication, file transfer, 3D architecture, online assessment, and community systems."
        />

        <div className="space-y-24 lg:space-y-32">
          {PROJECTS.map((project) => {
            const activeIdx = getIndex(project.id);

            if (project.layout === 'panoramic') {
              return (
                <article
                  key={project.id}
                  className="border-t border-[#C5C5C5]/12 pt-12"
                >
                  <ProjectGallery
                    project={project}
                    activeIndex={activeIdx}
                    onSelectIndex={(idx) => setIndex(project.id, idx)}
                    onOpenLightbox={(idx) =>
                      setLightboxState({ project, index: idx })
                    }
                  />
                  <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                      <div className="mb-3 flex items-center gap-3 font-mono-meta text-xs uppercase tracking-[0.2em]">
                        <span className="text-[#C8B08E]">
                          Project {project.number}
                        </span>
                        <span className="text-[#C5C5C5]/30" aria-hidden="true">
                          /
                        </span>
                        <span className="text-[#A5A5A5]">{project.category}</span>
                      </div>
                      <h3 className="font-display text-4xl font-medium tracking-tight text-[#F3F1EC] sm:text-5xl">
                        {project.name}
                      </h3>
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C5C5C5]">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex lg:col-span-4 lg:justify-end">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 bg-[#F3F1EC] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
                      >
                        Live Demo
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              );
            }

            if (project.layout === 'featured-top') {
              return (
                <article
                  key={project.id}
                  className="border-t border-[#C5C5C5]/12 pt-12"
                >
                  <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">
                      <div className="mb-3 flex items-center gap-3 font-mono-meta text-xs uppercase tracking-[0.2em]">
                        <span className="text-[#C8B08E]">
                          Project {project.number}
                        </span>
                        <span className="text-[#C5C5C5]/30" aria-hidden="true">
                          /
                        </span>
                        <span className="text-[#A5A5A5]">{project.category}</span>
                      </div>
                      <h3 className="font-display text-4xl font-medium tracking-tight text-[#F3F1EC] sm:text-5xl">
                        {project.name}
                      </h3>
                    </div>
                    <div className="lg:col-span-5 lg:text-right">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 bg-[#F3F1EC] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#C8B08E]"
                      >
                        Live Demo
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  <p className="mb-8 max-w-3xl text-base leading-relaxed text-[#C5C5C5]">
                    {project.description}
                  </p>

                  <ProjectGallery
                    project={project}
                    activeIndex={activeIdx}
                    onSelectIndex={(idx) => setIndex(project.id, idx)}
                    onOpenLightbox={(idx) =>
                      setLightboxState({ project, index: idx })
                    }
                  />
                </article>
              );
            }

            if (project.layout === 'staggered') {
              return (
                <article
                  key={project.id}
                  className="border-t border-[#C5C5C5]/12 pt-12"
                >
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className="lg:col-span-5">
                      <ProjectMeta project={project} />
                    </div>
                    <div className="lg:col-span-7">
                      <ProjectGallery
                        project={project}
                        activeIndex={activeIdx}
                        onSelectIndex={(idx) => setIndex(project.id, idx)}
                        onOpenLightbox={(idx) =>
                          setLightboxState({ project, index: idx })
                        }
                      />
                    </div>
                  </div>
                </article>
              );
            }

            if (project.layout === 'split-left') {
              return (
                <article
                  key={project.id}
                  className="border-t border-[#C5C5C5]/12 pt-12"
                >
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className="lg:col-span-5">
                      <ProjectMeta project={project} />
                    </div>
                    <div className="lg:col-span-7">
                      <ProjectGallery
                        project={project}
                        activeIndex={activeIdx}
                        onSelectIndex={(idx) => setIndex(project.id, idx)}
                        onOpenLightbox={(idx) =>
                          setLightboxState({ project, index: idx })
                        }
                      />
                    </div>
                  </div>
                </article>
              );
            }

            // Default: 'split-right' (Project 01 - LIVE)
            return (
              <article
                key={project.id}
                className="border-t border-[#C5C5C5]/12 pt-12"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <div className="order-2 lg:order-1 lg:col-span-7">
                    <ProjectGallery
                      project={project}
                      activeIndex={activeIdx}
                      onSelectIndex={(idx) => setIndex(project.id, idx)}
                      onOpenLightbox={(idx) =>
                        setLightboxState({ project, index: idx })
                      }
                    />
                  </div>
                  <div className="order-1 lg:order-2 lg:col-span-5">
                    <ProjectMeta project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        isOpen={Boolean(lightboxState)}
        projectTitle={lightboxState?.project.name ?? ''}
        images={lightboxState?.project.screenshots ?? []}
        currentIndex={lightboxState?.index ?? 0}
        onSelectIndex={(idx) =>
          setLightboxState((prev) => (prev ? { ...prev, index: idx } : null))
        }
        onClose={() => setLightboxState(null)}
      />
    </section>
  );
}
