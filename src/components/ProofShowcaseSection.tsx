import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROOF_CONCERNS } from '../data/clinicData';

interface ProofShowcaseSectionProps {
  onSelectProtocol: (protocolId: string) => void;
}

export const ProofShowcaseSection: React.FC<ProofShowcaseSectionProps> = ({
  onSelectProtocol,
}) => {
  const [activeId, setActiveId] = useState<string>(PROOF_CONCERNS[0].id);
  const prefersReduced = useReducedMotion();

  const current = PROOF_CONCERNS.find((c) => c.id === activeId) ?? PROOF_CONCERNS[0];

  return (
    <section id="proof" className="py-6 sm:py-10 px-3 sm:px-6">
      {/* Skinn-inspired Dark Chiaroscuro Warm-Amber Showcase */}
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#0F0B09] text-white px-5 py-14 sm:px-12 sm:py-20 lg:py-24 shadow-[0_30px_90px_-30px_rgba(15,11,9,0.55)]">
        {/* Subtle atmospheric close-up background + warm terracotta studio glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        >
          <img
            src="/images/hero-portrait.jpg"
            alt=""
            width={896}
            height={1200}
            loading="lazy"
            className="h-full w-full object-cover object-[50%_28%] scale-110 blur-[2px]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(181,105,75,0.48)_0%,rgba(15,11,9,0.88)_62%,rgba(15,11,9,0.98)_100%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[920px] text-center">
          <span className="inline-flex items-center rounded-full border border-white/18 bg-white/8 backdrop-blur-md px-3.5 py-1 text-[11.5px] font-medium tracking-[0.04em] text-[#E9D8CE]">
            Clinical Evidence · Measurable Results
          </span>

          <motion.h2
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[clamp(2.3rem,5.4vw,4.3rem)] font-medium tracking-[-0.035em] leading-[1.06] text-white"
          >
            Aesthetic medicine <br className="hidden sm:inline" />
            built on <span className="proof-highlight font-normal">Proof</span>
          </motion.h2>

          <p className="mt-4 mx-auto max-w-[46ch] text-[15px] sm:text-[16.5px] leading-[1.6] text-white/75">
            Every active ingredient, wavelength, and vector depth chosen with purpose—and verified
            by comparative 3D imaging.
          </p>

          {/* Interactive Concern Switcher Pills */}
          <div
            role="tablist"
            aria-label="Clinical proof by skin concern"
            className="mt-9 inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/15 bg-white/6 backdrop-blur-md p-1.5"
          >
            {PROOF_CONCERNS.map((concern) => {
              const isSelected = concern.id === current.id;
              return (
                <button
                  key={concern.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(concern.id)}
                  className={`relative rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    isSelected ? 'text-[#141416]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="proof-tab-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.05 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{concern.tab}</span>
                </button>
              );
            })}
          </div>

          {/* Glassmorphic Clinical Proof Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 rounded-[24px] border border-white/16 bg-white/8 backdrop-blur-xl p-6 sm:p-9 text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-4 md:border-r md:border-white/14 md:pr-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E9D8CE]">
                  {current.protocolLabel}
                </span>
                <p className="mt-2 text-5xl sm:text-6xl font-semibold tracking-[-0.04em] text-white">
                  {current.stat}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-white/70">{current.statLabel}</p>
              </div>

              <div className="md:col-span-8 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white">
                    {current.headline}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/78">
                    {current.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/12">
                  <span className="text-[12.5px] font-medium text-[#E9D8CE]">
                    {current.timeline}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProtocol(current.protocolId)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#B5694B] pl-5 pr-2 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#C97A57] cursor-pointer"
                  >
                    <span>Book this protocol</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141416] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
