import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MailOpen } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, FloralDivider } from './Ornaments';
import { FloatingPetalsCanvas } from './FloatingPetalsCanvas';
import { ResilientImage } from './ResilientImage';

interface OpeningEnvelopeProps {
  isOpen: boolean;
  onEnterInvitation: () => void;
  onOpenStart?: () => void;
}

type Stage = 'sealed' | 'opening' | 'revealed';

/**
 * Full-screen luxury physical-style envelope opening sequence.
 * Clicking "Open Invitation" breaks the wax seal, folds open the gold-lined flap,
 * raises the royal wedding card, reveals Aarav & Ananya's names with the invitation line,
 * and allows a smooth cinematic transition into the main website.
 */
export function OpeningEnvelope({
  isOpen,
  onEnterInvitation,
  onOpenStart,
}: OpeningEnvelopeProps) {
  const [stage, setStage] = useState<Stage>('sealed');

  // Lock body scroll while the opening experience covers the viewport
  useEffect(() => {
    if (!isOpen) return;
    setStage('sealed');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleBreakSeal = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    onOpenStart?.();
    window.setTimeout(() => {
      setStage('revealed');
    }, 1050);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="opening-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#250810] no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Envelope"
        >
          {/* Cinematic palace courtyard backdrop */}
          <motion.div
            initial={{ scale: 1.08 }}
            animate={{ scale: stage === 'revealed' ? 1.02 : 1.08 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={weddingConfig.couple.heroBackdrop}
              alt={weddingConfig.couple.heroBackdropAlt}
              priority
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Rich deep burgundy atmospheric scrim for WCAG AA legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#250810]/80 via-[#3A0E19]/70 to-[#1B050B]/92"
          />

          {/* Subtle golden particles and floating petals */}
          <FloatingPetalsCanvas intensity="celebration" className="absolute z-10" />

          {/* Ornate viewport border frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-6 border border-[#DFC27D]/30"
          >
            <CornerFlourish
              position="tl"
              color="#DFC27D"
              className="absolute -top-px -left-px h-10 w-10 sm:h-14 sm:w-14"
            />
            <CornerFlourish
              position="tr"
              color="#DFC27D"
              className="absolute -top-px -right-px h-10 w-10 sm:h-14 sm:w-14"
            />
            <CornerFlourish
              position="bl"
              color="#DFC27D"
              className="absolute -bottom-px -left-px h-10 w-10 sm:h-14 sm:w-14"
            />
            <CornerFlourish
              position="br"
              color="#DFC27D"
              className="absolute -bottom-px -right-px h-10 w-10 sm:h-14 sm:w-14"
            />
          </div>

          <div className="relative z-20 flex w-full max-w-2xl flex-col items-center justify-center px-5 text-center">
            <AnimatePresence mode="wait">
              {stage !== 'revealed' ? (
                <motion.div
                  key="envelope-stage"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -32, scale: 0.96 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center w-full"
                >
                  <p className="mb-6 text-xs sm:text-sm tracking-[0.26em] text-[#DFC27D] font-sans uppercase">
                    Royal Wedding Invitation
                  </p>

                  {/* 3D crafted invitation envelope */}
                  <div className="relative w-full max-w-[340px] sm:max-w-[440px] aspect-[16/11] perspective-1600">
                    {/* Soft warm glow behind envelope */}
                    <div
                      aria-hidden="true"
                      className="absolute -inset-6 rounded-full bg-[#C49A45]/18 blur-3xl"
                    />

                    {/* Envelope back wall */}
                    <div className="absolute inset-0 rounded-[4px] bg-[#EFE4D0] shadow-[0_32px_70px_rgba(0,0,0,0.6)] border border-[#C49A45]/50" />

                    {/* Inner gold-bordered invitation card rising on open */}
                    <motion.div
                      animate={
                        stage === 'opening'
                          ? { y: '-42%', scale: 0.98 }
                          : { y: '0%', scale: 0.93 }
                      }
                      transition={{ duration: 0.95, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-4 top-3 bottom-3 rounded-[2px] bg-[#FBF7F0] border border-[#C49A45]/60 flex flex-col items-center justify-center px-6 py-4 shadow-md z-10"
                    >
                      <span className="text-[11px] tracking-[0.22em] uppercase text-[#8F6B24] mb-1">
                        Save the Date
                      </span>
                      <span className="font-script text-3xl sm:text-4xl text-[#5B1426] leading-none">
                        {weddingConfig.couple.groomFirst} &amp; {weddingConfig.couple.brideFirst}
                      </span>
                      <span className="mt-2 text-[11px] sm:text-xs text-[#5C4448] tracking-[0.14em] uppercase tabular-nums">
                        {weddingConfig.date.displayDate}
                      </span>
                    </motion.div>

                    {/* Envelope left & right folds */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-20 pointer-events-none"
                      style={{
                        clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
                        background:
                          'linear-gradient(135deg, #F5ECDC 0%, #E7D8BE 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-20 pointer-events-none"
                      style={{
                        clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
                        background:
                          'linear-gradient(225deg, #F3E9D8 0%, #E4D3B7 100%)',
                      }}
                    />

                    {/* Envelope bottom pocket fold */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-20 pointer-events-none border-b border-[#C49A45]/40"
                      style={{
                        clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                        background:
                          'linear-gradient(180deg, #EDE0CA 0%, #F7F0E2 100%)',
                      }}
                    />

                    {/* Top triangular flap that rotates open in 3D */}
                    <motion.div
                      animate={
                        stage === 'opening'
                          ? { rotateX: 180, zIndex: 5 }
                          : { rotateX: 0, zIndex: 30 }
                      }
                      transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
                      style={{ transformOrigin: 'top center' }}
                      className="absolute inset-x-0 top-0 h-[58%] preserve-3d pointer-events-none"
                    >
                      <div
                        className="absolute inset-0 backface-hidden"
                        style={{
                          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                          background:
                            'linear-gradient(180deg, #F8F1E4 0%, #E7D6B9 100%)',
                          filter: 'drop-shadow(0 6px 10px rgba(42,24,27,0.18))',
                        }}
                      />
                    </motion.div>

                    {/* Burgundy embossed wax seal trigger */}
                    <motion.button
                      type="button"
                      onClick={handleBreakSeal}
                      disabled={stage !== 'sealed'}
                      animate={
                        stage === 'opening'
                          ? { scale: 0.5, opacity: 0 }
                          : { scale: 1, opacity: 1 }
                      }
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      aria-label="Break wax seal and open wedding invitation"
                      className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-40 h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-br from-[#7A1E35] via-[#5B1426] to-[#340A14] border-2 border-[#DFC27D]/85 shadow-[0_8px_22px_rgba(0,0,0,0.45)] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC27D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3A0E19]"
                    >
                      <span className="h-[82%] w-[82%] rounded-full border border-[#DFC27D]/45 flex items-center justify-center font-serif text-sm sm:text-base tracking-[0.08em] text-[#F3DFAA]">
                        {weddingConfig.couple.monogram}
                      </span>
                    </motion.button>
                  </div>

                  {/* Primary Open Invitation button */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.65 }}
                    className="mt-9 flex flex-col items-center gap-3"
                  >
                    <button
                      type="button"
                      onClick={handleBreakSeal}
                      disabled={stage !== 'sealed'}
                      className="group inline-flex items-center gap-2.5 bg-[#DFC27D] hover:bg-[#EBD399] text-[#2A181B] px-8 py-3.5 text-xs sm:text-sm font-medium tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_12px_30px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <MailOpen className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                      <span>Open Invitation</span>
                    </button>
                    <p className="text-xs text-[#F5ECDC]/75 tracking-wide">
                      Tap the wax seal or button to unveil the celebration
                    </p>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="revealed-stage"
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center max-w-xl"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.7 }}
                    className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#DFC27D] mb-4"
                  >
                    {weddingConfig.date.celebrationSpan} · {weddingConfig.date.city}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="font-script text-6xl sm:text-7xl md:text-8xl leading-[1.08] gold-shimmer-text drop-shadow-sm"
                  >
                    {weddingConfig.couple.groomFirst} &amp; {weddingConfig.couple.brideFirst}
                  </motion.h1>

                  <FloralDivider tone="light" className="my-5 sm:my-6" />

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.75 }}
                    className="font-serif text-xl sm:text-2xl italic text-[#FBF7F0] leading-relaxed max-w-md"
                  >
                    {weddingConfig.couple.openingLine}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.72, duration: 0.7 }}
                    className="mt-9 flex flex-col items-center gap-5"
                  >
                    <button
                      type="button"
                      onClick={onEnterInvitation}
                      className="bg-[#DFC27D] hover:bg-[#EBD399] text-[#2A181B] px-9 py-3.5 text-xs sm:text-sm font-medium tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      Enter Celebration
                    </button>

                    <button
                      type="button"
                      onClick={onEnterInvitation}
                      aria-label="Scroll into invitation"
                      className="flex flex-col items-center gap-1.5 text-[#DFC27D]/85 hover:text-[#DFC27D] transition-colors cursor-pointer"
                    >
                      <span className="text-[11px] uppercase tracking-[0.22em]">
                        Scroll to explore
                      </span>
                      <motion.span
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <ChevronDown className="h-5 w-5" strokeWidth={1.4} />
                      </motion.span>
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
