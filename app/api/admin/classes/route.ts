import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const data = await prisma.class.findMany({
      include: { _count: { select: { students: true } } },
      orderBy: [{ gradeLevel: "asc" }, { name: "asc" }],
    });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Admin Classes GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, gradeLevel, homeroomTeacherId } = await request.json();
    if (!name || !gradeLevel) return NextResponse.json({ message: "Nama dan tingkat wajib." }, { status: 400 });
    const item = await prisma.class.create({ data: { name, gradeLevel, homeroomTeacherId: homeroomTeacherId || "" } });
    return NextResponse.json({ message: "Kelas ditambahkan!", data: item }, { status: 201 });
  } catch (error: unknown) {
    console.error("Admin Classes POST:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
