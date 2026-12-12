import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle2, Cloud, ImagePlus, ShieldCheck } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const [certImgError, setCertImgError] = useState(false);

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="CREDENTIALS"
          title="CERTIFICATIONS & ACHIEVEMENTS"
          subtitle="Verified cloud fundamentals and consistent problem-solving across competitive coding platforms."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Certification Card + Replaceable Certificate Image */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 to-cyan-500/15 text-cyan-300">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                    {CERTIFICATION.issuer} · {CERTIFICATION.credentialCode}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                    {CERTIFICATION.title}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                Certified
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              {CERTIFICATION.description}
            </p>

            {/* Replaceable Certificate Image Placeholder */}
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#070B13]">
              {!certImgError ? (
                <img
                  src={CERTIFICATION.certificateImage}
                  alt={`${CERTIFICATION.title} certificate`}
                  loading="lazy"
                  onError={() => setCertImgError(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                  <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-55" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                    <Cloud className="h-7 w-7" />
                  </div>
                  <p className="relative mt-4 font-display text-base font-semibold text-white">
                    {CERTIFICATION.title}
                  </p>
                  <p className="relative mt-1 text-xs text-[#A1A1AA]">
                    Certificate preview placeholder — drop your certificate image at{' '}
                    <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-cyan-300">
                      public/images/az900-certificate.png
                    </code>
                  </p>
                  <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-zinc-400">
                    <ImagePlus className="h-3.5 w-3.5 text-cyan-400" />
                    Replaceable Certificate Slot
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Achievements Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-purple-300">
                    Milestones
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">Key Achievements</h3>
                </div>
              </div>

              <ul className="mt-7 space-y-4">
                {ACHIEVEMENTS.map((achievement, idx) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-white/[0.02] p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Highlight 0{idx + 1}
                      </span>
                      <p className="mt-0.5 text-sm leading-relaxed text-zinc-200">{achievement}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-white/8 bg-gradient-to-r from-blue-500/10 via-cyan-500/5 to-transparent p-4">
              <p className="font-mono text-xs text-cyan-300">Platforms Practiced</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                HackerRank · CodeChef · LeetCode · GeeksforGeeks
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
