import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const studentId = searchParams.get("studentId");
    const semester = parseInt(searchParams.get("semester") || "1");
    const year = searchParams.get("year") || "2024/2025";
    if (!studentId) return NextResponse.json({ data: [] });

    const data = await prisma.grade.findMany({
      where: { studentId, semester, year },
      include: { subject: { select: { name: true, group: true } } },
      orderBy: { subject: { name: "asc" } },
    });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Portal Grades:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
