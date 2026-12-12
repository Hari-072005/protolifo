import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATION,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  hasPdfAsset: boolean;
}

export function ResumeModal({ open, onClose, hasPdfAsset }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0D121F] shadow-2xl print:max-h-none print:border-none print:bg-white print:text-black print:shadow-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080B12]/80 px-5 py-4 print:hidden">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3 id="resume-modal-title" className="font-display text-base font-semibold text-white">
                    Resume — {PROFILE.name}
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    {hasPdfAsset
                      ? 'Ready to download PDF or print formatted summary'
                      : 'Formatted resume sheet · Save as PDF via Print or add public/resume.pdf'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {hasPdfAsset ? (
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Munnangi_Hari_Hara_Nadh_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 hover:brightness-110"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save as PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#A1A1AA] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="overflow-y-auto p-6 sm:p-8 text-sm text-zinc-200 space-y-6 print:overflow-visible print:text-zinc-900">
              <div className="border-b border-white/10 pb-5 print:border-zinc-300">
                <h1 className="font-display text-2xl font-bold tracking-tight text-white print:text-black">
                  {PROFILE.name}
                </h1>
                <p className="mt-1 text-sm font-medium text-cyan-300 print:text-blue-700">
                  {PROFILE.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#A1A1AA] print:text-zinc-700">
                  <span>{PROFILE.email}</span>
                  <span>{PROFILE.phone}</span>
                  <span>{PROFILE.location}</span>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:underline print:text-blue-700"
                  >
                    GitHub <ExternalLink className="h-3 w-3 print:hidden" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:underline print:text-blue-700"
                  >
                    LinkedIn <ExternalLink className="h-3 w-3 print:hidden" />
                  </a>
                </div>
              </div>

              {/* Education */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400 print:text-blue-800">
                  Education
                </h2>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 print:border-zinc-300 print:bg-transparent"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-white print:text-black">{edu.degree}</p>
                        <span className="font-mono text-xs text-cyan-300 print:text-blue-700">
                          CGPA {edu.cgpa}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 print:text-zinc-800">{edu.specialization}</p>
                      <p className="mt-1 text-xs text-[#A1A1AA] print:text-zinc-600">
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400 print:text-blue-800">
                  Experience
                </h2>
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="mt-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-white print:text-black">
                        {exp.role} — <span className="text-cyan-300 print:text-blue-700">{exp.company}</span>
                      </p>
                      <span className="font-mono text-xs text-[#A1A1AA] print:text-zinc-600">
                        {exp.duration}
                      </span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-300 print:text-zinc-800">
                      {exp.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {/* Projects */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400 print:text-blue-800">
                  Key Projects
                </h2>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-white print:text-black">{proj.title}</p>
                        <span className="font-mono text-[11px] text-[#A1A1AA] print:text-zinc-600">
                          {proj.techStack.join(' · ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-300 print:text-zinc-800">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400 print:text-blue-800">
                  Technical Skills
                </h2>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-zinc-300 print:text-zinc-800">
                      <span className="font-semibold text-white print:text-black">{cat.title}: </span>
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              {/* Certifications & Achievements */}
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400 print:text-blue-800">
                  Certification &amp; Achievements
                </h2>
                <p className="mt-2 text-xs font-semibold text-white print:text-black">
                  {CERTIFICATION.title}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-zinc-300 print:text-zinc-800">
                  {ACHIEVEMENTS.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
