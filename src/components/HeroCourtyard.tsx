import React, { useEffect, useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { ParticleCanvas } from "./ParticleCanvas";
import { OrnamentalRule } from "./SvgMotifs";
import { WEDDING } from "../data/wedding";

interface HeroCourtyardProps {
  entered: boolean;
  guestName: string;
}

export const HeroCourtyard: React.FC<HeroCourtyardProps> = ({ entered, guestName }) => {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-sindoor-deep px-4 pb-6 pt-20 sm:pb-8 md:pt-14"
    >
      {/* Background Media Layer */}
      {isDesktop ? (
        <video
          src={WEDDING.media.heroDesktopLoop}
          poster={WEDDING.media.heroDesktopPoster}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[2600ms] ease-out ${
            entered ? "scale-[1.06]" : "scale-100"
          }`}
        />
      ) : (
        <img
          src={WEDDING.media.heroMobilePoster}
          alt="Sunlit Udaipur palace wedding courtyard"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[2600ms] ease-out ${
            entered ? "scale-[1.03]" : "scale-100"
          }`}
        />
      )}

      {/* Edge-less soft radial ivory sun-mist behind upper sky typography + gentle bottom scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_38%_24%_at_50%_34%,rgba(250,242,228,0.88)_0%,rgba(250,242,228,0.48)_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-sindoor-deep/85 via-sindoor-deep/35 to-transparent"
      />

      <ParticleCanvas mode="mixed" density={26} />

      {/* Top Open-Sky Typography (Centered cleanly inside the clear ivory sky below the torans) */}
      <div
        className={`relative z-10 mt-[15vh] flex max-w-2xl flex-col items-center text-center transition-all duration-1000 sm:mt-[12vh] md:mt-[11vh] ${
          entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <span className="font-devanagari text-[11px] font-semibold tracking-[0.2em] text-sindoor drop-shadow-[0_1px_6px_rgba(250,242,228,0.95)] md:text-sm">
          {WEDDING.ceremony.invocation}
        </span>

        <OrnamentalRule className="my-1.5" />

        {guestName && (
          <p className="font-editorial text-sm font-medium italic text-sindoor drop-shadow-[0_1px_8px_rgba(250,242,228,0.95)] md:text-base">
            With love for {guestName}
          </p>
        )}

        <h1 className="mt-1.5 font-display text-[32px] font-bold leading-[1.05] tracking-wide text-sindoor-deep drop-shadow-[0_2px_14px_rgba(250,242,228,0.98)] sm:text-5xl md:whitespace-nowrap md:text-[50px]">
          <span className="block sm:inline">{WEDDING.couple.groomFirst}</span>
          <span className="my-0.5 block font-script text-[28px] font-normal text-gold-deep sm:mx-3 sm:my-0 sm:inline-block sm:text-5xl">
            weds
          </span>
          <span className="block sm:inline">{WEDDING.couple.brideFirst}</span>
        </h1>

        <p className="mt-2 max-w-[240px] text-[9px] font-semibold uppercase tracking-[0.2em] text-sindoor/90 drop-shadow-[0_1px_8px_rgba(250,242,228,1)] sm:max-w-md sm:text-[11px]">
          {WEDDING.ceremony.tagline}
        </p>
      </div>

      {/* Unobstructed Middle Window: Lets the Lake Palace, Carved Doors & Marigold Torans Shine */}
      <div className="flex-1" aria-hidden="true" />

      {/* Bottom Marble Steps Sanctuary Welcome Dock (No Date Spoiler Before Patrika Peel) */}
      <div
        className={`relative z-10 flex w-full max-w-xl flex-col items-center gap-3.5 transition-all duration-1000 delay-200 ${
          entered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="w-full rounded-2xl border border-gold/45 bg-sindoor-deep/78 px-5 py-4 text-center shadow-[0_16px_44px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-8">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
            <MapPin className="h-3.5 w-3.5 text-gold-light" />
            <span>{WEDDING.ceremony.city}</span>
          </div>
          <h2 className="mt-1 font-editorial text-xl font-semibold tracking-wide text-parchment sm:text-2xl">
            {WEDDING.ceremony.venueName}
          </h2>
          <p className="mt-1 font-editorial text-sm italic text-parchment/80 sm:text-base">
            Three enchanted days of marigold, music &amp; seven sacred vows by Lake Pichola
          </p>
        </div>

        <a
          href="#patrika"
          className="inline-flex flex-col items-center gap-0.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-parchment/90 transition hover:text-gold-light"
        >
          <span>Scroll to Unseal the Date</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-gold-light" />
        </a>
      </div>
    </section>
  );
};
