"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Ratna Sari",
    role: "Dokter Spesialis — Orang Tua Siswa Kelas XII",
    quote: "SMA Bina Bangsa benar-benar mempersiapkan anak saya dengan baik. Bukan hanya akademik, tapi juga karakter dan kepemimpinan. Anak saya kini lebih percaya diri dan mandiri.",
    avatar: "RS",
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "Ir. Budi Hartono",
    role: "Direktur Perusahaan — Orang Tua Alumni 2024",
    quote: "Saya sangat puas dengan kualitas pendidikan di sini. Fasilitas yang lengkap dan guru-guru yang profesional membuat anak saya berhasil diterima di universitas ternama.",
    avatar: "BH",
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Hj. Aminah Zahra",
    role: "Wiraswasta — Orang Tua Siswa Kelas X",
    quote: "Lingkungan belajar yang islami dan kondusif sangat cocok untuk perkembangan anak. Program ekstrakurikuler yang beragam juga membantu anak menemukan bakatnya.",
    avatar: "AZ",
    color: "from-purple-500 to-violet-500",
  },
];

export default function TestimonialSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    const autoplay = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => { emblaApi.off("select", onSelect); clearInterval(autoplay); };
  }, [emblaApi, onSelect]);

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent font-bold uppercase tracking-widest text-sm">Testimoni</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Kata Orang Tua Siswa</h2>
          <p className="text-gray-600">Dengarkan pengalaman dan kesan para orang tua yang telah mempercayakan pendidikan putra-putri mereka kepada kami.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t, i) => (
                <div key={i} className="flex-[0_0_100%] min-w-0 px-4">
                  <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100 text-center relative">
                    <Quote className="text-accent/20 mx-auto mb-4" size={48} />
                    <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic">&ldquo;{t.quote}&rdquo;</p>
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 shadow-lg`}>
                      {t.avatar}
                    </div>
                    <h4 className="font-heading font-bold text-primary text-lg">{t.name}</h4>
                    <p className="text-gray-500 text-sm">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav Buttons */}
          <button onClick={scrollPrev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors z-10">
            <ChevronLeft size={20} />
          </button>
          <button onClick={scrollNext} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors z-10">
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} className={`w-3 h-3 rounded-full transition-all duration-300 ${selectedIndex === i ? "bg-accent w-8" : "bg-gray-300"}`} onClick={() => emblaApi?.scrollTo(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
