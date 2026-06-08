"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Search,
  TrendingUp,
  Wallet,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";

function Btn({
  children,
  className = "",
  href = "#",
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full font-bold transition-all cursor-pointer gold-btn text-[#08382D] ${className}`}
    >
      {children}
    </Link>
  );
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Mes cours", href: "#" },
  { icon: Calendar, label: "Mon planning", href: "#" },
  { icon: Search, label: "Réserver", href: "#" },
  { icon: TrendingUp, label: "Ma progression", href: "#" },
  { icon: Wallet, label: "Mon portefeuille", href: "#" },
  { icon: MessageCircle, label: "Messagerie", href: "#" },
  { icon: Settings, label: "Paramètres", href: "#" },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F7F2]">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-[260px] bg-[#0F5A47] z-50 flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo + IRTAQII */}
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Irtaqii"
              width={36}
              height={36}
              className="rounded-lg object-contain"
            />
          </div>
          <span className="text-white font-bold text-lg tracking-widest font-[family-name:var(--font-cinzel)]">
            IRTAQII
          </span>
          <button
            className="ml-auto lg:hidden text-white/70"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              pathname.startsWith(item.href) && item.href !== "#";
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => item.href === "#" && setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-r-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#C9A84C] text-[#08382D] border-l-[3px] border-[#C9A84C]"
                    : "text-white/70 hover:bg-white/10 hover:text-white border-l-[3px] border-transparent"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 transition-all text-left"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              SA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Student</p>
              <p className="text-white/50 text-xs truncate">student@irtaqii.com</p>
            </div>
            <ChevronDown
              size={14}
              className={`text-white/50 transition-transform flex-shrink-0 ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {profileOpen && (
            <div className="mt-1 px-3 pb-2 space-y-1">
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/60 hover:bg-white/10 hover:text-white text-sm transition-all text-left">
                <Settings size={14} /> Paramètres
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-400 hover:bg-white/10 text-sm transition-all text-left">
                <LogOut size={14} /> Déconnexion
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-[260px] min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#F9F7F2]/80 backdrop-blur-md border-b border-[#0F5A47]/10 px-4 sm:px-8 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-[#0F5A47]/10"
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={20} className="text-[#0F5A47]" />
              </button>
              <h1 className="text-xl font-bold text-[#08382D]">Dashboard</h1>
            </div>

            <div className="flex items-center gap-3">
              <Btn href="#" className="text-sm px-5 py-2.5 hidden sm:inline-flex">
                Réserver mon premier cours
              </Btn>

              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm">
                SA
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-8 py-6">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}