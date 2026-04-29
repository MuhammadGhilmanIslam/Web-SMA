import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const level = searchParams.get("level");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");

    const where: Record<string, unknown> = {};
    if (category && category !== "Semua") where.category = category;
    if (level && level !== "Semua") where.level = level;

    const [data, total] = await Promise.all([
      prisma.achievement.findMany({ where, orderBy: [{ year: "desc" }, { month: "desc" }], skip: (page - 1) * limit, take: limit }),
      prisma.achievement.count({ where }),
    ]);

    return NextResponse.json({ data, total, totalPages: Math.ceil(total / limit) });
  } catch (error: unknown) {
    console.error("Achievements API:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
