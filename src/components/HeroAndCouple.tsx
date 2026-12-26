import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, FloralDivider, RoyalMonogramCrest } from './Ornaments';
import { ResilientImage } from './ResilientImage';

/**
 * Full-screen cinematic hero with scroll-linked parallax backdrop, followed by
 * the arched editorial Couple Introduction section.
 */
export function HeroAndCouple() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <>
      {/* FULL-SCREEN CINEMATIC HERO */}
      <section
        id="top"
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#250810] text-[#FBF7F0]"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src={weddingConfig.couple.heroBackdrop}
            alt={weddingConfig.couple.heroBackdropAlt}
            priority
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Measured dark burgundy scrim for consistent WCAG contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1B050B]/70 via-[#250810]/52 to-[#1B050B]/88"
        />

        {/* Delicate inner frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#DFC27D]/25"
        />

        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 pb-20 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5"
          >
            <RoyalMonogramCrest
              monogram={weddingConfig.couple.monogram}
              tone="light"
              size="md"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.75 }}
            className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#DFC27D] mb-4"
          >
            The Wedding Celebration of
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-script text-[clamp(3.6rem,10vw,7.25rem)] leading-[1.04] gold-shimmer-text drop-shadow-sm"
          >
            {weddingConfig.couple.groomFirst} &amp; {weddingConfig.couple.brideFirst}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.75 }}
            className="mt-4 max-w-xl font-serif text-xl sm:text-2xl italic text-[#F5ECDC] leading-relaxed"
          >
            {weddingConfig.couple.openingLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.56, duration: 0.7 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm uppercase tracking-[0.18em] text-[#DFC27D] tabular-nums"
          >
            <span>{weddingConfig.date.displayDate}</span>
            <span aria-hidden="true">·</span>
            <span>{weddingConfig.date.city}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#rsvp"
              className="bg-[#DFC27D] hover:bg-[#EBD399] text-[#2A181B] px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Confirm RSVP
            </a>
            <a
              href="#events"
              className="border border-[#DFC27D]/65 hover:border-[#DFC27D] hover:bg-[#DFC27D]/12 text-[#FBF7F0] px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC27D]"
            >
              View Schedule
            </a>
          </motion.div>
        </motion.div>

        {/* Subtle scroll-down indicator */}
        <motion.a
          href="#couple"
          aria-label="Scroll to couple introduction"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#DFC27D]/85 hover:text-[#DFC27D] transition-colors"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-5 w-5" strokeWidth={1.3} />
          </motion.span>
        </motion.a>
      </section>

      {/* COUPLE INTRODUCTION */}
      <section
        id="couple"
        className="relative paper-texture py-20 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial couple portrait in royal sandstone arch frame */}
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex justify-center"
            >
              <div className="relative w-full max-w-[460px] p-3 sm:p-4 border border-[#C49A45]/45 bg-[#F4ECE0]/65">
                <CornerFlourish
                  position="tl"
                  color="#B08633"
                  className="absolute -top-2 -left-2 h-11 w-11"
                />
                <CornerFlourish
                  position="br"
                  color="#B08633"
                  className="absolute -bottom-2 -right-2 h-11 w-11"
                />
                <div className="overflow-hidden aspect-[3/4] rounded-t-[240px] bg-[#E8DAC5]">
                  <motion.div
                    whileHover={{ scale: 1.035 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={weddingConfig.couple.portrait}
                      alt={weddingConfig.couple.portraitAlt}
                      objectPosition="center 22%"
                      className="h-full w-full object-cover"
                      fallbackTitle={`${weddingConfig.couple.groomFirst} & ${weddingConfig.couple.brideFirst}`}
                    />
                  </motion.div>
                </div>
                <p className="mt-4 text-center font-serif italic text-sm text-[#5C4448]">
                  {weddingConfig.couple.groomFull} &amp; {weddingConfig.couple.brideFull} — Pune
                </p>
              </div>
            </motion.div>

            {/* Editorial typography & couple bios */}
            <motion.div
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 text-center lg:text-left"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[#8F6B24] mb-3">
                Two Hearts · One Journey
              </p>

              <h2 className="font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] leading-[1.08] font-medium text-[#3A0E19]">
                {weddingConfig.couple.groomFull}
                <span className="block font-script text-[clamp(2.6rem,4.5vw,3.6rem)] font-normal text-[#B08633] my-1">
                  weds
                </span>
                {weddingConfig.couple.brideFull}
              </h2>

              <FloralDivider className="my-7 lg:justify-start" />

              <p className="font-serif italic text-xl sm:text-2xl text-[#5B1426] leading-relaxed max-w-xl mx-auto lg:mx-0">
                “{weddingConfig.couple.romanceQuote}”
              </p>

              <p className="mt-5 text-[15px] sm:text-base text-[#5C4448] leading-relaxed max-w-xl mx-auto lg:mx-0">
                {weddingConfig.couple.invitationSubline}
              </p>

              {/* Hairline-separated couple notes */}
              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7 border-t border-[#C49A45]/35 text-left">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#3A0E19]">
                    {weddingConfig.couple.groomFirst}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mt-0.5 mb-2">
                    The Groom
                  </p>
                  <p className="text-sm text-[#5C4448] leading-relaxed">
                    {weddingConfig.couple.groomBio}
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#3A0E19]">
                    {weddingConfig.couple.brideFirst}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8F6B24] mt-0.5 mb-2">
                    The Bride
                  </p>
                  <p className="text-sm text-[#5C4448] leading-relaxed">
                    {weddingConfig.couple.brideBio}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs uppercase tracking-[0.18em] text-[#5B1426] tabular-nums">
                <span>{weddingConfig.date.dayOfWeek}</span>
                <span aria-hidden="true">·</span>
                <span>{weddingConfig.date.displayDate}</span>
                <span aria-hidden="true">·</span>
                <span>{weddingConfig.date.muhurat}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
