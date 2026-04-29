"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import {
  Calendar, CheckCircle2, Clock, UploadCloud, ChevronRight, CheckCircle,
  FileText, User, Users, GraduationCap, Home, BookOpen, AlertCircle
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

// ── Zod Schema ─────────────────────────────────────────────────────────────
const ppdbSchema = z.object({
  fullName: z.string().min(3, "Nama lengkap harus minimal 3 karakter"),
  nisn: z.string().length(10, "NISN harus tepat 10 digit angka").regex(/^\d+$/, "NISN hanya boleh angka"),
  birthPlace: z.string().min(3, "Tempat lahir wajib diisi"),
  birthDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Tanggal lahir tidak valid"),
  gender: z.enum(["MALE", "FEMALE"], { message: "Pilih jenis kelamin" }),
  agama: z.string().min(1, "Pilih agama"),
  kewarganegaraan: z.string().min(1, "Kewarganegaraan wajib diisi"),
  address: z.string().min(10, "Alamat terlalu singkat (min 10 karakter)"),
  previousSchool: z.string().min(3, "Asal sekolah wajib diisi"),
  nilaiRata: z.string().regex(/^\d+(\.\d+)?$/, "Format nilai salah (misal: 85.5)"),
  parentName: z.string().min(3, "Nama orang tua/wali wajib diisi"),
  pekerjaanOrtu: z.string().min(3, "Pekerjaan orang tua wajib diisi"),
  parentPhone: z.string().min(10, "No HP minimal 10 digit").regex(/^\d+$/, "No HP hanya boleh angka"),
  emailOrtu: z.string().email("Format email tidak valid").optional().or(z.literal("")),
  jurusan: z.string().min(1, "Pilih program/jurusan"),
  // Mock validation for file (just check if string is not empty as we store fake path in state)
  fotoFile: z.any().refine((val) => val && val.length > 0, "Foto wajib diupload"),
});

type PPDBFormValues = z.infer<typeof ppdbSchema>;

// ── Timeline Data ────────────────────────────────────────────────────────
const alurPPDB = [
  { id: 1, title: "Pendaftaran Online", desc: "Mengisi formulir dan upload dokumen di website.", date: "1-15 Juli 2026", icon: FileText },
  { id: 2, title: "Verifikasi Berkas", desc: "Panitia mengecek kelengkapan data pendaftar.", date: "16-18 Juli 2026", icon: CheckCircle2 },
  { id: 3, title: "Tes Seleksi", desc: "Tes akademik dan wawancara online/offline.", date: "20 Juli 2026", icon: BookOpen },
  { id: 4, title: "Pengumuman", desc: "Pengumuman hasil kelulusan seleksi PPDB.", date: "25 Juli 2026", icon: AlertCircle },
  { id: 5, title: "Daftar Ulang", desc: "Pemberkasan fisik bagi yang dinyatakan lulus.", date: "27-30 Juli 2026", icon: GraduationCap },
];

