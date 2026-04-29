// /api/admin/teachers/route.ts — GET list + POST create

import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const teacherSchema = z.object({
  name: z.string().min(3),
  nip: z.string().optional().nullable(),
  position: z.string().min(2),
  subject: z.string().min(2),
  email: z.string().email().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  type: z.enum(["GURU", "STAF"]),
  order: z.number().optional(),
});

// GET: Ambil semua guru/staf
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};
    if (type === "GURU" || type === "STAF") where.type = type;

    const teachers = await prisma.teacher.findMany({
      where,
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ data: teachers });
  } catch (error: unknown) {
    console.error("Admin Teachers GET Error:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}

// POST: Tambah guru/staf baru
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = teacherSchema.parse(body);

    const teacher = await prisma.teacher.create({ data });
    return NextResponse.json({ message: "Data guru berhasil ditambahkan!", data: teacher }, { status: 201 });
  } catch (error: unknown) {
    console.error("Admin Teachers POST Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Data tidak valid", errors: error.issues }, { status: 400 });
    }
    return NextResponse.json({ message: "Gagal menambah data guru." }, { status: 500 });
  }
}
