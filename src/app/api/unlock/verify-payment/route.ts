import { NextResponse, type NextRequest } from "next/server";
import { getApiSession } from "@/server/auth-helpers";
import { settlePayment, type RazorpayResult } from "@/server/payments";

export async function POST(request: NextRequest) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as RazorpayResult & {
    type?: "card" | "invite";
    inviteId?: string;
  };

  try {
    const result = await settlePayment(session.user.id, body, body.inviteId);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({ success: true, status: "unlocked" });
  } catch (error) {
    console.error("[Unlock] Verify payment error:", error);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 },
    );
  }
}
