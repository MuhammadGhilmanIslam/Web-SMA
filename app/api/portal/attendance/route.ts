import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const studentId = searchParams.get("studentId");
    const month = parseInt(searchParams.get("month") || "0");
    const year = parseInt(searchParams.get("year") || "0");

    if (!studentId || !month || !year) {
      return NextResponse.json({ message: "Parameter tidak lengkap." }, { status: 400 });
    }

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const data = await prisma.attendance.findMany({
      where: {
        studentId,
        date: { gte: startDate, lte: endDate }
      },
      orderBy: { date: "asc" }
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Portal Attendance GET:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}
