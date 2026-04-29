import { NextResponse, NextRequest } from "next/server";
import { checkTeacherConflict, checkRoomConflict } from "@/lib/scheduleUtils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const teacherName = searchParams.get("teacherName");
    const roomNumber = searchParams.get("roomNumber");
    const dayOfWeek = searchParams.get("dayOfWeek");
    const startTime = searchParams.get("startTime");
    const endTime = searchParams.get("endTime");
    const excludeId = searchParams.get("excludeId") || undefined;

    if (!dayOfWeek || !startTime || !endTime) {
      return NextResponse.json({ message: "Parameter tidak lengkap." }, { status: 400 });
    }

    if (teacherName) {
      const conflict = await checkTeacherConflict(teacherName, dayOfWeek, startTime, endTime, excludeId);
      if (conflict.conflict) {
        return NextResponse.json({ 
          conflict: true, 
          message: `Guru bentrok dengan jadwal kelas ${conflict.detail?.classId}` 
        });
      }
    }

    if (roomNumber) {
      const conflict = await checkRoomConflict(roomNumber, dayOfWeek, startTime, endTime, excludeId);
      if (conflict.conflict) {
        return NextResponse.json({ 
          conflict: true, 
          message: `Ruang bentrok dengan jadwal kelas ${conflict.detail?.classId}` 
        });
      }
    }

    return NextResponse.json({ conflict: false });
  } catch (error) {
    console.error("Admin Conflict Check GET:", error);
    return NextResponse.json({ message: "Gagal memeriksa konflik." }, { status: 500 });
  }
}
