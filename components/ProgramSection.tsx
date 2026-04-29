"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FlaskConical, Globe, Calculator, BookOpen, Palette, Code } from "lucide-react";

const programs = [
  {
    icon: FlaskConical,
    name: "IPA (Sains)",
    description:
      "Program unggulan sains dengan laboratorium lengkap, mempersiapkan siswa untuk karir di bidang kedokteran, teknik, dan riset ilmiah.",
    href: "/akademik/ipa",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Globe,
    name: "IPS (Sosial)",
    description:
      "Membekali siswa dengan pemahaman mendalam tentang dinamika sosial, ekonomi, dan geopolitik untuk karir di bidang hukum, bisnis, dan diplomasi.",
    href: "/akademik/ips",
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: BookOpen,
    name: "Bahasa & Sastra",
    description:
      "Mengembangkan kemampuan linguistik dan sastra dalam bahasa Indonesia, Inggris, dan Jepang untuk karir internasional.",
    href: "/akademik/bahasa",
    color: "from-purple-500 to-violet-400",
  },
  {
    icon: Code,
    name: "Kelas IT Unggulan",
    description:
      "Program khusus teknologi informasi dengan kurikulum coding, desain web, dan kecerdasan buatan untuk era digital.",
    href: "/akademik/it",
    color: "from-orange-500 to-amber-400",
  },
  {
    icon: Palette,
    name: "Seni & Kreativitas",
    description:
      "Wadah pengembangan bakat seni rupa, musik, dan teater bagi siswa yang memiliki jiwa kreatif dan artistik.",
    href: "/akademik/seni",
    color: "from-pink-500 to-rose-400",
  },
  {
    icon: Calculator,
    name: "Olimpiade & Riset",
    description:
      "Program intensif persiapan olimpiade sains nasional dan internasional dengan pembinaan oleh mentor berpengalaman.",
    href: "/akademik/olimpiade",
    color: "from-indigo-500 to-blue-400",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function ProgramSection() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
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
            Program Unggulan
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">
            Pilihan Jurusan & Program Kami
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Kami menyediakan beragam program akademik dan non-akademik yang
            dirancang untuk mengembangkan potensi terbaik setiap siswa.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.name}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                <Link
                  href={prog.href}
                  className="group block bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${prog.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="text-white" size={28} />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                    {prog.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {prog.description}
                  </p>

                  <span className="text-accent font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Pelajari Selengkapnya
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
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
