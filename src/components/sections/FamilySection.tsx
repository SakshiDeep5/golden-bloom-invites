import { useState } from "react";
import * as motionReact from "motion/react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { Modal } from "@/components/ui-premium/Modal";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { FamilySide, InvitationData } from "@/data/invitation";


const { motion } = motionReact;

/* ─── keyframes ─── */
const GLOW_CSS = `
@keyframes family-card-glow {
  0%, 100% { box-shadow: 0 0 0 1px rgba(200,164,92,0.22), 0 0 20px 4px rgba(200,164,92,0.12), 0 16px 48px -16px rgba(45,42,38,0.22); }
  50%       { box-shadow: 0 0 0 2px rgba(200,164,92,0.40), 0 0 36px 10px rgba(200,164,92,0.22), 0 16px 48px -16px rgba(45,42,38,0.22); }
}
`;

export function FamilySection({ data }: { data: InvitationData }) {
  const { family } = data;
  const [open, setOpen] = useState<FamilySide | null>(null);

  return (
    <section
      id="family"
      className="relative overflow-hidden bg-[color:var(--sand)] px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Meet the family"
    >
      <style>{GLOW_CSS}</style>
      <SectionDecor variant="family" />

      <SectionHeader eyebrow={family.eyebrow} title={family.title} intro={family.intro} />

      <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2">
        {family.sides.map((side, i) => (
          <motion.article
            key={side.id}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="paper relative flex flex-col items-center gap-5 px-8 py-14 text-center"
            style={{
              border: "1.5px solid rgba(200,164,92,0.38)",
              animation: "family-card-glow 4s ease-in-out infinite",
              transition: "border-color 0.5s",
              borderRadius: 0,
            }}
            whileHover={{ y: -6 }}
          >
            {/* inner inset border */}
            <div
              className="pointer-events-none absolute inset-3"
              aria-hidden="true"
              style={{ border: "1px solid rgba(200,164,92,0.2)" }}
            />

            {/* family initial badge */}
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: 64,
                height: 64,
                borderRadius: "50%",
                border: "1.5px solid rgba(200,164,92,0.5)",
                background: "rgba(200,164,92,0.07)",
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
                color: "var(--gold-deep)",
              }}
            >
              {side.title.charAt(0)}
            </span>

            <h3 className="text-3xl">{side.title}</h3>
            <p className="eyebrow">{side.subtitle}</p>
            <span className="gold-rule w-16" aria-hidden="true" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{side.description}</p>

            {/* ── glowing gold button ── */}
            <button
              id={`family-view-${side.id}`}
              onClick={() => setOpen(side)}
              style={{
                marginTop: 8,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 40px",
                background: "linear-gradient(135deg, #B68A44 0%, #D9BE7A 55%, #B68A44 100%)",
                backgroundSize: "200% auto",
                border: "none",
                cursor: "pointer",
                fontSize: "0.62rem",
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#fff8ee",
                fontWeight: 500,
                outline: "none",
                transition:
                  "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), background-position 0.4s ease",
                boxShadow: "0 4px 16px rgba(184,138,68,0.28), 0 0 10px rgba(200,164,92,0.18)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow =
                  "0 8px 28px rgba(184,138,68,0.55), 0 0 22px rgba(200,164,92,0.40)";
                el.style.backgroundPosition = "right center";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 4px 16px rgba(184,138,68,0.28), 0 0 10px rgba(200,164,92,0.18)";
                el.style.backgroundPosition = "left center";
              }}
            >
              View Members
            </button>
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
