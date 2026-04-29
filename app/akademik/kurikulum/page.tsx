"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, ChevronDown, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

interface Subject { id: string; name: string; group: string; hoursPerWeek: number; gradeLevel: string; teacherName: string | null; }

const grades = ["X", "XI", "XII"];
const groupColors: Record<string, string> = { Umum: "bg-blue-500/10 text-blue-600", Peminatan: "bg-purple-500/10 text-purple-600", "Muatan Lokal": "bg-amber-500/10 text-amber-700" };

// Fallback data ketika database kosong
const fallback: Subject[] = [
  { id: "1", name: "Pendidikan Agama Islam", group: "Umum", hoursPerWeek: 3, gradeLevel: "X", teacherName: "Hj. Nur Hidayah, M.Pd." },
  { id: "2", name: "PKn", group: "Umum", hoursPerWeek: 2, gradeLevel: "X", teacherName: "Agus Riyanto, S.Pd." },
  { id: "3", name: "Bahasa Indonesia", group: "Umum", hoursPerWeek: 4, gradeLevel: "X", teacherName: "Dewi Lestari, S.Pd." },
  { id: "4", name: "Matematika", group: "Umum", hoursPerWeek: 4, gradeLevel: "X", teacherName: "Siti Aminah, S.Pd." },
  { id: "5", name: "Bahasa Inggris", group: "Umum", hoursPerWeek: 3, gradeLevel: "X", teacherName: null },
  { id: "6", name: "Fisika", group: "Peminatan", hoursPerWeek: 4, gradeLevel: "X", teacherName: "Eko Prasetyo, M.Pd." },
  { id: "7", name: "Kimia", group: "Peminatan", hoursPerWeek: 3, gradeLevel: "X", teacherName: null },
  { id: "8", name: "Biologi", group: "Peminatan", hoursPerWeek: 3, gradeLevel: "X", teacherName: null },
  { id: "9", name: "Informatika", group: "Peminatan", hoursPerWeek: 3, gradeLevel: "X", teacherName: "Fajar Nugroho, S.Kom." },
  { id: "10", name: "Seni Budaya", group: "Muatan Lokal", hoursPerWeek: 2, gradeLevel: "X", teacherName: null },
  { id: "11", name: "Bahasa Jawa", group: "Muatan Lokal", hoursPerWeek: 2, gradeLevel: "X", teacherName: null },
];

const groupDesc: Record<string, string> = {
  Umum: "Mata pelajaran wajib yang harus ditempuh seluruh siswa sesuai Kurikulum Merdeka.",
  Peminatan: "Mata pelajaran pilihan berdasarkan minat dan jalur akademik siswa.",
  "Muatan Lokal": "Mata pelajaran kearifan lokal dan keterampilan daerah.",
};

export default function KurikulumPage() {
  const [activeGrade, setActiveGrade] = useState("X");
  const [subjects, setSubjects] = useState<Subject[]>(fallback);
  const [openGroup, setOpenGroup] = useState<string | null>("Umum");

  useEffect(() => {
    fetch(`/api/subjects?gradeLevel=${activeGrade}`)
      .then((r) => r.json())
      .then((d) => { if (d.data?.length > 0) setSubjects(d.data); else setSubjects(fallback.map((s) => ({ ...s, gradeLevel: activeGrade }))); })
      .catch(() => setSubjects(fallback));
  }, [activeGrade]);

  const groups = [...new Set(subjects.map((s) => s.group))];
  const totalHours = subjects.reduce((sum, s) => sum + s.hoursPerWeek, 0);

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHero title="Kurikulum" subtitle="Struktur kurikulum dan mata pelajaran SMA Bina Bangsa berdasarkan Kurikulum Merdeka." breadcrumbs={[{ label: "Akademik", href: "/akademik" }, { label: "Kurikulum" }]} />

      {/* Kurikulum Overview */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4"><BookOpen size={16} /> Kurikulum Merdeka</div>
            <p className="text-gray-600 leading-relaxed">SMA Bina Bangsa menerapkan <strong>Kurikulum Merdeka</strong> yang memberikan fleksibilitas kepada siswa untuk memilih mata pelajaran sesuai minat, bakat, dan aspirasi karier. Kurikulum ini menekankan pengembangan karakter, kompetensi, dan literasi secara holistik.</p>
          </div>
        </div>
      </section>

      {/* Grade Tabs + Table */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div className="flex gap-2">
              {grades.map((g) => (
                <button key={g} onClick={() => setActiveGrade(g)} className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeGrade === g ? "bg-primary text-white shadow-lg" : "bg-white text-primary border border-gray-200 hover:border-primary"}`}>Kelas {g}</button>
              ))}
            </div>
            <div className="text-sm text-gray-500">Total: <strong className="text-primary">{totalHours} jam/minggu</strong></div>
          </div>

          {/* Table */}
          <motion.div key={activeGrade} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-10">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="bg-gray-50 border-b border-gray-100"><th className="text-left px-6 py-3.5 text-xs font-semibold uppercase text-gray-500">Mata Pelajaran</th><th className="text-left px-6 py-3.5 text-xs font-semibold uppercase text-gray-500">Kelompok</th><th className="text-center px-6 py-3.5 text-xs font-semibold uppercase text-gray-500">Jam/Minggu</th><th className="text-left px-6 py-3.5 text-xs font-semibold uppercase text-gray-500">Guru Pengampu</th></tr></thead>
                <tbody>
                  {subjects.map((s) => (
                    <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-3.5 text-sm font-medium text-gray-800">{s.name}</td>
                      <td className="px-6 py-3.5"><span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${groupColors[s.group] || "bg-gray-100 text-gray-600"}`}>{s.group}</span></td>
                      <td className="px-6 py-3.5 text-center text-sm font-bold text-primary">{s.hoursPerWeek}</td>
                      <td className="px-6 py-3.5 text-sm text-gray-500">{s.teacherName || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Accordion */}
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Kelompok Mata Pelajaran</h3>
          <div className="space-y-3">
            {groups.map((g) => (
              <div key={g} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <button onClick={() => setOpenGroup(openGroup === g ? null : g)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-semibold text-gray-800">{g}</span>
                  <ChevronDown size={18} className={`text-gray-400 transition-transform ${openGroup === g ? "rotate-180" : ""}`} />
                </button>
                {openGroup === g && (
                  <div className="px-6 pb-4 text-sm text-gray-600 border-t border-gray-50 pt-3">
                    <p>{groupDesc[g] || "Deskripsi kelompok mata pelajaran."}</p>
                    <p className="mt-2 text-gray-500">Jumlah mapel: <strong>{subjects.filter((s) => s.group === g).length}</strong> — Total jam: <strong>{subjects.filter((s) => s.group === g).reduce((sum, s) => sum + s.hoursPerWeek, 0)}</strong> jam/minggu</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Download */}
          <div className="mt-10 text-center">
            <a href="#" className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors shadow-lg"><Download size={18} /> Download Dokumen Kurikulum (PDF)</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
