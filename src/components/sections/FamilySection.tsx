import { useState } from "react";
import * as motionReact from "motion/react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { Modal } from "@/components/ui-premium/Modal";
import type { FamilySide, InvitationData } from "@/data/invitation";

const { motion } = motionReact;

export function FamilySection({ data }: { data: InvitationData }) {
  const { family } = data;
  const [open, setOpen] = useState<FamilySide | null>(null);

  return (
    <section
      id="family"
      className="relative bg-[color:var(--sand)] px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Meet the family"
    >
      <SectionHeader eyebrow={family.eyebrow} title={family.title} intro={family.intro} />

      <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2">
        {family.sides.map((side, i) => (
          <motion.article
            key={side.id}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="paper lift relative flex flex-col items-center gap-5 border border-border px-8 py-14 text-center"
          >
            <div className="pointer-events-none absolute inset-3 border border-border/50" aria-hidden="true" />
            <span className="grid size-16 place-items-center rounded-full border border-border font-display text-2xl text-[color:var(--gold-deep)]">
              {side.title.charAt(0)}
            </span>
            <h3 className="text-3xl">{side.title}</h3>
            <p className="eyebrow">{side.subtitle}</p>
            <span className="gold-rule w-16" aria-hidden="true" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{side.description}</p>
            <PremiumButton variant="outline" className="mt-2" onClick={() => setOpen(side)}>
              View Members
            </PremiumButton>
          </motion.article>
        ))}
      </div>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        eyebrow={open?.subtitle}
        title={open?.title}
      >
        <ul className="flex flex-col divide-y divide-border/60">
          {open?.members.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-5 py-5"
            >
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                  className="size-16 shrink-0 rounded-full border border-border object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid size-16 shrink-0 place-items-center rounded-full border border-border bg-secondary font-display text-xl text-[color:var(--gold-deep)]"
                >
                  {m.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              )}
              <div className="text-left">
                <p className="font-display text-xl text-[color:var(--ink)]">{m.name}</p>
                <p className="eyebrow mt-1">{m.relation}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.intro}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Modal>
    </section>
  );
}
