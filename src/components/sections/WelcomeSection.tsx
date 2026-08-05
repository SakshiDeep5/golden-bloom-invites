import * as motionReact from "motion/react";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { scrollToSection } from "@/hooks/useLenis";
import { personalize } from "@/hooks/useGuestName";
import type { InvitationData } from "@/data/invitation";

const { motion } = motionReact;

type Props = { data: InvitationData; guestName: string };

export function WelcomeSection({ data, guestName }: Props) {
  const { welcome, couple } = data;

  return (
    <section
      id="welcome"
      className="relative grid min-h-dvh place-items-center overflow-hidden px-4 py-20"
      style={{ background: "var(--gradient-ivory)" }}
      aria-label="Welcome"
    >
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--gradient-veil)" }} aria-hidden="true" />

      <motion.article
        initial={{ opacity: 0, y: 52, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="paper relative w-full max-w-2xl border border-border px-6 py-14 text-center shadow-[var(--shadow-elegant)] sm:px-14 sm:py-20"
      >
        <div className="pointer-events-none absolute inset-3 border border-border/60" aria-hidden="true" />
        <FloralCorner className="absolute left-2 top-2 size-20 sm:size-28" />
        <FloralCorner className="absolute right-2 top-2 size-20 rotate-90 sm:size-28" />
        <FloralCorner className="absolute bottom-2 right-2 size-20 rotate-180 sm:size-28" />
        <FloralCorner className="absolute bottom-2 left-2 size-20 -rotate-90 sm:size-28" />

        <div className="relative flex flex-col items-center gap-7">
          <Ganesha className="animate-floaty size-24 text-[color:var(--gold-deep)] sm:size-28" />

          <p className="whitespace-pre-line font-display text-lg leading-relaxed text-[color:var(--ink)]/85 sm:text-xl">
            {welcome.shlokSanskrit}
          </p>
          <p className="max-w-sm text-xs italic text-muted-foreground">{welcome.shlokMeaning}</p>

          <span className="gold-rule w-28" aria-hidden="true" />

          <p className="eyebrow">
            {personalize(`${welcome.greetingPrefix}, {Guest-Name}`, guestName)}
          </p>

          <h1 className="gold-text text-balance text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
            {welcome.title}
          </h1>

          <p className="font-display text-2xl text-[color:var(--ink)] sm:text-3xl">
            {couple.brideFirstName} <span className="text-[color:var(--gold)]">&amp;</span>{" "}
            {couple.groomFirstName}
          </p>

          <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground">
            <time dateTime={couple.engagementDateISO}>{couple.engagementDateLabel}</time>
            <p>{couple.venueShort}</p>
          </div>

          <PremiumButton size="lg" className="mt-2" onClick={() => scrollToSection("hero")}>
            {welcome.ctaLabel}
          </PremiumButton>
        </div>
      </motion.article>
    </section>
  );
}

function FloralCorner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      <g stroke="var(--gold)" strokeWidth="0.8" opacity="0.75">
        <path d="M8 92C8 52 30 24 70 12" />
        <path d="M14 88c6-26 22-42 46-52" />
        <circle cx="70" cy="12" r="3.5" fill="var(--gold)" opacity="0.5" />
        <circle cx="52" cy="26" r="2.4" fill="var(--gold)" opacity="0.4" />
        <circle cx="34" cy="46" r="2" fill="var(--gold)" opacity="0.35" />
        <path d="M30 60c-8-2-12-9-10-17 8 1 13 8 10 17Z" fill="var(--gold)" opacity="0.18" />
        <path d="M46 40c-8-2-12-9-10-17 8 1 13 8 10 17Z" fill="var(--gold)" opacity="0.14" />
      </g>
    </svg>
  );
}

function Ganesha({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="Lord Ganesha" role="img" fill="none">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="52" opacity="0.35" />
        <path d="M60 24c-4-7-1-13 0-15 1 2 4 8 0 15Z" fill="currentColor" opacity="0.35" />
        <path d="M60 26c14 0 23 9 23 21 0 6-2 10-5 14" />
        <path d="M60 26c-14 0-23 9-23 21 0 6 2 10 5 14" />
        <path d="M37 45c-9-3-16 2-16 10s6 12 13 10" opacity="0.9" />
        <path d="M83 45c9-3 16 2 16 10s-6 12-13 10" opacity="0.9" />
        <path d="M60 46c5 0 8 4 8 9 0 8-4 14-4 22 0 6 5 9 10 7" />
        <circle cx="51" cy="44" r="2" fill="currentColor" />
        <circle cx="69" cy="44" r="2" fill="currentColor" />
        <path d="M60 32v6" />
        <path d="M40 86c6-7 13-10 20-10s14 3 20 10" />
        <path d="M30 96h60" opacity="0.5" />
      </g>
    </svg>
  );
}
