import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail } from "@/server/admin";
import { getApiSession } from "@/server/auth-helpers";

export async function GET(request: NextRequest) {
  const session = await getApiSession(request);
  return NextResponse.json(
    { isAdmin: isAdminEmail(session?.user.email) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
