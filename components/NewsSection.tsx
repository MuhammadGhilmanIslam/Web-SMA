"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const newsData = [
  {
    id: 1,
    title: "Siswa SMA Bina Bangsa Raih Emas di Olimpiade Sains Nasional 2026",
    excerpt:
      "Tiga siswa kami berhasil meraih medali emas dalam ajang Olimpiade Sains Nasional bidang Fisika, Kimia, dan Matematika yang berlangsung di Jakarta.",
    category: "Prestasi",
    date: "20 April 2026",
    image: "/news-1.jpg",
    slug: "olimpiade-sains-nasional-2026",
  },
  {
    id: 2,
    title: "Program Green Campus: 1000 Pohon untuk Masa Depan",
    excerpt:
      "Dalam rangka Hari Bumi, seluruh civitas akademika SMA Bina Bangsa melakukan aksi penanaman 1000 pohon di area sekolah dan lingkungan sekitar.",
    category: "Kegiatan",
    date: "22 April 2026",
    image: "/news-2.jpg",
    slug: "green-campus-1000-pohon",
  },
  {
    id: 3,
    title: "Tim Robotika Lolos ke Kompetisi Internasional di Singapura",
    excerpt:
      "Tim Robotika SMA Bina Bangsa berhasil lolos seleksi nasional dan akan mewakili Indonesia di International Robotics Championship 2026 di Singapura.",
    category: "Prestasi",
    date: "18 April 2026",
    image: "/news-3.jpg",
    slug: "robotika-kompetisi-internasional",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: "easeOut" as const },
  }),
};

export default function NewsSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-accent font-bold uppercase tracking-widest text-sm">
            Informasi Terkini
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">
            Berita & Pengumuman
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Ikuti perkembangan terbaru seputar kegiatan, prestasi, dan pengumuman
            penting dari SMA Bina Bangsa.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsData.map((news, i) => (
            <motion.article
              key={news.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                  {news.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <CalendarDays size={14} />
                  <span>{news.date}</span>
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">
                  {news.excerpt}
                </p>
                <Link
                  href={`/berita/${news.slug}`}
                  className="text-accent font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Baca Selengkapnya
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Link
            href="/berita"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg"
          >
            Lihat Semua Berita
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
