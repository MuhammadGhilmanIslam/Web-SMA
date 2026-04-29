// /api/admin/gallery/[id]/route.ts — PUT update + DELETE

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// PUT: Update galeri item
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const item = await prisma.gallery.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        category: body.category,
        imageUrl: body.imageUrl,
      },
    });

    return NextResponse.json({ message: "Foto berhasil diperbarui!", data: item });
  } catch (error: unknown) {
    console.error("Admin Gallery PUT Error:", error);
    return NextResponse.json({ message: "Gagal mengupdate foto." }, { status: 500 });
  }
}

// DELETE: Hapus galeri item
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.gallery.delete({ where: { id } });
    return NextResponse.json({ message: "Foto berhasil dihapus!" });
  } catch (error: unknown) {
    console.error("Admin Gallery DELETE Error:", error);
    return NextResponse.json({ message: "Gagal menghapus foto." }, { status: 500 });
  }
}
