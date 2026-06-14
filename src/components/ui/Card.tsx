/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section";
}

/** Kartu permukaan standar — radius & shadow konsisten di seluruh app. */
export function Card({ className, children, as = "div", ...props }: CardProps) {
  const Comp = as;
  return (
    <Comp
      className={cn(
        "bg-surface rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
