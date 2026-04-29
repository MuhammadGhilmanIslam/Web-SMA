"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Plus, Download, Upload, Pencil, Trash2, Eye, Search, RefreshCw, X, FileSpreadsheet, AlertCircle } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import * as XLSX from "xlsx";

interface Student {
  id: string; nis: string; nisn: string; name: string; gender: string;
  photo: string | null; status: string; class: { name: string; gradeLevel: string };
  createdAt: string;
  [key: string]: unknown;
}

interface ClassItem { id: string; name: string; }

const statusCfg: Record<string, { bg: string; text: string }> = {
  AKTIF: { bg: "bg-green-500/10 border-green-500/20", text: "text-green-400" },
  LULUS: { bg: "bg-blue-500/10 border-blue-500/20", text: "text-blue-400" },
  PINDAH: { bg: "bg-amber-500/10 border-amber-500/20", text: "text-amber-400" },
  DIKELUARKAN: { bg: "bg-red-500/10 border-red-500/20", text: "text-red-400" },
};

export default function AdminSiswaPage() {
  const [data, setData] = useState<Student[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterClass, setFilterClass] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{ success: number; failed: number; errors: { row: number; reason: string }[] } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchData = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filterClass) params.set("classId", filterClass);
    if (filterStatus !== "ALL") params.set("status", filterStatus);
    fetch(`/api/admin/students?${params}`)
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
    fetch("/api/admin/classes").then((r) => r.json()).then((d) => setClasses(d.data || []));
  }, [filterClass, filterStatus]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/students/${deleteTarget.id}`, { method: "DELETE" });
      setData((p) => p.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch { alert("Gagal."); }
    finally { setDeleting(false); }
  };

  const exportExcel = () => {
    const rows = data.map((s, i) => ({
      No: i + 1, NIS: s.nis, NISN: s.nisn, Nama: s.name,
      Kelas: s.class.name, "Jenis Kelamin": s.gender === "MALE" ? "L" : "P",
      Status: s.status,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Siswa");
    XLSX.writeFile(wb, `Data_Siswa_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const downloadTemplate = () => {
    const rows = [{ NIS: "12345", NISN: "0012345678", Nama: "Nama Siswa", JenisKelamin: "MALE", Kelas: "X-IPA-1", Alamat: "Jl. Contoh No. 1", NoHPOrtu: "081234567890", EmailOrtu: "ortu@email.com", TanggalLahir: "2008-05-15" }];
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, "Template_Import_Siswa.xlsx");
  };

  const handleImport = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/students/import", { method: "POST", body: fd });
      const result = await res.json();
      setImportResult(result);
      if (result.success > 0) fetchData();
    } catch { alert("Gagal."); }
    finally { setImporting(false); }
  };

  const columns = [
    { key: "nis", label: "NIS", render: (r: Student) => <span className="text-blue-400 font-mono text-xs">{r.nis}</span> },
    { key: "name", label: "Nama Siswa", sortable: true, render: (r: Student) => <span className="text-white font-medium text-sm">{r.name}</span> },
    { key: "class", label: "Kelas", sortable: true, render: (r: Student) => <span className="text-gray-400 text-sm">{r.class.name}</span> },
    { key: "gender", label: "JK", render: (r: Student) => <span className="text-gray-500 text-xs">{r.gender === "MALE" ? "L" : "P"}</span> },
    { key: "status", label: "Status", render: (r: Student) => {
      const c = statusCfg[r.status] || statusCfg.AKTIF;
      return <span className={`px-2 py-1 rounded-lg border text-xs font-semibold ${c.bg} ${c.text}`}>{r.status}</span>;
    }},
    { key: "actions", label: "", render: (r: Student) => (
      <div className="flex gap-1">
        <Link href={`/admin/siswa/${r.id}`} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Eye size={15} /></Link>
        <Link href={`/admin/siswa/${r.id}/edit`} className="p-2 rounded-lg text-gray-500 hover:text-amber-400 hover:bg-amber-500/10"><Pencil size={15} /></Link>
        <button onClick={() => setDeleteTarget(r)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 size={15} /></button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen Siswa</h2><p className="text-gray-500 text-sm">{data.length} siswa</p></div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setShowImport(true)} className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-700"><Upload size={16} /> Import</button>
          <button onClick={exportExcel} className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl"><Download size={16} /> Export</button>
          <Link href="/admin/siswa/tambah" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg"><Plus size={16} /> Tambah Siswa</Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <select value={filterClass} onChange={(e) => setFilterClass(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          <option value="">Semua Kelas</option>
          {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-gray-300 text-sm outline-none">
          <option value="ALL">Semua Status</option>
          <option>AKTIF</option><option>LULUS</option><option>PINDAH</option><option>DIKELUARKAN</option>
        </select>
      </div>

      {loading ? <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-14 animate-pulse" />)}</div>
        : <DataTable columns={columns} data={data} searchPlaceholder="Cari nama/NIS..." searchKeys={["name", "nis", "nisn"]} pageSize={15} />}

      {/* Import Modal */}
      {showImport && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setShowImport(false); setImportResult(null); }} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <button onClick={() => { setShowImport(false); setImportResult(null); }} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2"><FileSpreadsheet size={20} className="text-emerald-400" /> Import Data Siswa</h3>

            {!importResult ? (
              <div className="space-y-4">
                <button onClick={downloadTemplate} className="w-full text-sm text-blue-400 hover:underline flex items-center gap-1"><Download size={14} /> Download Template Excel</button>
                <div className="border-2 border-dashed border-gray-700 rounded-xl p-6 text-center">
                  <input ref={fileRef} type="file" accept=".xlsx,.xls" className="hidden" onChange={() => {}} />
                  <button onClick={() => fileRef.current?.click()} className="text-gray-400 text-sm hover:text-white"><Upload size={24} className="mx-auto mb-2" />Pilih file Excel</button>
                </div>
                <button onClick={handleImport} disabled={importing} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl disabled:opacity-60">
                  {importing ? <span className="flex items-center justify-center gap-2"><RefreshCw size={16} className="animate-spin" /> Mengimpor...</span> : "Mulai Import"}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-500/10 rounded-xl p-3 text-center"><p className="text-2xl font-bold text-green-400">{importResult.success}</p><p className="text-xs text-gray-500">Berhasil</p></div>
                  <div className="bg-red-500/10 rounded-xl p-3 text-center"><p className="text-2xl font-bold text-red-400">{importResult.failed}</p><p className="text-xs text-gray-500">Gagal</p></div>
                </div>
                {importResult.errors.length > 0 && (
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {importResult.errors.map((e, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-red-400 bg-red-500/5 px-3 py-2 rounded-lg"><AlertCircle size={12} className="mt-0.5 shrink-0" /><span>Baris {e.row}: {e.reason}</span></div>
                    ))}
                  </div>
                )}
                <button onClick={() => { setShowImport(false); setImportResult(null); }} className="w-full bg-gray-800 text-white font-semibold py-2.5 rounded-xl">Tutup</button>
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Siswa?" message={`"${deleteTarget?.name}" (${deleteTarget?.nis}) akan dihapus beserta akun loginnya.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
