import "server-only";
import { getAnimatedInvitePrice } from "@/lib/pricing";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { getStorePriceInCents, getTemplateById } from "@/lib/template-data";
import {
  getInvitePaidAmount,
  getPaymentByRazorpayOrder,
  redeemTemplatePurchase,
  unlockInviteById,
  updatePaymentRazorpayId,
  updatePaymentStatus,
} from "@/server/db/queries/payment";
import { getInviteById, getUnpaidInviteByTemplate } from "@/server/db/queries/wedding";

type Failure = { ok: false; status: number; error: string };

type StoredPayment = NonNullable<Awaited<ReturnType<typeof getPaymentByRazorpayOrder>>>;

export interface RazorpayResult {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
}

interface OrderRequest {
  purpose: "animated_invite" | "invite_unlock" | "template_purchase";
  inviteId?: string;
  templateId?: string;
}

interface PricedOrder {
  ok: true;
  amount: number;
  inviteId?: string;
  itemData: Record<string, unknown>;
}

const fail = (status: number, error: string): Failure => ({ ok: false, status, error });

const invitePrice = (templateId: string) => getAnimatedInvitePrice("CA", templateId);

export async function priceOrder(
  userId: string,
  order: OrderRequest,
): Promise<PricedOrder | Failure> {
  if (order.purpose === "template_purchase") {
    const template = order.templateId ? getTemplateById(order.templateId) : undefined;
    if (!template) return fail(404, "Template not found");
    return {
      ok: true,
      amount: getStorePriceInCents(template),
      itemData: {
        templateId: template.id,
        templateName: template.name,
        templateCategory: template.category,
        templatePrice: template.price,
      },
    };
  }

  if (!order.inviteId) return fail(400, "inviteId is required for invite payments");
  const invite = await getInviteById(order.inviteId, userId);
  if (!invite) return fail(404, "Invite not found");
  if (invite.isPaid) return fail(409, "This invitation is already active");
  return {
    ok: true,
    amount: invitePrice(invite.templateId),
    inviteId: invite.id,
    itemData: { templateId: invite.templateId },
  };
}

async function deliver(userId: string, payment: StoredPayment) {
  const templateId = payment.itemData?.templateId;
  const paidTemplateId = typeof templateId === "string" ? templateId : undefined;

  if (payment.purpose === "template_purchase") {
    if (!paidTemplateId || payment.inviteId) return;
    const invite = await getUnpaidInviteByTemplate(userId, paidTemplateId);
    if (invite) await redeemTemplatePurchase(userId, invite.id, paidTemplateId);
    return;
  }

  if (payment.purpose !== "animated_invite" && payment.purpose !== "invite_unlock") return;
  if (!payment.inviteId) return;
  const invite = await getInviteById(payment.inviteId, userId);
  if (!invite || invite.isPaid) return;
  const isUnderpaid = invitePrice(invite.templateId) > payment.amount;
  await unlockInviteById(invite.id, userId, isUnderpaid ? paidTemplateId : undefined);
}

export async function settlePayment(
  userId: string,
  result: RazorpayResult,
  expectedInviteId?: string,
): Promise<{ ok: true; payment: StoredPayment } | Failure> {
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId } = result;
  if (!orderId || !paymentId || !result.razorpay_signature) {
    return fail(400, "Missing Razorpay payment data");
  }
  if (!verifyRazorpaySignature(orderId, paymentId, result.razorpay_signature)) {
    return fail(400, "Invalid payment signature");
  }

  const payment = await getPaymentByRazorpayOrder(orderId);
  if (payment?.userId !== userId) return fail(404, "Payment not found");
  if (payment.status === "refunded") return fail(409, "This payment was refunded");
  if (expectedInviteId && payment.inviteId !== expectedInviteId) {
    return fail(403, "This payment is for a different invitation");
  }

  await updatePaymentStatus(payment.id, "completed");
  await updatePaymentRazorpayId(payment.id, paymentId);
  await deliver(userId, payment);
  return { ok: true, payment };
}

export async function getTemplateChangeLimit(
  invite: { id: string; isPaid: boolean; templateId: string },
  nextTemplateId: string | undefined,
) {
  if (!invite.isPaid || !nextTemplateId || nextTemplateId === invite.templateId) return null;
  const covered = (await getInvitePaidAmount(invite.id)) ?? invitePrice(invite.templateId);
  const required = invitePrice(nextTemplateId);
  return required > covered ? { covered, required } : null;
}
