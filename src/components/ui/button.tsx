import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-palette-lime focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-dark disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#C8E64B] text-[#0B0D0E] hover:bg-[#D4EF5E] shadow-[0_6px_22px_-6px_rgba(200,230,75,0.35)] hover:shadow-[0_10px_28px_-6px_rgba(212,239,94,0.48)] hover:-translate-y-0.5 active:translate-y-0",
        electric:
          "bg-[#C8E64B] text-[#0B0D0E] hover:bg-[#D4EF5E] shadow-[0_6px_22px_-6px_rgba(200,230,75,0.35)]",
        secondary:
          "bg-[#121516] text-[#EAECEF] border border-white/15 hover:border-[#C8E64B]/55 hover:bg-[#171B1D] hover:text-white",
        outline:
          "border border-white/20 bg-transparent text-[#EAECEF] hover:border-[#C8E64B] hover:text-[#C8E64B]",
        paper:
          "bg-ink-charcoal text-paper-white hover:bg-palette-cobalt hover:text-white",
        paperOutline:
          "border border-ink-charcoal/20 bg-white/80 text-ink-charcoal hover:border-palette-cobalt hover:text-palette-cobalt",
        ghost:
          "text-ink-silver hover:bg-white/8 hover:text-white",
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

