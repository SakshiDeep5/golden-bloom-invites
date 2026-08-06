import { useEffect, useMemo, useState } from "react";
import * as motionReact from "motion/react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { SectionDecor, GoldDivider } from "@/components/ui-premium/SectionDecor";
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
@keyframes cd-card-glow {
  0%, 100% {
    box-shadow:
      0 0 0 1px rgba(231,204,141,0.28),
      0 0 26px -4px rgba(231,204,141,0.30),
      inset 0 1px 0 rgba(255,246,222,0.30),
      inset 0 -24px 40px -28px rgba(231,204,141,0.55);
  }
  50% {
    box-shadow:
      0 0 0 1.5px rgba(231,204,141,0.62),
      0 0 48px 2px rgba(231,204,141,0.45),
      inset 0 1px 0 rgba(255,246,222,0.45),
      inset 0 -24px 46px -24px rgba(231,204,141,0.7);
  }
}
@keyframes cd-halo {
  0%, 100% { opacity: 0.35; transform: translate(-50%,-50%) scale(1); }
  50%      { opacity: 0.75; transform: translate(-50%,-50%) scale(1.16); }
}
@keyframes cd-ring-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes cd-sheen {
  0%   { transform: translateX(-140%) skewX(-18deg); opacity: 0; }
  35%  { opacity: 0.55; }
  100% { transform: translateX(240%) skewX(-18deg); opacity: 0; }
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
      className="relative overflow-hidden px-4 py-28 sm:px-8 lg:py-36"
      aria-label="Countdown"
    >
      <style>{EXTRA_CSS}</style>
      <SectionDecor variant="countdown" />

      <SectionHeader eyebrow={countdown.eyebrow} title={countdown.title} tone="light" />

      <div className="relative mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {/* radial light behind the cards */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2"
          style={{
            width: "42rem",
            height: "22rem",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(255,220,150,0.30) 0%, rgba(255,205,120,0.10) 45%, transparent 72%)",
            filter: "blur(24px)",
            animation: "cd-halo 6s ease-in-out infinite",
          }}
        />

        {cells.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 34, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.05, y: -6 }}
            className="relative flex flex-col items-center justify-center overflow-hidden px-2 py-8 sm:py-12"
            style={{
              borderRadius: "1.5rem",
              background:
                "linear-gradient(160deg, rgba(70,57,34,0.72) 0%, rgba(44,36,23,0.78) 55%, rgba(58,46,27,0.72) 100%)",
              backdropFilter: "blur(14px) saturate(150%)",
              border: "1px solid rgba(231,204,141,0.40)",
              animation: `cd-card-glow ${4 + i * 0.5}s ease-in-out ${i * 0.3}s infinite`,
            }}
          >
            {/* rotating ornamental ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2"
              style={{
                width: "9rem",
                height: "9rem",
                marginLeft: "-4.5rem",
                marginTop: "-4.5rem",
                borderRadius: "50%",
                border: "1px dashed rgba(231,204,141,0.22)",
                animation: `cd-ring-spin ${28 + i * 6}s linear infinite`,
              }}
            />

            {/* sheen sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-1/3"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,244,214,0.22), transparent)",
                animation: `cd-sheen ${7 + i}s ease-in-out ${i * 1.1}s infinite`,
              }}
            />

            {/* corner ornaments */}
            {([
              { top: 10, left: 10, bt: 1, bl: 1 },
              { top: 10, right: 10, bt: 1, br: 1 },
              { bottom: 10, left: 10, bb: 1, bl: 1 },
              { bottom: 10, right: 10, bb: 1, br: 1 },
            ] as Array<{ top?: number; left?: number; right?: number; bottom?: number; bt?: number; bl?: number; br?: number; bb?: number }>).map((o, k) => (

              <span
                key={k}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: o.top,
                  left: o.left,
                  right: o.right,
                  bottom: o.bottom,
                  width: 12,
                  height: 12,
                  borderTop: o.bt ? "1px solid rgba(231,204,141,0.6)" : undefined,
                  borderBottom: o.bb ? "1px solid rgba(231,204,141,0.6)" : undefined,
                  borderLeft: o.bl ? "1px solid rgba(231,204,141,0.6)" : undefined,
                  borderRight: o.br ? "1px solid rgba(231,204,141,0.6)" : undefined,
                }}
              />
            ))}

            {/* number flip */}
            <div
              className="relative h-[1.15em] w-full overflow-hidden text-center tabular-nums"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem, 7vw, 4rem)",
                lineHeight: "1.1",
                filter: "drop-shadow(0 0 16px rgba(240,208,140,0.55))",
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
                  style={{
                    backgroundImage:
                      "linear-gradient(140deg, #F6E3B6 0%, #FFF8E6 32%, #E4BE75 58%, #FFF6E0 78%, #E9CB90 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                >

                  {mounted ? String(c.value).padStart(2, "0") : "--"}
                </motion.span>
              </AnimatePresence>
            </div>

            <span
              aria-hidden="true"
              className="mt-4 block"
              style={{
                height: 1,
                width: "44%",
                background: "linear-gradient(90deg, transparent, rgba(231,204,141,0.75), transparent)",
              }}
            />

            <span
              className="mt-3"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "clamp(0.5rem, 1.3vw, 0.62rem)",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "#EBD6A6",
                filter: "drop-shadow(0 0 8px rgba(231,204,141,0.45))",
              }}
            >
              {c.label}
            </span>
          </motion.div>
        ))}
      </div>

      <GoldDivider style={{ marginTop: "3.5rem" }} />
    </section>
  );
}
