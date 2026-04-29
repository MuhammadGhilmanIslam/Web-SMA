import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

// Public API — only published facilities
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");

    const where: Record<string, unknown> = { isPublished: true };
    if (category && category !== "semua") where.category = category;

    const data = await prisma.facility.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Facilities GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
