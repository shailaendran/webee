import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "whatsapp"
    | "shine"
    | "outline"
    | "soft";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const Comp: React.ElementType = asChild ? React.Fragment : "button";

    const baseStyles =
      "relative inline-flex items-center justify-center gap-2 font-body font-medium transition-all duration-300 ease-out disabled:opacity-50 disabled:pointer-events-none outline-none";

    const variants = {
      primary:
        "bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(245,200,76,0.35)] active:scale-95 rounded-full px-6 py-3",
      secondary:
        "border-2 border-deep-charcoal text-deep-charcoal bg-transparent hover:bg-deep-charcoal hover:text-white hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3",
      ghost:
        "text-deep-charcoal hover:bg-warm-white hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3",
      whatsapp:
        "bg-honey-yellow text-deep-charcoal hover:bg-honey-yellow-hover hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(245,200,76,0.35)] active:scale-95 rounded-full px-6 py-3 flex items-center gap-2",
      shine:
        "button-shine bg-honey-yellow text-deep-charcoal hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-5px_rgba(245,200,76,0.35)] active:scale-95 rounded-full px-6 py-3",
      outline: "button-outline rounded-full px-6 py-3 active:scale-95",
      soft:
        "border border-honey-yellow/25 bg-honey-yellow/15 text-deep-charcoal hover:bg-honey-yellow/30 hover:border-honey-yellow hover:-translate-y-0.5 active:scale-95 rounded-full px-6 py-3",
    };

    const sizes = {
      sm: "text-sm px-4 py-2",
      md: "text-base px-6 py-3",
      lg: "text-lg px-8 py-4",
    };

    return (
      <Comp
        ref={ref as React.Ref<HTMLButtonElement>}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {variant === "shine" || variant === "outline" ? (
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        ) : (
          children
        )}
      </Comp>
    );
  },
);

Button.displayName = "Button";
export default Button;