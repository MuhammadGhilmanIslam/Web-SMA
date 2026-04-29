// /api/admin/messages/route.ts — GET all messages
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const data = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error("Admin Messages GET:", error);
    return NextResponse.json({ message: "Gagal mengambil data." }, { status: 500 });
  }
}
