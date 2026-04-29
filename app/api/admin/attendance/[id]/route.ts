import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const item = await prisma.attendance.update({ where: { id }, data: body });
    return NextResponse.json({ message: "Absensi diperbarui!", data: item });
  } catch (error) {
    console.error("Admin Attendance PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

// Admin detail by student
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        attendances: {
          orderBy: { date: "desc" }
        }
      }
    });
    if (!student) return NextResponse.json({ message: "Not found" }, { status: 404 });
    return NextResponse.json({ data: student.attendances });
  } catch (error) {
    console.error("Admin Attendance Detail GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
