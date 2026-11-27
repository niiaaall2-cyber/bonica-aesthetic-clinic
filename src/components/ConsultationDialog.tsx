import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { PROTOCOLS } from '../data/clinicData';
import { BonicaCrest } from './BonicaCrest';

interface ConsultationDialogProps {
  isOpen: boolean;
  preselectedProtocolId?: string;
  onClose: () => void;
}

const TIME_SLOTS = ['09:30', '11:15', '14:00', '16:30', '18:00'];

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return Boolean(
    typeof window !== 'undefined' &&
      window.CSS?.supports?.('overlay', 'auto') &&
      canTransitionDisplay()
  );
}

export const ConsultationDialog: React.FC<ConsultationDialogProps> = ({
  isOpen,
  preselectedProtocolId,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [protocolId, setProtocolId] = useState<string>(preselectedProtocolId || PROTOCOLS[0].id);
  const [clinicCity, setClinicCity] = useState<'Zurich' | 'Milan'>('Zurich');
  const [preferredDate, setPreferredDate] = useState<string>('2026-12-08');
  const [preferredTime, setPreferredTime] = useState<string>('11:15');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedProtocolId) {
      setProtocolId(preselectedProtocolId);
    }
  }, [preselectedProtocolId]);

  const requestAnimatedClose = async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 800)),
        ]);
      }
      dialog.removeAttribute('data-closing');
    }

    if (dialog.open) {
      dialog.close();
    }
    dialog.returnValue = '';
    onClose();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      void requestAnimatedClose();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      void requestAnimatedClose();
    };

    const handleNativeClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleNativeClose);

    let cleanupBackdrop: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          void requestAnimatedClose();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleNativeClose);
      cleanupBackdrop?.();
    };
  }, []);

  const selectedProtocol = PROTOCOLS.find((p) => p.id === protocolId) ?? PROTOCOLS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="booking-dialog-title"
      className="bonica-dialog m-auto w-[calc(100vw-1.5rem)] max-w-[660px] max-h-[90dvh] overflow-y-auto rounded-[28px] border border-black/10 bg-white p-0 text-[#141416] shadow-[0_32px_90px_-20px_rgba(17,17,18,0.38)]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/8 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-4.5">
        <div className="flex items-center gap-2.5">
          <BonicaCrest className="w-5 h-5 text-[#B5694B]" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#B5694B]">
            Bonica Private Concierge
          </span>
        </div>
        <button
          type="button"
          onClick={() => void requestAnimatedClose()}
          aria-label="Close consultation booking modal"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/12 text-[#141416] hover:bg-[#141416] hover:text-white transition-colors cursor-pointer"
        >
          <X size={15} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div className="p-6 sm:p-8">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h1
                id="booking-dialog-title"
                className="text-2xl sm:text-[30px] font-semibold tracking-[-0.03em] text-[#141416] leading-tight"
              >
                Reserve your 3D skin assessment
              </h1>
              <p className="mt-1.5 text-[14px] text-[#66666D]">
                45-minute multi-spectral VISIA consultation with Dr. Elena Bonica. CHF 180 (fully
                credited toward treatment).
              </p>
            </div>

            <fieldset className="border-0 p-0 m-0">
              <legend className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-2">
                Preferred Clinic
              </legend>
              <div className="grid grid-cols-2 gap-3">
                {(['Zurich', 'Milan'] as const).map((city) => {
                  const active = clinicCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setClinicCity(city)}
                      aria-pressed={active}
                      className={`py-3 px-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#141416] bg-[#141416] text-white'
                          : 'border-black/12 bg-[#F6F5F3] text-[#141416] hover:border-[#B5694B]'
                      }`}
                    >
                      <span className="block text-[16px] font-semibold">{city}</span>
                      <span
                        className={`block text-[11.5px] ${
                          active ? 'text-[#E9D8CE]' : 'text-[#66666D]'
                        }`}
                      >
                        {city === 'Zurich' ? 'Bahnhofstrasse 42' : 'Via Brera 28'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="protocol-select"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5"
              >
                Protocol of Interest
              </label>
              <select
                id="protocol-select"
                value={protocolId}
                onChange={(e) => setProtocolId(e.target.value)}
                autoFocus
                className="w-full rounded-xl border border-black/14 bg-[#F6F5F3] px-4 py-3 text-[14px] text-[#141416] focus:border-[#B5694B] focus:outline-none"
              >
                {PROTOCOLS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.code} — {item.name} ({item.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="preferred-date"
                  className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-black/14 bg-[#F6F5F3] px-4 py-2.5 text-[14px] text-[#141416] focus:border-[#B5694B] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5">
                  Arrival Time
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        aria-pressed={active}
                        className={`px-3 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#B5694B] bg-[#B5694B] text-white'
                            : 'border-black/12 bg-[#F6F5F3] text-[#141416] hover:border-[#B5694B]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="patient-name"
                  className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="patient-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Claire Moreau"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-black/14 bg-[#F6F5F3] px-4 py-2.5 text-[14px] text-[#141416] placeholder:text-[#66666D]/55 focus:border-[#B5694B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="patient-email"
                  className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5"
                >
                  Private Email
                </label>
                <input
                  id="patient-email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  placeholder="claire@studio.ch"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-black/14 bg-[#F6F5F3] px-4 py-2.5 text-[14px] text-[#141416] placeholder:text-[#66666D]/55 focus:border-[#B5694B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="patient-tel"
                  className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5"
                >
                  Direct Telephone
                </label>
                <input
                  id="patient-tel"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  placeholder="+41 79 000 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-black/14 bg-[#F6F5F3] px-4 py-2.5 text-[14px] text-[#141416] placeholder:text-[#66666D]/55 focus:border-[#B5694B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="patient-notes"
                  className="block text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#66666D] mb-1.5"
                >
                  Privacy / Arrival Preference
                </label>
                <input
                  id="patient-notes"
                  type="text"
                  placeholder="Optional (e.g., private rear access)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-black/14 bg-[#F6F5F3] px-4 py-2.5 text-[14px] text-[#141416] placeholder:text-[#66666D]/55 focus:border-[#B5694B] focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-black/8">
              <span className="text-[12px] text-[#66666D]">
                No pre-payment required · Encrypted intake
              </span>
              <button
                type="submit"
                className="rounded-full bg-[#141416] px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#B5694B] cursor-pointer"
              >
                Confirm Reservation Request
              </button>
            </div>
          </form>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9D8CE] text-[#B5694B]">
              <Check size={22} strokeWidth={2} aria-hidden="true" />
            </div>
            <h1
              id="booking-dialog-title"
              className="mt-5 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#141416]"
            >
              Consultation dossier received
            </h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#66666D] max-w-[42ch] mx-auto">
              Thank you, <strong className="font-semibold text-[#141416]">{fullName}</strong>. Our{' '}
              {clinicCity} concierge will confirm your private suite with Dr. Elena Bonica shortly.
            </p>

            <div className="mt-6 rounded-2xl border border-black/8 bg-[#F6F5F3] p-5 text-left space-y-2.5 text-[13.5px]">
              <div className="flex justify-between gap-3">
                <span className="text-[#66666D]">Protocol</span>
                <span className="font-semibold text-[#141416] text-right">
                  {selectedProtocol.code} · {selectedProtocol.name}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#66666D]">Clinic &amp; Slot</span>
                <span className="font-semibold text-[#141416] text-right">
                  {clinicCity} · {preferredDate} at {preferredTime}
                </span>
              </div>
              {notes && (
                <div className="flex justify-between gap-3">
                  <span className="text-[#66666D]">Concierge Note</span>
                  <span className="text-[#141416] text-right">{notes}</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => void requestAnimatedClose()}
              className="mt-7 rounded-full bg-[#141416] px-7 py-3 text-[13px] font-medium text-white hover:bg-[#B5694B] transition-colors cursor-pointer"
            >
              Return to Clinic
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};
