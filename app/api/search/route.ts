import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

// Static pages to search through
const staticPages = [
  { id: "p1", title: "Profil Sekolah", content: "Informasi umum, visi, misi, dan sejarah SMA Bina Bangsa.", path: "/profil" },
  { id: "p2", title: "Visi & Misi", content: "Visi dan misi SMA Bina Bangsa dalam mencetak generasi unggul.", path: "/profil/visi-misi" },
  { id: "p3", title: "Sejarah", content: "Sejarah berdirinya SMA Bina Bangsa dari tahun ke tahun.", path: "/profil/sejarah" },
  { id: "p4", title: "Struktur Organisasi", content: "Struktur organisasi dewan guru dan staf tata usaha.", path: "/profil/struktur-organisasi" },
  { id: "p5", title: "Kontak", content: "Informasi kontak, alamat, email, nomor telepon, dan lokasi peta SMA Bina Bangsa.", path: "/kontak" },
  { id: "p6", title: "PPDB", content: "Penerimaan Peserta Didik Baru (PPDB), syarat pendaftaran, jalur prestasi, dan zonasi.", path: "/ppdb" },
  { id: "p7", title: "Kurikulum", content: "Informasi kurikulum yang digunakan, mata pelajaran, dan beban belajar.", path: "/akademik/kurikulum" },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const q = searchParams.get("q") || "";
    
    if (!q.trim()) {
      return NextResponse.json({
        query: q,
        results: { news: [], teachers: [], achievements: [], facilities: [], extracurricular: [], pages: [] },
        total: 0
      });
    }

    const searchTerm = q.toLowerCase();

    // Jalankan semua query secara paralel
    const [news, teachers, achievements, facilities, extracurricular] = await Promise.all([
      // Berita
      prisma.news.findMany({
        where: {
          published: true,
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { excerpt: { contains: q, mode: "insensitive" } },
            { content: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, title: true, excerpt: true, slug: true, createdAt: true },
        take: 3,
      }),
      // Guru & Staf
      prisma.teacher.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { subject: { contains: q, mode: "insensitive" } },
            { position: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, name: true, subject: true, position: true, type: true },
        take: 3,
      }),
      // Prestasi
      prisma.achievement.findMany({
        where: {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { rank: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, title: true, level: true, rank: true, category: true },
        take: 3,
      }),
      // Fasilitas
      // @ts-ignore: Stale IDE cache for Facility model
      prisma.facility.findMany({
        where: {
          isPublished: true,
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
            { category: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, name: true, category: true, description: true },
        take: 3,
      }),
      // Ekstrakurikuler
      prisma.extracurricular.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { category: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, name: true, category: true, description: true },
        take: 3,
      })
    ]);

    // Search in static pages manually
    const pages = staticPages
      .filter((p) => p.title.toLowerCase().includes(searchTerm) || p.content.toLowerCase().includes(searchTerm))
      .slice(0, 3)
      .map(p => ({ id: p.id, title: p.title, description: p.content, path: p.path }));

    const formatNews = news.map(n => ({ id: n.id, title: n.title, description: n.excerpt || "Baca selengkapnya...", path: `/berita/${n.slug}`, meta: new Date(n.createdAt).toLocaleDateString("id-ID") }));
    const formatTeachers = teachers.map(t => ({ id: t.id, title: t.name, description: `${t.position} - ${t.subject}`, path: `/guru-staf`, meta: t.type }));
    const formatAchievements = achievements.map(a => ({ id: a.id, title: a.title, description: `${a.rank} (${a.level})`, path: `/prestasi/${a.id}`, meta: a.category }));
    // @ts-ignore
    const formatFacilities = facilities.map(f => ({ id: f.id, title: f.name, description: (f.description || "").substring(0, 100) + "...", path: `/fasilitas`, meta: f.category }));
    const formatEkstra = extracurricular.map(e => ({ id: e.id, title: e.name, description: e.description.substring(0, 100) + "...", path: `/akademik/ekstrakurikuler`, meta: e.category }));

    const total = formatNews.length + formatTeachers.length + formatAchievements.length + formatFacilities.length + formatEkstra.length + pages.length;

    return NextResponse.json({
      query: q,
      results: {
        news: formatNews,
        teachers: formatTeachers,
        achievements: formatAchievements,
        facilities: formatFacilities,
        extracurricular: formatEkstra,
        pages: pages,
      },
      total
    });

  } catch (error) {
    console.error("Search API Error:", error);
    return NextResponse.json({ message: "Gagal memproses pencarian." }, { status: 500 });
  }
}
