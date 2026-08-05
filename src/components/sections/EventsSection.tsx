import { useState } from "react";
import * as motionReact from "motion/react";
import { Cake, ChevronLeft, ChevronRight, Clock, Gem, MapPin, Shirt, Sparkles, CalendarDays } from "lucide-react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { cn } from "@/lib/utils";
import type { EventItem, InvitationData } from "@/data/invitation";

const { motion, AnimatePresence } = motionReact;

const ICONS = { sparkles: Sparkles, gem: Gem, cake: Cake } as const;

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
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72" style={{ background: "var(--gradient-veil)" }} aria-hidden="true" />

      <SectionHeader eyebrow={events.eyebrow} title={events.title} intro={events.intro} />

      {/* Desktop: centred carousel with adjacent previews */}
      <div className="relative mx-auto mt-16 hidden max-w-6xl items-stretch justify-center gap-6 lg:flex">
        {events.items.map((item, i) => {
          const offset = i - active;
          return (
            <motion.div
              key={item.id}
              animate={{
                scale: offset === 0 ? 1 : 0.9,
                opacity: offset === 0 ? 1 : 0.5,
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

      {/* Mobile / tablet: single card with swipe */}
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

      <div className="mt-10 flex items-center justify-center gap-5">
        <button
          onClick={() => go(-1)}
          aria-label="Previous event"
          className="grid size-11 place-items-center rounded-full border border-border text-[color:var(--ink)]/70 transition-colors hover:border-[color:var(--gold)] hover:text-[color:var(--ink)]"
        >
          <ChevronLeft className="size-4" />
        </button>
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
        <button
          onClick={() => go(1)}
          aria-label="Next event"
          className="grid size-11 place-items-center rounded-full border border-border text-[color:var(--ink)]/70 transition-colors hover:border-[color:var(--gold)] hover:text-[color:var(--ink)]"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

function EventCard({ item, highlighted }: { item: EventItem; highlighted?: boolean }) {
  const Icon = ICONS[item.icon] ?? Sparkles;
  return (
    <article
      className={cn(
        "glass lift flex h-full flex-col gap-5 rounded-sm p-8",
        highlighted && "shadow-[var(--shadow-glow)]",
      )}
    >
      <span className="grid size-14 place-items-center rounded-full border border-border bg-card/70 text-[color:var(--gold-deep)]">
        <Icon className="size-5" />
      </span>
      <h3 className="text-2xl leading-tight">{item.name}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      <span className="gold-rule" aria-hidden="true" />
      <dl className="flex flex-col gap-3 text-sm">
        <Row icon={<CalendarDays className="size-4" />} label="Date" value={item.date} />
        <Row icon={<Clock className="size-4" />} label="Time" value={item.time} />
        <Row icon={<MapPin className="size-4" />} label="Venue" value={item.venue} />
        <Row icon={<Shirt className="size-4" />} label="Dress code" value={item.dressCode} />
      </dl>
      <PremiumButton asChild variant="outline" className="mt-auto w-full">
        <a href={item.mapsUrl} target="_blank" rel="noopener noreferrer">
          View Location
        </a>
      </PremiumButton>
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
