import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.notification.update({ where: { id }, data: { isRead: true } });
    return NextResponse.json({ message: "OK" });
  } catch (error) {
    console.error("Notification Read PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
