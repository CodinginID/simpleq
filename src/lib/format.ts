/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const RUPIAH = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Rp 250.000 */
export function formatRupiah(value: number): string {
  return RUPIAH.format(value);
}

/** Rp 18,5jt — ringkas untuk kartu statistik */
export function formatRupiahShort(value: number): string {
  if (value >= 1_000_000) {
    const jt = value / 1_000_000;
    return `Rp ${jt.toFixed(1).replace(".", ",")}jt`;
  }
  if (value >= 1_000) return `Rp ${Math.round(value / 1000)}rb`;
  return formatRupiah(value);
}

const DATE_FMT = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" });
const TIME_FMT = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" });

/** 15 Jun 2025 • 08:30 */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return `${DATE_FMT.format(d)} • ${TIME_FMT.format(d)}`;
}

/** 15 Jun 2025 */
export function formatDate(iso: string): string {
  return DATE_FMT.format(new Date(iso));
}
