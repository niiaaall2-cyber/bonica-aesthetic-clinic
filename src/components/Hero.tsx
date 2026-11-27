import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ScanFace, ShieldCheck, Sparkles } from 'lucide-react';
import { SCAN_ZONES } from '../data/clinicData';

interface HeroProps {
  onOpenBooking: (protocolId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const [activeZoneId, setActiveZoneId] = useState<string>(SCAN_ZONES[1].id);
  const prefersReduced = useReducedMotion();

  const activeZone = SCAN_ZONES.find((z) => z.id === activeZoneId) ?? SCAN_ZONES[0];

  return (
    <section id="top" className="pt-22 sm:pt-25 pb-10 sm:pb-14 px-3 sm:px-6">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] sm:rounded-[36px] bg-white border border-black/6 shadow-[0_30px_80px_-34px_rgba(17,17,18,0.12)]">
        {/* Subtle studio radial glow behind portrait */}
        <div
          className="pointer-events-none absolute -top-24 right-[10%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(181,105,75,0.12)_0%,rgba(233,216,206,0.18)_42%,transparent_72%)]"
          aria-hidden="true"
        />

        {/* Giant subtle watermark typography (Skinova-inspired depth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-4 sm:bottom-8 flex justify-center overflow-hidden"
        >
          <span className="text-[clamp(5.5rem,18vw,15rem)] font-bold tracking-[-0.05em] leading-none text-black/[0.028]">
            Bonica
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Left Column: Social Proof + Display Copy + Pill CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Trusted Pill */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-[#F6F5F3] px-3 py-1.5"
            >
              <div className="flex -space-x-1.5" aria-hidden="true">
                <span className="h-5 w-5 rounded-full border border-white bg-[#D9B6A3] flex items-center justify-center text-[9px] font-semibold text-[#141416]">
                  CM
                </span>
                <span className="h-5 w-5 rounded-full border border-white bg-[#C59B84] flex items-center justify-center text-[9px] font-semibold text-white">
                  SV
                </span>
                <span className="h-5 w-5 rounded-full border border-white bg-[#141416] flex items-center justify-center text-[9px] font-semibold text-white">
                  AL
                </span>
              </div>
              <span className="text-[12px] font-medium text-[#141416]">
                Trusted by 4,200+ patients
              </span>
            </motion.div>

            {/* Tight-Tracked Neo-Grotesk + Serif Italic Display */}
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[clamp(2.55rem,5.2vw,4.35rem)] font-semibold tracking-[-0.04em] leading-[1.01] text-[#141416]"
            >
              Unlock your skin&apos;s{' '}
              <span className="font-serif italic font-normal text-[#B5694B] text-[1.06em]">
                natural
              </span>{' '}
              <span className="proof-highlight-light">potential</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[40ch] text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#66666D]"
            >
              3D diagnostic skin mapping paired with physician-led biostimulation and dual-wavelength
              lasers—crafted for subtle, measurable longevity.
            </motion.p>

            {/* Dual Pill CTA Row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex items-center gap-3 rounded-full bg-[#141416] pl-5 pr-2 py-2 text-[13.5px] font-medium text-white shadow-[0_12px_28px_-10px_rgba(20,20,22,0.5)] transition-all duration-300 hover:bg-[#B5694B] cursor-pointer"
              >
                <span>Get Your Skin Analysis</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141416] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </span>
              </button>

              <a
                href="#protocols"
                className="inline-flex items-center justify-center rounded-full border border-black/12 bg-white px-5 py-3 text-[13.5px] font-medium text-[#141416] transition-colors hover:bg-[#F6F5F3]"
              >
                Explore Treatments
              </a>
            </motion.div>

            {/* Mini Feature Pill Tags (SKINTELLECT-inspired cluster) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {['3D VISIA Mapping +', 'Zero-Overfill Policy +', 'Zurich & Milan +'].map(
                (badge, idx) => (
                  <span
                    key={badge}
                    className={`rounded-full border px-3 py-1 text-[11.5px] font-medium ${
                      idx === 1
                        ? 'border-[#B5694B]/35 bg-[#E9D8CE]/45 text-[#141416]'
                        : 'border-black/10 bg-white text-[#66666D]'
                    }`}
                  >
                    {badge}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Center-Right Column: Diagnostic Portrait with Interactive Glass Scan Reticles */}
          <div className="lg:col-span-5">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[440px]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] bg-[#ECEAE6] border border-black/8 shadow-[0_24px_60px_-24px_rgba(17,17,18,0.22)]">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Bonica Aesthetic Clinic diagnostic portrait with interactive facial skin scan zones"
                  width={896}
                  height={1200}
                  fetchPriority="high"
                  loading="eager"
                  className="h-full w-full object-cover object-[50%_18%]"
                />

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Interactive Nuvé-style Glassmorphic Skin Scan Bounding Boxes */}
                {SCAN_ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      onMouseEnter={() => setActiveZoneId(zone.id)}
                      aria-pressed={isActive}
                      aria-label={`Inspect ${zone.label} diagnostic zone`}
                      className={`absolute ${zone.boxClass} rounded-lg border transition-all duration-300 cursor-pointer flex items-end p-1.5 text-left ${
                        isActive
                          ? 'border-white bg-white/18 backdrop-blur-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.4)] scale-[1.03]'
                          : 'border-white/55 bg-white/6 backdrop-blur-[1px] hover:border-white/90'
                      }`}
                    >
                      {/* Corner calibration dot */}
                      <span
                        className={`absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#E9D8CE] ring-2 ring-white/80' : 'bg-white/80'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-[10px] font-medium leading-tight text-white drop-shadow-sm">
                        {zone.label}
                      </span>
                    </button>
                  );
                })}

                {/* Bottom-Right Live Scan Readout Card (SKINTELLECT / Keep Younger inset card) */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl border border-white/40 bg-white/90 backdrop-blur-xl p-3.5 shadow-lg">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeZone.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B5694B]" />
                          <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#B5694B]">
                            {activeZone.label}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[13.5px] font-semibold text-[#141416]">
                          {activeZone.protocolName}
                        </p>
                        <p className="text-[11.5px] text-[#66666D]">{activeZone.finding}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#141416] px-3 py-1.5 text-[11px] font-semibold text-white">
                        {activeZone.metric}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Vertical Clinical Telemetry Stack (Nuvé-inspired) */}
          <div className="lg:col-span-2 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-7 lg:pl-3 pt-2 lg:pt-0">
            <div className="flex flex-col lg:items-end lg:text-right">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/8 bg-[#F6F5F3] text-[#141416] mb-2">
                <ScanFace size={17} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <span className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#141416]">
                96%
              </span>
              <span className="text-[12px] leading-snug text-[#66666D]">
                Natural expression retention
              </span>
            </div>

            <div className="flex flex-col lg:items-end lg:text-right">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/8 bg-[#F6F5F3] text-[#141416] mb-2">
                <Sparkles size={17} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <span className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#141416]">
                30+
              </span>
              <span className="text-[12px] leading-snug text-[#66666D]">
                Clinical protocols analyzed
              </span>
            </div>

            <div className="flex flex-col lg:items-end lg:text-right">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/8 bg-[#F6F5F3] text-[#141416] mb-2">
                <ShieldCheck size={17} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <span className="text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#141416]">
                45m
              </span>
              <span className="text-[12px] leading-snug text-[#66666D]">
                3D VISIA skin consultation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
