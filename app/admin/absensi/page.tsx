"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Save, Loader2, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ClassItem { id: string; name: string; }
interface StudentRecord { id: string; name: string; nis: string; photo: string | null; attendanceId: string | null; status: string; notes: string; }

export default function AdminAbsensiPage() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [alreadyFilled, setAlreadyFilled] = useState(false);

  useEffect(() => {
    fetch("/api/admin/classes").then((r) => r.json()).then((d) => {
      if (d.data && d.data.length > 0) {
        setClasses(d.data);
        setSelectedClassId(d.data[0].id);
      }
    });
  }, []);

  const fetchData = () => {
    if (!selectedClassId || !date) return;
    setLoading(true);
    fetch(`/api/admin/attendance?classId=${selectedClassId}&date=${date}`)
      .then((r) => r.json())
      .then((d) => {
        setStudents(d.data || []);
        setAlreadyFilled(d.alreadyFilled || false);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [selectedClassId, date]);

  const updateStudent = (id: string, field: keyof StudentRecord, value: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const records = students.map(s => ({
        studentId: s.id,
        status: s.status,
        notes: s.notes
      }));
      
      const res = await fetch("/api/admin/attendance/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, records })
      });
      
      if (res.ok) {
        alert("Absensi berhasil disimpan!");
        fetchData();
      } else {
        const d = await res.json();
        alert(d.message);
      }
    } catch {
      alert("Gagal menyimpan absensi.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Input Absensi Harian</h2>
          <p className="text-gray-500 text-sm">Catat kehadiran siswa secara kolektif</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/absensi/rekap" className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-700 border border-gray-700">Lihat Rekap</Link>
          <button onClick={handleSave} disabled={saving || students.length === 0} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Save size={16} /> Simpan Absensi</>}
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 bg-gray-900 border border-gray-800 p-4 rounded-2xl items-end">
        <div className="w-full sm:w-1/3">
          <label className="block text-xs text-gray-500 mb-1">Pilih Kelas</label>
          <select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="w-full sm:w-1/3">
          <label className="block text-xs text-gray-500 mb-1">Tanggal</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none [color-scheme:dark]" />
        </div>
        <div className="w-full sm:w-1/3 pb-1">
          {alreadyFilled ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 text-xs font-semibold border border-green-500/20"><CheckCircle2 size={14} /> Sudah Diisi</span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-semibold border border-amber-500/20"><Info size={14} /> Belum Diisi</span>
          )}
        </div>
      </div>

      {loading ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl h-96 animate-pulse" />
      ) : students.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500">
          Tidak ada data siswa di kelas ini.
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-800/50">
                  <th className="p-4 text-xs font-semibold text-gray-500 w-12 text-center">No</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Siswa</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Status Kehadiran</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 w-1/3">Catatan (Opsional)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {students.map((s, i) => (
                  <tr key={s.id} className={`hover:bg-gray-800/20 transition-colors ${s.status !== 'HADIR' ? 'bg-amber-500/5' : ''}`}>
                    <td className="p-4 text-sm text-gray-500 text-center">{i + 1}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center overflow-hidden shrink-0">
                          {s.photo ? <Image src={s.photo} alt={s.name} width={40} height={40} className="object-cover" /> : <span className="text-gray-500 font-bold text-xs">{s.name.charAt(0)}</span>}
                        </div>
                        <div>
                          <p className="text-white text-sm font-semibold"><Link href={`/admin/absensi/${s.id}`} className="hover:text-blue-400">{s.name}</Link></p>
                          <p className="text-gray-500 text-xs font-mono">{s.nis}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-1 sm:gap-2 bg-gray-800/50 p-1.5 rounded-xl border border-gray-700/50 w-max mx-auto">
                        {["HADIR", "SAKIT", "IZIN", "ALPHA"].map((status) => {
                          const isSelected = s.status === status;
                          const colors = {
                            HADIR: "text-green-400 bg-green-500/20 border-green-500/30",
                            SAKIT: "text-amber-400 bg-amber-500/20 border-amber-500/30",
                            IZIN: "text-blue-400 bg-blue-500/20 border-blue-500/30",
                            ALPHA: "text-red-400 bg-red-500/20 border-red-500/30"
                          };
                          return (
                            <button
                              key={status}
                              onClick={() => updateStudent(s.id, "status", status)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${isSelected ? colors[status as keyof typeof colors] : "text-gray-500 border-transparent hover:bg-gray-700"}`}
                            >
                              {status}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    <td className="p-4">
                      <input
                        type="text"
                        value={s.notes}
                        onChange={(e) => updateStudent(s.id, "notes", e.target.value)}
                        disabled={s.status === "HADIR"}
                        placeholder={s.status === "HADIR" ? "-" : "Keterangan..."}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none focus:border-blue-500 disabled:opacity-50 disabled:bg-gray-900"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
