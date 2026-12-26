import { motion } from 'framer-motion';
import { Car, ExternalLink, MapPin, Phone } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider } from './Ornaments';
import { ResilientImage } from './ResilientImage';

/**
 * Wedding venue details, photography, responsive embedded Google Maps iframe,
 * and direct Google Maps directions button.
 */
export function VenueSection() {
  const { venue } = weddingConfig;

  return (
    <section
      id="venue"
      className="relative paper-texture-cream py-20 sm:py-28 lg:py-32 px-5 sm:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center mb-14 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8F6B24]">
            Destination &amp; Directions
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.6rem)] font-medium text-[#3A0E19] leading-[1.1]">
            Wedding Venue
          </h2>
          <FloralDivider className="my-5" />
          <p className="text-[15px] sm:text-base text-[#5C4448] leading-relaxed">
            Set amidst serene sandstone architecture and lush botanical gardens
            in central Pune.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Venue details & photography */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between border border-[#C49A45]/35 bg-[#FBF7F0] p-7 sm:p-9"
          >
            <div>
              <div className="grid grid-cols-2 gap-3 mb-7">
                <div className="overflow-hidden aspect-[4/3] border border-[#E8DAC5]">
                  <ResilientImage
                    src={venue.primaryImage}
                    alt={venue.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    fallbackTitle={venue.name}
                  />
                </div>
                <div className="overflow-hidden aspect-[4/3] border border-[#E8DAC5]">
                  <ResilientImage
                    src={venue.secondaryImage}
                    alt="Evening courtyard at Royal Palace Convention, Pune"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    fallbackTitle="Courtyard"
                  />
                </div>
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-[#8F6B24]">
                Main Ceremony Venue
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[#3A0E19]">
                {venue.name}
              </h3>

              <div className="mt-5 space-y-4 border-t border-[#E8DAC5] pt-5 text-sm text-[#5C4448]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#8F6B24] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#2A181B] font-medium">{venue.addressLine1}</p>
                    <p>{venue.addressLine2}</p>
                    <p className="mt-1 text-xs italic">{venue.landmark}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="h-4 w-4 text-[#8F6B24] shrink-0 mt-0.5" />
                  <p>{venue.parking}</p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#8F6B24] shrink-0 mt-0.5" />
                  <p className="tabular-nums">
                    Hospitality Desk:{' '}
                    <a
                      href={`tel:${venue.phone.replace(/\s+/g, '')}`}
                      className="text-[#5B1426] hover:underline"
                    >
                      {venue.phone}
                    </a>
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs text-[#5C4448] leading-relaxed border-t border-[#E8DAC5] pt-4">
                {venue.accommodations}
              </p>
            </div>

            <div className="mt-7">
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#5B1426] hover:bg-[#3A0E19] text-[#FBF7F0] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          {/* Responsive embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 border border-[#C49A45]/35 bg-[#FBF7F0] p-2.5 sm:p-3 flex flex-col"
          >
            <div className="relative w-full flex-1 min-h-[320px] sm:min-h-[420px] overflow-hidden bg-[#E8DAC5]">
              <iframe
                title={`Map location for ${venue.name}`}
                src={venue.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
