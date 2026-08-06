import { useCallback, useEffect, useRef, useState } from "react";
import * as motionReact from "motion/react";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { scrollToSection } from "@/hooks/useLenis";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";


const { motion, useScroll, useTransform } = motionReact;

/* ─── keyframes ─── */
const HERO_CSS = `
@keyframes hero-shimmer {
  0%   { transform: translateX(-120%) skewX(-15deg); opacity:0; }
  40%  { opacity: 0.55; }
  100% { transform: translateX(320%) skewX(-15deg); opacity:0; }
}
@keyframes hero-breathe {
  0%,100% { box-shadow: 0 0 0 0 rgba(200,164,92,0), 0 40px 90px -30px rgba(45,42,38,0.38); }
  50%     { box-shadow: 0 0 40px 8px rgba(200,164,92,0.22), 0 40px 90px -30px rgba(45,42,38,0.38); }
}
@keyframes hero-portrait-zoom {
  0%   { transform: scale(1); }
  100% { transform: scale(1.05); }
}
@keyframes hero-gold-shimmer {
  0%,88%,100% { opacity:0; }
  90% { opacity:0.55; transform:translateX(-100%) skewX(-20deg); }
  98% { opacity:0;    transform:translateX(200%)  skewX(-20deg); }
}
@keyframes hero-badge-float {
  0%,100% { transform:translateY(0); }
  50%     { transform:translateY(-4px); }
}
@keyframes hero-badge-shadow {
  0%,100% { box-shadow: 0 12px 36px rgba(0,0,0,0.12), 0 0 0 0 rgba(200,164,92,0); }
  50%     { box-shadow: 0 18px 48px rgba(0,0,0,0.16), 0 0 16px 4px rgba(200,164,92,0.25); }
}
@keyframes hero-connector-draw {
  from { stroke-dashoffset: 200; opacity:0; }
  to   { stroke-dashoffset: 0;   opacity:0.55; }
}
@keyframes hero-vignette-in {
  from { opacity:0; }
  to   { opacity:1; }
}
`;

