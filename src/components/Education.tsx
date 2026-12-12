import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="ACADEMICS"
          title="EDUCATION"
          subtitle="Strong computer science fundamentals and specialized DevOps engineering track."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 sm:left-4 w-px bg-gradient-to-b from-blue-500 via-cyan-400/60 to-purple-500/30"
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : idx * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="glass-card glass-card-hover relative rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {edu.period}
                  </span>
                </div>

                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-cyan-300">
                  {edu.status}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-200">{edu.specialization}</p>
                <p className="mt-2 text-sm text-[#A1A1AA]">{edu.institution}</p>

                <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                  <span className="font-mono text-xs text-[#A1A1AA]">Academic Performance</span>
                  <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-sm font-semibold text-cyan-200">
                    CGPA: {edu.cgpa}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
