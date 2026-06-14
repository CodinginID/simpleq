/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { type InputHTMLAttributes, type SelectHTMLAttributes, useId } from "react";
import { cn } from "../../lib/utils";

const base =
  "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:border-primary focus:bg-white transition-colors";

export function TextField({
  label,
  error,
  className,
  ...props
}: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        className={cn(base, error && "border-red-400 bg-red-50 focus:border-red-500", className)}
        {...props}
      />
      {error && <p className="text-xs font-semibold text-red-600 mt-1.5">{error}</p>}
    </div>
  );
}

export function SelectField({
  label,
  children,
  className,
  ...props
}: { label: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
        {label}
      </label>
      <select id={id} className={cn(base, "appearance-none cursor-pointer", className)} {...props}>
        {children}
      </select>
    </div>
  );
}
