import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProjectsMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080B12]/80 backdrop-blur-xl shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-b border-transparent bg-[#080B12]/50 backdrop-blur-md'
      }`}
    >
      {/* Reading progress bar */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* HHN Brand Logo */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          aria-label="HHN — Back to Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-purple-600/20 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)] transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-sm font-bold tracking-wider bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
              {PROFILE.initials}
            </span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-display text-sm font-semibold tracking-wide text-white">
              Hari Hara Nadh
            </span>
            <span className="font-mono text-[11px] text-[#A1A1AA]">
              SDE · DevOps · Cloud
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;

            if (item.id === 'projects') {
              return (
                <li
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setProjectsMenuOpen(true)}
                  onMouseLeave={() => setProjectsMenuOpen(false)}
                >
                  <div className="inline-flex items-center">
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setProjectsMenuOpen(false);
                      }}
                      className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="navActivePill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 -z-10 rounded-full border border-cyan-400/25 bg-gradient-to-r from-blue-500/20 to-cyan-500/15"
                        />
                      ) : null}
                      <span>{item.label}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setProjectsMenuOpen((prev) => !prev)}
                      aria-expanded={projectsMenuOpen}
                      aria-haspopup="menu"
                      aria-label="Toggle individual projects menu"
                      className="mr-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          projectsMenuOpen ? 'rotate-180 text-cyan-300' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {projectsMenuOpen ? (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        role="menu"
                        aria-label="Projects submenu"
                        className="absolute left-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border border-white/12 bg-[#0B101C]/95 p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                      >
                        <div className="mb-1 flex items-center justify-between px-3 py-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                            Featured Projects
                          </span>
                          <a
                            href="#projects"
                            onClick={() => {
                              setActiveId('projects');
                              setProjectsMenuOpen(false);
                            }}
                            className="font-mono text-[10px] text-[#A1A1AA] hover:text-white"
                          >
                            View All
                          </a>
                        </div>
                        <div className="space-y-1">
                          {PROJECTS.map((proj) => (
                            <a
                              key={proj.id}
                              role="menuitem"
                              href={`#project-${proj.id}`}
                              onClick={() => {
                                setActiveId('projects');
                                setProjectsMenuOpen(false);
                              }}
                              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/[0.05]"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] text-cyan-400">
                                    {proj.number}
                                  </span>
                                  <span className="truncate text-xs font-semibold text-zinc-100 group-hover:text-cyan-200">
                                    {proj.shortTitle}
                                  </span>
                                </div>
                                <p className="truncate pl-5 text-[11px] text-[#A1A1AA]">
                                  {proj.subtitle ?? proj.category}
                                </p>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-cyan-300" />
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navActivePill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/25 bg-gradient-to-r from-blue-500/20 to-cyan-500/15"
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Action + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-cyan-200 transition-all duration-200 hover:border-cyan-400/60 hover:bg-cyan-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden max-h-[82vh] overflow-y-auto border-t border-white/[0.08] bg-[#080B12]/95 backdrop-blur-xl px-4 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;

              if (item.id === 'projects') {
                return (
                  <li key={item.id}>
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveId(item.id);
                          setMobileOpen(false);
                        }}
                        className={`flex-1 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-blue-500/15 text-cyan-200 border border-cyan-400/20'
                            : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => setMobileProjectsOpen((prev) => !prev)}
                        aria-expanded={mobileProjectsOpen}
                        aria-label="Expand project shortcuts"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:text-white cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileProjectsOpen ? 'rotate-180 text-cyan-300' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {mobileProjectsOpen ? (
                      <ul className="mt-1 ml-3 space-y-1 border-l border-white/10 pl-3">
                        {PROJECTS.map((proj) => (
                          <li key={proj.id}>
                            <a
                              href={`#project-${proj.id}`}
                              onClick={() => {
                                setActiveId('projects');
                                setMobileOpen(false);
                              }}
                              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-zinc-300 hover:bg-white/[0.04] hover:text-cyan-200"
                            >
                              <span>
                                <span className="mr-2 font-mono text-cyan-400">{proj.number}</span>
                                {proj.shortTitle}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-500/15 text-cyan-200 border border-cyan-400/20'
                        : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </button>
        </div>
      ) : null}
    </header>
  );
}
