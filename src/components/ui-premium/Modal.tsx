import * as React from "react";
import * as motionReact from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const { motion, AnimatePresence } = motionReact;

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string | undefined;
  eyebrow?: string | undefined;
  children: React.ReactNode;
  className?: string | undefined;
  labelledBy?: string | undefined;
};

export function Modal({ open, onClose, title, eyebrow, children, className }: Props) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <button
            aria-label="Close dialog"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[color:var(--charcoal)]/55 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "paper relative z-10 max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-xl border border-border shadow-[var(--shadow-elegant)] sm:rounded-sm",
              className,
            )}
          >
            <div className="pointer-events-none absolute inset-2 rounded-sm border border-border/50" aria-hidden="true" />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full text-[color:var(--ink)]/60 transition-colors hover:bg-secondary hover:text-[color:var(--ink)]"
            >
              <X className="size-4" />
            </button>
            <div className="relative px-6 py-10 sm:px-12 sm:py-14">
              {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
              {title ? (
                <h3 className="mb-6 text-3xl leading-tight sm:text-4xl">{title}</h3>
              ) : null}
              {children}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
