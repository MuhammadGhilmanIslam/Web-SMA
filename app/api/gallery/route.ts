// /api/gallery/route.ts — API Galeri Foto
// GET: Ambil semua foto galeri, dengan filter opsional berdasarkan kategori
// Query params: ?category=Olahraga

import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");

    const where: Record<string, unknown> = {};

    if (category && category !== "Semua") {
      where.category = category;
    }

    const gallery = await prisma.gallery.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ data: gallery });
  } catch (error: unknown) {
    console.error("Gallery API Error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data galeri." },
      { status: 500 }
    );
  }
}
