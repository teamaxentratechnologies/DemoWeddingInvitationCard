import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, FloralDivider, RoyalMonogramCrest } from './Ornaments';

/**
 * Symmetrical traditional Indian royal wedding invitation card honoring
 * both families with refined ornamental framing.
 */
export function FamiliesSection() {
  const { groom, bride, invocation } = weddingConfig.families;

  return (
    <section
      id="families"
      className="relative paper-texture py-20 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative border border-[#C49A45]/50 bg-[#FBF7F0] p-8 sm:p-14 md:p-16 text-center shadow-[0_20px_50px_rgba(42,24,27,0.06)]"
        >
          {/* Inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#C49A45]/28"
          />

          <CornerFlourish
            position="tl"
            color="#B08633"
            className="absolute top-1 left-1 sm:top-2 sm:left-2 h-10 w-10 sm:h-14 sm:w-14"
          />
          <CornerFlourish
            position="tr"
            color="#B08633"
            className="absolute top-1 right-1 sm:top-2 sm:right-2 h-10 w-10 sm:h-14 sm:w-14"
          />
          <CornerFlourish
            position="bl"
            color="#B08633"
            className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 h-10 w-10 sm:h-14 sm:w-14"
          />
          <CornerFlourish
            position="br"
            color="#B08633"
            className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 h-10 w-10 sm:h-14 sm:w-14"
          />

          <div className="relative z-10 flex flex-col items-center">
            <RoyalMonogramCrest
              monogram={weddingConfig.couple.monogram}
              tone="gold"
              size="sm"
            />

            <p className="mt-5 font-serif italic text-base sm:text-lg text-[#8F6B24]">
              {invocation}
            </p>

            <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.1rem)] font-medium text-[#3A0E19]">
              With Warmest Regards
            </h2>

            <FloralDivider className="my-7" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 w-full items-center mt-2">
              {/* Groom's family */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8 }}
                className="md:pr-10 md:border-r md:border-[#C49A45]/30"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F6B24] mb-3">
                  {groom.sideLabel}
                </p>
                {groom.parents.map((parent) => (
                  <p
                    key={parent}
                    className="font-serif text-2xl sm:text-[1.7rem] text-[#3A0E19] leading-snug"
                  >
                    {parent}
                  </p>
                ))}
                {groom.grandparents && (
                  <p className="mt-3 text-xs sm:text-sm text-[#5C4448] italic font-serif">
                    {groom.grandparents}
                  </p>
                )}
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#5B1426]/80">
                  {groom.ancestralNote}
                </p>
              </motion.div>

              {/* Mobile hairline divider */}
              <div
                aria-hidden="true"
                className="md:hidden mx-auto h-px w-24 bg-[#C49A45]/40"
              />

              {/* Bride's family */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8 }}
                className="md:pl-10"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F6B24] mb-3">
                  {bride.sideLabel}
                </p>
                {bride.parents.map((parent) => (
                  <p
                    key={parent}
                    className="font-serif text-2xl sm:text-[1.7rem] text-[#3A0E19] leading-snug"
                  >
                    {parent}
                  </p>
                ))}
                {bride.grandparents && (
                  <p className="mt-3 text-xs sm:text-sm text-[#5C4448] italic font-serif">
                    {bride.grandparents}
                  </p>
                )}
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#5B1426]/80">
                  {bride.ancestralNote}
                </p>
              </motion.div>
            </div>

            <p className="mt-10 max-w-lg font-serif italic text-lg sm:text-xl text-[#5B1426] leading-relaxed">
              “We warmly seek your gracious presence and heartfelt blessings as
              our children unite in sacred matrimony.”
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
