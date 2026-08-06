import { useState } from "react";
import * as motionReact from "motion/react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { Lightbox } from "@/components/ui-premium/Lightbox";
import { cn } from "@/lib/utils";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";


const { motion } = motionReact;

const SPAN: Record<string, string> = {
  tall: "row-span-2 aspect-[3/4] sm:aspect-auto",
  wide: "aspect-[4/3]",
  regular: "aspect-square",
};

export function GallerySection({ data }: { data: InvitationData }) {
  const { gallery } = data;
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden px-4 py-24 sm:px-8 lg:py-32"
      aria-label="Memories gallery"
    >
      <SectionDecor variant="gallery" />
      <SectionHeader eyebrow={gallery.eyebrow} title={gallery.title} intro={gallery.intro} tone="light" />


      <div className="mx-auto mt-16 grid max-w-5xl auto-rows-[minmax(0,_1fr)] grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {gallery.items.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIndex(i)}
            aria-label={`Open photo: ${item.caption}`}
            className={cn(
              "group relative overflow-hidden rounded-sm border border-border outline-none focus-visible:ring-2 focus-visible:ring-primary",
              SPAN[item.span],
            )}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="size-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
            />
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,oklch(0.298_0.026_63/0.65))] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-0 opacity-0 shadow-[inset_0_0_60px_oklch(0.72_0.09_82/0.5)] transition-opacity duration-700 group-hover:opacity-100" />
            <span className="pointer-events-none absolute bottom-4 left-4 translate-y-3 font-display text-lg text-[color:var(--ivory)] opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
              {item.caption}
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox
        slides={gallery.items.map((g) => ({ id: g.id, src: g.src, alt: g.alt, caption: g.caption }))}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </section>
  );
}
