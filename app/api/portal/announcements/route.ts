import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const now = new Date();
    const data = await prisma.announcement.findMany({
      where: {
        isPublished: true,
        OR: [{ expiresAt: null }, { expiresAt: { gte: now } }],
      },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      take: 30,
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Portal Announcements:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
