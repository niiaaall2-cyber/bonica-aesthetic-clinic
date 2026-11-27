import React from 'react';
import { FAQ_ITEMS } from '../data/clinicData';

export const FaqSection: React.FC = () => {
  return (
    <section aria-labelledby="faq-heading" className="py-10 sm:py-14 px-3 sm:px-6">
      <div className="mx-auto max-w-[1360px] rounded-[28px] sm:rounded-[36px] bg-white border border-black/6 p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-black/10 bg-[#F6F5F3] px-3.5 py-1 text-[11.5px] font-medium text-[#B5694B]">
              Patient Briefing
            </span>
            <h2
              id="faq-heading"
              className="mt-4 text-[clamp(1.9rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#141416]"
            >
              Clarity before your{' '}
              <span className="font-serif italic font-normal text-[#B5694B] text-[1.12em]">
                first visit.
              </span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#66666D] max-w-[38ch]">
              Everything you should know regarding 3D consultations, privacy logistics, and realistic
              recovery timelines.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.id}
                name="clinic-faq"
                open={idx === 0}
                className="bonica-faq rounded-2xl bg-[#F6F5F3] border border-black/6 px-5 sm:px-6"
              >
                <summary className="flex items-center justify-between gap-4 py-5 text-left select-none">
                  <span className="text-[16.5px] sm:text-[18px] font-semibold tracking-[-0.015em] text-[#141416]">
                    {item.question}
                  </span>
                  <span
                    className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#141416] border border-black/8"
                    aria-hidden="true"
                  >
                    <span className="absolute h-[1.5px] w-3 bg-current" />
                    <span className="faq-icon-vertical absolute h-3 w-[1.5px] bg-current" />
                  </span>
                </summary>
                <div className="pb-5 pr-8">
                  <p className="text-[14.5px] leading-[1.65] text-[#66666D]">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
