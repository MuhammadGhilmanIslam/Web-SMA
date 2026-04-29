"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Trophy } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface Achievement {
  id: string; title: string; category: string; level: string; rank: string;
  studentNames: string[]; year: number; month: number; photo: string | null;
  description: string | null;
  [key: string]: unknown;
}

const cats = ["Akademik", "Non-Akademik"];
const lvls = ["Kecamatan", "Kota/Kabupaten", "Provinsi", "Nasional", "Internasional"];
const ranks = ["Juara 1", "Juara 2", "Juara 3", "Juara Harapan", "Finalis", "Peserta"];
const lvlColors: Record<string, string> = { Kecamatan: "bg-green-500/10 text-green-400 border-green-500/20", "Kota/Kabupaten": "bg-sky-500/10 text-sky-400 border-sky-500/20", Provinsi: "bg-blue-500/10 text-blue-400 border-blue-500/20", Nasional: "bg-amber-500/10 text-amber-400 border-amber-500/20", Internasional: "bg-purple-500/10 text-purple-400 border-purple-500/20" };

export default function AdminPrestasiPage() {
  const [data, setData] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Achievement | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Achievement | null>(null);
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const [form, setForm] = useState({ title: "", category: "Akademik", level: "Kota/Kabupaten", rank: "Juara 1", studentNames: [] as string[], year: new Date().getFullYear(), month: new Date().getMonth() + 1, photo: "", description: "" });

  const fetchData = () => {
    setLoading(true);
    fetch("/api/admin/achievements")
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const openAdd = () => { setEditTarget(null); setForm({ title: "", category: "Akademik", level: "Kota/Kabupaten", rank: "Juara 1", studentNames: [], year: new Date().getFullYear(), month: new Date().getMonth() + 1, photo: "", description: "" }); setTagInput(""); setShowForm(true); };
  const openEdit = (a: Achievement) => { setEditTarget(a); setForm({ title: a.title, category: a.category, level: a.level, rank: a.rank, studentNames: a.studentNames, year: a.year, month: a.month, photo: a.photo || "", description: a.description || "" }); setTagInput(""); setShowForm(true); };

  const addTag = () => { const name = tagInput.trim(); if (name && !form.studentNames.includes(name)) { setForm((p) => ({ ...p, studentNames: [...p.studentNames, name] })); setTagInput(""); } };
  const removeTag = (name: string) => setForm((p) => ({ ...p, studentNames: p.studentNames.filter((n) => n !== name) }));

  const handleSave = async () => {
    if (!form.title || form.studentNames.length === 0) { alert("Judul dan nama siswa wajib diisi."); return; }
    setSaving(true);
    try {
      const url = editTarget ? `/api/admin/achievements/${editTarget.id}` : "/api/admin/achievements";
      const payload = { ...form, photo: form.photo || null, description: form.description || null };
      const res = await fetch(url, { method: editTarget ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) { setShowForm(false); fetchData(); } else { const r = await res.json(); alert(r.message); }
    } catch { alert("Gagal menyimpan."); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try { await fetch(`/api/admin/achievements/${deleteTarget.id}`, { method: "DELETE" }); setData((p) => p.filter((a) => a.id !== deleteTarget.id)); setDeleteTarget(null); }
    catch { alert("Gagal menghapus."); } finally { setDeleting(false); }
  };

  const columns = [
    { key: "title", label: "Prestasi", sortable: true, render: (r: Achievement) => <div className="max-w-xs"><p className="text-white font-medium text-sm truncate">{r.title}</p><p className="text-gray-600 text-xs">{r.studentNames.join(", ")}</p></div> },
    { key: "level", label: "Tingkat", render: (r: Achievement) => <span className={`px-2 py-1 rounded-lg border text-xs font-semibold ${lvlColors[r.level] || ""}`}>{r.level}</span> },
    { key: "rank", label: "Peringkat", render: (r: Achievement) => <span className="text-amber-400 text-sm font-semibold">{r.rank}</span> },
    { key: "category", label: "Kategori" },
    { key: "year", label: "Tahun", sortable: true, render: (r: Achievement) => <span className="text-gray-500 text-xs">{r.month}/{r.year}</span> },
    { key: "actions", label: "", render: (r: Achievement) => (
      <div className="flex gap-1"><button onClick={() => openEdit(r)} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Pencil size={15} /></button><button onClick={() => setDeleteTarget(r)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={15} /></button></div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen Prestasi</h2><p className="text-gray-500 text-sm">{data.length} prestasi</p></div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20"><Plus size={18} /> Tambah Prestasi</button>
      </div>

      {loading ? <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-16 animate-pulse" />)}</div>
        : <DataTable columns={columns} data={data} searchPlaceholder="Cari prestasi..." searchKeys={["title", "level", "rank"]} pageSize={10} />}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[85vh] overflow-y-auto">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-5 flex items-center gap-2"><Trophy size={20} className="text-amber-400" /> {editTarget ? "Edit Prestasi" : "Tambah Prestasi"}</h3>
            <div className="space-y-4">
              <div><label className="block text-xs text-gray-500 mb-1">Judul Prestasi</label><input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-gray-500 mb-1">Kategori</label><select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{cats.map((c) => <option key={c}>{c}</option>)}</select></div>
                <div><label className="block text-xs text-gray-500 mb-1">Tingkat</label><select value={form.level} onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{lvls.map((l) => <option key={l}>{l}</option>)}</select></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="block text-xs text-gray-500 mb-1">Peringkat</label><select value={form.rank} onChange={(e) => setForm((p) => ({ ...p, rank: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{ranks.map((r) => <option key={r}>{r}</option>)}</select></div>
                <div><label className="block text-xs text-gray-500 mb-1">Bulan</label><input type="number" min={1} max={12} value={form.month} onChange={(e) => setForm((p) => ({ ...p, month: parseInt(e.target.value) || 1 }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
                <div><label className="block text-xs text-gray-500 mb-1">Tahun</label><input type="number" value={form.year} onChange={(e) => setForm((p) => ({ ...p, year: parseInt(e.target.value) || 2025 }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
              </div>
              {/* Tag Input */}
              <div>
                <label className="block text-xs text-gray-500 mb-1">Nama Siswa / Tim</label>
                <div className="flex gap-2"><input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }} className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Ketik nama, tekan Enter" /><button type="button" onClick={addTag} className="px-4 py-2.5 bg-blue-600 text-white text-sm rounded-xl font-semibold">+</button></div>
                {form.studentNames.length > 0 && <div className="flex flex-wrap gap-2 mt-2">{form.studentNames.map((n) => <span key={n} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-lg border border-blue-500/20">{n}<button onClick={() => removeTag(n)} className="text-blue-400/60 hover:text-white"><X size={12} /></button></span>)}</div>}
              </div>
              <div><label className="block text-xs text-gray-500 mb-1">URL Foto</label><input value={form.photo} onChange={(e) => setForm((p) => ({ ...p, photo: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Opsional" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Deskripsi</label><textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} rows={3} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none resize-none" placeholder="Opsional" /></div>
              <button onClick={handleSave} disabled={saving} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl disabled:opacity-60">{editTarget ? "Simpan Perubahan" : "Tambah Prestasi"}</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Prestasi?" message={`"${deleteTarget?.title}" akan dihapus permanen.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
