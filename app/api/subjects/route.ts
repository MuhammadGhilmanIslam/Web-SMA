import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const gradeLevel = searchParams.get("gradeLevel");
    const where: Record<string, unknown> = {};
    if (gradeLevel) where.gradeLevel = gradeLevel;
    const data = await prisma.subject.findMany({ where, orderBy: [{ group: "asc" }, { name: "asc" }] });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Subjects API:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
