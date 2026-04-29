"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Mail, Clock, CheckCircle, Send,
  MessageSquare,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

// ── Zod Schema ──────────────────────────────────────
const contactSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subjek terlalu singkat"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// ── Contact Info Data ───────────────────────────────
const contactInfo = [
  {
    icon: MapPin,
    title: "Alamat",
    lines: ["Jl. Pendidikan No. 123", "Kota Pelajar, Jawa Tengah 50123"],
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Phone,
    title: "Telepon / WhatsApp",
    lines: ["(021) 1234-5678", "0812-3456-7890 (WhatsApp)"],
    color: "from-emerald-500 to-teal-400",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@smabinabangsa.sch.id", "ppdb@smabinabangsa.sch.id"],
    color: "from-purple-500 to-violet-400",
  },
  {
    icon: Clock,
    title: "Jam Operasional",
    lines: ["Senin - Jumat: 07.00 - 15.30 WIB", "Sabtu: 07.00 - 12.00 WIB"],
    color: "from-orange-500 to-amber-400",
  },
];

export default function KontakClient() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const result = await response.json();
        alert(result.message || "Gagal mengirim pesan.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <PageHero
        title="Hubungi Kami"
        subtitle="Kami siap membantu Anda. Silakan hubungi kami melalui formulir, telepon, atau kunjungi langsung."
        breadcrumbs={[{ label: "Kontak" }]}
      />

      {/* ── Contact Info Cards ──────────────────── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 text-center"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Icon className="text-white" size={26} />
                  </div>
                  <h3 className="font-heading font-bold text-primary mb-3">{info.title}</h3>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-gray-600 text-sm leading-relaxed">{line}</p>
                  ))}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Map + Form ─────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:w-1/2"
            >
              <h2 className="font-heading text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                <MapPin className="text-accent" size={24} />
                Lokasi Sekolah
              </h2>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-[450px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.2087634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sMonas!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi SMA Bina Bangsa"
                />
              </div>
              <p className="text-gray-500 text-sm mt-4">
                * Peta menampilkan lokasi placeholder. Ganti koordinat iframe untuk lokasi sebenarnya.
              </p>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:w-1/2"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-primary px-8 py-5 flex items-center gap-3">
                  <MessageSquare className="text-accent" size={24} />
                  <h2 className="font-heading text-xl font-bold text-white">Kirim Pesan</h2>
                </div>

                {isSuccess && (
                  <div className="mx-8 mt-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-700">
                    <CheckCircle size={20} />
                    <span className="font-medium">Pesan Anda berhasil dikirim! Kami akan segera merespons.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-5">
                  {/* Nama */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap <span className="text-red-500">*</span></label>
                    <input
                      {...register("name")}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="Nama Anda"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name.message}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
                      <input
                        {...register("email")}
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        placeholder="email@contoh.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
                    </div>

                    {/* No HP */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">No HP / WhatsApp</label>
                      <input
                        {...register("phone")}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        placeholder="08xxxxxxxxxx"
                      />
                    </div>
                  </div>

                  {/* Subjek */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Subjek <span className="text-red-500">*</span></label>
                    <input
                      {...register("subject")}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      placeholder="Perihal pesan Anda"
                    />
                    {errors.subject && <p className="text-red-500 text-xs mt-1 font-medium">{errors.subject.message}</p>}
                  </div>

                  {/* Pesan */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pesan <span className="text-red-500">*</span></label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                      placeholder="Tulis pesan Anda di sini..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1 font-medium">{errors.message.message}</p>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg py-3.5 rounded-xl transition-colors shadow-lg disabled:opacity-70 flex justify-center items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Kirim Pesan
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WhatsApp CTA ──────────────────────── */}
      <section className="py-12 bg-gradient-to-r from-green-600 to-emerald-500">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-heading text-2xl font-bold text-white mb-3">Butuh Respons Cepat?</h3>
            <p className="text-green-100 mb-6 max-w-lg mx-auto">Hubungi kami langsung melalui WhatsApp untuk pertanyaan mendesak atau konsultasi pendaftaran.</p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20SMA%20Bina%20Bangsa%2C%20saya%20ingin%20bertanya%20tentang"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-white text-green-700 font-bold py-3.5 px-8 rounded-full hover:bg-green-50 transition-colors shadow-xl text-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
