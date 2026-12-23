import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Minus, Plus, Send } from "lucide-react";
import { WEDDING } from "../data/wedding";
import {
  CornerFiligree,
  DeckledDivider,
  EthnicJaaliBackdrop,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

gsap.registerPlugin(ScrollTrigger);

interface EnvelopeRsvpProps {
  defaultGuestName: string;
  defaultGuests: number;
}

interface StoredRsvp {
  name: string;
  attending: "accept" | "decline";
  guests: number;
  events: string[];
  wishes: string;
  submittedAt: string;
}

export const EnvelopeRsvp: React.FC<EnvelopeRsvpProps> = ({
  defaultGuestName,
  defaultGuests
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLFormElement | null>(null);

  const [name, setName] = useState(defaultGuestName);
  const [attending, setAttending] = useState<"accept" | "decline">("accept");
  const [guests, setGuests] = useState(defaultGuests);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    "haldi",
    "mehendi",
    "sangeet",
    "pheras"
  ]);
  const [wishes, setWishes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<StoredRsvp | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !wrapRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 60 },
        {
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 80%",
            end: "top 35%",
            scrub: 0.6
          }
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Please share your name or family name.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);

    const payload: StoredRsvp = {
      name: name.trim(),
      attending,
      guests: attending === "accept" ? guests : 0,
      events: attending === "accept" ? selectedEvents : [],
      wishes: wishes.trim(),
      submittedAt: new Date().toISOString()
    };

    try {
      if (WEDDING.rsvpEndpointUrl) {
        await fetch(WEDDING.rsvpEndpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }
      localStorage.setItem("wedding_invite_last_rsvp", JSON.stringify(payload));
      setSubmitted(payload);
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { y: 0.7 },
        colors: ["#D7B463", "#F4DC9A", "#9F1239", "#E58E26"]
      });
    } catch {
      setErrorMsg("Unable to send right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <DeckledDivider fill="#430916" className="-mb-px bg-[#ead0a7]" />
      <section
        id="rsvp"
        ref={wrapRef}
        className="velvet-grain relative scroll-mt-16 overflow-hidden px-4 pb-16 pt-20 text-parchment sm:px-8 md:py-24"
      >
        <EthnicJaaliBackdrop variant="dark" opacity={0.11} />
        <WatermarkMandala
          variant="dark"
          className="absolute -right-28 top-12 h-80 w-80"
          opacity={0.1}
        />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            Chapter VIII · Pratyuttar
          </span>
          <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-parchment md:text-5xl">
            Kindly Reply
          </h2>
          <OrnamentalRule light className="my-3" />
          <p className="mx-auto max-w-md font-editorial text-lg italic text-parchment/80">
            Please grace us with your confirmation by 10 January 2027 so we may welcome you warmly.
          </p>

          {/* 3-Layer Velvet Envelope Pocket Wrapper */}
          <div className="relative mx-auto mt-14 max-w-lg pb-12 pt-6">
            <div
              aria-hidden="true"
              className="absolute inset-x-3 bottom-0 top-12 z-10 rounded-b-3xl border border-gold/35 bg-[#2A040C] shadow-2xl"
            />

            <form
              ref={cardRef}
              onSubmit={handleSubmit}
              className="paper-grain heirloom-card relative z-20 mx-5 rounded-2xl px-6 pb-10 pt-10 text-left text-ink shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:mx-8 sm:px-8"
            >
              <CornerFiligree />
              {WEDDING.media.waxSealPng && (
                <img
                  src={WEDDING.media.waxSealPng}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 object-contain drop-shadow-md"
                />
              )}

              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sindoor text-gold-light">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-editorial text-3xl font-semibold text-sindoor">
                    Dhanyavaad, {submitted.name}
                  </h3>
                  <p className="mt-2 font-editorial text-lg italic text-ink/80">
                    {submitted.attending === "accept"
                      ? `We are overjoyed to host ${submitted.guests} guest${
                          submitted.guests > 1 ? "s" : ""
                        } in Udaipur!`
                      : "We will miss your presence and deeply cherish your warm blessings."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-sindoor underline underline-offset-4"
                  >
                    Edit Response
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-[10px] font-bold uppercase tracking-[0.22em] text-sindoor/80"
                    >
                      Guest / Family Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikram & Priya Sharma"
                      className="mt-1.5 w-full rounded-xl border border-gold/50 bg-[#FFFDF8] px-4 py-2.5 font-editorial text-lg text-ink placeholder:text-ink/40 focus:border-sindoor focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "accept" as const, label: "Joyfully Accept" },
                      { id: "decline" as const, label: "Regretfully Decline" }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAttending(opt.id)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                          attending === opt.id
                            ? "border-sindoor bg-sindoor text-gold-light shadow"
                            : "border-gold/45 bg-parchment-warm/60 text-sindoor/80 hover:border-sindoor/50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {attending === "accept" && (
                    <>
                      <div className="flex items-center justify-between rounded-xl border border-gold/40 bg-[#FFFDF8] px-4 py-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sindoor/85">
                          Number of Guests
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            aria-label="Decrease guests"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/55 text-sindoor hover:bg-sindoor hover:text-gold-light"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-editorial text-xl font-bold text-sindoor">
                            {guests}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(12, g + 1))}
                            aria-label="Increase guests"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/55 text-sindoor hover:bg-sindoor hover:text-gold-light"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-sindoor/80">
                          Ceremonies Attending
                        </span>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {WEDDING.events.map((ev) => {
                            const active = selectedEvents.includes(ev.id);
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => toggleEvent(ev.id)}
                                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                                  active
                                    ? "border-sindoor bg-sindoor text-gold-light"
                                    : "border-gold/45 bg-parchment-warm/50 text-ink/70"
                                }`}
                              >
                                {ev.title}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="rsvp-wishes"
                      className="block text-[10px] font-bold uppercase tracking-[0.22em] text-sindoor/80"
                    >
                      Warm Blessings / Arrival Note
                    </label>
                    <textarea
                      id="rsvp-wishes"
                      rows={2}
                      value={wishes}
                      onChange={(e) => setWishes(e.target.value)}
                      placeholder="Blessings for the couple or flight arrival note..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-gold/50 bg-[#FFFDF8] px-4 py-2.5 font-editorial text-lg text-ink placeholder:text-ink/40 focus:border-sindoor focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium text-red-700">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-sindoor py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-light shadow-lg transition hover:bg-sindoor-deep disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{submitting ? "Sending..." : "Confirm Attendance"}</span>
                  </button>
                </div>
              )}
            </form>

            {/* z-30: Foreground Velvet Pocket Lip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 bottom-0 z-30 h-20 overflow-hidden rounded-b-3xl border-x border-b border-gold/50"
            >
              <svg viewBox="0 0 500 90" preserveAspectRatio="none" className="h-full w-full">
                <path
                  d="M0,10 L250,62 L500,10 L500,90 L0,90 Z"
                  fill="#4A0B18"
                  stroke="#C9A24D"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
