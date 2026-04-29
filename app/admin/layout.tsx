"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { SessionProvider } from "next-auth/react";
import Link from "next/link";
import {
  LayoutDashboard, Newspaper, ImageIcon, Users, GraduationCap,
  MessageSquare, Settings, School, LogOut, Menu, X, ChevronDown,
  Bell, Trophy, UserCheck, Layers, CalendarDays, ClipboardCheck, Building2, Megaphone
} from "lucide-react";

// ── Sidebar Nav Items ────────────────────────────────
const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Profil Sekolah", href: "/admin/profil", icon: School },
  { label: "Berita", href: "/admin/berita", icon: Newspaper },
  { label: "Galeri", href: "/admin/galeri", icon: ImageIcon },
  { label: "Fasilitas", href: "/admin/fasilitas", icon: Building2 },
  { label: "Guru & Staf", href: "/admin/guru", icon: Users },
  { label: "Siswa", href: "/admin/siswa", icon: UserCheck },
  { label: "Kelas", href: "/admin/kelas", icon: Layers },
  { label: "Jadwal", href: "/admin/jadwal", icon: CalendarDays },
  { label: "Absensi", href: "/admin/absensi", icon: ClipboardCheck },
  { label: "Prestasi", href: "/admin/prestasi", icon: Trophy },
  { label: "Pengumuman", href: "/admin/pengumuman", icon: Megaphone },
  { label: "PPDB", href: "/admin/ppdb", icon: GraduationCap },
  { label: "Pesan Masuk", href: "/admin/pesan", icon: MessageSquare },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: Settings },
];

// ── Inner Layout (needs session) ─────────────────────
function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Login page gets no admin layout
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const userName = session?.user?.name || "Admin";
  const userEmail = session?.user?.email || "";

  return (
    <div className="min-h-screen bg-gray-950 flex">
      {/* ── Sidebar ───────────────────────────── */}
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-gray-800 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
            <School className="text-white" size={18} />
          </div>
          <div>
            <h2 className="font-bold text-white text-sm leading-tight">SMA Bina Bangsa</h2>
            <p className="text-[11px] text-gray-500">Admin Panel</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden text-gray-500 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <Icon size={18} />
                {item.label}
                {item.label === "Pesan Masuk" && (
                  <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Info Bottom */}
        <div className="p-3 border-t border-gray-800 shrink-0">
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 text-sm font-medium transition-all"
          >
            <LogOut size={18} />
            Keluar
          </button>
        </div>
      </aside>

      {/* ── Main Content ──────────────────────── */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          {/* Left: Hamburger + Page title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Menu size={22} />
            </button>
            <h1 className="text-white font-semibold hidden sm:block">
              {navItems.find((i) => i.href === pathname)?.label || "Dashboard"}
            </h1>
          </div>

          {/* Right: Notifications + Profile */}
          <div className="flex items-center gap-3">
            <button className="relative text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-gray-800 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xs">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-white text-sm font-medium leading-tight">{userName}</p>
                  <p className="text-gray-500 text-[11px]">{userEmail}</p>
                </div>
                <ChevronDown size={14} className="text-gray-500 hidden sm:block" />
              </button>

              {/* Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl py-2 z-50">
                  <Link href="/admin/pengaturan" className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
                    Pengaturan
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/admin/login" })}
                    className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// ── Root Admin Layout (wraps with SessionProvider) ───
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </SessionProvider>
  );
}
