"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Printer, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

interface ScheduleItem { id: string; classId: string; subjectName: string; teacherName: string; dayOfWeek: string; startTime: string; endTime: string; roomNumber: string | null; }

const classes = ["X-IPA-1", "X-IPA-2", "X-IPS-1", "XI-IPA-1", "XI-IPA-2", "XI-IPS-1", "XII-IPA-1", "XII-IPA-2", "XII-IPS-1"];
const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const timeSlots = [
  { start: "07:00", end: "07:45", label: "07:00 - 07:45" },
  { start: "07:45", end: "08:30", label: "07:45 - 08:30" },
  { start: "08:30", end: "09:15", label: "08:30 - 09:15" },
  { start: "09:15", end: "10:00", label: "09:15 - 10:00" },
  { start: "10:15", end: "11:00", label: "10:15 - 11:00" },
  { start: "11:00", end: "11:45", label: "11:00 - 11:45" },
  { start: "12:30", end: "13:15", label: "12:30 - 13:15" },
  { start: "13:15", end: "14:00", label: "13:15 - 14:00" },
];

const dayColors: Record<string, string> = { Senin: "bg-blue-50 text-blue-700 border-blue-200", Selasa: "bg-green-50 text-green-700 border-green-200", Rabu: "bg-purple-50 text-purple-700 border-purple-200", Kamis: "bg-amber-50 text-amber-700 border-amber-200", Jumat: "bg-rose-50 text-rose-700 border-rose-200", Sabtu: "bg-cyan-50 text-cyan-700 border-cyan-200" };

// Fallback jadwal
function generateFallback(classId: string): ScheduleItem[] {
  const subjects = ["Matematika", "Fisika", "Kimia", "B. Indonesia", "B. Inggris", "PKn", "Sejarah", "Biologi", "PAI", "Penjaskes", "Informatika", "Seni Budaya"];
  const teachers = ["Bu Siti", "Pak Eko", "Bu Dewi", "Pak Agus", "Bu Rina", "Pak Fajar", "Bu Nur", "Pak Budi"];
  const result: ScheduleItem[] = [];
  let idx = 0;
  days.forEach((day) => {
    const slotsForDay = day === "Jumat" ? timeSlots.slice(0, 6) : day === "Sabtu" ? timeSlots.slice(0, 4) : timeSlots;
    slotsForDay.forEach((slot) => {
      result.push({ id: `${classId}-${day}-${slot.start}`, classId, subjectName: subjects[idx % subjects.length], teacherName: teachers[idx % teachers.length], dayOfWeek: day, startTime: slot.start, endTime: slot.end, roomNumber: null });
      idx++;
    });
  });
  return result;
}

export default function JadwalPage() {
  const [selectedClass, setSelectedClass] = useState("X-IPA-1");
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    fetch(`/api/schedule?classId=${selectedClass}`)
      .then((r) => r.json())
      .then((d) => { if (d.data?.length > 0) setSchedule(d.data); else setSchedule(generateFallback(selectedClass)); })
      .catch(() => setSchedule(generateFallback(selectedClass)));
  }, [selectedClass]);

  const getCell = (day: string, slot: typeof timeSlots[0]) => schedule.find((s) => s.dayOfWeek === day && s.startTime === slot.start);

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHero title="Jadwal Pelajaran" subtitle="Jadwal pelajaran per kelas dan rombongan belajar SMA Bina Bangsa." breadcrumbs={[{ label: "Akademik", href: "/akademik" }, { label: "Jadwal Pelajaran" }]} />

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="relative">
              <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-3 text-sm font-semibold text-primary hover:border-primary transition-colors shadow-sm">
                Kelas: <span className="text-accent">{selectedClass}</span> <ChevronDown size={16} className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl z-50 py-2 max-h-60 overflow-y-auto">
                  {classes.map((c) => (
                    <button key={c} onClick={() => { setSelectedClass(c); setDropdownOpen(false); }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${selectedClass === c ? "bg-primary/5 text-primary font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>{c}</button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => window.print()} className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-5 py-3 rounded-xl hover:bg-primary/90 transition-colors shadow-lg text-sm"><Printer size={16} /> Cetak Jadwal</button>
          </div>

          {/* Schedule Table */}
          <motion.div key={selectedClass} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:shadow-none print:border-gray-300">
            <div className="px-6 py-4 border-b border-gray-100 print:border-gray-300">
              <h3 className="font-heading font-bold text-primary text-lg">Jadwal Pelajaran — Kelas {selectedClass}</h3>
              <p className="text-gray-500 text-xs">Tahun Ajaran 2025/2026 Semester Genap</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-500 w-28 border-r border-gray-100">Jam</th>
                    {days.map((d) => <th key={d} className="text-center px-3 py-3 text-xs font-semibold uppercase text-gray-500 border-r border-gray-100 last:border-r-0">{d}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {timeSlots.map((slot, i) => (
                    <tr key={slot.start} className={`border-t border-gray-50 ${i === 3 || i === 5 ? "border-t-2 border-t-gray-200" : ""}`}>
                      <td className="px-4 py-2 text-xs font-mono text-gray-500 border-r border-gray-100 whitespace-nowrap">
                        {slot.label}
                        {i === 3 && <span className="block text-[10px] text-amber-600 font-semibold">Istirahat 1</span>}
                        {i === 5 && <span className="block text-[10px] text-amber-600 font-semibold">Istirahat 2</span>}
                      </td>
                      {days.map((day) => {
                        const cell = getCell(day, slot);
                        return (
                          <td key={day} className="px-2 py-1.5 border-r border-gray-50 last:border-r-0">
                            {cell ? (
                              <div className={`rounded-lg p-2 text-center border ${dayColors[day] || "bg-gray-50 text-gray-700 border-gray-200"}`}>
                                <p className="text-xs font-bold leading-tight">{cell.subjectName}</p>
                                <p className="text-[10px] opacity-70 mt-0.5">{cell.teacherName}</p>
                              </div>
                            ) : <div className="text-center text-gray-300 text-xs py-3">—</div>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
