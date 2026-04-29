import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";

// Admin: Get all facilities (including draft)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category");
    const condition = searchParams.get("condition");
    const search = searchParams.get("search");

    const where: Record<string, unknown> = {};
    if (category && category !== "semua") where.category = category;
    if (condition && condition !== "semua") where.condition = condition;
    if (search) where.name = { contains: search, mode: "insensitive" };

    const data = await prisma.facility.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Admin Facilities GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

// Admin: Create facility
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, description, capacity, quantity, condition, photos, isPublished } = body;

    if (!name) {
      return NextResponse.json({ message: "Nama fasilitas wajib diisi." }, { status: 400 });
    }

    const item = await prisma.facility.create({
      data: {
        name,
        category: category || "penunjang",
        description: description || "",
        capacity: capacity ? parseInt(capacity) : null,
        quantity: quantity ? parseInt(quantity) : 1,
        condition: condition || "baik",
        photos: photos || [],
        isPublished: isPublished ?? true,
      },
    });

    return NextResponse.json({ message: "Fasilitas berhasil ditambahkan!", data: item }, { status: 201 });
  } catch (error) {
    console.error("Admin Facilities POST:", error);
    return NextResponse.json({ message: "Gagal menambahkan fasilitas." }, { status: 500 });
  }
}
