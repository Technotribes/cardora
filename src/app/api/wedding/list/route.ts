import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail, withAdminAccess } from "@/server/admin";
import { getApiSession } from "@/server/auth-helpers";
import { getUserInvites } from "@/server/db/queries/wedding";

export async function GET(request: NextRequest) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const invites = await getUserInvites(session.user.id);
  const isAdmin = isAdminEmail(session.user.email);
  return NextResponse.json(
    invites.map((invite) => withAdminAccess(invite, isAdmin)),
  );
}
