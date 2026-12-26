import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    reached: false,
  };
}

function AnimatedUnit({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center px-3 sm:px-6">
      <div className="relative h-[3.6rem] sm:h-[4.8rem] flex items-center justify-center overflow-hidden min-w-[4.5rem] sm:min-w-[6.2rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -22, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.8rem,6.5vw,4.75rem)] leading-none font-normal text-[#F3DFAA] tabular-nums"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 h-px w-8 bg-[#DFC27D]/45" aria-hidden="true" />
      <span className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#F5ECDC]/80">
        {label}
      </span>
    </div>
  );
}

/**
 * Dramatic royal burgundy band presenting a live animated countdown to the wedding date.
 */
export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.date.weddingDateIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.date.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Wedding Countdown"
      className="relative royal-surface py-20 sm:py-24 px-5 sm:px-8 text-[#FBF7F0] border-y border-[#DFC27D]/25 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="text-xs uppercase tracking-[0.26em] text-[#DFC27D]"
        >
          Counting Every Moment Until Forever
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#FBF7F0]"
        >
          {timeLeft.reached
            ? 'The Celebration Has Begun'
            : `${weddingConfig.date.dayOfWeek}, ${weddingConfig.date.displayDate}`}
        </motion.h2>

        <FloralDivider tone="light" className="my-7" />

        {timeLeft.reached ? (
          <p className="font-serif italic text-xl text-[#F3DFAA]">
            Thank you for celebrating {weddingConfig.couple.groomFirst} &amp;{' '}
            {weddingConfig.couple.brideFirst}.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 sm:gap-y-0 divide-y sm:divide-y-0 sm:divide-x divide-[#DFC27D]/25 border border-[#DFC27D]/25 bg-[#250810]/35 py-8 sm:py-10 px-2 sm:px-4">
            <AnimatedUnit value={timeLeft.days} label="Days" />
            <AnimatedUnit value={timeLeft.hours} label="Hours" />
            <AnimatedUnit value={timeLeft.minutes} label="Minutes" />
            <AnimatedUnit value={timeLeft.seconds} label="Seconds" />
          </div>
        )}

        <p className="mt-7 text-xs sm:text-sm text-[#F5ECDC]/75 tracking-[0.14em] uppercase">
          {weddingConfig.venue.name} · {weddingConfig.date.muhurat}
        </p>
      </div>
    </section>
  );
}
