import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Camera, Download, Mail, Sparkles } from 'lucide-react';
import { FLOATING_TECH_BADGES, PROFILE } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
}

const TONE_CLASSES: Record<'cyan' | 'blue' | 'purple', string> = {
  cyan: 'border-cyan-400/25 bg-[#0D1424]/90 text-cyan-200 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.35)]',
  blue: 'border-blue-400/25 bg-[#0D1424]/90 text-blue-200 shadow-[0_8px_24px_-8px_rgba(59,130,246,0.35)]',
  purple:
    'border-purple-400/25 bg-[#0D1424]/90 text-purple-200 shadow-[0_8px_24px_-8px_rgba(139,92,246,0.35)]',
};

export function Hero({ onDownloadResume }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageIndex, setImageIndex] = useState(0);
  const [allImagesFailed, setAllImagesFailed] = useState(false);

  const currentPhotoSrc = PROFILE.profileImages[imageIndex];

  const handleImageError = () => {
    if (imageIndex + 1 < PROFILE.profileImages.length) {
      setImageIndex((prev) => prev + 1);
    } else {
      setAllImagesFailed(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(59,130,246,0.28) 0%, rgba(34,211,238,0.14) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Engineering Identity & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Availability Indicator */}
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${
                      prefersReducedMotion ? '' : 'animate-ping'
                    }`}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </span>

              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#A1A1AA]">
                <Sparkles className="h-3 w-3 text-cyan-400" />
                KL University · CSE (DevOps)
              </span>
            </motion.div>

            {/* Small Introductory Text */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-cyan-400 sm:text-sm"
            >
              {PROFILE.greeting}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]"
            >
              MUNNANGI{' '}
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                HARI HARA NADH
              </span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              variants={itemVariants}
              className="mt-4 font-display text-lg font-medium text-zinc-200 sm:text-xl"
            >
              {PROFILE.title}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-[1.0625rem]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(59,130,246,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(34,211,238,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Animated Floating Technology Labels */}
            <motion.div variants={itemVariants} className="mt-10">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Core Engineering Stack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {FLOATING_TECH_BADGES.map((badge, idx) => (
                  <motion.span
                    key={badge.label}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: [0, idx % 2 === 0 ? -4 : 4, 0],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: 3.6 + (idx % 3) * 0.6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.2,
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.04 }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium backdrop-blur-md transition-colors ${
                      TONE_CLASSES[badge.tone]
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                    {badge.label}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Portrait Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[410px]">
              {/* Blue & Cyan Aura Glow behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.25rem] opacity-75 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(59,130,246,0.38), rgba(34,211,238,0.18) 52%, rgba(139,92,246,0.12) 75%, transparent 85%)',
                }}
              />

              {/* Architectural Frame */}
              <div className="relative rounded-[2rem] border border-cyan-400/25 bg-gradient-to-b from-[#111829] to-[#080B12] p-3 shadow-[0_0_65px_-18px_rgba(59,130,246,0.55)]">
                {/* Corner Reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-6 w-6 rounded-tl-[2rem] border-t-2 border-l-2 border-cyan-400/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 rounded-br-[2rem] border-b-2 border-r-2 border-blue-400/70"
                />

                {/* Inner Portrait Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0A0F1A]">
                  {!allImagesFailed ? (
                    <>
                      <img
                        src={currentPhotoSrc}
                        alt="Munnangi Hari Hara Nadh — Software Developer & DevOps Engineer"
                        onError={handleImageError}
                        className="h-full w-full object-cover object-top"
                      />
                      {/* Subtle bottom vignette for crisp badge readability */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/35 to-transparent"
                      />
                    </>
                  ) : (
                    /* Clean, honest fallback plaque when user's real photo has not yet been dropped in */
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-grid-pattern opacity-60"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute h-56 w-56 rounded-full border border-cyan-400/15"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute h-72 w-72 rounded-full border border-blue-500/10"
                      />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-blue-600/25 via-cyan-500/15 to-purple-600/20 shadow-[0_0_40px_-8px_rgba(34,211,238,0.45)]">
                        <span className="font-display text-3xl font-bold tracking-wider bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                          {PROFILE.initials}
                        </span>
                      </div>
                      <p className="relative mt-5 font-display text-base font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="relative mt-1 font-mono text-xs text-cyan-300">
                        Software Developer · DevOps
                      </p>
                      <div className="relative mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-[#A1A1AA]">
                        <Camera className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Add photo at public/images/profile.jpg</span>
                      </div>
                    </div>
                  )}

                  {/* Bottom Identity Tag inside frame */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#080B12]/80 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                        DevOps &amp; Cloud Engineer
                      </p>
                      <p className="font-display text-xs font-semibold text-white">
                        KL University · Final Year
                      </p>
                    </div>
                    <a
                      href="#contact"
                      aria-label="Connect with Hari Hara Nadh"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-200 transition-colors hover:bg-cyan-500/25"
                    >
                      <ArrowDownRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
