import { prisma } from "@/lib/db";

export async function checkTeacherConflict(teacherName: string, dayOfWeek: string, startTime: string, endTime: string, excludeId?: string) {
  const schedules = await prisma.schedule.findMany({
    where: {
      teacherName,
      dayOfWeek,
      id: excludeId ? { not: excludeId } : undefined,
    },
  });

  for (const s of schedules) {
    // Check if time overlaps
    if (
      (startTime >= s.startTime && startTime < s.endTime) ||
      (endTime > s.startTime && endTime <= s.endTime) ||
      (startTime <= s.startTime && endTime >= s.endTime)
    ) {
      return { conflict: true, detail: s };
    }
  }
  return { conflict: false };
}

export async function checkRoomConflict(roomNumber: string, dayOfWeek: string, startTime: string, endTime: string, excludeId?: string) {
  if (!roomNumber) return { conflict: false };
  
  const schedules = await prisma.schedule.findMany({
    where: {
      roomNumber,
      dayOfWeek,
      id: excludeId ? { not: excludeId } : undefined,
    },
  });

  for (const s of schedules) {
    if (
      (startTime >= s.startTime && startTime < s.endTime) ||
      (endTime > s.startTime && endTime <= s.endTime) ||
      (startTime <= s.startTime && endTime >= s.endTime)
    ) {
      return { conflict: true, detail: s };
    }
  }
  return { conflict: false };
}

export function generateEmptyScheduleGrid() {
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const timeSlots = [
    { start: "07:00", end: "07:45" },
    { start: "07:45", end: "08:30" },
    { start: "08:30", end: "09:15" },
    { start: "09:15", end: "09:45" }, // Istirahat
    { start: "09:45", end: "10:30" },
    { start: "10:30", end: "11:15" },
    { start: "11:15", end: "12:00" },
    { start: "12:00", end: "12:45" }, // Istirahat
    { start: "12:45", end: "13:30" },
    { start: "13:30", end: "14:15" },
    { start: "14:15", end: "15:00" },
  ];

  return { days, timeSlots };
}
