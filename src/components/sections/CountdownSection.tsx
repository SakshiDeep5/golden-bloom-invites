import { useEffect, useMemo, useState } from "react";
import * as motionReact from "motion/react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import type { InvitationData } from "@/data/invitation";

const { motion, AnimatePresence } = motionReact;

function diff(targetISO: string) {
  const ms = Math.max(0, new Date(targetISO).getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

const EXTRA_CSS = `
@keyframes particle-float {
  0%, 100% { transform: translateY(0) scale(1);   opacity: 0.7; }
  50%       { transform: translateY(-18px) scale(1.3); opacity: 1; }
}
@keyframes particle-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(200,164,92,0); }
  50%       { box-shadow: 0 0 10px 4px rgba(200,164,92,0.55); }
}
@keyframes countdown-glow-pulse {
  0%, 100% { box-shadow: 0 0 14px 2px rgba(200,164,92,0.18), inset 0 0 14px 0 rgba(200,164,92,0.07); }
  50%       { box-shadow: 0 0 32px 8px rgba(200,164,92,0.38), inset 0 0 22px 4px rgba(200,164,92,0.14); }
}
`;

export function CountdownSection({ data }: { data: InvitationData }) {
  const { countdown } = data;
  const [now, setNow] = useState(() => diff(countdown.targetISO));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setNow(diff(countdown.targetISO));
    const id = window.setInterval(() => setNow(diff(countdown.targetISO)), 1000);
    return () => window.clearInterval(id);
  }, [countdown.targetISO]);

  const cells = useMemo(
    () => [
      { label: "Days", value: now.days },
      { label: "Hours", value: now.hours },
      { label: "Minutes", value: now.minutes },
      { label: "Seconds", value: now.seconds },
    ],
    [now],
  );

  return (
    <section
      id="countdown"
      className="relative overflow-hidden px-4 py-24 sm:px-8 lg:py-32"
      style={{ background: "var(--gradient-ivory)" }}
      aria-label="Countdown"
    >
      <style>{EXTRA_CSS}</style>

      {/* Background floral mandala — more opaque */}
      <BlurredFloral />

      {/* Glowing particles */}
      <Particles />

      <SectionHeader eyebrow={countdown.eyebrow} title={countdown.title} />

      <div className="relative mx-auto mt-16 grid max-w-3xl grid-cols-4 gap-3 sm:gap-6">
        {cells.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.06, y: -4 }}
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl px-2 py-7 sm:py-12"
            style={{
              /* glassmorphism layer */
              background: "linear-gradient(145deg, rgba(255,252,240,0.85) 0%, rgba(255,248,220,0.65) 100%)",
              backdropFilter: "blur(12px)",
              border: "1.5px solid rgba(200,164,92,0.45)",
              animation: `countdown-glow-pulse ${4 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`,
              transition: "box-shadow 0.4s",
            }}
          >
            {/* corner ornament top-left */}
            <span aria-hidden="true" style={{ position: "absolute", top: 8, left: 8, width: 10, height: 10, borderTop: "1.5px solid rgba(200,164,92,0.5)", borderLeft: "1.5px solid rgba(200,164,92,0.5)" }} />
            {/* corner ornament top-right */}
            <span aria-hidden="true" style={{ position: "absolute", top: 8, right: 8, width: 10, height: 10, borderTop: "1.5px solid rgba(200,164,92,0.5)", borderRight: "1.5px solid rgba(200,164,92,0.5)" }} />
            {/* corner ornament bottom-left */}
            <span aria-hidden="true" style={{ position: "absolute", bottom: 8, left: 8, width: 10, height: 10, borderBottom: "1.5px solid rgba(200,164,92,0.5)", borderLeft: "1.5px solid rgba(200,164,92,0.5)" }} />
            {/* corner ornament bottom-right */}
            <span aria-hidden="true" style={{ position: "absolute", bottom: 8, right: 8, width: 10, height: 10, borderBottom: "1.5px solid rgba(200,164,92,0.5)", borderRight: "1.5px solid rgba(200,164,92,0.5)" }} />

            {/* number flip */}
            <div
              className="relative h-[1.15em] w-full overflow-hidden text-center tabular-nums"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 6vw, 3.5rem)",
                lineHeight: "1.1",
                background: "linear-gradient(135deg, #8B6A20 0%, #C8A14A 50%, #8B6A20 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 8px rgba(200,160,80,0.5))",
              }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${c.label}-${c.value}`}
                  initial={{ y: "60%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  {mounted ? String(c.value).padStart(2, "0") : "--"}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* label */}
            <span
              className="mt-4"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.48rem, 1.3vw, 0.6rem)",
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "var(--gold-deep)",
                filter: "drop-shadow(0 0 4px rgba(200,160,80,0.4))",
              }}
            >
              {c.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function BlurredFloral() {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      /* opacity bumped from 0.25 → 0.55, blur reduced from 3px → 1.5px */
      className="pointer-events-none absolute left-1/2 top-1/2 size-[50rem] -translate-x-1/2 -translate-y-1/2 text-[color:var(--gold)] opacity-55"
      style={{ filter: "blur(1.5px)" }}
      fill="none"
    >
      {Array.from({ length: 16 }).map((_, i) => (
        <ellipse
          key={i}
          cx="200"
          cy="200"
          rx="48"
          ry="155"
          stroke="currentColor"
          strokeWidth="0.8"
          transform={`rotate(${i * 11.25} 200 200)`}
        />
      ))}
      {/* inner smaller ring */}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={`i${i}`}
          cx="200"
          cy="200"
          rx="28"
          ry="90"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.6"
          transform={`rotate(${i * 15} 200 200)`}
        />
      ))}
    </svg>
  );
}

function Particles() {
  const dots = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: (i * 53) % 100,
    top: (i * 29) % 100,
    size: i % 3 === 0 ? 5 : i % 3 === 1 ? 3 : 2,
    dur: 5 + (i % 5) * 1.2,
    delay: (i % 7) * 0.35,
  }));
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-[color:var(--gold)]"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            opacity: 0.65,
            animation: `particle-float ${d.dur}s ease-in-out ${d.delay}s infinite, particle-pulse ${d.dur * 1.4}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
