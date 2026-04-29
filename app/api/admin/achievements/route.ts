import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(3),
  category: z.enum(["Akademik", "Non-Akademik"]),
  level: z.string().min(1),
  rank: z.string().min(1),
  studentNames: z.array(z.string()).min(1),
  year: z.number().min(2000),
  month: z.number().min(1).max(12),
  photo: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const level = searchParams.get("level");
    const where: Record<string, unknown> = {};
    if (category && category !== "Semua") where.category = category;
    if (level && level !== "Semua") where.level = level;
    const data = await prisma.achievement.findMany({ where, orderBy: [{ year: "desc" }, { month: "desc" }] });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Admin Achievements GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);
    const item = await prisma.achievement.create({ data });
    return NextResponse.json({ message: "Prestasi berhasil ditambahkan!", data: item }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) return NextResponse.json({ message: "Data tidak valid", errors: error.issues }, { status: 400 });
    console.error("Admin Achievements POST:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
