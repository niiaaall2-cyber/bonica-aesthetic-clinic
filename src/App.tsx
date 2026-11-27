import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PhilosophySection } from './components/PhilosophySection';
import { ProofShowcaseSection } from './components/ProofShowcaseSection';
import { ProtocolsSection } from './components/ProtocolsSection';
import { AtelierSection } from './components/AtelierSection';
import { OutcomesSection } from './components/OutcomesSection';
import { SpecialistSection } from './components/SpecialistSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ConsultationDialog } from './components/ConsultationDialog';

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedProtocolId, setSelectedProtocolId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleOpenBooking = (protocolId?: string) => {
    setSelectedProtocolId(protocolId);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F6F5F3] text-[#141416]">
        <Navbar onOpenBooking={handleOpenBooking} />

        <main>
          <Hero onOpenBooking={handleOpenBooking} />
          <PhilosophySection onOpenBooking={handleOpenBooking} />
          <ProofShowcaseSection onSelectProtocol={handleOpenBooking} />
          <ProtocolsSection onSelectProtocol={handleOpenBooking} />
          <AtelierSection />
          <OutcomesSection />
          <SpecialistSection onOpenBooking={handleOpenBooking} />
          <FaqSection />
        </main>

        <Footer onOpenBooking={handleOpenBooking} />

        <ConsultationDialog
          isOpen={bookingOpen}
          preselectedProtocolId={selectedProtocolId}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
