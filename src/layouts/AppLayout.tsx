/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Outlet, NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { Home, Users, Wallet, BookOpen, User, BookMarked } from "lucide-react";
import { cn } from "../lib/utils";
import { currentUser } from "../data/mockData";
import { Toaster } from "../components/ui/Toaster";

const navItems = [
  { to: "/", icon: Home, label: "Beranda" },
  { to: "/santri", icon: Users, label: "Santri" },
  { to: "/keuangan", icon: Wallet, label: "Keuangan" },
  { to: "/hafalan", icon: BookOpen, label: "Hafalan" },
  { to: "/profil", icon: User, label: "Profil" },
];

export default function AppLayout() {
  return (
    <div className="flex h-[100dvh] w-full bg-background-app overflow-hidden">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-surface border-r border-gray-100 z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <BookMarked className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">SIMPELQ</h1>
            <p className="text-[10px] uppercase font-bold tracking-widest text-primary">Lembaga Al-Islam</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto thin-scrollbar" aria-label="Navigasi utama">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Menu Utama</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 font-medium",
                  isActive
                    ? "bg-primary/10 text-primary shadow-sm font-semibold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn("w-5 h-5", isActive && "fill-primary/20")}
                    strokeWidth={isActive ? 2.5 : 2}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 mt-auto">
          <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-white shadow-sm border-2 border-white">
              {currentUser.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">{currentUser.name}</p>
              <p className="text-xs text-gray-500 truncate">{currentUser.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        id="main-content"
        className="flex-1 flex flex-col relative overflow-hidden bg-background-app"
      >
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0 scroll-smooth thin-scrollbar">
          <div className="w-full max-w-7xl mx-auto md:p-6 lg:p-8">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 w-full bg-surface border-t border-gray-200 px-6 py-2 pb-safe z-50"
        aria-label="Navigasi utama"
      >
        <div className="flex justify-between items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 w-16 h-14 relative transition-colors duration-200",
                  isActive ? "text-primary" : "text-gray-400 hover:text-gray-600"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn("w-6 h-6", isActive && "fill-primary/20")}
                    strokeWidth={isActive ? 2.5 : 2}
                    aria-hidden="true"
                  />
                  <span className={cn("text-[10px] font-medium", isActive && "font-semibold")}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="bottom-nav-indicator"
                      className="w-1 h-1 rounded-full bg-primary absolute bottom-0.5"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <Toaster />
    </div>
  );
}
