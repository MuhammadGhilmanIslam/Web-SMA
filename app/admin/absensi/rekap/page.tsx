"use client";

import { useEffect, useState } from "react";
import { Download, ArrowLeft } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import * as XLSX from "xlsx";
import Link from "next/link";

interface ClassItem { id: string; name: string; }
interface SummaryRecord { id: string; name: string; nis: string; hadir: number; sakit: number; izin: number; alpha: number; percentage: number; total: number; }

export default function RekapAbsensiPage() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  
  const [summary, setSummary] = useState<SummaryRecord[]>([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/classes").then((r) => r.json()).then((d) => {
      if (d.data && d.data.length > 0) {
        setClasses(d.data);
        setSelectedClassId(d.data[0].id);
      }
    });
  }, []);

  const fetchData = () => {
    if (!selectedClassId) return;
    setLoading(true);
    fetch(`/api/admin/attendance/summary?classId=${selectedClassId}&month=${month}&year=${year}`)
      .then((r) => r.json())
      .then((d) => {
        setSummary(d.summary || []);
        setChartData(d.chartData || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [selectedClassId, month, year]);

  const exportExcel = () => {
    const rows = summary.map((s, i) => ({
      No: i + 1, NIS: s.nis, Nama: s.name, 
      Hadir: s.hadir, Sakit: s.sakit, Izin: s.izin, Alpha: s.alpha, 
      "Kehadiran (%)": s.percentage
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Rekap_Absensi");
    XLSX.writeFile(wb, `Rekap_Absensi_${month}_${year}.xlsx`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link href="/admin/absensi" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 mb-2"><ArrowLeft size={16} /> Kembali ke Input</Link>
          <h2 className="text-2xl font-bold text-white">Rekap Absensi Bulanan</h2>
        </div>
        <button onClick={exportExcel} disabled={summary.length === 0} className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl disabled:opacity-50"><Download size={16} /> Export Excel</button>
      </div>

      <div className="flex flex-wrap gap-3">
        <select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          {["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"].map((m, i) => <option key={m} value={i+1}>{m}</option>)}
        </select>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          {[2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl h-64 animate-pulse" />
      ) : (
        <>
          {/* Chart */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-white font-semibold text-sm mb-4">Grafik Kehadiran Harian (Bulan {month}/{year})</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: '#374151', opacity: 0.2 }} contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff', borderRadius: '8px' }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="hadir" name="Hadir" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="tidakHadir" name="Tidak Hadir" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Table */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-800/50">
                    <th className="p-4 text-xs font-semibold text-gray-500 w-12 text-center">No</th>
                    <th className="p-4 text-xs font-semibold text-gray-500">Nama Siswa</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 text-center text-green-400">Hadir</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 text-center text-amber-400">Sakit</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 text-center text-blue-400">Izin</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 text-center text-red-400">Alpha</th>
                    <th className="p-4 text-xs font-semibold text-gray-500 text-center">% Kehadiran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {summary.length === 0 ? (
                    <tr><td colSpan={7} className="p-8 text-center text-gray-500">Belum ada data rekap untuk bulan ini.</td></tr>
                  ) : (
                    summary.map((s, i) => (
                      <tr key={s.id} className={`hover:bg-gray-800/20 transition-colors ${s.percentage < 75 ? 'bg-red-500/10' : ''}`}>
                        <td className="p-4 text-sm text-gray-500 text-center">{i + 1}</td>
                        <td className="p-4">
                          <p className="text-white text-sm font-semibold"><Link href={`/admin/absensi/${s.id}`} className="hover:text-blue-400">{s.name}</Link></p>
                          <p className="text-gray-500 text-xs font-mono">{s.nis}</p>
                        </td>
                        <td className="p-4 text-center font-bold text-gray-300">{s.hadir}</td>
                        <td className="p-4 text-center font-bold text-gray-300">{s.sakit}</td>
                        <td className="p-4 text-center font-bold text-gray-300">{s.izin}</td>
                        <td className="p-4 text-center font-bold text-gray-300">{s.alpha}</td>
                        <td className="p-4 text-center">
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${s.percentage >= 75 ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                            {s.percentage}%
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
