import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request, { params }: { params: Promise<{ teacherId: string }> }) {
  try {
    // Treat teacherId as teacherName here due to schema design
    const { teacherId } = await params;
    const teacherName = decodeURIComponent(teacherId);
    const data = await prisma.schedule.findMany({
      where: { teacherName },
      orderBy: [
        { dayOfWeek: 'asc' },
        { startTime: 'asc' }
      ]
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Admin Schedule Teacher GET:", error);
    return NextResponse.json({ message: "Gagal mengambil jadwal guru." }, { status: 500 });
  }
}
