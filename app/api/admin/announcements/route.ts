import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { createBulkNotifications, getUserIdsByTarget } from "@/lib/notifications";
import { sendBulkWhatsApp } from "@/lib/whatsapp";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const target = searchParams.get("target");

    const where: Record<string, unknown> = {};
    if (target && target !== "semua") where.target = target;
    if (status === "active") {
      where.isPublished = true;
      where.OR = [{ expiresAt: null }, { expiresAt: { gte: new Date() } }];
    } else if (status === "expired") {
      where.expiresAt = { lt: new Date() };
    } else if (status === "draft") {
      where.isPublished = false;
    }

    const data = await prisma.announcement.findMany({
      where,
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Admin Announcements GET:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content, target, targetClasses, isPinned, isPublished, sendWhatsApp: sendWA, expiresAt } = body;

    if (!title || !content) {
      return NextResponse.json({ message: "Judul dan konten wajib diisi." }, { status: 400 });
    }

    const item = await prisma.announcement.create({
      data: {
        title,
        content,
        target: target || "all",
        targetClasses: targetClasses || [],
        isPinned: isPinned || false,
        isPublished: isPublished ?? true,
        sendWhatsApp: sendWA || false,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    // Create in-app notifications if published
    if (isPublished) {
      const userIds = await getUserIdsByTarget(target, targetClasses);
      if (userIds.length > 0) {
        await createBulkNotifications({
          userIds,
          title,
          message: content.substring(0, 200),
          type: "announcement",
          link: "/portal/pengumuman",
        });
      }

      // Send WhatsApp if enabled
      if (sendWA) {
        const students = await prisma.student.findMany({
          where: target === "class" && targetClasses?.length
            ? { classId: { in: targetClasses } }
            : {},
          select: { parentPhone: true, name: true },
        });

        const recipients = students
          .filter((s) => s.parentPhone)
          .map((s) => ({
            phone: s.parentPhone,
            message: `📢 *Pengumuman Sekolah*\n\n*${title}*\n\n${content.substring(0, 300)}${content.length > 300 ? "..." : ""}\n\n— SMA Bina Bangsa`,
          }));

        if (recipients.length > 0) {
          sendBulkWhatsApp(recipients).catch(console.error);
        }
      }
    }

    return NextResponse.json({ message: "Pengumuman berhasil dibuat!", data: item }, { status: 201 });
  } catch (error) {
    console.error("Admin Announcements POST:", error);
    return NextResponse.json({ message: "Gagal membuat pengumuman." }, { status: 500 });
  }
}
