import * as React from "react";

/**
 * SectionDecor — layered luxury backdrops.
 * Rendered at z-index -1 so it sits above the section background paint
 * but behind all in-flow content. Purely decorative, never interactive.
 */

export type DecorVariant =
  | "hero"
  | "story"
  | "events"
  | "family"
  | "gallery"
  | "countdown"
  | "rsvp"
  | "blessings"
  | "contact"
  | "thankyou"
  | "welcome";

const GOLD = "rgba(200,164,92,";

export const DECOR_CSS = `
@keyframes decor-float {
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  50%     { transform: translate3d(0,-22px,0) scale(1.12); }
}
@keyframes decor-twinkle {
  0%,100% { opacity: 0.15; transform: scale(0.7) rotate(0deg); }
  50%     { opacity: 0.95; transform: scale(1.25) rotate(45deg); }
}
@keyframes decor-drift {
  0%   { transform: translate3d(0,-8vh,0) rotate(0deg); opacity: 0; }
  12%  { opacity: 0.85; }
  100% { transform: translate3d(var(--dx,60px),108vh,0) rotate(400deg); opacity: 0; }
}
@keyframes decor-spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes decor-spin-rev  { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
@keyframes decor-breathe {
  0%,100% { opacity: 0.35; transform: scale(1); }
  50%     { opacity: 0.7;  transform: scale(1.06); }
}
@keyframes decor-wave {
  0%,100% { transform: translateX(0) }
  50%     { transform: translateX(-3%) }
}
@keyframes decor-rays {
  0%,100% { opacity: 0.35; }
  50%     { opacity: 0.7; }
}
`;

const layer: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
};

/* ─────────── primitives ─────────── */

function Grain({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div
      style={{
        ...layer,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='${opacity}'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        mixBlendMode: "multiply",
      }}
    />
  );
}

