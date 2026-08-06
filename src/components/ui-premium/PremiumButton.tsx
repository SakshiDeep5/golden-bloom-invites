import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import { cn } from "@/lib/utils";

const premiumButtonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-sans text-[0.7rem] uppercase tracking-[0.24em] transition-all duration-500 outline-none hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        solid:
          "bg-[image:var(--gradient-gold)] bg-[length:200%_auto] text-primary-foreground [animation:btn-glow-pulse_4.5s_ease-in-out_infinite] hover:bg-[position:100%_50%] hover:shadow-[0_12px_36px_-6px_oklch(0.601_0.093_74/0.65),0_0_28px_6px_oklch(0.719_0.086_82/0.55)]",
        outline:
          "border border-[color:var(--gold)]/45 bg-[color:var(--card)]/50 text-[color:var(--ink)] backdrop-blur-sm hover:border-[color:var(--gold)] hover:shadow-[0_0_22px_2px_oklch(0.719_0.086_82/0.4)]",
        ghost: "text-[color:var(--gold-deep)] hover:text-[color:var(--ink)]",
        onDark:
          "border border-primary/60 bg-primary/10 text-[color:var(--gold)] hover:bg-primary/20 hover:shadow-[0_0_26px_4px_oklch(0.719_0.086_82/0.45)]",
      },
      size: {
        sm: "h-9 px-5",
        md: "h-11 px-8",
        lg: "h-14 px-11 text-[0.75rem]",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);


export interface PremiumButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof premiumButtonVariants> {
  asChild?: boolean;
}

export const PremiumButton = React.forwardRef<HTMLButtonElement, PremiumButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(premiumButtonVariants({ variant, size }), className)} {...props}>
        {children}
      </Comp>
    );
  },
);
PremiumButton.displayName = "PremiumButton";

export { premiumButtonVariants };
