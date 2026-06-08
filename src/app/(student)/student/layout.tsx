// src/app/(student)/layout.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Search,
  TrendingUp,
  Wallet,
  MessageCircle,
  Settings,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

function Btn({ children, className = "", onClick, variant = "default" }: { children: React.ReactNode; className?: string; onClick?: () => void; variant?: "default" | "outline" }) {
  const base = "inline-flex items-center justify-center rounded-full font-bold transition-all cursor-pointer";
  const styles = variant === "outline"
    ? "border-2 bg-transparent hover:bg-white/10"
    : "gold-btn text-[#08382D] border-0";
  return <button onClick={onClick} className={`${base} ${styles} ${className}`}>{children}</button>;
}

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "Mes cours", icon: BookOpen },
  { href: "/dashboard/bookings", label: "Mes reservations", icon: Calendar },
  { href: "/dashboard/find-tutor", label: "Trouver un tuteur", icon: Search },
  { href: "/dashboard/progress", label: "Ma progression", icon: TrendingUp },
  { href: "/dashboard/credits", label: "Mes credits", icon: Wallet },
  { href: "/dashboard/messages", label: "Messagerie", icon: MessageCircle },
  { href: "/dashboard/settings", label: "Parametres", icon: Settings },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F9F7F2]">
      <aside className="hidden lg:flex flex-col w-[260px] fixed top-0 left-0 h-screen bg-[#08382D] z-30">
        <div className="flex items-center justify-center py-8 border-b border-white/10">
          <Image src="/logo.png" alt="Irtaqii" width={150} height={150} className="w-[80px] h-[80px] object-contain" />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-[#0F5A47] text-white" : "text-[#DFF3EC]/70 hover:text-white hover:bg-white/10"}`}>
                <item.icon className="w-5 h-5" />{item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-sm">FB</div>
            <div>
              <p className="text-white text-sm font-medium">Fatima Benali</p>
              <p className="text-[#DFF3EC]/60 text-xs">Eleve</p>
            </div>
          </div>
        </div>
      </aside>

      <div className={`fixed inset-0 z-40 lg:hidden ${mobileOpen ? "block" : "hidden"}`}>
        <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
        <div className="absolute left-0 top-0 h-full w-[260px] bg-[#08382D] flex flex-col z-50">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <Image src="/logo.png" alt="Irtaqii" width={100} height={100} className="w-12 h-12 object-contain" />
            <button onClick={() => setMobileOpen(false)} className="text-white p-1"><X className="w-6 h-6" /></button>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-[#0F5A47] text-white" : "text-[#DFF3EC]/70 hover:text-white hover:bg-white/10"}`}>
                  <item.icon className="w-5 h-5" />{item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-sm">FB</div>
              <div>
                <p className="text-white text-sm font-medium">Fatima Benali</p>
                <p className="text-[#DFF3EC]/60 text-xs">Eleve</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 lg:ml-[260px] flex flex-col min-h-screen">
        <header className="sticky top-0 z-20 bg-white border-b border-[#D1E7DE] px-4 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-[#1A1A1A] p-2" onClick={() => setMobileOpen(true)}><Menu className="w-6 h-6" /></button>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Tableau de bord</h1>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <Btn className="hidden sm:flex px-5 py-2 text-sm">
              <Calendar className="w-4 h-4 mr-2" /> Reserver mon premier cours
            </Btn>
            <button className="relative text-[#5A7A6F] hover:text-[#0F5A47] transition-colors p-2">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="relative">
              <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-sm">FB</div>
                <ChevronDown className="w-4 h-4 text-[#5A7A6F] hidden sm:block" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border border-[#D1E7DE] py-2 z-50">
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1A1A1A] hover:bg-[#F9F7F2] text-left"><User className="w-4 h-4" /> Mon profil</button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 text-left"><LogOut className="w-4 h-4" /> Deconnexion</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}