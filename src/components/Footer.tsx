import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BonicaCrest } from './BonicaCrest';

interface FooterProps {
  onOpenBooking: (protocolId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="pt-4 pb-8 px-3 sm:px-6">
      <div className="mx-auto max-w-[1360px] overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#111112] text-white p-6 sm:p-12 lg:p-16">
        {/* Top CTA Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/12">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[11.5px] font-medium text-[#E9D8CE]">
              Private Concierge · Winter 2026
            </span>
            <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.4rem)] font-semibold tracking-[-0.035em] leading-[1.06]">
              Begin with a quiet{' '}
              <span className="font-serif italic font-normal text-[#E9D8CE] text-[1.12em]">
                skin analysis.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="group self-start lg:self-auto inline-flex items-center gap-3 rounded-full bg-[#B5694B] pl-6 pr-2.5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#C97A57] cursor-pointer"
          >
            <span>Book Diagnostic Visit</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141416] transition-transform group-hover:translate-x-0.5">
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Clinic Locations Grid */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-white/12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <BonicaCrest className="w-6 h-6 text-[#E9D8CE]" />
              <span className="text-[19px] font-semibold tracking-[-0.02em]">Bonica</span>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-white/65 max-w-[30ch]">
              Board-certified aesthetic &amp; regenerative dermatology atelier. Unhurried precision
              for natural skin longevity.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#E9D8CE]">
              Zurich Clinic
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/85">
              Bahnhofstrasse 42, 4th Floor
              <br />
              8001 Zürich, Switzerland
            </p>
            <p className="mt-1.5 text-[13px] text-white/55">+41 44 580 29 10</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#E9D8CE]">
              Milan Clinic
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/85">
              Via Brera 28, Cortile Interno
              <br />
              20121 Milano MI, Italy
            </p>
            <p className="mt-1.5 text-[13px] text-white/55">+39 02 8974 1140</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#E9D8CE]">
              Hours
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/85">
              Tue – Fri: 09:00 – 19:00
              <br />
              Sat: 10:00 – 16:00
            </p>
            <a
              href="mailto:concierge@bonica-clinic.ch"
              className="mt-1.5 inline-block text-[13px] text-[#E9D8CE] hover:text-white transition-colors"
            >
              concierge@bonica-clinic.ch
            </a>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-white/50">
          <p>© 2026 Bonica Aesthetic Clinic AG. All clinical protocols physician-administered.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#philosophy" className="whitespace-nowrap hover:text-white transition-colors">
              Philosophy
            </a>
            <a href="#protocols" className="whitespace-nowrap hover:text-white transition-colors">
              Protocols
            </a>
            <a href="#top" className="whitespace-nowrap hover:text-white transition-colors">
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
