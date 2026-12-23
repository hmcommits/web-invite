import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { WEDDING } from "../data/wedding";
import {
  EthnicEdgeBorders,
  EthnicJaaliBackdrop,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

export const StoryGallery: React.FC = () => {
  const photos = WEDDING.gallery;
  const [topIdx, setTopIdx] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const startXRef = useRef(0);

  const cycle = (delta: number) => {
    setTopIdx((prev) => (prev + delta + photos.length) % photos.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    setDragging(true);
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragX(e.clientX - startXRef.current);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (dragX < -65) {
      cycle(1);
    } else if (dragX > 65) {
      cycle(-1);
    }
    setDragX(0);
  };

  return (
    <section
      id="gallery"
      className="paper-grain-warm relative scroll-mt-16 overflow-hidden border-t border-gold/30 px-4 py-20 sm:px-8 md:py-24"
    >
      <EthnicJaaliBackdrop variant="light" opacity={0.11} />
      <EthnicEdgeBorders variant="light" />
      <WatermarkMandala className="absolute -left-24 top-10 h-72 w-72" opacity={0.11} />
      <WatermarkMandala className="absolute -right-24 bottom-10 h-72 w-72" opacity={0.11} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 110, damping: 20 }}
          className="text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
            Chapter VII · Yaadein
          </span>
          <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-sindoor md:text-5xl">
            Our Favourite Moments
          </h2>
          <OrnamentalRule className="my-3" />
          <p className="mx-auto max-w-md font-editorial text-lg italic text-ink/75">
            Flick the wax-sealed Polaroids on mobile or expand any memory in full view.
          </p>
        </motion.div>

        {/* Mobile Interactive Wax-Sealed Polaroid Stack (< lg) */}
        <div className="mt-10 flex flex-col items-center lg:hidden">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative h-[400px] w-72 select-none touch-pan-y sm:w-80"
          >
            {photos.map((photo, idx) => {
              const offset = (idx - topIdx + photos.length) % photos.length;
              const isTop = offset === 0;
              const tilt = offset === 0 ? dragX * 0.06 : offset === 1 ? 4 : offset === 2 ? -5 : 2;
              const tx = isTop ? dragX : offset * 4;
              const ty = offset * 8;

              return (
                <div
                  key={photo.id}
                  style={{
                    zIndex: photos.length - offset,
                    transform: `translate(${tx}px, ${ty}px) rotate(${tilt}deg) scale(${
                      1 - offset * 0.04
                    })`,
                    transition:
                      isTop && dragging ? "none" : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                    opacity: offset > 2 ? 0.4 : 1
                  }}
                  className="absolute inset-0 flex cursor-grab flex-col rounded-xl border border-gold/45 bg-[#FFFDF8] p-3.5 pb-5 shadow-[0_20px_45px_rgba(38,4,11,0.22)] active:cursor-grabbing"
                >
                  {WEDDING.media.waxSealPng && (
                    <img
                      src={WEDDING.media.waxSealPng}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-5 left-1/2 h-11 w-11 -translate-x-1/2 object-contain drop-shadow"
                    />
                  )}
                  <div className="relative h-64 w-full overflow-hidden rounded-lg bg-parchment-warm">
                    <img
                      src={photo.image}
                      alt={photo.caption}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx(idx);
                      }}
                      aria-label="Expand photograph"
                      className="absolute bottom-2.5 right-2.5 rounded-full bg-sindoor-deep/75 p-2 text-gold-light backdrop-blur-sm"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-3.5 font-editorial text-lg italic text-sindoor">
                    &ldquo;{photo.caption}&rdquo;
                  </p>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                    {photo.location} · {photo.date}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={() => cycle(-1)}
              aria-label="Previous memory"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sindoor/30 bg-parchment text-sindoor shadow-sm hover:bg-sindoor hover:text-gold-light"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-sindoor/75">
              0{topIdx + 1} / 0{photos.length}
            </span>
            <button
              type="button"
              onClick={() => cycle(1)}
              aria-label="Next memory"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-sindoor/30 bg-parchment text-sindoor shadow-sm hover:bg-sindoor hover:text-gold-light"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Fanned Editorial Deck (>= lg) */}
        <div className="mt-12 hidden grid-cols-4 gap-6 lg:grid">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8, rotate: 0 }}
              transition={{ type: "spring", stiffness: 130, damping: 18, delay: idx * 0.06 }}
              onClick={() => setLightboxIdx(idx)}
              className={`group relative flex flex-col rounded-2xl border border-gold/45 bg-[#FFFDF8] p-3.5 pb-5 text-left shadow-lg ${
                idx % 2 === 0 ? "-rotate-1" : "translate-y-3 rotate-1"
              }`}
            >
              {WEDDING.media.waxSealPng && (
                <img
                  src={WEDDING.media.waxSealPng}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 left-1/2 h-9 w-9 -translate-x-1/2 object-contain drop-shadow"
                />
              )}
              <div className="relative h-64 w-full overflow-hidden rounded-xl bg-parchment-warm">
                <img
                  src={photo.image}
                  alt={photo.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-2.5 right-2.5 rounded-full bg-sindoor-deep/75 p-2 text-gold-light opacity-0 transition group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-3.5 font-editorial text-lg italic leading-snug text-sindoor">
                &ldquo;{photo.caption}&rdquo;
              </p>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">
                {photo.location}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-sindoor-deep/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="relative max-w-2xl rounded-2xl border border-gold/50 bg-[#FFFDF8] p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photograph"
                className="absolute right-3 top-3 z-10 rounded-full bg-sindoor-deep/85 p-2 text-gold-light"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={photos[lightboxIdx].image}
                alt={photos[lightboxIdx].caption}
                className="max-h-[72vh] w-full rounded-xl object-contain"
              />
              <div className="mt-3 flex items-center justify-between px-1">
                <div>
                  <p className="font-editorial text-xl italic text-sindoor">
                    {photos[lightboxIdx].caption}
                  </p>
                  <span className="text-xs uppercase tracking-[0.18em] text-ink/60">
                    {photos[lightboxIdx].location} · {photos[lightboxIdx].date}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)
                    }
                    className="rounded-full border border-sindoor/30 p-2 text-sindoor hover:bg-sindoor hover:text-gold-light"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                    className="rounded-full border border-sindoor/30 p-2 text-sindoor hover:bg-sindoor hover:text-gold-light"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
