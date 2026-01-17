"use client";

import * as React from "react";
import { cn } from "@/lib/utils"; // We might need to create this util if not exists, standard for shadcn/tailwind projects
import { motion, HTMLMotionProps } from "framer-motion";

// Local cn function removed in favor of @/lib/utils import


interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  children: React.ReactNode;
}

// Wrapping motion.button
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", fullWidth, children, ...props }, ref) => {
    
    const variants = {
      primary: "bg-brand-primary text-white shadow-lg shadow-brand-primary/20 hover:shadow-brand-primary/40 border border-transparent",
      secondary: "bg-brand-secondary text-white shadow-md hover:bg-brand-secondary/90",
      outline: "border border-brand-primary text-brand-primary hover:bg-brand-primary/5",
      ghost: "text-text-main hover:bg-gray-100/50 hover:text-brand-primary",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-6 text-base",
      lg: "h-14 px-8 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-[var(--radius-xl)] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        {...(props as HTMLMotionProps<"button">)}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";

export { Button };
