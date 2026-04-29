import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id || "admin";
    
    const body = await request.json();
    const { date, records } = body;
    // records: { studentId: string, status: string, notes?: string }[]

    if (!date || !Array.isArray(records)) {
      return NextResponse.json({ message: "Data tidak lengkap." }, { status: 400 });
    }

    const dateObj = new Date(date);
    
    // We can use a transaction to upsert all records
    const operations = records.map((r) => 
      prisma.attendance.upsert({
        where: {
          studentId_date: {
            studentId: r.studentId,
            date: dateObj,
          }
        },
        update: {
          status: r.status,
          notes: r.notes || null,
          recordedBy: userId,
        },
        create: {
          studentId: r.studentId,
          date: dateObj,
          status: r.status,
          notes: r.notes || null,
          recordedBy: userId,
        }
      })
    );

    await prisma.$transaction(operations);

    return NextResponse.json({ message: "Absensi berhasil disimpan!" }, { status: 201 });
  } catch (error) {
    console.error("Admin Attendance Bulk POST:", error);
    return NextResponse.json({ message: "Gagal menyimpan absensi." }, { status: 500 });
  }
}
