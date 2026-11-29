import { Maximize2 } from 'lucide-react';
import type { EventExperienceItem } from '../../config/eventData';

interface ConvexCarouselCardProps {
  item: EventExperienceItem;
  onSelect: (item: EventExperienceItem) => void;
  onHoverChange: (hovered: boolean) => void;
}

const ACCENT_BORDER: Record<EventExperienceItem['accentTone'], string> = {
  gold: 'border-[#f7d97e]/65 shadow-[0_26px_60px_-14px_rgba(12,6,28,0.68),0_0_26px_rgba(230,184,76,0.18)]',
  amber:
    'border-[#e6b84c]/60 shadow-[0_26px_60px_-14px_rgba(12,6,28,0.68),0_0_24px_rgba(224,122,46,0.16)]',
  plum: 'border-[#e6b84c]/60 shadow-[0_26px_60px_-14px_rgba(12,6,28,0.68),0_0_28px_rgba(91,24,120,0.28)]',
  violet:
    'border-[#d5b4ff]/50 shadow-[0_26px_60px_-14px_rgba(12,6,28,0.68),0_0_24px_rgba(124,77,255,0.2)]',
};

/**
 * 3D Convex-Lens Carousel Card:
 * Designed to glide seamlessly along a 3D convex arc with layered glassmorphism,
 * glossy specular edge reflections, zoom photography, and click-to-inspect modal.
 */
export function ConvexCarouselCard({
  item,
  onSelect,
  onHoverChange,
}: ConvexCarouselCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
      aria-label={`Inspect ${item.number} ${item.title} (${item.category})`}
      data-cursor="interactive"
      className={`group relative h-[320px] w-[240px] sm:h-[355px] sm:w-[275px] overflow-hidden rounded-3xl border bg-[#0b071a] text-left transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d97e] ${ACCENT_BORDER[item.accentTone]}`}
    >
      {/* Background Photography with Hover Zoom */}
      <img
        src={item.imageSrc}
        alt={item.imageAlt}
        draggable={false}
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.1]"
      />

      {/* Multi-stop Scrim & Diagonal Specular Gloss */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060310] via-[#0b071a]/48 to-[#070412]/18" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-transparent opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[1.1rem] border border-[#f7d97e]/20"
      />

      {/* Top Row: Number Pill & Inspect Icon */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="rounded-full border border-[#e6b84c]/60 bg-[#070412]/82 px-2.5 py-0.5 font-serif-display text-xs font-semibold text-[#f7d97e] backdrop-blur-sm">
          {item.number}
        </span>

        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#070412]/80 text-[#f7d97e] opacity-85 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Bottom Glassmorphic Info Block */}
      <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#e6b84c]/25 bg-[#070412]/72 p-3.5 backdrop-blur-md">
        <span className="block truncate text-[9.5px] font-semibold tracking-[0.16em] text-[#f7d97e] uppercase">
          {item.label ? `${item.label} • ` : ''}
          {item.category}
        </span>
        <h3 className="font-serif-display mt-1 text-lg sm:text-xl font-semibold leading-tight text-[#f8f4ec] line-clamp-1">
          {item.title}
        </h3>
        <p className="mt-1 text-[11px] leading-snug text-[#dbd3e8] line-clamp-2">
          {item.shortDescription}
        </p>
      </div>
    </button>
  );
}

