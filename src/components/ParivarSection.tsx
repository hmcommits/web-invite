import React from "react";
import { motion } from "framer-motion";
import { WEDDING } from "../data/wedding";
import {
  CornerFiligree,
  DeckledDivider,
  EthnicEdgeBorders,
  EthnicJaaliBackdrop,
  GoldLotusCrest,
  MarigoldGarlandDivider,
  OrnamentalRule,
  WatermarkMandala
} from "./SvgMotifs";

export const ParivarSection: React.FC = () => {
  return (
    <>
      <DeckledDivider fill="#430916" className="-mb-px bg-[#eed3ac]" />

      {/* Chapter II: Parivar & Ashirwad */}
      <section
        id="parivar"
        className="velvet-grain relative scroll-mt-16 overflow-hidden px-4 py-16 text-parchment sm:px-8 md:py-24"
      >
        <EthnicJaaliBackdrop variant="dark" opacity={0.12} />
        <WatermarkMandala
          variant="dark"
          className="absolute -left-24 top-8 h-80 w-80"
          opacity={0.1}
        />
        <WatermarkMandala
          variant="dark"
          className="absolute -right-24 bottom-8 h-80 w-80"
          opacity={0.1}
        />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 110, damping: 20 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Chapter II · Parivar &amp; Ashirwad
            </span>
            <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-parchment md:text-5xl">
              Blessed by Two Families
            </h2>
            <OrnamentalRule light className="my-3" />
            <p className="mx-auto max-w-xl font-editorial text-lg italic text-parchment/80">
              Seeking the grace of our elders as two lineages unite in lifelong companionship.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="jharokha-mask relative flex flex-col items-center border border-gold/50 bg-sindoor-deep/75 px-7 py-10 shadow-xl backdrop-blur-sm"
            >
              <CornerFiligree color="#D7B463" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                The Groom&apos;s Family
              </span>
              <h3 className="mt-3 font-editorial text-3xl font-semibold text-parchment">
                {WEDDING.couple.groomFull}
              </h3>
              <p className="mt-2 font-script text-2xl text-gold-mid">Son of</p>
              <p className="mt-0.5 font-editorial text-xl text-parchment/95">
                {WEDDING.couple.groomParents}
              </p>
              <p className="mt-3 max-w-xs font-editorial text-base italic text-parchment/70">
                {WEDDING.couple.groomGrandparents}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="flex flex-col items-center justify-center py-1"
            >
              <GoldLotusCrest className="h-14 w-14" />
              <span className="mt-2 font-display text-lg tracking-widest text-gold-light">
                {WEDDING.couple.initials}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="jharokha-mask relative flex flex-col items-center border border-gold/50 bg-sindoor-deep/75 px-7 py-10 shadow-xl backdrop-blur-sm"
            >
              <CornerFiligree color="#D7B463" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                The Bride&apos;s Family
              </span>
              <h3 className="mt-3 font-editorial text-3xl font-semibold text-parchment">
                {WEDDING.couple.brideFull}
              </h3>
              <p className="mt-2 font-script text-2xl text-gold-mid">Daughter of</p>
              <p className="mt-0.5 font-editorial text-xl text-parchment/95">
                {WEDDING.couple.brideParents}
              </p>
              <p className="mt-3 max-w-xs font-editorial text-base italic text-parchment/70">
                {WEDDING.couple.brideGrandparents}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <DeckledDivider fill="#fcf4e6" className="-mt-px bg-[#23030a]" />

      {/* Chapter III: Bride & Groom Portraits */}
      <section
        id="katha"
        className="paper-grain relative scroll-mt-16 overflow-hidden px-4 py-16 sm:px-8 md:py-24"
      >
        <EthnicJaaliBackdrop variant="light" opacity={0.1} />
        <EthnicEdgeBorders variant="light" />
        <WatermarkMandala
          className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2"
          opacity={0.11}
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 110, damping: 20 }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
              Chapter III · The Couple
            </span>
            <h2 className="mt-2 font-editorial text-4xl font-semibold tracking-tight text-sindoor md:text-5xl">
              Two Hearts, One Sacred Journey
            </h2>
            <MarigoldGarlandDivider className="mt-4" />
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {[
              {
                role: "The Groom",
                name: WEDDING.couple.groomFull,
                bio: WEDDING.couple.groomBio,
                img: WEDDING.media.groomPortrait
              },
              {
                role: "The Bride",
                name: WEDDING.couple.brideFull,
                bio: WEDDING.couple.brideBio,
                img: WEDDING.media.bridePortrait
              }
            ].map((person, idx) => (
              <motion.div
                key={person.role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 105, damping: 20, delay: idx * 0.1 }}
                className="group flex flex-col items-center"
              >
                <div className="jharokha-mask relative h-80 w-64 overflow-hidden border-2 border-gold/75 bg-parchment-warm p-2.5 shadow-[0_20px_50px_rgba(62,8,19,0.16)] sm:h-96 sm:w-72">
                  <div className="jharokha-mask h-full w-full overflow-hidden border border-gold/40">
                    <img
                      src={person.img}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                <span className="mt-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
                  {person.role}
                </span>
                <h3 className="mt-1 font-editorial text-3xl font-semibold text-sindoor">
                  {person.name}
                </h3>
                <p className="mt-2 max-w-sm font-editorial text-lg italic leading-relaxed text-ink/80">
                  {person.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
