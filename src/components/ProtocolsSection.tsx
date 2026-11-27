import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, Layers, ShieldCheck } from 'lucide-react';
import { PROTOCOLS, ProtocolCategory, ProtocolItem } from '../data/clinicData';

interface ProtocolsSectionProps {
  onSelectProtocol: (protocolId: string) => void;
}

const CATEGORIES: ProtocolCategory[] = ['All', 'Structural', 'Regenerative', 'Laser & Light'];

export const ProtocolsSection: React.FC<ProtocolsSectionProps> = ({ onSelectProtocol }) => {
  const [activeCategory, setActiveCategory] = useState<ProtocolCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(PROTOCOLS[0].id);
  const prefersReduced = useReducedMotion();

  const filteredProtocols = useMemo(() => {
    if (activeCategory === 'All') return PROTOCOLS;
    return PROTOCOLS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeProtocol: ProtocolItem = useMemo(() => {
    const match = filteredProtocols.find((p) => p.id === selectedId);
    return match ?? filteredProtocols[0];
  }, [filteredProtocols, selectedId]);

  const handleCategoryChange = (cat: ProtocolCategory) => {
    setActiveCategory(cat);
    const nextList = cat === 'All' ? PROTOCOLS : PROTOCOLS.filter((p) => p.category === cat);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section id="protocols" className="py-12 sm:py-16 px-3 sm:px-6">
      <div className="mx-auto max-w-[1360px]">
        {/* Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10 px-2">
          <div>
            <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#B5694B]">
              Signature Protocols
            </span>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#141416]">
              Targeted interventions,{' '}
              <span className="font-serif italic font-normal text-[#B5694B] text-[1.1em]">
                calibrated to tissue depth.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter clinical protocols"
            className="inline-flex flex-wrap sm:flex-nowrap shrink-0 gap-1.5 rounded-full border border-black/10 bg-white p-1.5 self-start lg:self-auto shadow-xs"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    isSelected ? 'text-white' : 'text-[#66666D] hover:text-[#141416]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="protocol-filter-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0.05 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-[#141416]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Bento List + Sticky Preview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Interactive Protocol Cards */}
          <div className="lg:col-span-7 space-y-3">
            {filteredProtocols.map((protocol) => {
              const isActive = protocol.id === activeProtocol.id;
              return (
                <article
                  key={protocol.id}
                  className={`rounded-[22px] border transition-all duration-250 ${
                    isActive
                      ? 'border-[#141416]/20 bg-white shadow-[0_16px_40px_-22px_rgba(17,17,18,0.16)]'
                      : 'border-black/6 bg-white/75 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(protocol.id)}
                    onMouseEnter={() => setSelectedId(protocol.id)}
                    aria-expanded={isActive}
                    className="w-full text-left p-5 sm:p-6 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            isActive
                              ? 'bg-[#B5694B] text-white'
                              : 'bg-[#F6F5F3] text-[#66666D]'
                          }`}
                        >
                          {protocol.code}
                        </span>
                        <div>
                          <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-[#141416]">
                            {protocol.name}
                          </h3>
                          <p className="text-[13px] text-[#66666D]">{protocol.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 ml-auto">
                        <span className="rounded-full bg-[#F6F5F3] px-3 py-1 text-[11.5px] font-medium text-[#66666D]">
                          {protocol.duration}
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#141416]">
                          {protocol.priceFrom}
                        </span>
                      </div>
                    </div>

                    {isActive && (
                      <div className="mt-4 pt-4 border-t border-black/6">
                        <p className="text-[14px] leading-[1.6] text-[#66666D]">
                          {protocol.summary}
                        </p>
                        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {protocol.indications.map((indication) => (
                              <span
                                key={indication}
                                className="rounded-full border border-black/10 bg-[#F6F5F3] px-3 py-1 text-[11.5px] font-medium text-[#141416]"
                              >
                                {indication}
                              </span>
                            ))}
                          </div>
                          <span
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProtocol(protocol.id);
                            }}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                e.stopPropagation();
                                onSelectProtocol(protocol.id);
                              }
                            }}
                            className="lg:hidden inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B5694B]"
                          >
                            Book protocol →
                          </span>
                        </div>
                      </div>
                    )}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Right Sticky Dossier Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProtocol.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[26px] border border-black/8 bg-white shadow-[0_24px_60px_-28px_rgba(17,17,18,0.18)]"
              >
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#ECEAE6]">
                  <img
                    src={activeProtocol.image}
                    alt={`${activeProtocol.name} clinical visual`}
                    width={896}
                    height={640}
                    loading="lazy"
                    style={{ objectPosition: activeProtocol.imageFocus }}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-white/16 backdrop-blur-md px-2.5 py-0.5 text-[10.5px] font-medium text-[#E9D8CE]">
                        {activeProtocol.code} · {activeProtocol.category}
                      </span>
                      <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] leading-tight">
                        {activeProtocol.name}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full bg-white text-[#141416] px-3 py-1 text-[12px] font-semibold">
                      From {activeProtocol.priceFrom}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="grid grid-cols-3 gap-3 pb-5 border-b border-black/8">
                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#66666D]">
                        <Clock size={12} strokeWidth={1.7} aria-hidden="true" />
                        Suite Time
                      </span>
                      <p className="mt-1 text-[13.5px] font-semibold text-[#141416]">
                        {activeProtocol.duration}
                      </p>
                    </div>
                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#66666D]">
                        <ShieldCheck size={12} strokeWidth={1.7} aria-hidden="true" />
                        Recovery
                      </span>
                      <p className="mt-1 text-[13.5px] font-semibold text-[#141416]">
                        {activeProtocol.downtime}
                      </p>
                    </div>
                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#66666D]">
                        <Layers size={12} strokeWidth={1.7} aria-hidden="true" />
                        Longevity
                      </span>
                      <p className="mt-1 text-[13.5px] font-semibold text-[#141416]">
                        {activeProtocol.longevity}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[12px] font-medium">
                      <span className="text-[#66666D]">Target Tissue Plane</span>
                      <span className="text-[#B5694B]">{activeProtocol.depthLabel}</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-[#F6F5F3] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${activeProtocol.depthPercent}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-[#B5694B]"
                      />
                    </div>
                  </div>

                  <p className="mt-5 text-[14px] leading-[1.6] text-[#66666D]">
                    {activeProtocol.clinicalNotes}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProtocol(activeProtocol.id)}
                    className="group mt-6 w-full inline-flex items-center justify-between rounded-full bg-[#141416] pl-5 pr-2 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#B5694B] cursor-pointer"
                  >
                    <span>Reserve {activeProtocol.code} Consultation</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141416] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
