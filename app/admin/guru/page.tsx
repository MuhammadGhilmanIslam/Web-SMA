"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X, Users } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface Teacher {
  id: string; name: string; nip: string | null; position: string; subject: string;
  email: string | null; imageUrl: string | null; type: string; order: number;
  [key: string]: unknown;
}

export default function AdminGuruPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Teacher | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Teacher | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", nip: "", position: "", subject: "", email: "", imageUrl: "", type: "GURU" as string, order: 0 });

  const fetchTeachers = () => {
    setLoading(true);
    const params = typeFilter ? `?type=${typeFilter}` : "";
    fetch(`/api/admin/teachers${params}`)
      .then((r) => r.json())
      .then((d) => setTeachers(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchTeachers(); }, [typeFilter]);

  const openAdd = () => { setEditTarget(null); setForm({ name: "", nip: "", position: "", subject: "", email: "", imageUrl: "", type: "GURU", order: 0 }); setShowForm(true); };
  const openEdit = (t: Teacher) => { setEditTarget(t); setForm({ name: t.name, nip: t.nip || "", position: t.position, subject: t.subject, email: t.email || "", imageUrl: t.imageUrl || "", type: t.type, order: t.order }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    try {
      const url = editTarget ? `/api/admin/teachers/${editTarget.id}` : "/api/admin/teachers";
      const payload = { ...form, nip: form.nip || null, email: form.email || null, imageUrl: form.imageUrl || null };
      const res = await fetch(url, { method: editTarget ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) { setShowForm(false); fetchTeachers(); } else { const r = await res.json(); alert(r.message); }
    } catch { alert("Gagal menyimpan."); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try { await fetch(`/api/admin/teachers/${deleteTarget.id}`, { method: "DELETE" }); setTeachers((p) => p.filter((t) => t.id !== deleteTarget.id)); setDeleteTarget(null); }
    catch { alert("Gagal menghapus."); } finally { setDeleting(false); }
  };

  const columns = [
    { key: "name", label: "Nama", sortable: true, render: (row: Teacher) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gray-800 overflow-hidden shrink-0 relative">
          {row.imageUrl ? <Image src={row.imageUrl} alt={row.name} fill className="object-cover" unoptimized /> : <Users size={16} className="absolute inset-0 m-auto text-gray-600" />}
        </div>
        <div><p className="text-white font-medium text-sm">{row.name}</p>{row.nip && <p className="text-gray-600 text-xs">{row.nip}</p>}</div>
      </div>
    )},
    { key: "position", label: "Jabatan", sortable: true },
    { key: "subject", label: "Bidang", sortable: true },
    { key: "type", label: "Tipe", render: (row: Teacher) => (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${row.type === "GURU" ? "bg-blue-500/10 border border-blue-500/20 text-blue-400" : "bg-purple-500/10 border border-purple-500/20 text-purple-400"}`}>{row.type}</span>
    )},
    { key: "actions", label: "Aksi", render: (row: Teacher) => (
      <div className="flex items-center gap-2">
        <button onClick={() => openEdit(row)} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Pencil size={15} /></button>
        <button onClick={() => setDeleteTarget(row)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen Guru & Staf</h2><p className="text-gray-500 text-sm">{teachers.length} data</p></div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20"><Plus size={18} /> Tambah Guru</button>
      </div>

      <div className="flex gap-2">
        {[{ label: "Semua", val: "" }, { label: "Guru", val: "GURU" }, { label: "Staf", val: "STAF" }].map((tab) => (
          <button key={tab.val} onClick={() => setTypeFilter(tab.val)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${typeFilter === tab.val ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"}`}>{tab.label}</button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-16 animate-pulse" />)}</div>
      ) : (
        <DataTable columns={columns} data={teachers} searchPlaceholder="Cari nama guru..." searchKeys={["name", "subject", "position"]} pageSize={10} />
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-5">{editTarget ? "Edit Guru/Staf" : "Tambah Guru/Staf"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2"><label className="block text-xs text-gray-500 mb-1">Nama Lengkap</label><input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">NIP</label><input value={form.nip} onChange={(e) => setForm((p) => ({ ...p, nip: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Opsional" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Tipe</label><select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none"><option value="GURU">Guru</option><option value="STAF">Staf</option></select></div>
              <div><label className="block text-xs text-gray-500 mb-1">Jabatan</label><input value={form.position} onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Mata Pelajaran / Bidang</label><input value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">Email</label><input value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Opsional" /></div>
              <div><label className="block text-xs text-gray-500 mb-1">URL Foto</label><input value={form.imageUrl} onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Opsional" /></div>
            </div>
            <button onClick={handleSave} disabled={saving} className="w-full mt-5 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl disabled:opacity-60">{editTarget ? "Simpan Perubahan" : "Tambah Data"}</button>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Data?" message={`"${deleteTarget?.name}" akan dihapus permanen.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
