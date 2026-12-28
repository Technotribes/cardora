import { NextResponse, type NextRequest } from "next/server";
import { getApiSession } from "@/server/auth-helpers";
import { settlePayment, type RazorpayResult } from "@/server/payments";

export async function POST(request: NextRequest) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as RazorpayResult & { inviteId?: string };

  if (!body.inviteId) {
    return NextResponse.json(
      { error: "Invite ID required" },
      { status: 400 },
    );
  }

  try {
    const result = await settlePayment(session.user.id, body, body.inviteId);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Unlock] Invite unlock error:", error);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 },
    );
  }
}
