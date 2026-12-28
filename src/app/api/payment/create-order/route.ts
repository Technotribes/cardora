import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getApiSession } from "@/server/auth-helpers";
import { getRazorpay } from "@/lib/razorpay";
import { createPayment } from "@/server/db/queries/payment";
import { priceOrder } from "@/server/payments";

const CURRENCY = "CAD";

const createOrderSchema = z.object({
  purpose: z.enum(["invite_unlock", "animated_invite", "template_purchase"]),
  inviteId: z.string().optional(),
  payerEmail: z.string().email().optional(),
  templateId: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const session = await getApiSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rawBody: unknown = await request.json();
  const parsed = createOrderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const body = parsed.data;

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return NextResponse.json(
      { error: "Razorpay is not configured" },
      { status: 503 },
    );
  }

  try {
    const priced = await priceOrder(session.user.id, body);
    if (!priced.ok) {
      return NextResponse.json({ error: priced.error }, { status: priced.status });
    }

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: priced.amount,
      currency: CURRENCY,
      receipt: `order_${Date.now()}`,
    });

    await createPayment({
      userId: session.user.id,
      amount: priced.amount,
      currency: CURRENCY,
      paymentMethod: "razorpay",
      razorpayOrderId: order.id,
      status: "pending",
      purpose: body.purpose,
      inviteId: priced.inviteId,
      payerEmail: body.payerEmail ?? session.user.email,
      itemData: priced.itemData,
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("[Payment] Create order error:", error);
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to create payment order", details: message },
      { status: 500 },
    );
  }
}
