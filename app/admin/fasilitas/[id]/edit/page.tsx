"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Save, Loader2, X, ImagePlus } from "lucide-react";

const cats = [
  { value: "ruang_kelas", label: "Ruang Kelas" },
  { value: "laboratorium", label: "Laboratorium" },
  { value: "olahraga", label: "Olahraga" },
  { value: "ibadah", label: "Ibadah" },
  { value: "penunjang", label: "Penunjang" },
];
const conds = [
  { value: "baik", label: "Baik" },
  { value: "rusak_ringan", label: "Rusak Ringan" },
  { value: "rusak_berat", label: "Rusak Berat" },
];

export default function EditFasilitasPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState<string[]>([]);
  const [pi, setPi] = useState("");
  const [f, setF] = useState({
    name: "", category: "penunjang", description: "",
    capacity: "", quantity: "1", condition: "baik", isPublished: true,
  });

  useEffect(() => {
    fetch(`/api/admin/facilities/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          setF({
            name: d.data.name || "",
            category: d.data.category || "penunjang",
            description: d.data.description || "",
            capacity: d.data.capacity?.toString() || "",
            quantity: d.data.quantity?.toString() || "1",
            condition: d.data.condition || "baik",
            isPublished: d.data.isPublished ?? true,
          });
          setPhotos(d.data.photos || []);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const addPhoto = () => {
    if (pi.trim() && photos.length < 5) {
      setPhotos([...photos, pi.trim()]);
      setPi("");
    }
  };

  const submit = async () => {
    if (!f.name.trim()) { alert("Nama wajib."); return; }
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/facilities/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, photos }),
      });
      if (res.ok) router.push("/admin/fasilitas");
      else { const d = await res.json(); alert(d.message); }
    } catch { alert("Gagal."); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="bg-gray-900 border border-gray-800 rounded-xl h-96 animate-pulse" />;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href="/admin/fasilitas" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 mb-2"><ArrowLeft size={16} /> Kembali</Link>
        <h2 className="text-2xl font-bold text-white">Edit Fasilitas</h2>
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">
        <div><label className="block text-xs text-gray-500 mb-1">Nama *</label><input value={f.name} onChange={e => setF({...f, name: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs text-gray-500 mb-1">Kategori</label><select value={f.category} onChange={e => setF({...f, category: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{cats.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></div>
          <div><label className="block text-xs text-gray-500 mb-1">Kondisi</label><select value={f.condition} onChange={e => setF({...f, condition: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">{conds.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs text-gray-500 mb-1">Kapasitas</label><input type="number" value={f.capacity} onChange={e => setF({...f, capacity: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
          <div><label className="block text-xs text-gray-500 mb-1">Jumlah</label><input type="number" min={1} value={f.quantity} onChange={e => setF({...f, quantity: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" /></div>
        </div>
        <div><label className="block text-xs text-gray-500 mb-1">Deskripsi</label><textarea rows={4} value={f.description} onChange={e => setF({...f, description: e.target.value})} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none resize-none" /></div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Foto (maks 5)</label>
          <div className="flex gap-2 mb-3"><input value={pi} onChange={e => setPi(e.target.value)} placeholder="https://..." className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addPhoto(); }}} /><button type="button" onClick={addPhoto} disabled={photos.length >= 5} className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 hover:bg-gray-700 disabled:opacity-40"><ImagePlus size={16} /></button></div>
          {photos.length > 0 && <div className="flex flex-wrap gap-3">{photos.map((u, i) => <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-700 group"><Image src={u} alt="" fill className="object-cover" /><button onClick={() => setPhotos(photos.filter((_, x) => x !== i))} className="absolute top-1 right-1 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center text-red-400 opacity-0 group-hover:opacity-100"><X size={12} /></button></div>)}</div>}
          <p className="text-gray-600 text-xs mt-1">{photos.length}/5</p>
        </div>
        <div className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3 border border-gray-700"><div><p className="text-white text-sm font-semibold">Tampilkan di Publik</p></div><button type="button" onClick={() => setF({...f, isPublished: !f.isPublished})} className={`w-12 h-6 rounded-full relative ${f.isPublished ? "bg-blue-600" : "bg-gray-700"}`}><div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow ${f.isPublished ? "translate-x-6" : "translate-x-0.5"}`} /></button></div>
        <button onClick={submit} disabled={saving} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl disabled:opacity-60">{saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Save size={16} /> Simpan Perubahan</>}</button>
      </div>
    </div>
  );
}
