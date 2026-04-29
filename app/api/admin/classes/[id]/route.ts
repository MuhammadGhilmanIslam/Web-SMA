import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const item = await prisma.class.update({ where: { id }, data: body });
    return NextResponse.json({ message: "Kelas diperbarui!", data: item });
  } catch (error: unknown) {
    console.error("Admin Class PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const count = await prisma.student.count({ where: { classId: id } });
    if (count > 0) return NextResponse.json({ message: `Kelas masih memiliki ${count} siswa. Pindahkan siswa terlebih dahulu.` }, { status: 400 });
    await prisma.class.delete({ where: { id } });
    return NextResponse.json({ message: "Kelas dihapus." });
  } catch (error: unknown) {
    console.error("Admin Class DELETE:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
