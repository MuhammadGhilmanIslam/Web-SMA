import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const classId = searchParams.get("classId");
    if (!classId) return NextResponse.json({ data: [] });
    const data = await prisma.schedule.findMany({
      where: { classId },
      orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
    });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Schedule API:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
