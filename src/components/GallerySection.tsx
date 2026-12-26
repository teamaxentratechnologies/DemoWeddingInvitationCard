import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig, type GalleryItem } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';
import { ResilientImage } from './ResilientImage';

type FilterCategory = 'All' | GalleryItem['category'];
const FILTERS: FilterCategory[] = ['All', 'Portraits', 'Ceremonies', 'Moments'];

/**
 * Editorial masonry gallery with interactive category filter tabs and
 * keyboard-accessible fullscreen lightbox viewer.
 */
export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items =
    activeFilter === 'All'
      ? weddingConfig.gallery
      : weddingConfig.gallery.filter((item) => item.category === activeFilter);

  const activeItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  const showPrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + items.length) % items.length);
  };

  const showNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % items.length);
  };

  // Keyboard support for lightbox
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, items.length]);

  return (
    <section
      id="gallery"
      className="relative royal-surface py-20 sm:py-28 lg:py-32 px-5 sm:px-8 text-[#FBF7F0] overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#DFC27D]">
            Captured Moments
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] font-medium text-[#FBF7F0] leading-[1.1]">
            Wedding Gallery
          </h2>
          <FloralDivider tone="light" className="my-5" />
          <p className="text-[15px] sm:text-base text-[#F5ECDC]/80 leading-relaxed">
            Glimpses of our portraits, venues, and the cherished atmosphere we
            cannot wait to share with you in Pune.
          </p>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter wedding gallery"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 border border-[#DFC27D]/30 bg-[#250810]/45 p-1"
          >
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC27D] ${
                    active
                      ? 'bg-[#DFC27D] text-[#2A181B] font-medium'
                      : 'text-[#F5ECDC]/80 hover:text-[#DFC27D]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive masonry layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="break-inside-avoid group relative overflow-hidden border border-[#DFC27D]/25 bg-[#250810]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC27D]"
                >
                  <div className={`relative overflow-hidden ${item.aspectClass}`}>
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      objectPosition={item.objectPosition}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1B050B]/85 via-[#1B050B]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 h-9 w-9 border border-[#DFC27D]/55 bg-[#250810]/60 flex items-center justify-center text-[#DFC27D] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#DFC27D]">
                        {item.category}
                      </span>
                      <p className="mt-1 font-serif text-xl text-[#FBF7F0] leading-snug">
                        {item.title}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#140409]/95 backdrop-blur-sm p-4 sm:p-8 no-print"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 h-11 w-11 border border-[#DFC27D]/45 text-[#FBF7F0] hover:bg-[#DFC27D] hover:text-[#2A181B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 border border-[#DFC27D]/45 bg-[#250810]/70 text-[#FBF7F0] hover:bg-[#DFC27D] hover:text-[#2A181B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {/* Next button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 border border-[#DFC27D]/45 bg-[#250810]/70 text-[#FBF7F0] hover:bg-[#DFC27D] hover:text-[#2A181B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              <div className="max-h-[72vh] w-full flex items-center justify-center overflow-hidden border border-[#DFC27D]/30 bg-[#1B050B]">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  objectPosition={activeItem.objectPosition}
                  priority
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-4 text-center max-w-xl px-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFC27D] tabular-nums">
                  {activeItem.category} · {selectedIndex + 1} / {items.length}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#FBF7F0]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#F5ECDC]/80">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
