"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Mail, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

/* ── Data ─────────────────────────────────────────── */
type StaffType = "guru" | "staf";

interface Staff {
  id: number;
  name: string;
  type: StaffType;
  role: string;
  subject?: string;
  email: string;
  photo: string;
  initials: string;
  color: string;
}

const staffData: Staff[] = [
  { id: 1, name: "Dr. H. Ahmad Fauzi, M.Pd.", type: "guru", role: "Kepala Sekolah", subject: "Manajemen Pendidikan", email: "ahmad.fauzi@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=60", initials: "AF", color: "from-accent to-yellow-500" },
  { id: 2, name: "Siti Aminah, S.Pd.", type: "guru", role: "Guru Senior", subject: "Matematika", email: "siti.aminah@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=49", initials: "SA", color: "from-blue-500 to-cyan-400" },
  { id: 3, name: "Eko Prasetyo, M.Pd.", type: "guru", role: "Wakasek Kurikulum", subject: "Fisika", email: "eko.prasetyo@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=53", initials: "EP", color: "from-emerald-500 to-teal-400" },
  { id: 4, name: "Dewi Lestari, S.Pd.", type: "guru", role: "Wali Kelas XII-A", subject: "Bahasa Indonesia", email: "dewi.lestari@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=47", initials: "DL", color: "from-purple-500 to-violet-400" },
  { id: 5, name: "Agus Riyanto, S.Pd.", type: "guru", role: "Koordinator BK", subject: "Bimbingan Konseling", email: "agus.riyanto@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=52", initials: "AR", color: "from-orange-500 to-amber-400" },
  { id: 6, name: "Rina Wulandari, S.Pd.", type: "guru", role: "Wali Kelas XI-B", subject: "Sosiologi", email: "rina.wulandari@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=44", initials: "RW", color: "from-pink-500 to-rose-400" },
  { id: 7, name: "Fajar Nugroho, S.Kom.", type: "guru", role: "Koordinator IT", subject: "Informatika", email: "fajar.nugroho@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=57", initials: "FN", color: "from-indigo-500 to-blue-400" },
  { id: 8, name: "Hj. Nur Hidayah, M.Pd.", type: "guru", role: "Wakasek Kesiswaan", subject: "Pendidikan Agama Islam", email: "nur.hidayah@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=48", initials: "NH", color: "from-teal-500 to-green-400" },
  { id: 9, name: "Ahmad Soleh", type: "staf", role: "Kepala Tata Usaha", email: "ahmad.soleh@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=59", initials: "AS", color: "from-gray-500 to-slate-400" },
  { id: 10, name: "Yanti Permata, A.Md.", type: "staf", role: "Staf Administrasi", email: "yanti.permata@smabb.sch.id", photo: "https://i.pravatar.cc/300?img=45", initials: "YP", color: "from-rose-500 to-pink-400" },
];

const tabs = [
  { key: "semua", label: "Semua" },
  { key: "guru", label: "Guru" },
  { key: "staf", label: "Tenaga Kependidikan" },
] as const;

/* ── Skeleton ─────────────────────────────────────── */
function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      <div className="h-56 bg-gray-200" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
      </div>
    </div>
  );
}

/* ── Main Component ──────────────────────────────── */
export default function GuruStafClient() {
  const [activeTab, setActiveTab] = useState<string>("semua");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const filtered = useMemo(() => {
    return staffData.filter((s) => {
      const matchTab = activeTab === "semua" || s.type === activeTab;
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        (s.subject?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
        s.role.toLowerCase().includes(search.toLowerCase());
      return matchTab && matchSearch;
    });
  }, [activeTab, search]);

  const handleTabChange = (key: string) => {
    setIsLoading(true);
    setActiveTab(key);
    setTimeout(() => setIsLoading(false), 400);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <PageHero
        title="Guru & Staf"
        subtitle="Kenali tenaga pendidik dan kependidikan profesional yang mendukung proses pembelajaran di SMA Bina Bangsa."
        breadcrumbs={[{ label: "Guru & Staf" }]}
      />

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          {/* ── Controls ─────────────────────────── */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
            {/* Tabs */}
            <div className="flex gap-2 flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => handleTabChange(tab.key)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.key
                      ? "bg-primary text-white shadow-lg"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Cari nama guru atau staf..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* ── Grid ─────────────────────────────── */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">Tidak ada data yang ditemukan.</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((person) => (
                  <motion.div
                    key={person.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Photo */}
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={person.photo}
                        alt={person.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className={`text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full text-white ${
                          person.type === "guru" ? "bg-accent/90" : "bg-primary/80"
                        }`}>
                          {person.type === "guru" ? "Guru" : "Staf"}
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-5">
                      <h3 className="font-heading font-bold text-primary text-lg leading-tight mb-1 group-hover:text-accent transition-colors">
                        {person.name}
                      </h3>
                      <p className="text-accent text-sm font-semibold mb-3">{person.role}</p>

                      {person.subject && (
                        <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                          <BookOpen size={14} className="text-gray-400" />
                          <span>{person.subject}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Mail size={14} className="text-gray-400" />
                        <span className="truncate">{person.email}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Count */}
          <p className="text-center text-gray-400 text-sm mt-8">
            Menampilkan {filtered.length} dari {staffData.length} data
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
