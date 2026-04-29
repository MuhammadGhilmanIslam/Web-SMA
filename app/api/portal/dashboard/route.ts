import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const userId = searchParams.get("userId");
    if (!userId) return NextResponse.json({ message: "userId required" }, { status: 400 });

    const student = await prisma.student.findUnique({
      where: { userId },
      include: { class: true },
    });
    if (!student) return NextResponse.json({ data: null });

    // Get today's schedule
    const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const today = dayNames[new Date().getDay()];
    const todaySchedule = await prisma.schedule.findMany({
      where: { classId: student.class.name, dayOfWeek: today },
      orderBy: { startTime: "asc" },
    });

    // Recent announcements
    const announcements = await prisma.announcement.findMany({
      where: { target: { in: ["all", "students", "parents"] } },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      take: 3,
    });

    // Attendance this month
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const attendances = await prisma.attendance.findMany({
      where: { studentId: student.id, date: { gte: monthStart, lte: monthEnd } },
    });
    const totalDays = attendances.length || 1;
    const hadir = attendances.filter((a) => a.status === "HADIR").length;
    const attendancePercent = Math.round((hadir / totalDays) * 100);

    // Unpaid bills
    const unpaidBills = await prisma.paymentBill.count({ where: { studentId: student.id, status: "UNPAID" } });

    // Average grade
    const grades = await prisma.grade.findMany({ where: { studentId: student.id } });
    const avgGrade = grades.length > 0 ? Math.round(grades.reduce((s, g) => s + (g.finalGrade || 0), 0) / grades.length * 10) / 10 : 0;

    return NextResponse.json({
      student,
      todaySchedule,
      announcements,
      stats: { attendancePercent, avgGrade, unpaidBills, announcementCount: announcements.length },
    });
  } catch (error: unknown) {
    console.error("Portal Dashboard:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
