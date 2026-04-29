"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Trophy, Clock, User, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

interface Ekskul { id: string; name: string; category: string; schedule: string; description: string; coachName: string; photo: string | null; achievements: string | null; }

const categories = ["Semua", "Olahraga", "Seni", "Akademik", "Keagamaan", "Teknologi"];
const catColors: Record<string, string> = { Olahraga: "bg-green-50 text-green-700", Seni: "bg-pink-50 text-pink-700", Akademik: "bg-blue-50 text-blue-700", Keagamaan: "bg-amber-50 text-amber-700", Teknologi: "bg-cyan-50 text-cyan-700" };

const fallbackData: Ekskul[] = [
  { id: "1", name: "Pramuka", category: "Keagamaan", schedule: "Jumat, 14:00 - 16:00", description: "Gerakan Pramuka melatih kepemimpinan, kemandirian, dan cinta alam. Kegiatan meliputi kemah, hiking, sandi, dan bakti sosial.", coachName: "Agus Riyanto, S.Pd.", photo: "/gallery-1.jpg", achievements: "Juara 1 Jambore Tingkat Kabupaten 2025" },
  { id: "2", name: "OSIS", category: "Akademik", schedule: "Rabu, 15:00 - 17:00", description: "Organisasi Siswa Intra Sekolah sebagai wadah pengembangan kepemimpinan dan manajemen organisasi.", coachName: "Rina Wulandari, S.Pd.", photo: "/gallery-2.jpg", achievements: null },
  { id: "3", name: "PMR", category: "Keagamaan", schedule: "Sabtu, 08:00 - 10:00", description: "Palang Merah Remaja mengajarkan pertolongan pertama, donor darah, dan kepedulian sosial.", coachName: "Dewi Lestari, S.Pd.", photo: "/gallery-3.jpg", achievements: "Juara 2 Lomba PMR Provinsi 2024" },
  { id: "4", name: "Basket", category: "Olahraga", schedule: "Selasa & Kamis, 15:30 - 17:30", description: "Tim basket sekolah berlatih rutin untuk mengikuti kompetisi antar-SMA tingkat kota dan provinsi.", coachName: "Coach Dani", photo: "/news-3.jpg", achievements: "Semi-final DBL 2025" },
  { id: "5", name: "Voli", category: "Olahraga", schedule: "Senin & Rabu, 15:30 - 17:00", description: "Ekstrakurikuler bola voli putra dan putri untuk kompetisi dan kebugaran.", coachName: "Coach Rudi", photo: "/gallery-4.jpg", achievements: "Juara 3 Bupati Cup 2025" },
  { id: "6", name: "Paduan Suara", category: "Seni", schedule: "Rabu, 14:00 - 16:00", description: "Paduan suara sekolah tampil di berbagai acara sekolah dan lomba tingkat kota.", coachName: "Ibu Ratna, S.Sn.", photo: "/gallery-5.jpg", achievements: "Juara 1 Festival Paduan Suara Kota 2025" },
  { id: "7", name: "Rohis", category: "Keagamaan", schedule: "Jumat, 11:30 - 13:00", description: "Rohani Islam melaksanakan kajian rutin, mentoring, dan kegiatan sosial keagamaan.", coachName: "Hj. Nur Hidayah, M.Pd.", photo: "/about.jpg", achievements: null },
  { id: "8", name: "English Club", category: "Akademik", schedule: "Kamis, 14:00 - 15:30", description: "Klub bahasa Inggris untuk meningkatkan kemampuan speaking, debat, dan public speaking.", coachName: "Mr. Budi, M.A.", photo: "/gallery-6.jpg", achievements: "Best Speaker NSDC Regional 2025" },
  { id: "9", name: "KIR", category: "Akademik", schedule: "Sabtu, 09:00 - 11:00", description: "Karya Ilmiah Remaja membimbing siswa menulis karya ilmiah dan mengikuti LKIR tingkat nasional.", coachName: "Eko Prasetyo, M.Pd.", photo: "/news-1.jpg", achievements: "Finalis LKIR Nasional 2024" },
  { id: "10", name: "Seni Tari", category: "Seni", schedule: "Selasa, 14:00 - 16:00", description: "Latihan tari tradisional dan modern untuk pentas seni dan lomba tari daerah.", coachName: "Ibu Sari, S.Sn.", photo: "/news-2.jpg", achievements: "Juara 2 FLS2N Tingkat Provinsi" },
];

export default function EkstrakurikulerPage() {
  const [filter, setFilter] = useState("Semua");
  const [data, setData] = useState<Ekskul[]>(fallbackData);
  const [detail, setDetail] = useState<Ekskul | null>(null);

  useEffect(() => {
    const params = filter !== "Semua" ? `?category=${filter}` : "";
    fetch(`/api/extracurricular${params}`)
      .then((r) => r.json())
      .then((d) => { if (d.data?.length > 0) setData(d.data); else setData(filter === "Semua" ? fallbackData : fallbackData.filter((e) => e.category === filter)); })
      .catch(() => setData(fallbackData));
  }, [filter]);

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHero title="Ekstrakurikuler" subtitle="Kegiatan pengembangan minat dan bakat siswa SMA Bina Bangsa." breadcrumbs={[{ label: "Akademik", href: "/akademik" }, { label: "Ekstrakurikuler" }]} />

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filter */}
          <div className="flex gap-2 flex-wrap mb-10">
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${filter === c ? "bg-primary text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"}`}>{c}</button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((e, i) => (
              <motion.div key={e.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => setDetail(e)} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <Image src={e.photo || "/gallery-1.jpg"} alt={e.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                  <div className="absolute top-3 left-3"><span className={`text-xs font-bold px-3 py-1 rounded-full ${catColors[e.category] || "bg-gray-100 text-gray-700"}`}>{e.category}</span></div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-primary text-lg mb-2">{e.name}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-3">{e.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={12} /> {e.schedule}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {e.coachName}</span>
                  </div>
                  {e.achievements && <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-600 font-semibold"><Trophy size={12} /> {e.achievements.split("\n")[0]}</div>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {detail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDetail(null)} />
          <div className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden max-h-[85vh] overflow-y-auto">
            <button onClick={() => setDetail(null)} className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-600 hover:text-gray-900"><X size={18} /></button>
            <div className="relative h-56"><Image src={detail.photo || "/gallery-1.jpg"} alt={detail.name} fill className="object-cover" unoptimized /></div>
            <div className="p-6">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${catColors[detail.category] || "bg-gray-100"}`}>{detail.category}</span>
              <h3 className="font-heading text-2xl font-bold text-primary mt-3 mb-2">{detail.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{detail.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-500"><Clock size={14} className="text-primary" /> {detail.schedule}</div>
                <div className="flex items-center gap-2 text-gray-500"><User size={14} className="text-primary" /> Pembina: {detail.coachName}</div>
                {detail.achievements && <div className="flex items-start gap-2 text-amber-700 font-medium"><Trophy size={14} className="mt-0.5" /> {detail.achievements}</div>}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
