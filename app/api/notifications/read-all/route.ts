import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const userId = searchParams.get("userId");
    if (!userId) return NextResponse.json({ message: "userId required" }, { status: 400 });

    await prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });

    return NextResponse.json({ message: "Semua notifikasi ditandai dibaca." });
  } catch (error) {
    console.error("Read All PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
