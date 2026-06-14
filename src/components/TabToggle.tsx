/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { cn } from "../lib/utils";

interface TabToggleProps<T extends string> {
  tabs: readonly T[];
  active: T;
  onChange: (tab: T) => void;
  label: string;
}

/**
 * Segmented control dengan indikator geser (layoutId).
 * Pakai role=tab + aria-selected agar aksesibel.
 */
export function TabToggle<T extends string>({ tabs, active, onChange, label }: TabToggleProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="bg-gray-100 rounded-lg p-1.5 shadow-inner flex"
    >
      {tabs.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab)}
            className="flex-1 relative py-2.5 text-sm font-bold rounded-md transition-colors"
          >
            {isActive && (
              <motion.span
                layoutId={`tab-${label}`}
                className="absolute inset-0 bg-surface rounded-md shadow-sm"
                transition={{ type: "spring", damping: 30, stiffness: 350 }}
              />
            )}
            <span className={cn("relative z-10", isActive ? "text-gray-900" : "text-gray-500")}>
              {tab}
            </span>
          </button>
        );
      })}
    </div>
  );
}
