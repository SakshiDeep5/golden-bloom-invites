import * as motionReact from "motion/react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";

import contactFemale from "@/assets/contact-female.jpg";
import contactMale from "@/assets/contact-male.jpg";

const { motion } = motionReact;

/* Map contact card IDs to their avatar images */
const AVATARS: Record<string, string> = {
  "family-coordinator": contactFemale,
  "hotel-coordinator": contactMale,
};

export function ContactVenueSection({ data }: { data: InvitationData }) {
  const { contact } = data;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[color:var(--sand)] px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Contact and venue"
    >
      <SectionDecor variant="contact" />
      <SectionHeader eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />


      <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
        {contact.cards.map((c, i) => (
          <motion.article
            key={c.id}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.85, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass lift flex flex-col gap-4 rounded-2xl p-8"
            style={{
              border: "1px solid rgba(200,164,92,0.28)",
            }}
          >
            {/* ── Avatar + name row ── */}
            <div className="flex items-center gap-5">
              <div
                style={{
                  position: "relative",
                  flexShrink: 0,
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  padding: 2,
                  background: "linear-gradient(135deg, #B68A44, #D9BE7A, #B68A44)",
                  boxShadow: "0 0 16px 4px rgba(200,164,92,0.28)",
                }}
              >
                <img
                  src={AVATARS[c.id]}
                  alt={c.name}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    objectFit: "cover",
                    display: "block",
                    border: "2px solid rgba(255,252,240,0.9)",
                  }}
                />
              </div>

              <div>
                <p className="eyebrow text-[0.6rem]">{c.role}</p>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    background: "linear-gradient(135deg, #8B6A20 0%, #C8A14A 50%, #8B6A20 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    lineHeight: 1.2,
                  }}
                >
                  {c.name}
                </h3>
              </div>
            </div>

            <span className="gold-rule w-14" aria-hidden="true" />

            <ul className="flex flex-col gap-2 text-sm text-[color:var(--ink)]/85">
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-[color:var(--gold)]" aria-hidden="true" />
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hover:text-[color:var(--gold-deep)]">
                  {c.phone}
                </a>
              </li>
              {c.email ? (
                <li className="flex items-center gap-3">
                  <Mail className="size-4 text-[color:var(--gold)]" aria-hidden="true" />
                  <a href={`mailto:${c.email}`} className="break-all hover:text-[color:var(--gold-deep)]">
                    {c.email}
                  </a>
                </li>
              ) : null}
            </ul>

            <div className="mt-2 flex flex-wrap gap-3">
              <PremiumButton asChild size="sm">
                <a href={`tel:${c.phone.replace(/\s/g, "")}`}>Call</a>
              </PremiumButton>
              <PremiumButton asChild size="sm" variant="outline">
                <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" />
                  WhatsApp
                </a>
              </PremiumButton>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.article
        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-8 grid max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-elegant)] md:grid-cols-2"
      >
        <img
          src={contact.venue.image}
          alt={`${contact.venue.name} venue`}
          loading="lazy"
          width={1200}
          height={750}
          className="h-64 w-full object-cover md:h-full"
        />
        <div className="flex flex-col items-start gap-4 p-8 sm:p-10">
          <p className="eyebrow">The Venue</p>
          <h3 className="text-3xl leading-tight">{contact.venue.name}</h3>
          <span className="gold-rule w-16" aria-hidden="true" />
          <p className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-[color:var(--gold)]" aria-hidden="true" />
            {contact.venue.address}
          </p>
          <PremiumButton asChild className="mt-2">
            <a href={contact.venue.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </PremiumButton>
        </div>
      </motion.article>
    </section>
  );
}
