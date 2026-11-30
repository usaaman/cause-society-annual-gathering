import { useEffect, useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Quote } from 'lucide-react';
import { LEADERSHIP_CONTENT } from '../config/eventData';
import { EDITORIAL_EASE, SILK_EASE } from '../motion/variants';
import { ensureGsapRegistered, gsap } from '../motion/gsapConfig';
import { SectionShell } from '../components/layout/SectionShell';
import { PortraitFrame } from '../components/leadership/PortraitFrame';
import { CauseLogo } from '../components/ui/CauseLogo';

interface CursorTiltWrapperProps {
  children: ReactNode;
  className?: string;
  shiftRange?: number;
  tiltRange?: number;
}

/**
 * Subtle cursor-following attraction & gentle 3D tilt for editorial cards/portraits.
 * Runs cleanly on a dedicated inner layer separate from GSAP scroll parallax.
 */
function CursorTiltWrapper({
  children,
  className = '',
  shiftRange = 6,
  tiltRange = 4.5,
}: CursorTiltWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springCfg = { stiffness: 150, damping: 22, mass: 0.5 };
  const smoothX = useSpring(x, springCfg);
  const smoothY = useSpring(y, springCfg);
  const smoothRotateX = useSpring(rotateX, springCfg);
  const smoothRotateY = useSpring(rotateY, springCfg);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion ||
      !ref.current ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(px * shiftRange * 2);
    y.set(py * shiftRange * 2);
    rotateY.set(px * tiltRange * 2);
    rotateX.set(-py * tiltRange * 2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: smoothX,
                y: smoothY,
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Phase 6 — Leadership Messages & Official Invitations ("A MESSAGE FROM OUR LEADERSHIP")
 * Three distinct editorial compositions on Old Parchment featuring:
 * - Scroll-triggered upward portrait glide (GSAP ScrollTrigger on all 3 portraits)
 * - Staggered editorial reveal animations + signature strokes
 * - Subtle cursor-following magnetic shift & 3D tilt on cards and portraits
 */
export function LeadershipMessages() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hodPortraitScrollRef = useRef<HTMLDivElement>(null);
  const patronPortraitScrollRef = useRef<HTMLDivElement>(null);
  const presidentPortraitScrollRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [hod, patron, president] = LEADERSHIP_CONTENT.profiles;

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const scrubConfig = (trigger: HTMLElement | null) => ({
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.65,
      });

      if (hodPortraitScrollRef.current) {
        gsap.fromTo(
          hodPortraitScrollRef.current,
          { y: 28 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: scrubConfig(hodPortraitScrollRef.current),
          }
        );
      }

      if (patronPortraitScrollRef.current) {
        gsap.fromTo(
          patronPortraitScrollRef.current,
          { y: 32, rotate: 2.5 },
          {
            y: -26,
            rotate: -0.5,
            ease: 'none',
            scrollTrigger: scrubConfig(patronPortraitScrollRef.current),
          }
        );
      }

      if (presidentPortraitScrollRef.current) {
        gsap.fromTo(
          presidentPortraitScrollRef.current,
          { y: 26 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: scrubConfig(presidentPortraitScrollRef.current),
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <SectionShell id="leadership" tone="ivory" className="py-20 sm:py-28 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      <div ref={sectionRef} className="space-y-16 sm:space-y-24">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#4a3219]/20 pb-8">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mb-3 inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#8a6421]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#7a5422] uppercase">
                {LEADERSHIP_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#1c140d]"
            >
              {LEADERSHIP_CONTENT.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#5a1752]"
          >
            &ldquo;{LEADERSHIP_CONTENT.subline}&rdquo;
          </motion.p>
        </div>

        {/* ====================================================================
            1. HOD — SOVEREIGN ROYAL INDIGO & GOLD SHOWCASE (DOMINANT TOP HONOR)
            ==================================================================== */}
        <CursorTiltWrapper shiftRange={4} tiltRange={1.6}>
          <motion.article
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 32, scale: 0.985 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-[#e6b84c]/60 bg-gradient-to-br from-[#090516] via-[#140b2c] to-[#230b38] p-6 sm:p-10 lg:p-12 text-[#f8f4ec] shadow-[0_34px_90px_rgba(11,7,26,0.44)]"
          >
            {/* Royal Indigo Textures, Ambient Halo & Double Gold Filigree Frame */}
            <div
              aria-hidden="true"
              className="bg-royal-pattern pointer-events-none absolute inset-0 opacity-55"
            />
            <div
              aria-hidden="true"
              className="bg-paper-patina-dark pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#e6b84c]/14 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#5a1752]/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[1.5rem] border border-[#e6b84c]/28"
            />

            <div className="relative z-10">
              {/* Sovereign Top Ribbon */}
              <div className="mb-7 flex items-center gap-2.5 border-b border-[#e6b84c]/25 pb-4">
                <CauseLogo variant="mark" tone="gold-ivory" className="h-5 w-5" />
                <span className="text-[11px] font-semibold tracking-[0.26em] text-[#f7d97e] uppercase">
                  {hod.roleLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Left Mughal Arch Portrait with Double Gold Filigree */}
                <div className="lg:col-span-5">
                  <div ref={hodPortraitScrollRef} className="will-change-transform">
                    <CursorTiltWrapper shiftRange={6} tiltRange={4.5}>
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 24,
                                clipPath:
                                  'inset(14% 0% 0% 0% round 999px 999px 1rem 1rem)',
                              }
                        }
                        whileInView={{
                          opacity: 1,
                          y: 0,
                          clipPath:
                            'inset(0% 0% 0% 0% round 999px 999px 1rem 1rem)',
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.95, ease: SILK_EASE }}
                        className="relative mx-auto max-w-[360px]"
                      >
                        <div
                          aria-hidden="true"
                          className="arch-card-top pointer-events-none absolute -inset-3 border border-[#e6b84c]/40"
                        />
                        <div className="arch-card-top relative h-[400px] sm:h-[440px] w-full overflow-hidden border-2 border-[#e6b84c]/75 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                          <PortraitFrame
                            src={hod.portraitSrc}
                            alt={hod.portraitAlt}
                            roleTitle={hod.designation}
                            shape="arch"
                            tone="dark"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090516]/80 via-[#090516]/25 to-transparent"
                          />
                        </div>
                      </motion.div>
                    </CursorTiltWrapper>
                  </div>
                </div>

                {/* Right Editorial Sovereign Address */}
                <div className="lg:col-span-7 lg:border-l lg:border-[#e6b84c]/22 lg:pl-10">
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                    className="mb-4 inline-flex items-center gap-3 text-[#e6b84c]"
                  >
                    <Quote className="h-10 w-10 sm:h-11 sm:w-11" strokeWidth={1.3} />
                  </motion.div>

                  <div className="space-y-4">
                    {hod.messageParagraphs.map((para, i) => (
                      <motion.p
                        key={i}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.12 + i * 0.1,
                          ease: EDITORIAL_EASE,
                        }}
                        className="font-serif-display text-lg sm:text-[22px] leading-[1.72] text-[#f5efe3]"
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  {/* Sovereign Identity Block — CUST cleanly on next line */}
                  <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#e6b84c]/25 pt-5">
                    <div>
                      <h3 className="font-serif-display text-3xl sm:text-[34px] font-semibold leading-tight text-[#fdf9f0]">
                        {hod.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#f7d97e] uppercase">
                        {hod.designation}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[#e0d8ea]">
                        {hod.departmentLine}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold tracking-[0.04em] text-[#f7d97e]/90">
                        {hod.universityLine}
                      </p>
                    </div>

                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { clipPath: 'inset(0% 100% 0% 0%)' }
                      }
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.9, delay: 0.25, ease: SILK_EASE }}
                      className="font-script-accent text-gold-gradient text-3xl sm:text-4xl"
                    >
                      {hod.signatureText}
                    </motion.span>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </CursorTiltWrapper>

        {/* ====================================================================
            2. PATRON — ELEVATED FACULTY STATIONERY LEFT + ANIMATED ARCHIVAL PORTRAIT RIGHT
            ==================================================================== */}
        <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <CursorTiltWrapper shiftRange={5} tiltRange={2.5}>
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -24, y: 20, scale: 0.985 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="bg-parchment-card group relative overflow-hidden rounded-[1.75rem] border border-[#9a742b]/65 p-7 sm:p-10 text-[#1c140d] shadow-[0_26px_64px_rgba(38,24,12,0.16)] transition-shadow duration-500 hover:shadow-[0_32px_78px_rgba(90,23,82,0.18)]"
              >
                {/* Top Faculty Plum & Gold Crown Strip */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#5a1752] via-[#c8973a] to-[#5a1752]"
                />

                {/* Double Gold Filigree Inset + Corner Brackets */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-[1.25rem] border border-[#9a742b]/26"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-5 h-4 w-4 border-l-2 border-t-2 border-[#9a742b]/65 rounded-tl-sm"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-4 w-4 border-r-2 border-t-2 border-[#9a742b]/65 rounded-tr-sm"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 left-5 h-4 w-4 border-b-2 border-l-2 border-[#9a742b]/65 rounded-bl-sm"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 right-5 h-4 w-4 border-b-2 border-r-2 border-[#9a742b]/65 rounded-br-sm"
                />

                {/* Subtle Soft Plum & Gold Corner Aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none -right-14 -top-14 absolute h-44 w-44 rounded-full bg-[#5a1752]/10 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
                />

                {/* Subtle Silk Sheen Sweep on Hover */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#fff9eb]/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                  />
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 pb-4">
                    <div className="flex items-center gap-2.5">
                      <CauseLogo variant="mark" tone="dark" className="h-4 w-4 opacity-85" />
                      <span className="text-[10.5px] font-semibold tracking-[0.24em] text-[#5a1752] uppercase">
                        {patron.roleLabel}
                      </span>
                    </div>
                    <motion.div
                      initial={prefersReducedMotion ? false : { rotate: -12, opacity: 0 }}
                      whileInView={{ rotate: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                    >
                      <Quote className="h-7 w-7 text-[#9a742b]/75" strokeWidth={1.35} />
                    </motion.div>
                  </div>

                  {/* Animated Expanding Gold-Plum Rule */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.85, ease: SILK_EASE }}
                    className="h-[1px] w-full origin-left bg-gradient-to-r from-[#5a1752]/45 via-[#9a742b]/55 to-transparent"
                  />

                  <div className="mt-6 space-y-4">
                    {patron.messageParagraphs.map((para, i) => (
                      <motion.p
                        key={i}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.14 + i * 0.12,
                          ease: EDITORIAL_EASE,
                        }}
                        className="font-serif-display text-lg sm:text-xl leading-[1.72] text-[#2b1f13]"
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-[#4a3219]/18 pt-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1c140d]">
                        {patron.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#5a1752] uppercase">
                        {patron.designation}
                      </p>
                      <p className="mt-1 text-xs text-[#5e4830]">
                        {patron.departmentLine}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#7a5422]">
                        {patron.universityLine}
                      </p>
                    </div>

                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { clipPath: 'inset(0% 100% 0% 0%)' }
                      }
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.9, delay: 0.25, ease: SILK_EASE }}
                      className="font-script-accent text-3xl sm:text-4xl text-[#5a1752]"
                    >
                      {patron.signatureText}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </CursorTiltWrapper>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div ref={patronPortraitScrollRef} className="will-change-transform">
              <CursorTiltWrapper shiftRange={8} tiltRange={5.5}>
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, x: 24, y: 24, rotate: 2.2, scale: 0.95 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 1.2, scale: 1 }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 0, y: -6, scale: 1.018 }
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: SILK_EASE }}
                  className="bg-parchment-card group relative mx-auto max-w-[365px] rounded-2xl border-2 border-[#9a742b]/70 p-3.5 shadow-[0_26px_62px_rgba(38,24,12,0.24)] transition-shadow duration-500 hover:shadow-[0_34px_76px_rgba(90,23,82,0.24)]"
                >
                  {/* Layered Back Archival Plate for Depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 -z-10 -rotate-2 rounded-2xl border border-[#9a742b]/30 bg-[#e6d5b8]/70 transition-transform duration-500 group-hover:rotate-0"
                  />

                  {/* Wax Seal / Brass Pin with Subtle Gleam */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-[#f7d97e] bg-gradient-to-br from-[#f0c766] via-[#c8973a] to-[#6f4a19] shadow-[0_6px_14px_rgba(38,24,12,0.35)]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#fff3cf]/80" />
                  </span>

                  {/* Double Matted Portrait Viewport */}
                  <div className="relative h-[360px] sm:h-[400px] overflow-hidden rounded-xl border border-[#9a742b]/45 ring-1 ring-[#4a3219]/20">
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { scale: 1.07 }
                      }
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 1.1, ease: SILK_EASE }}
                      className="h-full w-full"
                    >
                      <PortraitFrame
                        src={patron.portraitSrc}
                        alt={patron.portraitAlt}
                        roleTitle={patron.designation}
                        shape="tilted"
                        tone="light"
                      />
                    </motion.div>

                    {/* Gentle Glass Light Sweep on Hover */}
                    {!prefersReducedMotion && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                      />
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#9a742b]/25 px-1 pt-2 text-[10px] font-semibold tracking-[0.2em] text-[#5a1752] uppercase">
                    <span>{patron.designation}</span>
                    <span className="text-[#7a5422]">CUST</span>
                  </div>
                </motion.div>
              </CursorTiltWrapper>
            </div>
          </div>
        </article>

        {/* ====================================================================
            3. PRESIDENT — CENTERED ARCHIVAL SPREAD WITH MEDALLION PORTRAIT
            ==================================================================== */}
        <CursorTiltWrapper shiftRange={4} tiltRange={1.8}>
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="bg-parchment-card relative rounded-3xl border border-[#9a742b]/50 p-7 sm:p-11 lg:p-12"
          >
            {/* Decorative Inner Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#9a742b]/22"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Medallion Portrait with Gentle Scroll Upward Float */}
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div ref={presidentPortraitScrollRef} className="will-change-transform">
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, ease: SILK_EASE }}
                    className="relative flex h-52 w-52 sm:h-60 sm:w-60 items-center justify-center rounded-full border-2 border-[#9a742b]/65 p-2 shadow-[0_20px_48px_rgba(23,18,38,0.28)]"
                  >
                    <div className="h-full w-full overflow-hidden rounded-full border border-[#9a742b]/35">
                      <PortraitFrame
                        src={president.portraitSrc}
                        alt={president.portraitAlt}
                        roleTitle={president.designation}
                        shape="medallion"
                        tone="dark"
                      />
                    </div>
                  </motion.div>
                </div>

                <span className="mt-5 text-[10.5px] font-semibold tracking-[0.24em] text-[#8a6421] uppercase">
                  {president.roleLabel}
                </span>
                <h3 className="font-serif-display mt-1.5 text-2xl sm:text-3xl font-semibold text-[#1c140d]">
                  {president.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold tracking-[0.16em] text-[#5a1752] uppercase">
                  {president.designation}
                </p>
                <p className="mt-1 text-xs text-[#5e4830]">
                  {president.departmentLine}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#7a5422]">
                  {president.universityLine}
                </p>
              </div>

              {/* Right Editorial Message */}
              <div className="lg:col-span-8 lg:border-l lg:border-[#4a3219]/18 lg:pl-12">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <Quote className="h-9 w-9 text-[#9a742b]/65" strokeWidth={1.3} />
                  <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
                    <CauseLogo variant="mark" tone="dark" className="h-4 w-4" />
                    <span>CAUSE Society Invitation</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {president.messageParagraphs.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12 + i * 0.1,
                        ease: EDITORIAL_EASE,
                      }}
                      className="font-serif-display text-lg sm:text-[21px] leading-[1.72] text-[#2b1f13]"
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#4a3219]/18 pt-5">
                  <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
                    Official Society Note
                  </span>
                  <motion.span
                    initial={
                      prefersReducedMotion
                        ? false
                        : { clipPath: 'inset(0% 100% 0% 0%)' }
                    }
                    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.9, delay: 0.25, ease: SILK_EASE }}
                    className="font-script-accent text-3xl sm:text-4xl text-[#5a1752]"
                  >
                    {president.signatureText}
                  </motion.span>
                </div>
              </div>
            </div>
          </motion.article>
        </CursorTiltWrapper>

        {/* ====================================================================
            4. MESSAGES FROM OUR SENIORS — 3-CARD BALANCED ROW
            ==================================================================== */}
        <div className="pt-4 sm:pt-6">
          <div className="mb-10 flex flex-col gap-3 border-t border-b border-[#4a3219]/20 py-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="mb-2.5 inline-flex items-center gap-3"
              >
                <span className="h-[1px] w-8 bg-[#8a6421]" />
                <span className="text-[11px] font-semibold tracking-[0.26em] text-[#7a5422] uppercase">
                  {LEADERSHIP_CONTENT.alumniEyebrow}
                </span>
              </motion.div>

              <motion.h3
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-[0.02em] text-[#1c140d]"
              >
                {LEADERSHIP_CONTENT.alumniHeadline}
              </motion.h3>
            </div>

            <p className="font-serif-display italic text-base sm:text-lg text-[#5a1752]">
              Reflections from CAUSE alumni &amp; AI program seniors who paved the way.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7 lg:items-stretch">
            {LEADERSHIP_CONTENT.alumniProfiles.map((senior, idx) => (
              <CursorTiltWrapper
                key={senior.id}
                shiftRange={5}
                tiltRange={3.5}
                className="h-full"
              >
                <motion.article
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 28, scale: 0.985 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.12,
                    ease: EDITORIAL_EASE,
                  }}
                  className="bg-parchment-card relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#9a742b]/50 p-6 xl:p-7 shadow-[0_22px_54px_rgba(38,24,12,0.13)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[1.3rem] border border-[#9a742b]/22"
                  />
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#e6b84c]/14 blur-2xl" />

                  <div className="relative z-10">
                    <div className="mb-5 flex flex-col items-center text-center">
                      <div className="mb-4 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border-2 border-[#9a742b]/70 p-1.5 shadow-[0_14px_34px_rgba(23,18,38,0.18)]">
                        <div className="h-full w-full overflow-hidden rounded-full border border-[#9a742b]/35">
                          <PortraitFrame
                            src={senior.portraitSrc}
                            alt={senior.portraitAlt}
                            roleTitle={senior.roleLabel}
                            shape="medallion"
                            tone="dark"
                          />
                        </div>
                      </div>

                      <span className="text-[10px] font-semibold tracking-[0.22em] text-[#7a5422] uppercase">
                        {senior.roleLabel}
                      </span>
                      <h4 className="font-serif-display mt-1 text-2xl font-semibold text-[#1c140d]">
                        {senior.name}
                      </h4>
                      <p className="mt-0.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#5a1752] uppercase">
                        {senior.designation}
                      </p>
                      <p className="mt-1 text-[11.5px] text-[#5e4830]">
                        {senior.departmentLine}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#7a5422]">
                        {senior.universityLine}
                      </p>
                    </div>

                    <div className="border-t border-[#4a3219]/15 pt-5">
                      <Quote
                        className="mb-2.5 h-6 w-6 text-[#9a742b]/65"
                        strokeWidth={1.3}
                      />
                      <div className="space-y-3">
                        {senior.messageParagraphs.map((para, pIdx) => (
                          <motion.p
                            key={pIdx}
                            initial={
                              prefersReducedMotion ? false : { opacity: 0, y: 10 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{
                              duration: 0.6,
                              delay: 0.1 + pIdx * 0.08,
                              ease: EDITORIAL_EASE,
                            }}
                            className="font-serif-display text-[15.5px] sm:text-base leading-[1.68] text-[#2b1f13]"
                          >
                            {para}
                          </motion.p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#4a3219]/18 pt-4">
                    <div className="flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.2em] text-[#7a5422] uppercase">
                      <CauseLogo variant="mark" tone="dark" className="h-4 w-4" />
                      <span>Senior Note</span>
                    </div>
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { clipPath: 'inset(0% 100% 0% 0%)' }
                      }
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.9, delay: 0.22, ease: SILK_EASE }}
                      className="font-script-accent text-[26px] sm:text-3xl text-[#5a1752]"
                    >
                      {senior.signatureText}
                    </motion.span>
                  </div>
                </motion.article>
              </CursorTiltWrapper>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
