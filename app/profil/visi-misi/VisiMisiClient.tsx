"use client";

import { motion } from "framer-motion";
import {
  CheckCircle, Heart, Lightbulb, Users,
  Shield, Globe, Star, BookOpen,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

const misi = [
  "Menyelenggarakan pendidikan yang berkualitas tinggi dengan menerapkan Kurikulum Merdeka secara inovatif dan kontekstual.",
  "Membentuk peserta didik yang beriman, bertakwa, dan berakhlak mulia sesuai nilai-nilai Pancasila.",
  "Mengembangkan potensi akademik dan non-akademik siswa melalui pembinaan intensif dan fasilitas modern.",
  "Menciptakan lingkungan belajar yang kondusif, inklusif, dan berbasis teknologi informasi.",
  "Menjalin kemitraan strategis dengan perguruan tinggi, dunia industri, dan masyarakat untuk pengembangan kompetensi siswa.",
  "Menanamkan jiwa kepemimpinan, kemandirian, dan kepedulian sosial pada setiap peserta didik.",
  "Meningkatkan profesionalisme tenaga pendidik melalui pelatihan berkelanjutan dan kolaborasi akademik.",
];

const tujuan = [
  "Menghasilkan lulusan yang diterima di perguruan tinggi ternama di dalam dan luar negeri.",
  "Meraih prestasi di tingkat nasional dan internasional dalam bidang akademik maupun non-akademik.",
  "Mewujudkan sekolah yang ramah lingkungan dan berbasis teknologi (Green Smart School).",
  "Membentuk alumni yang berkontribusi positif bagi masyarakat dan bangsa.",
];

const values = [
  { icon: Heart, name: "Integritas", desc: "Menjunjung tinggi kejujuran dan etika dalam setiap tindakan.", color: "from-red-500 to-rose-400" },
  { icon: Lightbulb, name: "Inovasi", desc: "Terus berinovasi dalam metode pembelajaran dan pengelolaan sekolah.", color: "from-amber-500 to-yellow-400" },
  { icon: Users, name: "Kolaborasi", desc: "Membangun sinergi antara guru, siswa, orang tua, dan masyarakat.", color: "from-blue-500 to-cyan-400" },
  { icon: Shield, name: "Disiplin", desc: "Menegakkan kedisiplinan sebagai fondasi keberhasilan pendidikan.", color: "from-emerald-500 to-teal-400" },
  { icon: Globe, name: "Wawasan Global", desc: "Membekali siswa dengan perspektif internasional dan kemampuan adaptasi.", color: "from-purple-500 to-violet-400" },
  { icon: Star, name: "Keunggulan", desc: "Mengejar standar tertinggi dalam setiap aspek pendidikan.", color: "from-orange-500 to-amber-400" },
  { icon: BookOpen, name: "Literasi", desc: "Menumbuhkan budaya membaca dan berpikir kritis sejak dini.", color: "from-indigo-500 to-blue-400" },
  { icon: Heart, name: "Kepedulian", desc: "Mengembangkan empati dan kepedulian sosial terhadap sesama.", color: "from-pink-500 to-rose-400" },
];

export default function VisiMisiClient() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <PageHero
        title="Visi & Misi"
        subtitle="Arah dan tujuan SMA Bina Bangsa dalam mencetak generasi unggul dan berkarakter."
        breadcrumbs={[
          { label: "Profil", href: "/profil" },
          { label: "Visi & Misi" },
        ]}
      />

      {/* ══════════ VISI ══════════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, #C9A84C 0%, transparent 50%),
                              radial-gradient(circle at 70% 80%, #1B3A6B 0%, transparent 50%)`,
          }} />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Visi Kami</span>

            <div className="mt-8 mb-6 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-accent/10 font-heading text-[120px] md:text-[180px] font-bold leading-none select-none">&ldquo;</div>
              <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight relative z-10 px-4">
                Menjadi lembaga pendidikan unggulan yang mencetak generasi{" "}
                <span className="text-accent">beriman</span>,{" "}
                <span className="text-accent">berprestasi</span>, dan{" "}
                <span className="text-accent">berwawasan global</span>.
              </h2>
            </div>

            <p className="text-gray-500 text-lg mt-8">— Visi SMA Bina Bangsa —</p>
          </motion.div>
        </div>
      </section>

      {/* ══════════ MISI ══════════ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Misi Kami</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Langkah Menuju Visi</h2>
            <p className="text-gray-600">Tujuh misi utama yang menjadi panduan kami dalam menjalankan pendidikan.</p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-5">
            {misi.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mt-0.5">
                  <CheckCircle className="text-accent" size={20} />
                </div>
                <div>
                  <span className="text-accent font-bold text-sm mr-2">{i + 1}.</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ TUJUAN ══════════ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Tujuan</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Tujuan Sekolah</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {tujuan.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-4 bg-primary/5 rounded-xl p-6 border border-primary/10"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">{i + 1}</div>
                <p className="text-gray-700 leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CORE VALUES ══════════ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Core Values</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Nilai-Nilai Inti</h2>
            <p className="text-gray-600">Delapan nilai inti yang menjadi fondasi budaya dan karakter SMA Bina Bangsa.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${val.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Icon className="text-white" size={26} />
                  </div>
                  <h3 className="font-heading font-bold text-primary mb-2">{val.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{val.desc}</p>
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
