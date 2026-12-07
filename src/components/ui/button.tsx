import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--studio-bg)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-[#0D0E12] shadow-[0_8px_24px_-6px_rgba(245,158,11,0.42)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0",
        cyan: "bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] text-[#0D0E12] shadow-[0_8px_24px_-6px_rgba(6,182,212,0.4)] hover:brightness-110 hover:-translate-y-0.5",
        secondary:
          "bg-[var(--studio-surface)] text-[var(--studio-text)] border border-[var(--studio-border)] hover:border-[#F59E0B]/70 hover:bg-[var(--studio-elevated)]",
        outline:
          "border border-[var(--studio-border)] bg-transparent text-[var(--studio-text)] hover:border-[#06B6D4] hover:text-[#06B6D4]",
        destructive:
          "bg-rose-500/15 text-rose-500 border border-rose-500/35 hover:bg-rose-500/25",
        ghost:
          "text-[var(--studio-muted)] hover:bg-[var(--studio-elevated)] hover:text-[var(--studio-text)]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-12 px-7 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
