"use client";

import { useEffect, useState } from "react";
import { Megaphone, Pin, Clock, AlertTriangle } from "lucide-react";

interface Announcement {
  id: string; title: string; content: string; target: string;
  isPinned: boolean; createdAt: string; expiresAt: string | null;
}

const targetLabels: Record<string, string> = {
  all: "Semua", students: "Siswa", parents: "Orang Tua",
  teachers: "Guru", class: "Kelas Tertentu",
};

export default function PengumumanPage() {
  const [data, setData] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Announcement | null>(null);

  useEffect(() => {
    fetch("/api/portal/announcements")
      .then((r) => r.json())
      .then((d) => setData(d.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Pengumuman</h2>
        <p className="text-gray-500 text-sm">{data.length} pengumuman aktif</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-500 text-sm">Belum ada pengumuman saat ini.</div>
      ) : (
        <div className="space-y-3">
          {data.map((a) => (
            <div key={a.id} onClick={() => setSelected(a)} className={`bg-white rounded-2xl border shadow-sm p-5 cursor-pointer hover:shadow-md transition-all ${a.isPinned ? "border-amber-200 bg-amber-50/30" : "border-gray-100"}`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${a.isPinned ? "bg-amber-100" : "bg-blue-50"}`}>
                  {a.isPinned ? <Pin size={18} className="text-amber-600" /> : <Megaphone size={18} className="text-[#1B3A6B]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-800 text-sm truncate">{a.title}</h3>
                    {a.isPinned && <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 bg-red-50 text-red-500 rounded-full border border-red-100">PENTING</span>}
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-1 mb-2">{a.content}</p>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={10} />{new Date(a.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">{targetLabels[a.target] || a.target}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${selected.isPinned ? "bg-amber-100" : "bg-blue-50"}`}>
              {selected.isPinned ? <Pin size={22} className="text-amber-600" /> : <Megaphone size={22} className="text-[#1B3A6B]" />}
            </div>
            {selected.isPinned && <span className="text-[10px] font-bold px-2 py-0.5 bg-red-50 text-red-500 rounded-full border border-red-100">PENTING</span>}
            <h2 className="text-xl font-bold text-gray-800 mt-2 mb-2">{selected.title}</h2>
            <div className="flex gap-3 text-xs text-gray-400 mb-4">
              <span>{new Date(selected.createdAt).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
              <span className="bg-gray-100 px-2 py-0.5 rounded-full">{targetLabels[selected.target]}</span>
            </div>
            <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{selected.content}</div>
            <button onClick={() => setSelected(null)} className="mt-6 w-full bg-[#1B3A6B] text-white font-semibold py-2.5 rounded-xl hover:bg-[#1B3A6B]/90 transition-colors">Tutup</button>
          </div>
        </div>
      )}
    </div>
  );
}
