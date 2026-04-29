"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { signOut, useSession, SessionProvider } from "next-auth/react";
import Link from "next/link";
import {
  LayoutDashboard, BookOpen, CalendarDays, ClipboardCheck,
  CreditCard, Megaphone, LogOut, Menu, X, GraduationCap,
} from "lucide-react";
import NotificationBell from "@/components/portal/NotificationBell";

const navItems = [
  { label: "Dashboard", href: "/portal", icon: LayoutDashboard },
  { label: "Nilai Rapor", href: "/portal/nilai", icon: BookOpen },
  { label: "Jadwal", href: "/portal/jadwal", icon: CalendarDays },
  { label: "Absensi", href: "/portal/absensi", icon: ClipboardCheck },
  { label: "Tagihan SPP", href: "/portal/tagihan", icon: CreditCard },
  { label: "Pengumuman", href: "/portal/pengumuman", icon: Megaphone },
];

function PortalLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === "/portal/login") return <>{children}</>;

  const userName = session?.user?.name || "Siswa";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="h-16 flex items-center gap-3 px-6 border-b border-gray-100 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1B3A6B] to-blue-600 flex items-center justify-center shadow"><GraduationCap className="text-white" size={18} /></div>
          <div><h2 className="font-bold text-[#1B3A6B] text-sm leading-tight">Portal Siswa</h2><p className="text-[11px] text-gray-400">SMA Bina Bangsa</p></div>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden text-gray-400"><X size={20} /></button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-[#1B3A6B]/10 text-[#1B3A6B] border border-[#1B3A6B]/15" : "text-gray-500 hover:text-[#1B3A6B] hover:bg-gray-50"}`}>
                <Icon size={18} />{item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-100 shrink-0">
          <button onClick={() => signOut({ callbackUrl: "/portal/login" })}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 text-sm font-medium transition-all">
            <LogOut size={18} /> Keluar
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-400 hover:text-[#1B3A6B] p-1.5 rounded-lg hover:bg-gray-50"><Menu size={22} /></button>
            <h1 className="text-[#1B3A6B] font-semibold hidden sm:block">{navItems.find((i) => i.href === pathname)?.label || "Portal Siswa"}</h1>
          </div>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1B3A6B] to-blue-600 flex items-center justify-center text-white font-bold text-xs">{userName.charAt(0)}</div>
            <span className="text-sm font-medium text-gray-700 hidden sm:block">{userName}</span>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <SessionProvider><PortalLayoutInner>{children}</PortalLayoutInner></SessionProvider>;
}
