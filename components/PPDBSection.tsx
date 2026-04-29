"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, Clock } from "lucide-react";

function getTimeRemaining(deadline: Date) {
  const total = deadline.getTime() - Date.now();
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white/20 backdrop-blur-sm rounded-xl w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-2">
        <span className="text-2xl md:text-4xl font-heading font-bold text-white">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-white/80 text-xs md:text-sm uppercase tracking-wider font-medium">{label}</span>
    </div>
  );
}

export default function PPDBSection() {
  // Deadline: 15 Juli 2026
  const deadline = new Date("2026-07-15T23:59:59");
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(getTimeRemaining(deadline));
    const interval = setInterval(() => setTime(getTimeRemaining(deadline)), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-yellow-500 to-amber-600"></div>
      <div className="absolute inset-0 bg-[url('/hero.jpg')] bg-cover bg-center opacity-10"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
            <CalendarDays size={16} />
            Tahun Ajaran 2026/2027
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
            Pendaftaran Peserta Didik Baru
          </h2>
          <p className="text-white/90 text-lg md:text-xl mb-10 leading-relaxed">
            Segera daftarkan putra-putri Anda di SMA Bina Bangsa. Periode pendaftaran
            dibuka dari <strong>1 Mei — 15 Juli 2026</strong>.
          </p>

          {/* Countdown */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-12">
            <Clock className="text-white hidden md:block" size={28} />
            <CountdownUnit value={time.days} label="Hari" />
            <span className="text-white text-3xl font-bold">:</span>
            <CountdownUnit value={time.hours} label="Jam" />
            <span className="text-white text-3xl font-bold">:</span>
            <CountdownUnit value={time.minutes} label="Menit" />
            <span className="text-white text-3xl font-bold">:</span>
            <CountdownUnit value={time.seconds} label="Detik" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/ppdb" className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-10 rounded-lg transition-colors shadow-xl text-lg">
              Daftar Sekarang
            </Link>
            <Link href="/ppdb/info" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white/50 font-bold py-4 px-10 rounded-lg transition-colors text-lg">
              Info Selengkapnya
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
