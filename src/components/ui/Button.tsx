/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "white";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark shadow-md shadow-primary/20",
  secondary: "bg-surface text-gray-700 border-2 border-gray-100 hover:border-primary/30",
  ghost: "text-primary hover:bg-primary/10",
  danger: "bg-red-50 text-red-600 border border-red-100 hover:bg-red-100",
  white: "bg-white text-primary shadow-md hover:bg-gray-50",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs rounded-xl",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-base rounded-2xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-bold tracking-wide transition-all active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);
Button.displayName = "Button";
