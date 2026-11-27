import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const MARQUEE_ITEMS = [
  'CELLULAR LONGEVITY',
  'STRUCTURAL HARMONY',
  'NON-SURGICAL PRECISION',
  'BOARD-CERTIFIED DERMATOLOGY',
  '3D FACIAL CARTOGRAPHY',
  'QUIET CLINICAL LUXURY',
];

export const EditorialMarquee: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="relative bg-[#181512] text-[#F4EFEA] border-y border-[rgba(244,239,234,0.12)] overflow-hidden"
      role="region"
      aria-label="Bonica clinical pillars"
    >
      <div className="flex items-center">
        <div className="flex-1 overflow-hidden py-4">
          <div className="marquee-track" data-paused={isPaused ? 'true' : 'false'}>
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex items-center gap-8 pr-8"
                aria-hidden={dupIdx === 1}
              >
                {MARQUEE_ITEMS.map((item) => (
                  <React.Fragment key={`${dupIdx}-${item}`}>
                    <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#EAE2D8]/85 whitespace-nowrap">
                      {item}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#9C7A5B]" aria-hidden="true" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* WCAG 2.2.2 Accessible Pause/Play control */}
        <div className="relative z-10 flex items-center bg-[#181512] pl-3 pr-4 sm:pr-6 border-l border-[rgba(244,239,234,0.12)]">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Play scrolling banner' : 'Pause scrolling banner'}
            className="inline-flex items-center gap-1.5 py-2 px-2.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#C8A889] hover:text-[#FAF7F4] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play size={11} strokeWidth={1.6} aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause size={11} strokeWidth={1.6} aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
