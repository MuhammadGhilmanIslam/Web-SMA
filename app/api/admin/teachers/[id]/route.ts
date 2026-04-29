// /api/admin/teachers/[id]/route.ts — GET single, PUT update, DELETE

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET: Ambil satu guru by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const teacher = await prisma.teacher.findUnique({ where: { id } });
    if (!teacher) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data: teacher });
  } catch (error: unknown) {
    console.error("Admin Teachers GET Error:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}

// PUT: Update guru
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const teacher = await prisma.teacher.update({ where: { id }, data: body });
    return NextResponse.json({ message: "Data guru berhasil diperbarui!", data: teacher });
  } catch (error: unknown) {
    console.error("Admin Teachers PUT Error:", error);
    return NextResponse.json({ message: "Gagal mengupdate data guru." }, { status: 500 });
  }
}

// DELETE: Hapus guru
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.teacher.delete({ where: { id } });
    return NextResponse.json({ message: "Data guru berhasil dihapus!" });
  } catch (error: unknown) {
    console.error("Admin Teachers DELETE Error:", error);
    return NextResponse.json({ message: "Gagal menghapus data guru." }, { status: 500 });
  }
}
