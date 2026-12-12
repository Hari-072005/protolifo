import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#060910] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] font-display text-xs font-bold tracking-wider text-cyan-300">
            {PROFILE.initials}
          </div>
          <div>
            <p className="text-sm font-medium text-white">
              Designed &amp; Developed by {PROFILE.name}
            </p>
            <p className="text-xs text-[#A1A1AA]">
              © 2026 {PROFILE.name}. All Rights Reserved.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-blue-400/40 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-purple-400/40 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-white cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-cyan-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
