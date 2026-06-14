/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from "react";
import { Modal } from "./ui/Modal";
import { TextField, SelectField } from "./ui/Field";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";
import type { TxType } from "../data/mockData";

type FieldErrors = { title?: string; amount?: string };

export function AddTransactionModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const addTransaction = useStore((s) => s.addTransaction);
  const [type, setType] = useState<TxType>("masuk");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SPP");
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const clearError = (field: keyof FieldErrors) =>
    setErrors((p) => ({ ...p, [field]: undefined }));

  const reset = () => {
    setType("masuk"); setTitle(""); setCategory("SPP");
    setAmount(""); setErrors({});
  };

  const handleClose = () => { reset(); onClose(); };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = Number(amount.replace(/\D/g, ""));
    const next: FieldErrors = {};
    if (!title.trim()) next.title = "Keterangan transaksi wajib diisi.";
    if (!value || value <= 0) next.amount = "Nominal harus lebih dari 0.";
    if (Object.keys(next).length) { setErrors(next); return; }
    addTransaction({ title, category, type, amount: value });
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Catat Transaksi" description="Tambahkan pemasukan atau pengeluaran">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* segmented type */}
        <div className="grid grid-cols-2 gap-2 bg-gray-100 rounded-2xl p-1.5">
          {(["masuk", "keluar"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={cn(
                "py-2.5 rounded-xl text-sm font-bold transition-colors capitalize",
                type === t
                  ? t === "masuk"
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-red-500 text-white shadow-sm"
                  : "text-gray-500"
              )}
            >
              {t === "masuk" ? "Pemasukan" : "Pengeluaran"}
            </button>
          ))}
        </div>

        <TextField
          label="Keterangan"
          value={title}
          onChange={(e) => { setTitle(e.target.value); clearError("title"); }}
          placeholder="cth. SPP Bulan Juni"
          autoFocus
          error={errors.title}
        />

        <SelectField label="Kategori" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>SPP</option>
          <option>Donasi</option>
          <option>Operasional</option>
          <option>Lainnya</option>
        </SelectField>

        <TextField
          label="Nominal (Rp)"
          inputMode="numeric"
          value={amount}
          onChange={(e) => { setAmount(e.target.value.replace(/\D/g, "")); clearError("amount"); }}
          placeholder="250000"
          error={errors.amount}
        />

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" size="lg" className="flex-1" onClick={handleClose}>
            Batal
          </Button>
          <Button type="submit" size="lg" className="flex-1">
            Simpan
          </Button>
        </div>
      </form>
    </Modal>
  );
}
