// /api/admin/messages/[id]/route.ts — PATCH mark read, DELETE
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    await prisma.contactMessage.update({ where: { id }, data: { isRead: body.isRead ?? true } });
    return NextResponse.json({ message: "Berhasil diperbarui." });
  } catch (error: unknown) {
    console.error("Admin Messages PATCH:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.contactMessage.delete({ where: { id } });
    return NextResponse.json({ message: "Pesan dihapus." });
  } catch (error: unknown) {
    console.error("Admin Messages DELETE:", error);
    return NextResponse.json({ message: "Gagal menghapus." }, { status: 500 });
  }
}
