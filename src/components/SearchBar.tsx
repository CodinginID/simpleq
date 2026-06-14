/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = "Cari..." }: SearchBarProps) {
  const [inputValue, setInputValue] = useState(value);
  const isFirstRender = useRef(true);

  // Sync jika parent mereset nilai (misal clear dari luar)
  useEffect(() => {
    if (value === "") setInputValue("");
  }, [value]);

  // Debounce 300ms — hanya panggil onChange setelah pengguna berhenti mengetik
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => onChange(inputValue), 300);
    return () => clearTimeout(timer);
  }, [inputValue]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleClear = () => {
    setInputValue("");
    onChange("");
  };

  return (
    <div className="bg-surface rounded-2xl p-2.5 flex items-center shadow-lg shadow-black/5 border border-gray-100 focus-within:border-primary/40 transition-colors">
      <label htmlFor="search-input" className="pl-3 pr-2 text-primary cursor-text">
        <Search className="w-6 h-6" aria-hidden="true" />
        <span className="sr-only">Cari</span>
      </label>
      <input
        id="search-input"
        type="search"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 py-3 outline-none text-gray-800 bg-transparent placeholder:text-gray-400 text-sm md:text-base font-semibold tracking-wide [&::-webkit-search-cancel-button]:hidden"
      />
      {inputValue && (
        <button
          onClick={handleClear}
          aria-label="Hapus pencarian"
          className="p-2 mr-1 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
