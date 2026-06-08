"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  UserCheck,
  Users,
  Calendar,
  CreditCard,
  AlertTriangle,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import Image from "next/image";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { icon: UserCheck, label: "Vérifications", href: "/admin/verifications" },
  { icon: Users, label: "Utilisateurs", href: "/admin/users" },
  { icon: Calendar, label: "Réservations", href: "/admin/reservations" },
  { icon: CreditCard, label: "Transactions", href: "/admin/transactions" },
  { icon: AlertTriangle, label: "Litiges", href: "/admin/disputes" },
  { icon: BarChart3, label: "Statistiques", href: "/admin/statistics" },
  { icon: Settings, label: "Paramètres", href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9F7F2]">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-[260px] bg-[#08382D] z-50 flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 flex items-center gap-3 border-b border-white/10">
          <div className="w-[80px] h-[80px] rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Irtaqii"
              width={64}
              height={64}
              className="rounded-lg object-contain"
            />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight font-[family-name:var(--font-playfair)]">
              Irtaqii
            </h1>
            <p className="text-white/50 text-xs">Espace Admin</p>
          </div>
          <button
            className="ml-auto lg:hidden text-white/70"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-[#10B981] text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 transition-all text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#C9A84C] flex items-center justify-center text-[#08382D] font-bold text-sm">
              SA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Admin</p>
              <p className="text-white/50 text-xs truncate">admin@irtaqii.com</p>
            </div>
            <ChevronDown
              size={14}
              className={`text-white/50 transition-transform ${profileOpen ? "rotate-180" : ""}`}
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

      <div className="lg:ml-[260px] min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-[#0F5A47]/10 px-4 sm:px-8 py-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-[#0F5A47]/10"
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={20} className="text-[#08382D]" />
              </button>
              <h1 className="text-xl font-bold text-[#08382D] font-[family-name:var(--font-playfair)]">
                Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative p-2.5 rounded-full hover:bg-[#0F5A47]/10 transition-all"
                >
                  <Bell size={20} className="text-[#0F5A47]" />
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    8
                  </span>
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#0F5A47]/10 z-50 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-semibold text-[#08382D]">Notifications</h3>
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                        8 non lues
                      </span>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {[
                        { text: "Nouveau tuteur en attente de vérification", time: "2 min", urgent: true },
                        { text: "Litige #1243 nécessite votre attention", time: "15 min", urgent: true },
                        { text: "Paiement tuteur confirmé — $450", time: "1h", urgent: false },
                        { text: "Nouvel élève inscrit : Famille Al-Rashid", time: "2h", urgent: false },
                      ].map((n, i) => (
                        <div key={i} className={`px-4 py-3 border-b border-gray-50 hover:bg-[#DFF3EC]/30 transition-colors ${n.urgent ? "bg-red-50/50" : ""}`}>
                          <p className={`text-sm ${n.urgent ? "text-red-700 font-medium" : "text-[#08382D]"}`}>{n.text}</p>
                          <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="w-10 h-10 rounded-full bg-[#08382D] flex items-center justify-center text-white font-bold text-sm">
                SA
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}