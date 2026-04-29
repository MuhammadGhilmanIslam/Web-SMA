import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const item = await prisma.achievement.findUnique({ where: { id } });
    if (!item) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data: item });
  } catch (error: unknown) {
    console.error("Admin Achievement GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const item = await prisma.achievement.update({ where: { id }, data: body });
    return NextResponse.json({ message: "Prestasi diperbarui!", data: item });
  } catch (error: unknown) {
    console.error("Admin Achievement PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.achievement.delete({ where: { id } });
    return NextResponse.json({ message: "Prestasi dihapus!" });
  } catch (error: unknown) {
    console.error("Admin Achievement DELETE:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
