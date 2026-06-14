/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { UserX } from "lucide-react";
import { Page } from "../components/Page";
import { PageHeader } from "../components/PageHeader";
import { SearchBar } from "../components/SearchBar";
import { FilterChips } from "../components/FilterChips";
import { Fab } from "../components/Fab";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { ListItemSkeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { AddSantriModal } from "../components/AddSantriModal";
import { useStore } from "../store/useStore";
import type { SantriStatus } from "../data/mockData";

const FILTERS = ["Semua", "Kelas A", "Kelas B", "Kelas C", "Nonaktif"] as const;

const statusTone: Record<SantriStatus, "green" | "orange" | "red" | "gray"> = {
  Aktif: "green",
  Izin: "orange",
  Alpha: "red",
  Nonaktif: "gray",
};

export default function SantriList() {
  const navigate = useNavigate();
  const { santri, loading } = useStore();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("Semua");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return santri.filter((s) => {
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.includes(q) ||
        s.kelas.toLowerCase().includes(q);
      const matchFilter =
        filter === "Semua"
          ? true
          : filter === "Nonaktif"
            ? s.status === "Nonaktif"
            : s.kelas === filter;
      return matchQuery && matchFilter;
    });
  }, [santri, query, filter]);

  const aktifCount = santri.filter((s) => s.status === "Aktif").length;

  return (
    <Page className="relative">
      <PageHeader
        title="Data Santri"
        subtitle={`${aktifCount} santri aktif • Tahun Ajaran 2024/2025`}
        extraBottomPad
      />

      <div className="px-6 -mt-16 md:-mt-14 space-y-6 md:px-0 relative z-20">
        <SearchBar value={query} onChange={setQuery} placeholder="Cari nama, NIS, kelas..." />
        <FilterChips options={FILTERS} active={filter} onChange={setFilter} label="Filter kelas santri" />

        <div className="bg-surface rounded-3xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <ListItemSkeleton key={i} />)
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={UserX}
              title="Santri tidak ditemukan"
              description="Coba ubah kata kunci pencarian atau filter kelas yang dipilih."
            />
          ) : (
            <AnimatePresence initial={false}>
              {filtered.map((s) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onClick={() => navigate(`/santri/${s.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && navigate(`/santri/${s.id}`)}
                  aria-label={`Lihat detail ${s.name}`}
                  className="p-5 flex items-center gap-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer"
                >
                  <Avatar name={s.name} />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-base md:text-lg truncate tracking-tight">
                      {s.name}
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm mt-1 font-medium tracking-wide">
                      NIS {s.id} • {s.kelas} • {s.gender}
                    </p>
                  </div>
                  <div className="flex flex-col items-end shrink-0 gap-2.5">
                    <Badge tone={statusTone[s.status]}>{s.status}</Badge>
                    <span className="text-xs text-gray-500 font-bold bg-gray-100/80 px-2 py-1 rounded-lg">
                      Juz {s.juz}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

      <Fab label="Tambah santri" onClick={() => setModalOpen(true)} />
      <AddSantriModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Page>
  );
}
