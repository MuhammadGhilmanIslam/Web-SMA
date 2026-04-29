import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const classId = searchParams.get("classId");
    
    if (!classId) {
      const data = await prisma.schedule.findMany();
      return NextResponse.json({ data });
    }

    const data = await prisma.schedule.findMany({
      where: { classId },
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Admin Schedule GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { classId, subjectName, teacherName, dayOfWeek, startTime, endTime, roomNumber } = body;
    
    if (!classId || !subjectName || !dayOfWeek || !startTime || !endTime) {
       return NextResponse.json({ message: "Data tidak lengkap." }, { status: 400 });
    }

    const item = await prisma.schedule.create({
      data: { classId, subjectName, teacherName: teacherName || "", dayOfWeek, startTime, endTime, roomNumber },
    });
    return NextResponse.json({ message: "Jadwal ditambahkan!", data: item }, { status: 201 });
  } catch (error) {
    console.error("Admin Schedule POST:", error);
    return NextResponse.json({ message: "Gagal menambahkan jadwal." }, { status: 500 });
  }
}
