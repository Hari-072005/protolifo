import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [hasPdfAsset, setHasPdfAsset] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(PROFILE.resumePdfPath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') ?? '';
        setHasPdfAsset(res.ok && contentType.includes('application/pdf'));
      })
      .catch(() => {
        if (active) setHasPdfAsset(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDownloadResume = () => {
    if (hasPdfAsset) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePdfPath;
      link.download = 'Munnangi_Hari_Hara_Nadh_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080B12] text-white">
        {/* Subtle Architectural Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70 print:hidden"
        />

        {/* Ambient Side Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-1/3 -left-48 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px] print:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-1/4 -right-48 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px] print:hidden"
        />

        <CustomCursor />

        <div className="relative z-10 print:hidden">
          <Navbar onOpenResume={() => setResumeModalOpen(true)} />
          <main>
            <Hero onDownloadResume={handleDownloadResume} />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>

        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          hasPdfAsset={hasPdfAsset}
        />
      </div>
    </MotionConfig>
  );
}
