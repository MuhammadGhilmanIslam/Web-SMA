import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendWhatsApp } from "@/lib/whatsapp";
import { createNotification } from "@/lib/notifications";

// Vercel Cron — billing reminder for overdue SPP
// Add to vercel.json: { "crons": [{ "path": "/api/cron/billing-reminder", "schedule": "0 8 * * *" }] }
export async function GET() {
  try {
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    // Find unpaid bills for current month
    const unpaidBills = await prisma.paymentBill.findMany({
      where: {
        status: "UNPAID",
        month: currentMonth,
        year: currentYear,
      },
      include: {
        student: { select: { name: true, parentPhone: true, userId: true } },
      },
    });

    let sent = 0;
    for (const bill of unpaidBills) {
      // Create in-app notification
      await createNotification({
        userId: bill.student.userId,
        title: "Reminder Pembayaran SPP",
        message: `SPP bulan ${currentMonth}/${currentYear} sebesar Rp ${bill.amount.toLocaleString("id-ID")} belum dibayar.`,
        type: "billing",
        link: "/portal/tagihan",
      });

      // Send WhatsApp if phone available
      if (bill.student.parentPhone) {
        await sendWhatsApp(
          bill.student.parentPhone,
          `🔔 *Reminder SPP*\n\nYth. Orang Tua/Wali dari ${bill.student.name},\n\nSPP bulan ${currentMonth}/${currentYear} sebesar Rp ${bill.amount.toLocaleString("id-ID")} belum dibayar.\n\nMohon segera melakukan pembayaran.\n\n— SMA Bina Bangsa`
        );
        sent++;
      }

      // Mark as overdue if past 10th
      if (now.getDate() > 10) {
        await prisma.paymentBill.update({
          where: { id: bill.id },
          data: { status: "OVERDUE" },
        });
      }
    }

    return NextResponse.json({ message: `Processed ${unpaidBills.length} bills, sent ${sent} WA.` });
  } catch (error) {
    console.error("Billing Reminder Cron:", error);
    return NextResponse.json({ message: "Gagal." }, { status: 500 });
  }
}
