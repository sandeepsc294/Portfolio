import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050816]/85 backdrop-blur-md"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0B1020] p-4 shadow-[0_32px_100px_rgba(0,0,0,0.75)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="font-mono tabular-nums text-[#00D4FF]">{project.index}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.name}
                </h3>
                {project.tagline && (
                  <p className="mt-1 font-display text-sm font-medium text-[#C4B5FD]">
                    {project.tagline}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectVisual projectId={project.id} compact />
            </div>

            <p className="mt-6 text-[0.96rem] leading-[1.75] text-[#A1A1AA]">
              {project.description}
            </p>

            {/* Scope Breakdown */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <h4 className="text-xs font-medium tracking-wide text-white">
                Architecture & Feature Scope
              </h4>
              <div className="mt-4 divide-y divide-white/[0.06]">
                {project.featureBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 whitespace-nowrap text-xs font-medium ${
                        item.scope === 'Planned Feature' ? 'text-[#C4B5FD]' : 'text-[#00D4FF]'
                      }`}
                    >
                      {item.scope}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack & AI Focus */}
            <div className="mt-6 space-y-4 border-t border-white/[0.08] pt-5">
              <div>
                <h4 className="text-xs font-medium tracking-wide text-white">Tech Stack</h4>
                {project.technologies.length > 0 ? (
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    {project.technologies.join(' · ')}
                  </p>
                ) : (
                  <p className="mt-2 text-sm italic text-[#C4B5FD]">{project.technologyNote}</p>
                )}
              </div>

              {project.aiFocus && project.aiFocus.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium tracking-wide text-[#00D4FF]">AI Focus</h4>
                  <p className="mt-2 text-sm text-[#A1A1AA]">
                    {project.aiFocus.join(' · ')}
                  </p>
                </div>
              )}
            </div>

            {/* Links & Close */}
            <div className="mt-8 flex flex-col-reverse items-stretch gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 text-sm font-medium text-white hover:border-white/30"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                ) : (
                  <span className="text-xs text-[#A1A1AA]">
                    Repository link not added yet.
                  </span>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-4 text-sm font-medium text-white hover:border-[#00D4FF]/50"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-[#050816] transition-colors hover:bg-[#00D4FF]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
