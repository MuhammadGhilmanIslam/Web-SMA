"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { ArrowLeft, Save, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/admin/ImageUpload";

const RichTextEditor = dynamic(() => import("@/components/admin/RichTextEditor"), { ssr: false });

const categories = ["Pengumuman", "Prestasi", "Kegiatan", "Akademik"];

export default function EditBeritaPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Pengumuman",
    excerpt: "",
    content: "",
    imageUrl: "",
    tags: "",
    published: false,
  });

  // Fetch existing data
  useEffect(() => {
    fetch(`/api/admin/news/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          const n = d.data;
          setForm({
            title: n.title || "",
            slug: n.slug || "",
            category: n.category || "Pengumuman",
            excerpt: n.excerpt || "",
            content: n.content || "",
            imageUrl: n.imageUrl || "",
            tags: (n.tags || []).join(", "),
            published: n.published || false,
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleImageChange = (_file: File | null, previewUrl: string) => {
    setForm((prev) => ({ ...prev, imageUrl: previewUrl || prev.imageUrl }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        ...form,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      };

      const res = await fetch(`/api/admin/news/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        router.push("/admin/berita");
      } else {
        alert(result.message || "Gagal menyimpan berita.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 bg-gray-800 rounded-xl" />
        <div className="h-96 bg-gray-900 border border-gray-800 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/berita" className="p-2 rounded-xl bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-white">Edit Berita</h2>
          <p className="text-gray-500 text-sm">Perbarui konten artikel</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Judul Berita</label>
                <input value={form.title} onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white text-lg focus:border-blue-500 outline-none transition-all" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Slug (URL)</label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm">/berita/</span>
                  <input value={form.slug} onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))} className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 text-sm font-mono focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Ringkasan</label>
                <textarea value={form.excerpt} onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))} rows={3} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm focus:border-blue-500 outline-none transition-all resize-none" />
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <label className="block text-sm font-medium text-gray-400 mb-3">Konten Berita</label>
              <RichTextEditor content={form.content} onChange={(html) => setForm((prev) => ({ ...prev, content: html }))} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5">
              <h3 className="text-white font-bold">Pengaturan</h3>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
                <button type="button" onClick={() => setForm((prev) => ({ ...prev, published: !prev.published }))}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${form.published ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-gray-800 border-gray-700 text-gray-400"}`}>
                  <span className="flex items-center gap-2">{form.published ? <Eye size={16} /> : <EyeOff size={16} />}{form.published ? "Published" : "Draft"}</span>
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Kategori</label>
                <select value={form.category} onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm focus:border-blue-500 outline-none">
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Tags</label>
                <input value={form.tags} onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))} className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-300 text-sm focus:border-blue-500 outline-none" placeholder="Olimpiade, Prestasi" />
              </div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Thumbnail</h3>
              <ImageUpload value={form.imageUrl} onChange={handleImageChange} label="Gambar Thumbnail" />
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/20 disabled:opacity-60 flex items-center justify-center gap-2">
              {isSubmitting ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Menyimpan...</> : <><Save size={18} /> Simpan Perubahan</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
