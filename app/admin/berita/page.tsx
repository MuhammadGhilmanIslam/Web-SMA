"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface NewsItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  published: boolean;
  views: number;
  createdAt: string;
  author: { name: string };
  [key: string]: unknown;
}

export default function AdminBeritaPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<NewsItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchNews = () => {
    setLoading(true);
    const params = statusFilter ? `?status=${statusFilter}` : "";
    fetch(`/api/admin/news${params}`)
      .then((r) => r.json())
      .then((d) => setNews(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNews(); }, [statusFilter]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/news/${deleteTarget.id}`, { method: "DELETE" });
      setNews((prev) => prev.filter((n) => n.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (e) {
      console.error(e);
      alert("Gagal menghapus berita.");
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "title",
      label: "Judul",
      sortable: true,
      render: (row: NewsItem) => (
        <div className="max-w-xs">
          <p className="text-white font-medium truncate">{row.title}</p>
          <p className="text-gray-600 text-xs truncate">/{row.slug}</p>
        </div>
      ),
    },
    { key: "category", label: "Kategori", sortable: true,
      render: (row: NewsItem) => (
        <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">{row.category}</span>
      ),
    },
    { key: "published", label: "Status",
      render: (row: NewsItem) => row.published ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-400"><Eye size={12} /> Published</span>
      ) : (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500"><EyeOff size={12} /> Draft</span>
      ),
    },
    { key: "createdAt", label: "Tanggal", sortable: true,
      render: (row: NewsItem) => (
        <span className="text-gray-500 text-xs">{new Date(row.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
      ),
    },
    { key: "actions", label: "Aksi",
      render: (row: NewsItem) => (
        <div className="flex items-center gap-2">
          <Link href={`/admin/berita/${row.id}/edit`} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 transition-colors">
            <Pencil size={15} />
          </Link>
          <button onClick={() => setDeleteTarget(row)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors">
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Manajemen Berita</h2>
          <p className="text-gray-500 text-sm">{news.length} berita total</p>
        </div>
        <Link href="/admin/berita/tambah" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-lg shadow-blue-500/20">
          <Plus size={18} /> Tambah Berita
        </Link>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2">
        {[{ label: "Semua", val: "" }, { label: "Published", val: "published" }, { label: "Draft", val: "draft" }].map((tab) => (
          <button
            key={tab.val}
            onClick={() => setStatusFilter(tab.val)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              statusFilter === tab.val ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-16 animate-pulse" />
          ))}
        </div>
      ) : (
        <DataTable columns={columns} data={news} searchPlaceholder="Cari judul berita..." searchKeys={["title", "category"]} pageSize={10} />
      )}

      {/* Delete Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Hapus Berita?"
        message={`Berita "${deleteTarget?.title}" akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.`}
        isLoading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
