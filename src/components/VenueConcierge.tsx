import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Plane, Sparkles, Train } from "lucide-react";
import { WEDDING } from "../data/wedding";
import {
  CornerFiligree,
  EthnicEdgeBorders,
  EthnicJaaliBackdrop,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

export const VenueConcierge: React.FC = () => {
  return (
    <section
      id="venue"
      className="paper-grain relative scroll-mt-16 overflow-hidden px-4 py-20 sm:px-8 md:py-24"
    >
      <EthnicJaaliBackdrop variant="light" opacity={0.1} />
      <EthnicEdgeBorders variant="light" />
      <WatermarkMandala className="absolute -left-24 bottom-12 h-72 w-72" opacity={0.1} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 110, damping: 20 }}
          className="text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
            Chapter VI · Yatra &amp; Venue
          </span>
          <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-sindoor md:text-5xl">
            The Royal Destination
          </h2>
          <OrnamentalRule className="my-3" />
          <p className="mx-auto max-w-xl font-editorial text-lg italic text-ink/75">
            {WEDDING.ceremony.venueName} · {WEDDING.ceremony.venueAddress}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 105, damping: 20 }}
            className="heirloom-card relative flex flex-col overflow-hidden rounded-3xl bg-parchment-warm/60 lg:col-span-7"
          >
            <div className="relative h-56 w-full overflow-hidden border-b border-gold/35 sm:h-64">
              <img
                src={WEDDING.media.venueIllustration}
                alt={WEDDING.ceremony.venueName}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sindoor-deep/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-parchment">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    Wedding Sanctuary
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
                    {WEDDING.ceremony.venueName}
                  </h3>
                </div>
                <a
                  href={WEDDING.ceremony.mapsDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold-metallic px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-sindoor-deep shadow transition hover:brightness-105"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Directions</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="relative h-64 w-full flex-1 bg-parchment-warm">
              <iframe
                title="Wedding Venue Map"
                src={WEDDING.ceremony.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] contrast-[1.03]"
              />
            </div>
          </motion.div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            {[
              { icon: Plane, data: WEDDING.travel.airport },
              { icon: Train, data: WEDDING.travel.rail },
              { icon: Sparkles, data: WEDDING.travel.hospitality }
            ].map(({ icon: Icon, data }, idx) => (
              <motion.div
                key={data.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 110, damping: 20, delay: idx * 0.08 }}
                className="heirloom-card relative flex flex-1 flex-col justify-center rounded-2xl bg-parchment/95 p-6 transition"
              >
                <CornerFiligree />
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-sindoor text-gold-light">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                      {data.title}
                    </span>
                    <h4 className="font-editorial text-xl font-semibold text-sindoor">
                      {data.detail}
                    </h4>
                  </div>
                </div>
                <p className="mt-3 font-editorial text-lg leading-relaxed text-ink/80">
                  {data.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
