import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Landmark, Tag, Upload } from 'lucide-react';
import {
  EVENT_DATA,
  REGISTRATION_EXPERIENCE,
} from '../config/eventData';
import { EDITORIAL_EASE } from '../motion/variants';
import { SectionShell } from '../components/layout/SectionShell';
import { EventTicket } from '../components/registration/EventTicket';

/**
 * Phase 4 — Discount & Registration Experience ("YOUR PLACE IS WAITING")
 * Rebalanced 3-card layout across 2 symmetric rows:
 * Row 1: Official Pass Categories & Discounts (clear bold typography, top anchor `#pass-categories`)
 * Row 2: EventTicket (7 cols — Early Birds Only 3,500 + 75 Seats) + Official Payment Methods (5 cols)
 */
export function DiscountRegistration() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { pricing } = REGISTRATION_EXPERIENCE;

  const handleCopyAccount = (id: string, accountNumber: string) => {
    navigator.clipboard?.writeText(accountNumber);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  const hasLivePrice =
    pricing.isPricingPublished &&
    pricing.originalPrice !== null &&
    pricing.discountedPrice !== null;

  return (
    <SectionShell id="register" tone="dark" className="py-20 sm:py-28 overflow-x-clip">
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

      <div className="relative z-10">
        {/* Editorial Header */}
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
                {REGISTRATION_EXPERIENCE.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="font-serif-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-semibold leading-[1.05] text-[#f8f4ec]"
            >
              {REGISTRATION_EXPERIENCE.headline}
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-serif-display italic text-xl sm:text-2xl text-[#f7d97e]"
          >
            &ldquo;{REGISTRATION_EXPERIENCE.subline}&rdquo;
          </motion.p>
        </div>

        {/* ROW 1: Official Pass Categories & Discounts (Placed Above Ticket, High-Visibility Bold Type) */}
        <motion.div
          id="pass-categories"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="scroll-mt-24 mt-10 sm:mt-12 rounded-3xl border border-[#e6b84c]/45 bg-[#130c2b]/88 p-6 sm:p-8 backdrop-blur-md shadow-[0_26px_70px_rgba(7,4,18,0.65)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6b84c]/25 pb-4">
            <div className="flex items-center gap-2.5">
              <Tag className="h-5 w-5 text-[#f7d97e]" />
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#f8f4ec]">
                {pricing.discountHeadline}
              </h3>
            </div>
            <span className="rounded-full border border-[#f7d97e]/55 bg-[#070412]/80 px-4 py-1 text-[10.5px] font-bold tracking-[0.16em] text-[#f7d97e] uppercase">
              {hasLivePrice ? 'Official Rates Live' : 'Registration Open'}
            </span>
          </div>

          {/* 5 High-Contrast Pass Cards: Featured Early Bird Full Width + Symmetric 2x2 Grid */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {pricing.tiers.map((tier, idx) => {
              const isFeatured = idx === 0;
              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-4 sm:p-5 flex items-center justify-between gap-4 ${
                    isFeatured
                      ? 'sm:col-span-2 border-[#f7d97e]/65 bg-gradient-to-r from-[#341047]/90 via-[#1d0c35]/90 to-[#090518]/90'
                      : 'border-[#e6b84c]/30 bg-[#070412]/72'
                  }`}
                >
                  <div>
                    <span className="block text-xs sm:text-sm font-bold tracking-[0.14em] text-[#f7d97e] uppercase">
                      {tier.label}
                    </span>
                    <span className="mt-1.5 block text-sm sm:text-[15px] font-medium text-[#eae4f2]">
                      {tier.note}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif-display block text-2xl sm:text-3xl font-bold text-[#f7d97e]">
                      {pricing.currency} {tier.price.toLocaleString('en-US')}
                    </span>
                    <span className="mt-1 inline-block rounded-full border border-[#e6b84c]/45 bg-[#130c2b] px-3 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#fff1c2] uppercase">
                      {tier.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e6b84c]/25 bg-[#070412]/60 p-4">
              <span className="block text-[11px] font-bold tracking-[0.18em] text-[#f7d97e] uppercase">
                Who Can Attend
              </span>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#f8f4ec]">
                {pricing.eligibility}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e6b84c]/25 bg-[#070412]/60 p-4">
              <span className="block text-[11px] font-bold tracking-[0.18em] text-[#f7d97e] uppercase">
                Entry Policy
              </span>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#f8f4ec]">
                {pricing.entryPolicy}
              </p>
            </div>
          </div>
        </motion.div>

        {/* ROW 2: Balanced Side-by-Side Pair — Foil Ticket (7 cols) + Official Payment Methods (5 cols) */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 items-stretch">
          {/* LEFT (7 cols): Interactive Metallic Foil Event Ticket */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <EventTicket pricing={pricing} />
          </div>

          {/* RIGHT (5 cols): Official Payment Methods Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#e6b84c]/45 bg-[#130c2b]/88 p-6 backdrop-blur-md shadow-[0_24px_65px_rgba(7,4,18,0.65)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#e6b84c]/22 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6b84c]/45 bg-[#070412] text-[#f7d97e]">
                    <Landmark className="h-4 w-4" />
                  </span>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#f8f4ec]">
                    Official Payment Methods
                  </h3>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {EVENT_DATA.payment.methods.map((method) => {
                  const isCopied = copiedId === method.id;
                  return (
                    <div
                      key={method.id}
                      className="rounded-xl border border-[#e6b84c]/28 bg-[#070412]/75 px-4 py-3 flex items-center justify-between gap-3 transition-colors hover:border-[#e6b84c]/55"
                    >
                      <div>
                        <span className="block text-[10.5px] font-bold tracking-[0.14em] text-[#f7d97e] uppercase">
                          {method.provider}
                        </span>
                        <span className="block text-xs text-[#dbd3e8]">
                          {method.accountTitle}
                        </span>
                        <span className="mt-0.5 block font-mono text-sm font-bold text-[#f8f4ec]">
                          {method.accountNumber}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyAccount(method.id, method.accountNumber)
                        }
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#e6b84c]/45 bg-[#130c2b] px-3 py-1.5 text-[11px] font-medium text-[#f7d97e] transition-colors hover:border-[#f7d97e] hover:bg-[#1e1240] cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Payment Proof Instruction + Direct "Upload Here" Form Button */}
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#e6b84c]/30 bg-[#070412]/65 p-4">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-[#eae4f2]">
                <Upload className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f7d97e]" />
                <span>{EVENT_DATA.payment.screenshotRequirement}</span>
              </p>

              <a
                href={EVENT_DATA.registration.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#f7d97e]/65 bg-gradient-to-r from-[#5a1752] to-[#340d3a] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#f8f4ec] uppercase transition-all hover:border-[#fff1c2] hover:from-[#6d1b63] hover:to-[#42114a]"
              >
                <Upload className="h-3.5 w-3.5 text-[#f7d97e]" />
                <span>Upload Here</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
