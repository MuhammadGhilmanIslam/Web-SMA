import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const item = await prisma.announcement.update({
      where: { id },
      data: {
        title: body.title,
        content: body.content,
        target: body.target,
        targetClasses: body.targetClasses || [],
        isPinned: body.isPinned,
        isPublished: body.isPublished,
        sendWhatsApp: body.sendWhatsApp,
        expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
      },
    });
    return NextResponse.json({ message: "Pengumuman diperbarui!", data: item });
  } catch (error) {
    console.error("Admin Announcement PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.announcement.delete({ where: { id } });
    return NextResponse.json({ message: "Pengumuman dihapus." });
  } catch (error) {
    console.error("Admin Announcement DELETE:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
