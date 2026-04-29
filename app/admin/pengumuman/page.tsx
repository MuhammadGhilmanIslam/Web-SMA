"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Pencil, Pin, Megaphone, Clock, Eye, EyeOff } from "lucide-react";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface Ann {
  id: string; title: string; target: string; isPinned: boolean;
  isPublished: boolean; createdAt: string; expiresAt: string | null;
}

const targetLabels: Record<string, string> = {
  all: "Semua", students: "Siswa", parents: "Orang Tua",
  teachers: "Guru", class: "Kelas Tertentu",
};

export default function AdminPengumumanPage() {
  const [data, setData] = useState<Ann[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("semua");
  const [filterTarget, setFilterTarget] = useState("semua");
  const [deleteTarget, setDeleteTarget] = useState<Ann | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchData = () => {
    setLoading(true);
    const p = new URLSearchParams();
    if (filterStatus !== "semua") p.set("status", filterStatus);
    if (filterTarget !== "semua") p.set("target", filterTarget);
    fetch(`/api/admin/announcements?${p}`)
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [filterStatus, filterTarget]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/announcements/${deleteTarget.id}`, { method: "DELETE" });
      if (res.ok) { setData((p) => p.filter((a) => a.id !== deleteTarget.id)); setDeleteTarget(null); }
      else alert("Gagal.");
    } catch { alert("Gagal."); } finally { setDeleting(false); }
  };

  const getStatus = (a: Ann) => {
    if (!a.isPublished) return { label: "Draft", color: "text-gray-400 bg-gray-500/10 border-gray-500/20" };
    if (a.expiresAt && new Date(a.expiresAt) < new Date()) return { label: "Kedaluwarsa", color: "text-red-400 bg-red-500/10 border-red-500/20" };
    return { label: "Aktif", color: "text-green-400 bg-green-500/10 border-green-500/20" };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen Pengumuman</h2><p className="text-gray-500 text-sm">{data.length} pengumuman</p></div>
        <Link href="/admin/pengumuman/tambah" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg"><Plus size={16} /> Buat Pengumuman</Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          <option value="semua">Semua Status</option>
          <option value="active">Aktif</option>
          <option value="expired">Kedaluwarsa</option>
          <option value="draft">Draft</option>
        </select>
        <select value={filterTarget} onChange={(e) => setFilterTarget(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          <option value="semua">Semua Target</option>
          {Object.entries(targetLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      {loading ? <div className="bg-gray-900 border border-gray-800 rounded-xl h-64 animate-pulse" /> : (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-800/50">
                  <th className="p-4 text-xs font-semibold text-gray-500 w-12 text-center">No</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Judul</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Target</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Dibuat</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Kedaluwarsa</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Status</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Pin</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {data.length === 0 ? <tr><td colSpan={8} className="p-8 text-center text-gray-500">Belum ada pengumuman.</td></tr> : data.map((a, i) => {
                  const st = getStatus(a);
                  return (
                    <tr key={a.id} className="hover:bg-gray-800/20 transition-colors">
                      <td className="p-4 text-sm text-gray-500 text-center">{i + 1}</td>
                      <td className="p-4"><p className="text-white text-sm font-semibold truncate max-w-[250px]">{a.title}</p></td>
                      <td className="p-4"><span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-800 text-gray-300 border border-gray-700">{targetLabels[a.target] || a.target}</span></td>
                      <td className="p-4 text-xs text-gray-400">{new Date(a.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</td>
                      <td className="p-4 text-xs text-gray-400">{a.expiresAt ? new Date(a.expiresAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : <span className="text-gray-600">—</span>}</td>
                      <td className="p-4 text-center"><span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${st.color}`}>{st.label}</span></td>
                      <td className="p-4 text-center">{a.isPinned ? <Pin size={14} className="text-amber-400 mx-auto" /> : <span className="text-gray-700">—</span>}</td>
                      <td className="p-4 text-center"><div className="flex gap-1 justify-center">
                        <Link href={`/admin/pengumuman/${a.id}/edit`} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Pencil size={14} /></Link>
                        <button onClick={() => setDeleteTarget(a)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={14} /></button>
                      </div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Pengumuman?" message={`"${deleteTarget?.title}" akan dihapus.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
