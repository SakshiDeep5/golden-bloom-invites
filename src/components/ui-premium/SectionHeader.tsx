import * as motionReact from "motion/react";
import { cn } from "@/lib/utils";

const { motion } = motionReact;

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "ink" | "light";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "ink",
  className,
}: Props) {
  const isLight = tone === "light";
  const isCentered = align === "center";

  return (
    <motion.header
      initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative flex max-w-3xl flex-col",
        isCentered ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {/* ── eyebrow ── */}
      {eyebrow ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "mb-4 flex items-center gap-3",
            isCentered && "justify-center",
          )}
        >
          {/* left ornament line */}
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: 28,
              height: 1,
              background: "linear-gradient(90deg, transparent, var(--gold))",
              opacity: 0.8,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.62rem",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "var(--gold-deep)",
              opacity: 0.9,
            }}
          >
            {eyebrow}
          </span>
          {/* right ornament line */}
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: 28,
              height: 1,
              background: "linear-gradient(90deg, var(--gold), transparent)",
              opacity: 0.8,
            }}
          />
        </motion.div>
      ) : null}

      {/* ── main title ── */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="glow-heading"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 400,
          fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
          lineHeight: 1.06,
          letterSpacing: "-0.015em",
          position: "relative",
          marginBottom: "1rem",
          backgroundImage: isLight
            ? "linear-gradient(105deg, #F6E3B6 0%, #FFF6E2 30%, #E8C87E 52%, #FFF6E2 72%, #F0D9A4 100%)"
            : "linear-gradient(105deg, #6B5533 0%, #B8904A 26%, #E7CE96 48%, #B8904A 70%, #6B5533 100%)",
          backgroundSize: "220% auto",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: isLight
            ? "drop-shadow(0 0 18px rgba(240,214,150,0.5))"
            : "drop-shadow(0 1px 0 rgba(255,252,240,0.7)) drop-shadow(0 0 16px rgba(200,164,92,0.35))",
          animation: "heading-shimmer 9s linear infinite",
        }}
      >
        {title}
      </motion.h2>


      {/* ── gold ornament rule ── */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: isCentered ? "center" : "left" }}
        className={cn(isCentered && "mx-auto")}
        aria-hidden="true"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            justifyContent: isCentered ? "center" : "flex-start",
          }}
        >
          <span
            style={{
              display: "inline-block",
              height: 1,
              width: 40,
              background: `linear-gradient(90deg, ${isCentered ? "transparent," : ""} var(--gold), transparent)`,
            }}
          />
          {/* diamond */}
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <rect x="4" y="0" width="5.66" height="5.66" rx="0.4" transform="rotate(45 4 0)" fill="var(--gold)" opacity="0.8" />
          </svg>
          <span
            style={{
              display: "inline-block",
              height: 1,
              width: 40,
              background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
            }}
          />
        </div>
      </motion.div>

      {/* ── intro text ── */}
      {intro ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginTop: "1rem" }}
          className={cn(
            "max-w-xl text-pretty text-sm leading-relaxed sm:text-base",
            isLight ? "text-[color:var(--ivory)]/70" : "text-muted-foreground",
          )}
        >
          {intro}
        </motion.p>
      ) : null}
    </motion.header>
  );
}
