/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, AlertTriangle, Zap, BookOpen } from "lucide-react";
import { Page } from "../components/Page";
import { PageHeader } from "../components/PageHeader";
import { TabToggle } from "../components/TabToggle";
import { Fab } from "../components/Fab";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ProgressBar } from "../components/ui/ProgressBar";
import { EmptyState } from "../components/ui/EmptyState";
import { Skeleton } from "../components/ui/Skeleton";
import { useStore } from "../store/useStore";
import type { Hafalan, HafalanStatus } from "../data/mockData";

const TABS = ["Setoran", "Murajaah", "Statistik"] as const;
type Tab = (typeof TABS)[number];

const statusConfig: Record<
  HafalanStatus,
  { tone: "green" | "amber" | "rose"; icon: typeof CheckCircle2; gradient: string; box: string }
> = {
  Lancar: { tone: "green", icon: CheckCircle2, gradient: "from-primary to-green-400", box: "bg-green-50 text-green-700 border-green-100" },
  Cukup: { tone: "amber", icon: Zap, gradient: "from-amber-400 to-amber-300", box: "bg-amber-50 text-amber-700 border-amber-100" },
  Latihan: { tone: "rose", icon: AlertTriangle, gradient: "from-rose-500 to-rose-400", box: "bg-rose-50 text-rose-700 border-rose-100" },
};

function HafalanCard({ h, onClick }: { h: Hafalan; onClick: () => void }) {
  const cfg = statusConfig[h.status];
  const Icon = cfg.icon;
  return (
    <motion.button
      layout
      whileHover={{ y: -3 }}
      onClick={onClick}
      className="text-left bg-surface rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow w-full"
    >
      <div className="flex justify-between items-start mb-5">
        <div className="flex gap-4">
          <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black border ${cfg.box}`}>
            <span className="text-xl leading-none tracking-tight">{h.juz}</span>
            <span className="text-[10px] uppercase tracking-widest mt-0.5">Juz</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg tracking-tight">{h.santriName}</h3>
            <p className="text-[11px] text-gray-500 mt-1 font-medium bg-gray-100 inline-block px-2 py-0.5 rounded-md">
              {h.range}
            </p>
          </div>
        </div>
        <Badge tone={cfg.tone}>
          <Icon className="w-3 h-3" aria-hidden="true" /> {h.status}
        </Badge>
      </div>
      <ProgressBar value={h.progress} gradient={cfg.gradient} label={`Progress hafalan ${h.santriName}`} />
      <div className="flex justify-between mt-3 text-[11px] font-bold">
        <span className="text-gray-500 tracking-wide">PROGRESS {h.progress}%</span>
        <span className={`px-2 py-0.5 rounded-md ${cfg.box}`}>NILAI: {h.nilai.toFixed(1)}</span>
      </div>
    </motion.button>
  );
}

export default function Hafalan() {
  const { hafalan, loading } = useStore();
  const pushToast = useStore((s) => s.pushToast);
  const [tab, setTab] = useState<Tab>("Setoran");

  const visible = useMemo(
    () => (tab === "Murajaah" ? hafalan.filter((h) => h.status === "Lancar") : hafalan),
    [hafalan, tab]
  );

  const avgProgress = hafalan.length
    ? Math.round(hafalan.reduce((s, h) => s + h.progress, 0) / hafalan.length)
    : 0;
  const avgNilai = hafalan.length
    ? (hafalan.reduce((s, h) => s + h.nilai, 0) / hafalan.length).toFixed(1)
    : "0";
  const counts = {
    Lancar: hafalan.filter((h) => h.status === "Lancar").length,
    Cukup: hafalan.filter((h) => h.status === "Cukup").length,
    Latihan: hafalan.filter((h) => h.status === "Latihan").length,
  };

  return (
    <Page className="relative">
      <PageHeader title="Monitoring Hafalan" subtitle="Setoran & Murajaah Santri" extraBottomPad />

      <div className="px-6 -mt-16 md:-mt-14 space-y-5 md:px-0 relative z-20">
        <TabToggle<Tab> tabs={TABS} active={tab} onChange={setTab} label="Tampilan hafalan" />

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-36 rounded-3xl" />
            ))}
          </div>
        ) : tab === "Statistik" ? (
          <Card className="p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/5 rounded-2xl p-5 text-center">
                <p className="text-3xl font-black text-primary tracking-tight">{avgProgress}%</p>
                <p className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-wide">Rata-rata Progress</p>
              </div>
              <div className="bg-accent/5 rounded-2xl p-5 text-center">
                <p className="text-3xl font-black text-accent tracking-tight">{avgNilai}</p>
                <p className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-wide">Rata-rata Nilai</p>
              </div>
            </div>
            <div className="space-y-4">
              {(Object.keys(counts) as HafalanStatus[]).map((status) => {
                const cfg = statusConfig[status];
                const pct = hafalan.length ? (counts[status] / hafalan.length) * 100 : 0;
                return (
                  <div key={status}>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-gray-600">{status}</span>
                      <span className="text-gray-400">{counts[status]} santri</span>
                    </div>
                    <ProgressBar value={pct} gradient={cfg.gradient} label={`Jumlah santri ${status}`} />
                  </div>
                );
              })}
            </div>
          </Card>
        ) : visible.length === 0 ? (
          <Card className="py-2">
            <EmptyState
              icon={BookOpen}
              title="Belum ada data"
              description="Tidak ada santri pada kategori ini untuk saat ini."
            />
          </Card>
        ) : (
          <div className="space-y-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:space-y-0">
            {visible.map((h) => (
              <HafalanCard
                key={h.id}
                h={h}
                onClick={() => pushToast(`Detail setoran ${h.santriName} (Juz ${h.juz})`, "info")}
              />
            ))}
          </div>
        )}
      </div>

      <Fab label="Input setoran hafalan" onClick={() => pushToast("Setoran baru dicatat (mock).")} />
    </Page>
  );
}
