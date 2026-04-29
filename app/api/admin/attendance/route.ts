import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const classId = searchParams.get("classId");
    const dateStr = searchParams.get("date");

    if (!classId || !dateStr) {
      return NextResponse.json({ message: "Parameter tidak lengkap." }, { status: 400 });
    }

    const date = new Date(dateStr);

    // Get all students in the class
    const students = await prisma.student.findMany({
      where: { classId, status: "AKTIF" },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        nis: true,
        photo: true,
      }
    });

    // Get attendance records for the date
    const attendances = await prisma.attendance.findMany({
      where: {
        student: { classId },
        date,
      }
    });

    const attendanceMap = new Map(attendances.map(a => [a.studentId, a]));

    const data = students.map(s => {
      const record = attendanceMap.get(s.id);
      return {
        ...s,
        attendanceId: record?.id || null,
        status: record?.status || "HADIR",
        notes: record?.notes || "",
      };
    });

    return NextResponse.json({ data, alreadyFilled: attendances.length > 0 });
  } catch (error) {
    console.error("Admin Attendance GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
