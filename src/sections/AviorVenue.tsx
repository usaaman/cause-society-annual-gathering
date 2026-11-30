import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { VENUE_EXPERIENCE } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { VenueLocationMap } from '../components/venue/VenueLocationMap';

/**
 * Phase 5 — AVIOR Marquee Cinematic Venue Experience ("AN EVENING IN A SETTING TO REMEMBER")
 * Asymmetric Split Showcase:
 * - Left (8 cols): Active large AVIOR Marquee photograph with clean editorial caption card below
 * - Right (4 cols): 3 animated venue thumbnails — clicking any swaps it into the main view
 * - Followed by Venue Information & Interactive Google Map
 */
export function AviorVenue() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const gallery = VENUE_EXPERIENCE.gallery;
  const activePhoto = gallery[activeIndex];
  const sidePhotos = gallery
    .map((photo, idx) => ({ photo, idx }))
    .filter(({ idx }) => idx !== activeIndex);

  return (
    <SectionShell id="venue" tone="dark" className="py-20 sm:py-28 overflow-x-clip">
      {/* Top Antique Gold Divider & Subtle Atmospheric Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#e6b84c]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="bg-paper-patina-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 space-y-12 sm:space-y-16">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#e6b84c]/22 pb-8">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mb-3 inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#e6b84c]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                {VENUE_EXPERIENCE.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {VENUE_EXPERIENCE.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#f7d97e]"
          >
            &ldquo;{VENUE_EXPERIENCE.subline}&rdquo;
          </motion.p>
        </div>

        {/* 1. Balanced Venue Showcase: Prominent Main Photo Left + 3 Sleek Side Thumbnails Right */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5 lg:items-stretch">
          {/* LEFT (9 cols): Main AVIOR Marquee Image + Clean Description Strip Beneath */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: SILK_EASE }}
            className="lg:col-span-9 flex flex-col overflow-hidden rounded-2xl border border-[#e6b84c]/45 bg-[#070412] shadow-[0_24px_64px_rgba(7,4,18,0.75)]"
          >
            {/* Main Clear Image Area (No Text Clutter Covering Architecture) */}
            <div className="relative h-[250px] sm:h-[310px] lg:h-[350px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.05 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{ duration: 0.45, ease: SILK_EASE }}
                  className={`h-full w-full object-cover ${activePhoto.focalClass ?? 'object-center'}`}
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070412]/65 via-transparent to-[#070412]/25" />

              <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/55 bg-[#070412]/82 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#f7d97e] uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  <span>{activePhoto.title}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6b84c]/45 bg-[#070412]/82 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#eae4f2] uppercase backdrop-blur-md">
                  <MapPin className="h-3 w-3 text-[#f7d97e]" />
                  <span>AVIOR Marquee • Islamabad</span>
                </span>
              </div>
            </div>

            {/* Clean Editorial Copy Bar Below Main Photo */}
            <div className="flex flex-1 flex-col justify-center border-t border-[#e6b84c]/25 bg-gradient-to-br from-[#110a26] to-[#070412] p-5 sm:p-6">
              <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#f8f4ec]">
                {VENUE_EXPERIENCE.storyTitle}
              </h3>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-[13px] leading-[1.62] text-[#dbd3e8]">
                {VENUE_EXPERIENCE.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT (3 cols): 3 Sleeker Animated Clickable Venue Perspective Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3">
            {sidePhotos.map(({ photo, idx }, orderIdx) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, x: 24 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: orderIdx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { scale: 1.02, y: -2 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                aria-label={`View ${photo.title} in main frame`}
                data-cursor="interactive"
                className="group relative h-36 sm:h-40 lg:h-[160px] overflow-hidden rounded-2xl border border-[#e6b84c]/38 bg-[#070412] text-left shadow-[0_14px_36px_rgba(7,4,18,0.6)] transition-colors duration-300 hover:border-[#f7d97e] cursor-pointer"
              >
                <motion.img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.04, 1] }
                  }
                  transition={{
                    duration: 8 + orderIdx * 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`h-full w-full object-cover ${photo.focalClass ?? 'object-center'} transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070412] via-[#0b071a]/42 to-transparent" />

                <div className="absolute top-2.5 right-2.5 rounded-full border border-[#e6b84c]/45 bg-[#070412]/80 px-2.5 py-0.5 text-[8.5px] font-semibold tracking-[0.12em] text-[#f7d97e] uppercase backdrop-blur-sm opacity-90 group-hover:bg-[#4a154b] transition-colors">
                  Click to View
                </div>

                <div className="absolute bottom-2.5 left-3.5 right-3.5">
                  <span className="block text-[8.5px] font-semibold tracking-[0.18em] text-[#e6b84c] uppercase">
                    Perspective 0{idx + 1}
                  </span>
                  <h4 className="font-serif-display mt-0.5 text-[15px] sm:text-base font-semibold text-[#f8f4ec] leading-tight">
                    {photo.title}
                  </h4>
                  <p className="mt-0.5 text-[10px] text-[#dbd3e8] line-clamp-1">
                    {photo.subtitle}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* 2. Location, Venue Information & Google Maps */}
        <VenueLocationMap />
      </div>
    </SectionShell>
  );
}
