import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from '../data/clinicData';

interface PhilosophySectionProps {
  onOpenBooking: (protocolId?: string) => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ onOpenBooking }) => {
  const [activeId, setActiveId] = useState<string>(PHILOSOPHY_PILLARS[0].id);
  const prefersReduced = useReducedMotion();

  const activePillar =
    PHILOSOPHY_PILLARS.find((pillar) => pillar.id === activeId) ?? PHILOSOPHY_PILLARS[0];

  return (
    <section id="philosophy" className="py-6 sm:py-10 px-3 sm:px-6">
      {/* SKINTELLECT-inspired 50/50 Rounded Split Showcase */}
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] sm:rounded-[36px] bg-white border border-black/6 shadow-[0_24px_70px_-34px_rgba(17,17,18,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Crisp White Split Panel */}
          <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              {/* Pill Cluster */}
              <div className="flex flex-wrap gap-2">
                {PHILOSOPHY_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-250 cursor-pointer ${
                        isActive
                          ? 'border-[#B5694B]/40 bg-[#E9D8CE]/55 text-[#141416]'
                          : 'border-black/12 bg-white text-[#66666D] hover:border-black/25 hover:text-[#141416]'
                      }`}
                    >
                      <span>{pillar.tag}</span>
                      <span className="text-[13px] leading-none">+</span>
                    </button>
                  );
                })}
              </div>

              <motion.h2
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold uppercase tracking-[-0.03em] leading-[1.04] text-[#141416]"
              >
                Empowering your skin&apos;s{' '}
                <span className="font-serif italic font-normal lowercase text-[#B5694B] text-[1.15em]">
                  quiet
                </span>{' '}
                longevity
              </motion.h2>

              {/* Interactive Pillar List */}
              <div className="mt-8 space-y-3">
                {PHILOSOPHY_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      onMouseEnter={() => setActiveId(pillar.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-250 cursor-pointer ${
                        isActive
                          ? 'border-[#141416]/15 bg-[#F6F5F3]'
                          : 'border-black/6 bg-white hover:bg-[#F6F5F3]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-semibold text-[#B5694B]">
                            {pillar.index}
                          </span>
                          <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#141416]">
                            {pillar.title}
                          </span>
                        </div>
                        <span className="text-[11.5px] font-medium text-[#66666D]">
                          {pillar.metricValue}
                        </span>
                      </div>
                      {isActive && (
                        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#66666D] pl-7">
                          {pillar.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/8 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex items-center gap-3 rounded-full bg-[#141416] pl-5 pr-2 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#B5694B] cursor-pointer"
              >
                <span>Book 3D Diagnostic</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141416] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                </span>
              </button>
              <span className="text-[12px] text-[#66666D]">
                Personal clinical roadmap · 45 min
              </span>
            </div>
          </div>

          {/* Right Full-Bleed Macro Photo Split Panel */}
          <div className="relative min-h-[420px] lg:min-h-full overflow-hidden bg-[#ECEAE6]">
            <img
              src="/images/founder-portrait.jpg"
              alt="Dr. Elena Bonica clinical dermatology leadership portrait"
              width={896}
              height={1200}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
              aria-hidden="true"
            />

            {/* Floating Glassmorphic 90%+ Confidence Card (SKINTELLECT-style) */}
            <div className="absolute bottom-5 right-5 left-5 sm:left-auto sm:w-[270px] rounded-2xl border border-white/35 bg-white/88 backdrop-blur-xl p-4 shadow-xl">
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-black/8">
                <span className="rounded-full border border-black/12 px-2.5 py-0.5 text-[10.5px] font-medium text-[#141416]">
                  Why Bonica
                </span>
                <span className="text-[11px] font-semibold text-[#B5694B]">
                  {activePillar.metricLabel}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-4xl font-semibold tracking-[-0.04em] text-[#141416]">
                  94%
                </span>
                <span className="text-[11.5px] font-medium text-[#66666D] text-right">
                  {activePillar.metricValue}
                </span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#66666D]">
                Patients report noticeably firmer, clearer skin within 4 weeks without looking
                &ldquo;treated.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Center Seam Circular Scroll Anchor */}
        <a
          href="#proof"
          aria-label="Scroll to Clinical Proof section"
          className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-white border border-black/10 text-[#141416] shadow-md transition-transform hover:translate-y-0.5"
        >
          <ArrowDown size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
