import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const userId = searchParams.get("userId");
    if (!userId) return NextResponse.json({ message: "userId required" }, { status: 400 });

    const data = await prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 30,
    });

    const unreadCount = await prisma.notification.count({
      where: { userId, isRead: false },
    });

    return NextResponse.json({ data, unreadCount });
  } catch (error) {
    console.error("Notifications GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
