/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** elemen di kanan (tombol notifikasi, avatar, dll.) */
  actions?: ReactNode;
  /** konten tambahan di bawah judul (mis. grid statistik) */
  children?: ReactNode;
  /** ruang ekstra bawah agar kartu konten bisa overlap (-mt) */
  extraBottomPad?: boolean;
  center?: boolean;
}

/**
 * Header hijau melengkung khas SIMPELQ.
 * Sebelumnya di-copy-paste di 5 halaman — kini satu sumber kebenaran.
 */
export function PageHeader({
  title,
  subtitle,
  actions,
  children,
  extraBottomPad = false,
  center = false,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "bg-primary text-white relative overflow-hidden px-6 sm:px-8 pt-14 md:pt-12 md:mt-2 rounded-b-4xl md:rounded-4xl md:shadow-2xl md:shadow-primary/20",
        extraBottomPad ? "pb-24" : "pb-8 md:pb-12",
        center && "text-center"
      )}
    >
      {/* lingkaran dekoratif */}
      <div
        className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-48 h-48 bg-primary-dark/30 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"
        aria-hidden="true"
      />

      <div className={cn("relative z-10", children && "mb-8")}>
        <div className={cn("flex", center ? "flex-col items-center" : "justify-between items-start")}>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h1>
            {subtitle && (
              // text-white/80 — kontras tinggi & lolos WCAG AA, beda dgn primary-light lama
              <p className="text-white/80 font-medium text-sm md:text-base mt-1 tracking-wide">
                {subtitle}
              </p>
            )}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      </div>

      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}
