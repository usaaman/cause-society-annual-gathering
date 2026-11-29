import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  HIGHLIGHTS_CONTENT,
  type EventExperienceItem,
} from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { ConvexCarouselCard } from '../components/highlights/ConvexCarouselCard';
import { ExperienceDetailModal } from '../components/highlights/ExperienceDetailModal';

const EXPERIENCES = HIGHLIGHTS_CONTENT.experiences;
const TOTAL = EXPERIENCES.length;

function getStepPitch(stageWidth: number) {
  if (stageWidth >= 1024) return 315;
  if (stageWidth >= 640) return 285;
  return 250;
}

/**
 * Event Highlights ("WHAT'S WAITING FOR YOU"):
 * Direct 3D Convex-Lens continuous Left-to-Right looping carousel across all 7 experiences.
 * Cards arc outward toward the viewer along an invisible 3D convex curve
 * (no wireframe curve lines drawn) with pointer pause, manual steppers, and detail inspection.
 */
export function EventHighlights() {
  const [selectedItem, setSelectedItem] = useState<EventExperienceItem | null>(
    null
  );
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollXRef = useRef(0);
  const targetOffsetDeltaRef = useRef(0);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    lastX: number;
    moved: boolean;
  }>({ active: false, startX: 0, lastX: 0, moved: false });

  useEffect(() => {
    const applyConvexCurve = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const stageWidth = stage.clientWidth || 1024;
      const pitch = getStepPitch(stageWidth);
      const loopLen = TOTAL * pitch;
      const halfLoop = loopLen / 2;
      const curveSpan = Math.max(260, Math.min(stageWidth * 0.48, 600));

      for (let i = 0; i < TOTAL; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        /* Positive scrollX moves cards seamlessly from Left -> Right */
        const raw = ((i * pitch + scrollXRef.current) % loopLen + loopLen) % loopLen;
        const x = raw - halfLoop;

        /* Normalized position along the invisible convex lens (-1 left edge -> 0 center -> +1 right edge) */
        const t = x / curveSpan;
        const tClamped = Math.max(-1.45, Math.min(1.45, t));
        const absT = Math.abs(tClamped);

        /* Convex lens bow: raised & closest at center, receding gently back & down on both sides */
        const y = -16 + tClamped * tClamped * 54;
        const z = 115 - tClamped * tClamped * 185;
        const scale = Math.max(0.72, 1.09 - absT * 0.26);
        const rotateY = tClamped * 24; // Left side faces slightly left (-), right side faces slightly right (+)
        const rotateZ = tClamped * 4.2;

        /* Smooth edge fade so cards dissolve gracefully before reaching edges */
        const edgeFade = Math.max(
          0,
          Math.min(1, 1 - Math.max(0, absT - 0.72) * 2.3)
        );

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(
          2
        )}px), calc(-50% + ${y.toFixed(2)}px), ${z.toFixed(
          1
        )}px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(
          2
        )}deg) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(50 - absT * 28));
        el.style.opacity = edgeFade.toFixed(2);
        el.style.pointerEvents = edgeFade < 0.12 ? 'none' : 'auto';
      }
    };

    applyConvexCurve();

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      /* Smooth ease-out for Prev / Next nudges */
      if (Math.abs(targetOffsetDeltaRef.current) > 0.25) {
        const step = targetOffsetDeltaRef.current * Math.min(1, dt * 10);
        scrollXRef.current += step;
        targetOffsetDeltaRef.current -= step;
      }

      /* Continuous automatic Left -> Right drift unless paused, hovered, dragged, or modal open */
      if (
        !prefersReducedMotion &&
        !paused &&
        !hovering &&
        !selectedItem &&
        !dragStateRef.current.active
      ) {
        scrollXRef.current += dt * 78;
      }

      applyConvexCurve();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', applyConvexCurve);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', applyConvexCurve);
    };
  }, [prefersReducedMotion, paused, hovering, selectedItem]);

  const handleStep = (direction: 'prev' | 'next') => {
    const stageWidth = stageRef.current?.clientWidth || 1024;
    const pitch = getStepPitch(stageWidth);
    targetOffsetDeltaRef.current += direction === 'next' ? pitch : -pitch;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) {
      /* Track drag gently even starting on cards, only intercept if moved cleanly */
      dragStateRef.current = {
        active: true,
        startX: e.clientX,
        lastX: e.clientX,
        moved: false,
      };
      return;
    }
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    dragStateRef.current.lastX = e.clientX;
    if (Math.abs(e.clientX - dragStateRef.current.startX) > 8) {
      dragStateRef.current.moved = true;
    }
    scrollXRef.current += dx;
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const handleSelectCard = (item: EventExperienceItem) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    setSelectedItem(item);
  };

  return (
    <SectionShell
      id="highlights"
      tone="ivory"
      className="py-20 sm:py-28 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#9a742b]/45 to-transparent"
      />

      {/* Editorial Section Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-[#4a3219]/20 pb-8">
        <div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="mb-3 inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#8a6421]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#7a5422] uppercase">
              {HIGHLIGHTS_CONTENT.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#1c140d]"
          >
            {HIGHLIGHTS_CONTENT.headline}
          </motion.h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[#4a3824]">
          Every experience flowing across the gathering — hover any card to pause or click to inspect details.
        </p>
      </div>

      {/* 3D Convex-Lens Left-to-Right Continuous Loop Carousel (No Visible Curve Line) */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative mt-8 sm:mt-10 h-[420px] sm:h-[470px] w-full overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
        style={{
          perspective: '1400px',
          transformStyle: 'preserve-3d',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
        }}
      >
        {EXPERIENCES.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute top-1/2 left-1/2 will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <ConvexCarouselCard
              item={item}
              onSelect={handleSelectCard}
              onHoverChange={setHovering}
            />
          </div>
        ))}
      </div>

      {/* Minimal Navigation & Pause Strip */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Shift experiences left"
          onClick={() => handleStep('prev')}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9a742b]/55 bg-[#faf2e3] text-[#1c140d] shadow-sm transition-colors hover:bg-[#171226] hover:text-[#f7d97e] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#9a742b]/55 bg-[#171226] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#f7d97e] uppercase transition-colors hover:bg-[#2c0e3d] cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3 fill-current" />
                <span>Resume Flow</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" />
                <span>Pause Flow</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          aria-label="Shift experiences right"
          onClick={() => handleStep('next')}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9a742b]/55 bg-[#faf2e3] text-[#1c140d] shadow-sm transition-colors hover:bg-[#171226] hover:text-[#f7d97e] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Click-to-Inspect Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <ExperienceDetailModal
            items={EXPERIENCES}
            selectedItem={selectedItem}
            onClose={() => setSelectedItem(null)}
            onSelect={setSelectedItem}
          />
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
