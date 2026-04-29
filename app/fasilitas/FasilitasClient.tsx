"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import {
  Monitor, Microscope, BookOpen, Dumbbell,
  Utensils, Wifi, Trophy, Heart, Car, Building,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

interface Facility {
  id: string; name: string; category: string; description: string;
  capacity: number | null; quantity: number; condition: string;
  photos: string[];
}

const categoryLabels: Record<string, string> = {
  ruang_kelas: "Ruang Kelas", laboratorium: "Laboratorium",
  olahraga: "Olahraga", ibadah: "Ibadah", penunjang: "Penunjang",
};

const categoryIcons: Record<string, React.ElementType> = {
  ruang_kelas: Wifi, laboratorium: Microscope,
  olahraga: Dumbbell, ibadah: Trophy, penunjang: Building,
};

/* ── Fallback statis (dipakai jika DB kosong) ──── */
const fallback: Facility[] = [
  { id: "1", name: "Ruang Kelas (AC)", category: "ruang_kelas", description: "30 ruang kelas ber-AC dengan proyektor interaktif, papan tulis digital, dan koneksi WiFi berkecepatan tinggi.", capacity: 32, quantity: 30, condition: "baik", photos: ["/facility-lab.jpg"] },
  { id: "2", name: "Laboratorium IPA", category: "laboratorium", description: "Tiga laboratorium lengkap untuk Fisika, Kimia, dan Biologi. Dilengkapi peralatan standar nasional.", capacity: 40, quantity: 3, condition: "baik", photos: ["/gallery-2.jpg"] },
  { id: "3", name: "Lab Komputer", category: "laboratorium", description: "Dua ruang lab komputer dengan 40 unit PC terbaru per ruangan. Internet fiber optic 100 Mbps.", capacity: 40, quantity: 2, condition: "baik", photos: ["/facility-lab.jpg"] },
  { id: "4", name: "Perpustakaan", category: "penunjang", description: "Perpustakaan modern dengan koleksi 15.000+ buku, area baca nyaman, dan akses jurnal online.", capacity: 100, quantity: 1, condition: "baik", photos: ["/facility-library.jpg"] },
  { id: "5", name: "Aula Serbaguna", category: "penunjang", description: "Aula berkapasitas 500 orang dengan sistem audio profesional dan AC sentral.", capacity: 500, quantity: 1, condition: "baik", photos: ["/gallery-4.jpg"] },
  { id: "6", name: "Lapangan Olahraga", category: "olahraga", description: "Lapangan futsal, basket, voli, dan lintasan lari 200m. Dilengkapi tribun penonton.", capacity: null, quantity: 4, condition: "baik", photos: ["/gallery-3.jpg"] },
  { id: "7", name: "Masjid", category: "ibadah", description: "Masjid sekolah berkapasitas 300 jamaah dengan ruang wudhu terpisah putra-putri.", capacity: 300, quantity: 1, condition: "baik", photos: ["/facility-mosque.jpg"] },
  { id: "8", name: "Ruang UKS", category: "penunjang", description: "Unit Kesehatan Sekolah dengan 4 tempat tidur dan peralatan P3K lengkap.", capacity: 10, quantity: 1, condition: "baik", photos: ["/about.jpg"] },
  { id: "9", name: "Kantin Sehat", category: "penunjang", description: "Kantin bersih dengan 12 stan makanan. Menu bergizi diawasi tim gizi sekolah.", capacity: 200, quantity: 1, condition: "baik", photos: ["/gallery-1.jpg"] },
  { id: "10", name: "Area Parkir", category: "penunjang", description: "Area parkir luas untuk guru, staf, dan siswa. Dilengkapi CCTV 24 jam.", capacity: null, quantity: 1, condition: "baik", photos: ["/hero.jpg"] },
];

export default function FasilitasClient() {
  const [data, setData] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("semua");
  const [lbOpen, setLbOpen] = useState(false);
  const [lbIdx, setLbIdx] = useState(0);

  useEffect(() => {
    setLoading(true);
    const params = activeCategory !== "semua" ? `?category=${activeCategory}` : "";
    fetch(`/api/facilities${params}`)
      .then((r) => r.json())
      .then((d) => {
        const items = d.data || [];
        setData(items.length > 0 ? items : (activeCategory === "semua" ? fallback : fallback.filter(f => f.category === activeCategory)));
      })
      .catch(() => setData(fallback))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const stats = [
    { value: String(data.length), label: "Total Fasilitas", suffix: "" },
    { value: String(data.reduce((s, f) => s + f.quantity, 0)), label: "Total Unit", suffix: "" },
    { value: String(data.filter(f => f.capacity).reduce((s, f) => s + (f.capacity || 0), 0)), label: "Kapasitas Total", suffix: "+" },
    { value: String(new Set(data.map(f => f.category)).size), label: "Kategori", suffix: "" },
  ];

  const allPhotos = data.flatMap((f) => f.photos.map((p) => ({ src: p, alt: f.name })));

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <PageHero title="Fasilitas Sekolah" subtitle="Sarana dan prasarana modern yang menunjang kegiatan belajar mengajar dan pengembangan diri siswa." breadcrumbs={[{ label: "Fasilitas" }]} />

      {/* Stats Strip */}
      <section className="bg-primary py-10 -mt-1">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <div className="text-3xl md:text-4xl font-heading font-bold text-accent">{s.value}<span className="text-lg">{s.suffix}</span></div>
                <p className="text-gray-300 text-sm mt-1 uppercase tracking-wider font-medium">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[{ value: "semua", label: "Semua" }, ...Object.entries(categoryLabels).map(([v, l]) => ({ value: v, label: l }))].map((c) => (
              <button key={c.value} onClick={() => setActiveCategory(c.value)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === c.value ? "bg-primary text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"}`}>{c.label}</button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(4)].map((_, i) => <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.map((fac, i) => {
                const Icon = categoryIcons[fac.category] || Building;
                const photoIdx = allPhotos.findIndex((p) => p.src === fac.photos[0]);
                return (
                  <motion.div key={fac.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.05 }} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row">
                    <div className="relative w-full sm:w-56 h-48 sm:h-auto shrink-0 cursor-pointer overflow-hidden" onClick={() => { setLbIdx(photoIdx >= 0 ? photoIdx : 0); setLbOpen(true); }}>
                      <Image src={fac.photos[0] || "/hero.jpg"} alt={fac.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-300 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center"><Icon className="text-accent" size={20} /></div>
                        <h3 className="font-heading font-bold text-primary text-lg group-hover:text-accent transition-colors">{fac.name}</h3>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{fac.description}</p>
                      <div className="flex gap-4 mt-3 text-xs text-gray-400">
                        {fac.quantity > 1 && <span>{fac.quantity} unit</span>}
                        {fac.capacity && <span>Kapasitas {fac.capacity}</span>}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Lightbox open={lbOpen} close={() => setLbOpen(false)} index={lbIdx} slides={allPhotos} />
      <Footer />
    </main>
  );
}
