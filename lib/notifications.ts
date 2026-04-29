import { prisma } from "@/lib/db";

// Create notification for a single user
export async function createNotification(data: {
  userId: string;
  title: string;
  message: string;
  type: string;
  link?: string;
}) {
  return prisma.notification.create({ data });
}

// Create notifications for multiple users at once
export async function createBulkNotifications(data: {
  userIds: string[];
  title: string;
  message: string;
  type: string;
  link?: string;
}) {
  const records = data.userIds.map((userId) => ({
    userId,
    title: data.title,
    message: data.message,
    type: data.type,
    link: data.link || null,
  }));

  return prisma.notification.createMany({ data: records });
}

// Get user IDs by target audience
export async function getUserIdsByTarget(target: string, targetClasses?: string[]) {
  if (target === "all") {
    const users = await prisma.user.findMany({
      where: { role: { in: ["STUDENT", "PARENT"] } },
      select: { id: true },
    });
    return users.map((u) => u.id);
  }

  if (target === "students") {
    const users = await prisma.user.findMany({
      where: { role: "STUDENT" },
      select: { id: true },
    });
    return users.map((u) => u.id);
  }

  if (target === "parents") {
    const users = await prisma.user.findMany({
      where: { role: "PARENT" },
      select: { id: true },
    });
    return users.map((u) => u.id);
  }

  if (target === "class" && targetClasses?.length) {
    const students = await prisma.student.findMany({
      where: { classId: { in: targetClasses } },
      select: { userId: true },
    });
    return students.map((s) => s.userId);
  }

  return [];
}
