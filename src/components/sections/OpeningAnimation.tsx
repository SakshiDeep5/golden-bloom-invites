import * as React from "react";
import * as motionReact from "motion/react";

const { motion, AnimatePresence } = motionReact;

type Props = { onComplete: () => void };

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: (i * 37) % 100,
  y: (i * 61) % 100,
  size: 1 + ((i * 13) % 4),
  delay: (i % 10) * 0.28,
  dur: 5 + (i % 5),
}));

/**
 * Cinematic Ring Ceremony Reveal — ~6.5s GSAP timeline.
 * Spark → first ring → second ring → orbit → interlock → golden bloom.
 */
export function OpeningAnimation({ onComplete }: Props) {
  const root = React.useRef<HTMLDivElement>(null);
  const done = React.useRef(false);
  const [visible, setVisible] = React.useState(true);

  const finish = React.useCallback(() => {
    if (done.current) return;
    done.current = true;
    setVisible(false);
    window.setTimeout(onComplete, 700);
  }, [onComplete]);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      finish();
      return;
    }

    let ctx: { revert: () => void } | undefined;
    let timer = 0;

    void import("gsap").then(({ gsap }) => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        tl.set(["#ring-a", "#ring-b"], { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" })
          .set("#spark", { opacity: 0, scale: 0 })
          .set("#beam", { opacity: 0 })
          .set("#mandala", { opacity: 0, scale: 0.7, rotate: -20 })
          .set("#bloom", { opacity: 0, scale: 0.2 })
          .set("#orbit", { rotate: 0, transformOrigin: "50% 50%" });

        // 0.0–1.2 : light beam + spark
        tl.to("#beam", { opacity: 0.5, duration: 1.0 }, 0.1)
          .to("#spark", { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 0.35)
          .to("#spark", { scale: 1.8, opacity: 0, duration: 0.5 }, 1.0);

        // 1.1–2.2 : first ring emerges from the light
        tl.to(
          "#ring-a",
          { opacity: 1, scale: 1, x: -46, duration: 1.1, ease: "power3.out" },
          1.05,
        );

        // 1.9–3.0 : second ring enters along a curved path
        tl.fromTo(
          "#ring-b",
          { x: 190, y: -60, opacity: 0, scale: 0.6 },
          { x: 46, y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power2.inOut" },
          1.9,
        );

        // 3.0–4.6 : slow orbit + camera push-in
        tl.to("#orbit", { rotate: 168, duration: 1.7, ease: "sine.inOut" }, 3.0)
          .to("#stage", { scale: 1.16, duration: 1.9, ease: "sine.inOut" }, 3.0);

        // 4.5–5.3 : interlock + golden pulse + mandala
        tl.to("#ring-a", { x: -22, duration: 0.7, ease: "power2.inOut" }, 4.5)
          .to("#ring-b", { x: 22, duration: 0.7, ease: "power2.inOut" }, 4.5)
          .fromTo(
            "#pulse",
            { opacity: 0.85, scale: 0.2 },
            { opacity: 0, scale: 3.4, duration: 1.1, ease: "power2.out" },
            5.05,
          )
          .to("#mandala", { opacity: 0.4, scale: 1, rotate: 0, duration: 1.3 }, 4.8)
          .to("#glitter", { opacity: 1, duration: 0.5 }, 5.0)
          .fromTo(
            "#halo-1",
            { opacity: 0.6, scale: 0.2 },
            { opacity: 0, scale: 4.2, duration: 1.6, ease: "power2.out" },
            5.0,
          )
          .fromTo(
            "#halo-2",
            { opacity: 0.45, scale: 0.2 },
            { opacity: 0, scale: 5.4, duration: 1.9, ease: "power2.out" },
            5.35,
          );

        // 5.4–7.4 : rings rise, monogram reveal, golden bloom takes over
        tl.to("#stage", { y: -130, scale: 1.02, duration: 1.2, ease: "power2.inOut" }, 5.5)
          .fromTo(
            "#monogram",
            { opacity: 0, y: 26, filter: "blur(14px)", letterSpacing: "0.5em" },
            { opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "0.18em", duration: 1.3, ease: "power3.out" },
            5.9,
          )
          .fromTo(
            "#monogram-rule",
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 1, ease: "power2.out" },
            6.3,
          )
          .to("#monogram", { opacity: 0, y: -18, duration: 0.7 }, 7.6)
          .to("#bloom", { opacity: 1, scale: 8, duration: 1.2, ease: "power2.in" }, 7.5)
          .to("#veil", { opacity: 1, duration: 0.7 }, 8.0);
      }, root);

      timer = window.setTimeout(finish, 8700);

    });

    return () => {
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, [finish]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          ref={root}
          className="fixed inset-0 z-[100] overflow-hidden bg-[color:var(--charcoal)]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Engagement ring ceremony introduction"
        >
          {/* champagne dust */}
          <div className="absolute inset-0" aria-hidden="true">
            {PARTICLES.map((p) => (
              <span
                key={p.id}
                className="absolute rounded-full bg-[color:var(--gold)]/70 blur-[0.5px]"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                  animation: `floaty ${p.dur}s ease-in-out ${p.delay}s infinite`,
                }}
              />
            ))}
          </div>

          {/* volumetric beam */}
          <div
            id="beam"
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-full w-[46vw] -translate-x-1/2"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.86 0.06 88 / 0.28), transparent 68%)",
              filter: "blur(28px)",
            }}
          />

          <div className="absolute inset-0 grid place-items-center">
            <div id="stage" className="relative grid size-[min(78vw,460px)] place-items-center">
              {/* mandala */}
              <svg
                id="mandala"
                viewBox="0 0 200 200"
                className="absolute size-full text-[color:var(--gold)]"
                aria-hidden="true"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <ellipse
                    key={i}
                    cx="100"
                    cy="100"
                    rx="16"
                    ry="62"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    transform={`rotate(${i * 11.25} 100 100)`}
                  />
                ))}
                <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="0.4" />
              </svg>

              <div id="pulse" className="absolute size-24 rounded-full bg-[color:var(--gold)]/40 blur-2xl" aria-hidden="true" />
              <div id="spark" className="absolute size-6 rounded-full bg-[oklch(0.95_0.05_90)] shadow-[0_0_60px_18px_oklch(0.8_0.09_85/0.7)]" aria-hidden="true" />

              <div id="orbit" className="relative size-full">
                <RingSvg id="ring-a" />
                <RingSvg id="ring-b" />
              </div>

              <div
                id="halo-1"
                aria-hidden="true"
                className="pointer-events-none absolute size-40 rounded-full opacity-0"
                style={{ border: "1px solid oklch(0.86 0.07 86 / 0.55)", boxShadow: "0 0 40px oklch(0.86 0.07 86 / 0.35)" }}
              />
              <div
                id="halo-2"
                aria-hidden="true"
                className="pointer-events-none absolute size-40 rounded-full opacity-0"
                style={{ border: "1px dashed oklch(0.86 0.07 86 / 0.4)" }}
              />

              <div
                id="glitter"
                className="pointer-events-none absolute inset-0 opacity-0"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 46% 52%, oklch(0.9 0.07 88 / 0.5), transparent 40%)",
                  filter: "blur(6px)",
                }}
              />
            </div>
          </div>

          {/* monogram reveal */}
          <div
            id="monogram"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[22%] flex flex-col items-center gap-4 opacity-0"
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 5vw, 3rem)",
                backgroundImage: "linear-gradient(105deg,#B8904A,#FFF3D2,#E0BE7A,#FFF3D2,#B8904A)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 22px rgba(231,204,141,0.6))",
              }}
            >
              Save The Date
            </span>
            <span
              id="monogram-rule"
              style={{
                display: "block",
                height: 1,
                width: "min(46vw, 260px)",
                background: "linear-gradient(90deg, transparent, oklch(0.86 0.07 86 / 0.9), transparent)",
              }}
            />
          </div>


          <div
            id="bloom"
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
            style={{
              background:
                "radial-gradient(circle, oklch(0.97 0.02 88) 0%, oklch(0.86 0.07 86 / 0.9) 45%, transparent 72%)",
            }}
          />
          <div id="veil" className="pointer-events-none absolute inset-0 bg-[color:var(--ivory)] opacity-0" aria-hidden="true" />

          <button
            onClick={finish}
            className="absolute bottom-8 right-6 z-10 rounded-sm border border-[color:var(--gold)]/40 px-5 py-2.5 text-[0.62rem] uppercase tracking-[0.3em] text-[color:var(--gold)] transition-colors hover:bg-[color:var(--gold)]/10 sm:bottom-10 sm:right-10"
          >
            Skip Intro
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function RingSvg({ id }: { id: string }) {
  return (
    <svg
      id={id}
      viewBox="0 0 120 120"
      className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.62 0.09 74)" />
          <stop offset="40%" stopColor="oklch(0.92 0.06 90)" />
          <stop offset="70%" stopColor="oklch(0.72 0.09 82)" />
          <stop offset="100%" stopColor="oklch(0.55 0.08 72)" />
        </linearGradient>
      </defs>
      <circle
        cx="60"
        cy="70"
        r="36"
        fill="none"
        stroke={`url(#${id}-grad)`}
        strokeWidth="7"
        style={{ filter: "drop-shadow(0 0 12px oklch(0.72 0.09 82 / 0.55))" }}
      />
      <g transform="translate(60 26)">
        <path d="M0 -13 L9 -2 L0 12 L-9 -2 Z" fill="oklch(0.97 0.02 90)" opacity="0.95" />
        <path d="M0 -13 L9 -2 L0 -2 Z" fill="oklch(0.88 0.03 88)" />
        <path d="M0 -2 L9 -2 L0 12 Z" fill="oklch(0.93 0.02 90)" />
      </g>
    </svg>
  );
}
