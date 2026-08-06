import * as motionReact from "motion/react";
import { CalendarDays, MapPin } from "lucide-react";
import { scrollToSection } from "@/hooks/useLenis";
import { personalize } from "@/hooks/useGuestName";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";

import background from "@/assets/background.jpg";

const { motion } = motionReact;

type Props = { data: InvitationData; guestName: string };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14, filter: "blur(5px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

/* ─── shared text shadow for legibility on the background ─── */
const textShadow = "0 0 14px rgba(255,248,230,0.8), 0 1px 4px rgba(255,248,230,0.9)";
const goldGlow = "0 0 10px rgba(200,160,80,0.55), 0 1px 3px rgba(180,138,68,0.4)";

export function WelcomeSection({ data, guestName }: Props) {
  const { welcome, couple } = data;

  return (
    <section
      id="welcome"
      className="relative grid min-h-dvh place-items-center overflow-hidden px-4 py-12 sm:py-20"
      style={{ background: "var(--gradient-ivory)" }}
      aria-label="Welcome"
    >
      <SectionDecor variant="welcome" />
      {/* existing section background veil — unchanged */}

      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-veil)" }}
        aria-hidden="true"
      />

      {/* ── Floral Invitation Card ── */}
      <motion.article
        initial={{ opacity: 0, y: 52, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        aria-label="Invitation card"
        style={{
          position: "relative",
          /* responsive: full width on mobile, capped on desktop */
          width: "min(680px, 96vw)",
          backgroundImage: `url(${background})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center top",
          aspectRatio: "3 / 4",
        }}
      >
        {/*
          Content sits inside the cream centre.
          Mobile: tighter padding, smaller spacing.
          Desktop: larger breathing room.
        */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            /* safe zone: 14% top, 17% sides, 10% bottom */
            padding: "14% 17% 10%",
            textAlign: "center",
          }}
        >
          {/* Sanskrit shlok
          <motion.p
            {...fadeUp(0.3)}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(0.7rem, 2.2vw, 0.9rem)",
              lineHeight: 1.6,
              whiteSpace: "pre-line",
              color: "rgba(45,42,38,0.88)",
              textShadow,
              marginBottom: "clamp(0.2rem, 0.8vw, 0.5rem)",
            }}
          > */}
          {/* {welcome.shlokSanskrit}
          </motion.p>
          <motion.p
            {...fadeUp(0.35)}
            style={{
              fontStyle: "italic",
              fontSize: "clamp(0.58rem, 1.8vw, 0.75rem)",
              color: "rgba(45,42,38,0.65)",
              textShadow,
              marginBottom: "clamp(0.5rem, 2vw, 1.2rem)",
            }}
          >
            {welcome.shlokMeaning}
          </motion.p> */}

          {/* eyebrow */}
          <motion.p
            {...fadeUp(0.4)}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(0.55rem, 1.6vw, 0.68rem)",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--gold-deep)",
              textShadow: goldGlow,
              marginBottom: "clamp(0.25rem, 1vw, 0.5rem)",
            }}
          >
            {personalize(`${welcome.greetingPrefix}, {Guest-Name}`, guestName)}
          </motion.p>

          {/* title */}
          <motion.h1
            {...fadeUp(0.45)}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.55rem, 5.5vw, 3rem)",
              lineHeight: 1.08,
              fontWeight: 400,
              letterSpacing: "-0.01em",
              background: "linear-gradient(135deg, #8B6A20 0%, #C8A14A 45%, #8B6A20 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 8px rgba(200,160,80,0.35))",
              marginBottom: "clamp(0.5rem, 2vw, 1rem)",
            }}
          >
            {welcome.title}
          </motion.h1>

          {/* divider 1 */}
          <motion.div {...fadeUp(0.5)} aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: "clamp(0.4rem, 1.5vw, 0.9rem)" }}>
            <span style={{ width: "clamp(18px,4vw,30px)", height: 1, background: "linear-gradient(90deg,transparent,#C8A14A)" }} />
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#C8A14A"><path d="M12 2L15 10L23 12L15 14L12 22L9 14L1 12L9 10L12 2Z" /></svg>
            <span style={{ width: "clamp(18px,4vw,30px)", height: 1, background: "linear-gradient(90deg,#C8A14A,transparent)" }} />
          </motion.div>

          {/* couple names */}
          <motion.p
            {...fadeUp(0.55)}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 3.8vw, 1.8rem)",
              color: "rgba(45,42,38,0.88)",
              textShadow,
              marginBottom: "clamp(0.4rem, 1.5vw, 0.9rem)",
            }}
          >
            {couple.brideFirstName}{" "}
            <span style={{ color: "var(--gold)", textShadow: goldGlow }}>&</span>{" "}
            {couple.groomFirstName}
          </motion.p>

          {/* divider 2 — moon */}
          <motion.div {...fadeUp(0.6)} aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: "clamp(0.7rem, 2.5vw, 1.5rem)" }}>
            <span style={{ width: "clamp(18px,4vw,30px)", height: 1, background: "linear-gradient(90deg,transparent,#C8A14A)" }} />
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#C8A14A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <span style={{ width: "clamp(18px,4vw,30px)", height: 1, background: "linear-gradient(90deg,#C8A14A,transparent)" }} />
          </motion.div>

          {/* 3-col info row — stacks on tiny screens */}
          <motion.div
            {...fadeUp(0.65)}
            style={{
              width: "100%",
              display: "grid",
              /* 3 columns with thin separators between */
              gridTemplateColumns: "1fr auto 1fr auto 1fr",
              alignItems: "start",
              gap: "clamp(4px,1.5vw,12px)",
              marginBottom: "clamp(0.7rem, 2.5vw, 1.5rem)",
            }}
          >
            {/* Date */}
            <InfoCol
              icon={<CalendarDays style={{ width: "clamp(14px,3.5vw,22px)", height: "clamp(14px,3.5vw,22px)", color: "#B68A44" }} strokeWidth={1.5} />}
              label="DATE"
              lines={[
                couple.engagementDateLabel.split(", ")[0] + ",",
                couple.engagementDateLabel.split(", ").slice(1).join(", "),
              ]}
            />

            {/* separator */}
            <div style={{ width: 1, alignSelf: "stretch", background: "linear-gradient(180deg,transparent,rgba(200,160,80,0.55),transparent)" }} />

            {/* Venue */}
            <InfoCol
              icon={
                <svg style={{ width: "clamp(14px,3.5vw,22px)", height: "clamp(14px,3.5vw,22px)" }} viewBox="0 0 24 24" fill="none" stroke="#B68A44" strokeWidth="1.5">
                  <path d="M12 2L15 8L21 9L16 14L18 20L12 17L6 20L8 14L3 9L9 8L12 2Z" />
                </svg>
              }
              label="VENUE"
              lines={[couple.venueShort.split(", ")[0] + ",", couple.venueShort.split(", ").slice(1).join(", ")]}
            />

            {/* separator */}
            <div style={{ width: 1, alignSelf: "stretch", background: "linear-gradient(180deg,transparent,rgba(200,160,80,0.55),transparent)" }} />

            {/* Time */}
            <InfoCol
              icon={<MapPin style={{ width: "clamp(14px,3.5vw,22px)", height: "clamp(14px,3.5vw,22px)", color: "#B68A44" }} strokeWidth={1.5} />}
              label="TIME"
              lines={["07:00 PM", "Onwards"]}
            />
          </motion.div>

          {/* divider 3 */}
          <motion.div {...fadeUp(0.7)} aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: "clamp(0.6rem, 2vw, 1.2rem)" }}>
            <span style={{ width: "clamp(24px,5vw,40px)", height: 1, background: "linear-gradient(90deg,transparent,#C8A14A)" }} />
            <svg width="7" height="7" viewBox="0 0 24 24" fill="#C8A14A"><circle cx="12" cy="12" r="10" /></svg>
            <span style={{ width: "clamp(24px,5vw,40px)", height: 1, background: "linear-gradient(90deg,#C8A14A,transparent)" }} />
          </motion.div>

          {/* CTA — luxury matte gold, fully inside card */}
          <motion.div {...fadeUp(0.8)}>
            <button
              id="welcome-cta"
              onClick={() => scrollToSection("hero")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(10px,2.2vw,16px) clamp(20px,5vw,40px)",
                background: "linear-gradient(135deg, #B68A44 0%, #D9BE7A 60%, #B68A44 100%)",
                backgroundSize: "200% auto",
                border: "none",
                cursor: "pointer",
                fontSize: "clamp(0.58rem,1.6vw,0.68rem)",
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#fff8ee",
                fontWeight: 500,
                outline: "none",
                boxShadow: "0 4px 18px rgba(184,138,68,0.3)",
                transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), background-position 0.4s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow = "0 10px 32px rgba(184,138,68,0.5)";
                el.style.backgroundPosition = "right center";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 4px 18px rgba(184,138,68,0.3)";
                el.style.backgroundPosition = "left center";
              }}
            >
              {welcome.ctaLabel}
            </button>
          </motion.div>
        </div>
      </motion.article>
    </section>
  );
}

function InfoCol({ icon, label, lines }: { icon: React.ReactNode; label: string; lines: string[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(2px,0.5vw,6px)" }}>
      {icon}
      <p style={{
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(0.5rem,1.4vw,0.6rem)",
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: "#B68A44",
        textShadow: goldGlow,
        fontWeight: 600,
      }}>
        {label}
      </p>
      {lines.map((l, i) => (
        <p key={i} style={{
          fontSize: "clamp(0.58rem,1.7vw,0.75rem)",
          color: "rgba(45,42,38,0.8)",
          textShadow,
          lineHeight: 1.4,
          textAlign: "center",
        }}>
          {l}
        </p>
      ))}
    </div>
  );
}
