/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from "zustand";
import {
  seedSantri,
  seedTransactions,
  seedHafalan,
  type Santri,
  type Transaction,
  type Hafalan,
} from "../data/mockData";

export interface Toast {
  id: number;
  message: string;
  variant: "success" | "error" | "info";
}

export interface NewSantriInput {
  name: string;
  kelas: string;
  gender: Santri["gender"];
  juz: number;
  wali: string;
  phone: string;
}

export interface NewTransactionInput {
  title: string;
  category: string;
  type: Transaction["type"];
  amount: number;
}

interface AppState {
  // auth
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;

  // data
  santri: Santri[];
  transactions: Transaction[];
  hafalan: Hafalan[];
  loading: boolean;

  // toasts
  toasts: Toast[];
  pushToast: (message: string, variant?: Toast["variant"]) => void;
  dismissToast: (id: number) => void;

  // actions
  hydrate: () => void;
  addSantri: (input: NewSantriInput) => void;
  addTransaction: (input: NewTransactionInput) => void;

  // derived
  saldo: () => number;
  pemasukan: () => number;
  pengeluaran: () => number;
}

let toastSeq = 0;
let santriSeq = 100; // melanjutkan dari seed (2024008)

export const useStore = create<AppState>((set, get) => ({
  isLoggedIn: sessionStorage.getItem("simpelq_auth") === "1",
  login: (username, password) => {
    const ok = username === "admin" && password === "admin123";
    if (ok) {
      sessionStorage.setItem("simpelq_auth", "1");
      set({ isLoggedIn: true });
    }
    return ok;
  },
  logout: () => {
    sessionStorage.removeItem("simpelq_auth");
    set({ isLoggedIn: false });
  },

  santri: [],
  transactions: [],
  hafalan: [],
  loading: true,

  toasts: [],
  pushToast: (message, variant = "success") => {
    const id = ++toastSeq;
    set((s) => ({ toasts: [...s.toasts, { id, message, variant }] }));
    // auto-dismiss; timer hidup di store agar konsisten lintas komponen
    setTimeout(() => get().dismissToast(id), 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  hydrate: () => {
    // Simulasi fetch awal dari "backend" — menampilkan skeleton sejenak.
    set({ loading: true });
    setTimeout(() => {
      set({
        santri: seedSantri,
        transactions: seedTransactions,
        hafalan: seedHafalan,
        loading: false,
      });
    }, 650);
  },

  addSantri: (input) => {
    santriSeq += 1;
    const id = `2024${String(santriSeq).padStart(3, "0")}`;
    const santri: Santri = {
      id,
      name: input.name.trim(),
      kelas: input.kelas,
      gender: input.gender,
      status: "Aktif",
      juz: input.juz,
      phone: input.phone || "-",
      wali: input.wali || "-",
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    set((s) => ({ santri: [santri, ...s.santri] }));
    get().pushToast(`Santri "${santri.name}" berhasil ditambahkan`);
  },

  addTransaction: (input) => {
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      title: input.title.trim(),
      category: input.category,
      type: input.type,
      amount: input.amount,
      date: new Date().toISOString(),
    };
    set((s) => ({ transactions: [tx, ...s.transactions] }));
    get().pushToast(
      `Transaksi ${input.type === "masuk" ? "pemasukan" : "pengeluaran"} dicatat`
    );
  },

  saldo: () => {
    const { pemasukan, pengeluaran } = get();
    return pemasukan() - pengeluaran();
  },
  pemasukan: () =>
    get()
      .transactions.filter((t) => t.type === "masuk")
      .reduce((sum, t) => sum + t.amount, 0),
  pengeluaran: () =>
    get()
      .transactions.filter((t) => t.type === "keluar")
      .reduce((sum, t) => sum + t.amount, 0),
}));
