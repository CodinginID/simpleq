/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, CircleHelp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Page } from "../components/Page";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";

const FAQS = [
  {
    q: "Bagaimana cara menambah data santri baru?",
    a: "Buka halaman Data Santri, lalu ketuk tombol + (plus) di pojok kanan bawah. Isi formulir data santri seperti nama, kelas, dan data wali, kemudian ketuk Simpan.",
  },
  {
    q: "Bagaimana cara mencatat transaksi keuangan?",
    a: "Buka halaman Keuangan, ketuk tombol + di pojok kanan bawah. Pilih jenis transaksi (Pemasukan atau Pengeluaran), isi keterangan dan nominal, lalu ketuk Simpan.",
  },
  {
    q: "Bagaimana cara mengubah password akun?",
    a: "Buka Profil → Pengaturan Akun → bagian Ubah Password. Masukkan password saat ini, password baru (minimal 6 karakter), lalu konfirmasi password baru.",
  },
  {
    q: "Bagaimana cara mencari data santri tertentu?",
    a: "Di halaman Data Santri, gunakan kolom pencarian di bagian atas untuk mencari berdasarkan nama, NIS, atau kelas. Anda juga bisa menggunakan filter kelas untuk menyempurnakan hasil.",
  },
  {
    q: "Apakah aplikasi bisa digunakan tanpa internet?",
    a: "Ya! SIMPELQ adalah Progressive Web App (PWA). Setelah diinstal dan data dimuat, beberapa fitur dapat diakses secara offline.",
  },
  {
    q: "Bagaimana cara menginstal SIMPELQ di layar utama?",
    a: "Di halaman Beranda, ketuk tombol 'Install' jika muncul. Di iOS Safari: ketuk ikon Share → 'Tambahkan ke Layar Utama'. Di Android Chrome: ketuk menu titik tiga → 'Tambahkan ke Layar Utama'.",
  },
  {
    q: "Bagaimana cara melihat detail data santri?",
    a: "Di halaman Data Santri, ketuk nama santri yang ingin dilihat. Halaman detail akan menampilkan informasi lengkap termasuk data wali, nomor HP, dan riwayat hafalan.",
  },
  {
    q: "Bagaimana cara mengekspor laporan keuangan?",
    a: "Di halaman Keuangan, pilih tab Laporan, lalu ketuk tombol Export di pojok kanan atas. Laporan ringkasan akan tersedia untuk diunduh.",
  },
];

export default function FAQ() {
  const navigate = useNavigate();
  const [open, setOpen] = useState<number | null>(null);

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
        <h1 className="relative z-10 text-2xl font-bold tracking-tight">Pusat Bantuan</h1>
        <p className="relative z-10 text-white/70 font-medium text-sm mt-1">
          {FAQS.length} pertanyaan yang sering ditanyakan
        </p>
      </div>

      <div className="px-6 mt-6 pb-10 md:px-0 max-w-2xl mx-auto w-full space-y-5">
        <Card className="overflow-hidden divide-y divide-gray-50">
          {FAQS.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-start justify-between gap-3 p-5 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <CircleHelp
                    className={cn(
                      "w-5 h-5 shrink-0 mt-0.5 transition-colors",
                      open === i ? "text-primary" : "text-gray-400"
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "font-bold text-sm transition-colors",
                      open === i ? "text-primary" : "text-gray-900"
                    )}
                  >
                    {faq.q}
                  </span>
                </div>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200",
                    open === i && "rotate-180 text-primary"
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-gray-600 font-medium leading-relaxed pl-[3.25rem]">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </Card>

        <div className="text-center text-xs text-gray-400 font-medium pt-1 pb-2">
          Masih butuh bantuan? Hubungi kami di{" "}
          <a
            href="mailto:admin@al-islam.sch.id"
            className="text-primary font-bold hover:underline"
          >
            admin@al-islam.sch.id
          </a>
        </div>
      </div>
    </Page>
  );
}
