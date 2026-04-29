"use client";

import { useEffect, useState } from "react";
import { Mail, MailOpen, Trash2, Clock, X } from "lucide-react";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

interface Message {
  id: string; name: string; email: string; phone: string | null;
  subject: string; message: string; isRead: boolean; createdAt: string;
}

export default function AdminPesanPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Message | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetch("/api/admin/messages")
      .then((r) => r.json())
      .then((d) => setMessages(d.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const openMessage = async (msg: Message) => {
    setSelected(msg);
    if (!msg.isRead) {
      await fetch(`/api/admin/messages/${msg.id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: true }),
      });
      setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, isRead: true } : m));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch(`/api/admin/messages/${deleteTarget.id}`, { method: "DELETE" });
      setMessages((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
    } catch { alert("Gagal menghapus."); }
    finally { setDeleting(false); }
  };

  const unread = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl font-bold text-white">Pesan Masuk</h2><p className="text-gray-500 text-sm">{messages.length} pesan • {unread} belum dibaca</p></div>

      {loading ? <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-20 animate-pulse" />)}</div>
      : messages.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center"><Mail size={48} className="text-gray-700 mx-auto mb-4" /><p className="text-gray-500">Belum ada pesan masuk</p></div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden divide-y divide-gray-800/50">
          {messages.map((msg) => (
            <div key={msg.id} onClick={() => openMessage(msg)} className={`flex items-start gap-4 px-6 py-4 cursor-pointer hover:bg-gray-800/40 transition-colors ${!msg.isRead ? "bg-blue-500/5" : ""}`}>
              <div className={`mt-1 shrink-0 ${msg.isRead ? "text-gray-700" : "text-blue-400"}`}>{msg.isRead ? <MailOpen size={18} /> : <Mail size={18} />}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1"><span className={`text-sm font-semibold truncate ${msg.isRead ? "text-gray-400" : "text-white"}`}>{msg.name}</span>{!msg.isRead && <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />}</div>
                <p className={`text-sm truncate mb-1 ${msg.isRead ? "text-gray-600" : "text-gray-300"}`}>{msg.subject}</p>
                <div className="flex items-center gap-2 text-xs text-gray-600"><Clock size={12} />{new Date(msg.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(msg); }} className="p-2 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 shrink-0"><Trash2 size={15} /></button>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-gray-600 hover:text-gray-400"><X size={18} /></button>
            <h3 className="text-white font-bold text-lg mb-1">{selected.subject}</h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-6"><span>{selected.name}</span>•<span>{selected.email}</span>{selected.phone && <><span>•</span><span>{selected.phone}</span></>}</div>
            <div className="bg-gray-800/50 rounded-xl p-4 text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</div>
            <div className="text-xs text-gray-600 mt-4">{new Date(selected.createdAt).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}</div>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteTarget} title="Hapus Pesan?" message={`Pesan dari "${deleteTarget?.name}" akan dihapus permanen.`} isLoading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
