import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Admin: Get single facility
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const data = await prisma.facility.findUnique({ where: { id } });
    if (!data) return NextResponse.json({ message: "Tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Admin Facility GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

// Admin: Update facility
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, category, description, capacity, quantity, condition, photos, isPublished } = body;

    const item = await prisma.facility.update({
      where: { id },
      data: {
        name,
        category,
        description,
        capacity: capacity !== undefined && capacity !== null && capacity !== "" ? parseInt(capacity) : null,
        quantity: quantity ? parseInt(quantity) : 1,
        condition,
        photos: photos || [],
        isPublished,
      },
    });

    return NextResponse.json({ message: "Fasilitas berhasil diperbarui!", data: item });
  } catch (error) {
    console.error("Admin Facility PUT:", error);
    return NextResponse.json({ message: "Gagal memperbarui fasilitas." }, { status: 500 });
  }
}

// Admin: Delete facility
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.facility.delete({ where: { id } });
    return NextResponse.json({ message: "Fasilitas berhasil dihapus." });
  } catch (error) {
    console.error("Admin Facility DELETE:", error);
    return NextResponse.json({ message: "Gagal menghapus fasilitas." }, { status: 500 });
  }
}
