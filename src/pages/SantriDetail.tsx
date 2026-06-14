/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, User, Calendar, BookOpen } from "lucide-react";
import { Page } from "../components/Page";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";
import { ProgressBar } from "../components/ui/ProgressBar";
import { EmptyState } from "../components/ui/EmptyState";
import { useStore } from "../store/useStore";
import type { SantriStatus } from "../data/mockData";

const statusTone: Record<SantriStatus, "green" | "orange" | "red" | "gray"> = {
  Aktif: "green",
  Izin: "orange",
  Alpha: "red",
  Nonaktif: "gray",
};

const statusGradient: Record<SantriStatus, string> = {
  Aktif: "from-primary to-green-400",
  Izin: "from-orange-400 to-amber-300",
  Alpha: "from-red-500 to-red-400",
  Nonaktif: "from-gray-400 to-gray-300",
};

export default function SantriDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  // Ambil array stabil dari store, filter dengan useMemo untuk hindari infinite loop
  const allSantri = useStore((s) => s.santri);
  const allHafalan = useStore((s) => s.hafalan);
  const santri = useMemo(() => allSantri.find((x) => x.id === id), [allSantri, id]);
  const hafalan = useMemo(() => allHafalan.filter((x) => x.santriId === id), [allHafalan, id]);

  if (!santri) {
    return (
      <Page>
        <div className="px-6 pt-16 flex flex-col items-center justify-center gap-4">
          <EmptyState
            icon={User}
            title="Santri tidak ditemukan"
            description="Data santri dengan ID ini tidak ada."
          />
          <button
            onClick={() => navigate("/santri")}
            className="text-primary font-bold text-sm flex items-center gap-1.5 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke daftar
          </button>
        </div>
      </Page>
    );
  }

  const joinedDate = new Date(santri.joinedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Page>
      {/* Header */}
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

        <div className="relative z-10 flex items-center gap-5">
          <Avatar name={santri.name} size="lg" className="border-4 border-white/20 shadow-xl shrink-0 w-20 h-20 text-2xl rounded-2xl" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight leading-tight">{santri.name}</h1>
            <p className="text-white/70 font-medium mt-1 text-sm">
              NIS {santri.id} · {santri.kelas}
            </p>
            <div className="mt-3">
              <Badge tone={statusTone[santri.status]}>{santri.status}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6 space-y-4 pb-8 md:px-0">
        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <p className="text-2xl font-black text-primary tracking-tight">{santri.juz}</p>
            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Juz</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-lg font-black text-gray-800 tracking-tight">
              {santri.gender === "L" ? "Putra" : "Putri"}
            </p>
            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Gender</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-lg font-black text-gray-800 tracking-tight">
              {santri.kelas.replace("Kelas ", "")}
            </p>
            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Kelas</p>
          </Card>
        </div>

        {/* Wali info */}
        <Card className="p-5 divide-y divide-gray-50">
          <h2 className="font-bold text-gray-900 tracking-tight pb-4">Informasi Wali</h2>
          {[
            { icon: User, label: "Nama Wali", value: santri.wali || "—" },
            { icon: Phone, label: "No. HP", value: santri.phone || "—", href: santri.phone ? `tel:${santri.phone}` : undefined },
            { icon: Calendar, label: "Bergabung", value: joinedDate },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-4 py-4 last:pb-0">
              <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-gray-500" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</p>
                {href ? (
                  <a href={href} className="font-bold text-primary text-sm hover:underline">
                    {value}
                  </a>
                ) : (
                  <p className="font-bold text-gray-900 text-sm mt-0.5">{value}</p>
                )}
              </div>
            </div>
          ))}
        </Card>

        {/* Hafalan */}
        <Card className="p-5 space-y-4">
          <h2 className="font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
            Riwayat Hafalan
          </h2>
          {hafalan.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="Belum ada catatan hafalan"
              description="Data hafalan santri ini belum tersedia."
            />
          ) : (
            <div className="space-y-5">
              {hafalan.map((h) => (
                <div key={h.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <div>
                      <span className="font-bold text-gray-900 text-sm">Juz {h.juz}</span>
                      <span className="text-gray-500 text-xs font-medium ml-2">{h.range}</span>
                    </div>
                    <span className="text-xs font-black text-gray-500">{h.progress}%</span>
                  </div>
                  <ProgressBar
                    value={h.progress}
                    gradient={statusGradient[h.status]}
                    label={`Progress juz ${h.juz} ${h.santriName}`}
                  />
                  <div className="flex justify-between mt-1.5 text-[11px] font-bold text-gray-400">
                    <span>{h.status}</span>
                    <span>Nilai: {h.nilai.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </Page>
  );
}
