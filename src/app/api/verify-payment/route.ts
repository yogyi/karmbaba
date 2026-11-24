import { NextResponse } from "next/server";
import { getRazorpayKeys, verifyPaymentSignature } from "@/lib/razorpay";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderId = String(body?.razorpay_order_id || "");
    const paymentId = String(body?.razorpay_payment_id || "");
    const signature = String(body?.razorpay_signature || "");
    const demo = Boolean(body?.demo);

    if (demo || orderId.startsWith("order_demo_")) {
      return NextResponse.json({
        ok: true,
        demo: true,
        message: "Demo payment accepted. Configure Razorpay keys for live checkout.",
      });
    }

    const { configured } = getRazorpayKeys();
    if (!configured) {
      return NextResponse.json(
        { ok: false, message: "Razorpay is not configured." },
        { status: 400 },
      );
    }

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { ok: false, message: "Missing payment details." },
        { status: 400 },
      );
    }

    const valid = verifyPaymentSignature({ orderId, paymentId, signature });
    if (!valid) {
      return NextResponse.json(
        { ok: false, message: "Payment verification failed." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      ok: true,
      paymentId,
      orderId,
      message: "Payment verified. Welcome to Karm Baba.",
    });
  } catch (error) {
    console.error("verify-payment failed", error);
    return NextResponse.json(
      { ok: false, message: "Could not verify payment." },
      { status: 500 },
    );
  }
}
