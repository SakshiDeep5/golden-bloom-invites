import { useState } from "react";
import * as motionReact from "motion/react";
import { Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { Modal } from "@/components/ui-premium/Modal";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { Blessing, InvitationData } from "@/data/invitation";


const { motion } = motionReact;

export function BlessingsSection({ data }: { data: InvitationData }) {
  const { blessings } = data;
  const [items, setItems] = useState<Blessing[]>(blessings.items);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    // Backend hook: POST the blessing here, then refetch.
    setItems((prev) => [
      { id: `local-${Date.now()}`, name: name.trim(), message: message.trim() },
      ...prev,
    ]);
    setName("");
    setMessage("");
    setSuccess(true);
  };

  const track = [...items, ...items];

  return (
    <section
      id="blessings"
      className="relative overflow-hidden bg-background px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Blessings"
    >
      <SectionDecor variant="blessings" />
      <SectionHeader eyebrow={blessings.eyebrow} title={blessings.title} intro={blessings.intro} />


      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="paper mx-auto mt-14 flex max-w-xl flex-col gap-5 border border-border p-8 shadow-[var(--shadow-soft)] sm:p-10"
      >
        <div className="flex flex-col gap-2 text-left">
          <label htmlFor="blessing-name" className="eyebrow">
            Your Name
          </label>
          <input
            id="blessing-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={60}
            placeholder="e.g. Ananya Sharma"
            className="h-12 rounded-sm border border-input bg-card px-4 text-sm text-[color:var(--ink)] outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-[color:var(--gold)]"
          />
        </div>

        <div className="flex flex-col gap-2 text-left">
          <label htmlFor="blessing-message" className="eyebrow">
            Your Blessing
          </label>
          <textarea
            id="blessing-message"
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, blessings.maxLength))}
            required
            rows={4}
            maxLength={blessings.maxLength}
            placeholder="Write a few warm words for the couple…"
            className="resize-none rounded-sm border border-input bg-card p-4 text-sm leading-relaxed text-[color:var(--ink)] outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-[color:var(--gold)]"
          />
          <p className="text-right text-[0.7rem] text-muted-foreground">
            {message.length} / {blessings.maxLength}
          </p>
        </div>

        <PremiumButton type="submit" size="lg" className="self-center">
          {blessings.ctaLabel}
        </PremiumButton>
      </motion.form>

      {/* auto-scrolling blessing wall */}
      <div
        className="group relative mt-20 overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="marquee-track flex w-max gap-6 group-hover:[animation-play-state:paused]">
          {track.map((b, i) => (
            <article
              key={`${b.id}-${i}`}
              className="glass flex w-[19rem] shrink-0 flex-col gap-4 rounded-sm p-7 sm:w-[22rem]"
            >
              <Quote className="size-5 text-[color:var(--gold)]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[color:var(--ink)]/85">{b.message}</p>
              <span className="gold-rule w-12" aria-hidden="true" />
              <p className="font-display text-lg text-[color:var(--ink)]">{b.name}</p>
            </article>
          ))}
        </div>
      </div>

      <Modal open={success} onClose={() => setSuccess(false)} className="max-w-md">
        <div className="flex flex-col items-center gap-5 text-center">
          <h3 className="text-3xl">{blessings.successTitle}</h3>
          <span className="gold-rule w-16" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{blessings.successMessage}</p>
          <PremiumButton variant="outline" onClick={() => setSuccess(false)}>
            Close
          </PremiumButton>
        </div>
      </Modal>
    </section>
  );
}
