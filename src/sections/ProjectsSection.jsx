import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, ExternalLink, Github, Layers, Link2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import { PROJECTS } from '../data/portfolioData';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';

export default function ProjectsSection() {
  const { config, openSetupModal } = usePortfolioLinks();
  const [showAll, setShowAll] = useState(false);

  const initialCount = 3;
  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, initialCount);
  const extraCount = Math.max(0, PROJECTS.length - initialCount);

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects &"
            highlight="Engineering Builds"
            subtitle="Real-world web applications and final-year electrical engineering control systems. Every card displays full project details upfront."
          />
        </div>

        {/* Project Grid — First 3 always visible, rest under View More */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const links = config.projectLinks[project.id] || {};
            const hasGithub = Boolean(links.githubUrl?.trim());
            const hasLive = Boolean(links.liveUrl?.trim());
            const liveLabel = links.liveLabel || 'Live Demo';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="flex"
              >
                <TiltCard className="flex w-full" maxTilt={5}>
                  <article className="glass-panel glass-panel-hover flex w-full flex-col overflow-hidden rounded-3xl">
                    {/* Cover Image */}
                    <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-slate-950">
                      <img
                        src={project.coverImage}
                        alt={`${project.title} cover`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent" />
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emeraldNeon/35 bg-obsidian/80 px-3 py-1 font-mono text-[11px] font-medium text-emeraldNeon backdrop-blur-md">
                          <Layers className="h-3 w-3" />
                          {project.category}
                        </span>
                        <span className="rounded-full border border-white/15 bg-obsidian/80 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                          {project.date}
                        </span>
                      </div>
                    </div>

                    {/* Content visible at first glance */}
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-bold leading-snug text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 text-xs text-slate-400">
                        {project.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyanNeon" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Highlighted Tech Stack */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-cyanNeon/25 bg-cyanNeon/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyanNeon"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons: GitHub + Live Demo / Video */}
                      <div className="relative z-10 mt-auto pt-6">
                        {!hasGithub && !hasLive ? (
                          <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                            <span className="font-mono text-[11px] text-slate-400">
                              {project.isTemplateSlot
                                ? 'In Progress — Links Pending'
                                : 'Academic / Hardware Build'}
                            </span>
                            <button
                              type="button"
                              onClick={() => openSetupModal('projects', `${project.title} — Links`)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-cyanNeon/35 bg-cyanNeon/5 px-3 py-2 text-xs font-medium text-cyanNeon transition hover:border-cyanNeon hover:bg-cyanNeon/15"
                            >
                              <Link2 className="h-3.5 w-3.5" />
                              Add Links
                            </button>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                            {hasGithub ? (
                              <a
                                href={links.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-emeraldNeon/50 hover:bg-emeraldNeon/10 hover:text-emeraldNeon sm:text-sm"
                              >
                                <Github className="h-4 w-4" />
                                GitHub
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  openSetupModal('projects', `${project.title} — GitHub Link`)
                                }
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/20 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:border-emeraldNeon/50 hover:bg-emeraldNeon/10 hover:text-emeraldNeon sm:text-sm"
                              >
                                <Link2 className="h-3.5 w-3.5" />
                                Add GitHub
                              </button>
                            )}

                            {hasLive ? (
                              <a
                                href={links.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-shimmer inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emeraldNeon to-cyanNeon px-3 py-2.5 text-xs font-bold text-obsidian transition hover:opacity-95 sm:text-sm"
                              >
                                {liveLabel}
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  openSetupModal('projects', `${project.title} — ${liveLabel}`)
                                }
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-cyanNeon/35 bg-cyanNeon/5 px-3 py-2.5 text-xs font-medium text-cyanNeon transition hover:bg-cyanNeon/15 sm:text-sm"
                              >
                                <Link2 className="h-3.5 w-3.5" />
                                Add {liveLabel}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* View More / Show Less Button */}
        {extraCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-2xl border border-emeraldNeon/40 bg-emeraldNeon/10 px-6 py-3 font-display text-sm font-semibold text-emeraldNeon shadow-[0_0_24px_rgba(0,245,160,0.12)] transition-all hover:bg-emeraldNeon hover:text-obsidian"
            >
              {showAll ? (
                <>
                  Show Fewer Projects
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  View More Projects (+{extraCount})
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
