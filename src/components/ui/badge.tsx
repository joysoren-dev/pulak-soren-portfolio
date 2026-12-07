import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#F59E0B]/45 bg-[#F59E0B]/12 text-[#D97706] dark:text-[#FCD34D]",
        cyan: "border-[#06B6D4]/45 bg-[#06B6D4]/12 text-[#0891B2] dark:text-[#22D3EE]",
        coral:
          "border-[#F43F5E]/40 bg-[#F43F5E]/12 text-[#E11D48] dark:text-[#FB7185]",
        muted:
          "border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-muted)]",
        success:
          "border-emerald-500/40 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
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
