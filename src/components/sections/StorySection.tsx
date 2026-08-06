import { useState, useRef } from "react";
import * as motionReact from "motion/react";
import { useInView } from "motion/react";
import { Lightbox } from "@/components/ui-premium/Lightbox";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";


const { motion, AnimatePresence } = motionReact;

/* ─── colour tokens ─── */
const IVORY = "#F7F2EA";
const PAPER = "#FFFDF8";
const GOLD = "#C8A45C";
const DARK_BROWN = "#2D2A26";
const MUTED_BROWN = "#8A7462";
const OLIVE = "#7E8D72";

/* ─── Polaroid data ─── */
const STRIP_CAPTIONS = [
  "First Hello",
  "First Date",
  "Beautiful Memories",
  "The Proposal",
];
const STRIP_ROTATIONS = [-4, 3, -2.5, 4.5];
const TAPE_COLORS = [
  "rgba(220,200,160,0.72)",
  "rgba(200,180,140,0.68)",
  "rgba(215,195,155,0.72)",
  "rgba(205,185,145,0.68)",
];

/* ─── tiny SVGs ─── */
function GoldChainLocket() {
  return (
    <svg
      viewBox="0 0 80 140"
      className="w-16 sm:w-20"
      aria-label="Gold heart locket"
      style={{ filter: "drop-shadow(0 4px 12px rgba(200,164,92,0.4))" }}
    >
      {/* chain */}
      <motion.path
        d="M40 0 Q38 18 40 36"
        stroke={GOLD}
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      />
      <motion.path
        d="M40 0 Q42 18 40 36"
        stroke={GOLD}
        strokeWidth="0.6"
        fill="none"
        strokeLinecap="round"
        opacity={0.5}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.5 }}
        transition={{ duration: 1, delay: 1.4 }}
      />
      {/* small chain links */}
      {[6, 12, 18, 24, 30].map((y) => (
        <motion.ellipse
          key={y}
          cx={40}
          cy={y}
          rx={2}
          ry={1.2}
          fill="none"
          stroke={GOLD}
          strokeWidth="0.7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1.4 + y * 0.02 }}
        />
      ))}
      {/* heart locket body */}
      <motion.g
        initial={{ opacity: 0, y: -6, rotate: -15 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: "40px", originY: "60px" }}
      >
        <motion.path
          d="M40 52 C40 52 24 42 24 56 C24 64 32 70 40 78 C48 70 56 64 56 56 C56 42 40 52 40 52 Z"
          fill={`url(#locketGrad)`}
          style={{ filter: "drop-shadow(0 3px 8px rgba(200,164,92,0.5))" }}
        />
        {/* locket text S&R */}
        <text
          x="40"
          y="65"
          textAnchor="middle"
          fontSize="7"
          fill="#FFFDF8"
          fontFamily="Georgia, serif"
          opacity={0.9}
        >
          S&R
        </text>
        {/* shine highlight */}
        <path
          d="M33 55 Q36 51 40 53"
          stroke="rgba(255,253,248,0.6)"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </motion.g>
      <defs>
        <linearGradient id="locketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4C47A" />
          <stop offset="40%" stopColor={GOLD} />
          <stop offset="80%" stopColor="#A8843C" />
          <stop offset="100%" stopColor="#C8A45C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function OliveSprig({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 80 120"
      className={className}
      style={style}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M40 110 Q38 80 35 60 Q30 40 20 22"
        stroke={OLIVE}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity={0.7}
      />
      <path
        d="M35 60 Q24 54 18 44"
        stroke={OLIVE}
        strokeWidth="1"
        strokeLinecap="round"
        opacity={0.6}
      />
      <ellipse cx="17" cy="42" rx="7" ry="4" fill={OLIVE} opacity={0.45} transform="rotate(-25 17 42)" />
      <path
        d="M33 78 Q22 72 17 61"
        stroke={OLIVE}
        strokeWidth="1"
        strokeLinecap="round"
        opacity={0.55}
      />
      <ellipse cx="16" cy="59" rx="7" ry="4" fill={OLIVE} opacity={0.4} transform="rotate(-30 16 59)" />
      <path
        d="M36 45 Q47 38 52 27"
        stroke={OLIVE}
        strokeWidth="1"
        strokeLinecap="round"
        opacity={0.5}
      />
      <ellipse cx="53" cy="25" rx="7" ry="4" fill={OLIVE} opacity={0.4} transform="rotate(20 53 25)" />
      <path
        d="M38 25 Q48 18 55 10"
        stroke={OLIVE}
        strokeWidth="1"
        strokeLinecap="round"
        opacity={0.5}
      />
      <ellipse cx="56" cy="9" rx="6" ry="3.5" fill={OLIVE} opacity={0.38} transform="rotate(15 56 9)" />
    </svg>
  );
}

function WaxSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <circle cx="30" cy="30" r="26" fill={GOLD} opacity={0.85} />
      <circle cx="30" cy="30" r="22" fill="none" stroke="#FFFDF8" strokeWidth="0.8" opacity={0.5} />
      <path
        d="M30 14 L32 24 L42 24 L34 30 L37 40 L30 34 L23 40 L26 30 L18 24 L28 24 Z"
        fill="#FFFDF8"
        opacity={0.6}
      />
    </svg>
  );
}

function PaperClip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 80" className={className} aria-hidden="true" fill="none">
      <path
        d="M12 6 C6 6 4 10 4 16 L4 64 C4 70 8 74 14 74 C20 74 24 70 24 64 L24 20"
        stroke={GOLD}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity={0.8}
      />
      <path
        d="M14 6 C20 6 20 10 20 16 L20 60 C20 66 16 68 12 68"
        stroke={GOLD}
        strokeWidth="2"
        strokeLinecap="round"
        opacity={0.5}
      />
    </svg>
  );
}

function TinyHeart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 21 C12 21 3 14 3 8.5 C3 5.5 5.5 3 8.5 3 C10.2 3 11.7 3.8 12 5 C12.3 3.8 13.8 3 15.5 3 C18.5 3 21 5.5 21 8.5 C21 14 12 21 12 21 Z"
        fill={GOLD}
        opacity={0.7}
      />
    </svg>
  );
}

function Sparkle({ size = 14, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      style={style as motionReact.MotionStyle}
      animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
      transition={{ duration: 2.5 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M12 2 L13 9 L20 8 L14 12 L17 19 L12 15 L7 19 L10 12 L4 8 L11 9 Z"
        fill={GOLD}
        opacity={0.85}
      />
    </motion.svg>
  );
}

/* ─── masking tape piece ─── */
function MaskingTape({
  color,
  style,
}: {
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        width: 52,
        height: 18,
        background: color,
        borderRadius: 2,
        boxShadow: "0 1px 4px rgba(45,42,38,0.12)",
        ...style,
      }}
    />
  );
}