export function FloralCorner({
  className,
  style,
  opacity = 0.3,
}: {
  className?: string;
  style?: React.CSSProperties;
  opacity?: number;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={{ opacity, ...style }} fill="none" aria-hidden="true">
      <path d="M4 196C4 120 34 62 100 26" stroke="currentColor" strokeWidth="1.1" />
      <path d="M4 196C24 138 62 96 128 74" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
      {Array.from({ length: 7 }).map((_, i) => {
        const t = 0.12 + i * 0.12;
        const x = 4 + t * 120;
        const y = 196 - t * 150;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24})`}>
            <ellipse cx="0" cy="-9" rx="4.6" ry="10" stroke="currentColor" strokeWidth="0.8" />
            <ellipse cx="8" cy="4" rx="4.6" ry="10" stroke="currentColor" strokeWidth="0.8" transform="rotate(72)" />
            <ellipse cx="-8" cy="4" rx="4.6" ry="10" stroke="currentColor" strokeWidth="0.8" transform="rotate(-72)" />
            <circle cx="0" cy="0" r="1.7" fill="currentColor" opacity="0.8" />
          </g>
        );
      })}
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={`l${i}`}
          d={`M${20 + i * 18} ${170 - i * 20} q14 -10 26 -4 q-12 12 -26 4Z`}
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.75"
        />
      ))}
    </svg>
  );
}

export function BotanicalBranch({ className, style, opacity = 0.25 }: { className?: string; style?: React.CSSProperties; opacity?: number }) {
  return (
    <svg viewBox="0 0 160 320" className={className} style={{ opacity, ...style }} fill="none" aria-hidden="true">
      <path d="M80 320C80 240 66 160 80 0" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 11 }).map((_, i) => {
        const y = 300 - i * 27;
        const dir = i % 2 === 0 ? 1 : -1;
        return (
          <path
            key={i}
            d={`M80 ${y} q${28 * dir} -12 ${46 * dir} -26 q-${26 * dir} -2 -${46 * dir} 26Z`}
            stroke="currentColor"
            strokeWidth="0.75"
            fill="currentColor"
            fillOpacity="0.05"
          />
        );
      })}
    </svg>
  );
}

export function Mandala({ className, style, rings = 20, opacity = 0.3 }: { className?: string; style?: React.CSSProperties; rings?: number; opacity?: number }) {
  return (
    <svg viewBox="0 0 400 400" className={className} style={{ opacity, ...style }} fill="none" aria-hidden="true">
      {Array.from({ length: rings }).map((_, i) => (
        <ellipse key={i} cx="200" cy="200" rx="52" ry="170" stroke="currentColor" strokeWidth="0.6" transform={`rotate(${(i * 360) / rings} 200 200)`} />
      ))}
      {Array.from({ length: Math.round(rings * 0.7) }).map((_, i) => (
        <ellipse key={`i${i}`} cx="200" cy="200" rx="26" ry="96" stroke="currentColor" strokeWidth="0.45" opacity="0.65" transform={`rotate(${(i * 360) / Math.round(rings * 0.7)} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="188" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="0.35" opacity="0.7" />
      <circle cx="200" cy="200" r="26" stroke="currentColor" strokeWidth="0.6" />
    </svg>
  );
}

export function Sparkles({ count = 18, opacityBase = 0.55, seed = 3 }: { count?: number; opacityBase?: number; seed?: number }) {
  const items = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: (i * 37 * seed) % 97,
    top: (i * 53 + seed * 11) % 94,
    size: 5 + (i % 4) * 4,
    dur: 3.2 + (i % 6) * 0.85,
    delay: (i % 9) * 0.42,
  }));
  return (
    <div style={{ ...layer, overflow: "hidden" }} aria-hidden="true">
      {items.map((s) => (
        <svg
          key={s.id}
          viewBox="0 0 24 24"
          style={{
            position: "absolute",
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            color: "var(--gold)",
            opacity: opacityBase,
            animation: `decor-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
            filter: "drop-shadow(0 0 6px rgba(200,164,92,0.6))",
          }}
        >
          <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10Z" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

export function Petals({ count = 12, tint = `${GOLD}0.4)` }: { count?: number; tint?: string }) {
  const petals = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: (i * 43) % 98,
    dur: 14 + (i % 6) * 2.4,
    delay: (i % 8) * 1.7,
    dx: ((i % 5) - 2) * 46,
    size: 7 + (i % 4) * 4,
  }));
  return (
    <div style={{ ...layer, overflow: "hidden" }} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.8,
            background: tint,
            borderRadius: "50% 0 50% 0",
            ["--dx" as string]: `${p.dx}px`,
            animation: `decor-drift ${p.dur}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Bokeh({ count = 12, hue = "rgba(255,228,170," }: { count?: number; hue?: string }) {
  const orbs = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: (i * 61) % 96,
    top: (i * 29) % 92,
    size: 40 + (i % 5) * 44,
    dur: 8 + (i % 5) * 2.4,
    delay: (i % 7) * 0.9,
    a: 0.1 + (i % 4) * 0.055,
  }));
  return (
    <div style={{ ...layer, overflow: "hidden" }} aria-hidden="true">
      {orbs.map((o) => (
        <span
          key={o.id}
          style={{
            position: "absolute",
            left: `${o.left}%`,
            top: `${o.top}%`,
            width: o.size,
            height: o.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${hue}${o.a + 0.12}) 0%, ${hue}${o.a}) 45%, transparent 70%)`,
            filter: "blur(14px)",
            animation: `decor-float ${o.dur}s ease-in-out ${o.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Blob({ style }: { style: React.CSSProperties }) {
  return <div aria-hidden="true" style={{ position: "absolute", borderRadius: "48% 52% 60% 40% / 45% 42% 58% 55%", filter: "blur(56px)", ...style }} />;
}

function CornerSet({ opacity = 0.28 }: { opacity?: number }) {
  return (
    <div style={layer} aria-hidden="true">
      <FloralCorner style={{ position: "absolute", left: -10, bottom: -10, width: 220, height: 220, color: "var(--gold)" }} opacity={opacity} />
      <FloralCorner style={{ position: "absolute", right: -10, bottom: -10, width: 220, height: 220, color: "var(--gold)", transform: "scaleX(-1)" }} opacity={opacity} />
      <FloralCorner style={{ position: "absolute", left: -10, top: -10, width: 200, height: 200, color: "var(--gold)", transform: "scaleY(-1)" }} opacity={opacity * 0.8} />
      <FloralCorner style={{ position: "absolute", right: -10, top: -10, width: 200, height: 200, color: "var(--gold)", transform: "scale(-1,-1)" }} opacity={opacity * 0.8} />
    </div>
  );
}

function GoldFrame({ inset = 22, opacity = 0.35 }: { inset?: number; opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset,
        border: `1px solid rgba(200,164,92,${opacity})`,
        borderRadius: 22,
        boxShadow: `inset 0 0 0 5px rgba(255,252,240,0.35), inset 0 0 46px rgba(200,164,92,${opacity * 0.4})`,
        pointerEvents: "none",
      }}
    />
  );
}

function Waves({ color = `${GOLD}0.16)`, flip = false }: { color?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "-4%",
        width: "108%",
        height: 320,
        [flip ? "top" : "bottom"]: 0,
        transform: flip ? "scaleY(-1)" : undefined,
        animation: "decor-wave 16s ease-in-out infinite",
      }}
      fill="none"
    >
      <path d="M0 190 C 240 120 420 250 720 190 C 1020 130 1200 240 1440 175 L1440 320 L0 320Z" fill={color} />
      <path d="M0 230 C 260 170 460 280 760 220 C 1060 160 1220 268 1440 215" stroke={color} strokeWidth="1.4" />
      <path d="M0 265 C 300 205 480 305 780 252 C 1080 200 1240 296 1440 250" stroke={color} strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

function ContourLines({ opacity = 0.16 }: { opacity?: number }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true" style={{ ...layer, opacity, color: "var(--gold)" }} fill="none">
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M-20 ${60 + i * 30} C 180 ${10 + i * 32}, 320 ${140 + i * 26}, 520 ${70 + i * 30} S 760 ${20 + i * 33}, 820 ${90 + i * 28}`}
          stroke="currentColor"
          strokeWidth="0.7"
        />
      ))}
    </svg>
  );
}

function WashiTape({ style }: { style: React.CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        width: 120,
        height: 30,
        background: "repeating-linear-gradient(45deg, rgba(200,164,92,0.22) 0 8px, rgba(255,250,238,0.32) 8px 16px)",
        boxShadow: "0 4px 10px rgba(60,50,35,0.09)",
        ...style,
      }}
    />
  );
}

/* ─────────── variant compositions ─────────── */

export function SectionDecor({ variant }: { variant: DecorVariant }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: -1, overflow: "hidden", pointerEvents: "none" }}>
      <style>{DECOR_CSS}</style>
      {render(variant)}
    </div>
  );
}

function render(v: DecorVariant) {
  switch (v) {
    case "hero":
    case "welcome":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(165deg, #FBF7EF 0%, #FDF3EC 45%, #F8EFE6 100%)" }} />
          <Blob style={{ left: "-12%", top: "-8%", width: "46vw", height: "46vw", background: "radial-gradient(circle, rgba(240,205,200,0.5), transparent 68%)" }} />
          <Blob style={{ right: "-14%", bottom: "-16%", width: "52vw", height: "52vw", background: "radial-gradient(circle, rgba(228,205,160,0.42), transparent 70%)" }} />
          <Mandala className="" style={{ position: "absolute", left: "50%", top: "44%", width: "70rem", height: "70rem", transform: "translate(-50%,-50%)", color: "var(--gold)", filter: "blur(2.5px)", animation: "decor-spin-slow 200s linear infinite" }} opacity={0.14} />
          <BotanicalBranch style={{ position: "absolute", left: "-3%", top: "6%", width: 190, height: 380, color: "var(--gold)" }} opacity={0.22} />
          <BotanicalBranch style={{ position: "absolute", right: "-3%", bottom: "4%", width: 190, height: 380, color: "var(--gold)", transform: "scale(-1,-1)" }} opacity={0.18} />
          <div style={{ ...layer, background: "linear-gradient(115deg, transparent 30%, rgba(255,243,214,0.5) 46%, transparent 62%)", animation: "decor-rays 9s ease-in-out infinite" }} />
          <Petals count={10} tint="rgba(228,180,170,0.45)" />
          <Sparkles count={12} opacityBase={0.4} />
          <CornerSet opacity={0.2} />
        </>
      );

    case "story":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(180deg, #F6EFE1 0%, #F1E6D2 55%, #F7F1E5 100%)" }} />
          <div
            style={{
              ...layer,
              backgroundImage:
                "repeating-linear-gradient(38deg, rgba(150,115,70,0.05) 0 2px, transparent 2px 7px), repeating-linear-gradient(-52deg, rgba(150,115,70,0.045) 0 2px, transparent 2px 9px)",
            }}
          />
          <Grain opacity={0.11} />
          <div style={{ ...layer, background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,250,236,0.65), transparent 72%)" }} />
          <WashiTape style={{ left: "6%", top: "8%", transform: "rotate(-8deg)" }} />
          <WashiTape style={{ right: "8%", top: "26%", transform: "rotate(11deg)" }} />
          <WashiTape style={{ left: "10%", bottom: "12%", transform: "rotate(6deg)" }} />
          {/* ink splashes */}
          {[
            { l: "14%", t: "44%", s: 90, o: 0.07 },
            { l: "78%", t: "62%", s: 130, o: 0.055 },
            { l: "50%", t: "88%", s: 70, o: 0.05 },
          ].map((k, i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                left: k.l,
                top: k.t,
                width: k.s,
                height: k.s,
                background: `radial-gradient(circle, rgba(120,90,55,${k.o}), transparent 62%)`,
                borderRadius: "52% 48% 38% 62% / 46% 58% 42% 54%",
                filter: "blur(3px)",
              }}
            />
          ))}
          {/* handwritten doodle hearts */}
          <svg viewBox="0 0 100 100" style={{ position: "absolute", right: "12%", top: "12%", width: 70, color: "var(--gold-deep)", opacity: 0.32 }} fill="none">
            <path d="M50 82C20 60 12 44 22 32c8-10 22-6 28 6 6-12 20-16 28-6 10 12 2 28-28 50Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <FloralCorner style={{ position: "absolute", left: -18, bottom: -18, width: 240, height: 240, color: "#9C7A44" }} opacity={0.2} />
          <div style={{ ...layer, boxShadow: "inset 0 22px 50px -28px rgba(90,68,42,0.35), inset 0 -22px 50px -28px rgba(90,68,42,0.35)" }} />
        </>
      );

    case "events":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(160deg, #FCF8F0 0%, #F6EEDD 50%, #FBF6EC 100%)" }} />
          <Mandala style={{ position: "absolute", left: "50%", top: "50%", width: "60rem", height: "60rem", transform: "translate(-50%,-50%)", color: "var(--gold)", animation: "decor-spin-slow 240s linear infinite" }} opacity={0.16} />
          <Blob style={{ left: "-10%", top: "10%", width: "38vw", height: "38vw", background: "radial-gradient(circle, rgba(232,208,155,0.45), transparent 70%)" }} />
          <Blob style={{ right: "-12%", bottom: "0%", width: "42vw", height: "42vw", background: "radial-gradient(circle, rgba(240,222,196,0.5), transparent 70%)" }} />
          <CornerSet opacity={0.3} />
          <GoldFrame inset={18} opacity={0.28} />
          <Sparkles count={20} opacityBase={0.5} seed={5} />
        </>
      );

    case "family":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(180deg, #F7F0E2 0%, #F2E7D3 60%, #F8F2E6 100%)" }} />
          <Grain opacity={0.07} />
          <div
            style={{
              ...layer,
              opacity: 0.4,
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23C8A45C' stroke-width='0.8' opacity='0.5'%3E%3Cpath d='M60 100 C60 70 40 60 30 40'/%3E%3Cellipse cx='38' cy='58' rx='7' ry='14' transform='rotate(-35 38 58)'/%3E%3Cellipse cx='52' cy='76' rx='7' ry='14' transform='rotate(35 52 76)'/%3E%3Ccircle cx='30' cy='38' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "120px 120px",
            }}
          />
          {/* floral arch */}
          <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMin slice" style={{ position: "absolute", inset: 0, color: "var(--gold)", opacity: 0.25 }} fill="none">
            <path d="M60 400 C60 140 200 40 300 40 C400 40 540 140 540 400" stroke="currentColor" strokeWidth="1.2" />
            <path d="M92 400 C92 160 210 70 300 70 C390 70 508 160 508 400" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
            {Array.from({ length: 16 }).map((_, i) => {
              const a = Math.PI * (0.08 + (i / 15) * 0.84);
              const x = 300 - Math.cos(a) * 240;
              const y = 400 - Math.sin(a) * 330;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${i * 21})`}>
                  <ellipse cx="0" cy="-7" rx="4" ry="9" stroke="currentColor" strokeWidth="0.8" />
                  <ellipse cx="7" cy="4" rx="4" ry="9" stroke="currentColor" strokeWidth="0.8" />
                  <ellipse cx="-7" cy="4" rx="4" ry="9" stroke="currentColor" strokeWidth="0.8" />
                </g>
              );
            })}
          </svg>
          {/* watercolour flowers */}
          <Blob style={{ left: "8%", bottom: "6%", width: 260, height: 260, background: "radial-gradient(circle, rgba(232,186,176,0.4), transparent 66%)" }} />
          <Blob style={{ right: "6%", top: "12%", width: 300, height: 300, background: "radial-gradient(circle, rgba(214,196,150,0.4), transparent 68%)" }} />
          <GoldFrame inset={16} opacity={0.32} />
          <CornerSet opacity={0.24} />
        </>
      );

    case "gallery":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(180deg, #2A241D 0%, #3A322A 45%, #241F19 100%)" }} />
          <Bokeh count={14} hue="rgba(255,214,150," />
          <div style={{ ...layer, background: "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(255,226,178,0.14), transparent 72%)" }} />
          <Sparkles count={16} opacityBase={0.35} seed={7} />
          <Grain opacity={0.16} />
          <div style={{ ...layer, background: "radial-gradient(ellipse 110% 110% at 50% 50%, transparent 52%, rgba(15,12,9,0.6) 100%)" }} />
        </>
      );

    case "countdown":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(160deg, #2B2318 0%, #453720 45%, #241D14 100%)" }} />
          <div style={{ ...layer, background: "radial-gradient(ellipse 62% 48% at 50% 50%, rgba(255,216,140,0.24), transparent 72%)", animation: "decor-breathe 7s ease-in-out infinite" }} />
          <Waves color="rgba(214,176,104,0.14)" />
          <Waves color="rgba(240,214,160,0.09)" flip />
          <Mandala style={{ position: "absolute", left: "50%", top: "50%", width: "58rem", height: "58rem", transform: "translate(-50%,-50%)", color: "#E7CC8D", animation: "decor-spin-rev 220s linear infinite" }} opacity={0.14} />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: `${26 + i * 13}rem`,
                height: `${26 + i * 13}rem`,
                marginLeft: `-${(26 + i * 13) / 2}rem`,
                marginTop: `-${(26 + i * 13) / 2}rem`,
                borderRadius: "50%",
                border: "1px solid rgba(231,204,141,0.18)",
                boxShadow: "0 0 40px rgba(231,204,141,0.08) inset",
                animation: `decor-breathe ${9 + i * 2}s ease-in-out ${i * 0.8}s infinite`,
              }}
            />
          ))}
          <Bokeh count={9} hue="rgba(255,220,150," />
          <Sparkles count={22} opacityBase={0.6} seed={11} />
        </>
      );

    case "rsvp":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(150deg, #FDFAF3 0%, #F7EFE0 55%, #FBF4E8 100%)" }} />
          <Grain opacity={0.06} />
          <Mandala style={{ position: "absolute", left: "50%", top: "52%", width: "48rem", height: "48rem", transform: "translate(-50%,-50%)", color: "var(--gold)", filter: "blur(1.5px)" }} opacity={0.1} />
          <CornerSet opacity={0.3} />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 26,
              borderRadius: 20,
              border: "1px solid rgba(200,164,92,0.4)",
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(200,164,92,0.35) 0 10px, transparent 10px 20px)",
              backgroundSize: "100% 1px",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "0 0",
              boxShadow: "inset 0 0 0 6px rgba(255,252,242,0.6), inset 0 0 40px rgba(200,164,92,0.12)",
            }}
          />
          <Sparkles count={10} opacityBase={0.35} seed={13} />
        </>
      );

    case "blessings":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(180deg, #FBF6EC 0%, #F4EFE6 50%, #FAF4EA 100%)" }} />
          <Blob style={{ left: "-8%", top: "8%", width: "36vw", height: "36vw", background: "radial-gradient(circle, rgba(206,220,205,0.45), transparent 68%)" }} />
          <Blob style={{ right: "-10%", bottom: "6%", width: "40vw", height: "40vw", background: "radial-gradient(circle, rgba(233,214,196,0.5), transparent 68%)" }} />
          <BotanicalBranch style={{ position: "absolute", left: "2%", bottom: "0%", width: 170, height: 340, color: "#8FA383", filter: "blur(1.2px)" }} opacity={0.3} />
          <BotanicalBranch style={{ position: "absolute", right: "2%", top: "2%", width: 170, height: 340, color: "#8FA383", filter: "blur(1.4px)", transform: "scale(-1,-1)" }} opacity={0.24} />
          <svg viewBox="0 0 100 100" style={{ position: "absolute", left: "6%", top: "16%", width: 120, color: "var(--gold)", opacity: 0.16 }} fill="currentColor">
            <path d="M40 20C22 26 12 40 12 58c0 12 8 22 20 22s20-9 20-21c0-11-7-19-17-20 2-9 8-14 17-17Z" />
          </svg>
          <svg viewBox="0 0 100 100" style={{ position: "absolute", right: "6%", bottom: "16%", width: 120, color: "var(--gold)", opacity: 0.16, transform: "rotate(180deg)" }} fill="currentColor">
            <path d="M40 20C22 26 12 40 12 58c0 12 8 22 20 22s20-9 20-21c0-11-7-19-17-20 2-9 8-14 17-17Z" />
          </svg>
          <Waves color="rgba(200,164,92,0.1)" />
          <Petals count={9} tint="rgba(214,186,150,0.4)" />
          <Grain opacity={0.05} />
        </>
      );

    case "contact":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(155deg, #FAF8F4 0%, #F1EEE7 48%, #F7F4EE 100%)" }} />
          <div
            style={{
              ...layer,
              opacity: 0.55,
              backgroundImage:
                "radial-gradient(ellipse 40% 22% at 22% 28%, rgba(190,186,178,0.4), transparent 60%), radial-gradient(ellipse 34% 18% at 76% 62%, rgba(178,174,166,0.35), transparent 62%), repeating-linear-gradient(118deg, rgba(160,155,146,0.12) 0 1px, transparent 1px 42px)",
              filter: "blur(0.4px)",
            }}
          />
          <ContourLines opacity={0.18} />
          {/* architectural line art */}
          <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", left: "50%", bottom: 0, width: "min(90%,760px)", transform: "translateX(-50%)", color: "var(--gold)", opacity: 0.22 }} fill="none">
            <path d="M20 210V96l40-34 40 34v114" stroke="currentColor" strokeWidth="1" />
            <path d="M120 210V70l60-46 60 46v140" stroke="currentColor" strokeWidth="1.1" />
            <path d="M150 210v-68a30 30 0 0 1 60 0v68" stroke="currentColor" strokeWidth="0.9" />
            <path d="M260 210V104l44-30 44 30v106" stroke="currentColor" strokeWidth="1" />
            <path d="M0 210h400" stroke="currentColor" strokeWidth="0.8" />
            {Array.from({ length: 8 }).map((_, i) => (
              <circle key={i} cx={40 + i * 44} cy={196} r="1.6" fill="currentColor" />
            ))}
          </svg>
          <BotanicalBranch style={{ position: "absolute", left: "1%", top: "6%", width: 150, height: 300, color: "var(--gold)" }} opacity={0.18} />
          <GoldFrame inset={18} opacity={0.26} />
        </>
      );

    case "thankyou":
      return (
        <>
          <div style={{ ...layer, background: "linear-gradient(180deg, #FDF2E2 0%, #F9DFC6 45%, #F3C9AC 100%)" }} />
          <div style={{ ...layer, background: "radial-gradient(ellipse 60% 45% at 50% 78%, rgba(255,206,140,0.6), transparent 70%)", animation: "decor-breathe 8s ease-in-out infinite" }} />
          {/* light rays */}
          <div
            style={{
              ...layer,
              background:
                "conic-gradient(from 200deg at 50% 100%, transparent 0deg, rgba(255,232,190,0.55) 12deg, transparent 24deg, transparent 40deg, rgba(255,226,178,0.45) 52deg, transparent 64deg, transparent 84deg, rgba(255,236,200,0.5) 96deg, transparent 108deg)",
              filter: "blur(10px)",
              animation: "decor-rays 10s ease-in-out infinite",
            }}
          />
          <CornerSet opacity={0.3} />
          <BotanicalBranch style={{ position: "absolute", left: "3%", top: "4%", width: 160, height: 320, color: "#B8894A" }} opacity={0.26} />
          <BotanicalBranch style={{ position: "absolute", right: "3%", bottom: "2%", width: 160, height: 320, color: "#B8894A", transform: "scale(-1,-1)" }} opacity={0.22} />
          <Petals count={14} tint="rgba(226,168,146,0.5)" />
          <Sparkles count={14} opacityBase={0.5} seed={17} />
          <GoldFrame inset={20} opacity={0.34} />
        </>
      );
  }
}

/** Slim gold divider ornament for use between blocks. */
export function GoldDivider({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={className} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, ...style }} aria-hidden="true">
      <span style={{ height: 1, width: "clamp(40px,10vw,120px)", background: "linear-gradient(90deg,transparent,rgba(200,164,92,0.8))" }} />
      <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, color: "var(--gold)", filter: "drop-shadow(0 0 6px rgba(200,164,92,0.7))" }} fill="currentColor">
        <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10Z" />
      </svg>
      <span style={{ height: 1, width: "clamp(40px,10vw,120px)", background: "linear-gradient(90deg,rgba(200,164,92,0.8),transparent)" }} />
    </div>
  );
}
