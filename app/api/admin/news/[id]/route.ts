// /api/admin/news/[id]/route.ts — GET single, PUT update, DELETE

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const updateSchema = z.object({
  title: z.string().min(3).optional(),
  slug: z.string().min(3).optional(),
  excerpt: z.string().optional(),
  content: z.string().min(10).optional(),
  imageUrl: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional(),
});

// GET: Ambil satu berita by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const news = await prisma.news.findUnique({
      where: { id },
      include: { author: { select: { name: true } } },
    });
    if (!news) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data: news });
  } catch (error: unknown) {
    console.error("Admin News GET Error:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}

// PUT: Update berita
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const data = updateSchema.parse(body);

    const news = await prisma.news.update({ where: { id }, data });
    return NextResponse.json({ message: "Berita berhasil diperbarui!", data: news });
  } catch (error: unknown) {
    console.error("Admin News PUT Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Data tidak valid", errors: error.issues }, { status: 400 });
    }
    return NextResponse.json({ message: "Gagal mengupdate berita." }, { status: 500 });
  }
}

// DELETE: Hapus berita
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.news.delete({ where: { id } });
    return NextResponse.json({ message: "Berita berhasil dihapus!" });
  } catch (error: unknown) {
    console.error("Admin News DELETE Error:", error);
    return NextResponse.json({ message: "Gagal menghapus berita." }, { status: 500 });
  }
}
