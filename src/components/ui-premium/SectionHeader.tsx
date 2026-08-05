import * as motionReact from "motion/react";
import { cn } from "@/lib/utils";

const { motion } = motionReact;

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "ink" | "light";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "ink",
  className,
}: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2
        className={cn(
          "text-balance text-4xl leading-[1.08] sm:text-5xl md:text-[3.4rem]",
          tone === "light" && "text-[color:var(--ivory)]",
        )}
      >
        {title}
      </h2>
      <span
        className={cn("gold-rule w-24", align === "center" ? "mx-auto" : "")}
        aria-hidden="true"
      />
      {intro ? (
        <p
          className={cn(
            "max-w-xl text-pretty text-sm leading-relaxed sm:text-base",
            tone === "light" ? "text-[color:var(--ivory)]/70" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </motion.header>
  );
}
