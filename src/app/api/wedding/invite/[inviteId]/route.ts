import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail, withAdminAccess } from "@/server/admin";
import { getApiSession } from "@/server/auth-helpers";
import { getInviteById, updateInvite, deleteInvite } from "@/server/db/queries/wedding";
import { redeemTemplatePurchase } from "@/server/db/queries/payment";
import { getTemplateChangeLimit } from "@/server/payments";
import { formatCurrency } from "@/lib/pricing";
import { updateWeddingInviteSchema } from "@/lib/validators";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ inviteId: string }> },
) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { inviteId } = await params;
  const invite = await getInviteById(inviteId, session.user.id);

  if (!invite) {
    return NextResponse.json({ error: "Invite not found" }, { status: 404 });
  }

  return NextResponse.json(
    withAdminAccess(invite, isAdminEmail(session.user.email)),
  );
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ inviteId: string }> },
) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { inviteId } = await params;
  const body: unknown = await request.json();
  const parsed = updateWeddingInviteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const current = await getInviteById(inviteId, session.user.id);
  if (!current) {
    return NextResponse.json({ error: "Invite not found" }, { status: 404 });
  }

  const isAdmin = isAdminEmail(session.user.email);
  const limit = isAdmin
    ? null
    : await getTemplateChangeLimit(current, parsed.data.templateId);
  if (limit) {
    return NextResponse.json(
      {
        error: `This template costs ${formatCurrency(limit.required)}, but this invitation was activated for ${formatCurrency(limit.covered)}. Create a new invitation to use it.`,
      },
      { status: 402 },
    );
  }

  const invite = await updateInvite(inviteId, session.user.id, parsed.data);
  if (!invite) {
    return NextResponse.json({ error: "Invite not found" }, { status: 404 });
  }

  if (isAdmin) return NextResponse.json(withAdminAccess(invite, true));

  const activated = invite.isPaid
    ? null
    : await redeemTemplatePurchase(session.user.id, invite.id, invite.templateId);
  return NextResponse.json(activated ?? invite);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ inviteId: string }> },
) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { inviteId } = await params;
  const result = await deleteInvite(inviteId, session.user.id);

  if (!result) {
    return NextResponse.json({ error: "Invite not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
