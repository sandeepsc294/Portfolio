import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeading } from './SectionHeading';

type ProjectFilter = 'All' | Project['category'];

const FILTER_OPTIONS: ProjectFilter[] = ['All', 'Personal Project', 'College Group Project'];

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Projects"
            title="Personal and academic projects focused on building practical digital solutions through Software Development, Artificial Intelligence, and Generative AI."
          />

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B1020]/80 p-1 sm:inline-flex sm:w-fit"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`min-h-[38px] flex-1 whitespace-nowrap rounded-lg px-3 text-center text-xs font-medium transition-colors duration-200 sm:flex-none sm:px-3.5 ${
                    active
                      ? 'bg-gradient-to-r from-[#7657FF] to-[#5E42E8] text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {option === 'All' ? 'All Projects' : option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards */}
        <div className="mt-14 space-y-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const reverseOnDesktop = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel overflow-hidden rounded-3xl p-4 transition-colors duration-300 hover:border-white/20 sm:p-7 lg:p-8"
                >
                  <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
                    {/* Conceptual Preview */}
                    <div
                      className={`lg:col-span-6 ${
                        reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ProjectVisual projectId={project.id} />
                    </div>

                    {/* Details Column */}
                    <div
                      className={`flex flex-col lg:col-span-6 ${
                        reverseOnDesktop ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                      }`}
                    >
                      <div>
                        {/* Quiet unboxed kicker metadata */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A1A1AA]">
                          <span className="font-mono tabular-nums text-[#00D4FF]">
                            {project.index}.
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          {project.name}
                        </h3>

                        {project.tagline && (
                          <p className="mt-1.5 font-display text-sm font-medium text-[#C4B5FD]">
                            {project.tagline}
                          </p>
                        )}

                        <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#A1A1AA]">
                          {project.summary}
                        </p>

                        {/* Core Areas list */}
                        <div className="mt-6">
                          <h4 className="text-xs font-medium tracking-wide text-white/90">
                            Key Areas
                          </h4>
                          <ul className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-2 text-sm text-[#A1A1AA] sm:grid-cols-2">
                            {project.keyAreas.map((area) => (
                              <li key={area} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00D4FF]"
                                />
                                <span>{area}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Unboxed Tech Stack & AI Focus */}
                        <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-4">
                          {project.technologies.length > 0 ? (
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                              <span className="mr-2 font-medium text-white/85">Tech Stack:</span>
                              {project.technologies.join(' · ')}
                            </p>
                          ) : (
                            <p className="text-xs italic text-[#C4B5FD]">
                              {project.technologyNote}
                            </p>
                          )}
                          {project.aiFocus && project.aiFocus.length > 0 && (
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                              <span className="mr-2 font-medium text-[#00D4FF]">AI Focus:</span>
                              {project.aiFocus.join(' · ')}
                            </p>
                          )}
                          {project.statusNote && (
                            <p className="pt-0.5 text-xs text-[#A1A1AA]/85">{project.statusNote}</p>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#050816] transition-all duration-200 hover:bg-[#00D4FF]"
                        >
                          View Details
                          <ArrowUpRight className="h-4 w-4" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
                          >
                            <Github className="h-4 w-4" />
                            GitHub
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#00D4FF]/50"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
