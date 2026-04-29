// /api/admin/ppdb/route.ts — GET all registrations
import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const where: Record<string, unknown> = {};
    if (status && status !== "ALL") where.status = status;

    const data = await prisma.pPDBRegistration.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Admin PPDB GET:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}
