import { useState } from "react";
import * as motionReact from "motion/react";
import { Heart } from "lucide-react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { Modal } from "@/components/ui-premium/Modal";
import type { InvitationData } from "@/data/invitation";

const { motion } = motionReact;

const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  x: (i * 37) % 100,
  delay: (i % 9) * 0.06,
  rotate: (i * 47) % 360,
  scale: 0.6 + ((i % 4) * 0.22),
}));

export function RsvpSection({ data }: { data: InvitationData }) {
  const { rsvp } = data;
  const [open, setOpen] = useState(false);

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-[color:var(--sand)] px-4 py-24 text-center sm:px-8 lg:py-32"
      aria-label="RSVP"
    >
      <SectionHeader eyebrow={rsvp.eyebrow} title={rsvp.title} intro={rsvp.intro} />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12"
      >
        <PremiumButton size="lg" onClick={() => setOpen(true)}>
          <Heart className="size-4" />
          {rsvp.ctaLabel}
        </PremiumButton>
      </motion.div>

      <Modal open={open} onClose={() => setOpen(false)} className="max-w-lg">
        <div className="relative flex flex-col items-center gap-6 text-center">
          <div className="pointer-events-none absolute inset-x-0 -top-8 h-40 overflow-hidden" aria-hidden="true">
            {CONFETTI.map((c) => (
              <motion.span
                key={c.id}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 170, opacity: [0, 1, 0], rotate: c.rotate }}
                transition={{ duration: 2.4, delay: c.delay, ease: "easeIn" }}
                className="absolute top-0 block h-2 w-1 rounded-full bg-[color:var(--gold)]"
                style={{ left: `${c.x}%`, scale: c.scale }}
              />
            ))}
          </div>

          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.12, 1], opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative grid size-20 place-items-center rounded-full border border-border text-[color:var(--gold-deep)] shadow-[var(--shadow-glow)]"
          >
            <Heart className="size-8 fill-current" />
          </motion.span>

          <h3 className="text-3xl sm:text-4xl">{rsvp.thankYouTitle}</h3>
          <span className="gold-rule w-20" aria-hidden="true" />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {rsvp.thankYouMessage}
          </p>
          <p className="font-script text-3xl text-[color:var(--gold-deep)]">
            {data.couple.brideFirstName} &amp; {data.couple.groomFirstName}
          </p>
          <PremiumButton variant="outline" onClick={() => setOpen(false)}>
            Close
          </PremiumButton>
        </div>
      </Modal>
    </section>
  );
}
