/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Plus } from "lucide-react";

/** Floating Action Button — kini sebuah <button> aksesibel dengan label. */
export function Fab({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      className="fixed bottom-28 md:bottom-8 right-6 md:right-8 w-16 h-16 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center hover:bg-primary-dark transition-colors z-40 border border-white/20"
    >
      <Plus className="w-8 h-8" aria-hidden="true" />
    </motion.button>
  );
}
