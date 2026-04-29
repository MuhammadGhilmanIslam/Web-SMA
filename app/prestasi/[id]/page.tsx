"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Trophy, Medal, Award, Calendar, Users, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Achievement {
  id: string; title: string; category: string; level: string; rank: string;
  studentNames: string[]; year: number; month: number; photo: string | null; description: string | null;
}

const levelColors: Record<string, string> = {
  Kecamatan: "bg-green-50 text-green-700", "Kota/Kabupaten": "bg-sky-50 text-sky-700",
  Provinsi: "bg-blue-50 text-blue-700", Nasional: "bg-amber-50 text-amber-700", Internasional: "bg-purple-50 text-purple-700",
};
const rankIcons: Record<string, React.ElementType> = { "Juara 1": Trophy, "Juara 2": Medal, "Juara 3": Award };
const months = ["", "Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const fallback: Achievement = { id: "1", title: "Olimpiade Sains Nasional — Fisika", category: "Akademik", level: "Nasional", rank: "Juara 2", studentNames: ["Ahmad Fauzan"], year: 2025, month: 9, photo: "/news-1.jpg", description: "SMA Bina Bangsa kembali mengukir prestasi membanggakan di ajang Olimpiade Sains Nasional (OSN) 2025 bidang Fisika. Ahmad Fauzan, siswa kelas XI IPA-1, berhasil meraih medali perak setelah melalui serangkaian seleksi ketat dari tingkat kabupaten, provinsi, hingga nasional.\n\nPerjalanan panjang dimulai dari seleksi internal sekolah pada bulan Maret, dilanjutkan dengan bimbingan intensif oleh guru pembimbing dan dosen fisika dari universitas mitra.\n\nKeberhasilan ini menjadi bukti komitmen SMA Bina Bangsa dalam mencetak generasi berprestasi di bidang sains dan teknologi." };

export default function DetailPrestasiPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<Achievement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/achievements/${id}`)
      .then((r) => r.json())
      .then((d) => setData(d.data || fallback))
      .catch(() => setData(fallback))
      .finally(() => setLoading(false));
  }, [id]);

  const shareWA = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${data?.title} — ${data?.rank} tingkat ${data?.level}\n${window.location.href}`)}`, "_blank");
  const shareFB = () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank");
  const copyLink = () => { navigator.clipboard.writeText(window.location.href); alert("Link berhasil disalin!"); };

  if (loading) return (
    <main className="min-h-screen bg-gray-50"><Navbar /><div className="pt-28 container mx-auto px-4 animate-pulse"><div className="h-8 w-64 bg-gray-200 rounded-xl mb-6" /><div className="h-80 bg-gray-200 rounded-2xl mb-6" /><div className="h-40 bg-gray-200 rounded-2xl" /></div></main>
  );

  if (!data) return null;
  const Icon = rankIcons[data.rank] || Award;

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          {/* Back */}
          <Link href="/prestasi" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary mb-6 transition-colors">
            <ArrowLeft size={16} /> Kembali ke Prestasi
          </Link>

          {/* Photo */}
          <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden mb-8 shadow-xl">
            <Image src={data.photo || "/news-1.jpg"} alt={data.title} fill className="object-cover" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 flex gap-3">
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${levelColors[data.level] || "bg-gray-100 text-gray-700"}`}>{data.level}</span>
              <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white/90 text-primary flex items-center gap-1"><Icon size={14} className="text-[#C9A84C]" /> {data.rank}</span>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <span className="text-xs font-semibold text-gray-400 uppercase">{data.category}</span>
            <h1 className="font-heading text-3xl font-bold text-primary mt-2 mb-4">{data.title}</h1>

            <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><Calendar size={14} className="text-accent" /> {months[data.month]} {data.year}</span>
              <span className="flex items-center gap-1.5"><Users size={14} className="text-accent" /> {data.studentNames.join(", ")}</span>
            </div>

            {/* Students */}
            <div className="bg-gray-50 rounded-xl p-5 mb-6">
              <h3 className="font-semibold text-primary text-sm mb-3">Peserta / Tim</h3>
              <div className="flex flex-wrap gap-2">
                {data.studentNames.map((name) => (
                  <span key={name} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 font-medium">{name}</span>
                ))}
              </div>
            </div>

            {/* Description */}
            {data.description && (
              <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed whitespace-pre-line mb-8">
                {data.description}
              </div>
            )}

            {/* Share */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2"><Share2 size={14} /> Bagikan</h3>
              <div className="flex gap-3">
                <button onClick={shareWA} className="px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 transition-colors">WhatsApp</button>
                <button onClick={shareFB} className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors">Facebook</button>
                <button onClick={copyLink} className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-300 transition-colors">Salin Link</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
