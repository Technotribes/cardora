import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail, withAdminAccess } from "@/server/admin";
import { getApiSession } from "@/server/auth-helpers";
import { redeemTemplatePurchase } from "@/server/db/queries/payment";
import { createInvite } from "@/server/db/queries/wedding";
import { createWeddingInviteSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body: unknown = await request.json();
  const parsed = createWeddingInviteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const invite = await createInvite(session.user.id, parsed.data);
    if (isAdminEmail(session.user.email)) {
      return NextResponse.json(withAdminAccess(invite, true));
    }
    const activated = await redeemTemplatePurchase(
      session.user.id,
      invite.id,
      invite.templateId,
    );
    return NextResponse.json(activated ?? invite);
  } catch (error) {
    // Handle unique slug constraint violation
    if (error instanceof Error && error.message.includes("unique")) {
      return NextResponse.json(
        { error: "An invite with this slug already exists" },
        { status: 409 },
      );
    }
    throw error;
  }
}
