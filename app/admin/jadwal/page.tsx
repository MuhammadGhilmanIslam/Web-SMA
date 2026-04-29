"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { generateEmptyScheduleGrid } from "@/lib/scheduleUtils";
import { Calendar, Edit, Users } from "lucide-react";

interface Schedule { id: string; subjectName: string; teacherName: string; dayOfWeek: string; startTime: string; endTime: string; roomNumber: string | null; }
interface ClassItem { id: string; name: string; }

// Utility to generate a consistent color based on subject name
const getColor = (name: string) => {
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

export default function AdminJadwalPage() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);

  const { days, timeSlots } = generateEmptyScheduleGrid();

  useEffect(() => {
    fetch("/api/admin/classes").then((r) => r.json()).then((d) => {
      if (d.data && d.data.length > 0) {
        setClasses(d.data);
        setSelectedClassId(d.data[0].name); // Use class name as classId for the schedule model
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!selectedClassId) return;
    setLoading(true);
    fetch(`/api/admin/schedule?classId=${encodeURIComponent(selectedClassId)}`)
      .then((r) => r.json())
      .then((d) => setSchedules(d.data || []))
      .finally(() => setLoading(false));
  }, [selectedClassId]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Jadwal Pelajaran</h2>
          <p className="text-gray-500 text-sm">Lihat jadwal per kelas</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/jadwal/guru" className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-700"><Users size={16} /> Jadwal Guru</Link>
          <Link href={selectedClassId ? `/admin/jadwal/edit/${encodeURIComponent(selectedClassId)}` : "#"} className={`inline-flex items-center gap-2 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg ${selectedClassId ? "bg-blue-600 hover:bg-blue-500" : "bg-blue-800 cursor-not-allowed opacity-50"}`}><Edit size={16} /> Edit Jadwal Kelas Ini</Link>
        </div>
      </div>

      <div className="flex gap-3">
        <select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          {classes.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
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
                        <td className="p-2 border-b border-r border-gray-800 text-center text-[10px] text-gray-500 font-mono bg-gray-900/30">
                          {slot.start} - {slot.end}
                        </td>
                        <td colSpan={days.length} className="p-2 border-b border-gray-800 bg-gray-800/30 text-center text-xs font-semibold text-gray-500 uppercase tracking-widest">
                          Istirahat
                        </td>
                      </tr>
                    );
                  }

                  return (
                    <tr key={i}>
                      <td className="p-2 border-b border-r border-gray-800 text-center text-[10px] text-gray-500 font-mono bg-gray-900/30">
                        {slot.start} - {slot.end}
                      </td>
                      {days.map((day) => {
                        const sched = schedules.find((s) => s.dayOfWeek === day && s.startTime === slot.start);
                        return (
                          <td key={day} className="p-2 border-b border-r border-gray-800 h-20 align-top relative group">
                            {sched ? (
                              <div className={`w-full h-full p-2 rounded-lg border ${getColor(sched.subjectName)} flex flex-col justify-between`}>
                                <span className="text-xs font-bold truncate block">{sched.subjectName}</span>
                                <div>
                                  <span className="text-[10px] opacity-80 block truncate">{sched.teacherName}</span>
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
