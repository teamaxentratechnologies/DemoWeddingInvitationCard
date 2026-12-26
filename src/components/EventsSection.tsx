import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarPlus, Download, ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig, type WeddingEvent } from '../config/weddingConfig';
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsDirectionsUrl,
  downloadEventIcs,
} from '../utils/calendarAndShare';
import { CornerFlourish, FloralDivider } from './Ornaments';
import { ResilientImage } from './ResilientImage';

const ACCENT_BAR: Record<WeddingEvent['accentTone'], string> = {
  marigold: '#C78A1F',
  sage: '#5E715C',
  burgundy: '#5B1426',
  gold: '#B08633',
  blush: '#B07270',
};

function EventBand({
  event,
  index,
  coupleLabel,
}: {
  event: WeddingEvent;
  index: number;
  coupleLabel: string;
}) {
  const isReversed = index % 2 === 1;
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch border border-[#C49A45]/30 bg-[#FBF7F0] shadow-[0_14px_40px_rgba(42,24,27,0.05)] overflow-hidden"
    >
      {/* Visual panel */}
      <div
        className={`relative lg:col-span-7 overflow-hidden min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <ResilientImage
            src={event.image}
            alt={event.imageAlt}
            className="h-full w-full object-cover"
            fallbackTitle={event.name}
          />
        </motion.div>
        {/* Subtle bottom scrim to keep caption readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1B050B]/70 to-transparent"
        />
        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#FBF7F0]">
          <span className="font-serif text-sm italic text-[#F5ECDC]/95">
            {event.subtitle}
          </span>
          <span className="font-serif text-2xl sm:text-3xl text-[#DFC27D]/95 tabular-nums leading-none">
            {event.order}
          </span>
        </div>
      </div>

      {/* Editorial details panel */}
      <div
        className={`relative lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 lg:p-12 ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <CornerFlourish
          position={isReversed ? 'tl' : 'tr'}
          color={ACCENT_BAR[event.accentTone]}
          className={`absolute top-2 h-9 w-9 opacity-45 ${
            isReversed ? 'left-2' : 'right-2'
          }`}
        />

        <div>
          {/* Clean unboxed editorial metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-[0.18em] text-[#8F6B24] tabular-nums">
            <span>{event.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{event.timeLabel}</span>
          </div>

          <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#3A0E19] leading-[1.12]">
            {event.name}
          </h3>

          <span
            aria-hidden="true"
            className="mt-4 block h-px w-14"
            style={{ backgroundColor: ACCENT_BAR[event.accentTone] }}
          />

          <p className="mt-5 text-[15px] text-[#5C4448] leading-relaxed">
            {event.description}
          </p>

          {/* Hairline-divided details list */}
          <dl className="mt-6 space-y-3 border-t border-[#E8DAC5] pt-5 text-sm">
            <div className="flex flex-col gap-0.5">
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#8F6B24]">
                Venue
              </dt>
              <dd className="text-[#2A181B] font-medium">{event.venue}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-[11px] uppercase tracking-[0.18em] text-[#8F6B24]">
                Theme &amp; Attire
              </dt>
              <dd className="text-[#5C4448]">
                {event.theme} — {event.dressCode}
              </dd>
            </div>
          </dl>
        </div>

        {/* Functional event actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-[#E8DAC5]">
          <a
            href={buildGoogleMapsDirectionsUrl(event.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#5B1426] hover:bg-[#3A0E19] text-[#FBF7F0] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45]"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Directions</span>
          </a>

          <div className="relative">
            <button
              type="button"
              onClick={() => setCalendarMenuOpen((prev) => !prev)}
              aria-expanded={calendarMenuOpen}
              className="inline-flex items-center gap-2 border border-[#B08633]/60 hover:border-[#5B1426] text-[#3A0E19] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45]"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span>Add to Calendar</span>
            </button>

            <AnimatePresence>
              {calendarMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute bottom-full left-0 mb-2 z-20 min-w-[200px] border border-[#C49A45]/45 bg-[#FBF7F0] shadow-xl p-1.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      downloadEventIcs(event, coupleLabel);
                      setCalendarMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs text-[#2A181B] hover:bg-[#F4ECE0] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#8F6B24]" />
                    <span>Download .ics file</span>
                  </button>
                  <a
                    href={buildGoogleCalendarUrl(event, coupleLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setCalendarMenuOpen(false)}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs text-[#2A181B] hover:bg-[#F4ECE0] transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#8F6B24]" />
                    <span>Google Calendar</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Showcase of all five wedding functions with directions and calendar exports.
 */
export function EventsSection() {
  const coupleLabel = `${weddingConfig.couple.groomFirst} & ${weddingConfig.couple.brideFirst}`;

  return (
    <section
      id="events"
      className="relative paper-texture-cream py-20 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8F6B24]">
            {weddingConfig.date.celebrationSpan} · {weddingConfig.date.city}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] font-medium text-[#3A0E19] leading-[1.1]">
            Wedding Events &amp; Functions
          </h2>
          <FloralDivider className="my-5" />
          <p className="text-[15px] sm:text-base text-[#5C4448] leading-relaxed">
            Each celebration is crafted to honor cherished traditions with warmth,
            music, and elegance. Join us across three unforgettable days.
          </p>
        </div>

        <div className="space-y-10 sm:space-y-14">
          {weddingConfig.events.map((event, idx) => (
            <EventBand
              key={event.id}
              event={event}
              index={idx}
              coupleLabel={coupleLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
