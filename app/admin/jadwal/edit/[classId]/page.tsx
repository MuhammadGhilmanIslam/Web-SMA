"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { generateEmptyScheduleGrid } from "@/lib/scheduleUtils";
import { ArrowLeft, Save, X, Trash2, Loader2, AlertTriangle } from "lucide-react";
import Link from "next/link";

interface Schedule { id?: string; subjectName: string; teacherName: string; dayOfWeek: string; startTime: string; endTime: string; roomNumber: string | null; _deleted?: boolean; _modified?: boolean; _new?: boolean; }
interface Subject { id: string; name: string; teacherName?: string; } // Assumed basic structure for lookup
interface Teacher { id: string; name: string; }

const getColor = (name: string) => {
  if (!name) return "bg-gray-800 text-gray-400 border-gray-700";
  const colors = [
    "bg-red-500/20 border-red-500/30 text-red-300",
    "bg-blue-500/20 border-blue-500/30 text-blue-300",
    "bg-emerald-500/20 border-emerald-500/30 text-emerald-300",
    "bg-amber-500/20 border-amber-500/30 text-amber-300",
    "bg-purple-500/20 border-purple-500/30 text-purple-300",
    "bg-pink-500/20 border-pink-500/30 text-pink-300",
    "bg-indigo-500/20 border-indigo-500/30 text-indigo-300",
    "bg-teal-500/20 border-teal-500/30 text-teal-300",
  ];
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
  return colors[sum % colors.length];
};

