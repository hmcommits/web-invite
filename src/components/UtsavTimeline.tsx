import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { WEDDING } from "../data/wedding";
import { buildGoogleCalendarUrl } from "../utils/calendar";
import {
  CornerFiligree,
  EthnicEdgeBorders,
  EthnicJaaliBackdrop,
  GlowingDiyaMarker,
  LotusMedallionRing,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

const CEREMONY_THEMES: Record<
  string,
  {
    dayTag: string;
    accent: string;
    headerGrad: string;
    pillBg: string;
    pillText: string;
  }
> = {
  haldi: {
    dayTag: "Day 1 · Morning",
    accent: "#D97706",
    headerGrad: "linear-gradient(180deg, rgba(245, 158, 11, 0.22) 0%, rgba(255, 251, 242, 0.96) 52%, #FFF9EE 100%)",
    pillBg: "bg-amber-700 text-amber-50",
    pillText: "text-amber-900"
  },
  mehendi: {
    dayTag: "Day 1 · Afternoon",
    accent: "#174334",
    headerGrad: "linear-gradient(180deg, rgba(23, 67, 52, 0.16) 0%, rgba(255, 251, 242, 0.96) 52%, #FFF9EE 100%)",
    pillBg: "bg-[#174334] text-emerald-50",
    pillText: "text-[#174334]"
  },
  sangeet: {
    dayTag: "Day 2 · Evening",
    accent: "#5B1B3E",
    headerGrad: "linear-gradient(180deg, rgba(91, 27, 62, 0.16) 0%, rgba(255, 251, 242, 0.96) 52%, #FFF9EE 100%)",
    pillBg: "bg-[#5B1B3E] text-rose-50",
    pillText: "text-[#5B1B3E]"
  },
  baraat: {
    dayTag: "Day 3 · Afternoon",
    accent: "#9F1239",
    headerGrad: "linear-gradient(180deg, rgba(159, 18, 57, 0.16) 0%, rgba(255, 251, 242, 0.96) 52%, #FFF9EE 100%)",
    pillBg: "bg-rose-800 text-rose-50",
    pillText: "text-rose-900"
  },
  pheras: {
    dayTag: "Day 3 · Sunset",
    accent: "#9A3412",
    headerGrad: "linear-gradient(180deg, rgba(180, 83, 9, 0.2) 0%, rgba(255, 251, 242, 0.96) 52%, #FFF9EE 100%)",
    pillBg: "bg-sindoor text-gold-light",
    pillText: "text-sindoor"
  },
  reception: {
    dayTag: "Day 3 · Night",
    accent: "#4A0B18",
    headerGrad: "linear-gradient(180deg, rgba(74, 11, 24, 0.16) 0%, rgba(255, 251, 242, 0.96) 52%, #FFF9EE 100%)",
    pillBg: "bg-[#4A0B18] text-gold-light",
    pillText: "text-[#4A0B18]"
  }
};

export const UtsavTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 55%", "end 70%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001
  });

  const diyaTop = useTransform(smoothProgress, [0, 1], ["0%", "96%"]);

  return (
    <section
      id="events"
      className="paper-grain-warm relative scroll-mt-16 overflow-hidden border-t border-gold/35 px-4 py-20 sm:px-8 md:py-24"
    >
      <EthnicJaaliBackdrop variant="light" opacity={0.12} />
      <EthnicEdgeBorders variant="light" />
      <WatermarkMandala className="absolute -right-32 top-24 h-96 w-96" opacity={0.12} />
      <WatermarkMandala className="absolute -left-32 bottom-28 h-96 w-96" opacity={0.12} />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 110, damping: 20 }}
          className="text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
            Chapter IV · Utsav Itinerary
          </span>
          <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-sindoor md:text-5xl">
            Three Days of Celebrations
          </h2>
          <OrnamentalRule className="my-3" />
          <p className="mx-auto max-w-lg font-editorial text-lg italic text-ink/75">
            Follow the sacred diya through every ceremony from sunlit Haldi to twilight Pheras.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative mt-14 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-2 w-[2px] bg-gold/25 md:left-1/2 md:-translate-x-1/2"
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="absolute bottom-4 left-4 top-2 w-[2px] bg-gradient-to-b from-gold-deep via-gold-mid to-amber-500 shadow-[0_0_8px_rgba(215,180,99,0.65)] md:left-1/2 md:-translate-x-1/2"
          />

          <motion.div
            style={{ top: diyaTop }}
            className="pointer-events-none absolute left-4 z-30 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
          >
            <GlowingDiyaMarker active />
          </motion.div>

          <div className="space-y-16 md:space-y-20">
            {WEDDING.events.map((ev, index) => {
              const isLeft = index % 2 === 0;
              const isActive = index === activeIndex;
              const theme = CEREMONY_THEMES[ev.id] || CEREMONY_THEMES.pheras;
              const calUrl = buildGoogleCalendarUrl({
                title: `${ev.title} — ${WEDDING.couple.groomFirst} & ${WEDDING.couple.brideFirst}`,
                details: `${ev.description}\nAttire: ${ev.attire}`,
                location: `${ev.venue}, ${WEDDING.ceremony.venueName}, ${WEDDING.ceremony.city}`,
                startIsoLocal: ev.startIso,
                endIsoLocal: ev.endIso
              });

              return (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  onViewportEnter={() => setActiveIndex(index)}
                  transition={{ type: "spring", stiffness: 110, damping: 20, delay: 0.04 }}
                  className="relative flex flex-col items-center pl-10 md:grid md:grid-cols-2 md:items-center md:gap-14 md:pl-0"
                >
                  {/* Node Dot on Rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-4 top-20 z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 transition-all duration-300 md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
                      isActive
                        ? "scale-125 border-sindoor bg-gold-light shadow-[0_0_14px_rgba(201,162,77,0.95)]"
                        : "border-gold-deep bg-parchment"
                    }`}
                  />

                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-20 h-px w-6 border-t border-dashed border-gold/65 md:hidden"
                  />

                  {/* Jeweled Sunburst Medallion */}
                  <div
                    className={`relative z-20 -mb-16 flex justify-center md:mb-0 ${
                      isLeft
                        ? "md:order-2 md:justify-start"
                        : "md:order-1 md:justify-end"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className="relative flex items-center justify-center"
                    >
                      <LotusMedallionRing accentHex={theme.accent} />
                      <div
                        style={{ borderColor: theme.accent }}
                        className="relative h-32 w-32 overflow-hidden rounded-full border-2 bg-parchment p-2 shadow-[0_14px_38px_rgba(62,8,19,0.18)] ring-4 ring-[#F6EAD5] sm:h-36 sm:w-36 md:h-44 md:w-44"
                      >
                        <div className="h-full w-full overflow-hidden rounded-full border border-gold/40 bg-parchment">
                          <img
                            src={ev.illustration}
                            alt={ev.title}
                            loading="lazy"
                            className="h-full w-full rounded-full object-cover mix-blend-multiply"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Richly Styled Jewel-Accented Ceremony Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22 }}
                    style={{ background: theme.headerGrad }}
                    className={`heirloom-card relative z-10 w-full overflow-hidden rounded-2xl px-6 pb-7 pt-20 text-center transition-shadow duration-300 md:p-7 ${
                      isActive ? "shadow-[0_22px_52px_rgba(62,8,19,0.18)]" : ""
                    } ${isLeft ? "md:order-1 md:text-right" : "md:order-2 md:text-left"}`}
                  >
                    <CornerFiligree color={theme.accent} />

                    {/* Day & Time Pill + Devanagari Sub */}
                    <div
                      className={`flex flex-wrap items-center justify-center gap-2.5 ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <span
                        className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] shadow-sm ${theme.pillBg}`}
                      >
                        {theme.dayTag}
                      </span>
                      <span className={`font-devanagari text-xs font-semibold ${theme.pillText}`}>
                        {ev.sanskritSub}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-editorial text-3xl font-semibold tracking-tight text-sindoor sm:text-[34px]">
                      {ev.title}
                    </h3>

                    {/* Structured Inset Sandstone Meta Strip */}
                    <div
                      className={`mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 rounded-xl border border-gold/30 bg-[#FFF9ED]/85 px-3.5 py-2 text-xs font-medium text-ink/85 shadow-inner ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-gold-deep" />
                        {ev.dateLabel} · {ev.timeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-gold-deep" />
                        {ev.venue}
                      </span>
                    </div>

                    <p className="mt-3.5 font-editorial text-lg leading-relaxed text-ink/85">
                      {ev.description}
                    </p>

                    <div
                      className={`mt-5 flex flex-wrap items-center justify-center gap-3 ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-[#FFFDF8] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sindoor shadow-sm">
                        <span
                          style={{ backgroundColor: theme.accent }}
                          className="h-2 w-2 rounded-full"
                        />
                        {ev.attire}
                      </span>
                      <a
                        href={calUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sindoor-deep shadow-sm transition hover:brightness-105"
                      >
                        <CalendarPlus className="h-3 w-3" />
                        <span>Save</span>
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
