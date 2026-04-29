import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const studentId = searchParams.get("studentId");
    if (!studentId) return NextResponse.json({ data: [] });
    const data = await prisma.paymentBill.findMany({ where: { studentId }, orderBy: [{ year: "desc" }, { month: "desc" }] });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Portal Bills:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
