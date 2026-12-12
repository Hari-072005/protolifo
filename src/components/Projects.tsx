import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Github, Layers, Lock, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const prefersReducedMotion = useReducedMotion();
  const isFeatured = Boolean(project.featured);
  const isWide = Boolean(project.featured || project.fullWidth);

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : (index % 2) * 0.08 }}
      className={`glass-card glass-card-hover group scroll-mt-24 overflow-hidden rounded-2xl ${
        isWide ? 'lg:col-span-2 grid lg:grid-cols-12' : 'flex flex-col'
      } ${
        isFeatured
          ? 'border-cyan-400/25 shadow-[0_24px_70px_-28px_rgba(34,211,238,0.28)]'
          : ''
      }`}
    >
      {/* Visual Mockup Pane */}
      <div
        className={`relative overflow-hidden border-b border-white/8 bg-[#070A10] ${
          isWide ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''
        }`}
      >
        {/* Minimal Window Bar */}
        <div className="flex items-center justify-between border-b border-white/8 bg-[#0B101B] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="font-mono text-[11px] text-[#A1A1AA]">
            project_{project.number}.preview
          </span>
          <span className="font-mono text-[10px] text-cyan-400">
            {isFeatured ? 'FLAGSHIP' : project.liveUrl ? 'LIVE' : 'PREVIEW'}
          </span>
        </div>

        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="rounded-lg border border-white/15 bg-[#080B12]/85 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300 backdrop-blur-md">
              PROJECT {project.number}
            </span>
            {isFeatured ? (
              <span className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200 backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                FLAGSHIP
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Project Details Pane */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
          isWide ? 'lg:col-span-5' : ''
        }`}
      >
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
            <Layers className="h-3.5 w-3.5 text-blue-400" />
            <span>{project.category}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl">
            {project.title}
          </h3>

          {project.subtitle ? (
            <p className="mt-1 font-mono text-xs font-medium text-blue-300">
              {project.subtitle}
            </p>
          ) : null}

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[0.9375rem]">
            {project.description}
          </p>

          {/* Key Features */}
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Key Capabilities
            </p>
            <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs text-zinc-300">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack + Action Links */}
        <div className="mt-6 border-t border-white/8 pt-5">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-cyan-400/50 hover:bg-white/[0.08]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}

            {!project.githubUrl && !project.liveUrl ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 font-mono text-[11px] text-[#A1A1AA]">
                <Lock className="h-3.5 w-3.5 text-zinc-500" />
                <span>Private Build</span>
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="SELECTED WORK"
          title="FEATURED PROJECTS"
          subtitle="Full-stack engineering platforms, AI-powered parametric security, healthcare workflows, and developer automation systems."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
