"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { CheckCircle2, AlertCircle, XCircle, Clock, AlertTriangle } from "lucide-react";

interface AttendanceItem { id: string; date: string; status: string; note: string | null; }

const statusCfg: Record<string, { color: string; bgClass: string; icon: React.ElementType; label: string }> = {
  HADIR: { color: "text-green-600", bgClass: "bg-green-50", icon: CheckCircle2, label: "Hadir" },
  SAKIT: { color: "text-amber-600", bgClass: "bg-amber-50", icon: Clock, label: "Sakit" },
  IZIN: { color: "text-blue-600", bgClass: "bg-blue-50", icon: AlertCircle, label: "Izin" },
  ALPHA: { color: "text-red-600", bgClass: "bg-red-50", icon: XCircle, label: "Alpha" },
};

export default function AbsensiPage() {
  const { data: session } = useSession();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [data, setData] = useState<AttendanceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = (session?.user as { id?: string })?.id;
    if (!userId) return;
    setLoading(true);
    fetch(`/api/portal/attendance?studentId=${userId}&month=${month}&year=${year}`)
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [session, month, year]);

  const counts = { HADIR: 0, SAKIT: 0, IZIN: 0, ALPHA: 0 };
  data.forEach((a) => { if (counts[a.status as keyof typeof counts] !== undefined) counts[a.status as keyof typeof counts]++; });
  const total = data.length || 1;
  const pct = data.length > 0 ? Math.round((counts.HADIR / total) * 100) : 100;

  const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  // Calendar grid
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const calDays: (AttendanceItem | null)[] = Array(firstDay === 0 ? 6 : firstDay - 1).fill(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const found = data.find((a) => new Date(a.date).getDate() === d);
    calDays.push(found || null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-gray-800">Rekap Absensi</h2><p className="text-gray-500 text-sm">{monthNames[month - 1]} {year}</p></div>
        <div className="flex gap-3">
          <select value={month} onChange={(e) => setMonth(parseInt(e.target.value))} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 outline-none">{monthNames.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select>
          <select value={year} onChange={(e) => setYear(parseInt(e.target.value))} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 outline-none"><option value={2025}>2025</option><option value={2024}>2024</option></select>
        </div>
      </div>

      {pct < 75 && data.length > 0 && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex items-start gap-3">
          <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-bold text-red-800 text-sm">Perhatian: Kehadiran Anda di bawah batas minimum!</h3>
            <p className="text-red-600 text-xs mt-1">Syarat kehadiran minimal untuk dapat mengikuti ujian adalah 75%. Silakan hubungi wali kelas Anda.</p>
          </div>
        </div>
      )}

      {/* Summary + Progress */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {Object.entries(statusCfg).map(([key, cfg]) => {
          const Icon = cfg.icon;
          return (
            <div key={key} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <Icon size={20} className={cfg.color} />
              <p className="text-2xl font-bold text-gray-800 mt-2">{counts[key as keyof typeof counts]}</p>
              <p className="text-gray-500 text-xs">{cfg.label}</p>
            </div>
          );
        })}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <p className="text-xs text-gray-500 mb-2">Kehadiran</p>
          <p className={`text-3xl font-bold ${pct >= 75 ? "text-green-600" : "text-red-600"}`}>{data.length > 0 ? `${pct}%` : "-"}</p>
          <div className="w-full h-2 bg-gray-100 rounded-full mt-2 overflow-hidden"><div className={`h-full rounded-full transition-all ${pct >= 75 ? "bg-green-500" : "bg-red-500"}`} style={{ width: data.length > 0 ? `${pct}%` : "0%" }} /></div>
          <p className="text-[10px] text-gray-400 mt-1">Target minimal: 75%</p>
        </div>
      </div>

      {loading ? (
        <div className="h-64 bg-gray-50 rounded-2xl animate-pulse"></div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Calendar */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-bold text-gray-700 text-sm mb-4">Kalender Kehadiran</h3>
            <div className="grid grid-cols-7 gap-1 text-center mb-2">{["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => <span key={d} className="text-[10px] text-gray-400 font-semibold">{d}</span>)}</div>
            <div className="grid grid-cols-7 gap-1">
              {calDays.map((item, i) => {
                const dayNum = i - (firstDay === 0 ? 5 : firstDay - 2);
                if (!item && dayNum < 1) return <div key={i} />;
                const bg = item ? { HADIR: "bg-green-100 text-green-700", SAKIT: "bg-amber-100 text-amber-700", IZIN: "bg-blue-100 text-blue-700", ALPHA: "bg-red-100 text-red-700" }[item.status] || "bg-gray-100" : "bg-gray-50 text-gray-300";
                return <div key={i} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-semibold ${bg}`}>{item ? new Date(item.date).getDate() : dayNum > 0 && dayNum <= daysInMonth ? dayNum : ""}</div>;
              })}
            </div>
          </div>

          {/* Detail Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50"><h3 className="font-bold text-gray-700 text-sm">Detail Harian</h3></div>
            <div className="overflow-y-auto max-h-[360px] divide-y divide-gray-50">
              {data.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">Belum ada data absensi bulan ini.</div>
              ) : (
                data.map((a) => {
                  const cfg = statusCfg[a.status]; const Icon = cfg.icon;
                  return (
                    <div key={a.id} className="px-6 py-3 flex items-center justify-between">
                      <span className="text-sm text-gray-600">{new Date(a.date).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" })}</span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${cfg.bgClass} ${cfg.color}`}><Icon size={12} />{cfg.label}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
