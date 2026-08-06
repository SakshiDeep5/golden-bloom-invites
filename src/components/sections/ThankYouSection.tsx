import * as motionReact from "motion/react";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";


const { motion } = motionReact;

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: (i * 41) % 100,
  delay: (i % 7) * 1.6,
  dur: 13 + (i % 6) * 2,
  drift: ((i % 5) - 2) * 40,
  size: 8 + (i % 4) * 3,
}));

export function ThankYouSection({ data }: { data: InvitationData }) {
  const { closing, couple } = data;

  return (
    <section
      id="thank-you"
      className="relative overflow-hidden px-4 py-28 text-center sm:px-8 lg:py-36"
      style={{ background: "var(--gradient-ivory)" }}
      aria-label="Thank you"
    >
      <SectionDecor variant="thankyou" />


      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PETALS.map((p) => (
          <span
            key={p.id}
            className="absolute top-0 block rounded-[50%_0_50%_0] bg-[color:var(--gold)]/35"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              ["--drift" as string]: `${p.drift}px`,
              animation: `petal-fall ${p.dur}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-90px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto flex max-w-2xl flex-col items-center gap-8"
      >
        <div className="relative">
          <img
            src={closing.image}
            alt={closing.imageAlt}
            loading="lazy"
            width={1024}
            height={1280}
            className="aspect-[4/5] w-[17rem] rounded-t-full border border-border object-cover shadow-[var(--shadow-elegant)] sm:w-[21rem]"
          />
          <span className="pointer-events-none absolute inset-2 rounded-t-full border border-[color:var(--ivory)]/50" aria-hidden="true" />
        </div>

        <h2 className="gold-text text-6xl leading-none sm:text-7xl">{closing.title}</h2>
        <span className="gold-rule w-32" aria-hidden="true" />

        <p className="font-display text-3xl text-[color:var(--ink)] sm:text-4xl">
          {couple.brideFullName} <span className="text-[color:var(--gold)]">&amp;</span>{" "}
          {couple.groomFullName}
        </p>
        <time
          dateTime={couple.engagementDateISO}
          className="text-[0.68rem] uppercase tracking-[0.3em] text-[color:var(--gold-deep)]"
        >
          {couple.engagementDateLabel}
        </time>

        <p className="max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          {closing.note}
        </p>

        <blockquote className="mt-4 flex flex-col items-center gap-3">
          <p className="font-script text-3xl leading-snug text-[color:var(--ink)]/85 sm:text-4xl">
            {closing.quote}
          </p>
          <footer className="eyebrow">{closing.quoteAuthor}</footer>
        </blockquote>
      </motion.div>
    </section>
  );
}
