import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const where: Record<string, unknown> = {};
    if (category && category !== "Semua") where.category = category;
    const data = await prisma.extracurricular.findMany({ where, orderBy: { name: "asc" } });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Extracurricular API:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
