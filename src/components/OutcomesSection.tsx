import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CASE_STUDIES } from '../data/clinicData';

export const OutcomesSection: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASE_STUDIES[0].id);
  const prefersReduced = useReducedMotion();

  const currentCase = CASE_STUDIES.find((c) => c.id === activeCaseId) ?? CASE_STUDIES[0];

  return (
    <section className="py-6 sm:py-10 px-3 sm:px-6">
      <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Case Selector Card */}
        <div className="lg:col-span-5 rounded-[28px] sm:rounded-[34px] bg-white border border-black/6 p-6 sm:p-9 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-black/10 bg-[#F6F5F3] px-3.5 py-1 text-[11.5px] font-medium text-[#B5694B]">
              Patient Outcomes
            </span>
            <h2 className="mt-4 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#141416]">
              Quiet progression over{' '}
              <span className="font-serif italic font-normal text-[#B5694B] text-[1.12em]">
                12 weeks.
              </span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#66666D]">
              Verified longitudinal skin tracking from baseline 3D VISIA mapping to structural peak.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            {CASE_STUDIES.map((study) => {
              const isSelected = study.id === currentCase.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveCaseId(study.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-250 cursor-pointer ${
                    isSelected
                      ? 'border-[#141416] bg-[#141416] text-white'
                      : 'border-black/8 bg-[#F6F5F3] text-[#141416] hover:border-black/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[16px] font-semibold">{study.patientLabel}</span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? 'bg-[#E9D8CE]' : 'bg-black/20'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`mt-1 text-[12px] ${
                      isSelected ? 'text-[#E9D8CE]' : 'text-[#66666D]'
                    }`}
                  >
                    {study.protocolUsed}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Case Observation Card */}
        <div className="lg:col-span-7 rounded-[28px] sm:rounded-[34px] bg-white border border-black/6 p-6 sm:p-10 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCase.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-black/8">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B5694B]">
                    Verified Case Dossier
                  </span>
                  <span className="rounded-full bg-[#E9D8CE]/55 px-3.5 py-1 text-[12px] font-semibold text-[#141416]">
                    {currentCase.measuredOutcome}
                  </span>
                </div>

                <blockquote className="mt-6 m-0 text-[21px] sm:text-[25px] font-medium tracking-[-0.02em] leading-[1.38] text-[#141416]">
                  &ldquo;{currentCase.quote}&rdquo;
                </blockquote>
                <p className="mt-3 text-[13px] font-medium text-[#66666D]">
                  — {currentCase.patientLabel}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentCase.timeline.map((stage) => (
                  <div key={stage.phase} className="rounded-2xl bg-[#F6F5F3] p-4">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#B5694B]">
                      {stage.phase}
                    </span>
                    <h3 className="mt-1 text-[15px] font-semibold text-[#141416]">
                      {stage.heading}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.55] text-[#66666D]">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
