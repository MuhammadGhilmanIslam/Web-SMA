import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Music, CalendarDays, Trophy, TrendingUp, Users, GraduationCap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Akademik" };

const subPages = [
  { title: "Kurikulum", desc: "Kurikulum Merdeka, mata pelajaran, dan struktur kurikulum per jenjang kelas.", href: "/akademik/kurikulum", icon: BookOpen, color: "from-blue-600 to-cyan-500" },
  { title: "Ekstrakurikuler", desc: "10+ kegiatan ekskul yang mendukung minat dan bakat siswa.", href: "/akademik/ekstrakurikuler", icon: Music, color: "from-purple-600 to-violet-500" },
  { title: "Jadwal Pelajaran", desc: "Jadwal lengkap per kelas dan rombel, siap download dan cetak.", href: "/akademik/jadwal", icon: CalendarDays, color: "from-emerald-600 to-teal-500" },
];

const stats = [
  { label: "Rata-rata Nilai UN", value: "85.6", icon: TrendingUp },
  { label: "Tingkat Kelulusan", value: "100%", icon: GraduationCap },
  { label: "Siswa Berprestasi", value: "120+", icon: Trophy },
  { label: "Tenaga Pengajar", value: "45", icon: Users },
];

export default function AkademikPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHero title="Akademik" subtitle="Informasi kurikulum, kegiatan ekstrakurikuler, dan jadwal pelajaran SMA Bina Bangsa." breadcrumbs={[{ label: "Akademik" }]} />

      {/* Navigation Cards */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subPages.map((p) => {
              const Icon = p.icon;
              return (
                <Link key={p.href} href={p.href} className="group bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={26} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-primary mb-2">{p.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading text-2xl font-bold text-primary text-center mb-10">Pencapaian Akademik</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                  <Icon className="text-accent mx-auto mb-3" size={28} />
                  <p className="text-3xl font-bold text-primary">{s.value}</p>
                  <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
