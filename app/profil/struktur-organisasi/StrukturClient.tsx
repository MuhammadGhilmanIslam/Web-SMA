"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

/* ── Org Data ────────────────────────────────────── */
interface OrgNode {
  name: string;
  role: string;
  initials: string;
  color: string;
  children?: OrgNode[];
}

const orgData: OrgNode = {
  name: "Dr. H. Ahmad Fauzi, M.Pd.",
  role: "Kepala Sekolah",
  initials: "AF",
  color: "from-accent to-yellow-500",
  children: [
    {
      name: "Drs. Bambang Supriyadi",
      role: "Wakasek Kurikulum",
      initials: "BS",
      color: "from-blue-500 to-cyan-400",
      children: [
        { name: "Siti Aminah, S.Pd.", role: "Guru Matematika", initials: "SA", color: "from-blue-400 to-sky-300" },
        { name: "Eko Prasetyo, M.Pd.", role: "Guru Fisika", initials: "EP", color: "from-blue-400 to-sky-300" },
        { name: "Dewi Lestari, S.Pd.", role: "Guru B. Indonesia", initials: "DL", color: "from-blue-400 to-sky-300" },
      ],
    },
    {
      name: "Hj. Nur Hidayah, M.Pd.",
      role: "Wakasek Kesiswaan",
      initials: "NH",
      color: "from-emerald-500 to-teal-400",
      children: [
        { name: "Agus Riyanto, S.Pd.", role: "Guru BK", initials: "AR", color: "from-emerald-400 to-green-300" },
        { name: "Rina Wulandari, S.Pd.", role: "Guru Sosiologi", initials: "RW", color: "from-emerald-400 to-green-300" },
      ],
    },
    {
      name: "Ir. Sugeng Widodo",
      role: "Wakasek Sarana",
      initials: "SW",
      color: "from-purple-500 to-violet-400",
      children: [
        { name: "Ahmad Soleh", role: "Staf TU", initials: "AS", color: "from-purple-400 to-fuchsia-300" },
        { name: "Yanti Permata", role: "Staf TU", initials: "YP", color: "from-purple-400 to-fuchsia-300" },
      ],
    },
    {
      name: "Dra. Maria Ulfa, M.Hum.",
      role: "Wakasek Humas",
      initials: "MU",
      color: "from-orange-500 to-amber-400",
      children: [
        { name: "Fajar Nugroho, S.Kom.", role: "Guru TIK / Humas", initials: "FN", color: "from-orange-400 to-yellow-300" },
      ],
    },
  ],
};

/* ── OrgCard Component ───────────────────────────── */
function OrgCard({ node, delay = 0 }: { node: OrgNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="flex flex-col items-center"
    >
      <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 text-center hover:shadow-xl transition-shadow duration-300 w-44">
        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${node.color} flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 shadow-lg`}>
          {node.initials}
        </div>
        <h4 className="font-heading font-bold text-primary text-sm leading-tight mb-1">{node.name}</h4>
        <p className="text-accent text-xs font-semibold uppercase tracking-wide">{node.role}</p>
      </div>
    </motion.div>
  );
}

export default function StrukturClient() {
  const wakaseks = orgData.children || [];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <PageHero
        title="Struktur Organisasi"
        subtitle="Bagan organisasi SMA Bina Bangsa yang menunjukkan hierarki kepemimpinan sekolah."
        breadcrumbs={[
          { label: "Profil", href: "/profil" },
          { label: "Struktur Organisasi" },
        ]}
      />

      <section className="py-20 md:py-28 bg-white overflow-x-auto">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Organisasi</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Bagan Struktur</h2>
          </motion.div>

          {/* ── Org Chart ─────────────────────────── */}
          <div className="min-w-[800px] flex flex-col items-center gap-0">

            {/* Level 1: Kepala Sekolah */}
            <OrgCard node={orgData} />

            {/* Connector down */}
            <div className="w-0.5 h-10 bg-gray-300" />

            {/* Horizontal bar */}
            <div className="relative w-full max-w-4xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 bg-gray-300" style={{ width: `${((wakaseks.length - 1) / wakaseks.length) * 100}%` }} />

              {/* Level 2: Wakasek row */}
              <div className="flex justify-around pt-0">
                {wakaseks.map((ws, wi) => (
                  <div key={ws.role} className="flex flex-col items-center">
                    {/* Connector down from bar */}
                    <div className="w-0.5 h-10 bg-gray-300" />

                    <OrgCard node={ws} delay={wi * 0.1} />

                    {/* Children */}
                    {ws.children && ws.children.length > 0 && (
                      <>
                        <div className="w-0.5 h-8 bg-gray-200" />
                        <div className="flex flex-col items-center gap-3">
                          {ws.children.map((child, ci) => (
                            <div key={child.name} className="flex flex-col items-center">
                              {ci > 0 && <div className="w-0.5 h-3 bg-gray-200" />}
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: wi * 0.1 + ci * 0.05 }}
                                className="bg-gray-50 rounded-xl p-3 shadow-sm border border-gray-100 text-center w-36"
                              >
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${child.color} flex items-center justify-center text-white font-bold text-xs mx-auto mb-2`}>
                                  {child.initials}
                                </div>
                                <p className="font-semibold text-primary text-xs leading-tight">{child.name}</p>
                                <p className="text-gray-500 text-[11px] mt-0.5">{child.role}</p>
                              </motion.div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Dewan Guru & Staf Summary ─────────── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Tim Kami</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-4">Tenaga Pendidik & Kependidikan</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { count: "85", label: "Total Guru", color: "from-blue-500 to-cyan-400" },
              { count: "72", label: "Guru Bersertifikasi", color: "from-emerald-500 to-teal-400" },
              { count: "15", label: "Staf TU", color: "from-purple-500 to-violet-400" },
              { count: "8", label: "Tenaga Ahli", color: "from-orange-500 to-amber-400" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100"
              >
                <div className={`text-4xl font-heading font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent mb-2`}>{s.count}</div>
                <p className="text-gray-600 text-sm font-medium">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
