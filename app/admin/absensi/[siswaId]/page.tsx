"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle, AlertCircle, Clock, Save, Loader2, Edit } from "lucide-react";

interface Attendance { id: string; date: string; status: string; notes: string | null; recordedBy: string; }

export default function DetailAbsensiSiswaPage() {
  const params = useParams();
  const id = params.siswaId as string;
  const [records, setRecords] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchData = () => {
    setLoading(true);
    fetch(`/api/admin/attendance/${id}`)
      .then((r) => r.json())
      .then((d) => setRecords(d.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleEdit = (r: Attendance) => {
    setEditingId(r.id);
    setEditStatus(r.status);
    setEditNotes(r.notes || "");
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/attendance/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: editStatus, notes: editNotes })
      });
      if (res.ok) {
        setEditingId(null);
        fetchData();
      } else alert("Gagal memperbarui");
    } catch { alert("Gagal memperbarui"); }
    finally { setSaving(false); }
  };

  const counts = { HADIR: 0, SAKIT: 0, IZIN: 0, ALPHA: 0 };
  records.forEach(r => { if (counts[r.status as keyof typeof counts] !== undefined) counts[r.status as keyof typeof counts]++; });
  const total = records.length || 1;
  const pct = Math.round((counts.HADIR / total) * 100);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <Link href="/admin/absensi/rekap" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400"><ArrowLeft size={16} /> Kembali ke Rekap</Link>
      <h2 className="text-2xl font-bold text-white">Detail Absensi Siswa</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { k: "HADIR", l: "Hadir", i: CheckCircle2, c: "text-green-400 bg-green-500/10 border-green-500/20" },
          { k: "SAKIT", l: "Sakit", i: Clock, c: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
          { k: "IZIN", l: "Izin", i: AlertCircle, c: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
          { k: "ALPHA", l: "Alpha", i: XCircle, c: "text-red-400 bg-red-500/10 border-red-500/20" },
        ].map((s) => {
          const Icon = s.i;
          return (
            <div key={s.k} className="bg-gray-900 rounded-2xl p-4 border border-gray-800 shadow-sm">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 border ${s.c}`}><Icon size={16} /></div>
              <p className="text-2xl font-bold text-white">{counts[s.k as keyof typeof counts]}</p>
              <p className="text-gray-500 text-xs">{s.l}</p>
            </div>
          );
        })}
        <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800 shadow-sm flex flex-col justify-center">
          <p className="text-xs text-gray-500 mb-1">Total Kehadiran</p>
          <p className={`text-3xl font-bold ${pct >= 75 ? "text-green-400" : "text-red-400"}`}>{pct}%</p>
          <div className="w-full h-1.5 bg-gray-800 rounded-full mt-2 overflow-hidden"><div className={`h-full rounded-full transition-all ${pct >= 75 ? "bg-green-500" : "bg-red-500"}`} style={{ width: `${pct}%` }} /></div>
        </div>
      </div>

      {loading ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl h-64 animate-pulse" />
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-800"><h3 className="font-bold text-white text-sm">Riwayat Absensi</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-800/50">
                  <th className="p-4 text-xs font-semibold text-gray-500">Tanggal</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Status</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Catatan</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Dicatat Oleh</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {records.length === 0 ? <tr><td colSpan={5} className="p-8 text-center text-gray-500">Belum ada riwayat absensi.</td></tr> :
                  records.map((r) => {
                    const isEditing = editingId === r.id;
                    const colors = {
                      HADIR: "text-green-400 bg-green-500/10 border-green-500/20",
                      SAKIT: "text-amber-400 bg-amber-500/10 border-amber-500/20",
                      IZIN: "text-blue-400 bg-blue-500/10 border-blue-500/20",
                      ALPHA: "text-red-400 bg-red-500/10 border-red-500/20"
                    };
                    return (
                      <tr key={r.id} className="hover:bg-gray-800/20">
                        <td className="p-4 text-sm text-gray-300">{new Date(r.date).toLocaleDateString("id-ID", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                        <td className="p-4">
                          {isEditing ? (
                            <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)} className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-xs outline-none">
                              <option value="HADIR">HADIR</option><option value="SAKIT">SAKIT</option><option value="IZIN">IZIN</option><option value="ALPHA">ALPHA</option>
                            </select>
                          ) : (
                            <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${colors[r.status as keyof typeof colors]}`}>{r.status}</span>
                          )}
                        </td>
                        <td className="p-4">
                          {isEditing ? (
                            <input type="text" value={editNotes} onChange={(e) => setEditNotes(e.target.value)} className="w-full px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-xs outline-none" placeholder="Catatan..." />
                          ) : (
                            <span className="text-xs text-gray-400">{r.notes || "-"}</span>
                          )}
                        </td>
                        <td className="p-4 text-xs text-gray-500 font-mono">{r.recordedBy}</td>
                        <td className="p-4 text-center">
                          {isEditing ? (
                            <div className="flex gap-2 justify-center">
                              <button onClick={() => setEditingId(null)} className="text-gray-500 hover:text-white text-xs font-semibold">Batal</button>
                              <button onClick={handleSaveEdit} disabled={saving} className="text-blue-400 hover:text-blue-300 text-xs font-semibold flex items-center gap-1">{saving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />} Simpan</button>
                            </div>
                          ) : (
                            <button onClick={() => handleEdit(r)} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 mx-auto block"><Edit size={14} /></button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                }
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
