/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Settings, Bell, CircleHelp, ChevronRight, type LucideIcon } from "lucide-react";
import { Page } from "../components/Page";
import { PageHeader } from "../components/PageHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { useStore } from "../store/useStore";
import { currentUser } from "../data/mockData";

interface ActionItem {
  icon: LucideIcon;
  label: string;
  badge?: boolean;
  to: string;
}

export default function Profil() {
  const logout = useStore((s) => s.logout);
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const actions: ActionItem[] = [
    { icon: Settings, label: "Pengaturan Akun", to: "/pengaturan" },
    { icon: Bell, label: "Notifikasi Preferensi", badge: true, to: "/notifikasi" },
    { icon: CircleHelp, label: "Pusat Bantuan (FAQ)", to: "/faq" },
  ];

  return (
    <Page className="relative">
      <PageHeader title={currentUser.name} subtitle={`NIP: ${currentUser.nip}`} extraBottomPad center>
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-accent to-yellow-600 rounded-full mx-auto flex items-center justify-center text-4xl md:text-5xl font-black border-[5px] border-white/20 shadow-xl">
            {currentUser.initials}
          </div>
          <span className="inline-block mt-4 bg-white/10 border border-white/20 px-5 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase">
            Guru Tahfidz
          </span>
        </div>
      </PageHeader>

      <div className="px-6 md:px-0 -mt-10 md:-mt-16 space-y-5 relative z-20 max-w-2xl mx-auto w-full">
        <Card className="overflow-hidden divide-y divide-gray-50 shadow-lg shadow-black/5">
          {actions.map((a) => (
            <button
              key={a.label}
              onClick={() => navigate(a.to)}
              className="w-full p-5 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-600 flex items-center justify-center border border-gray-100 relative group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                  <a.icon className="w-6 h-6" aria-hidden="true" />
                  {a.badge && (
                    <span
                      className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <span className="font-bold text-gray-900 text-base tracking-tight">{a.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" aria-hidden="true" />
            </button>
          ))}
        </Card>

        <Button variant="danger" size="lg" className="w-full" onClick={() => setConfirmLogout(true)}>
          <LogOut className="w-5 h-5" aria-hidden="true" /> Keluar Aplikasi
        </Button>

        <p className="text-center text-[11px] text-gray-400 font-bold tracking-widest uppercase pt-4 pb-2">
          SIMPELQ v1.0.0 · AL-ISLAM
        </p>
      </div>

      <ConfirmDialog
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={handleLogout}
        title="Keluar Aplikasi?"
        description="Anda perlu masuk kembali untuk mengakses SIMPELQ."
        confirmLabel="Ya, Keluar"
        danger
      />
    </Page>
  );
}
