"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Grid3X3, List, Trash2, Pencil, Eye, EyeOff, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface Facility {
  id: string; name: string; category: string; description: string;
  capacity: number | null; quantity: number; condition: string;
  photos: string[]; isPublished: boolean; createdAt: string;
}

const categoryLabels: Record<string, string> = {
  ruang_kelas: "Ruang Kelas", laboratorium: "Laboratorium",
  olahraga: "Olahraga", ibadah: "Ibadah", penunjang: "Penunjang",
};

const conditionCfg: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  baik: { label: "Baik", color: "text-green-400 bg-green-500/10 border-green-500/20", icon: CheckCircle2 },
  rusak_ringan: { label: "Rusak Ringan", color: "text-amber-400 bg-amber-500/10 border-amber-500/20", icon: AlertTriangle },
  rusak_berat: { label: "Rusak Berat", color: "text-red-400 bg-red-500/10 border-red-500/20", icon: XCircle },
};

export default function AdminFasilitasPage() {
  const [data, setData] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"table" | "grid">("table");
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("semua");
  const [filterCond, setFilterCond] = useState("semua");
  const [deleteTarget, setDeleteTarget] = useState<Facility | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchData = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filterCat !== "semua") params.set("category", filterCat);
    if (filterCond !== "semua") params.set("condition", filterCond);
    if (search) params.set("search", search);
    fetch(`/api/admin/facilities?${params}`)
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [filterCat, filterCond]);

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); fetchData(); };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/facilities/${deleteTarget.id}`, { method: "DELETE" });
      if (res.ok) { setData((p) => p.filter((f) => f.id !== deleteTarget.id)); setDeleteTarget(null); }
      else { const d = await res.json(); alert(d.message); }
    } catch { alert("Gagal."); } finally { setDeleting(false); }
  };

  const totals = {
    all: data.length,
    baik: data.filter((f) => f.condition === "baik").length,
    rusak: data.filter((f) => f.condition !== "baik").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Manajemen Fasilitas</h2>
          <p className="text-gray-500 text-sm">{data.length} fasilitas terdaftar</p>
        </div>
        <Link href="/admin/fasilitas/tambah" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg"><Plus size={16} /> Tambah Fasilitas</Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-3xl font-bold text-white">{totals.all}</p>
          <p className="text-gray-500 text-xs mt-1">Total Fasilitas</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-3xl font-bold text-green-400">{totals.baik}</p>
          <p className="text-gray-500 text-xs mt-1">Kondisi Baik</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-3xl font-bold text-red-400">{totals.rusak}</p>
          <p className="text-gray-500 text-xs mt-1">Perlu Perbaikan</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <form onSubmit={handleSearch} className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari fasilitas..." className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-white text-sm outline-none focus:border-blue-500" />
        </form>
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          <option value="semua">Semua Kategori</option>
          {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={filterCond} onChange={(e) => setFilterCond(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          <option value="semua">Semua Kondisi</option>
          <option value="baik">Baik</option>
          <option value="rusak_ringan">Rusak Ringan</option>
          <option value="rusak_berat">Rusak Berat</option>
        </select>
        <div className="flex border border-gray-800 rounded-xl overflow-hidden ml-auto">
          <button onClick={() => setView("table")} className={`p-2.5 ${view === "table" ? "bg-blue-600 text-white" : "bg-gray-900 text-gray-500"}`}><List size={16} /></button>
          <button onClick={() => setView("grid")} className={`p-2.5 ${view === "grid" ? "bg-blue-600 text-white" : "bg-gray-900 text-gray-500"}`}><Grid3X3 size={16} /></button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="bg-gray-900 border border-gray-800 rounded-xl h-64 animate-pulse" />
      ) : view === "table" ? (
        /* Table View */
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-800/50">
                  <th className="p-4 text-xs font-semibold text-gray-500 w-12 text-center">No</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 w-16">Foto</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Nama</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Kategori</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Jumlah</th>
                  <th className="p-4 text-xs font-semibold text-gray-500">Kondisi</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Status</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {data.length === 0 ? (
                  <tr><td colSpan={8} className="p-8 text-center text-gray-500">Belum ada data fasilitas.</td></tr>
                ) : (
                  data.map((f, i) => {
                    const cond = conditionCfg[f.condition] || conditionCfg.baik;
                    const CondIcon = cond.icon;
                    return (
                      <tr key={f.id} className="hover:bg-gray-800/20 transition-colors">
                        <td className="p-4 text-sm text-gray-500 text-center">{i + 1}</td>
                        <td className="p-4">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-800 shrink-0">
                            {f.photos[0] ? <Image src={f.photos[0]} alt={f.name} width={48} height={48} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">N/A</div>}
                          </div>
                        </td>
                        <td className="p-4"><p className="text-white text-sm font-semibold">{f.name}</p>{f.capacity && <p className="text-gray-500 text-xs">Kap: {f.capacity} orang</p>}</td>
                        <td className="p-4"><span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-800 text-gray-300 border border-gray-700">{categoryLabels[f.category] || f.category}</span></td>
                        <td className="p-4 text-center text-sm text-gray-300 font-bold">{f.quantity}</td>
                        <td className="p-4"><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${cond.color}`}><CondIcon size={12} />{cond.label}</span></td>
                        <td className="p-4 text-center">
                          {f.isPublished ? <span className="inline-flex items-center gap-1 text-green-400 text-xs font-semibold"><Eye size={12} /> Publik</span> : <span className="inline-flex items-center gap-1 text-gray-500 text-xs font-semibold"><EyeOff size={12} /> Draft</span>}
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex gap-1 justify-center">
                            <Link href={`/admin/fasilitas/${f.id}/edit`} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Pencil size={14} /></Link>
                            <button onClick={() => setDeleteTarget(f)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.length === 0 ? (
            <div className="col-span-full bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500">Belum ada data fasilitas.</div>
          ) : (
            data.map((f) => {
              const cond = conditionCfg[f.condition] || conditionCfg.baik;
              const CondIcon = cond.icon;
              return (
                <div key={f.id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden group hover:border-gray-700 transition-colors">
                  <div className="relative h-48 bg-gray-800">
                    {f.photos[0] ? <Image src={f.photos[0]} alt={f.name} fill className="object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-sm">Tidak ada foto</div>}
                    <div className="absolute top-3 right-3 flex gap-1.5">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold border backdrop-blur-sm ${cond.color}`}><CondIcon size={10} />{cond.label}</span>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <h3 className="text-white font-bold text-sm">{f.name}</h3>
                      <p className="text-gray-300 text-xs">{categoryLabels[f.category]} • {f.quantity} unit</p>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <span className={`text-xs font-semibold ${f.isPublished ? "text-green-400" : "text-gray-500"}`}>{f.isPublished ? "Publik" : "Draft"}</span>
                    <div className="flex gap-1">
                      <Link href={`/admin/fasilitas/${f.id}/edit`} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Pencil size={14} /></Link>
                      <button onClick={() => setDeleteTarget(f)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Fasilitas?" message={`"${deleteTarget?.name}" akan dihapus permanen.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
