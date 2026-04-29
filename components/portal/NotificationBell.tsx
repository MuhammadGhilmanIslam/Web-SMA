"use client";

import { useEffect, useState, useRef } from "react";
import { Bell, Check, CheckCheck, Megaphone, CreditCard, BookOpen, ClipboardCheck } from "lucide-react";
import { useSession } from "next-auth/react";

interface Notif {
  id: string; title: string; message: string;
  type: string; isRead: boolean; link: string | null; createdAt: string;
}

const typeIcons: Record<string, React.ElementType> = {
  announcement: Megaphone, billing: CreditCard,
  grade: BookOpen, attendance: ClipboardCheck,
};

const typeColors: Record<string, string> = {
  announcement: "bg-blue-500/10 text-blue-500",
  billing: "bg-amber-500/10 text-amber-500",
  grade: "bg-emerald-500/10 text-emerald-500",
  attendance: "bg-purple-500/10 text-purple-500",
};

export default function NotificationBell() {
  const { data: session } = useSession();
  const userId = (session?.user as { id?: string })?.id;
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState<Notif[]>([]);
  const [unread, setUnread] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // Fetch notifications
  const fetchNotifs = () => {
    if (!userId) return;
    fetch(`/api/notifications?userId=${userId}`)
      .then((r) => r.json())
      .then((d) => { setNotifs(d.data || []); setUnread(d.unreadCount || 0); })
      .catch(() => {});
  };

  useEffect(() => { fetchNotifs(); }, [userId]);

  // SSE for real-time updates
  useEffect(() => {
    if (!userId) return;
    const es = new EventSource(`/api/notifications/stream?userId=${userId}`);
    es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        if (data.unreadCount !== undefined) setUnread(data.unreadCount);
        if (data.latest) {
          setNotifs((prev) => {
            const ids = new Set(prev.map((n) => n.id));
            const newOnes = data.latest.filter((n: Notif) => !ids.has(n.id));
            return [...newOnes, ...prev].slice(0, 30);
          });
        }
      } catch {}
    };
    return () => es.close();
  }, [userId]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const markRead = async (id: string) => {
    await fetch(`/api/notifications/${id}/read`, { method: "PUT" });
    setNotifs((p) => p.map((n) => n.id === id ? { ...n, isRead: true } : n));
    setUnread((p) => Math.max(0, p - 1));
  };

  const markAllRead = async () => {
    if (!userId) return;
    await fetch(`/api/notifications/read-all?userId=${userId}`, { method: "PUT" });
    setNotifs((p) => p.map((n) => ({ ...n, isRead: true })));
    setUnread(0);
  };

  const handleClick = (n: Notif) => {
    if (!n.isRead) markRead(n.id);
    if (n.link) window.location.href = n.link;
  };

  const timeAgo = (d: string) => {
    const diff = Date.now() - new Date(d).getTime();
    const m = Math.floor(diff / 60000);
    if (m < 1) return "Baru saja";
    if (m < 60) return `${m} mnt lalu`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} jam lalu`;
    return `${Math.floor(h / 24)} hari lalu`;
  };

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
        <Bell size={20} className="text-gray-600" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1 animate-pulse">{unread > 9 ? "9+" : unread}</span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-800 text-sm">Notifikasi</h3>
            {unread > 0 && (
              <button onClick={markAllRead} className="text-xs text-blue-500 hover:text-blue-700 font-semibold flex items-center gap-1"><CheckCheck size={14} /> Tandai semua dibaca</button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
            {notifs.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-sm">Tidak ada notifikasi.</div>
            ) : (
              notifs.map((n) => {
                const Icon = typeIcons[n.type] || Bell;
                const color = typeColors[n.type] || "bg-gray-100 text-gray-500";
                return (
                  <div key={n.id} onClick={() => handleClick(n)} className={`px-4 py-3 flex gap-3 cursor-pointer hover:bg-gray-50 transition-colors ${!n.isRead ? "bg-blue-50/50" : ""}`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${color}`}><Icon size={16} /></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className={`text-sm truncate ${!n.isRead ? "font-bold text-gray-800" : "text-gray-600"}`}>{n.title}</p>
                        {!n.isRead && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />}
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">{n.message}</p>
                      <p className="text-[10px] text-gray-300 mt-1">{timeAgo(n.createdAt)}</p>
                    </div>
                    {!n.isRead && (
                      <button onClick={(e) => { e.stopPropagation(); markRead(n.id); }} className="p-1.5 rounded-lg text-gray-400 hover:text-green-500 hover:bg-green-50 shrink-0 self-center" title="Tandai dibaca"><Check size={14} /></button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
