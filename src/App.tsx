import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgressLine } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OperationsSection } from './components/OperationsSection';
import { CompetenciesSection } from './components/CompetenciesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCvModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface-page text-text-heading">
        <ScrollProgressLine />
        <Navbar onHireClick={scrollToContact} />

        <main>
          <HeroSection
            onStartConversation={scrollToContact}
            onOpenCv={() => setCvModalOpen(true)}
          />
          <OperationsSection />
          <CompetenciesSection />
          <ExperienceSection />
          <FaqSection />
        </main>

        <ContactSection onOpenCv={() => setCvModalOpen(true)} />
        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
