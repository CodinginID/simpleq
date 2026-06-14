/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Download, Receipt } from "lucide-react";
import { Page } from "../components/Page";
import { PageHeader } from "../components/PageHeader";
import { TabToggle } from "../components/TabToggle";
import { Fab } from "../components/Fab";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { Skeleton } from "../components/ui/Skeleton";
import { AddTransactionModal } from "../components/AddTransactionModal";
import { useStore } from "../store/useStore";
import { formatRupiah, formatRupiahShort, formatDateTime } from "../lib/format";

const TABS = ["Transaksi", "SPP", "Laporan"] as const;
type Tab = (typeof TABS)[number];

export default function Keuangan() {
  const { transactions, loading } = useStore();
  const pemasukan = useStore((s) => s.pemasukan);
  const pengeluaran = useStore((s) => s.pengeluaran);
  const saldo = useStore((s) => s.saldo);
  const pushToast = useStore((s) => s.pushToast);
  const [tab, setTab] = useState<Tab>("Transaksi");
  const [modalOpen, setModalOpen] = useState(false);

  const visible = useMemo(
    () => (tab === "SPP" ? transactions.filter((t) => t.category === "SPP") : transactions),
    [transactions, tab]
  );

  return (
    <Page className="relative">
      <PageHeader title="Keuangan" subtitle="Laporan Juni 2025" extraBottomPad />

      <div className="px-6 -mt-16 md:-mt-14 space-y-5 md:px-0 relative z-20">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-100/50 rounded-2xl p-5 md:p-6 shadow-sm border border-green-100">
            <p className="text-green-800 text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Pemasukan</p>
            {loading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <h3 className="text-green-700 font-black text-2xl md:text-3xl tracking-tight">
                {formatRupiahShort(pemasukan())}
              </h3>
            )}
            <p className="text-green-700 text-[11px] mt-3 font-bold flex items-center bg-green-100 w-fit px-2.5 py-1 rounded-md">
              <ArrowUpRight className="w-3 h-3 mr-1" aria-hidden="true" /> +12% vs Mei
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-rose-100/50 rounded-2xl p-5 md:p-6 shadow-sm border border-red-100">
            <p className="text-red-800 text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Pengeluaran</p>
            {loading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <h3 className="text-red-700 font-black text-2xl md:text-3xl tracking-tight">
                {formatRupiahShort(pengeluaran())}
              </h3>
            )}
            <p className="text-red-700 text-[11px] mt-3 font-bold flex items-center bg-red-100 w-fit px-2.5 py-1 rounded-md">
              <ArrowDownRight className="w-3 h-3 mr-1" aria-hidden="true" /> -5% vs Mei
            </p>
          </div>
        </div>

        {/* Balance card */}
        <Card className="p-6 md:p-8 relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"
            aria-hidden="true"
          />
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Saldo Rekening Kas</p>
          {loading ? (
            <Skeleton className="h-10 w-40 mb-6" />
          ) : (
            <h3 className="text-accent font-black text-3xl md:text-4xl mb-6 tracking-tight">
              {formatRupiah(saldo())}
            </h3>
          )}
          <div className="flex justify-between items-center text-xs font-bold border-t border-gray-100 pt-4">
            <span className="text-green-600 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" aria-hidden="true" /> SPP Lunas: 198
            </span>
            <span className="text-red-500 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" /> Menunggak: 50
            </span>
          </div>
        </Card>

        <TabToggle<Tab> tabs={TABS} active={tab} onChange={setTab} label="Tampilan keuangan" />

        {/* Transaction list */}
        <Card className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-gray-900 tracking-tight text-lg">
              {tab === "Laporan" ? "Ringkasan Laporan" : tab === "SPP" ? "Pembayaran SPP" : "Histori Transaksi"}
            </h2>
            <Button variant="ghost" size="sm" onClick={() => pushToast("Laporan diekspor ke PDF (mock).")}>
              <Download className="w-4 h-4" aria-hidden="true" /> Export
            </Button>
          </div>

          {tab === "Laporan" ? (
            <div className="space-y-3 text-sm font-semibold">
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Total Pemasukan</span>
                <span className="text-green-600">{formatRupiah(pemasukan())}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Total Pengeluaran</span>
                <span className="text-red-600">{formatRupiah(pengeluaran())}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-700">Saldo Akhir</span>
                <span className="text-accent font-black">{formatRupiah(saldo())}</span>
              </div>
            </div>
          ) : visible.length === 0 ? (
            <EmptyState
              icon={Receipt}
              title="Belum ada transaksi"
              description="Catat pemasukan atau pengeluaran pertama lewat tombol tambah."
            />
          ) : (
            <div className="divide-y divide-gray-50">
              <AnimatePresence initial={false}>
                {visible.map((t) => (
                  <motion.div
                    key={t.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-between items-center py-4 first:pt-0"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                          t.type === "masuk"
                            ? "bg-green-50 text-green-600 border-green-100"
                            : "bg-red-50 text-red-600 border-red-100"
                        }`}
                      >
                        {t.type === "masuk" ? (
                          <ArrowUpRight className="w-6 h-6" aria-hidden="true" />
                        ) : (
                          <ArrowDownRight className="w-6 h-6" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-gray-900 tracking-tight">{t.title}</h4>
                        <p className="text-[11px] font-medium text-gray-500 mt-1">{formatDateTime(t.date)}</p>
                      </div>
                    </div>
                    <span
                      className={`font-black text-sm tracking-tight ${
                        t.type === "masuk" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {t.type === "masuk" ? "+" : "-"} {formatRupiah(t.amount)}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </Card>
      </div>

      <Fab label="Catat transaksi" onClick={() => setModalOpen(true)} />
      <AddTransactionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Page>
  );
}
