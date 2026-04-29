// /api/contact/route.ts — API Pesan Kontak
// POST: Validasi dan simpan pesan ke database, kirim notifikasi email (opsional)

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subjek terlalu singkat"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = contactSchema.parse(body);

    // Simpan ke database
    const msg = await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
      },
    });

    // TODO: Kirim email notifikasi ke admin menggunakan Nodemailer/Resend
    // Contoh implementasi:
    // await sendEmail({
    //   to: "admin@smabinabangsa.sch.id",
    //   subject: `[Pesan Baru] ${data.subject}`,
    //   html: `<p>Pesan dari ${data.name} (${data.email})</p><p>${data.message}</p>`,
    // });

    return NextResponse.json(
      { message: "Pesan berhasil dikirim!", data: { id: msg.id } },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Contact API Error:", error);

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
