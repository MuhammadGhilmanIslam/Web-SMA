// /api/admin/ppdb/[id]/route.ts — PUT update status
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await request.json();
    if (!["PENDING", "APPROVED", "REJECTED"].includes(status)) {
      return NextResponse.json({ message: "Status tidak valid." }, { status: 400 });
    }
    const updated = await prisma.pPDBRegistration.update({ where: { id }, data: { status } });
    // TODO: Kirim email notifikasi ke pendaftar via Nodemailer/Resend
    return NextResponse.json({ message: "Status berhasil diperbarui!", data: updated });
  } catch (error: unknown) {
    console.error("Admin PPDB PUT:", error);
    return NextResponse.json({ message: "Gagal mengubah status." }, { status: 500 });
  }
}
