import { NextResponse } from "next/server";
import { resolvePricePaise } from "@/lib/pricing";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = resolvePricePaise(body?.code);
    if (!result.couponApplied) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid coupon. Try KARM1 or SOFTLAUNCH.",
          ...resolvePricePaise(null),
        },
        { status: 400 },
      );
    }
    return NextResponse.json({
      ok: true,
      message: "Coupon applied — seller plan unlocked at ₹1/month.",
      ...result,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Could not validate coupon." },
      { status: 400 },
    );
  }
}
