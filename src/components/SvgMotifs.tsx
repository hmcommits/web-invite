import React, { useId } from "react";

/**
 * Multi-octave organic handmade kagzi torn-paper divider.
 */
export const DeckledDivider: React.FC<{
  fill: string;
  flip?: boolean;
  className?: string;
}> = ({ fill, flip = false, className = "" }) => (
  <div
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? "rotate-180" : ""
    } ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 36"
      preserveAspectRatio="none"
      className="block w-full h-[20px] md:h-[28px]"
    >
      <path
        fill={fill}
        d="M0,18 C24,14 42,22 68,18 C92,15 110,23 136,19 C165,14 185,22 214,17 C242,13 266,24 295,18 C320,14 345,21 372,16 C400,12 422,23 452,18 C482,13 506,22 536,17 C564,13 590,23 620,18 C648,14 674,21 702,16 C730,12 758,23 788,18 C816,13 842,22 872,17 C902,13 928,23 958,18 C988,14 1012,21 1042,16 C1072,12 1096,24 1126,18 C1154,14 1180,22 1210,17 C1240,13 1266,22 1296,18 C1324,14 1352,21 1380,17 C1404,14 1424,20 1440,18 L1440,36 L0,36 Z"
      />
    </svg>
  </div>
);

/**
 * Ornate Rajasthani Jali / Mughal Architectural Lattice Backdrop.
 */
export const EthnicJaaliBackdrop: React.FC<{
  variant?: "light" | "dark";
  opacity?: number;
}> = ({ variant = "light", opacity = 0.085 }) => {
  const uid = useId().replace(/:/g, "");
  const stroke = variant === "light" ? "#9F782C" : "#F4DC9A";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{
        opacity,
        maskImage: "radial-gradient(ellipse 88% 85% at 50% 50%, black 40%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 88% 85% at 50% 50%, black 40%, transparent 100%)"
      }}
    >
      <svg className="h-full w-full">
        <defs>
          <pattern id={`jaali-${uid}`} width="96" height="96" patternUnits="userSpaceOnUse">
            {/* Mughal Cusped Arch Lattice */}
            <path
              d="M48 4 Q64 20 88 24 Q72 44 92 48 Q72 52 88 72 Q64 76 48 92 Q32 76 8 72 Q24 52 4 48 Q24 44 8 24 Q32 20 48 4 Z"
              fill="none"
              stroke={stroke}
              strokeWidth="0.9"
            />
            <circle cx="48" cy="48" r="14" fill="none" stroke={stroke} strokeWidth="0.8" />
            <circle cx="48" cy="48" r="4" fill={stroke} opacity="0.55" />
            <path
              d="M0 0 L20 20 M96 0 L76 20 M0 96 L20 76 M96 96 L76 76"
              stroke={stroke}
              strokeWidth="0.7"
              opacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#jaali-${uid})`} />
      </svg>
    </div>
  );
};

/**
 * Vertical Paisley (Ambi) & Lotus Block-Print Edge Rails for Desktop/Tablet Parchment Scroll.
 */
export const EthnicEdgeBorders: React.FC<{ variant?: "light" | "dark" }> = ({
  variant = "light"
}) => {
  const uid = useId().replace(/:/g, "");
  const color = variant === "light" ? "#9F782C" : "#F4DC9A";
  const accent = variant === "light" ? "#881337" : "#D7B463";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 inset-x-0 hidden sm:block select-none"
    >
      {["left-2 lg:left-6", "right-2 lg:right-6"].map((sideClass, idx) => (
        <svg
          key={idx}
          className={`absolute top-8 bottom-8 w-8 opacity-20 ${sideClass}`}
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id={`paisley-${uid}-${idx}`}
              width="32"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <line x1="16" y1="0" x2="16" y2="64" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" />
              {/* Stylized Ambi / Paisley Leaf */}
              <path
                d="M16 10 C24 14 26 24 16 32 C6 24 8 14 16 10 Z"
                fill={accent}
                fillOpacity="0.22"
                stroke={color}
                strokeWidth="1"
              />
              <circle cx="16" cy="21" r="2.2" fill={color} />
              <circle cx="16" cy="48" r="3" fill="none" stroke={color} strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#paisley-${uid}-${idx})`} />
        </svg>
      ))}
    </div>
  );
};

