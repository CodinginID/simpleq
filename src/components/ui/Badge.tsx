/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type Tone = "green" | "orange" | "red" | "amber" | "rose" | "gray" | "primary";

const tones: Record<Tone, string> = {
  green: "bg-green-100/80 text-green-700",
  orange: "bg-orange-100/80 text-orange-700",
  red: "bg-red-100/80 text-red-700",
  amber: "bg-amber-50 text-amber-700 border border-amber-100",
  rose: "bg-rose-50 text-rose-700 border border-rose-100",
  gray: "bg-gray-100/80 text-gray-600",
  primary: "bg-primary/10 text-primary",
};

export function Badge({
  tone = "gray",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
