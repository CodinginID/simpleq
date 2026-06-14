/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Mock data layer for SIMPELQ.
 * Backend belum tersedia — semua entitas di-seed di sini dan dikonsumsi via store.
 */

export type SantriStatus = "Aktif" | "Izin" | "Alpha" | "Nonaktif";
export type Gender = "L" | "P";

export interface Santri {
  id: string;
  name: string;
  kelas: string;
  gender: Gender;
  status: SantriStatus;
  juz: number;
  phone: string;
  wali: string;
  joinedAt: string; // ISO date
}

export type TxType = "masuk" | "keluar";

export interface Transaction {
  id: string;
  title: string;
  category: string;
  type: TxType;
  amount: number;
  date: string; // ISO datetime
}

export type HafalanStatus = "Lancar" | "Cukup" | "Latihan";

export interface Hafalan {
  id: string;
  santriId: string;
  santriName: string;
  juz: number;
  range: string;
  status: HafalanStatus;
  progress: number; // 0-100
  nilai: number; // 0-10
}

export interface Announcement {
  id: string;
  emoji: string;
  title: string;
  author: string;
  timeAgo: string;
  accent: "primary" | "orange";
}

export interface AppUser {
  name: string;
  role: string;
  nip: string;
  initials: string;
}

// Palet avatar deterministik agar warna konsisten antar render.
const AVATAR_COLORS = [
  "bg-primary",
  "bg-indigo-500",
  "bg-orange-500",
  "bg-rose-500",
  "bg-emerald-500",
  "bg-sky-500",
  "bg-violet-500",
];

export function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash << 5) - hash + seed.charCodeAt(i);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export const currentUser: AppUser = {
  name: "Ustadz Ahmad",
  role: "Kepala Lembaga",
  nip: "19850723 201001 1 012",
  initials: "UA",
};

export const seedSantri: Santri[] = [
  { id: "2024001", name: "Ahmad Fauzi", kelas: "Kelas A", gender: "L", status: "Aktif", juz: 15, phone: "0812-1111-0001", wali: "Bpk. Slamet", joinedAt: "2024-07-15" },
  { id: "2024002", name: "Siti Aisyah", kelas: "Kelas A", gender: "P", status: "Aktif", juz: 12, phone: "0812-1111-0002", wali: "Bpk. Hadi", joinedAt: "2024-07-15" },
  { id: "2024003", name: "Muhammad Rizki", kelas: "Kelas B", gender: "L", status: "Izin", juz: 10, phone: "0812-1111-0003", wali: "Bpk. Yusuf", joinedAt: "2024-07-16" },
  { id: "2024004", name: "Fatimah Nur", kelas: "Kelas A", gender: "P", status: "Aktif", juz: 18, phone: "0812-1111-0004", wali: "Bpk. Anwar", joinedAt: "2024-07-16" },
  { id: "2024005", name: "Zaid Arafah", kelas: "Kelas C", gender: "L", status: "Alpha", juz: 8, phone: "0812-1111-0005", wali: "Bpk. Karim", joinedAt: "2024-07-18" },
  { id: "2024006", name: "Khadijah Salma", kelas: "Kelas B", gender: "P", status: "Aktif", juz: 14, phone: "0812-1111-0006", wali: "Bpk. Rahman", joinedAt: "2024-07-20" },
  { id: "2024007", name: "Umar Hidayat", kelas: "Kelas C", gender: "L", status: "Aktif", juz: 6, phone: "0812-1111-0007", wali: "Bpk. Soleh", joinedAt: "2024-07-22" },
  { id: "2024008", name: "Aisyah Putri", kelas: "Kelas A", gender: "P", status: "Nonaktif", juz: 9, phone: "0812-1111-0008", wali: "Bpk. Hamid", joinedAt: "2024-08-01" },
];

export const seedTransactions: Transaction[] = [
  { id: "tx-001", title: "SPP Ahmad Fauzi", category: "SPP", type: "masuk", amount: 250000, date: "2025-06-15T08:30:00" },
  { id: "tx-002", title: "Gaji Ustadz Hafiz", category: "Operasional", type: "keluar", amount: 2500000, date: "2025-06-14T10:00:00" },
  { id: "tx-003", title: "Donasi Anonim", category: "Donasi", type: "masuk", amount: 500000, date: "2025-06-13T14:22:00" },
  { id: "tx-004", title: "SPP Siti Aisyah", category: "SPP", type: "masuk", amount: 250000, date: "2025-06-12T09:10:00" },
  { id: "tx-005", title: "Pembelian Alat Tulis", category: "Operasional", type: "keluar", amount: 350000, date: "2025-06-11T13:45:00" },
  { id: "tx-006", title: "Infaq Jumat", category: "Donasi", type: "masuk", amount: 1200000, date: "2025-06-10T11:30:00" },
];

export const seedHafalan: Hafalan[] = [
  { id: "hf-001", santriId: "2024001", santriName: "Ahmad Fauzi", juz: 30, range: "An-Naba' – An-Naas", status: "Lancar", progress: 85, nilai: 9.2 },
  { id: "hf-002", santriId: "2024002", santriName: "Siti Aisyah", juz: 29, range: "Al-Mulk – Al-Mursalat", status: "Cukup", progress: 72, nilai: 8.1 },
  { id: "hf-003", santriId: "2024003", santriName: "Muhammad Rizki", juz: 28, range: "Al-Mujadila – At-Tahrim", status: "Latihan", progress: 60, nilai: 7.0 },
  { id: "hf-004", santriId: "2024004", santriName: "Fatimah Nur", juz: 27, range: "Adz-Dzariyat – Al-Hadid", status: "Lancar", progress: 90, nilai: 9.5 },
  { id: "hf-005", santriId: "2024006", santriName: "Khadijah Salma", juz: 26, range: "Al-Ahqaf – Al-Fath", status: "Cukup", progress: 68, nilai: 7.8 },
];

export const seedAnnouncements: Announcement[] = [
  { id: "an-001", emoji: "🗓️", title: "Khataman Qur'an — Ahad 15 Juni 2025", author: "Kepala Lembaga", timeAgo: "2 jam lalu", accent: "orange" },
  { id: "an-002", emoji: "💰", title: "SPP Juni 2025 sudah dapat dibayar", author: "Bendahara", timeAgo: "1 hari lalu", accent: "primary" },
  { id: "an-003", emoji: "📚", title: "Pembagian Raport Semester Genap", author: "Tata Usaha", timeAgo: "3 hari lalu", accent: "primary" },
];

export const quickMenu = [
  { icon: "Users", label: "Data Santri", to: "/santri", tone: "bg-green-50 text-green-600 border-green-100" },
  { icon: "CalendarCheck", label: "Absensi", to: "/santri", tone: "bg-orange-50 text-orange-600 border-orange-100" },
  { icon: "BookOpen", label: "Hafalan", to: "/hafalan", tone: "bg-blue-50 text-blue-600 border-blue-100" },
  { icon: "Wallet", label: "Keuangan", to: "/keuangan", tone: "bg-red-50 text-red-600 border-red-100" },
  { icon: "GraduationCap", label: "E-Learning", to: "/hafalan", tone: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { icon: "FileText", label: "Raport", to: "/hafalan", tone: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  { icon: "MoonStar", label: "Sholat", to: "/", tone: "bg-amber-50 text-amber-600 border-amber-100" },
  { icon: "Megaphone", label: "Pengumuman", to: "/", tone: "bg-pink-50 text-pink-600 border-pink-100" },
] as const;
