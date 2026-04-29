import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const item = await prisma.schedule.update({ where: { id }, data: body });
    return NextResponse.json({ message: "Jadwal diperbarui!", data: item });
  } catch (error) {
    console.error("Admin Schedule PUT:", error);
    return NextResponse.json({ message: "Gagal memperbarui jadwal." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.schedule.delete({ where: { id } });
    return NextResponse.json({ message: "Jadwal dihapus." });
  } catch (error) {
    console.error("Admin Schedule DELETE:", error);
    return NextResponse.json({ message: "Gagal menghapus jadwal." }, { status: 500 });
  }
}
