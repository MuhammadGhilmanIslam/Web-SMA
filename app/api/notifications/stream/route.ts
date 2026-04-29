import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const userId = searchParams.get("userId");

  if (!userId) {
    return new Response("userId required", { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      // Send initial unread count
      const unread = await prisma.notification.count({
        where: { userId, isRead: false },
      });
      send({ type: "init", unreadCount: unread });

      // Poll every 15 seconds for new notifications
      const interval = setInterval(async () => {
        try {
          const count = await prisma.notification.count({
            where: { userId, isRead: false },
          });
          const latest = await prisma.notification.findMany({
            where: { userId, isRead: false },
            orderBy: { createdAt: "desc" },
            take: 5,
          });
          send({ type: "update", unreadCount: count, latest });
        } catch {
          // Connection might be closed
        }
      }, 15000);

      // Cleanup on close
      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
