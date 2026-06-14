/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Save, Lock } from "lucide-react";
import { Page } from "../components/Page";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { TextField } from "../components/ui/Field";
import { useStore } from "../store/useStore";
import { currentUser } from "../data/mockData";

type PwErrors = { current?: string; next?: string; confirm?: string };

export default function Pengaturan() {
  const navigate = useNavigate();
  const pushToast = useStore((s) => s.pushToast);

  const [name, setName] = useState(currentUser.name);

  const [currentPw, setCurrentPw] = useState("");
  const [nextPw, setNextPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwErrors, setPwErrors] = useState<PwErrors>({});

  const clearPwError = (field: keyof PwErrors) =>
    setPwErrors((p) => ({ ...p, [field]: undefined }));

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return;
    pushToast("Profil berhasil diperbarui");
  };

  const handleChangePassword = (e: FormEvent) => {
    e.preventDefault();
    const next: PwErrors = {};
    if (currentPw !== "admin123") next.current = "Password saat ini salah.";
    if (nextPw.length < 6) next.next = "Password baru minimal 6 karakter.";
    if (nextPw && nextPw !== confirmPw) next.confirm = "Konfirmasi password tidak cocok.";
    if (Object.keys(next).length) { setPwErrors(next); return; }
    setPwErrors({});
    setCurrentPw(""); setNextPw(""); setConfirmPw("");
    pushToast("Password berhasil diubah");
  };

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
        <h1 className="relative z-10 text-2xl font-bold tracking-tight">Pengaturan Akun</h1>
        <p className="relative z-10 text-white/70 font-medium text-sm mt-1">
          Kelola profil dan keamanan akun Anda
        </p>
      </div>

      <div className="px-6 mt-6 space-y-5 pb-10 md:px-0 max-w-2xl mx-auto w-full">
        {/* Profil */}
        <Card className="p-5">
          <h2 className="font-bold text-gray-900 mb-5 tracking-tight">Profil</h2>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-yellow-600 flex items-center justify-center text-3xl font-black text-white border-4 border-gray-50 shadow">
                {currentUser.initials}
              </div>
              <button
                aria-label="Ganti foto profil"
                onClick={() => pushToast("Fitur upload foto akan segera hadir.", "info")}
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-white shadow hover:bg-primary-dark transition-colors"
              >
                <Camera className="w-4 h-4 text-white" aria-hidden="true" />
              </button>
            </div>
            <div>
              <p className="font-bold text-gray-900">{name}</p>
              <p className="text-sm text-gray-500 font-medium">{currentUser.role}</p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4" noValidate>
            <TextField
              label="Nama Lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama lengkap Anda"
              error={name.trim().length < 2 && name ? "Nama minimal 2 karakter." : undefined}
            />
            <TextField
              label="NIP"
              value={currentUser.nip}
              readOnly
              className="opacity-60 cursor-not-allowed"
            />
            <TextField
              label="Jabatan"
              value={currentUser.role}
              readOnly
              className="opacity-60 cursor-not-allowed"
            />
            <Button type="submit" size="md" className="w-full">
              <Save className="w-4 h-4" aria-hidden="true" /> Simpan Profil
            </Button>
          </form>
        </Card>

        {/* Ubah Password */}
        <Card className="p-5">
          <h2 className="font-bold text-gray-900 mb-5 tracking-tight flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" aria-hidden="true" /> Ubah Password
          </h2>

          <form onSubmit={handleChangePassword} className="space-y-4" noValidate>
            <TextField
              label="Password Saat Ini"
              type={showPw ? "text" : "password"}
              value={currentPw}
              onChange={(e) => { setCurrentPw(e.target.value); clearPwError("current"); }}
              placeholder="••••••••"
              autoComplete="current-password"
              error={pwErrors.current}
            />
            <TextField
              label="Password Baru"
              type={showPw ? "text" : "password"}
              value={nextPw}
              onChange={(e) => { setNextPw(e.target.value); clearPwError("next"); }}
              placeholder="Minimal 6 karakter"
              autoComplete="new-password"
              error={pwErrors.next}
            />
            <TextField
              label="Konfirmasi Password Baru"
              type={showPw ? "text" : "password"}
              value={confirmPw}
              onChange={(e) => { setConfirmPw(e.target.value); clearPwError("confirm"); }}
              placeholder="Ulangi password baru"
              autoComplete="new-password"
              error={pwErrors.confirm}
            />

            <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 cursor-pointer select-none w-fit">
              <input
                type="checkbox"
                checked={showPw}
                onChange={(e) => setShowPw(e.target.checked)}
                className="accent-primary w-4 h-4"
              />
              Tampilkan password
            </label>

            <Button type="submit" size="md" className="w-full">
              Ubah Password
            </Button>
          </form>
        </Card>
      </div>
    </Page>
  );
}
