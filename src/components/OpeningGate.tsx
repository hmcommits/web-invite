import React, { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { ParticleCanvas } from "./ParticleCanvas";
import { WEDDING } from "../data/wedding";

interface OpeningGateProps {
  guestName: string;
  onUnlockStart: () => void;
  onOpened: () => void;
}

export const OpeningGate: React.FC<OpeningGateProps> = ({
  guestName,
  onUnlockStart,
  onOpened
}) => {
  const [isPortrait, setIsPortrait] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerHeight > window.innerWidth : false
  );
  const [phase, setPhase] = useState<"locked" | "opening" | "fading" | "done">("locked");
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const doneCalledRef = useRef(false);

  useEffect(() => {
    const updateOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };
    updateOrientation();
    window.addEventListener("resize", updateOrientation);
    return () => window.removeEventListener("resize", updateOrientation);
  }, []);

  const finishOpening = () => {
    if (doneCalledRef.current) return;
    doneCalledRef.current = true;
    setPhase("fading");
    window.setTimeout(() => {
      setPhase("done");
      onOpened();
    }, 650);
  };

  const handleOpen = () => {
    if (phase !== "locked") return;
    setPhase("opening");
    onUnlockStart();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      finishOpening();
      return;
    }

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {
        window.setTimeout(finishOpening, 1200);
      });
    } else {
      window.setTimeout(finishOpening, 1200);
    }

    // Hard safety timeout so guests are never stuck even on strict network conditions
    window.setTimeout(finishOpening, 5200);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || phase !== "opening") return;
    if (vid.duration && vid.currentTime >= Math.min(vid.duration - 0.55, 4.4)) {
      finishOpening();
    }
  };

  if (phase === "done") return null;

  const posterUrl = isPortrait ? WEDDING.media.gateMobilePoster : WEDDING.media.gateDesktopPoster;
  const videoUrl = isPortrait ? WEDDING.media.gateMobileVideo : WEDDING.media.gateDesktopVideo;

  return (
    <div
      className={`fixed inset-0 z-40 overflow-hidden bg-sindoor-deep transition-opacity duration-700 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="dialog"
      aria-label="Wedding Invitation Entrance"
    >
      {/* Crisp t=0 Keyframe Poster underneath until video paints */}
      <img
        src={posterUrl}
        alt="Carved Rajasthani Haveli entrance doors"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Edited AI Video Layer (muted for 100% iOS/Android autoplay compliance) */}
      <video
        ref={videoRef}
        key={videoUrl}
        src={videoUrl}
        poster={posterUrl}
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={finishOpening}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
          phase === "opening" && videoReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Warm atmospheric gold ember dust */}
      <ParticleCanvas mode="embers" density={24} className="z-10" />

      {/* Vignette for clean text contrast */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-sindoor-deep/65 via-transparent to-sindoor-deep/85 transition-opacity duration-500 ${
          phase !== "locked" ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Interactive Overlay Prompt before Tap */}
      <div
        className={`relative z-20 flex h-full flex-col items-center justify-between px-6 py-8 md:py-10 text-center transition-all duration-500 ${
          phase !== "locked" ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
        }`}
      >
        {/* Top Sacred Invocation + Personal Guest Plaque */}
        <div className="mt-2 flex flex-col items-center gap-2 rounded-full border border-gold/40 bg-sindoor-deep/75 px-6 py-2.5 backdrop-blur-md shadow-xl">
          <span className="font-devanagari text-xs md:text-sm tracking-[0.16em] text-gold-light">
            {WEDDING.ceremony.invocation}
          </span>
          {guestName ? (
            <p className="font-serif text-base md:text-lg italic text-parchment">
              Warmly Inviting <span className="font-semibold text-gold-light">{guestName}</span>
            </p>
          ) : (
            <p className="font-serif text-sm md:text-base tracking-widest uppercase text-parchment/90">
              {WEDDING.couple.groomFirst} &amp; {WEDDING.couple.brideFirst}
            </p>
          )}
        </div>

        {/* Center Medallion Interactive Pulse Target */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open Royal Haveli Doors"
          className="group relative flex h-32 w-32 md:h-36 md:w-36 items-center justify-center rounded-full focus:outline-none"
        >
          <span className="animate-mandala-pulse absolute inset-0 rounded-full border border-gold-light/70 bg-amber-300/10" />
          <span className="absolute inset-3 rounded-full border border-gold/40 transition-transform duration-500 group-hover:scale-110" />
          <span className="sr-only">Tap seal to enter</span>
        </button>

        {/* Bottom CTA Button */}
        <div className="mb-3 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleOpen}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold/80 bg-sindoor-deep/90 px-8 py-3.5 text-xs md:text-sm font-semibold uppercase tracking-[0.22em] text-gold-light shadow-[0_0_30px_rgba(201,162,77,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-gold-light hover:bg-sindoor"
          >
            <Sparkles className="h-4 w-4 text-gold-light transition-transform duration-500 group-hover:rotate-45" />
            <span>Tap to Enter Celebration</span>
          </button>
          <span className="text-[11px] uppercase tracking-[0.25em] text-parchment/80">
            Royal Shubh Vivah · {WEDDING.ceremony.city}
          </span>
        </div>
      </div>

      {/* Subtle Skip link once video starts playing */}
      {phase === "opening" && (
        <button
          type="button"
          onClick={finishOpening}
          className="fixed bottom-5 right-5 z-30 rounded-full border border-gold/40 bg-sindoor-deep/75 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-parchment/85 backdrop-blur-md hover:border-gold-light"
        >
          Skip Intro
        </button>
      )}
    </div>
  );
};
