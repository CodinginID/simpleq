/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Users,
  Wallet,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Page } from "../components/Page";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";

interface NotifItem {
  icon: LucideIcon;
  title: string;
  desc: string;
  key: string;
}

const ITEMS: NotifItem[] = [
  {
    icon: Wallet,
    title: "Pengingat SPP",
    desc: "Notifikasi ketika ada SPP yang belum dibayar",
    key: "spp",
  },
  {
    icon: BookOpen,
    title: "Setoran Hafalan",
    desc: "Pemberitahuan setoran hafalan baru dari santri",
    key: "hafalan",
  },
  {
    icon: Bell,
    title: "Pengumuman Lembaga",
    desc: "Info pengumuman dan kegiatan dari lembaga",
    key: "pengumuman",
  },
  {
    icon: Users,
    title: "Reminder Absensi",
    desc: "Ingatkan pengisian absensi harian santri",
    key: "absensi",
  },
  {
    icon: FileText,
    title: "Laporan Bulanan",
    desc: "Ringkasan laporan keuangan dan hafalan bulanan",
    key: "laporan",
  },
];

function Toggle({
  enabled,
  label,
  onChange,
}: {
  enabled: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "relative w-12 h-6 rounded-full transition-colors duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
        enabled ? "bg-primary" : "bg-gray-200"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200",
          enabled && "translate-x-6"
        )}
        aria-hidden="true"
      />
    </button>
  );
}

export default function NotifikasiPreferensi() {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    spp: true,
    hafalan: true,
    pengumuman: true,
    absensi: false,
    laporan: false,
  });

  const toggle = (key: string) => setEnabled((p) => ({ ...p, [key]: !p[key] }));

  const activeCount = Object.values(enabled).filter(Boolean).length;

  return (
    <Page>
      <div className="bg-primary text-white px-6 pt-14 pb-8 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-56 h-56 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
          aria-hidden="true"
        />
        <button
          onClick={() => navigate(-1)}
          className="relative z-10 flex items-center gap-2 text-white/80 text-sm font-bold mb-6 hover:text-white transition-colors"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-5 h-5" /> Kembali
        </button>
        <h1 className="relative z-10 text-2xl font-bold tracking-tight">Notifikasi</h1>
        <p className="relative z-10 text-white/70 font-medium text-sm mt-1">
          {activeCount} dari {ITEMS.length} notifikasi aktif
        </p>
      </div>

      <div className="px-6 mt-6 pb-10 md:px-0 max-w-2xl mx-auto w-full space-y-5">
        <Card className="overflow-hidden divide-y divide-gray-50">
          {ITEMS.map(({ icon: Icon, title, desc, key }) => (
            <div key={key} className="flex items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className={cn(
                    "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors",
                    enabled[key]
                      ? "bg-primary/8 border-primary/15 text-primary"
                      : "bg-gray-50 border-gray-100 text-gray-400"
                  )}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 text-sm tracking-tight">{title}</p>
                  <p className="text-xs text-gray-500 font-medium mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
              <Toggle enabled={!!enabled[key]} label={title} onChange={() => toggle(key)} />
            </div>
          ))}
        </Card>

        <p className="text-center text-xs text-gray-400 font-medium">
          Perubahan preferensi disimpan otomatis
        </p>
      </div>
    </Page>
  );
}
