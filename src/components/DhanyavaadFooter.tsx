import React from "react";
import { WEDDING } from "../data/wedding";
import { CornerFiligree, GoldLotusCrest, OrnamentalRule } from "./SvgMotifs";

export const DhanyavaadFooter: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-sindoor-deep px-4 pb-20 pt-10 text-center text-parchment sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Tall Arched Jharokha Pichwai Lotus Mural */}
        <div className="jharokha-mask relative mx-auto aspect-[4/5] w-64 overflow-hidden border-2 border-gold/60 bg-sindoor p-2 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:w-80">
          <div className="jharokha-mask relative h-full w-full overflow-hidden">
            <img
              src={WEDDING.media.closingLotus}
              alt="Pichwai sacred blooming lotus mural"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-sindoor-deep via-sindoor-deep/40 to-transparent"
            />
          </div>
          <CornerFiligree color="#F4DC9A" />
        </div>

        <p className="mt-9 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
          With Best Compliments From
        </p>
        <OrnamentalRule light className="my-3" />

        <div className="mt-2 space-y-1 font-editorial text-xl italic text-parchment/90">
          {WEDDING.compliments.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center">
          <GoldLotusCrest className="h-12 w-12" />
          <p className="mt-3 font-display text-2xl font-bold tracking-wider text-gold-light sm:text-3xl">
            <span>{WEDDING.couple.groomFirst}</span>
            <span className="mx-2 font-script text-3xl font-normal text-parchment/90">
              &amp;
            </span>
            <span>{WEDDING.couple.brideFirst}</span>
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-parchment/60">
            {WEDDING.couple.hashtag} · {WEDDING.ceremony.dateDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
};
