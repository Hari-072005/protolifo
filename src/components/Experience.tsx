import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="CAREER"
          title="EXPERIENCE"
          subtitle="Hands-on enterprise infrastructure, system operations, and security administration."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 sm:left-4 w-px bg-gradient-to-b from-cyan-400 via-blue-500/60 to-transparent"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[30px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300 bg-[#080B12] shadow-[0_0_16px_rgba(34,211,238,0.65)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                </span>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-blue-300">{exp.company}</p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1.5 font-mono text-xs text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-zinc-200">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <MapPin className="h-3.5 w-3.5 text-blue-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-zinc-300">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#A1A1AA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
