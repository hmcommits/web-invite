import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { CalendarPlus, Download, Hand, Sparkles } from "lucide-react";
import { WEDDING } from "../data/wedding";
import { buildGoogleCalendarUrl, downloadIcsFile } from "../utils/calendar";
import {
  CornerFiligree,
  EthnicEdgeBorders,
  EthnicJaaliBackdrop,
  GoldLotusCrest,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetIso: string): CountdownState {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export const PatrikaPeel: React.FC = () => {
  const [peel, setPeel] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(WEDDING.ceremony.countdownTargetIso)
  );
  const cardRef = useRef<HTMLDivElement | null>(null);
  const startXRef = useRef(0);
  const basePeelRef = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(WEDDING.ceremony.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const triggerCelebration = () => {
    if (celebrated) return;
    setCelebrated(true);
    confetti({
      particleCount: 56,
      spread: 72,
      origin: { y: 0.6 },
      colors: ["#D7B463", "#F4DC9A", "#9F1239", "#E58E26"]
    });
  };

  const snapReveal = (target = 1) => {
    setPeel(target);
    if (target >= 0.9) triggerCelebration();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (peel >= 0.98) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    setDragging(true);
    startXRef.current = e.clientX;
    basePeelRef.current = peel;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !cardRef.current) return;
    const width = Math.max(200, cardRef.current.clientWidth * 0.72);
    const dx = e.clientX - startXRef.current;
    const next = Math.max(0, Math.min(1, basePeelRef.current + dx / width));
    setPeel(next);
    if (next > 0.72) {
      setDragging(false);
      snapReveal(1);
    }
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (peel > 0.38) {
      snapReveal(1);
    } else {
      setPeel(0);
    }
  };

  const calPayload = {
    title: `${WEDDING.couple.groomFirst} & ${WEDDING.couple.brideFirst} — Shubh Vivah`,
    details: `${WEDDING.ceremony.tagline} at ${WEDDING.ceremony.venueName}, ${WEDDING.ceremony.city}.`,
    location: `${WEDDING.ceremony.venueName}, ${WEDDING.ceremony.venueAddress}`,
    startIsoLocal: "20270214T160000",
    endIsoLocal: "20270214T233000"
  };

  const clipRightPct = Math.round(peel * 100);
  const pad = (n: number) => String(n).padStart(2, "0");
  const isRevealed = peel >= 0.9;

  return (
    <section
      id="patrika"
      className="paper-grain relative scroll-mt-16 overflow-hidden px-4 py-16 sm:px-8 md:py-24"
    >
      <EthnicJaaliBackdrop variant="light" opacity={0.11} />
      <EthnicEdgeBorders variant="light" />
      <WatermarkMandala className="absolute -left-28 top-10 h-80 w-80" opacity={0.12} />
      <WatermarkMandala className="absolute -right-28 bottom-8 h-80 w-80" opacity={0.12} />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 110, damping: 20 }}
          className="text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
            Chapter I · Shubh Patrika
          </span>
          <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-sindoor md:text-5xl">
            Unseal the Auspicious Date
          </h2>
          <OrnamentalRule className="my-3" />
          <p className="mx-auto max-w-lg font-editorial text-lg italic text-ink/75">
            Swipe across the wax-sealed kagzi leaf or tap below to reveal the wedding muhurat and live countdown.
          </p>
        </motion.div>

        {/* Desktop Open-Card Spread / Mobile Centered Stack */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Invocation Card (Does not spoil the date before reveal!) */}
          <div className="heirloom-card relative hidden rounded-2xl bg-gradient-to-br from-[#FFF9ED] via-[#F7E8CF] to-[#EED5B0] p-8 text-center lg:col-span-5 lg:flex lg:min-h-[395px] lg:flex-col lg:items-center lg:justify-center">
            <CornerFiligree />
            <span className="font-devanagari text-sm font-medium text-sindoor">
              ॥ मंगलम् भगवान विष्णुः ॥
            </span>
            <p className="mt-4 font-editorial text-2xl font-medium italic leading-relaxed text-sindoor">
              &ldquo;With the blessings of our ancestors, our families joyfully invite you to join us in Udaipur for our Shubh Vivah.&rdquo;
            </p>
            <OrnamentalRule className="my-5" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              {isRevealed ? "12 – 14 February 2027" : "Peel the Patrika to Reveal"}
            </p>
            <p className="mt-1 font-editorial text-base italic text-ink/75">
              {WEDDING.ceremony.venueName} · {WEDDING.ceremony.city}
            </p>
          </div>

          {/* Interactive Dual-Layer Patrika Peel Card */}
          <div
            ref={cardRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative mx-auto h-[380px] w-full max-w-xl select-none overflow-hidden rounded-2xl border border-gold/70 shadow-[0_26px_65px_rgba(62,8,19,0.22)] touch-pan-y sm:h-[395px] lg:col-span-7"
          >
            {/* Underlying Revealed Royal Maroon Card with Date + Live Countdown */}
            <div className="velvet-grain absolute inset-0 flex flex-col items-center justify-center px-5 py-6 text-parchment sm:px-8">
              <CornerFiligree color="#F4DC9A" />
              <GoldLotusCrest className="mb-1.5 h-9 w-9" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
                Shubh Vivah Muhurat
              </span>
              <h3 className="mt-1 font-editorial text-3xl font-semibold tracking-wide text-gold-light sm:text-4xl">
                {WEDDING.ceremony.dateDisplay}
              </h3>
              <p className="mt-1 font-editorial text-base italic text-parchment/90 sm:text-lg">
                {WEDDING.ceremony.muhuratDisplay}
              </p>

              {/* Live Countdown Revealed Inside the Patrika! */}
              <div className="mt-4 grid w-full max-w-sm grid-cols-4 gap-2 sm:gap-3">
                {[
                  { label: "Days", val: pad(countdown.days) },
                  { label: "Hours", val: pad(countdown.hours) },
                  { label: "Mins", val: pad(countdown.minutes) },
                  { label: "Secs", val: pad(countdown.seconds) }
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center rounded-xl border border-gold/40 bg-sindoor-deep/75 px-1.5 py-2 shadow-inner"
                  >
                    <span className="font-editorial text-xl font-bold tabular-nums leading-none text-gold-light sm:text-2xl">
                      {unit.val}
                    </span>
                    <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-parchment/75 sm:text-[9px]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={buildGoogleCalendarUrl(calPayload)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-metallic px-5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-sindoor-deep shadow-md transition hover:brightness-105"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>Google Calendar</span>
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(calPayload, "aarav-meera-wedding.ics")}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-sindoor-deep/75 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light transition hover:bg-sindoor"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Apple / .ICS</span>
                </button>
              </div>
            </div>

            {/* Top Peelable Kagzi Parchment Overlay Sheet */}
            <div
              style={{
                clipPath: `inset(0 0 0 ${clipRightPct}%)`,
                transition: dragging ? "none" : "clip-path 0.85s cubic-bezier(0.22, 1, 0.36, 1)"
              }}
              className="paper-grain heirloom-card absolute inset-0 flex cursor-grab flex-col items-center justify-center px-6 text-center active:cursor-grabbing"
            >
              <CornerFiligree />
              {WEDDING.media.waxSealPng && (
                <img
                  src={WEDDING.media.waxSealPng}
                  alt="Crimson lotus wax seal"
                  className="mb-3 h-16 w-16 object-contain drop-shadow-md"
                />
              )}
              <p className="font-devanagari text-sm font-medium text-sindoor">
                ॥ शुभ लग्न पत्रिका ॥
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-sindoor">
                {WEDDING.couple.initials}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
                <Hand className="h-4 w-4 animate-pulse text-gold-deep" />
                <span>Drag Right to Unseal</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  snapReveal(1);
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-sindoor px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light shadow-lg transition hover:bg-sindoor-deep"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Reveal Date &amp; Countdown</span>
              </button>
            </div>

            {/* 3D Rolled Paper Spine & Dynamic Cast Shadow */}
            {peel > 0.01 && peel < 0.99 && (
              <div
                aria-hidden="true"
                style={{
                  left: `${clipRightPct}%`,
                  transition: dragging ? "none" : "left 0.85s cubic-bezier(0.22, 1, 0.36, 1)"
                }}
                className="pointer-events-none absolute inset-y-0 w-9 -translate-x-1/2 bg-gradient-to-r from-black/45 via-[#FAF2E4] to-amber-950/35 shadow-[0_0_24px_rgba(0,0,0,0.45)]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
