import { useState } from "react";
import * as motionReact from "motion/react";
import { Cake, ChevronLeft, ChevronRight, Clock, Gem, MapPin, Shirt, Sparkles, CalendarDays } from "lucide-react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { cn } from "@/lib/utils";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { EventItem, InvitationData } from "@/data/invitation";


const { motion, AnimatePresence } = motionReact;

const ICONS = { sparkles: Sparkles, gem: Gem, cake: Cake } as const;

const GLOW_CSS = `
@keyframes gold-frame-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(200,164,92,0), 0 0 18px 4px rgba(200,164,92,0.15), 0 20px 50px -16px rgba(45,42,38,0.24); }
  50%       { box-shadow: 0 0 0 2px rgba(200,164,92,0.15), 0 0 30px 8px rgba(200,164,92,0.25), 0 20px 50px -16px rgba(45,42,38,0.24); }
}
@keyframes gold-frame-pulse-active {
  0%, 100% { box-shadow: 0 0 0 1px rgba(200,164,92,0.40), 0 0 28px 8px rgba(200,164,92,0.28), 0 30px 72px -20px rgba(45,42,38,0.35); }
  50%       { box-shadow: 0 0 0 2px rgba(200,164,92,0.60), 0 0 44px 14px rgba(200,164,92,0.42), 0 30px 72px -20px rgba(45,42,38,0.35); }
}
`;

export function EventsSection({ data }: { data: InvitationData }) {
  const { events } = data;
  const [active, setActive] = useState(1);
  const total = events.items.length;
  const go = (dir: number) => setActive((a) => (a + dir + total) % total);

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-background px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Events"
    >
      <style>{GLOW_CSS}</style>
      <SectionDecor variant="events" />


      <SectionHeader eyebrow={events.eyebrow} title={events.title} intro={events.intro} />

      {/* Desktop carousel */}
      <div className="relative mx-auto mt-16 hidden max-w-6xl items-stretch justify-center gap-6 lg:flex">
        {events.items.map((item, i) => {
          const offset = i - active;
          return (
            <motion.div
              key={item.id}
              animate={{
                scale: offset === 0 ? 1 : 0.9,
                opacity: offset === 0 ? 1 : 0.52,
                filter: offset === 0 ? "blur(0px)" : "blur(1.5px)",
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-[22rem] shrink-0"
              onClick={() => setActive(i)}
            >
              <EventCard item={item} highlighted={offset === 0} />
            </motion.div>
          );
        })}
      </div>

      {/* Mobile single card */}
      <div className="relative mx-auto mt-14 max-w-md lg:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={events.items[active]?.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_: unknown, info: { offset: { x: number } }) => {
              if (info.offset.x < -60) go(1);
              if (info.offset.x > 60) go(-1);
            }}
          >
            {events.items[active] ? <EventCard item={events.items[active]} highlighted /> : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* nav dots */}
      <div className="mt-10 flex items-center justify-center gap-5">
        <NavArrow onClick={() => go(-1)} label="Previous event" dir="left" />
        <div className="flex items-center gap-2">
          {events.items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActive(i)}
              aria-label={`Show ${item.name}`}
              aria-current={i === active}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === active ? "w-8 bg-[color:var(--gold)]" : "w-1.5 bg-border",
              )}
            />
          ))}
        </div>
        <NavArrow onClick={() => go(1)} label="Next event" dir="right" />
      </div>
    </section>
  );
}

function NavArrow({ onClick, label, dir }: { onClick: () => void; label: string; dir: "left" | "right" }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        display: "grid",
        placeItems: "center",
        width: 44,
        height: 44,
        borderRadius: "50%",
        border: "1px solid rgba(200,164,92,0.35)",
        background: "transparent",
        color: "var(--ink)",
        cursor: "pointer",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLButtonElement;
        el.style.borderColor = "var(--gold)";
        el.style.boxShadow = "0 0 12px 2px rgba(200,164,92,0.3)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLButtonElement;
        el.style.borderColor = "rgba(200,164,92,0.35)";
        el.style.boxShadow = "none";
      }}
    >
      {dir === "left" ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
    </button>
  );
}

