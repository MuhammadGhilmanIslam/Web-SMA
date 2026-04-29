"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

interface ClassItem { id: string; name: string; }

export default function TambahPengumumanPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [f, setF] = useState({
    title: "", content: "", target: "all",
    isPinned: false, isPublished: true, sendWhatsApp: false, expiresAt: "",
  });

  useEffect(() => {
    fetch("/api/admin/classes").then((r) => r.json()).then((d) => setClasses(d.data || [])).catch(() => {});
  }, []);

  const toggleClass = (id: string) => {
    setSelectedClasses((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  };

  const submit = async () => {
    if (!f.title.trim() || !f.content.trim()) { alert("Judul dan konten wajib."); return; }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...f,
          targetClasses: f.target === "class" ? selectedClasses : [],
          expiresAt: f.expiresAt || null,
        }),
      });
      if (res.ok) router.push("/admin/pengumuman");
      else { const d = await res.json(); alert(d.message); }
    } catch { alert("Gagal."); } finally { setSaving(false); }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href="/admin/pengumuman" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 mb-2"><ArrowLeft size={16} /> Kembali</Link>
        <h2 className="text-2xl font-bold text-white">Buat Pengumuman</h2>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Judul Pengumuman *</label>
          <input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none" placeholder="Contoh: Jadwal UTS Semester Genap" />
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">Konten *</label>
          <textarea rows={6} value={f.content} onChange={(e) => setF({ ...f, content: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none resize-none" placeholder="Tulis isi pengumuman..." />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Target Penerima</label>
            <select value={f.target} onChange={(e) => setF({ ...f, target: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none">
              <option value="all">Semua Warga Sekolah</option>
              <option value="students">Siswa Saja</option>
              <option value="parents">Orang Tua Saja</option>
              <option value="teachers">Guru Saja</option>
              <option value="class">Kelas Tertentu</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Kedaluwarsa (Opsional)</label>
            <input type="date" value={f.expiresAt} onChange={(e) => setF({ ...f, expiresAt: e.target.value })} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm outline-none [color-scheme:dark]" />
          </div>
        </div>

        {f.target === "class" && (
          <div>
            <label className="block text-xs text-gray-500 mb-1">Pilih Kelas</label>
            <div className="flex flex-wrap gap-2">
              {classes.map((c) => (
                <button key={c.id} type="button" onClick={() => toggleClass(c.id)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${selectedClasses.includes(c.id) ? "bg-blue-600 text-white border-blue-500" : "bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600"}`}>{c.name}</button>
              ))}
            </div>
          </div>
        )}

        {/* Toggles */}
        <div className="space-y-3">
          {[
            { key: "isPinned", label: "Sematkan di Atas", desc: "Pengumuman akan selalu muncul paling atas" },
            { key: "sendWhatsApp", label: "Kirim via WhatsApp", desc: "Kirim notifikasi WA ke nomor orang tua/wali" },
          ].map((t) => (
            <div key={t.key} className="flex items-center justify-between bg-gray-800 rounded-xl px-4 py-3 border border-gray-700">
              <div><p className="text-white text-sm font-semibold">{t.label}</p><p className="text-gray-500 text-xs">{t.desc}</p></div>
              <button type="button" onClick={() => setF({ ...f, [t.key]: !f[t.key as keyof typeof f] })} className={`w-12 h-6 rounded-full relative ${f[t.key as keyof typeof f] ? "bg-blue-600" : "bg-gray-700"}`}><div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow ${f[t.key as keyof typeof f] ? "translate-x-6" : "translate-x-0.5"}`} /></button>
            </div>
          ))}
        </div>

        {/* Publish status */}
        <div className="flex gap-3">
          <button onClick={() => { setF({ ...f, isPublished: false }); submit(); }} disabled={saving} className="flex-1 py-3 rounded-xl border border-gray-700 text-gray-300 font-semibold text-sm hover:bg-gray-800 disabled:opacity-50">Simpan sebagai Draft</button>
          <button onClick={() => { setF({ ...f, isPublished: true }); submit(); }} disabled={saving} className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl disabled:opacity-60">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Save size={16} /> Publish Sekarang</>}
          </button>
        </div>
      </div>
    </div>
  );
}
