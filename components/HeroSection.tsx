"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpg"
          alt="Sekolah Background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center md:items-start text-center md:text-left pt-20">
        
        {/* Badge Akreditasi */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-accent text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 shadow-lg"
        >
          🏆 Akreditasi A
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
        >
          {t("title1")} <br className="hidden md:block" />
          <span className="text-accent">{t("title2")}</span> {t("title3")}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-200 text-lg md:text-xl max-w-2xl mb-8"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link 
            href="/ppdb"
            className="bg-accent hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg transition-colors text-center shadow-lg"
          >
            {t("cta_primary")}
          </Link>
          <Link 
            href="/profil"
            className="bg-transparent hover:bg-white/10 text-white border-2 border-white font-bold py-3 px-8 rounded-lg transition-colors text-center"
          >
            {t("cta_secondary")}
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
