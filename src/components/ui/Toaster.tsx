/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useStore } from "../../store/useStore";

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const tones = {
  success: "text-green-600",
  error: "text-red-600",
  info: "text-primary",
};

/** Toast region — aria-live agar perubahan diumumkan ke screen reader. */
export function Toaster() {
  const toasts = useStore((s) => s.toasts);
  const dismiss = useStore((s) => s.dismissToast);

  return createPortal(
    <div
      className="fixed top-4 right-4 left-4 md:left-auto md:w-96 z-[200] flex flex-col gap-2 pointer-events-none"
      role="region"
      aria-live="polite"
      aria-label="Notifikasi"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const Icon = icons[t.variant];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="pointer-events-auto bg-surface rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-3"
            >
              <Icon className={`w-5 h-5 shrink-0 ${tones[t.variant]}`} aria-hidden="true" />
              <p className="flex-1 text-sm font-semibold text-gray-800">{t.message}</p>
              <button
                onClick={() => dismiss(t.id)}
                aria-label="Tutup notifikasi"
                className="text-gray-300 hover:text-gray-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>,
    document.body
  );
}
