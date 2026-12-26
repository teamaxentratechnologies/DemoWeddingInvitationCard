import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';
import { ResilientImage } from './ResilientImage';

/**
 * Romantic 5-chapter vertical timeline with a scroll-linked golden axis
 * and alternating left/right reveals.
 */
export function StoryTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="story"
      className="relative paper-texture py-20 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8F6B24]">
            A Chronicle of Love
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] font-medium text-[#3A0E19] leading-[1.1]">
            Our Story
          </h2>
          <FloralDivider className="my-5" />
          <p className="text-[15px] sm:text-base text-[#5C4448] leading-relaxed">
            From a chance monsoon meeting to the promise of a lifetime, every
            chapter led us warmly home to one another.
          </p>
        </div>

        <div ref={containerRef} className="relative">
          {/* Base hairline track */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#C49A45]/25"
          />
          {/* Animated gold scroll progress axis */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: 'top center' }}
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#DFC27D] via-[#B08633] to-[#5B1426]"
          />

          <div className="space-y-14 sm:space-y-20">
            {weddingConfig.story.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center pl-12 md:pl-0"
                >
                  {/* Diamond timeline node */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 h-3.5 w-3.5 rotate-45 bg-[#FBF7F0] border-2 border-[#B08633]"
                  />

                  {/* Photo column */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className={isLeft ? 'md:order-1 md:pr-6' : 'md:order-2 md:pl-6'}
                  >
                    <div className="overflow-hidden border border-[#C49A45]/35 bg-[#F4ECE0] p-2">
                      <div className="overflow-hidden aspect-[4/3]">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          objectPosition={item.imagePosition}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          fallbackTitle={item.title}
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Text column */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className={
                      isLeft
                        ? 'md:order-2 md:pl-6 md:text-left'
                        : 'md:order-1 md:pr-6 md:text-right'
                    }
                  >
                    <p
                      className={`text-xs uppercase tracking-[0.2em] text-[#8F6B24] tabular-nums flex flex-wrap gap-2 ${
                        isLeft ? 'md:justify-start' : 'md:justify-end'
                      }`}
                    >
                      <span>{item.chapter}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-medium text-[#3A0E19]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-serif italic text-base text-[#5B1426]">
                      {item.location}
                    </p>
                    <p className="mt-3.5 text-[15px] text-[#5C4448] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
