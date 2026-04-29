"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Clock, BookOpen, Percent, CreditCard, Megaphone, CalendarDays } from "lucide-react";

interface ScheduleItem { subjectName: string; teacherName: string; startTime: string; endTime: string; }
interface AnnouncementItem { id: string; title: string; content: string; isPinned: boolean; createdAt: string; }
interface Stats { attendancePercent: number; avgGrade: number; unpaidBills: number; announcementCount: number; }
interface StudentData { name: string; photo: string | null; class: { name: string; gradeLevel: string; homeroomTeacherId: string }; }

// Fallback data
const fallbackSchedule: ScheduleItem[] = [
  { subjectName: "Matematika", teacherName: "Bu Siti", startTime: "07:00", endTime: "08:30" },
  { subjectName: "Fisika", teacherName: "Pak Eko", startTime: "08:30", endTime: "10:00" },
  { subjectName: "B. Indonesia", teacherName: "Bu Dewi", startTime: "10:15", endTime: "11:45" },
  { subjectName: "B. Inggris", teacherName: "Pak Budi", startTime: "12:30", endTime: "14:00" },
];
const fallbackAnnouncements: AnnouncementItem[] = [
  { id: "1", title: "Jadwal UTS Semester Genap 2025", content: "UTS akan dilaksanakan pada tanggal 10-15 Maret 2025. Siswa diharap mempersiapkan diri.", isPinned: true, createdAt: new Date().toISOString() },
  { id: "2", title: "Pembayaran SPP Bulan April", content: "Batas pembayaran SPP bulan April adalah tanggal 10 April 2025.", isPinned: false, createdAt: new Date().toISOString() },
  { id: "3", title: "Kegiatan Class Meeting", content: "Class meeting akan diadakan 17-19 April 2025 setelah UAS.", isPinned: false, createdAt: new Date().toISOString() },
];

export default function PortalDashboard() {
  const { data: session } = useSession();
  const [student, setStudent] = useState<StudentData | null>(null);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(fallbackSchedule);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(fallbackAnnouncements);
  const [stats, setStats] = useState<Stats>({ attendancePercent: 92, avgGrade: 82.5, unpaidBills: 1, announcementCount: 3 });

  useEffect(() => {
    const userId = (session?.user as { id?: string })?.id;
    if (!userId) return;
    fetch(`/api/portal/dashboard?userId=${userId}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.student) setStudent(d.student);
        if (d.todaySchedule?.length > 0) setSchedule(d.todaySchedule);
        if (d.announcements?.length > 0) setAnnouncements(d.announcements);
        if (d.stats) setStats(d.stats);
      }).catch(() => {});
  }, [session]);

  const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const today = dayNames[new Date().getDay()];
  const dateStr = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const statCards = [
    { label: "Kehadiran Bulan Ini", value: `${stats.attendancePercent}%`, icon: Percent, color: "from-green-500 to-emerald-600" },
    { label: "Rata-rata Nilai", value: String(stats.avgGrade), icon: BookOpen, color: "from-blue-500 to-cyan-600" },
    { label: "Tagihan Belum Bayar", value: String(stats.unpaidBills), icon: CreditCard, color: "from-amber-500 to-orange-600" },
    { label: "Pengumuman Baru", value: String(stats.announcementCount), icon: Megaphone, color: "from-purple-500 to-violet-600" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-[#1B3A6B] to-blue-700 rounded-2xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-1">Selamat Datang, {student?.name || session?.user?.name || "Siswa"} 👋</h2>
        <p className="text-blue-200/70 text-sm mb-3">{dateStr}</p>
        {student && <div className="flex gap-4 text-sm"><span className="bg-white/10 px-3 py-1 rounded-lg">Kelas {student.class.name}</span><span className="bg-white/10 px-3 py-1 rounded-lg">Semester Genap 2024/2025</span></div>}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}><Icon className="text-white" size={20} /></div>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <h3 className="font-bold text-gray-800 flex items-center gap-2"><CalendarDays size={18} className="text-[#1B3A6B]" /> Jadwal Hari Ini ({today})</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {schedule.length === 0 ? <p className="text-gray-400 text-sm py-8 text-center">Tidak ada jadwal hari ini</p> :
              schedule.map((s, i) => (
                <div key={i} className="px-6 py-3 flex items-center gap-4">
                  <div className="text-center shrink-0"><p className="text-xs font-mono text-gray-400">{s.startTime}</p><p className="text-[10px] text-gray-300">{s.endTime}</p></div>
                  <div className="w-1 h-8 rounded-full bg-[#1B3A6B]/20" />
                  <div><p className="text-sm font-semibold text-gray-700">{s.subjectName}</p><p className="text-xs text-gray-400">{s.teacherName}</p></div>
                </div>
              ))
            }
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <h3 className="font-bold text-gray-800 flex items-center gap-2"><Megaphone size={18} className="text-[#1B3A6B]" /> Pengumuman Terbaru</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {announcements.map((a) => (
              <div key={a.id} className="px-6 py-3">
                <div className="flex items-start gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-gray-700 flex-1">{a.title}</h4>
                  {a.isPinned && <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 bg-red-50 text-red-500 rounded-full">Penting</span>}
                </div>
                <p className="text-xs text-gray-400 line-clamp-1">{a.content}</p>
                <p className="text-[10px] text-gray-300 mt-1"><Clock size={10} className="inline mr-1" />{new Date(a.createdAt).toLocaleDateString("id-ID")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
