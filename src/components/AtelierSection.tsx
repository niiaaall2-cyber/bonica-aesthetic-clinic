import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ATELIER_STEPS } from '../data/clinicData';

export const AtelierSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="atelier" className="py-6 sm:py-10 px-3 sm:px-6">
      <div className="mx-auto max-w-[1360px] rounded-[28px] sm:rounded-[36px] bg-white border border-black/6 p-5 sm:p-10 lg:p-14 shadow-[0_24px_70px_-34px_rgba(17,17,18,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 sm:mb-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-black/10 bg-[#F6F5F3] px-3.5 py-1 text-[11.5px] font-medium text-[#B5694B]">
              The Clinic Atelier
            </span>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#141416]">
              Designed like a serene residence,{' '}
              <span className="font-serif italic font-normal text-[#B5694B] text-[1.1em]">
                engineered for precision.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#66666D]">
              Fluted travertine suites, HEPA-14 clinical air filtration, and staggered private
              arrivals create a calm medical sanctuary in Zurich and Milan.
            </p>
          </div>
        </div>

        {/* Keep Younger-inspired Rounded Photo Frame with Corner Pill Tag */}
        <figure className="m-0 relative aspect-[16/9] w-full overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#ECEAE6]">
          <img
            src="/images/clinic-interior.jpg"
            alt="Bonica Aesthetic Clinic private treatment suite with travertine walls and sculptural chaise"
            width={1376}
            height={768}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur-md px-4 py-1.5 text-[12px] font-medium text-[#141416] shadow-sm">
            Zurich · Milan
          </div>
          <figcaption className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-7 sm:right-7 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-medium text-white">
            <span>Suite 02 — Bahnhofstrasse 42</span>
            <span className="text-[#E9D8CE]">Acoustically Isolated · Private Rear Access</span>
          </figcaption>
        </figure>

        {/* 3-Step Patient Experience Row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {ATELIER_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-[#F6F5F3] p-6 border border-black/5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[11.5px] font-semibold text-[#B5694B] border border-black/8">
                {item.step}
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-[#141416]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#66666D]">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
