// /api/news/[slug]/route.ts — API Detail Berita
// GET: Ambil satu berita berdasarkan slug, increment view counter

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const news = await prisma.news.findUnique({
      where: { slug },
      include: {
        author: { select: { name: true, email: true } },
      },
    });

    if (!news) {
      return NextResponse.json(
        { message: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    // Increment views
    await prisma.news.update({
      where: { slug },
      data: { views: { increment: 1 } },
    });

    // Ambil 3 berita terkait (kategori sama, bukan berita ini)
    const related = await prisma.news.findMany({
      where: {
        published: true,
        category: news.category,
        id: { not: news.id },
      },
      select: {
        title: true,
        slug: true,
        imageUrl: true,
        category: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 3,
    });

    return NextResponse.json({
      data: news,
      related,
    });
  } catch (error: unknown) {
    console.error("News Detail API Error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil detail berita." },
      { status: 500 }
    );
  }
}
