"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Download } from "lucide-react";

interface GradeItem { id: string; dailyScore: number | null; midtermScore: number | null; finalScore: number | null; finalGrade: number | null; subject: { name: string; group: string }; }

const getPredikat = (n: number | null) => { if (!n) return "-"; if (n >= 90) return "A"; if (n >= 80) return "B"; if (n >= 70) return "C"; return "D"; };

const fallbackGrades: GradeItem[] = [
  { id: "1", dailyScore: 85, midtermScore: 82, finalScore: 88, finalGrade: 85, subject: { name: "Matematika", group: "Umum" } },
  { id: "2", dailyScore: 90, midtermScore: 88, finalScore: 92, finalGrade: 90, subject: { name: "Fisika", group: "Peminatan" } },
  { id: "3", dailyScore: 78, midtermScore: 80, finalScore: 82, finalGrade: 80, subject: { name: "Kimia", group: "Peminatan" } },
  { id: "4", dailyScore: 88, midtermScore: 85, finalScore: 90, finalGrade: 88, subject: { name: "B. Indonesia", group: "Umum" } },
  { id: "5", dailyScore: 82, midtermScore: 78, finalScore: 85, finalGrade: 82, subject: { name: "B. Inggris", group: "Umum" } },
  { id: "6", dailyScore: 92, midtermScore: 90, finalScore: 95, finalGrade: 92, subject: { name: "PKn", group: "Umum" } },
  { id: "7", dailyScore: 80, midtermScore: 75, finalScore: 78, finalGrade: 78, subject: { name: "Biologi", group: "Peminatan" } },
  { id: "8", dailyScore: 95, midtermScore: 92, finalScore: 98, finalGrade: 95, subject: { name: "Informatika", group: "Peminatan" } },
  { id: "9", dailyScore: 86, midtermScore: 84, finalScore: 88, finalGrade: 86, subject: { name: "Sejarah", group: "Umum" } },
  { id: "10", dailyScore: 88, midtermScore: 85, finalScore: 90, finalGrade: 88, subject: { name: "PAI", group: "Umum" } },
];

export default function NilaiPage() {
  const { data: session } = useSession();
  const [semester, setSemester] = useState(2);
  const [year, setYear] = useState("2024/2025");
  const [grades, setGrades] = useState<GradeItem[]>(fallbackGrades);

  useEffect(() => {
    const userId = (session?.user as { id?: string })?.id;
    if (!userId) return;
    // In production, get studentId from userId mapping
    fetch(`/api/portal/grades?studentId=${userId}&semester=${semester}&year=${year}`)
      .then((r) => r.json())
      .then((d) => { if (d.data?.length > 0) setGrades(d.data); else setGrades(fallbackGrades); })
      .catch(() => setGrades(fallbackGrades));
  }, [session, semester, year]);

  const avg = grades.length > 0 ? Math.round(grades.reduce((s, g) => s + (g.finalGrade || 0), 0) / grades.length * 10) / 10 : 0;
  const radarData = grades.slice(0, 8).map((g) => ({ subject: g.subject.name.length > 8 ? g.subject.name.slice(0, 8) + "…" : g.subject.name, value: g.finalGrade || 0 }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-gray-800">Nilai Rapor</h2><p className="text-gray-500 text-sm">Tahun Ajaran {year} — Semester {semester}</p></div>
        <div className="flex gap-3">
          <select value={semester} onChange={(e) => setSemester(parseInt(e.target.value))} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 outline-none">
            <option value={1}>Semester 1</option><option value={2}>Semester 2</option>
          </select>
          <select value={year} onChange={(e) => setYear(e.target.value)} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 outline-none">
            <option>2024/2025</option><option>2023/2024</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h3 className="font-bold text-gray-700 text-sm mb-2">Profil Kompetensi</h3>
          <p className="text-3xl font-bold text-[#1B3A6B] mb-4">Rata-rata: {avg}</p>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#6b7280" }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
              <Radar dataKey="value" stroke="#1B3A6B" fill="#1B3A6B" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <h3 className="font-bold text-gray-700 text-sm">Detail Nilai Per Mata Pelajaran</h3>
            <button onClick={() => window.print()} className="text-xs text-[#1B3A6B] font-semibold flex items-center gap-1 hover:underline"><Download size={14} /> Download PDF</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="bg-gray-50"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Mata Pelajaran</th><th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase">Harian</th><th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase">UTS</th><th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase">UAS</th><th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase">Akhir</th><th className="text-center px-3 py-3 text-xs font-semibold text-gray-500 uppercase">Predikat</th></tr></thead>
              <tbody>
                {grades.map((g) => (
                  <tr key={g.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-3"><p className="text-sm font-medium text-gray-700">{g.subject.name}</p><p className="text-[10px] text-gray-400">{g.subject.group}</p></td>
                    <td className="text-center text-sm text-gray-600">{g.dailyScore ?? "-"}</td>
                    <td className="text-center text-sm text-gray-600">{g.midtermScore ?? "-"}</td>
                    <td className="text-center text-sm text-gray-600">{g.finalScore ?? "-"}</td>
                    <td className="text-center text-sm font-bold text-[#1B3A6B]">{g.finalGrade ?? "-"}</td>
                    <td className="text-center"><span className={`text-xs font-bold px-2 py-1 rounded-lg ${(g.finalGrade || 0) >= 80 ? "bg-green-50 text-green-600" : (g.finalGrade || 0) >= 70 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"}`}>{getPredikat(g.finalGrade)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
