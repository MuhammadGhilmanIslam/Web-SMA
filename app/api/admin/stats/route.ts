// /api/admin/stats/route.ts — Dashboard Statistics API
// GET: Mengembalikan semua data statistik untuk admin dashboard

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    // ── Hitung statistik utama secara paralel ──
    const [
      totalPPDB,
      totalNews,
      totalGallery,
      unreadMessages,
      recentPPDB,
      recentMessages,
      ppdbByMonth,
      ppdbByStatus,
    ] = await Promise.all([
      // Total pendaftar PPDB
      prisma.pPDBRegistration.count(),

      // Total berita published
      prisma.news.count({ where: { published: true } }),

      // Total galeri
      prisma.gallery.count(),

      // Pesan belum dibaca
      prisma.contactMessage.count({ where: { isRead: false } }),

      // 5 pendaftar PPDB terbaru
      prisma.pPDBRegistration.findMany({
        select: {
          id: true,
          registrationNo: true,
          fullName: true,
          previousSchool: true,
          status: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),

      // 5 pesan masuk terbaru
      prisma.contactMessage.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          subject: true,
          isRead: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),

      // PPDB per bulan (12 bulan terakhir) — menggunakan raw query
      prisma.$queryRaw`
        SELECT
          TO_CHAR("createdAt", 'YYYY-MM') as month,
          COUNT(*)::int as count
        FROM "PPDBRegistration"
        WHERE "createdAt" >= NOW() - INTERVAL '12 months'
        GROUP BY TO_CHAR("createdAt", 'YYYY-MM')
        ORDER BY month ASC
      `.catch(() => []),

      // PPDB per status
      prisma.pPDBRegistration.groupBy({
        by: ["status"],
        _count: { status: true },
      }),
    ]);

    return NextResponse.json({
      stats: {
        totalPPDB,
        totalNews,
        totalGallery,
        unreadMessages,
      },
      recentPPDB,
      recentMessages,
      ppdbByMonth,
      ppdbByStatus: ppdbByStatus.map((s) => ({
        status: s.status,
        count: s._count.status,
      })),
    });
  } catch (error: unknown) {
    console.error("Admin Stats Error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data statistik." },
      { status: 500 }
    );
  }
}
