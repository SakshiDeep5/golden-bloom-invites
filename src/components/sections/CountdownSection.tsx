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
      <BlurredFloral />
      <Particles />

      <SectionHeader eyebrow={countdown.eyebrow} title={countdown.title} />

      <div className="relative mx-auto mt-16 grid max-w-3xl grid-cols-4 gap-2 sm:gap-5">
        {cells.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.04 }}
            className="glass animate-floaty flex flex-col items-center justify-center rounded-sm px-1 py-6 transition-shadow duration-500 hover:shadow-[var(--shadow-glow)] sm:py-10"
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            <div className="relative h-[1.15em] w-full overflow-hidden text-center font-display text-4xl leading-none text-[color:var(--ink)] sm:text-6xl">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${c.label}-${c.value}`}
                  initial={{ y: "60%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 tabular-nums"
                >
                  {mounted ? String(c.value).padStart(2, "0") : "--"}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="mt-4 text-[0.55rem] uppercase tracking-[0.24em] text-[color:var(--gold-deep)] sm:text-[0.65rem]">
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
      className="pointer-events-none absolute left-1/2 top-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 text-[color:var(--gold)] opacity-25 blur-[3px]"
      fill="none"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx="200"
          cy="200"
          rx="46"
          ry="150"
          stroke="currentColor"
          strokeWidth="0.7"
          transform={`rotate(${i * 15} 200 200)`}
        />
      ))}
    </svg>
  );
}

function Particles() {
  const dots = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: (i * 53) % 100,
    top: (i * 29) % 100,
    dur: 6 + (i % 5),
    delay: (i % 7) * 0.4,
  }));
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute size-1 rounded-full bg-[color:var(--gold)]/50"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            animation: `floaty ${d.dur}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
