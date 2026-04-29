// /api/admin/gallery/route.ts — GET list + POST create

import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const gallerySchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  imageUrl: z.string().min(1, "URL gambar wajib diisi"),
  category: z.string().min(1),
});

// GET: Ambil semua galeri
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");

    const where: Record<string, unknown> = {};
    if (category && category !== "Semua") where.category = category;

    const gallery = await prisma.gallery.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ data: gallery });
  } catch (error: unknown) {
    console.error("Admin Gallery GET Error:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}

// POST: Tambah foto galeri baru
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = gallerySchema.parse(body);

    const item = await prisma.gallery.create({ data });
    return NextResponse.json({ message: "Foto berhasil ditambahkan!", data: item }, { status: 201 });
  } catch (error: unknown) {
    console.error("Admin Gallery POST Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Data tidak valid", errors: error.issues }, { status: 400 });
    }
    return NextResponse.json({ message: "Gagal menambah foto." }, { status: 500 });
  }
}
