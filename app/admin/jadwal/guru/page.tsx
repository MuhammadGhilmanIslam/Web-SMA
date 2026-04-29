"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { generateEmptyScheduleGrid } from "@/lib/scheduleUtils";
import { Calendar, Users } from "lucide-react";

interface Schedule { id: string; subjectName: string; classId: string; dayOfWeek: string; startTime: string; endTime: string; roomNumber: string | null; }
interface Teacher { id: string; name: string; }

const getColor = (name: string) => {
  if (!name) return "bg-gray-800 text-gray-400 border-gray-700";
  const colors = [
    "bg-red-500/10 border-red-500/20 text-red-400",
    "bg-blue-500/10 border-blue-500/20 text-blue-400",
    "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    "bg-amber-500/10 border-amber-500/20 text-amber-400",
    "bg-purple-500/10 border-purple-500/20 text-purple-400",
    "bg-pink-500/10 border-pink-500/20 text-pink-400",
    "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
    "bg-teal-500/10 border-teal-500/20 text-teal-400",
  ];
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
  return colors[sum % colors.length];
};

export default function AdminJadwalGuruPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedTeacherName, setSelectedTeacherName] = useState("");
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);

  const { days, timeSlots } = generateEmptyScheduleGrid();

  useEffect(() => {
    fetch("/api/teachers").then((r) => r.json()).then((d) => {
      if (d.data && d.data.length > 0) {
        setTeachers(d.data);
        setSelectedTeacherName(d.data[0].name);
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!selectedTeacherName) return;
    setLoading(true);
    fetch(`/api/admin/schedule/teacher/${encodeURIComponent(selectedTeacherName)}`)
      .then((r) => r.json())
      .then((d) => setSchedules(d.data || []))
      .finally(() => setLoading(false));
  }, [selectedTeacherName]);

  const totalMinutes = schedules.reduce((sum, s) => {
    const [h1, m1] = s.startTime.split(':').map(Number);
    const [h2, m2] = s.endTime.split(':').map(Number);
    return sum + ((h2 * 60 + m2) - (h1 * 60 + m1));
  }, 0);
  const totalHours = Math.round((totalMinutes / 45) * 10) / 10; // Asumsi 1 jam pelajaran = 45 menit

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Jadwal Guru</h2>
          <p className="text-gray-500 text-sm">Lihat jadwal mengajar per guru</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/jadwal" className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-700"><Calendar size={16} /> Jadwal Kelas</Link>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <select value={selectedTeacherName} onChange={(e) => setSelectedTeacherName(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none flex-1 max-w-sm">
          {teachers.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
        </select>
        
        {!loading && (
          <div className="flex gap-4 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2">
            <div>
              <span className="text-xs text-gray-500 block">Total Kelas</span>
              <span className="text-sm font-bold text-white">{schedules.length} sesi</span>
            </div>
            <div className="w-px bg-gray-800"></div>
            <div>
              <span className="text-xs text-gray-500 block">Beban Mengajar</span>
              <span className={`text-sm font-bold ${totalHours >= 24 ? "text-green-400" : "text-amber-400"}`}>{totalHours} jam/minggu</span>
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl h-96 animate-pulse" />
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="p-3 border-b border-r border-gray-800 bg-gray-900/50 text-xs font-semibold text-gray-500 w-24 text-center">Waktu</th>
                  {days.map((day) => (
                    <th key={day} className="p-3 border-b border-r border-gray-800 bg-gray-900/50 text-xs font-bold text-gray-300 text-center min-w-[140px]">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((slot, i) => {
                  const isBreak = slot.start === "09:15" || slot.start === "12:00";
                  
                  if (isBreak) {
                    return (
                      <tr key={i}>
                        <td className="p-2 border-b border-r border-gray-800 text-center text-[10px] text-gray-500 font-mono bg-gray-900/30">{slot.start} - {slot.end}</td>
                        <td colSpan={days.length} className="p-2 border-b border-gray-800 bg-gray-800/30 text-center text-xs font-semibold text-gray-500 uppercase tracking-widest">Istirahat</td>
                      </tr>
                    );
                  }

                  return (
                    <tr key={i}>
                      <td className="p-2 border-b border-r border-gray-800 text-center text-[10px] text-gray-500 font-mono bg-gray-900/30">{slot.start} - {slot.end}</td>
                      {days.map((day) => {
                        const sched = schedules.find((s) => s.dayOfWeek === day && s.startTime === slot.start);
                        return (
                          <td key={day} className="p-2 border-b border-r border-gray-800 h-20 align-top relative">
                            {sched ? (
                              <div className={`w-full h-full p-2 rounded-lg border ${getColor(sched.classId)} flex flex-col justify-between`}>
                                <span className="text-xs font-bold truncate block">{sched.subjectName}</span>
                                <div>
                                  <span className="text-[10px] opacity-80 block font-semibold">Kelas {sched.classId}</span>
                                  {sched.roomNumber && <span className="text-[9px] opacity-60 block">R: {sched.roomNumber}</span>}
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-full rounded-lg border border-transparent bg-transparent"></div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
