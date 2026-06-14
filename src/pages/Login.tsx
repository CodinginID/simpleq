/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { BookMarked, Eye, EyeOff } from "lucide-react";
import { TextField } from "../components/ui/Field";
import { Button } from "../components/ui/Button";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";

export default function Login() {
  const login = useStore((s) => s.login);
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    username?: string;
    password?: string;
    form?: string;
  }>({});

  const clearError = (field: "username" | "password") =>
    setErrors((p) => ({ ...p, [field]: undefined, form: undefined }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!username.trim()) next.username = "Username wajib diisi.";
    if (!password) next.password = "Password wajib diisi.";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    const ok = login(username.trim(), password);
    if (!ok) setErrors({ form: "Username atau password salah." });
    else navigate("/", { replace: true });
  };

  return (
    <div className="min-h-[100dvh] bg-background-app flex flex-col">
      {/* Branding header */}
      <div className="bg-primary text-white px-8 pt-20 pb-28 relative overflow-hidden shrink-0">
        <div
          className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 w-48 h-48 bg-primary-dark/30 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center gap-4 mb-5">
          <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center border border-white/20 backdrop-blur-sm">
            <BookMarked className="w-9 h-9" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">SIMPELQ</h1>
            <p className="text-white/70 text-[11px] font-bold tracking-widest uppercase mt-0.5">
              Lembaga Al-Islam
            </p>
          </div>
        </div>
        <p className="relative z-10 text-white/80 text-base font-medium leading-relaxed max-w-xs">
          Sistem Informasi Manajemen<br />Pesantren Digital
        </p>
      </div>

      {/* Form card */}
      <div className="-mt-12 flex-1 relative z-10 px-6 pb-10 md:max-w-md md:mx-auto md:w-full">
        <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/10 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight mb-1">Masuk ke Akun</h2>
          <p className="text-sm text-gray-500 font-medium mb-6">Gunakan NIP atau username Anda</p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <TextField
              label="Username / NIP"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                clearError("username");
              }}
              placeholder="admin"
              autoFocus
              autoComplete="username"
              error={errors.username}
            />

            {/* Password dengan toggle show/hide */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Password
              </label>
              <div
                className={cn(
                  "flex items-center bg-gray-50 border rounded-xl transition-colors focus-within:bg-white",
                  errors.password
                    ? "border-red-400 bg-red-50 focus-within:border-red-500"
                    : "border-gray-200 focus-within:border-primary"
                )}
              >
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError("password");
                  }}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                  className="flex-1 px-4 py-3 text-sm font-semibold text-gray-800 outline-none bg-transparent"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  onClick={() => setShowPassword((p) => !p)}
                  className="px-3 py-3 text-gray-400 hover:text-primary transition-colors rounded-r-xl"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs font-semibold text-red-600 mt-1.5">{errors.password}</p>
              )}
            </div>

            {errors.form && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-semibold text-red-700 flex items-center gap-2">
                <span aria-hidden="true">⚠</span> {errors.form}
              </div>
            )}

            <Button type="submit" size="lg" className="w-full mt-2">
              Masuk
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400 font-bold tracking-wide mb-1">Akun Demo</p>
            <p className="text-xs text-gray-500 font-semibold">
              Username: <span className="text-primary font-bold">admin</span>
              &nbsp;·&nbsp;
              Password: <span className="text-primary font-bold">admin123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
