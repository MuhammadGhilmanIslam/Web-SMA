"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Users, X } from "lucide-react";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface ClassItem { id: string; name: string; gradeLevel: string; homeroomTeacherId: string; _count: { students: number }; }

export default function AdminKelasPage() {
  const [data, setData] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<ClassItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ClassItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [form, setForm] = useState({ name: "", gradeLevel: "X", homeroomTeacherId: "" });

  const fetchData = () => {
    setLoading(true);
    fetch("/api/admin/classes").then((r) => r.json()).then((d) => setData(d.data || [])).finally(() => setLoading(false));
  };
  useEffect(() => { fetchData(); }, []);

  const openAdd = () => { setEditTarget(null); setForm({ name: "", gradeLevel: "X", homeroomTeacherId: "" }); setShowForm(true); };
  const openEdit = (c: ClassItem) => { setEditTarget(c); setForm({ name: c.name, gradeLevel: c.gradeLevel, homeroomTeacherId: c.homeroomTeacherId }); setShowForm(true); };

  const handleSave = async () => {
    if (!form.name) { alert("Nama kelas wajib."); return; }
    setSaving(true);
    try {
      const url = editTarget ? `/api/admin/classes/${editTarget.id}` : "/api/admin/classes";
      const res = await fetch(url, { method: editTarget ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) { setShowForm(false); fetchData(); } else { const d = await res.json(); alert(d.message); }
    } catch { alert("Gagal."); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/classes/${deleteTarget.id}`, { method: "DELETE" });
      const d = await res.json();
      if (res.ok) { setData((p) => p.filter((c) => c.id !== deleteTarget.id)); setDeleteTarget(null); }
      else alert(d.message);
    } catch { alert("Gagal."); } finally { setDeleting(false); }
  };

  const grouped = ["X", "XI", "XII"].map((level) => ({ level, items: data.filter((c) => c.gradeLevel === level) }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen Kelas</h2><p className="text-gray-500 text-sm">{data.length} kelas • {data.reduce((s, c) => s + c._count.students, 0)} siswa total</p></div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg"><Plus size={16} /> Tambah Kelas</button>
      </div>

      {loading ? <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-32 animate-pulse" />)}</div> :
        grouped.map((g) => g.items.length > 0 && (
          <div key={g.level}>
            <h3 className="text-white font-semibold text-sm mb-3">Kelas {g.level}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.items.map((c) => (
                <div key={c.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-bold text-lg">{c.name}</h4>
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(c)} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Pencil size={14} /></button>
                      <button onClick={() => setDeleteTarget(c)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-gray-400"><Users size={14} /> {c._count.students} siswa</span>
                    <span className="text-gray-600">Tingkat {c.gradeLevel}</span>
                  </div>
                  {c.homeroomTeacherId && <p className="text-gray-600 text-xs mt-2">Wali Kelas: {c.homeroomTeacherId}</p>}
                </div>
              ))}
            </div>
          </div>
        ))
      }

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-5">{editTarget ? "Edit Kelas" : "Tambah Kelas"}</h3>
            <div className="space-y-4">
              <div><label className="block text-xs text-gray-500 mb-1">Nama Kelas (misal: X-IPA-1)</label><input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Tingkat</label><select value={form.gradeLevel} onChange={(e) => setForm((p) => ({ ...p, gradeLevel: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none"><option>X</option><option>XI</option><option>XII</option></select></div>
              <div><label className="block text-xs text-gray-500 mb-1">Wali Kelas</label><input value={form.homeroomTeacherId} onChange={(e) => setForm((p) => ({ ...p, homeroomTeacherId: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Nama wali kelas" /></div>
              <button onClick={handleSave} disabled={saving} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl disabled:opacity-60">{editTarget ? "Simpan Perubahan" : "Tambah Kelas"}</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Kelas?" message={`Kelas "${deleteTarget?.name}" (${deleteTarget?._count.students || 0} siswa) akan dihapus.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
