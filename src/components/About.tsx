import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_STATS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const STAT_ICONS = [GraduationCap, Award, Code2, Briefcase];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="PROFILE"
          title="ABOUT ME"
          subtitle="Bridging software engineering, cloud-native architecture, and automated delivery."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-xs text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span>engineer_overview.md</span>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-zinc-300">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Animated Statistic Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="glass-card glass-card-hover group rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300 transition-colors group-hover:border-cyan-400/40 group-hover:bg-cyan-500/15">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[#A1A1AA]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">{stat.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
