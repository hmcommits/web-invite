import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { WEDDING } from "../data/wedding";

export interface AudioHandle {
  playGateSequence: () => void;
  toggleMute: () => void;
}

interface AudioControllerProps {
  gateSfxUrl: string;
  ambientUrl: string;
  visible: boolean;
}

const LINKS = [
  { href: "#events", label: "Events" },
  { href: "#dress-code", label: "Attire" },
  { href: "#venue", label: "Venue" },
  { href: "#gallery", label: "Moments" },
  { href: "#rsvp", label: "RSVP" }
];

export const AudioController = React.forwardRef<AudioHandle, AudioControllerProps>(
  ({ gateSfxUrl, ambientUrl, visible }, ref) => {
    const sfxRef = useRef<HTMLAudioElement | null>(null);
    const bgmRef = useRef<HTMLAudioElement | null>(null);
    const fadeTimerRef = useRef<number | null>(null);
    const [muted, setMuted] = useState(false);
    const [started, setStarted] = useState(false);
    const [scrolledPastHero, setScrolledPastHero] = useState(false);

    useEffect(() => {
      const onScroll = () => {
        setScrolledPastHero(window.scrollY > Math.min(360, window.innerHeight * 0.55));
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
      const sfx = new Audio(gateSfxUrl);
      sfx.preload = "auto";
      sfx.volume = 0.85;

      const bgm = new Audio(ambientUrl);
      bgm.loop = true;
      bgm.preload = "auto";
      bgm.volume = 0;

      sfxRef.current = sfx;
      bgmRef.current = bgm;

      const onVisibility = () => {
        if (!started) return;
        if (document.hidden) {
          bgm.pause();
          sfx.pause();
        } else if (!muted) {
          bgm.play().catch(() => {});
        }
      };

      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        document.removeEventListener("visibilitychange", onVisibility);
        if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
        sfx.pause();
        bgm.pause();
      };
    }, [ambientUrl, gateSfxUrl, muted, started]);

    const rampAmbientVolume = (target: number) => {
      const bgm = bgmRef.current;
      if (!bgm) return;
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
      const steps = 24;
      const stepDelta = (target - bgm.volume) / steps;
      let count = 0;
      fadeTimerRef.current = window.setInterval(() => {
        count += 1;
        if (!bgmRef.current) return;
        const next = Math.max(0, Math.min(1, bgmRef.current.volume + stepDelta));
        bgmRef.current.volume = next;
        if (count >= steps && fadeTimerRef.current) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
      }, 90);
    };

    const playGateSequence = () => {
      setStarted(true);
      if (muted) return;
      sfxRef.current?.play().catch(() => {});
      window.setTimeout(() => {
        const bgm = bgmRef.current;
        if (!bgm || muted) return;
        bgm.volume = 0.02;
        bgm.play().then(() => rampAmbientVolume(0.45)).catch(() => {});
      }, 2400);
    };

    const toggleMute = () => {
      const nextMuted = !muted;
      setMuted(nextMuted);
      if (sfxRef.current) sfxRef.current.muted = nextMuted;
      if (bgmRef.current) {
        bgmRef.current.muted = nextMuted;
        if (!nextMuted && started) {
          bgmRef.current.play().catch(() => {});
          if (bgmRef.current.volume < 0.2) rampAmbientVolume(0.45);
        }
      }
    };

    useImperativeHandle(ref, () => ({ playGateSequence, toggleMute }));

    if (!visible) return null;

    return (
      <>
        {/* Discreet corner audio icon only while resting at Hero */}
        {!scrolledPastHero && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute celebration music" : "Mute celebration music"}
            className="fixed right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-sindoor-deep/75 text-gold-light shadow-lg backdrop-blur-md transition hover:border-gold-light hover:bg-sindoor"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4 animate-pulse" />
            )}
          </button>
        )}

        {/* Unified Heirloom Header Bar revealed cleanly on scroll */}
        <header
          className={`fixed inset-x-0 top-0 z-30 border-b border-gold/30 bg-sindoor-deep/90 backdrop-blur-md transition-all duration-300 ${
            scrolledPastHero
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0 pointer-events-none"
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
            <a
              href="#hero"
              className="font-display text-sm font-bold tracking-widest text-gold-light"
            >
              {WEDDING.couple.initials}
            </a>

            <nav
              aria-label="Invitation sections"
              className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-parchment/90 sm:gap-5 sm:text-[11px]"
            >
              {LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-gold-light"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute celebration music" : "Mute celebration music"}
              className="flex items-center gap-1.5 rounded-full border border-gold/45 bg-sindoor/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light transition hover:border-gold-light"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 animate-pulse" />
              )}
              <span className="hidden md:inline">{muted ? "Muted" : "Sangeet"}</span>
            </button>
          </div>
        </header>
      </>
    );
  }
);

AudioController.displayName = "AudioController";
