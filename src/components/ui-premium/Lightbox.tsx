import * as React from "react";
import * as motionReact from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const { motion, AnimatePresence } = motionReact;

export type LightboxSlide = { id: string; src: string; alt: string; caption?: string };

type Props = {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
};

export function Lightbox({ slides, index, onClose, onIndexChange }: Props) {
  const open = index !== null;
  const touchX = React.useRef<number | null>(null);

  const go = React.useCallback(
    (dir: number) => {
      if (index === null) return;
      onIndexChange((index + dir + slides.length) % slides.length);
    },
    [index, slides.length, onIndexChange],
  );

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, go]);

  const slide = index !== null ? slides[index] : undefined;

  return (
    <AnimatePresence>
      {open && slide ? (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[color:var(--charcoal)]/95 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const end = e.changedTouches[0]?.clientX;
            if (end === undefined) return;
            const dx = end - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-primary/30 text-[color:var(--gold)] transition-colors hover:bg-primary/15"
          >
            <X className="size-5" />
          </button>

          <button
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute left-2 z-10 grid size-11 place-items-center rounded-full border border-primary/30 text-[color:var(--gold)] transition-colors hover:bg-primary/15 sm:left-8"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute right-2 z-10 grid size-11 place-items-center rounded-full border border-primary/30 text-[color:var(--gold)] transition-colors hover:bg-primary/15 sm:right-8"
          >
            <ChevronRight className="size-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.figure
              key={slide.id}
              initial={{ opacity: 0, scale: 0.97, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-[86dvh] max-w-[min(92vw,900px)] flex-col items-center gap-5"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="max-h-[70dvh] w-auto rounded-sm border border-primary/20 object-contain shadow-[var(--shadow-glow)]"
              />
              {slide.caption ? (
                <figcaption className="text-center font-display text-xl text-[color:var(--ivory)]">
                  {slide.caption}
                </figcaption>
              ) : null}
            </motion.figure>
          </AnimatePresence>

          <p className="absolute bottom-5 text-[0.65rem] uppercase tracking-[0.3em] text-[color:var(--gold)]/70">
            {(index ?? 0) + 1} / {slides.length}
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
