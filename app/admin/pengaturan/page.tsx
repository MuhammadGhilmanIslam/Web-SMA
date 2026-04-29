"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Save, Shield, Bell, Palette } from "lucide-react";

export default function AdminPengaturanPage() {
  const { data: session } = useSession();
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    schoolName: "SMA Bina Bangsa",
    schoolEmail: "info@smabinabangsa.sch.id",
    schoolPhone: "(021) 1234-5678",
    ppdbOpen: true,
    emailNotification: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    // In production, POST to /api/admin/settings
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Pengaturan</h2>
        <p className="text-gray-500 text-sm">Kelola konfigurasi website dan admin panel</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield size={20} className="text-blue-400" />
          <h3 className="text-white font-bold">Akun Admin</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Nama</label>
            <p className="text-white text-sm font-medium">{session?.user?.name || "Admin"}</p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Email</label>
            <p className="text-white text-sm font-medium">{session?.user?.email || "-"}</p>
          </div>
        </div>
      </div>

      {/* School Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Palette size={20} className="text-purple-400" />
          <h3 className="text-white font-bold">Pengaturan Sekolah</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Nama Sekolah</label>
            <input value={settings.schoolName} onChange={(e) => setSettings((p) => ({ ...p, schoolName: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none focus:border-blue-500" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Email Sekolah</label>
              <input value={settings.schoolEmail} onChange={(e) => setSettings((p) => ({ ...p, schoolEmail: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Telepon</label>
              <input value={settings.schoolPhone} onChange={(e) => setSettings((p) => ({ ...p, schoolPhone: e.target.value }))} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm outline-none focus:border-blue-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Settings */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Bell size={20} className="text-amber-400" />
          <h3 className="text-white font-bold">Notifikasi & Fitur</h3>
        </div>
        <div className="space-y-4">
          {[
            { key: "ppdbOpen" as const, label: "PPDB Online Aktif", desc: "Buka/tutup pendaftaran PPDB di website" },
            { key: "emailNotification" as const, label: "Notifikasi Email", desc: "Kirim email saat ada pesan masuk baru" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-white text-sm font-medium">{item.label}</p>
                <p className="text-gray-600 text-xs">{item.desc}</p>
              </div>
              <button onClick={() => setSettings((p) => ({ ...p, [item.key]: !p[item.key] }))}
                className={`w-12 h-7 rounded-full transition-colors relative ${settings[item.key] ? "bg-blue-600" : "bg-gray-700"}`}>
                <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-all ${settings[item.key] ? "left-6" : "left-1"}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button onClick={handleSave} className={`w-full font-bold py-3 rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2 ${saved ? "bg-green-600 text-white" : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20"}`}>
        {saved ? "✓ Tersimpan!" : <><Save size={18} /> Simpan Pengaturan</>}
      </button>
    </div>
  );
}
