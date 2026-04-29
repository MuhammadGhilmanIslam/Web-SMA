"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Pencil, X, ImageIcon } from "lucide-react";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface GalleryItem {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  category: string;
  createdAt: string;
}

const categories = ["Semua", "Kegiatan Belajar", "Olahraga", "Ekstrakurikuler", "Prestasi", "Wisuda", "Umum"];

export default function AdminGaleriPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Semua");
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<GalleryItem | null>(null);
  const [form, setForm] = useState({ title: "", description: "", imageUrl: "", category: "Umum" });
  const [saving, setSaving] = useState(false);

  const fetchGallery = () => {
    setLoading(true);
    const params = filter !== "Semua" ? `?category=${filter}` : "";
    fetch(`/api/admin/gallery${params}`)
      .then((r) => r.json())
      .then((d) => setGallery(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchGallery(); }, [filter]);

  const openAdd = () => { setEditTarget(null); setForm({ title: "", description: "", imageUrl: "", category: "Umum" }); setShowForm(true); };
  const openEdit = (item: GalleryItem) => { setEditTarget(item); setForm({ title: item.title, description: item.description || "", imageUrl: item.imageUrl, category: item.category }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      const url = editTarget ? `/api/admin/gallery/${editTarget.id}` : "/api/admin/gallery";
      const res = await fetch(url, { method: editTarget ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) { setShowForm(false); fetchGallery(); } else { const r = await res.json(); alert(r.message); }
    } catch { alert("Gagal menyimpan."); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try { await fetch(`/api/admin/gallery/${deleteTarget.id}`, { method: "DELETE" }); setGallery((p) => p.filter((g) => g.id !== deleteTarget.id)); setDeleteTarget(null); }
    catch { alert("Gagal menghapus."); } finally { setDeleting(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen Galeri</h2><p className="text-gray-500 text-sm">{gallery.length} foto</p></div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20"><Plus size={18} /> Tambah Foto</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (<button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === cat ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"}`}>{cat}</button>))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{[...Array(8)].map((_, i) => <div key={i} className="aspect-square bg-gray-900 border border-gray-800 rounded-2xl animate-pulse" />)}</div>
      ) : gallery.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center"><ImageIcon size={48} className="text-gray-700 mx-auto mb-4" /><p className="text-gray-500">Belum ada foto</p></div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.map((item) => (
            <div key={item.id} className="group relative aspect-square rounded-2xl overflow-hidden border border-gray-800 bg-gray-900">
              <Image src={item.imageUrl} alt={item.title} fill className="object-cover" unoptimized />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                <p className="text-gray-400 text-xs">{item.category}</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg bg-blue-600/80 text-white"><Pencil size={14} /></button>
                  <button onClick={() => setDeleteTarget(item)} className="p-1.5 rounded-lg bg-red-600/80 text-white"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg">{editTarget ? "Edit Foto" : "Tambah Foto"}</h3>
            <input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="Judul foto" className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" />
            <input value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} placeholder="URL gambar" className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" />
            <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">
              {categories.filter(c => c !== "Semua").map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} rows={2} placeholder="Deskripsi (opsional)" className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none resize-none" />
            <button onClick={handleSave} disabled={saving} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl disabled:opacity-60">{editTarget ? "Simpan" : "Tambah"}</button>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Foto?" message={`"${deleteTarget?.title}" akan dihapus.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
