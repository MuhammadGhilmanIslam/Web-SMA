"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  GraduationCap, Newspaper, ImageIcon, MessageSquare,
  TrendingUp, Clock, ChevronRight, Plus, Eye,
  CheckCircle2, XCircle, AlertCircle
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

// ── Types ────────────────────────────────────────────
interface Stats {
  totalPPDB: number;
  totalNews: number;
  totalGallery: number;
  unreadMessages: number;
}

interface PPDBEntry {
  id: string;
  registrationNo: string;
  fullName: string;
  previousSchool: string;
  status: string;
  createdAt: string;
}

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  isRead: boolean;
  createdAt: string;
}

interface PPDBStatus {
  status: string;
  count: number;
}

// Fallback chart data when DB is empty
const fallbackChartData = [
  { month: "Jan", count: 12 },
  { month: "Feb", count: 19 },
  { month: "Mar", count: 28 },
  { month: "Apr", count: 45 },
  { month: "Mei", count: 67 },
  { month: "Jun", count: 89 },
  { month: "Jul", count: 124 },
];

const PIE_COLORS = ["#3b82f6", "#10b981", "#ef4444"];

// ── Stat Card ────────────────────────────────────────
function StatCard({ label, value, icon: Icon, color, href }: {
  label: string; value: number; icon: React.ElementType; color: string; href: string;
}) {
  return (
    <Link href={href} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
          <Icon className="text-white" size={22} />
        </div>
      </div>
    </Link>
  );
}

// ── Status Badge ─────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string; icon: React.ElementType }> = {
    PENDING: { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-400", icon: Clock },
    APPROVED: { bg: "bg-green-500/10 border-green-500/30", text: "text-green-400", icon: CheckCircle2 },
    REJECTED: { bg: "bg-red-500/10 border-red-500/30", text: "text-red-400", icon: XCircle },
  };
  const c = config[status] || config.PENDING;
  const Icon = c.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${c.bg} ${c.text}`}>
      <Icon size={12} /> {status}
    </span>
  );
}

// ── Main Dashboard ───────────────────────────────────
export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalPPDB: 0, totalNews: 0, totalGallery: 0, unreadMessages: 0 });
  const [recentPPDB, setRecentPPDB] = useState<PPDBEntry[]>([]);
  const [recentMessages, setRecentMessages] = useState<Message[]>([]);
  const [ppdbByStatus, setPpdbByStatus] = useState<PPDBStatus[]>([]);
  const [chartData, setChartData] = useState(fallbackChartData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((data) => {
        if (data.stats) setStats(data.stats);
        if (data.recentPPDB) setRecentPPDB(data.recentPPDB);
        if (data.recentMessages) setRecentMessages(data.recentMessages);
        if (data.ppdbByStatus?.length > 0) setPpdbByStatus(data.ppdbByStatus);
        if (data.ppdbByMonth?.length > 0) {
          setChartData(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (data.ppdbByMonth as any[]).map((m: { month: string; count: number }) => ({
              month: m.month.split("-")[1],
              count: m.count,
            }))
          );
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl h-28" />
          ))}
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl h-80" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ── Quick Actions ────────────────────── */}
      <div className="flex flex-wrap gap-3">
        <Link href="/admin/berita" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-lg shadow-blue-500/20">
          <Plus size={16} /> Tulis Berita
        </Link>
        <Link href="/admin/ppdb" className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors border border-gray-700">
          <Eye size={16} /> Lihat Pendaftar
        </Link>
      </div>

      {/* ── Stat Cards ───────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Pendaftar PPDB" value={stats.totalPPDB} icon={GraduationCap} color="bg-gradient-to-br from-blue-600 to-cyan-500" href="/admin/ppdb" />
        <StatCard label="Total Berita" value={stats.totalNews} icon={Newspaper} color="bg-gradient-to-br from-emerald-600 to-teal-500" href="/admin/berita" />
        <StatCard label="Foto Galeri" value={stats.totalGallery} icon={ImageIcon} color="bg-gradient-to-br from-purple-600 to-violet-500" href="/admin/galeri" />
        <StatCard label="Pesan Belum Dibaca" value={stats.unreadMessages} icon={MessageSquare} color="bg-gradient-to-br from-orange-600 to-amber-500" href="/admin/pesan" />
      </div>

      {/* ── Charts Row ───────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="xl:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-lg">Pendaftar PPDB per Bulan</h3>
              <p className="text-gray-500 text-sm">Grafik tren pendaftaran 7 bulan terakhir</p>
            </div>
            <TrendingUp className="text-blue-400" size={20} />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111827",
                  border: "1px solid #374151",
                  borderRadius: "12px",
                  color: "#fff",
                  fontSize: "13px",
                }}
              />
              <Bar dataKey="count" fill="url(#blueGradient)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h3 className="text-white font-bold text-lg mb-1">Status PPDB</h3>
          <p className="text-gray-500 text-sm mb-4">Distribusi status pendaftar</p>

          {ppdbByStatus.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={ppdbByStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} innerRadius={50} strokeWidth={0}>
                    {ppdbByStatus.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #374151", borderRadius: "12px", color: "#fff", fontSize: "13px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {ppdbByStatus.map((s, i) => (
                  <div key={s.status} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-gray-400">{s.status}</span>
                    </span>
                    <span className="text-white font-semibold">{s.count}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[200px] text-gray-600">
              <AlertCircle size={32} className="mb-2" />
              <p className="text-sm">Belum ada data</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Tables Row ───────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent PPDB */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-bold">Pendaftar PPDB Terbaru</h3>
            <Link href="/admin/ppdb" className="text-blue-400 text-sm hover:text-blue-300 flex items-center gap-1">
              Lihat Semua <ChevronRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-gray-500 text-xs uppercase tracking-wider border-b border-gray-800">
                  <th className="text-left px-6 py-3">No. Daftar</th>
                  <th className="text-left px-6 py-3">Nama</th>
                  <th className="text-left px-6 py-3">Asal Sekolah</th>
                  <th className="text-left px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentPPDB.length > 0 ? recentPPDB.map((item) => (
                  <tr key={item.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-6 py-3 text-blue-400 text-sm font-mono">{item.registrationNo}</td>
                    <td className="px-6 py-3 text-white text-sm font-medium">{item.fullName}</td>
                    <td className="px-6 py-3 text-gray-400 text-sm">{item.previousSchool}</td>
                    <td className="px-6 py-3"><StatusBadge status={item.status} /></td>
                  </tr>
                )) : (
                  <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-600 text-sm">Belum ada pendaftar</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
            <h3 className="text-white font-bold">Pesan Masuk Terbaru</h3>
            <Link href="/admin/pesan" className="text-blue-400 text-sm hover:text-blue-300 flex items-center gap-1">
              Lihat Semua <ChevronRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-800/50">
            {recentMessages.length > 0 ? recentMessages.map((msg) => (
              <div key={msg.id} className="px-6 py-4 hover:bg-gray-800/30 transition-colors flex items-start gap-4">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${msg.isRead ? "bg-gray-700" : "bg-blue-500"}`} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white text-sm font-semibold truncate">{msg.name}</span>
                    <span className="text-gray-600 text-xs">{msg.email}</span>
                  </div>
                  <p className="text-gray-400 text-sm truncate">{msg.subject}</p>
                  <p className="text-gray-600 text-xs mt-1">
                    {new Date(msg.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
            )) : (
              <div className="px-6 py-8 text-center text-gray-600 text-sm">Belum ada pesan</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