/**
 * Ornate Mughal / Rajasthani corner filigree flourishes for cards and sections.
 */
export const CornerFiligree: React.FC<{ color?: string; className?: string }> = ({
  color = "#C9A24D",
  className = ""
}) => (
  <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
    {[
      "top-2.5 left-2.5",
      "top-2.5 right-2.5 -scale-x-100",
      "bottom-2.5 left-2.5 -scale-y-100",
      "bottom-2.5 right-2.5 -scale-x-100 -scale-y-100"
    ].map((pos, idx) => (
      <svg
        key={idx}
        viewBox="0 0 40 40"
        fill="none"
        className={`absolute h-6 w-6 opacity-75 ${pos}`}
      >
        <path
          d="M2 24V7C2 4.2 4.2 2 7 2H24"
          stroke={color}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M7 17V9C7 7.9 7.9 7 9 7H17"
          stroke={color}
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <circle cx="11.5" cy="11.5" r="2.1" fill={color} opacity="0.8" />
      </svg>
    ))}
  </div>
);

/**
 * Multi-ring Royal Rangoli Mandala watermark backdrop.
 */
export const WatermarkMandala: React.FC<{
  className?: string;
  opacity?: number;
  variant?: "light" | "dark";
}> = ({ className = "", opacity = 0.12, variant = "light" }) => {
  const stroke = variant === "light" ? "#9F782C" : "#F4DC9A";
  const accent = variant === "light" ? "#9F1239" : "#D97706";
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      style={{ opacity }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <g stroke={stroke} strokeWidth="1.05">
        <circle cx="160" cy="160" r="148" strokeDasharray="4 6" />
        <circle cx="160" cy="160" r="126" />
        <circle cx="160" cy="160" r="96" stroke={accent} strokeDasharray="2 5" />
        <circle cx="160" cy="160" r="64" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = i * 22.5;
          return (
            <g key={i} transform={`rotate(${angle} 160 160)`}>
              <path d="M160 12 Q174 46 160 88 Q146 46 160 12 Z" />
              <path
                d="M160 96 Q169 120 160 142 Q151 120 160 96 Z"
                stroke={accent}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * Scalloped Rotating Sunburst Lotus Medallion Ring for Section IV Ceremony Icons.
 */
export const LotusMedallionRing: React.FC<{ accentHex?: string }> = ({
  accentHex = "#C9A24D"
}) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    aria-hidden="true"
    className="animate-slow-spin pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]"
  >
    <circle
      cx="100"
      cy="100"
      r="94"
      stroke={accentHex}
      strokeWidth="1.1"
      strokeDasharray="3 5"
      opacity="0.7"
    />
    {Array.from({ length: 24 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 15} 100 100)`}>
        <path
          d="M100 2 L103 10 L100 14 L97 10 Z"
          fill={i % 2 === 0 ? "#D7B463" : accentHex}
          opacity="0.75"
        />
      </g>
    ))}
  </svg>
);

export const GoldLotusCrest: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="lotusGold" x1="12" y1="12" x2="84" y2="84" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8E6924" />
        <stop offset="45%" stopColor="#F4DC9A" />
        <stop offset="100%" stopColor="#A98031" />
      </linearGradient>
    </defs>
    <circle cx="48" cy="48" r="44" stroke="url(#lotusGold)" strokeWidth="1.2" strokeDasharray="3 4" />
    <circle cx="48" cy="48" r="37" stroke="url(#lotusGold)" strokeWidth="0.9" opacity="0.7" />
    <path
      d="M48 20C54 31 55 41 48 53C41 41 42 31 48 20Z"
      stroke="url(#lotusGold)"
      strokeWidth="1.6"
      fill="url(#lotusGold)"
      fillOpacity="0.16"
    />
    <path
      d="M48 53C58 43 65 36 69 27C69 40 62 50 48 56C34 50 27 40 27 27C31 36 38 43 48 53Z"
      stroke="url(#lotusGold)"
      strokeWidth="1.5"
      fill="url(#lotusGold)"
      fillOpacity="0.1"
    />
    <path
      d="M48 58C60 55 71 49 77 41C74 54 64 63 48 65C32 63 22 54 19 41C25 49 36 55 48 58Z"
      stroke="url(#lotusGold)"
      strokeWidth="1.4"
    />
    <path d="M26 70H70" stroke="url(#lotusGold)" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="48" cy="74" r="2.2" fill="url(#lotusGold)" />
  </svg>
);

export const OrnamentalRule: React.FC<{ className?: string; light?: boolean }> = ({
  className = "",
  light = false
}) => {
  const stroke = light ? "#F4DC9A" : "#9F782C";
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px w-16 md:w-24"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`
        }}
      />
      <svg viewBox="0 0 28 18" className="h-3.5 w-6" fill="none">
        <path
          d="M14 2C16.5 6 16.5 10 14 14C11.5 10 11.5 6 14 2Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.2"
        />
        <path d="M3 10Q8.5 7 14 14Q19.5 7 25 10" stroke={stroke} strokeWidth="1" />
      </svg>
      <span
        className="h-px w-16 md:w-24"
        style={{
          background: `linear-gradient(270deg, transparent, ${stroke})`
        }}
      />
    </div>
  );
};

