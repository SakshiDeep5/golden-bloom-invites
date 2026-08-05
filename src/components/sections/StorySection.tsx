import { useState } from "react";
import * as motionReact from "motion/react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { Lightbox } from "@/components/ui-premium/Lightbox";
import { cn } from "@/lib/utils";
import type { InvitationData } from "@/data/invitation";

const { motion } = motionReact;

export function StorySection({ data }: { data: InvitationData }) {
  const { story } = data;
  const [index, setIndex] = useState<number | null>(null);

  const slides = story.milestones.map((m) => ({
    id: m.id,
    src: m.image,
    alt: m.alt,
    caption: `${m.title} · ${m.date}`,
  }));

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[color:var(--sand)] px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Our story"
    >
      <SectionHeader eyebrow={story.eyebrow} title={story.title} intro={story.intro} />

      <ol className="relative mx-auto mt-20 flex max-w-5xl flex-col gap-16 sm:gap-24">
        <span
          className="absolute left-6 top-0 hidden h-full w-px bg-[linear-gradient(180deg,transparent,var(--gold),transparent)] sm:left-1/2 sm:block"
          aria-hidden="true"
        />
        <span
          className="absolute left-[1.1rem] top-0 h-full w-px bg-[linear-gradient(180deg,transparent,var(--gold),transparent)] sm:hidden"
          aria-hidden="true"
        />

        {story.milestones.map((m, i) => {
          const flip = i % 2 === 1;
          return (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 48, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "relative grid items-center gap-6 pl-14 sm:gap-14 sm:pl-0 sm:grid-cols-2",
              )}
            >
              <span
                className="absolute left-[0.62rem] top-8 z-10 size-3 rounded-full border border-[color:var(--gold)] bg-card sm:left-1/2 sm:-translate-x-1/2"
                aria-hidden="true"
              />

              {/* polaroid */}
              <div className={cn("sm:pr-10", flip && "sm:order-2 sm:pl-10 sm:pr-0")}>
                <motion.button
                  whileHover={{ rotate: flip ? 1.4 : -1.4, y: -8 }}
                  transition={{ type: "tween", duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setIndex(i)}
                  aria-label={`Open photo: ${m.title}`}
                  className={cn(
                    "group block w-full max-w-sm bg-card p-3 pb-14 shadow-[var(--shadow-elegant)] outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    flip ? "-rotate-[1.6deg] sm:ml-0" : "rotate-[1.8deg]",
                  )}
                  style={{ willChange: "transform" }}
                >
                  <span className="torn-edge block overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.alt}
                      loading="lazy"
                      width={900}
                      height={1100}
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </span>
                  <span className="mt-4 block px-2 font-script text-2xl leading-tight text-[color:var(--ink)]/75">
                    {m.caption}
                  </span>
                </motion.button>
              </div>

              <div className={cn("sm:pl-10", flip && "sm:order-1 sm:pr-10 sm:pl-0 sm:text-right")}>
                <p className="eyebrow">{m.date}</p>
                <h3 className="mt-3 text-3xl sm:text-4xl">{m.title}</h3>
                <span
                  className={cn("gold-rule my-4 w-16", flip && "sm:ml-auto")}
                  aria-hidden="true"
                />
                <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {m.body}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      <Lightbox slides={slides} index={index} onClose={() => setIndex(null)} onIndexChange={setIndex} />
    </section>
  );
}
