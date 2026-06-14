/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from "../lib/utils";

interface FilterChipsProps {
  options: readonly string[];
  active: string;
  onChange: (value: string) => void;
  label: string;
}

export function FilterChips({ options, active, onChange, label }: FilterChipsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0"
    >
      {options.map((opt) => {
        const isActive = opt === active;
        return (
          <button
            key={opt}
            aria-pressed={isActive}
            onClick={() => onChange(opt)}
            className={cn(
              "shrink-0 px-6 py-2.5 rounded-full text-sm font-bold border-2 transition-colors",
              isActive
                ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                : "bg-surface text-gray-600 border-gray-100 hover:border-primary/30"
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
