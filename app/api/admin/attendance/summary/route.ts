import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const classId = searchParams.get("classId");
    const month = parseInt(searchParams.get("month") || "0");
    const year = parseInt(searchParams.get("year") || "0");

    if (!classId || !month || !year) {
      return NextResponse.json({ message: "Parameter tidak lengkap." }, { status: 400 });
    }

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const students = await prisma.student.findMany({
      where: { classId },
      orderBy: { name: "asc" },
      include: {
        attendances: {
          where: {
            date: {
              gte: startDate,
              lte: endDate,
            }
          }
        }
      }
    });

    let totalDaysWithRecords = new Set<string>();
    
    const summary = students.map(s => {
      let hadir = 0, sakit = 0, izin = 0, alpha = 0;
      s.attendances.forEach(a => {
        totalDaysWithRecords.add(a.date.toISOString());
        if (a.status === "HADIR") hadir++;
        else if (a.status === "SAKIT") sakit++;
        else if (a.status === "IZIN") izin++;
        else if (a.status === "ALPHA") alpha++;
      });
      
      const total = s.attendances.length;
      const percentage = total > 0 ? Math.round((hadir / total) * 100) : 0;
      
      return {
        id: s.id,
        name: s.name,
        nis: s.nis,
        hadir, sakit, izin, alpha,
        percentage,
        total
      };
    });

    // Generate chart data (attendance per day)
    const chartData = [];
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month - 1, i);
      if (d.getDay() === 0) continue; // Skip Sunday
      
      let present = 0, absent = 0;
      students.forEach(s => {
        const record = s.attendances.find(a => a.date.getDate() === i);
        if (record) {
          if (record.status === "HADIR") present++;
          else absent++;
        }
      });
      
      chartData.push({
        date: `${i}/${month}`,
        hadir: present,
        tidakHadir: absent,
      });
    }

    return NextResponse.json({ summary, chartData });
  } catch (error) {
    console.error("Admin Attendance Summary GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
