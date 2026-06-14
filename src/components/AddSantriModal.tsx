/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from "react";
import { Modal } from "./ui/Modal";
import { TextField, SelectField } from "./ui/Field";
import { Button } from "./ui/Button";
import { useStore } from "../store/useStore";
import type { Gender } from "../data/mockData";

type FieldErrors = { name?: string; wali?: string; phone?: string };

export function AddSantriModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const addSantri = useStore((s) => s.addSantri);
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("Kelas A");
  const [gender, setGender] = useState<Gender>("L");
  const [juz, setJuz] = useState("1");
  const [wali, setWali] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const clearError = (field: keyof FieldErrors) =>
    setErrors((p) => ({ ...p, [field]: undefined }));

  const reset = () => {
    setName(""); setKelas("Kelas A"); setGender("L");
    setJuz("1"); setWali(""); setPhone(""); setErrors({});
  };

  const handleClose = () => { reset(); onClose(); };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Nama minimal 2 karakter.";
    if (wali.trim().length < 2) next.wali = "Nama wali minimal 2 karakter.";
    if (phone && !/^[0-9+\-\s]{8,15}$/.test(phone)) next.phone = "Format nomor HP tidak valid.";
    if (Object.keys(next).length) { setErrors(next); return; }
    addSantri({ name, kelas, gender, juz: Number(juz), wali, phone });
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Tambah Santri" description="Lengkapi data santri baru">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <TextField
          label="Nama Lengkap"
          value={name}
          onChange={(e) => { setName(e.target.value); clearError("name"); }}
          placeholder="cth. Abdullah Hakim"
          autoFocus
          error={errors.name}
        />

        <div className="grid grid-cols-2 gap-4">
          <SelectField label="Kelas" value={kelas} onChange={(e) => setKelas(e.target.value)}>
            <option>Kelas A</option>
            <option>Kelas B</option>
            <option>Kelas C</option>
          </SelectField>
          <SelectField label="Gender" value={gender} onChange={(e) => setGender(e.target.value as Gender)}>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </SelectField>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Juz Hafalan"
            type="number"
            min={0}
            max={30}
            value={juz}
            onChange={(e) => setJuz(e.target.value)}
          />
          <TextField
            label="No. HP Wali"
            value={phone}
            onChange={(e) => { setPhone(e.target.value); clearError("phone"); }}
            placeholder="0812-..."
            error={errors.phone}
          />
        </div>

        <TextField
          label="Nama Wali"
          value={wali}
          onChange={(e) => { setWali(e.target.value); clearError("wali"); }}
          placeholder="cth. Bpk. Abdullah"
          error={errors.wali}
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
