"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { CheckCircle2, Clock, AlertTriangle, CreditCard, Upload } from "lucide-react";

interface Bill { id: string; month: number; year: number; amount: number; status: string; paidAt: string | null; receiptUrl: string | null; }

const statusCfg: Record<string, { bg: string; text: string; icon: React.ElementType; label: string }> = {
  PAID: { bg: "bg-green-50", text: "text-green-600", icon: CheckCircle2, label: "Lunas" },
  UNPAID: { bg: "bg-amber-50", text: "text-amber-600", icon: Clock, label: "Belum Bayar" },
  OVERDUE: { bg: "bg-red-50", text: "text-red-600", icon: AlertTriangle, label: "Menunggak" },
};
const monthNames = ["", "Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const fallbackBills: Bill[] = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1), month: i + 1, year: 2025, amount: 500000,
  status: i < 3 ? "PAID" : i === 3 ? "OVERDUE" : "UNPAID",
  paidAt: i < 3 ? new Date(2025, i, 10).toISOString() : null, receiptUrl: null,
}));

export default function TagihanPage() {
  const { data: session } = useSession();
  const [bills, setBills] = useState<Bill[]>(fallbackBills);

  useEffect(() => {
    const userId = (session?.user as { id?: string })?.id;
    if (!userId) return;
    fetch(`/api/portal/bills?studentId=${userId}`)
      .then((r) => r.json())
      .then((d) => { if (d.data?.length > 0) setBills(d.data); })
      .catch(() => {});
  }, [session]);

  const unpaid = bills.filter((b) => b.status !== "PAID");
  const totalTunggakan = unpaid.reduce((s, b) => s + b.amount, 0);

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl font-bold text-gray-800">Tagihan SPP</h2><p className="text-gray-500 text-sm">Tahun Ajaran 2024/2025</p></div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <CreditCard className="text-[#1B3A6B] mb-2" size={22} />
          <p className="text-sm text-gray-500">SPP Per Bulan</p>
          <p className="text-2xl font-bold text-gray-800">Rp 500.000</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <CheckCircle2 className="text-green-500 mb-2" size={22} />
          <p className="text-sm text-gray-500">Sudah Dibayar</p>
          <p className="text-2xl font-bold text-green-600">{bills.filter((b) => b.status === "PAID").length} bulan</p>
        </div>
        <div className={`rounded-2xl p-5 border shadow-sm ${totalTunggakan > 0 ? "bg-red-50 border-red-100" : "bg-green-50 border-green-100"}`}>
          <AlertTriangle className={totalTunggakan > 0 ? "text-red-500 mb-2" : "text-green-500 mb-2"} size={22} />
          <p className="text-sm text-gray-500">Total Tunggakan</p>
          <p className={`text-2xl font-bold ${totalTunggakan > 0 ? "text-red-600" : "text-green-600"}`}>Rp {totalTunggakan.toLocaleString("id-ID")}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="bg-gray-50"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Bulan</th><th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Jumlah</th><th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th><th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Tgl Bayar</th><th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Aksi</th></tr></thead>
            <tbody>
              {bills.map((b) => {
                const c = statusCfg[b.status] || statusCfg.UNPAID; const Icon = c.icon;
                return (
                  <tr key={b.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-3 text-sm font-medium text-gray-700">{monthNames[b.month]} {b.year}</td>
                    <td className="px-5 py-3 text-right text-sm text-gray-600">Rp {b.amount.toLocaleString("id-ID")}</td>
                    <td className="px-5 py-3 text-center"><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${c.bg} ${c.text}`}><Icon size={12} />{c.label}</span></td>
                    <td className="px-5 py-3 text-center text-sm text-gray-400">{b.paidAt ? new Date(b.paidAt).toLocaleDateString("id-ID") : "-"}</td>
                    <td className="px-5 py-3 text-center">{b.status !== "PAID" && <button className="text-xs text-[#1B3A6B] font-semibold flex items-center gap-1 mx-auto hover:underline"><Upload size={12} /> Upload Bukti</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Info */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
        <h3 className="font-bold text-[#1B3A6B] text-sm mb-3">Informasi Pembayaran</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
          <div><p className="text-gray-500 text-xs mb-1">Bank</p><p className="font-semibold text-gray-800">Bank BRI</p></div>
          <div><p className="text-gray-500 text-xs mb-1">No. Rekening</p><p className="font-semibold text-gray-800">1234-5678-9012-3456</p></div>
          <div><p className="text-gray-500 text-xs mb-1">Atas Nama</p><p className="font-semibold text-gray-800">Yayasan Bina Bangsa</p></div>
          <div><p className="text-gray-500 text-xs mb-1">Keterangan Transfer</p><p className="font-semibold text-gray-800">SPP_NIS_BulanTahun</p></div>
        </div>
        <p className="text-xs text-gray-500 mt-4">Setelah melakukan transfer, upload bukti pembayaran melalui tombol &quot;Upload Bukti&quot; pada tabel di atas. Konfirmasi pembayaran akan diproses dalam 1x24 jam kerja.</p>
      </div>
    </div>
  );
}
