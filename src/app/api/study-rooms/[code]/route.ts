import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getStudyRoomStateForUser } from "@/lib/study-room";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk untuk mengakses ruang mabar." }, { status: 401 });
  }

  const { code } = await context.params;
  const state = await getStudyRoomStateForUser(code, user.id);
  if (!state) {
    return NextResponse.json({ error: "Kode ruang mabar tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(state);
}
