/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from "../../lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse bg-gray-200/70 rounded-2xl", className)} aria-hidden="true" />;
}

/** Skeleton baris daftar (santri / transaksi). */
export function ListItemSkeleton() {
  return (
    <div className="p-5 flex items-center gap-4">
      <Skeleton className="w-14 h-14 rounded-2xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-3/4" />
      </div>
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
  );
}
