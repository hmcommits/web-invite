import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { WEDDING } from "../data/wedding";
import {
  CornerFiligree,
  DeckledDivider,
  EthnicJaaliBackdrop,
  GoldLotusCrest,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

export const DressCodeStage: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedSwatch, setSelectedSwatch] = useState(0);

  const slides = WEDDING.dressCode;
  const current = slides[activeIdx];

  const go = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + slides.length) % slides.length);
    setSelectedSwatch(0);
  };

  return (
    <>
      <DeckledDivider fill="#430916" className="-mb-px bg-[#ead0a7]" />
      <section
        id="dress-code"
        className="velvet-grain relative scroll-mt-16 overflow-hidden px-4 pb-16 pt-20 text-parchment sm:px-8 md:py-24"
      >
        <EthnicJaaliBackdrop variant="dark" opacity={0.11} />
        <WatermarkMandala
          variant="dark"
          className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2"
          opacity={0.09}
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 110, damping: 20 }}
            className="text-center"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Chapter V · Vasundhara Couture
            </span>
            <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-parchment md:text-5xl">
              Dress Code &amp; Palette
            </h2>
            <OrnamentalRule light className="my-3" />
            <p className="mx-auto max-w-lg font-editorial text-lg italic text-parchment/80">
              Curated silhouettes, woven heirloom textiles, and palette inspiration for each celebration.
            </p>
          </motion.div>

          {/* Ceremony Tabs with Sliding Metallic Pill */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {slides.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setSelectedSwatch(0);
                  }}
                  className={`relative rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "border-gold-light text-sindoor-deep"
                      : "border-gold/35 bg-sindoor-deep/60 text-parchment/80 hover:border-gold/70"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dress-tab-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="bg-gold-metallic absolute inset-0 rounded-full shadow-md"
                    />
                  )}
                  <span className="relative z-10">{s.eventTitle}</span>
                </button>
              );
            })}
          </div>

          {/* 3D Depth Woven Brocade Swatch Carousel */}
          <div className="relative mt-10 flex items-center justify-center">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous dress code"
              className="z-20 mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-sindoor-deep/80 text-gold-light transition hover:bg-sindoor md:mr-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative flex h-[350px] w-full max-w-3xl items-center justify-center sm:h-[390px]">
              {slides.map((slide, idx) => {
                const offset = (idx - activeIdx + slides.length) % slides.length;
                const rel = offset > slides.length / 2 ? offset - slides.length : offset;
                const isCenter = rel === 0;
                const isAdjacent = Math.abs(rel) === 1;

                if (!isCenter && !isAdjacent) return null;

                const primarySwatch = slide.swatches[0]?.hex || "#5D101E";
                const secondarySwatch = slide.swatches[2]?.hex || "#C9A24D";

                return (
                  <motion.div
                    key={slide.id}
                    onClick={() => {
                      if (!isCenter) {
                        setActiveIdx(idx);
                        setSelectedSwatch(0);
                      }
                    }}
                    initial={false}
                    animate={{
                      x: `${rel * 58}%`,
                      scale: isCenter ? 1 : 0.78,
                      opacity: isCenter ? 1 : 0.55
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 26 }}
                    style={{
                      zIndex: isCenter ? 15 : 5,
                      filter: isCenter ? "none" : "blur(3px) brightness(0.65)"
                    }}
                    className={`absolute flex h-full w-64 sm:w-80 flex-col justify-between overflow-hidden rounded-[26px] border-2 border-gold/65 bg-parchment p-3 shadow-[0_24px_65px_rgba(0,0,0,0.45)] ${
                      isCenter ? "" : "cursor-pointer"
                    }`}
                  >
                    <div
                      style={{
                        background: `radial-gradient(circle at 30% 25%, ${secondarySwatch}44, transparent 58%), linear-gradient(155deg, ${primarySwatch} 0%, #240910 100%)`
                      }}
                      className="jharokha-mask relative flex flex-1 flex-col items-center justify-center overflow-hidden border border-gold/55 p-5 text-center text-parchment"
                    >
                      <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                      >
                        <defs>
                          <pattern
                            id={`zari-${slide.id}`}
                            width="28"
                            height="28"
                            patternUnits="userSpaceOnUse"
                          >
                            <path
                              d="M14 2 L26 14 L14 26 L2 14 Z"
                              fill="none"
                              stroke="#F4DC9A"
                              strokeWidth="0.7"
                            />
                            <circle cx="14" cy="14" r="1.4" fill="#F4DC9A" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill={`url(#zari-${slide.id})`} />
                      </svg>

                      <CornerFiligree color="#F4DC9A" />
                      <GoldLotusCrest className="relative z-10 h-14 w-14" />

                      <span className="relative z-10 mt-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                        Textile &amp; Palette
                      </span>
                      <h4 className="relative z-10 mt-1 font-editorial text-2xl font-semibold text-parchment sm:text-3xl">
                        {slide.eventTitle}
                      </h4>
                      <p className="relative z-10 mt-1.5 max-w-[200px] font-editorial text-sm italic text-parchment/85">
                        {slide.fabricNote}
                      </p>

                      <div className="relative z-10 mt-5 flex items-center gap-2">
                        {slide.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            style={{ backgroundColor: sw.hex }}
                            className="h-5 w-5 rounded-full border border-gold-light/75 shadow-sm"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="pt-2.5 pb-1 text-center">
                      <span className="font-editorial text-base font-semibold italic text-sindoor">
                        {slide.subtitle}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next dress code"
              className="z-20 ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-sindoor-deep/80 text-gold-light transition hover:bg-sindoor md:ml-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Swatches + Styling Guidance */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-8 max-w-2xl rounded-2xl border border-gold/35 bg-sindoor-deep/75 p-6 text-center backdrop-blur-sm"
            >
              <h3 className="font-editorial text-3xl font-semibold text-gold-light">
                {current.eventTitle} — {current.subtitle}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-parchment/70">
                {current.fabricNote}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                {current.swatches.map((sw, sIdx) => {
                  const active = selectedSwatch === sIdx;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setSelectedSwatch(sIdx)}
                      className="group relative flex flex-col items-center gap-1.5 focus:outline-none"
                    >
                      <span className="relative flex h-10 w-10 items-center justify-center">
                        {active && (
                          <motion.span
                            layoutId="active-swatch-ring"
                            transition={{ type: "spring", stiffness: 320, damping: 25 }}
                            className="absolute inset-0 rounded-full border-2 border-gold-light"
                          />
                        )}
                        <span
                          style={{ backgroundColor: sw.hex }}
                          className="h-8 w-8 rounded-full border border-parchment/55 shadow-md transition-transform group-hover:scale-105"
                        />
                      </span>
                      <span
                        className={`text-[10px] tracking-wider ${
                          active ? "font-semibold text-gold-light" : "text-parchment/70"
                        }`}
                      >
                        {sw.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-gold/20 pt-5 text-left sm:grid-cols-2">
                <div className="rounded-xl bg-sindoor/50 px-4 py-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-mid">
                    For Gentlemen
                  </span>
                  <p className="mt-1 font-editorial text-base text-parchment/90">{current.menTip}</p>
                </div>
                <div className="rounded-xl bg-sindoor/50 px-4 py-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-mid">
                    For Ladies
                  </span>
                  <p className="mt-1 font-editorial text-base text-parchment/90">{current.womenTip}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <DeckledDivider fill="#fcf4e6" className="-mt-px bg-[#23030a]" />
    </>
  );
};
