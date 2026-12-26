import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { ambientWeddingAudio } from './utils/ambientMusic';
import { shareInvitation } from './utils/calendarAndShare';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { FloatingPetalsCanvas } from './components/FloatingPetalsCanvas';
import { Navbar } from './components/Navbar';
import { HeroAndCouple } from './components/HeroAndCouple';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { StoryTimeline } from './components/StoryTimeline';
import { GallerySection } from './components/GallerySection';
import { FamiliesSection } from './components/FamiliesSection';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { FloatingUtilities } from './components/FloatingUtilities';
import { Footer } from './components/Footer';
import { RoyalMonogramCrest } from './components/Ornaments';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [envelopeOpen, setEnvelopeOpen] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Brief refined loading veil on initial paint
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  // Optional custom external royalty-free MP3 playback
  useEffect(() => {
    if (!weddingConfig.music.audioUrl) return;
    const el = new Audio(weddingConfig.music.audioUrl);
    el.loop = true;
    el.volume = 0.45;
    audioRef.current = el;
    return () => {
      el.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    return () => {
      ambientWeddingAudio.stop();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const startMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      ambientWeddingAudio.start();
      setIsPlaying(true);
    }
  }, []);

  const stopMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    } else {
      ambientWeddingAudio.stop();
    }
    setIsPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [isPlaying, startMusic, stopMusic]);

  const handleEnterInvitation = useCallback(() => {
    setEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayOpening = useCallback(() => {
    setEnvelopeOpen(true);
  }, []);

  const handleShare = useCallback(async () => {
    const result = await shareInvitation(
      `${weddingConfig.couple.groomFirst} & ${weddingConfig.couple.brideFirst} — Wedding Invitation`,
      `Together with our families, we invite you to celebrate our wedding on ${weddingConfig.date.displayDate} in ${weddingConfig.date.city}.`
    );
    if (result === 'copied') {
      showToast('Invitation link copied to clipboard.');
    } else if (result === 'shared') {
      showToast('Invitation shared.');
    }
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Brief elegant monogram loading screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#250810] text-[#DFC27D] no-print"
            aria-label="Loading invitation"
          >
            <motion.div
              animate={{ scale: [0.96, 1.03, 0.96] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <RoyalMonogramCrest
                monogram={weddingConfig.couple.monogram}
                tone="light"
                size="lg"
              />
            </motion.div>
            <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#DFC27D]/85">
              Preparing Invitation
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen opening envelope experience */}
      <OpeningEnvelope
        isOpen={envelopeOpen}
        onOpenStart={() => {
          // Gently begin music only after explicit user click on the wax seal / Open Invitation button
          if (!isPlaying) startMusic();
        }}
        onEnterInvitation={handleEnterInvitation}
      />

      {/* Ambient drifting flower petals & champagne particles while browsing */}
      {!envelopeOpen && <FloatingPetalsCanvas intensity="subtle" />}

      {/* Main invitation experience */}
      <div className="relative min-h-screen bg-[#FBF7F0] text-[#2A181B]">
        <Navbar />
        <main>
          <HeroAndCouple />
          <CountdownSection />
          <EventsSection />
          <StoryTimeline />
          <GallerySection />
          <FamiliesSection />
          <VenueSection />
          <RsvpSection />
        </main>
        <Footer
          onShare={() => void handleShare()}
          onReplayOpening={handleReplayOpening}
        />
      </div>

      {/* Music toggle & back-to-top floating utilities */}
      {!envelopeOpen && (
        <FloatingUtilities isPlaying={isPlaying} onToggleMusic={toggleMusic} />
      )}

      {/* Subtle toast feedback for share/clipboard actions */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#250810] border border-[#DFC27D]/55 text-[#FBF7F0] px-5 py-2.5 text-xs tracking-wide shadow-xl whitespace-nowrap no-print"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
