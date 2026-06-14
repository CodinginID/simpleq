/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export function ProgressBar({
  value,
  gradient = "from-primary to-green-400",
  label,
}: {
  value: number;
  gradient?: string;
  label?: string;
}) {
  return (
    <div
      className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <motion.div
        className={cn("h-full rounded-full bg-gradient-to-r", gradient)}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}
