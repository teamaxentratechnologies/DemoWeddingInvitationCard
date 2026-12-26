import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Music, Pause } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface FloatingUtilitiesProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

/**
 * Compact, unobtrusive floating controls (music playback toggle & back-to-top)
 * respecting the 15% mobile sticky height cap.
 */
export function FloatingUtilities({
  isPlaying,
  onToggleMusic,
}: FloatingUtilitiesProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="no-print">
      {/* Music toggle (bottom-left) */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={
          isPlaying
            ? `Pause background music: ${weddingConfig.music.trackTitle}`
            : `Play background music: ${weddingConfig.music.trackTitle}`
        }
        title={weddingConfig.music.trackTitle}
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2.5 h-11 px-4 border border-[#DFC27D]/55 bg-[#3A0E19]/92 backdrop-blur-sm text-[#F3DFAA] shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#5B1426] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC27D]"
      >
        {isPlaying ? (
          <>
            <Pause className="h-4 w-4 shrink-0" />
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              {[0.55, 1, 0.7].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.35, h, 0.35] }}
                  transition={{
                    duration: 0.9 + i * 0.18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ originY: 1 }}
                  className="w-[2px] h-full bg-[#DFC27D]"
                />
              ))}
            </span>
          </>
        ) : (
          <Music className="h-4 w-4 shrink-0" />
        )}
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] whitespace-nowrap">
          {isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
      </button>

      {/* Back to top (bottom-right) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 h-11 w-11 border border-[#DFC27D]/55 bg-[#3A0E19]/92 backdrop-blur-sm text-[#F3DFAA] shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#5B1426] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC27D]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
