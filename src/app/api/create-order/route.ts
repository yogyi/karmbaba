import { NextResponse } from "next/server";
import { resolvePricePaise } from "@/lib/pricing";
import { getRazorpayClient, getRazorpayKeys } from "@/lib/razorpay";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const role = String(body?.role || "Seller");
    if (role.toLowerCase() === "buyer") {
      return NextResponse.json({
        ok: true,
        free: true,
        message: "Buyer registration is free.",
      });
    }

    const pricing = resolvePricePaise(body?.coupon);
    const { keyId, configured } = getRazorpayKeys();

    if (!configured) {
      // Local / publish fallback so the form still works before secrets are set.
      return NextResponse.json({
        ok: true,
        demo: true,
        keyId: keyId || "rzp_test_demo",
        orderId: `order_demo_${Date.now()}`,
        amount: pricing.amountPaise,
        currency: "INR",
        couponApplied: pricing.couponApplied,
        coupon: pricing.coupon,
        label: pricing.label,
        message:
          "Razorpay keys not configured yet — demo order created. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to take live payments.",
      });
    }

    const razorpay = getRazorpayClient();
    const receipt = `kb_${Date.now().toString(36)}`.slice(0, 40);
    const order = await razorpay.orders.create({
      amount: pricing.amountPaise,
      currency: "INR",
      receipt,
      notes: {
        role: "Seller",
        plan: "monthly",
        coupon: pricing.coupon || "",
        name: String(body?.name || "").slice(0, 100),
        business: String(body?.business || "").slice(0, 100),
        email: String(body?.email || "").slice(0, 100),
        phone: String(body?.phone || "").slice(0, 30),
        gstin: String(body?.gstin || "").slice(0, 20),
      },
    });

    return NextResponse.json({
      ok: true,
      demo: false,
      keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      couponApplied: pricing.couponApplied,
      coupon: pricing.coupon,
      label: pricing.label,
    });
  } catch (error) {
    console.error("create-order failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "Could not create payment order.",
      },
      { status: 500 },
    );
  }
}
