"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Monitor, BookOpen, Trophy, Utensils,
  Dumbbell, Microscope, Music, Wifi,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

/* ── Timeline Data ───────────────────────────────── */
const timeline = [
  { year: "1995", title: "Berdirinya SMA Bina Bangsa", desc: "Didirikan oleh Yayasan Bina Bangsa dengan 3 ruang kelas dan 45 siswa angkatan pertama." },
  { year: "2000", title: "Akreditasi Pertama", desc: "Meraih akreditasi B dari BAN-SM dan membuka jurusan IPA dan IPS." },
  { year: "2005", title: "Perluasan Kampus", desc: "Pembangunan gedung baru 3 lantai, laboratorium IPA, dan perpustakaan modern." },
  { year: "2010", title: "Prestasi Nasional", desc: "Siswa meraih medali emas pertama di Olimpiade Sains Nasional bidang Fisika." },
  { year: "2015", title: "Akreditasi A", desc: "Berhasil meraih akreditasi A dan menjadi sekolah rujukan di tingkat kabupaten." },
  { year: "2020", title: "Era Digital", desc: "Implementasi smart classroom, e-learning, dan program kelas IT unggulan." },
  { year: "2024", title: "Sekolah Penggerak", desc: "Terpilih sebagai Sekolah Penggerak dan menerapkan Kurikulum Merdeka secara penuh." },
];

/* ── Identity Data ───────────────────────────────── */
const identitas = [
  { label: "Nama Sekolah", value: "SMA Bina Bangsa" },
  { label: "NPSN", value: "20312345" },
  { label: "NSS", value: "301030812345" },
  { label: "Status", value: "Swasta" },
  { label: "Akreditasi", value: "A (Unggul)" },
  { label: "Kepala Sekolah", value: "Dr. H. Ahmad Fauzi, M.Pd." },
  { label: "Alamat", value: "Jl. Pendidikan No. 123, Kota Pelajar" },
  { label: "Telepon", value: "(021) 1234-5678" },
  { label: "Email", value: "info@smabinabangsa.sch.id" },
  { label: "Kurikulum", value: "Kurikulum Merdeka" },
];

/* ── Facilities Data ─────────────────────────────── */
const facilities = [
  { icon: Monitor, name: "Lab Komputer", desc: "40 unit PC terbaru dengan koneksi internet fiber optic.", image: "/facility-lab.jpg" },
  { icon: Microscope, name: "Lab IPA", desc: "Laboratorium Fisika, Kimia, dan Biologi dengan peralatan standar nasional.", image: "/gallery-2.jpg" },
  { icon: BookOpen, name: "Perpustakaan", desc: "Koleksi 15.000+ buku, area baca nyaman, dan katalog digital.", image: "/facility-library.jpg" },
  { icon: Dumbbell, name: "Lapangan Olahraga", desc: "Lapangan futsal, basket, dan voli berstandar kompetisi.", image: "/gallery-3.jpg" },
  { icon: Utensils, name: "Kantin Sehat", desc: "Kantin bersih dan sehat dengan menu bergizi yang diawasi tim gizi.", image: "/gallery-4.jpg" },
  { icon: Music, name: "Ruang Seni & Musik", desc: "Studio musik lengkap dan ruang seni dengan perlengkapan lukis.", image: "/gallery-1.jpg" },
  { icon: Wifi, name: "Smart Classroom", desc: "Ruang kelas ber-AC dengan proyektor interaktif dan WiFi.", image: "/facility-lab.jpg" },
  { icon: Trophy, name: "Masjid", desc: "Masjid sekolah yang luas untuk ibadah dan kegiatan keagamaan.", image: "/facility-mosque.jpg" },
];

export default function ProfilPageClient() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <PageHero
        title="Profil Sekolah"
        subtitle="Mengenal lebih dekat SMA Bina Bangsa, perjalanan, identitas, dan fasilitas yang kami miliki."
        breadcrumbs={[{ label: "Profil" }]}
      />

      {/* ══════════ SEJARAH — Timeline ══════════ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Sejarah</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Perjalanan Kami</h2>
            <p className="text-gray-600">Jejak langkah SMA Bina Bangsa dari tahun ke tahun dalam membangun pendidikan berkualitas.</p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative flex items-start mb-12 last:mb-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-white shadow-md -translate-x-1/2 z-10 mt-1.5" />

                {/* Content Card */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                  <span className="inline-block bg-accent/10 text-accent font-bold text-sm px-3 py-1 rounded-full mb-2">{item.year}</span>
                  <h3 className="font-heading text-lg font-bold text-primary mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ IDENTITAS SEKOLAH ══════════ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Identitas</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Data Sekolah</h2>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <tbody>
                {identitas.map((row, i) => (
                  <tr key={i} className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                    <td className="px-6 py-4 text-sm font-semibold text-primary whitespace-nowrap w-1/3 border-r border-gray-100">{row.label}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ══════════ FASILITAS ══════════ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Sarana & Prasarana</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Fasilitas Sekolah</h2>
            <p className="text-gray-600">Kami menyediakan fasilitas modern dan lengkap untuk menunjang proses belajar mengajar yang optimal.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac, i) => {
              const Icon = fac.icon;
              return (
                <motion.div
                  key={fac.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image src={fac.image} alt={fac.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 w-10 h-10 rounded-lg bg-accent flex items-center justify-center shadow-lg">
                      <Icon className="text-white" size={20} />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-primary mb-1">{fac.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{fac.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
