import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#C8E64B]/35 bg-[#C8E64B]/12 text-[#C8E64B]",
        electric:
          "border-[#C8E64B]/40 bg-[#C8E64B]/10 text-[#C8E64B]",
        teal:
          "border-palette-teal/40 bg-palette-teal/15 text-palette-mint",
        cobalt:
          "border-palette-cerulean/40 bg-palette-cobalt/15 text-palette-cerulean",
        darkMuted:
          "border-white/12 bg-white/5 text-ink-slate",
        paper:
          "border-ink-charcoal/15 bg-paper-white text-ink-charcoal",
        paperAccent:
          "border-palette-cobalt/30 bg-palette-cerulean/10 text-palette-cobalt",
        paperLime:
          "border-ink-charcoal/15 bg-palette-lime/40 text-ink-charcoal",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