export default function EditJadwalPage() {
  const params = useParams();
  const router = useRouter();
  const classId = decodeURIComponent(params.classId as string);
  
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [originalSchedules, setOriginalSchedules] = useState<Schedule[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSlot, setActiveSlot] = useState<{ day: string; start: string; end: string } | null>(null);
  const [form, setForm] = useState<Partial<Schedule>>({});
  const [conflictMsg, setConflictMsg] = useState("");
  const [checkingConflict, setCheckingConflict] = useState(false);

  const { days, timeSlots } = generateEmptyScheduleGrid();

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/schedule?classId=${encodeURIComponent(classId)}`).then(r => r.json()),
      fetch('/api/subjects').then(r => r.json()).catch(() => ({ data: [] })),
      fetch('/api/teachers').then(r => r.json()).catch(() => ({ data: [] }))
    ]).then(([sched, subj, teach]) => {
      const data = sched.data || [];
      setSchedules(JSON.parse(JSON.stringify(data)));
      setOriginalSchedules(JSON.parse(JSON.stringify(data)));
      setSubjects(subj.data || []);
      setTeachers(teach.data || []);
      setLoading(false);
    });
  }, [classId]);

  const openSlot = (day: string, start: string, end: string) => {
    const existing = schedules.find((s) => s.dayOfWeek === day && s.startTime === start && !s._deleted);
    setActiveSlot({ day, start, end });
    setConflictMsg("");
    if (existing) {
      setForm({ ...existing });
    } else {
      setForm({ subjectName: "", teacherName: "", roomNumber: "" });
    }
    setModalOpen(true);
  };

  const handleSaveSlot = async () => {
    if (!form.subjectName || !activeSlot) return;
    
    // Check conflict
    setCheckingConflict(true);
    setConflictMsg("");
    try {
      let query = `?dayOfWeek=${activeSlot.day}&startTime=${activeSlot.start}&endTime=${activeSlot.end}`;
      if (form.teacherName) query += `&teacherName=${encodeURIComponent(form.teacherName)}`;
      if (form.roomNumber) query += `&roomNumber=${encodeURIComponent(form.roomNumber)}`;
      if (form.id) query += `&excludeId=${form.id}`;
      
      const res = await fetch(`/api/admin/schedule/conflict-check${query}`);
      const data = await res.json();
      if (data.conflict) {
        setConflictMsg(data.message);
        setCheckingConflict(false);
        return;
      }
    } catch (e) {
      console.error(e);
    }
    setCheckingConflict(false);

    setSchedules((prev) => {
      const next = [...prev];
      const existingIdx = next.findIndex((s) => s.dayOfWeek === activeSlot.day && s.startTime === activeSlot.start && !s._deleted);
      
      const newSlot = {
        ...form,
        subjectName: form.subjectName!,
        teacherName: form.teacherName || "",
        dayOfWeek: activeSlot.day,
        startTime: activeSlot.start,
        endTime: activeSlot.end,
        roomNumber: form.roomNumber || null,
        _modified: !!form.id,
        _new: !form.id,
      } as Schedule;

      if (existingIdx >= 0) {
        next[existingIdx] = { ...next[existingIdx], ...newSlot };
      } else {
        next.push(newSlot);
      }
      return next;
    });
    
    setModalOpen(false);
  };

  const handleDeleteSlot = () => {
    setSchedules((prev) => {
      const next = [...prev];
      const existingIdx = next.findIndex((s) => s.dayOfWeek === activeSlot?.day && s.startTime === activeSlot?.start && !s._deleted);
      if (existingIdx >= 0) {
        if (next[existingIdx]._new) {
          next.splice(existingIdx, 1);
        } else {
          next[existingIdx]._deleted = true;
        }
      }
      return next;
    });
    setModalOpen(false);
  };

  const saveAllChanges = async () => {
    setSaving(true);
    try {
      const toDelete = schedules.filter(s => s._deleted && s.id);
      const toAdd = schedules.filter(s => s._new && !s._deleted);
      const toUpdate = schedules.filter(s => s._modified && !s._deleted && s.id);

      // Perform deletions
      for (const s of toDelete) {
        await fetch(`/api/admin/schedule/${s.id}`, { method: 'DELETE' });
      }

      // Perform additions
      for (const s of toAdd) {
        await fetch(`/api/admin/schedule`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...s, classId })
        });
      }

      // Perform updates
      for (const s of toUpdate) {
        await fetch(`/api/admin/schedule/${s.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subjectName: s.subjectName,
            teacherName: s.teacherName,
            roomNumber: s.roomNumber
          })
        });
      }

      router.push("/admin/jadwal");
    } catch (error) {
      alert("Gagal menyimpan perubahan.");
      setSaving(false);
    }
  };

  // Autocomplete/filter teachers based on subject (basic heuristic)
  const filteredTeachers = form.subjectName 
    ? teachers.filter(t => t.name.toLowerCase().includes(form.subjectName!.split(' ')[0].toLowerCase()) || true) // Keep all for now, as subject mapping might not be strict
    : teachers;

  const hasChanges = schedules.some(s => s._new || s._modified || s._deleted);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link href="/admin/jadwal" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 mb-2"><ArrowLeft size={16} /> Kembali</Link>
          <h2 className="text-2xl font-bold text-white">Edit Jadwal Kelas: {classId}</h2>
          <p className="text-gray-500 text-sm">Klik pada slot waktu untuk mengedit</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { setSchedules(JSON.parse(JSON.stringify(originalSchedules))); }} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-700" disabled={!hasChanges || saving}>Reset Perubahan</button>
          <button onClick={saveAllChanges} disabled={!hasChanges || saving} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Save size={16} /> Simpan Semua Perubahan</>}
          </button>
        </div>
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
                        const sched = schedules.find((s) => s.dayOfWeek === day && s.startTime === slot.start && !s._deleted);
                        return (
                          <td key={day} onClick={() => openSlot(day, slot.start, slot.end)} className="p-2 border-b border-r border-gray-800 h-20 align-top relative group cursor-pointer hover:bg-gray-800/50 transition-colors">
                            {sched ? (
                              <div className={`w-full h-full p-2 rounded-lg border ${getColor(sched.subjectName)} flex flex-col justify-between ${sched._new ? 'border-dashed border-2' : ''} ${sched._modified ? 'border-dotted border-2' : ''}`}>
                                <span className="text-xs font-bold truncate block">{sched.subjectName}</span>
                                <div>
                                  <span className="text-[10px] opacity-80 block truncate">{sched.teacherName}</span>
                                  {sched.roomNumber && <span className="text-[9px] opacity-60 block">R: {sched.roomNumber}</span>}
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-full rounded-lg border border-dashed border-gray-700/50 bg-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-[10px] text-gray-500 font-medium">+ Isi Slot</span>
                              </div>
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

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-1">{form.id ? "Edit Slot Jadwal" : "Isi Slot Jadwal"}</h3>
            <p className="text-gray-400 text-sm mb-4">{activeSlot?.day}, {activeSlot?.start} - {activeSlot?.end}</p>

            {conflictMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2 text-sm text-red-400">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                <span>{conflictMsg}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Mata Pelajaran</label>
                <input list="subjects" value={form.subjectName || ""} onChange={(e) => setForm({ ...form, subjectName: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Ketik mata pelajaran..." />
                <datalist id="subjects">
                  {subjects.map(s => <option key={s.id} value={s.name} />)}
                  <option value="Upacara Bendera" />
                  <option value="Bimbingan Konseling" />
                  <option value="Wali Kelas" />
                </datalist>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Guru Pengampu</label>
                <select value={form.teacherName || ""} onChange={(e) => setForm({ ...form, teacherName: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">
                  <option value="">-- Pilih Guru --</option>
                  {filteredTeachers.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Nomor Ruang (Opsional)</label>
                <input value={form.roomNumber || ""} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Cth: R.01, Lab Komputer" />
              </div>
              
              <div className="flex gap-2 pt-2">
                {form.subjectName && (
                  <button onClick={handleDeleteSlot} type="button" className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold py-2.5 rounded-xl border border-red-500/20 flex items-center justify-center gap-2">
                    <Trash2 size={16} /> Kosongkan Slot
                  </button>
                )}
                <button onClick={handleSaveSlot} disabled={checkingConflict || !form.subjectName} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl disabled:opacity-50">
                  {checkingConflict ? <Loader2 size={16} className="animate-spin mx-auto" /> : "Simpan Slot"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