function EventCard({ item, highlighted }: { item: EventItem; highlighted?: boolean }) {
  const Icon = ICONS[item.icon] ?? Sparkles;
  return (
    <article
      className="lift relative flex h-full flex-col gap-5 overflow-hidden p-8"
      style={{
        borderRadius: "24px",
        background: highlighted
          ? "linear-gradient(160deg, rgba(255,253,247,0.94) 0%, rgba(252,241,220,0.88) 55%, rgba(255,250,238,0.94) 100%)"
          : "linear-gradient(160deg, rgba(255,253,248,0.8) 0%, rgba(248,240,226,0.72) 100%)",
        backdropFilter: "blur(16px) saturate(150%)",
        border: highlighted
          ? "1.5px solid rgba(200,164,92,0.7)"
          : "1px solid rgba(200,164,92,0.3)",
        animation: highlighted
          ? "gold-frame-pulse-active 3s ease-in-out infinite"
          : "gold-frame-pulse 4s ease-in-out infinite",
        transition: "border-color 0.6s, box-shadow 0.6s",
      }}
    >
      {/* top gold gradient hairline */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          insetInline: 0,
          top: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, #E0C387, #8B6A20, #E0C387, transparent)",
          opacity: highlighted ? 1 : 0.55,
        }}
      />
      {/* watermark mandala */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        style={{ position: "absolute", right: -46, top: -46, width: 210, height: 210, color: "var(--gold)", opacity: highlighted ? 0.14 : 0.08 }}
        fill="none"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="26" ry="86" stroke="currentColor" strokeWidth="0.7" transform={`rotate(${i * 12.85} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="94" stroke="currentColor" strokeWidth="0.5" />
      </svg>
      {/* corner ornaments */}
      <span aria-hidden="true" style={{ position: "absolute", top: 14, left: 14, width: 16, height: 16, borderTop: "1px solid rgba(200,164,92,0.55)", borderLeft: "1px solid rgba(200,164,92,0.55)", borderTopLeftRadius: 8 }} />
      <span aria-hidden="true" style={{ position: "absolute", bottom: 14, right: 14, width: 16, height: 16, borderBottom: "1px solid rgba(200,164,92,0.55)", borderRight: "1px solid rgba(200,164,92,0.55)", borderBottomRightRadius: 8 }} />

      {/* icon badge */}
      <span
        style={{
          position: "relative",
          display: "grid",
          placeItems: "center",
          width: 60,
          height: 60,
          borderRadius: "50%",
          border: "1px solid rgba(200,164,92,0.6)",
          background: "radial-gradient(circle at 32% 28%, rgba(255,250,232,0.95), rgba(233,206,150,0.55))",
          color: "#8B6A20",
          boxShadow: "0 0 22px -2px rgba(200,164,92,0.55), inset 0 1px 0 rgba(255,255,255,0.8)",
        }}
      >
        <Icon className="size-5" />
      </span>

      {/* heading — glowing gold */}
      <h3
        style={{
          position: "relative",
          fontFamily: "var(--font-display)",
          fontSize: "1.65rem",
          lineHeight: 1.15,
          backgroundImage: "linear-gradient(105deg, #6B5533 0%, #B8904A 28%, #E7CE96 50%, #B8904A 72%, #6B5533 100%)",
          backgroundSize: "220% auto",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 10px rgba(200,160,80,0.4))",
          animation: "heading-shimmer 9s linear infinite",
        }}
      >
        {item.name}
      </h3>

      <p className="relative text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      <span className="gold-rule" aria-hidden="true" />

      <dl className="relative flex flex-col gap-3 text-sm">
        <Row icon={<CalendarDays className="size-4" />} label="Date" value={item.date} />
        <Row icon={<Clock className="size-4" />} label="Time" value={item.time} />
        <Row icon={<MapPin className="size-4" />} label="Venue" value={item.venue} />
        <Row icon={<Shirt className="size-4" />} label="Dress code" value={item.dressCode} />
      </dl>


      {/* capsule gold button */}
      <a
        href={item.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        id={`event-location-${item.id}`}
        style={{
          marginTop: "auto",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          padding: "13px 24px",
          background: "linear-gradient(135deg, #B68A44 0%, #D9BE7A 55%, #B68A44 100%)",
          backgroundSize: "200% auto",
          border: "none",
          borderRadius: "9999px",           /* capsule shape */
          cursor: "pointer",
          fontSize: "0.62rem",
          fontFamily: "var(--font-sans)",
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "#fff8ee",
          fontWeight: 500,
          textDecoration: "none",
          outline: "none",
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), background-position 0.4s ease",
          boxShadow: "0 4px 18px rgba(184,138,68,0.22)",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.transform = "translateY(-3px)";
          el.style.boxShadow = "0 8px 28px rgba(184,138,68,0.5), 0 0 14px rgba(200,164,92,0.3)";
          el.style.backgroundPosition = "right center";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.transform = "translateY(0)";
          el.style.boxShadow = "0 4px 18px rgba(184,138,68,0.22)";
          el.style.backgroundPosition = "left center";
        }}
      >
        View Location
      </a>
    </article>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-[color:var(--gold)]">{icon}</span>
      <div>
        <dt className="sr-only">{label}</dt>
        <dd className="text-[color:var(--ink)]/85">{value}</dd>
      </div>
    </div>
  );
}
