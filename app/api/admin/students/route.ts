import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  nis: z.string().min(1), nisn: z.string().min(1), name: z.string().min(2),
  gender: z.string(), birthPlace: z.string().optional(), birthDate: z.string(),
  religion: z.string().optional(), address: z.string().min(1),
  rt: z.string().optional(), rw: z.string().optional(),
  kelurahan: z.string().optional(), kecamatan: z.string().optional(),
  city: z.string().optional(), province: z.string().optional(),
  postalCode: z.string().optional(), phone: z.string().optional(),
  email: z.string().optional(), photo: z.string().optional(),
  bloodType: z.string().optional(), nationality: z.string().optional(),
  fatherName: z.string().optional(), fatherJob: z.string().optional(),
  motherName: z.string().optional(), motherJob: z.string().optional(),
  guardianName: z.string().optional(), parentPhone: z.string().min(1),
  parentEmail: z.string().email(), parentIncome: z.string().optional(),
  classId: z.string().min(1), entryYear: z.number().optional(),
  previousSchool: z.string().optional(), diplomaNo: z.string().optional(),
  status: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const classId = searchParams.get("classId");
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const where: Record<string, unknown> = {};
    if (classId) where.classId = classId;
    if (status && status !== "ALL") where.status = status;
    if (search) where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { nis: { contains: search, mode: "insensitive" } },
      { nisn: { contains: search, mode: "insensitive" } },
    ];
    const data = await prisma.student.findMany({
      where, include: { class: { select: { name: true, gradeLevel: true } } },
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Admin Students GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.parse(body);
    // Check duplicate NIS/NISN
    const exists = await prisma.student.findFirst({ where: { OR: [{ nis: parsed.nis }, { nisn: parsed.nisn }] } });
    if (exists) return NextResponse.json({ message: "NIS atau NISN sudah terdaftar." }, { status: 400 });

    // Auto-create user account (username=NIS as email, password=NISN)
    const hashedPw = await bcrypt.hash(parsed.nisn, 10);
    const user = await prisma.user.create({
      data: { email: parsed.nis, password: hashedPw, name: parsed.name, role: "STUDENT" },
    });

    const student = await prisma.student.create({
      data: {
        ...parsed,
        birthDate: new Date(parsed.birthDate),
        entryYear: parsed.entryYear || new Date().getFullYear(),
        status: parsed.status || "AKTIF",
        nationality: parsed.nationality || "WNI",
        religion: parsed.religion || "Islam",
        birthPlace: parsed.birthPlace || "",
        userId: user.id,
      },
    });
    return NextResponse.json({ message: "Siswa berhasil ditambahkan!", data: student }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) return NextResponse.json({ message: "Data tidak valid", errors: error.issues }, { status: 400 });
    console.error("Admin Students POST:", error);
    return NextResponse.json({ message: "Gagal menambahkan siswa." }, { status: 500 });
  }
}
