import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface SpecialistSectionProps {
  onOpenBooking: (protocolId?: string) => void;
}

const CREDENTIALS = [
  { label: 'Board Certification', value: 'FMH Dermatology & Venereology, Zurich' },
  { label: 'Anatomical Fellowship', value: 'Istituto San Raffaele, Milan' },
  { label: 'Clinical Specialty', value: 'Ultrasound-Guided Biostimulation & Optics' },
  { label: 'Publications', value: '14 Peer-Reviewed Dermal Matrix Studies' },
];

export const SpecialistSection: React.FC<SpecialistSectionProps> = ({ onOpenBooking }) => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="specialist" className="py-6 sm:py-10 px-3 sm:px-6">
      <div className="mx-auto max-w-[1360px] rounded-[28px] sm:rounded-[36px] bg-white border border-black/6 p-5 sm:p-10 lg:p-14 shadow-[0_24px_70px_-34px_rgba(17,17,18,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Portrait */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-[#ECEAE6]">
              <img
                src="/images/founder-portrait.jpg"
                alt="Dr. Elena Bonica, MD, Medical Director at Bonica Aesthetic Clinic"
                width={896}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <span className="inline-block rounded-full bg-white/15 backdrop-blur-md px-2.5 py-0.5 text-[10.5px] font-medium text-[#E9D8CE]">
                    Medical Director
                  </span>
                  <p className="mt-1.5 text-2xl font-semibold tracking-[-0.02em]">
                    Dr. Elena Bonica, MD
                  </p>
                </div>
                <span className="text-[11px] font-semibold tracking-wide text-white/85">
                  FMH · FAAD
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-black/10 bg-[#F6F5F3] px-3.5 py-1 text-[11.5px] font-medium text-[#B5694B]">
              Clinical Leadership
            </span>
            <h2 className="mt-4 text-[clamp(1.95rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#141416]">
              &ldquo;The most convincing aesthetic work is{' '}
              <span className="font-serif italic font-normal text-[#B5694B] text-[1.12em]">
                completely invisible.&rdquo;
              </span>
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#66666D] max-w-[52ch]">
              Trained in reconstructive dermatology in Zurich before completing facial anatomy
              fellowships in Milan, Dr. Elena Bonica leads every diagnostic plan personally—favoring
              tissue regeneration over heavy correction.
            </p>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CREDENTIALS.map((cred) => (
                <div key={cred.label} className="rounded-2xl bg-[#F6F5F3] p-4 border border-black/5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B5694B]">
                    {cred.label}
                  </dt>
                  <dd className="mt-1 m-0 text-[14px] font-medium text-[#141416]">
                    {cred.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 pt-6 border-t border-black/8 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <svg
                  viewBox="0 0 180 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-36 h-11 text-[#141416]"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M12 36C22 14 34 8 36 22C38 35 20 44 18 34C16 24 44 12 52 28C56 36 62 24 68 20C71 18 71 32 76 31C82 30 88 18 94 26C98 31 104 20 112 24C118 27 125 22 135 21C146 20 158 19 168 17"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.78 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <span className="text-[12px] font-medium text-[#66666D]">Dr. Elena Bonica</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex items-center gap-3 rounded-full bg-[#141416] pl-5 pr-2 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#B5694B] cursor-pointer"
              >
                <span>Consult with Dr. Bonica</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#141416] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
