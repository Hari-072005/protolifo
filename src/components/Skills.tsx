import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  cloud: Cloud,
  database: Database,
  wrench: Wrench,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { badge: string; iconBox: string; chipHover: string }
> = {
  cyan: {
    badge: 'text-cyan-300 border-cyan-400/25 bg-cyan-500/10',
    iconBox: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
    chipHover: 'hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-cyan-100',
  },
  blue: {
    badge: 'text-blue-300 border-blue-400/25 bg-blue-500/10',
    iconBox: 'border-blue-400/25 bg-blue-500/10 text-blue-300',
    chipHover: 'hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-100',
  },
  purple: {
    badge: 'text-purple-300 border-purple-400/25 bg-purple-500/10',
    iconBox: 'border-purple-400/25 bg-purple-500/10 text-purple-300',
    chipHover: 'hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-100',
  },
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="CAPABILITIES"
          title="TECHNICAL SKILLS"
          subtitle="Categorized full-stack, cloud, and DevOps engineering toolkit built through academic rigor and hands-on systems work."
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200'
                : 'border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-white'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                selectedCategory === category.id
                  ? 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200'
                  : 'border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-white'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Categorized Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            const accent = ACCENT_STYLES[category.accent];
            const isWide = category.id === 'cloud-devops' && selectedCategory === 'all';

            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : idx * 0.06 }}
                className={`glass-card glass-card-hover rounded-2xl p-6 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">{category.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${accent.badge}`}
                  >
                    {category.skills.length}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      className={`group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-zinc-200 transition-colors duration-200 ${accent.chipHover}`}
                    >
                      <span>{skill.name}</span>
                      {skill.tag ? (
                        <span className="font-mono text-[10px] text-[#A1A1AA] group-hover:text-current">
                          · {skill.tag}
                        </span>
                      ) : null}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
