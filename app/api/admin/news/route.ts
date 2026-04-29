// /api/admin/news/route.ts — CRUD Berita (GET list + POST create)

import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const newsSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  excerpt: z.string().optional(),
  content: z.string().min(10),
  imageUrl: z.string().optional(),
  category: z.string().min(1),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional(),
});

// GET: Ambil semua berita (admin — termasuk draft)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status"); // "published" | "draft"

    const where: Record<string, unknown> = {};
    if (status === "published") where.published = true;
    if (status === "draft") where.published = false;

    const news = await prisma.news.findMany({
      where,
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ data: news });
  } catch (error: unknown) {
    console.error("Admin News GET Error:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}

// POST: Buat berita baru
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = newsSchema.parse(body);

    // Cek slug duplikat
    const existing = await prisma.news.findUnique({ where: { slug: data.slug } });
    if (existing) {
      return NextResponse.json({ message: "Slug sudah digunakan." }, { status: 400 });
    }

    // Ambil admin user pertama sebagai author (simplified)
    const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
    if (!admin) {
      return NextResponse.json({ message: "Admin user tidak ditemukan." }, { status: 400 });
    }

    const news = await prisma.news.create({
      data: {
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt || "",
        content: data.content,
        imageUrl: data.imageUrl || "",
        category: data.category,
        tags: data.tags || [],
        published: data.published ?? false,
        authorId: admin.id,
      },
    });

    return NextResponse.json({ message: "Berita berhasil dibuat!", data: news }, { status: 201 });
  } catch (error: unknown) {
    console.error("Admin News POST Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Data tidak valid", errors: error.issues }, { status: 400 });
    }
    return NextResponse.json({ message: "Gagal membuat berita." }, { status: 500 });
  }
}
