// /api/teachers/route.ts — API Data Guru & Staf
// GET: Ambil data guru, dengan filter opsional berdasarkan tipe (GURU/STAF)
// Query params: ?type=GURU

import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};

    if (type === "GURU" || type === "STAF") {
      where.type = type;
    }

    const teachers = await prisma.teacher.findMany({
      where,
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ data: teachers });
  } catch (error: unknown) {
    console.error("Teachers API Error:", error);
    return NextResponse.json(
      { message: "Gagal mengambil data guru." },
      { status: 500 }
    );
  }
}