/* ─── torn-edge note ─── */
function TornNote({
  children,
  style,
  className,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        background: PAPER,
        padding: "16px 18px 20px",
        boxShadow: "2px 4px 18px rgba(45,42,38,0.13)",
        clipPath:
          "polygon(0% 3%, 5% 0%, 12% 2.5%, 22% 0.5%, 34% 3%, 46% 0.8%, 60% 2.8%, 72% 0.5%, 84% 3%, 94% 0.8%, 100% 2.5%, 100% 97%, 92% 100%, 80% 97.5%, 66% 100%, 52% 97%, 38% 100%, 24% 97.5%, 10% 100%, 0% 97.5%)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── single strip Polaroid ─── */
function StripPolaroid({
  src,
  alt,
  caption,
  rotation,
  tapeColor,
  index,
  onClick,
  inView,
}: {
  src: string;
  alt: string;
  caption: string;
  rotation: number;
  tapeColor: string;
  index: number;
  onClick: () => void;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60, rotate: rotation - 8 }}
      animate={inView ? { opacity: 1, x: 0, rotate: rotation } : {}}
      transition={{
        duration: 0.9,
        delay: 0.5 + index * 0.18,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ position: "relative", marginBottom: 4 }}
    >
      {/* masking tape */}
      <MaskingTape
        color={tapeColor}
        style={{ top: -10, left: "50%", transform: "translateX(-50%) rotate(-3deg)" }}
      />
      <motion.button
        whileHover={{ y: -8, rotate: rotation + 2, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        onClick={onClick}
        aria-label={`Open photo: ${caption}`}
        style={{
          display: "block",
          background: PAPER,
          padding: "6px 6px 28px",
          boxShadow: "2px 6px 22px rgba(45,42,38,0.18), 0 1px 3px rgba(45,42,38,0.08)",
          cursor: "zoom-in",
          border: "none",
          outline: "none",
          width: "100%",
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{
            display: "block",
            width: "100%",
            aspectRatio: "1/1",
            objectFit: "cover",
          }}
        />
        <span
          style={{
            display: "block",
            marginTop: 6,
            fontFamily: "'Great Vibes', cursive",
            fontSize: "0.95rem",
            color: MUTED_BROWN,
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          {caption}
        </span>
      </motion.button>
    </motion.div>
  );
}

/* ─── hero Polaroid ─── */
function HeroPolaroid({
  src,
  alt,
  onClick,
  inView,
}: {
  src: string;
  alt: string;
  onClick: () => void;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -40, rotate: 0 }}
      animate={inView ? { opacity: 1, y: 0, rotate: 2 } : {}}
      transition={{ duration: 1.1, delay: 0.8, ease: [0.34, 1.4, 0.64, 1] }}
      style={{ position: "relative", zIndex: 10 }}
    >
      {/* top tape pieces */}
      <MaskingTape
        color="rgba(220,200,160,0.75)"
        style={{ top: -12, left: "20%", transform: "translateX(-50%) rotate(-5deg)", width: 64, height: 20 }}
      />
      <MaskingTape
        color="rgba(210,190,150,0.7)"
        style={{ top: -12, left: "80%", transform: "translateX(-50%) rotate(4deg)", width: 64, height: 20 }}
      />

      <motion.button
        whileHover={{ y: -8, rotate: 0, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        onClick={onClick}
        aria-label="Open hero photo"
        style={{
          display: "block",
          background: PAPER,
          padding: "10px 10px 52px",
          boxShadow:
            "0 20px 70px rgba(45,42,38,0.25), 0 6px 20px rgba(45,42,38,0.15), 0 2px 6px rgba(45,42,38,0.1)",
          cursor: "zoom-in",
          border: "none",
          outline: "none",
          width: "100%",
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          style={{
            display: "block",
            width: "100%",
            aspectRatio: "4/3",
            objectFit: "cover",
          }}
        />
        <div style={{ marginTop: 10, textAlign: "center" }}>
          <span
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "1.8rem",
              color: DARK_BROWN,
              letterSpacing: "0.02em",
            }}
          >
            Forever Begins
          </span>
          <motion.span
            style={{
              display: "inline-block",
              marginLeft: 8,
              fontSize: "1.1rem",
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🤍
          </motion.span>
        </div>
      </motion.button>
    </motion.div>
  );
}

/* ─── main component ─── */
export function StorySection({ data }: { data: InvitationData }) {
  const { story } = data;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  // milestones — map 4 strip items + 1 hero
  const strips = story.milestones.slice(0, 4);
  const heroMilestone = story.milestones[3]; // proposal as hero

  const allSlides = story.milestones.map((m) => ({
    id: m.id,
    src: m.image,
    alt: m.alt,
    caption: `${m.title} · ${m.date}`,
  }));

  // vertical side text
  const sideText = "THE BEGINNING OF OUR FOREVER";

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="Our love story"
      style={{
        position: "relative",
        overflow: "hidden",
        background: IVORY,
        padding: "80px 0 100px",
      }}
    >
      <SectionDecor variant="story" />

      {/* ── paper grain texture overlay ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")
          `,
          backgroundRepeat: "repeat",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── soft vignette ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(200,164,92,0.06) 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── gold dust particles ── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        {[...Array(12)].map((_, i) => (
          <Sparkle
            key={i}
            size={8 + (i % 3) * 4}
            style={{
              position: "absolute",
              left: `${8 + (i * 7.5) % 88}%`,
              top: `${10 + (i * 13) % 80}%`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>

        {/* ── HEADING ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          {/* decorative rule */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ height: 1, width: 40, background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
            <TinyHeart className="w-3 h-3" />
            <div style={{ height: 1, width: 40, background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
          </div>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
              fontWeight: 400,
              color: DARK_BROWN,
              letterSpacing: "-0.01em",
              lineHeight: 1,
              margin: 0,
            }}
          >
            Our Love Story
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              color: MUTED_BROWN,
              marginTop: 10,
              marginBottom: 0,
            }}
          >
            Every Moment Led Us Here
          </motion.p>
        </motion.div>

        {/* ── GOLD LOCKET CHARM (top center) ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 32,
          }}
        >
          <motion.div
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            style={{ transformOrigin: "top center" }}
          >
            <GoldChainLocket />
          </motion.div>
        </motion.div>

        {/* ── THREE-COLUMN LAYOUT ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "160px 1fr 200px",
            gap: 32,
            alignItems: "center",
          }}
          className="story-grid"
        >

          {/* ── LEFT: vertical strip + side label ── */}
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 20 }}>
            {/* vertical side text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.5 }}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: -22,
                top: "50%",
                transform: "translateY(-50%) rotate(-90deg)",
                transformOrigin: "center center",
                fontSize: "0.55rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: MUTED_BROWN,
                opacity: 0.55,
                whiteSpace: "nowrap",
              }}
            >
              {sideText}
            </motion.div>

            {/* 4 strip Polaroids */}
            {strips.map((m, i) => (
              <StripPolaroid
                key={m.id}
                src={m.image}
                alt={m.alt}
                caption={STRIP_CAPTIONS[i] ?? ""}
                rotation={STRIP_ROTATIONS[i] ?? 0}
                tapeColor={TAPE_COLORS[i] ?? "rgba(220,200,160,0.72)"}
                index={i}
                onClick={() => setLightboxIndex(i)}
                inView={inView}
              />
            ))}

            {/* olive sprig bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 1.8 }}
            >
              <OliveSprig className="w-12 h-20 ml-2 opacity-70" />
            </motion.div>
          </div>

          {/* ── CENTER: hero Polaroid ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <HeroPolaroid
              src={heroMilestone?.image ?? ""}
              alt={heroMilestone?.alt ?? "Proposal photo"}
              onClick={() => setLightboxIndex(3)}
              inView={inView}
            />

            {/* bottom quote torn note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 1.4 }}
            >
              <TornNote style={{ textAlign: "center", maxWidth: 420, margin: "0 auto" }}>
                <span style={{ fontSize: "1.4rem", color: GOLD, fontFamily: "'Cormorant Garamond', serif", marginRight: 4 }}>"</span>
                <span
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "1.25rem",
                    color: MUTED_BROWN,
                    lineHeight: 1.5,
                  }}
                >
                  And in the middle of my chaos, there was you.
                </span>
                <span style={{ fontSize: "1.4rem", color: GOLD, fontFamily: "'Cormorant Garamond', serif", marginLeft: 4 }}>"</span>
                {/* small olive leaves inside note */}
                <div style={{ display: "flex", justifyContent: "center", marginTop: 8, gap: 8 }}>
                  <OliveSprig className="w-5 h-8 opacity-50" />
                  <TinyHeart className="w-3 h-3 mt-2" />
                  <OliveSprig className="w-5 h-8 opacity-50" style={{ transform: "scaleX(-1)" }} />
                </div>
              </TornNote>
            </motion.div>

            {/* scroll prompt */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 2 }}
              style={{
                textAlign: "center",
                fontSize: "0.6rem",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: MUTED_BROWN,
                opacity: 0.6,
              }}
            >
              Scroll to see our journey
            </motion.p>
          </div>

          {/* ── RIGHT: layered torn notes + decorations ── */}
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 18, paddingTop: 16 }}>

            {/* paper clip top */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              style={{ position: "absolute", top: -12, right: 8 }}
            >
              <PaperClip className="w-5 h-16" />
            </motion.div>

            {/* note 1 – main quote */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotate: 8 }}
              animate={inView ? { opacity: 1, x: 0, rotate: 4 } : {}}
              transition={{ duration: 0.9, delay: 1.0 }}
            >
              <TornNote style={{ transform: "rotate(4deg)" }}>
                <p
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "1.1rem",
                    color: DARK_BROWN,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  In a world full of moments, ours is my favorite
                </p>
                <TinyHeart className="w-4 h-4 mt-3" />
              </TornNote>
            </motion.div>

            {/* gold stars */}
            <div style={{ display: "flex", gap: 6, paddingLeft: 12 }} aria-hidden="true">
              {[...Array(3)].map((_, i) => (
                <Sparkle key={i} size={10} style={{ opacity: 0.7 }} />
              ))}
            </div>

            {/* note 2 – postcard style */}
            <motion.div
              initial={{ opacity: 0, x: 30, rotate: -6 }}
              animate={inView ? { opacity: 1, x: 0, rotate: -3 } : {}}
              transition={{ duration: 0.9, delay: 1.2 }}
              style={{ position: "relative" }}
            >
              {/* postcard edge decoration */}
              <div
                style={{
                  background: PAPER,
                  border: `1px solid rgba(200,164,92,0.3)`,
                  padding: "14px 14px 16px",
                  transform: "rotate(-3deg)",
                  boxShadow: "1px 3px 14px rgba(45,42,38,0.12)",
                  position: "relative",
                }}
              >
                {/* postcard stamp area */}
                <div
                  style={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    width: 28,
                    height: 34,
                    border: `1px dashed rgba(200,164,92,0.5)`,
                    background: "rgba(200,164,92,0.08)",
                  }}
                />
                {/* stamp lines */}
                <div style={{ position: "absolute", top: 16, left: 8, right: 44 }}>
                  {[...Array(3)].map((_, i) => (
                    <div key={i} style={{ height: 1, background: `rgba(138,116,98,0.2)`, marginBottom: 5 }} />
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: "0.95rem",
                    color: MUTED_BROWN,
                    lineHeight: 1.7,
                    margin: "24px 0 0",
                    paddingRight: 24,
                  }}
                >
                  To our future and all the beautiful memories ahead.
                </p>
                <TinyHeart className="w-3 h-3 mt-2" />
              </div>
            </motion.div>

            {/* wax seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ alignSelf: "flex-end", marginRight: 12 }}
            >
              <WaxSeal className="w-12 h-12" />
            </motion.div>

            {/* botanical sprig */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 1.9 }}
              style={{ alignSelf: "center" }}
            >
              <OliveSprig className="w-14 h-24 opacity-65" />
            </motion.div>

            {/* ink doodle - tiny flower */}
            <motion.svg
              viewBox="0 0 50 50"
              className="w-10 h-10 ml-4 opacity-40"
              aria-hidden="true"
              initial={{ opacity: 0, rotate: -10 }}
              animate={inView ? { opacity: 0.4, rotate: 0 } : {}}
              transition={{ duration: 1, delay: 2.0 }}
            >
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <ellipse
                  key={i}
                  cx={25 + 10 * Math.cos((angle * Math.PI) / 180)}
                  cy={25 + 10 * Math.sin((angle * Math.PI) / 180)}
                  rx={5}
                  ry={8}
                  fill={GOLD}
                  opacity={0.45}
                  transform={`rotate(${angle} ${25 + 10 * Math.cos((angle * Math.PI) / 180)} ${25 + 10 * Math.sin((angle * Math.PI) / 180)})`}
                />
              ))}
              <circle cx={25} cy={25} r={5} fill={GOLD} opacity={0.7} />
            </motion.svg>
          </div>
        </div>
      </div>

      {/* ── Lightbox ── */}
      <Lightbox
        slides={allSlides}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />

      {/* ── RESPONSIVE STYLES (injected as a style tag) ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');

        /* Desktop: 3-column */
        .story-grid {
          grid-template-columns: 160px 1fr 200px;
          align-items: center;
        }

        /* Tablet: 2-column, right notes collapse below */
        @media (max-width: 900px) {
          .story-grid {
            grid-template-columns: 140px 1fr;
            grid-template-rows: auto auto;
          }
          .story-grid > :nth-child(3) {
            grid-column: 1 / -1;
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 16px;
            justify-content: center;
          }
        }

        /* Mobile: single column, hero first */
        @media (max-width: 600px) {
          .story-grid {
            grid-template-columns: 1fr;
            grid-template-rows: auto;
          }
          /* reorder: hero center first, then strip, then notes */
          .story-grid > :nth-child(1) { order: 2; }
          .story-grid > :nth-child(2) { order: 1; }
          .story-grid > :nth-child(3) { order: 3; flex-direction: column; align-items: center; }
        }
      `}</style>
    </section>
  );
}
