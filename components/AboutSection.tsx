"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    "Kurikulum Merdeka yang inovatif",
    "Tenaga pendidik bersertifikat profesional",
    "Fasilitas belajar modern & lengkap",
    "Lingkungan sekolah yang aman & nyaman",
  ];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="/about.jpg"
                alt="Suasana Kelas SMA Bina Bangsa"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating accent badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl px-6 py-4 shadow-xl hidden md:block">
              <div className="text-3xl font-heading font-bold">29+</div>
              <div className="text-sm font-medium">Tahun Pengalaman</div>
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            <span className="text-accent font-bold uppercase tracking-widest text-sm">
              Tentang Kami
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-6 leading-tight">
              Membangun Generasi <br className="hidden md:block" />
              Unggul Sejak 1995
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              SMA Bina Bangsa adalah lembaga pendidikan unggulan yang berdedikasi
              untuk mencetak lulusan berprestasi dan berkarakter. Dengan
              pengalaman lebih dari dua dekade, kami terus berinovasi dalam
              metode pembelajaran untuk mempersiapkan siswa menghadapi
              tantangan masa depan.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Kami percaya bahwa pendidikan bukan hanya tentang nilai akademik,
              tetapi juga tentang pembentukan karakter, kepemimpinan, dan
              keterampilan hidup yang akan menjadi bekal berharga bagi setiap siswa.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="text-accent shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/profil"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg"
            >
              Selengkapnya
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
      </div>
    </section>
  );
}
