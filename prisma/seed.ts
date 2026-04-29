// prisma/seed.ts — Data dummy untuk testing
// Jalankan: npx prisma db seed

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...\n");

  // ── 1. User Admin ─────────────────────────────────
  const admin = await prisma.user.upsert({
    where: { email: "admin@smabinabangsa.sch.id" },
    update: {},
    create: {
      email: "admin@smabinabangsa.sch.id",
      password: await bcrypt.hash("admin123", 10), // password: admin123
      name: "Admin Humas",
      role: "ADMIN",
    },
  });
  console.log("✅ User admin created:", admin.email);

  // ── 2. School Profile ─────────────────────────────
  await prisma.schoolProfile.upsert({
    where: { id: "school-profile-1" },
    update: {},
    create: {
      id: "school-profile-1",
      name: "SMA Bina Bangsa",
      description: "SMA Bina Bangsa adalah sekolah menengah atas unggulan yang berkomitmen mencetak generasi beriman, berprestasi, dan berwawasan global.",
      vision: "Menjadi lembaga pendidikan unggulan yang mencetak generasi beriman, berprestasi, dan berwawasan global.",
      mission: "1. Menyelenggarakan pendidikan berkualitas\n2. Membentuk peserta didik berakhlak mulia\n3. Mengembangkan potensi akademik dan non-akademik\n4. Menciptakan lingkungan belajar kondusif\n5. Menjalin kemitraan strategis",
      history: "Didirikan pada tahun 1995 oleh Yayasan Bina Bangsa.",
      address: "Jl. Pendidikan No. 123, Kota Pelajar, Jawa Tengah 50123",
      phone: "(021) 1234-5678",
      email: "info@smabinabangsa.sch.id",
    },
  });
  console.log("✅ School profile created");

  // ── 3. News ───────────────────────────────────────
  const newsData = [
    { title: "Siswa Raih Medali Emas Olimpiade Sains Nasional", slug: "siswa-raih-medali-emas-osn", category: "Prestasi", tags: ["Olimpiade", "Sains", "Nasional"], excerpt: "Perwakilan SMA Bina Bangsa berhasil meraih medali emas dalam ajang OSN bidang Fisika.", content: "<p>Kebanggaan kembali diraih oleh SMA Bina Bangsa. Salah satu siswa terbaik kami, Ananda Rizky Pratama dari kelas XII MIPA, berhasil meraih medali emas dalam Olimpiade Sains Nasional (OSN) bidang Fisika yang diselenggarakan di Jakarta.</p><p>Pencapaian ini merupakan hasil dari latihan intensif selama 6 bulan di bawah bimbingan tim guru pembina olimpiade sekolah.</p>", imageUrl: "/news-1.jpg" },
    { title: "Program Penghijauan Sekolah Bersama Siswa dan Masyarakat", slug: "program-penghijauan-sekolah", category: "Kegiatan", tags: ["Lingkungan", "Siswa"], excerpt: "Kegiatan penanaman 500 pohon di lingkungan sekolah dan sekitarnya.", content: "<p>Dalam rangka memperingati Hari Lingkungan Hidup, SMA Bina Bangsa mengadakan program penghijauan bersama siswa, guru, dan warga sekitar.</p><p>Sebanyak 500 bibit pohon ditanam di area sekolah dan lahan kosong di sekitarnya.</p>", imageUrl: "/news-2.jpg" },
    { title: "Tim Robotika Lolos ke Final Kompetisi Nasional", slug: "tim-robotika-final-nasional", category: "Prestasi", tags: ["Robotika", "Teknologi"], excerpt: "Tim robotika SMA Bina Bangsa melaju ke babak final kompetisi robot tingkat nasional.", content: "<p>Tim Robotika SMA Bina Bangsa yang terdiri dari 5 siswa kelas XI dan XII berhasil lolos ke babak final Kompetisi Robotika Nasional 2026.</p>", imageUrl: "/news-3.jpg" },
    { title: "Penerimaan Peserta Didik Baru 2026/2027 Dibuka", slug: "ppdb-2026-2027-dibuka", category: "Pengumuman", tags: ["PPDB", "Pendaftaran"], excerpt: "Pendaftaran siswa baru untuk tahun ajaran 2026/2027 telah resmi dibuka.", content: "<p>SMA Bina Bangsa membuka pendaftaran peserta didik baru untuk tahun ajaran 2026/2027. Pendaftaran dilakukan secara online melalui website resmi sekolah.</p>", imageUrl: "/hero.jpg" },
    { title: "Workshop Kurikulum Merdeka untuk Guru", slug: "workshop-kurikulum-merdeka", category: "Akademik", tags: ["Kurikulum", "Guru", "Pelatihan"], excerpt: "Pelatihan implementasi Kurikulum Merdeka bagi seluruh guru SMA Bina Bangsa.", content: "<p>Sebagai bagian dari pengembangan profesionalisme guru, SMA Bina Bangsa menyelenggarakan workshop Kurikulum Merdeka selama 3 hari.</p>", imageUrl: "/about.jpg" },
    { title: "Peringatan Hari Kemerdekaan dengan Pentas Seni", slug: "peringatan-hari-kemerdekaan", category: "Kegiatan", tags: ["Kemerdekaan", "Pentas Seni"], excerpt: "Perayaan HUT RI diramaikan oleh penampilan seni dan budaya dari siswa.", content: "<p>SMA Bina Bangsa memperingati Hari Kemerdekaan Republik Indonesia dengan menggelar pentas seni dan budaya yang memukau.</p>", imageUrl: "/gallery-1.jpg" },
    { title: "Pengumuman Jadwal Ujian Akhir Semester Ganjil", slug: "jadwal-uas-ganjil", category: "Pengumuman", tags: ["Ujian", "Akademik"], excerpt: "Jadwal UAS semester ganjil telah dirilis, ujian dimulai 2 Desember.", content: "<p>Kepada seluruh siswa SMA Bina Bangsa, berikut jadwal Ujian Akhir Semester (UAS) Ganjil tahun ajaran 2025/2026.</p>", imageUrl: "/gallery-2.jpg" },
    { title: "Kunjungan Industri Siswa Kelas XI ke Jakarta", slug: "kunjungan-industri-jakarta", category: "Kegiatan", tags: ["Kunjungan", "Industri"], excerpt: "Siswa kelas XI mengunjungi beberapa perusahaan dan instansi di Jakarta.", content: "<p>Dalam rangka memperluas wawasan dan pengalaman, siswa kelas XI melakukan kunjungan industri ke beberapa perusahaan terkemuka di Jakarta.</p>", imageUrl: "/gallery-3.jpg" },
    { title: "Olimpiade Internal Antar Kelas Semester Genap", slug: "olimpiade-internal-antar-kelas", category: "Akademik", tags: ["Olimpiade", "Internal"], excerpt: "Kompetisi akademik antar kelas untuk memupuk semangat berprestasi.", content: "<p>SMA Bina Bangsa mengadakan Olimpiade Internal sebagai ajang seleksi dan pembinaan siswa berprestasi.</p>", imageUrl: "/gallery-4.jpg" },
    { title: "Wisuda Angkatan ke-29 SMA Bina Bangsa", slug: "wisuda-angkatan-29", category: "Kegiatan", tags: ["Wisuda", "Kelulusan"], excerpt: "Sebanyak 320 siswa diwisuda pada upacara kelulusan yang khidmat.", content: "<p>Dengan penuh kebahagiaan, SMA Bina Bangsa melepas 320 siswa angkatan ke-29 dalam upacara wisuda yang berlangsung khidmat.</p>", imageUrl: "/gallery-5.jpg" },
  ];

  for (const news of newsData) {
    await prisma.news.upsert({
      where: { slug: news.slug },
      update: {},
      create: {
        ...news,
        published: true,
        authorId: admin.id,
      },
    });
  }
  console.log(`✅ ${newsData.length} news articles created`);

  // ── 4. Gallery ────────────────────────────────────
  const galleryData = [
    { title: "Festival Budaya Tahunan", category: "Ekstrakurikuler", imageUrl: "/gallery-1.jpg" },
    { title: "Praktikum Laboratorium IPA", category: "Kegiatan Belajar", imageUrl: "/gallery-2.jpg" },
    { title: "Pertandingan Futsal Antar Kelas", category: "Olahraga", imageUrl: "/gallery-3.jpg" },
    { title: "Upacara Wisuda Angkatan 29", category: "Wisuda", imageUrl: "/gallery-4.jpg" },
    { title: "Perpustakaan Digital", category: "Kegiatan Belajar", imageUrl: "/gallery-5.jpg" },
    { title: "Lab Komputer Multimedia", category: "Kegiatan Belajar", imageUrl: "/gallery-6.jpg" },
    { title: "Penerimaan Piala OSN", category: "Prestasi", imageUrl: "/news-1.jpg" },
    { title: "Kegiatan Pramuka", category: "Ekstrakurikuler", imageUrl: "/news-2.jpg" },
    { title: "Lomba Basket Antar SMA", category: "Olahraga", imageUrl: "/news-3.jpg" },
    { title: "Pentas Seni Akhir Tahun", category: "Ekstrakurikuler", imageUrl: "/about.jpg" },
  ];

  for (const gallery of galleryData) {
    await prisma.gallery.create({ data: gallery });
  }
  console.log(`✅ ${galleryData.length} gallery items created`);

  // ── 5. Teachers ───────────────────────────────────
  const teacherData = [
    { name: "Dr. H. Ahmad Fauzi, M.Pd.", nip: "196801011990011001", position: "Kepala Sekolah", subject: "Manajemen Pendidikan", type: "GURU" as const, email: "ahmad.fauzi@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=60", order: 1 },
    { name: "Siti Aminah, S.Pd.", nip: "197205151995012001", position: "Guru Senior", subject: "Matematika", type: "GURU" as const, email: "siti.aminah@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=49", order: 2 },
    { name: "Eko Prasetyo, M.Pd.", nip: "198003201999011001", position: "Wakasek Kurikulum", subject: "Fisika", type: "GURU" as const, email: "eko.prasetyo@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=53", order: 3 },
    { name: "Dewi Lestari, S.Pd.", nip: "198507122003012001", position: "Wali Kelas XII-A", subject: "Bahasa Indonesia", type: "GURU" as const, email: "dewi.lestari@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=47", order: 4 },
    { name: "Agus Riyanto, S.Pd.", nip: "197812032001011001", position: "Koordinator BK", subject: "Bimbingan Konseling", type: "GURU" as const, email: "agus.riyanto@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=52", order: 5 },
    { name: "Rina Wulandari, S.Pd.", nip: "199001282010012001", position: "Wali Kelas XI-B", subject: "Sosiologi", type: "GURU" as const, email: "rina.wulandari@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=44", order: 6 },
    { name: "Fajar Nugroho, S.Kom.", nip: "199205162012011001", position: "Koordinator IT", subject: "Informatika", type: "GURU" as const, email: "fajar.nugroho@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=57", order: 7 },
    { name: "Hj. Nur Hidayah, M.Pd.", nip: "197506081997012001", position: "Wakasek Kesiswaan", subject: "Pendidikan Agama Islam", type: "GURU" as const, email: "nur.hidayah@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=48", order: 8 },
    { name: "Ahmad Soleh", nip: null, position: "Kepala Tata Usaha", subject: "Administrasi", type: "STAF" as const, email: "ahmad.soleh@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=59", order: 9 },
    { name: "Yanti Permata, A.Md.", nip: null, position: "Staf Administrasi", subject: "Administrasi", type: "STAF" as const, email: "yanti.permata@smabb.sch.id", imageUrl: "https://i.pravatar.cc/300?img=45", order: 10 },
  ];

  for (const teacher of teacherData) {
    await prisma.teacher.create({ data: teacher });
  }
  console.log(`✅ ${teacherData.length} teachers created`);

  // ── 6. Facilities ─────────────────────────────────
  const facilityData = [
    { name: "Ruang Kelas (AC)", description: "30 ruang kelas ber-AC dengan proyektor interaktif dan WiFi.", icon: "Wifi", imageUrl: "/facility-lab.jpg" },
    { name: "Laboratorium IPA", description: "Tiga laboratorium lengkap untuk Fisika, Kimia, dan Biologi.", icon: "Microscope", imageUrl: "/gallery-2.jpg" },
    { name: "Lab Komputer", description: "Dua ruang lab komputer dengan 40 unit PC terbaru.", icon: "Monitor", imageUrl: "/facility-lab.jpg" },
    { name: "Perpustakaan", description: "Koleksi 15.000+ buku, area baca nyaman, dan katalog digital.", icon: "BookOpen", imageUrl: "/facility-library.jpg" },
    { name: "Lapangan Olahraga", description: "Lapangan futsal, basket, voli, dan lintasan lari.", icon: "Dumbbell", imageUrl: "/gallery-3.jpg" },
    { name: "Masjid", description: "Masjid sekolah berkapasitas 300 jamaah.", icon: "Building", imageUrl: "/facility-mosque.jpg" },
  ];

  for (const facility of facilityData) {
    await prisma.facility.create({ data: facility });
  }
  console.log(`✅ ${facilityData.length} facilities created`);

  console.log("\n🎉 Seeding selesai!\n");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seeding error:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