export function HeroSection({ data }: { data: InvitationData }) {
  const { couple } = data;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY  = useTransform(scrollYProgress, [0, 1], ["-4%", "10%"]);
  const petalY  = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);

  /* ─── mouse parallax (desktop) ─── */
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width  - 0.5) * 2; // –1 … +1
    const ny = ((e.clientY - r.top)  / r.height - 0.5) * 2;
    setMouse({ x: nx, y: ny });
  }, []);
  const handleMouseLeave = useCallback(() => setMouse({ x: 0, y: 0 }), []);

  const portraitTx = mouse.x * 5;
  const portraitTy = mouse.y * 4;
  const glowX = 50 + mouse.x * 8;
  const glowY = 50 + mouse.y * 8;

  return (
    <section
      id="hero"
      ref={ref}
      className="relative overflow-hidden px-4 py-20 sm:px-8 lg:py-32"
      aria-label="Introduction"
      style={{ background: "var(--gradient-ivory)" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <style>{HERO_CSS}</style>
      <SectionDecor variant="hero" />


      {/* ── Layer 1: paper texture vignette ── */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 80% 70% at ${glowX}% ${glowY}%, rgba(255,248,225,0.35) 0%, transparent 65%),
            radial-gradient(ellipse 100% 50% at 15% 50%, rgba(255,252,235,0.25) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 85% 20%, rgba(255,244,210,0.18) 0%, transparent 55%)
          `,
          transition: "background 0.6s ease-out",
          animation: "hero-vignette-in 1.2s ease forwards",
        }}
      />
      {/* edge vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: "radial-gradient(ellipse 110% 110% at 50% 50%, transparent 55%, rgba(240,232,210,0.45) 100%)",
        }}
      />

      {/* ── Layer 2: decorative floral sprig (left) ── */}
      <motion.div
        style={{ y: petalY }}
        className="pointer-events-none absolute -left-24 top-10 hidden text-[color:var(--gold)]/30 lg:block"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <FloralSprig className="size-96" />
      </motion.div>
      {/* right-side echo */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]) }}
        className="pointer-events-none absolute -right-24 bottom-10 hidden rotate-180 text-[color:var(--gold)]/20 lg:block"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}
      >
        <FloralSprig className="size-72" />
      </motion.div>

      {/* ── Main grid ── */}
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">

        {/* ── RIGHT: portrait (order-1 mobile, order-2 desktop) ── */}
        <motion.div
          initial={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-1 lg:order-2"
          style={{
            transform: `translate(${portraitTx}px, ${portraitTy}px)`,
            transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
            willChange: "transform",
          }}
        >
          {/* golden radial glow behind portrait */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
            style={{
              background: "radial-gradient(ellipse 85% 75% at 50% 50%, rgba(200,164,80,0.18) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />

          {/* double-border frame */}
          <div
            className="relative overflow-hidden rounded-t-[14rem]"
            style={{
              /* outer gold border */
              border: "2px solid rgba(200,164,92,0.5)",
              padding: 4,
              boxShadow: "0 50px 120px -30px rgba(45,42,38,0.45), 0 0 0 1px rgba(200,164,92,0.15)",
              animation: "hero-breathe 6s ease-in-out infinite",
            }}
          >
            {/* inner ivory highlight border */}
            <div
              className="relative overflow-hidden rounded-t-[13.2rem]"
              style={{ border: "1.5px solid rgba(255,252,240,0.6)" }}
            >
              {/* slow zoom image */}
              <div
                style={{ overflow: "hidden", borderRadius: "inherit" }}
                className="aspect-[4/5] w-full"
              >
                <motion.img
                  style={{ y: imageY }}
                  src={couple.portrait}
                  alt={couple.portraitAlt}
                  width={1024}
                  height={1280}
                  fetchPriority="high"
                  className="h-full w-full scale-110 object-cover"
                  initial={{ scale: 1.1 }}
                  whileHover={{ scale: 1.15 }}
                  animate={{
                    scale: [1.1, 1.155, 1.1],
                  }}
                  transition={{
                    scale: { duration: 20, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
                  }}
                />
              </div>

              {/* bottom scrim */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(45,42,38,0.22)_100%)]" />

              {/* glass reflection highlight */}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)",
                }}
              />
            </div>
          </div>

          {/* inner inset ornament ring */}
          <div
            className="pointer-events-none absolute inset-[10px] rounded-t-[12.5rem]"
            aria-hidden="true"
            style={{ border: "1px solid rgba(200,164,92,0.2)" }}
          />

          {/* ── floating A&V badge ── */}
          <div
            className="absolute -bottom-6 -left-6 hidden size-28 rounded-full sm:flex sm:items-center sm:justify-center"
            aria-hidden="true"
            style={{
              background: "linear-gradient(145deg, rgba(255,252,240,0.92) 0%, rgba(255,245,215,0.88) 100%)",
              backdropFilter: "blur(14px)",
              border: "1.5px solid rgba(200,164,92,0.55)",
              animation: "hero-badge-float 4s ease-in-out infinite, hero-badge-shadow 5s ease-in-out 0.5s infinite",
              willChange: "transform, box-shadow",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                background: "linear-gradient(135deg,#8B6A20,#C8A14A,#8B6A20)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {couple.brideFirstName[0]}&amp;{couple.groomFirstName[0]}
            </span>
          </div>
        </motion.div>

        {/* ── LEFT: text content ── */}
        <div className="order-2 flex flex-col items-start gap-6 lg:order-1">
          {/* cream radial glow behind text */}
          <div
            className="pointer-events-none absolute left-0 top-1/2 -z-10 -translate-y-1/2"
            aria-hidden="true"
            style={{
              width: 480,
              height: 480,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,252,235,0.55) 0%, transparent 72%)",
              filter: "blur(30px)",
            }}
          />

          {/* eyebrow */}
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          >
            {couple.tagline}
          </motion.span>

          {/* Names */}
          <motion.h1
            className="text-balance leading-[0.96]"
            style={{ fontSize: "clamp(3rem, 7vw, 5.2rem)" }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
          >
            {couple.brideFirstName}
            {/* gold "&" with shimmer */}
            <span
              className="relative mx-3 font-script overflow-hidden inline-block"
              style={{ color: "var(--gold-deep)" }}
            >
              &amp;
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent)",
                  animation: "hero-gold-shimmer 9s ease-in-out 2s infinite",
                }}
              />
            </span>
            <br className="hidden sm:block" />
            {couple.groomFirstName}
          </motion.h1>

          {/* animated gold rule with connector ornament */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ transformOrigin: "left" }}
          >
            <span className="gold-rule w-32" aria-hidden="true" />
            {/* floral ornament connector */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L14.5 9L22 12L14.5 15L12 22L9.5 15L2 12L9.5 9L12 2Z" fill="rgba(200,164,92,0.65)" />
            </svg>
          </motion.div>

          {/* date + venue */}
          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            style={{ fontSize: "0.68rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(45,42,38,0.75)" }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
          >
            <time dateTime={couple.engagementDateISO}>{couple.engagementDateLabel}</time>
            <span className="hidden text-[color:var(--gold)] sm:inline">·</span>
            <span>{couple.venueShort}</span>
          </motion.div>

          {/* paragraph */}
          <motion.p
            className="max-w-md text-pretty leading-[1.75] text-muted-foreground"
            style={{ fontSize: "0.95rem" }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.36 }}
          >
            {couple.description}
          </motion.p>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.46 }}
          >
            <LuxuryCTA onClick={() => scrollToSection("events")} label="View Events" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Luxury CTA button with periodic shine sweep ── */
function LuxuryCTA({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "18px 44px",
        background: "linear-gradient(135deg,#B68A44 0%,#D9BE7A 55%,#B68A44 100%)",
        backgroundSize: "200% auto",
        border: "1px solid rgba(200,164,92,0.5)",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: "0.7rem",
        letterSpacing: "0.24em",
        textTransform: "uppercase",
        color: "#fff8ee",
        fontWeight: 500,
        outline: "none",
        /* inner top-edge highlight */
        boxShadow: "0 6px 24px rgba(184,138,68,0.32), inset 0 1px 0 rgba(255,255,255,0.22)",
        transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1), box-shadow 0.45s cubic-bezier(0.16,1,0.3,1), background-position 0.5s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-4px)";
        el.style.boxShadow = "0 14px 40px rgba(184,138,68,0.50), 0 0 16px rgba(200,164,92,0.30), inset 0 1px 0 rgba(255,255,255,0.22)";
        el.style.backgroundPosition = "right center";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "0 6px 24px rgba(184,138,68,0.32), inset 0 1px 0 rgba(255,255,255,0.22)";
        el.style.backgroundPosition = "left center";
      }}
    >
      {label}
      {/* periodic shine sweep */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "40%",
          height: "100%",
          background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)",
          animation: "hero-shimmer 8s ease-in-out 3s infinite",
        }}
      />
    </button>
  );
}

/* ── Floral sprig SVG ── */
function FloralSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1">
        <path d="M20 190C40 120 80 70 170 20" />
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse
            key={i}
            cx={30 + i * 16}
            cy={175 - i * 19}
            rx="15"
            ry="6"
            transform={`rotate(${-38 + i * 3} ${30 + i * 16} ${175 - i * 19})`}
            fill="currentColor"
            fillOpacity="0.22"
          />
        ))}
        {/* tiny blooms at branch tips */}
        {Array.from({ length: 4 }).map((_, i) => (
          <circle
            key={`b${i}`}
            cx={50 + i * 28}
            cy={168 - i * 32}
            r={2.5}
            fill="currentColor"
            fillOpacity="0.35"
          />
        ))}
      </g>
    </svg>
  );
}