export default function PPDBClient() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [registrationNo, setRegistrationNo] = useState("");
  const [fileName, setFileName] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<PPDBFormValues>({
    resolver: zodResolver(ppdbSchema),
  });

  // Countdown logic
  useEffect(() => {
    const targetDate = new Date("2026-07-15T23:59:59").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
      setValue("fotoFile", e.target.files); // Set to form
      trigger("fotoFile");
    }
  };

  const onSubmit = async (data: PPDBFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/ppdb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setRegistrationNo(result.data.registrationNo);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        alert(result.message || "Terjadi kesalahan saat pendaftaran.");
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-grow flex items-center justify-center py-20 px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-10 md:p-14 max-w-2xl w-full text-center shadow-xl border border-gray-100">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-500" size={48} />
            </div>
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Pendaftaran Berhasil!</h2>
            <p className="text-gray-600 mb-8 text-lg">Terima kasih telah mendaftar di SMA Bina Bangsa. Berikut adalah nomor pendaftaran Anda:</p>
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8 inline-block">
              <span className="block text-sm text-primary font-semibold mb-1 uppercase tracking-wider">Nomor Pendaftaran</span>
              <span className="font-heading text-4xl font-bold text-primary tracking-widest">{registrationNo}</span>
            </div>
            <p className="text-gray-500 text-sm mb-10">Harap simpan nomor pendaftaran ini untuk keperluan verifikasi dan pengumuman selanjutnya.</p>
            <button onClick={() => window.location.reload()} className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary/90 transition-colors shadow-lg">
              Kembali ke Beranda PPDB
            </button>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <PageHero
        title="PPDB Online 2026/2027"
        subtitle="Penerimaan Peserta Didik Baru SMA Bina Bangsa. Daftar dari mana saja, kapan saja dengan sistem yang transparan."
        breadcrumbs={[{ label: "PPDB" }]}
      />

      {/* ── Info & Countdown ────────────────────────── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Info */}
            <div className="lg:w-1/2">
              <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">Informasi</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">Persiapkan Diri Anda!</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Pendaftaran siswa baru SMA Bina Bangsa tahun ajaran 2026/2027 akan segera ditutup. Pastikan Anda telah melengkapi seluruh persyaratan sebelum batas waktu pendaftaran berakhir.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-primary font-bold mb-1">Gelombang 1</div>
                  <div className="text-gray-500 text-sm">1 Mei - 15 Juni</div>
                </div>
                <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
                  <div className="text-primary font-bold mb-1">Gelombang 2</div>
                  <div className="text-accent text-sm font-semibold">16 Juni - 15 Juli</div>
                </div>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-gradient-to-br from-primary to-blue-900 rounded-3xl p-8 md:p-10 shadow-2xl text-center relative overflow-hidden text-white">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at center, #C9A84C 0%, transparent 70%)" }} />
                <h3 className="relative z-10 font-heading text-2xl font-bold mb-8">Batas Pendaftaran Berakhir Dalam:</h3>
                <div className="relative z-10 flex justify-center gap-3 md:gap-6">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                    <div key={unit} className="flex flex-col items-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl md:text-4xl font-bold mb-2 font-heading border border-white/20 shadow-inner">
                        {value.toString().padStart(2, "0")}
                      </div>
                      <span className="text-xs md:text-sm uppercase tracking-wider text-blue-200">{unit === "days" ? "Hari" : unit === "hours" ? "Jam" : unit === "minutes" ? "Menit" : "Detik"}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline Alur PPDB ────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Prosedur</span>
            <h2 className="font-heading text-3xl font-bold text-primary mt-2">Alur Pendaftaran</h2>
          </div>

          <div className="max-w-5xl mx-auto relative">
            {/* Desktop connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {alurPPDB.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="bg-white md:bg-transparent rounded-2xl p-6 md:p-0 shadow-sm md:shadow-none border border-gray-100 md:border-none flex flex-row md:flex-col items-center gap-6 md:gap-4 md:text-center">
                    <div className="w-16 h-16 shrink-0 rounded-full bg-white border-4 border-primary/20 shadow-md flex items-center justify-center relative md:mx-auto">
                      <Icon className="text-primary" size={24} />
                      {/* Step Number Badge */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full text-white text-xs font-bold flex items-center justify-center shadow-sm">
                        {i + 1}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-gray-900 mb-1">{step.title}</h4>
                      <p className="text-accent text-xs font-semibold mb-2">{step.date}</p>
                      <p className="text-gray-500 text-sm hidden md:block">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Form Pendaftaran ──────────────────────── */}
      <section className="py-20 bg-white" id="form-daftar">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            
            <div className="bg-primary px-8 py-6 flex items-center gap-4">
              <FileText className="text-accent" size={28} />
              <h2 className="font-heading text-2xl font-bold text-white">Formulir Pendaftaran</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-8 md:p-12 space-y-10">
              
              {/* Data Pribadi */}
              <div>
                <h3 className="flex items-center gap-2 font-bold text-lg text-primary border-b border-gray-200 pb-3 mb-6">
                  <User size={20} className="text-accent" /> Data Pribadi Calon Siswa
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap Sesuai Ijazah <span className="text-red-500">*</span></label>
                    <input {...register("fullName")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Masukkan nama lengkap" />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.fullName.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">NISN <span className="text-red-500">*</span></label>
                    <input {...register("nisn")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="10 Digit NISN" />
                    {errors.nisn && <p className="text-red-500 text-xs mt-1 font-medium">{errors.nisn.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Kelamin <span className="text-red-500">*</span></label>
                    <select {...register("gender")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white">
                      <option value="">Pilih Jenis Kelamin</option>
                      <option value="MALE">Laki-laki</option>
                      <option value="FEMALE">Perempuan</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-xs mt-1 font-medium">{errors.gender.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tempat Lahir <span className="text-red-500">*</span></label>
                    <input {...register("birthPlace")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Kota Kelahiran" />
                    {errors.birthPlace && <p className="text-red-500 text-xs mt-1 font-medium">{errors.birthPlace.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Tanggal Lahir <span className="text-red-500">*</span></label>
                    <input type="date" {...register("birthDate")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                    {errors.birthDate && <p className="text-red-500 text-xs mt-1 font-medium">{errors.birthDate.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Agama <span className="text-red-500">*</span></label>
                    <select {...register("agama")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white">
                      <option value="">Pilih Agama</option>
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                    </select>
                    {errors.agama && <p className="text-red-500 text-xs mt-1 font-medium">{errors.agama.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Kewarganegaraan <span className="text-red-500">*</span></label>
                    <input {...register("kewarganegaraan")} defaultValue="WNI" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                    {errors.kewarganegaraan && <p className="text-red-500 text-xs mt-1 font-medium">{errors.kewarganegaraan.message}</p>}
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat Lengkap <span className="text-red-500">*</span></label>
                    <textarea {...register("address")} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Sertakan nama jalan, RT/RW, desa, kecamatan, dan kodepos"></textarea>
                    {errors.address && <p className="text-red-500 text-xs mt-1 font-medium">{errors.address.message}</p>}
                  </div>
                </div>
              </div>

              {/* Data Sekolah Asal & Pilihan Jurusan */}
              <div>
                <h3 className="flex items-center gap-2 font-bold text-lg text-primary border-b border-gray-200 pb-3 mb-6">
                  <GraduationCap size={20} className="text-accent" /> Akademik & Pilihan Jurusan
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Sekolah Asal (SMP/MTs) <span className="text-red-500">*</span></label>
                    <input {...register("previousSchool")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Contoh: SMPN 1 Jakarta" />
                    {errors.previousSchool && <p className="text-red-500 text-xs mt-1 font-medium">{errors.previousSchool.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nilai Rata-rata Rapor (Smt 1-5) <span className="text-red-500">*</span></label>
                    <input {...register("nilaiRata")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Contoh: 85.50" />
                    {errors.nilaiRata && <p className="text-red-500 text-xs mt-1 font-medium">{errors.nilaiRata.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pilihan Program / Jurusan <span className="text-red-500">*</span></label>
                    <select {...register("jurusan")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white">
                      <option value="">Pilih Program</option>
                      <option value="MIPA">Matematika dan Ilmu Pengetahuan Alam (MIPA)</option>
                      <option value="IPS">Ilmu Pengetahuan Sosial (IPS)</option>
                      <option value="BAHASA">Bahasa dan Budaya</option>
                    </select>
                    {errors.jurusan && <p className="text-red-500 text-xs mt-1 font-medium">{errors.jurusan.message}</p>}
                  </div>
                </div>
              </div>

              {/* Data Orang Tua */}
              <div>
                <h3 className="flex items-center gap-2 font-bold text-lg text-primary border-b border-gray-200 pb-3 mb-6">
                  <Users size={20} className="text-accent" /> Data Orang Tua / Wali
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Orang Tua / Wali <span className="text-red-500">*</span></label>
                    <input {...register("parentName")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Nama Ayah/Ibu/Wali" />
                    {errors.parentName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.parentName.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pekerjaan <span className="text-red-500">*</span></label>
                    <input {...register("pekerjaanOrtu")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="Pekerjaan saat ini" />
                    {errors.pekerjaanOrtu && <p className="text-red-500 text-xs mt-1 font-medium">{errors.pekerjaanOrtu.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nomor HP/WhatsApp <span className="text-red-500">*</span></label>
                    <input {...register("parentPhone")} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="08xxxxxxxxxx" />
                    {errors.parentPhone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.parentPhone.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Orang Tua (Opsional)</label>
                    <input {...register("emailOrtu")} type="email" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" placeholder="email@contoh.com" />
                    {errors.emailOrtu && <p className="text-red-500 text-xs mt-1 font-medium">{errors.emailOrtu.message}</p>}
                  </div>
                </div>
              </div>

              {/* Upload Dokumen */}
              <div>
                <h3 className="flex items-center gap-2 font-bold text-lg text-primary border-b border-gray-200 pb-3 mb-6">
                  <UploadCloud size={20} className="text-accent" /> Upload Dokumen
                </h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors relative cursor-pointer">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  />
                  <div className="flex flex-col items-center pointer-events-none">
                    <UploadCloud size={48} className="text-gray-400 mb-4" />
                    <span className="text-gray-700 font-semibold mb-1">Upload Pas Foto 3x4 (Wajib)</span>
                    <span className="text-gray-500 text-sm mb-4">Format .JPG, .PNG maksimal 2MB</span>
                    
                    {fileName ? (
                      <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2">
                        <CheckCircle2 size={16} /> {fileName}
                      </div>
                    ) : (
                      <span className="bg-white border border-gray-200 text-gray-600 px-6 py-2 rounded-lg font-medium text-sm shadow-sm">
                        Pilih File
                      </span>
                    )}
                  </div>
                </div>
                {errors.fotoFile && <p className="text-red-500 text-sm mt-2 font-medium text-center">{errors.fotoFile.message as string}</p>}
                
                <p className="text-xs text-gray-400 mt-4 text-center">
                  *Untuk simulasi sistem, dokumen Ijazah dan KK dapat diserahkan langsung saat tahap verifikasi berkas.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg py-4 rounded-xl transition-colors shadow-lg disabled:opacity-70 flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Memproses Pendaftaran...
                    </>
                  ) : (
                    "Kirim Formulir Pendaftaran"
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
