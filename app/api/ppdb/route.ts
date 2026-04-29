// /api/ppdb/route.ts — API Pendaftaran PPDB
// POST: Validasi, generate nomor registrasi, simpan ke database

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

// Zod schema — validasi server-side
const ppdbApiSchema = z.object({
  fullName: z.string().min(3, "Nama minimal 3 karakter"),
  nisn: z.string().length(10, "NISN harus 10 digit").regex(/^\d+$/, "NISN hanya angka"),
  birthPlace: z.string().min(3),
  birthDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Tanggal tidak valid"),
  gender: z.enum(["MALE", "FEMALE"]),
  address: z.string().min(10, "Alamat terlalu singkat"),
  previousSchool: z.string().min(3),
  parentName: z.string().min(3),
  parentPhone: z.string().min(10).regex(/^\d+$/),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = ppdbApiSchema.parse(body);

    // Cek NISN duplikat
    const existing = await prisma.pPDBRegistration.findUnique({
      where: { nisn: data.nisn },
    });

    if (existing) {
      return NextResponse.json(
        { message: "NISN ini sudah terdaftar sebelumnya." },
        { status: 400 }
      );
    }

    // Generate nomor registrasi: PPDB-2026-0001
    const year = new Date().getFullYear();
    const count = await prisma.pPDBRegistration.count();
    const seq = (count + 1).toString().padStart(4, "0");
    const registrationNo = `PPDB-${year}-${seq}`;

    // Simpan ke database
    const reg = await prisma.pPDBRegistration.create({
      data: {
        registrationNo,
        fullName: data.fullName,
        nisn: data.nisn,
        birthPlace: data.birthPlace,
        birthDate: new Date(data.birthDate),
        gender: data.gender,
        address: data.address,
        previousSchool: data.previousSchool,
        parentName: data.parentName,
        parentPhone: data.parentPhone,
        status: "PENDING",
      },
    });

    return NextResponse.json(
      { message: "Pendaftaran berhasil!", data: { registrationNo: reg.registrationNo } },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("PPDB API Error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Data tidak valid", errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Terjadi kesalahan internal server." },
      { status: 500 }
    );
  }
}
