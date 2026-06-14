/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from "../../lib/utils";
import { avatarColor, initials as toInitials } from "../../data/mockData";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** override warna; default deterministik dari nama */
  color?: string;
}

const sizes = {
  sm: "w-10 h-10 text-sm rounded-xl",
  md: "w-14 h-14 text-lg rounded-2xl",
  lg: "w-28 h-28 text-4xl rounded-full",
};

export function Avatar({ name, size = "md", className, color }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center font-bold text-white shrink-0 shadow-sm",
        sizes[size],
        color ?? avatarColor(name),
        className
      )}
      aria-hidden="true"
    >
      {toInitials(name)}
    </div>
  );
}
