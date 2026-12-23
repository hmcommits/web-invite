import { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AudioController, AudioHandle } from "./components/AudioController";
import { OpeningGate } from "./components/OpeningGate";
import { HeroCourtyard } from "./components/HeroCourtyard";
import { PatrikaPeel } from "./components/PatrikaPeel";
import { ParivarSection } from "./components/ParivarSection";
import { UtsavTimeline } from "./components/UtsavTimeline";
import { DressCodeStage } from "./components/DressCodeStage";
import { VenueConcierge } from "./components/VenueConcierge";
import { StoryGallery } from "./components/StoryGallery";
import { EnvelopeRsvp } from "./components/EnvelopeRsvp";
import { DhanyavaadFooter } from "./components/DhanyavaadFooter";
import { WEDDING } from "./data/wedding";
import { getGuestPersonalization } from "./utils/personalize";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [entered, setEntered] = useState(false);
  const [gateDismissed, setGateDismissed] = useState(false);
  const audioRef = useRef<AudioHandle | null>(null);
  const personalization = useMemo(() => getGuestPersonalization(), []);

  useEffect(() => {
    if (!gateDismissed) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }

    document.body.style.overflow = "";
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [gateDismissed]);

  return (
    <div className="relative min-h-screen bg-sindoor-deep text-ink">
      {/* Subtle Desktop Royal Patrika Outer Double-Gold Frame Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 z-20 hidden rounded-2xl border border-gold/20 lg:block"
      />

      <OpeningGate
        guestName={personalization.guestName}
        onUnlockStart={() => {
          setEntered(true);
          audioRef.current?.playGateSequence();
        }}
        onOpened={() => setGateDismissed(true)}
      />

      <AudioController
        ref={audioRef}
        gateSfxUrl={WEDDING.media.gateBellsAudio}
        ambientUrl={WEDDING.media.ambientMusicAudio}
        visible={entered}
      />

      <main>
        <HeroCourtyard entered={entered} guestName={personalization.guestName} />
        <PatrikaPeel />
        <ParivarSection />
        <UtsavTimeline />
        <DressCodeStage />
        <VenueConcierge />
        <StoryGallery />
        <EnvelopeRsvp
          defaultGuestName={personalization.guestName}
          defaultGuests={personalization.defaultGuests}
        />
      </main>

      <DhanyavaadFooter />
    </div>
  );
}

export default App;
