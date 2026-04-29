import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import * as XLSX from "xlsx";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    if (!file) return NextResponse.json({ message: "File tidak ditemukan." }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<Record<string, string>>(sheet);

    let success = 0;
    const errors: { row: number; reason: string }[] = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const rowNum = i + 2; // Excel row (header=1)
      try {
        const nis = String(row.NIS || "").trim();
        const nisn = String(row.NISN || "").trim();
        const name = String(row.Nama || "").trim();
        const gender = String(row.JenisKelamin || row["Jenis Kelamin"] || "MALE").trim();
        const className = String(row.Kelas || "").trim();
        const parentPhone = String(row.NoHPOrtu || row["No HP Ortu"] || "-").trim();
        const parentEmail = String(row.EmailOrtu || row["Email Ortu"] || "").trim();
        const address = String(row.Alamat || "-").trim();
        const birthDate = row.TanggalLahir || row["Tanggal Lahir"] || "2008-01-01";

        if (!nis || !nisn || !name || !className) {
          errors.push({ row: rowNum, reason: "NIS, NISN, Nama, atau Kelas kosong." });
          continue;
        }

        // Check duplicate
        const exists = await prisma.student.findFirst({ where: { OR: [{ nis }, { nisn }] } });
        if (exists) { errors.push({ row: rowNum, reason: `NIS ${nis} atau NISN ${nisn} sudah terdaftar.` }); continue; }

        // Find or create class
        let classRecord = await prisma.class.findUnique({ where: { name: className } });
        if (!classRecord) {
          const gradeLevel = className.split("-")[0] || "X";
          classRecord = await prisma.class.create({ data: { name: className, gradeLevel, homeroomTeacherId: "" } });
        }

        // Create user
        const hashedPw = await bcrypt.hash(nisn, 10);
        const user = await prisma.user.create({ data: { email: nis, password: hashedPw, name, role: "STUDENT" } });

        // Create student
        await prisma.student.create({
          data: {
            nis, nisn, name, gender, birthDate: new Date(birthDate),
            address, parentPhone, parentEmail: parentEmail || `${nis}@siswa.sch.id`,
            classId: classRecord.id, userId: user.id, status: "AKTIF",
          },
        });
        success++;
      } catch (err: unknown) {
        errors.push({ row: rowNum, reason: String((err as Error).message).slice(0, 100) });
      }
    }

    return NextResponse.json({ success, failed: errors.length, errors, total: rows.length });
  } catch (error: unknown) {
    console.error("Import Students:", error);
    return NextResponse.json({ message: "Gagal mengimpor data." }, { status: 500 });
  }
}
