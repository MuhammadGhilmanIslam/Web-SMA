"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Clock, Eye, Download, X } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import * as XLSX from "xlsx";

interface PPDBEntry {
  id: string; registrationNo: string; fullName: string; nisn: string;
  birthPlace: string; birthDate: string; gender: string; address: string;
  previousSchool: string; parentName: string; parentPhone: string;
  status: string; createdAt: string;
  [key: string]: unknown;
}

const statusCfg: Record<string, { bg: string; text: string; icon: React.ElementType; label: string }> = {
  PENDING: { bg: "bg-amber-500/10 border-amber-500/30", text: "text-amber-400", icon: Clock, label: "Menunggu" },
  APPROVED: { bg: "bg-green-500/10 border-green-500/30", text: "text-green-400", icon: CheckCircle2, label: "Diterima" },
  REJECTED: { bg: "bg-red-500/10 border-red-500/30", text: "text-red-400", icon: XCircle, label: "Ditolak" },
};

export default function AdminPPDBPage() {
  const [data, setData] = useState<PPDBEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [detail, setDetail] = useState<PPDBEntry | null>(null);
  const [updating, setUpdating] = useState(false);

  const fetchData = () => {
    setLoading(true);
    fetch(`/api/admin/ppdb?status=${filter}`)
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [filter]);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/ppdb/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setData((prev) => prev.map((d) => d.id === id ? { ...d, status } : d));
        if (detail?.id === id) setDetail((prev) => prev ? { ...prev, status } : null);
      }
    } catch { alert("Gagal mengubah status."); }
    finally { setUpdating(false); }
  };

  const exportExcel = () => {
    const rows = data.map((d) => ({
      "No. Registrasi": d.registrationNo, "Nama": d.fullName, "NISN": d.nisn,
      "TTL": `${d.birthPlace}, ${new Date(d.birthDate).toLocaleDateString("id-ID")}`,
      "Jenis Kelamin": d.gender === "MALE" ? "Laki-laki" : "Perempuan",
      "Asal Sekolah": d.previousSchool, "Orang Tua": d.parentName,
      "No HP": d.parentPhone, "Status": statusCfg[d.status]?.label || d.status,
      "Tanggal Daftar": new Date(d.createdAt).toLocaleDateString("id-ID"),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "PPDB");
    XLSX.writeFile(wb, `PPDB_Export_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const columns = [
    { key: "registrationNo", label: "No. Daftar", render: (r: PPDBEntry) => <span className="text-blue-400 font-mono text-xs">{r.registrationNo}</span> },
    { key: "fullName", label: "Nama", sortable: true, render: (r: PPDBEntry) => <span className="text-white font-medium text-sm">{r.fullName}</span> },
    { key: "previousSchool", label: "Asal Sekolah", sortable: true },
    { key: "status", label: "Status", render: (r: PPDBEntry) => {
      const c = statusCfg[r.status] || statusCfg.PENDING; const I = c.icon;
      return <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${c.bg} ${c.text}`}><I size={12} />{c.label}</span>;
    }},
    { key: "createdAt", label: "Tanggal", sortable: true, render: (r: PPDBEntry) => <span className="text-gray-500 text-xs">{new Date(r.createdAt).toLocaleDateString("id-ID")}</span> },
    { key: "actions", label: "", render: (r: PPDBEntry) => <button onClick={() => setDetail(r)} className="p-2 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Eye size={15} /></button> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h2 className="text-2xl font-bold text-white">Manajemen PPDB</h2><p className="text-gray-500 text-sm">{data.length} pendaftar</p></div>
        <button onClick={exportExcel} className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg"><Download size={16} /> Export Excel</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {[{ l: "Semua", v: "ALL" }, { l: "Menunggu", v: "PENDING" }, { l: "Diterima", v: "APPROVED" }, { l: "Ditolak", v: "REJECTED" }].map((t) => (
          <button key={t.v} onClick={() => setFilter(t.v)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === t.v ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:bg-gray-800"}`}>{t.l}</button>
        ))}
      </div>

      {loading ? <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-16 animate-pulse" />)}</div>
        : <DataTable columns={columns} data={data} searchPlaceholder="Cari nama/sekolah..." searchKeys={["fullName", "previousSchool", "registrationNo"]} pageSize={10} />}

      {detail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDetail(null)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[85vh] overflow-y-auto">
            <button onClick={() => setDetail(null)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-5">Detail Pendaftar</h3>
            <div className="space-y-2.5 text-sm">
              {[["No. Registrasi", detail.registrationNo], ["Nama Lengkap", detail.fullName], ["NISN", detail.nisn],
                ["TTL", `${detail.birthPlace}, ${new Date(detail.birthDate).toLocaleDateString("id-ID")}`],
                ["Jenis Kelamin", detail.gender === "MALE" ? "Laki-laki" : "Perempuan"],
                ["Alamat", detail.address], ["Asal Sekolah", detail.previousSchool],
                ["Orang Tua/Wali", detail.parentName], ["No HP Ortu", detail.parentPhone],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 border-b border-gray-800"><span className="text-gray-500 shrink-0">{k}</span><span className="text-white text-right ml-4">{v}</span></div>
              ))}
              <div className="flex justify-between py-2 border-b border-gray-800"><span className="text-gray-500">Status</span>
                {(() => { const c = statusCfg[detail.status]; const I = c.icon; return <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-semibold ${c.bg} ${c.text}`}><I size={12} />{c.label}</span>; })()}
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => updateStatus(detail.id, "APPROVED")} disabled={updating || detail.status === "APPROVED"} className="flex-1 bg-green-600 hover:bg-green-500 text-white font-semibold py-2.5 rounded-xl disabled:opacity-40 flex items-center justify-center gap-2 text-sm"><CheckCircle2 size={16} /> Terima</button>
              <button onClick={() => updateStatus(detail.id, "REJECTED")} disabled={updating || detail.status === "REJECTED"} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold py-2.5 rounded-xl disabled:opacity-40 flex items-center justify-center gap-2 text-sm"><XCircle size={16} /> Tolak</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
