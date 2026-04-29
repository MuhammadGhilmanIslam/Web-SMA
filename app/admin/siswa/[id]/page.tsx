"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, UserCheck, UserX, User, BookOpen, ClipboardCheck, CreditCard } from "lucide-react";
import Link from "next/link";

interface StudentDetail {
  id: string; nis: string; nisn: string; name: string; gender: string;
  birthPlace: string; birthDate: string; religion: string; address: string;
  phone: string | null; email: string | null; photo: string | null;
  fatherName: string | null; motherName: string | null; parentPhone: string; parentEmail: string;
  status: string; entryYear: number; previousSchool: string | null;
  class: { name: string; gradeLevel: string };
  user: { email: string };
  [key: string]: unknown;
}

const statusColors: Record<string, string> = { AKTIF: "bg-green-500/10 text-green-400", LULUS: "bg-blue-500/10 text-blue-400", PINDAH: "bg-amber-500/10 text-amber-400", DIKELUARKAN: "bg-red-500/10 text-red-400" };

export default function DetailSiswaPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [data, setData] = useState<StudentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("profil");

  useEffect(() => {
    fetch(`/api/admin/students/${id}`)
      .then((r) => r.json())
      .then((d) => setData(d.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAction = async (action: string, extra?: Record<string, string>) => {
    if (!confirm(`Yakin ingin ${action === "resetPassword" ? "reset password" : "mengubah status"}?`)) return;
    const res = await fetch(`/api/admin/students/${id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...extra }),
    });
    const d = await res.json();
    alert(d.message);
    if (action === "changeStatus" && extra?.status) setData((p) => p ? { ...p, status: extra.status } : null);
  };

  if (loading) return <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-20 animate-pulse" />)}</div>;
  if (!data) return <p className="text-gray-500">Siswa tidak ditemukan.</p>;

  const detailTabs = [
    { id: "profil", label: "Profil", icon: User },
    { id: "nilai", label: "Nilai", icon: BookOpen },
    { id: "absensi", label: "Absensi", icon: ClipboardCheck },
    { id: "tagihan", label: "Tagihan", icon: CreditCard },
  ];

  const Row = ({ label, value }: { label: string; value: string | number | null | undefined }) => (
    <div className="flex justify-between py-2.5 border-b border-gray-800"><span className="text-gray-500 text-sm shrink-0">{label}</span><span className="text-white text-sm text-right ml-4">{value || "—"}</span></div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/admin/siswa" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400"><ArrowLeft size={16} /> Kembali</Link>

      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">{data.name}</h2>
          <p className="text-gray-500 text-sm">NIS: {data.nis} • Kelas {data.class.name}</p>
          <span className={`mt-2 inline-block px-3 py-1 rounded-lg text-xs font-semibold ${statusColors[data.status] || ""}`}>{data.status}</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link href={`/admin/siswa/${id}/edit`} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl">Edit Data</Link>
          <button onClick={() => handleAction("resetPassword")} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-semibold rounded-xl flex items-center gap-1"><KeyRound size={14} /> Reset Password</button>
        </div>
      </div>

      {/* Status Actions */}
      <div className="flex gap-2 flex-wrap">
        {["AKTIF", "LULUS", "PINDAH", "DIKELUARKAN"].filter((s) => s !== data.status).map((s) => (
          <button key={s} onClick={() => handleAction("changeStatus", { status: s })} className={`px-4 py-2 rounded-xl text-xs font-semibold border ${statusColors[s]} border-current/20 hover:opacity-80`}>
            {s === "AKTIF" ? <UserCheck size={12} className="inline mr-1" /> : <UserX size={12} className="inline mr-1" />}
            Set {s}
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">{detailTabs.map((t) => { const Icon = t.icon; return <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${tab === t.id ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-gray-500 hover:bg-gray-800"}`}><Icon size={16} />{t.label}</button>; })}</div>

      {tab === "profil" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Data Pribadi</h3>
            <Row label="NISN" value={data.nisn} />
            <Row label="Jenis Kelamin" value={data.gender === "MALE" ? "Laki-laki" : "Perempuan"} />
            <Row label="TTL" value={`${data.birthPlace}, ${new Date(data.birthDate).toLocaleDateString("id-ID")}`} />
            <Row label="Agama" value={data.religion} />
            <Row label="Alamat" value={data.address} />
            <Row label="No HP" value={data.phone} />
            <Row label="Email" value={data.email} />
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Data Orang Tua</h3>
            <Row label="Nama Ayah" value={data.fatherName} />
            <Row label="Nama Ibu" value={data.motherName} />
            <Row label="No HP Ortu" value={data.parentPhone} />
            <Row label="Email Ortu" value={data.parentEmail} />
            <h3 className="text-white font-semibold text-sm mt-5 mb-3">Data Akademik</h3>
            <Row label="Tahun Masuk" value={data.entryYear} />
            <Row label="Asal Sekolah" value={data.previousSchool} />
            <Row label="Username Login" value={data.user?.email} />
          </div>
        </div>
      )}
      {tab === "nilai" && <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500"><BookOpen size={36} className="mx-auto mb-3 text-gray-700" /><p>Data nilai siswa akan ditampilkan di sini.</p></div>}
      {tab === "absensi" && <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500"><ClipboardCheck size={36} className="mx-auto mb-3 text-gray-700" /><p>Data absensi siswa akan ditampilkan di sini.</p></div>}
      {tab === "tagihan" && <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center text-gray-500"><CreditCard size={36} className="mx-auto mb-3 text-gray-700" /><p>Data tagihan SPP siswa akan ditampilkan di sini.</p></div>}
    </div>
  );
}
