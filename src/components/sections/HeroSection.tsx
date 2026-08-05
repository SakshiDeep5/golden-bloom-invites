import { useRef } from "react";
import * as motionReact from "motion/react";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { scrollToSection } from "@/hooks/useLenis";
import type { InvitationData } from "@/data/invitation";

const { motion, useScroll, useTransform } = motionReact;

export function HeroSection({ data }: { data: InvitationData }) {
  const { couple } = data;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "10%"]);
  const petalY = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative overflow-hidden bg-background px-4 py-20 sm:px-8 lg:py-32"
      aria-label="Introduction"
    >
      <motion.div
        style={{ y: petalY }}
        className="pointer-events-none absolute -left-24 top-10 hidden text-[color:var(--gold)]/25 lg:block"
        aria-hidden="true"
      >
        <FloralSprig className="size-96" />
      </motion.div>
      <div
        className="pointer-events-none absolute right-[-10%] top-[-10%] size-[38rem] rounded-full opacity-60"
        aria-hidden="true"
        style={{ background: "var(--gradient-veil)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* image first on mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04, filter: "blur(14px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-1 lg:order-2"
        >
          <div className="relative overflow-hidden rounded-t-[14rem] border border-border shadow-[var(--shadow-elegant)]">
            <motion.img
              style={{ y: imageY }}
              src={couple.portrait}
              alt={couple.portraitAlt}
              width={1024}
              height={1280}
              fetchPriority="high"
              className="aspect-[4/5] w-full scale-110 object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,oklch(0.298_0.026_63/0.28))]" />
          </div>
          <div className="pointer-events-none absolute inset-3 rounded-t-[13rem] border border-[color:var(--ivory)]/40" aria-hidden="true" />
          <div
            className="animate-floaty absolute -bottom-6 -left-6 hidden size-28 rounded-full border border-border bg-card/80 backdrop-blur-sm sm:grid sm:place-items-center"
            aria-hidden="true"
          >
            <span className="font-display text-3xl text-[color:var(--gold-deep)]">
              {couple.brideFirstName[0]}&amp;{couple.groomFirstName[0]}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="order-2 flex flex-col items-start gap-6 lg:order-1"
        >
          <span className="eyebrow">{couple.tagline}</span>
          <h1 className="text-balance text-5xl leading-[0.98] sm:text-6xl lg:text-[5.2rem]">
            {couple.brideFirstName}
            <span className="mx-3 font-script text-[color:var(--gold)]">&amp;</span>
            <br className="hidden sm:block" />
            {couple.groomFirstName}
          </h1>
          <span className="gold-rule w-32" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--ink)]/80">
            <time dateTime={couple.engagementDateISO}>{couple.engagementDateLabel}</time>
            <span className="hidden text-[color:var(--gold)] sm:inline">·</span>
            <span>{couple.venueShort}</span>
          </div>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            {couple.description}
          </p>
          <PremiumButton size="lg" onClick={() => scrollToSection("events")}>
            View Events
          </PremiumButton>
        </motion.div>
      </div>
    </section>
  );
}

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
      </g>
    </svg>
  );
}
