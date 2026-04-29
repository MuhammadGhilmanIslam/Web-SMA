import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const student = await prisma.student.findUnique({
      where: { id }, include: { class: true, user: { select: { email: true, role: true } } },
    });
    if (!student) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data: student });
  } catch (error: unknown) {
    console.error("Admin Student GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    if (body.birthDate) body.birthDate = new Date(body.birthDate);
    const student = await prisma.student.update({ where: { id }, data: body });
    return NextResponse.json({ message: "Data siswa diperbarui!", data: student });
  } catch (error: unknown) {
    console.error("Admin Student PUT:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });
    await prisma.student.delete({ where: { id } });
    await prisma.user.delete({ where: { id: student.userId } }).catch(() => {});
    return NextResponse.json({ message: "Siswa dihapus." });
  } catch (error: unknown) {
    console.error("Admin Student DELETE:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

// PATCH for special actions: reset password, change status
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { action, status } = await request.json();
    const student = await prisma.student.findUnique({ where: { id } });
    if (!student) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });

    if (action === "resetPassword") {
      const hashed = await bcrypt.hash(student.nisn, 10);
      await prisma.user.update({ where: { id: student.userId }, data: { password: hashed } });
      return NextResponse.json({ message: "Password direset ke NISN." });
    }
    if (action === "changeStatus" && status) {
      await prisma.student.update({ where: { id }, data: { status } });
      return NextResponse.json({ message: `Status diubah ke ${status}.` });
    }
    return NextResponse.json({ message: "Action tidak valid." }, { status: 400 });
  } catch (error: unknown) {
    console.error("Admin Student PATCH:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