export const MarigoldGarlandDivider: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 640 46"
    fill="none"
    className={`w-full max-w-lg mx-auto h-9 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M20 8 Q160 40 320 12 Q480 40 620 8"
      stroke="#C9A24D"
      strokeWidth="1.3"
      strokeDasharray="4 4"
      opacity="0.7"
    />
    {[60, 120, 180, 240, 320, 400, 460, 520, 580].map((cx, i) => {
      const cy = i === 4 ? 13 : i % 2 === 0 ? 22 : 27;
      const fill = i % 3 === 0 ? "#D97706" : i % 3 === 1 ? "#FAF2E4" : "#9F1239";
      return (
        <g key={cx}>
          <circle cx={cx} cy={cy} r={i === 4 ? 6.5 : 5} fill={fill} stroke="#C9A24D" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={1.8} fill="#F4DC9A" />
        </g>
      );
    })}
  </svg>
);

export const GlowingDiyaMarker: React.FC<{ active?: boolean }> = ({ active = true }) => (
  <div className="relative flex items-center justify-center w-11 h-11">
    <div
      className={`absolute inset-0 rounded-full blur-md transition-opacity duration-500 ${
        active ? "bg-amber-400/55 opacity-100" : "bg-amber-400/20 opacity-40"
      }`}
    />
    <svg viewBox="0 0 48 48" className="relative w-9 h-9 drop-shadow-md" aria-hidden="true">
      <defs>
        <radialGradient id="flameGlow" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
        <linearGradient id="brassCup" x1="10" y1="26" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8E6924" />
          <stop offset="50%" stopColor="#F4DC9A" />
          <stop offset="100%" stopColor="#7C5819" />
        </linearGradient>
      </defs>
      <path
        d="M24 6C27.5 13 30 18 24 25C18 18 20.5 13 24 6Z"
        fill="url(#flameGlow)"
        className="animate-diya"
      />
      <path
        d="M11 27C14 35 20 38 24 38C28 38 34 35 37 27H11Z"
        fill="url(#brassCup)"
        stroke="#5C3D0E"
        strokeWidth="1"
      />
      <ellipse cx="24" cy="27" rx="13" ry="2.6" fill="#F4DC9A" opacity="0.7" />
      <path d="M18 39H30" stroke="#C9A24D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </div>
);
