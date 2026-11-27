import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BonicaCrest } from './BonicaCrest';

interface NavbarProps {
  onOpenBooking: (protocolId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Proof', href: '#proof' },
  { label: 'Protocols', href: '#protocols' },
  { label: 'Clinic', href: '#atelier' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-[1360px] rounded-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-[0_12px_32px_-12px_rgba(17,17,18,0.14)] border border-black/8'
            : 'bg-white/75 backdrop-blur-md border border-black/6'
        }`}
      >
        <div className="flex h-15 sm:h-16 items-center justify-between px-4 sm:px-6">
          {/* Left Logo Mark + Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#141416] shrink-0"
            aria-label="Bonica Aesthetic Clinic Home"
          >
            <BonicaCrest className="w-6 h-6 text-[#141416]" />
            <span className="text-[17px] font-semibold tracking-[-0.03em] text-[#141416]">
              Bonica
            </span>
          </a>

          {/* Center Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-[#66666D] hover:text-[#141416] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#141416] pl-4 pr-1.5 py-1.5 text-[12.5px] font-medium text-white whitespace-nowrap transition-all duration-300 hover:bg-[#B5694B] cursor-pointer shadow-sm"
            >
              <span className="sm:hidden">Reserve</span>
              <span className="hidden sm:inline">Book Consultation</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141416] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#141416] cursor-pointer"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll progress indicator subtly anchored */}
      <div className="mx-auto max-w-[1320px] px-6 mt-1">
        <div
          className="scroll-progress-bar h-[1.5px] w-full rounded-full bg-[#B5694B]/60"
          aria-hidden="true"
        />
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden mx-auto max-w-[1360px] mt-2 rounded-3xl bg-white/96 backdrop-blur-xl border border-black/10 p-5 shadow-xl"
        >
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 text-lg font-medium text-[#141416]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-3 border-t border-black/8 flex items-center justify-between text-xs text-[#66666D]">
            <span>Zurich · Bahnhofstrasse 42</span>
            <span>Milan · Via Brera 28</span>
          </div>
        </nav>
      )}
    </header>
  );
};
