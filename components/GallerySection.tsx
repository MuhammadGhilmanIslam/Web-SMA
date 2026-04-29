"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const galleryImages = [
  { src: "/gallery-1.jpg", alt: "Festival Budaya", span: "md:col-span-2 md:row-span-2" },
  { src: "/gallery-2.jpg", alt: "Laboratorium", span: "" },
  { src: "/gallery-3.jpg", alt: "Hari Olahraga", span: "" },
  { src: "/gallery-4.jpg", alt: "Wisuda", span: "" },
  { src: "/gallery-5.jpg", alt: "Perpustakaan", span: "" },
  { src: "/gallery-6.jpg", alt: "Lab Komputer", span: "md:col-span-2" },
];

export default function GallerySection() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent font-bold uppercase tracking-widest text-sm">Dokumentasi</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Galeri Kegiatan Sekolah</h2>
          <p className="text-gray-600">Lihat momen-momen berharga dari berbagai kegiatan akademik, ekstrakurikuler, dan acara sekolah kami.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {galleryImages.map((img, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }} className={`relative overflow-hidden rounded-xl cursor-pointer group ${img.span} aspect-square`} onClick={() => { setIdx(i); setOpen(true); }}>
              <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <Lightbox open={open} close={() => setOpen(false)} index={idx} slides={galleryImages.map((img) => ({ src: img.src, alt: img.alt }))} />

        <div className="text-center">
          <Link href="/galeri" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg">
            Lihat Galeri Lengkap
          </Link>
        </div>
      </div>
    </section>
  );
}
