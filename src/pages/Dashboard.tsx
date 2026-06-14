/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Bell,
  Users,
  CalendarCheck,
  BookOpen,
  Wallet,
  GraduationCap,
  FileText,
  MoonStar,
  Megaphone,
  Smartphone,
  CheckCircle2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Page } from "../components/Page";
import { PageHeader } from "../components/PageHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Skeleton } from "../components/ui/Skeleton";
import { useStore } from "../store/useStore";
import { useInstallPrompt } from "../hooks/useInstallPrompt";
import { currentUser, quickMenu, seedAnnouncements } from "../data/mockData";

const MONTHLY = [
  { month: "Jan", in: 3.2, out: 2.1 },
  { month: "Feb", in: 4.1, out: 2.8 },
  { month: "Mar", in: 3.5, out: 3.0 },
  { month: "Apr", in: 5.0, out: 2.5 },
  { month: "Mei", in: 4.3, out: 3.2 },
  { month: "Jun", in: 5.2, out: 2.9 },
];
const CHART_MAX = Math.max(...MONTHLY.flatMap((d) => [d.in, d.out]));
const CHART_H = 64;

function MonthlyChart() {
  return (
    <div className="space-y-3">
      <div className="flex gap-5 text-[11px] font-bold text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[3px] bg-primary inline-block" />
          Pemasukan
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[3px] bg-red-400 inline-block" />
          Pengeluaran
        </span>
      </div>
      <div className="flex items-end gap-1.5" style={{ height: CHART_H + 18 }}>
        {MONTHLY.map((d) => (
          <div key={d.month} className="flex-1 flex flex-col items-center">
            <div className="flex items-end gap-0.5 w-full" style={{ height: CHART_H }}>
              <div
                className="flex-1 bg-primary/75 rounded-t-[3px] min-h-[4px]"
                style={{ height: Math.round((d.in / CHART_MAX) * CHART_H) }}
                title={`Pemasukan Rp ${d.in}jt`}
              />
              <div
                className="flex-1 bg-red-400/70 rounded-t-[3px] min-h-[4px]"
                style={{ height: Math.round((d.out / CHART_MAX) * CHART_H) }}
                title={`Pengeluaran Rp ${d.out}jt`}
              />
            </div>
            <span className="text-[9px] font-bold text-gray-400 mt-1.5">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const iconMap: Record<string, LucideIcon> = {
  Users,
  CalendarCheck,
  BookOpen,
  Wallet,
  GraduationCap,
  FileText,
  MoonStar,
  Megaphone,
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { loading, santri, hafalan } = useStore();
  const pushToast = useStore((s) => s.pushToast);
  const { canInstall, installed, promptInstall } = useInstallPrompt();

  const avgJuz = santri.length
    ? Math.round((santri.reduce((s, x) => s + x.juz, 0) / santri.length) * 10) / 10
    : 0;
  const aktif = santri.filter((s) => s.status === "Aktif").length;

  const stats = [
    { value: santri.length, label: "Santri" },
    { value: 18, label: "Pendidik" },
    { value: "94%", label: "Hadir" },
    { value: avgJuz, label: "Avg Juz" },
  ];

  const handleInstall = async () => {
    const res = await promptInstall();
    if (res === "unavailable") {
      pushToast("Buka menu browser › 'Tambahkan ke Layar Utama' untuk memasang.", "info");
    } else if (res === "accepted") {
      pushToast("Terima kasih! SIMPELQ sedang dipasang.");
    }
  };

  return (
    <Page>
      <PageHeader
        title={`${currentUser.name} ✨`}
        subtitle="Assalamu'alaikum, semoga harimu berkah"
        actions={
          <button
            onClick={() => pushToast("Belum ada notifikasi baru.", "info")}
            aria-label="Buka notifikasi"
            className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center relative hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10"
          >
            <Bell className="w-6 h-6 text-white" aria-hidden="true" />
            <span
              className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-primary"
              aria-hidden="true"
            />
          </button>
        }
      >
        <div className="grid grid-cols-4 gap-3 md:gap-5">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex flex-col items-center justify-center border border-white/10"
            >
              {loading ? (
                <Skeleton className="h-8 w-10 bg-white/20" />
              ) : (
                <span className="text-2xl font-bold tracking-tight">{s.value}</span>
              )}
              <span className="text-xs text-white/80 mt-1 font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </PageHeader>

      <div className="px-6 mt-8 space-y-6 md:space-y-8 md:px-0">
        {/* Quick Menu */}
        <Card as="section" className="p-6 md:p-8">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-6 tracking-tight">Menu Cepat</h2>
          <div className="grid grid-cols-4 gap-y-8 gap-x-2 md:gap-x-4">
            {quickMenu.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <button
                  key={idx}
                  onClick={() => navigate(item.to)}
                  className="flex flex-col items-center justify-center group focus-visible:outline-none"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.94 }}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 border ${item.tone} shadow-sm`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </motion.div>
                  <span className="text-[11px] font-semibold text-gray-600 text-center tracking-wide">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Monthly Chart */}
        <Card as="section" className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">Keuangan Bulanan</h2>
            <div className="flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/8 px-3 py-1.5 rounded-xl">
              <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
              2025
            </div>
          </div>
          <MonthlyChart />
        </Card>

        {/* Announcements */}
        <Card as="section" className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">Pengumuman</h2>
            <Button variant="ghost" size="sm" onClick={() => pushToast("Membuka semua pengumuman…", "info")}>
              Lihat semua
            </Button>
          </div>

          <div className="space-y-4">
            {seedAnnouncements.map((a) => (
              <button
                key={a.id}
                onClick={() => pushToast(`Membuka: ${a.title}`, "info")}
                className={`w-full text-left rounded-2xl p-5 border border-l-4 hover:shadow-md transition-shadow ${
                  a.accent === "orange"
                    ? "bg-orange-50/60 border-orange-100/60 border-l-orange-400"
                    : "bg-primary/5 border-primary/10 border-l-primary"
                }`}
              >
                <h3 className="font-bold text-gray-900 text-sm md:text-base flex items-center gap-3">
                  <span className="text-xl" aria-hidden="true">
                    {a.emoji}
                  </span>{" "}
                  {a.title}
                </h3>
                <p className="text-xs text-gray-500 mt-3 font-medium ml-8">
                  Oleh <span className="text-gray-700">{a.author}</span> • {a.timeAgo}
                </p>
              </button>
            ))}
          </div>
        </Card>

        {/* PWA Install Banner — hanya muncul bila relevan */}
        {!installed && (
          <div className="bg-gradient-to-r from-primary to-[#185e33] rounded-3xl p-5 md:p-6 flex items-center justify-between shadow-xl shadow-primary/20 mb-4 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                <Smartphone className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm md:text-base tracking-wide">Install SIMPELQ</h3>
                <p className="text-white/80 text-xs mt-0.5">
                  {canInstall ? "Akses cepat & offline dari layar utama" : "Tersedia sebagai aplikasi (PWA)"}
                </p>
              </div>
            </div>
            <Button variant="white" onClick={handleInstall}>
              Install
            </Button>
          </div>
        )}

        {installed && (
          <div className="flex items-center justify-center gap-2 text-sm text-primary font-bold py-2">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Aplikasi terpasang
          </div>
        )}

        {/* ringkasan kecil supaya hafalan terhubung */}
        {!loading && hafalan.length > 0 && (
          <p className="sr-only">{hafalan.length} catatan hafalan, {aktif} santri aktif.</p>
        )}
      </div>
    </Page>
  );
}
