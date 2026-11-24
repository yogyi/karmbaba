/** Soft-launch seller pricing in INR paise (Razorpay amounts). */
export const BASE_PRICE_PAISE = 9900; // ₹99 / month
export const COUPON_PRICE_PAISE = 100; // ₹1 / month

export const VALID_COUPONS = [
  "KARM1",
  "SOFTLAUNCH",
  "LAUNCH1",
  "KARM99",
  "BABA1",
] as const;

export type CouponCode = (typeof VALID_COUPONS)[number];

export function normalizeCoupon(code: string | null | undefined): string {
  return (code || "").trim().toUpperCase().replace(/\s+/g, "");
}

export function isValidCoupon(code: string | null | undefined): boolean {
  const normalized = normalizeCoupon(code);
  return (VALID_COUPONS as readonly string[]).includes(normalized);
}

export function resolvePricePaise(coupon?: string | null): {
  amountPaise: number;
  amountRupees: number;
  couponApplied: boolean;
  coupon: string | null;
  label: string;
} {
  const normalized = normalizeCoupon(coupon);
  const couponApplied = isValidCoupon(normalized);
  const amountPaise = couponApplied ? COUPON_PRICE_PAISE : BASE_PRICE_PAISE;
  return {
    amountPaise,
    amountRupees: amountPaise / 100,
    couponApplied,
    coupon: couponApplied ? normalized : null,
    label: couponApplied ? "₹1/mo special offer" : "₹99/mo seller plan",
  };
}

export const CATEGORIES = [
  "Textiles & Fabrics",
  "Apparel & Garments",
  "Electronics",
  "Electrical & Lighting",
  "Agriculture & Agro",
  "Food & Beverages",
  "Machinery & Tools",
  "Industrial Equipment",
  "Chemicals & Pharma",
  "Healthcare & Medical",
  "Automotive & Auto Parts",
  "Home & Living",
  "Furniture & Furnishings",
  "Building & Construction",
  "Hardware & Fasteners",
  "Plastics & Packaging",
  "Metals & Alloys",
  "Jewellery & Gems",
  "Handicrafts & Gift Items",
  "Beauty & Personal Care",
  "IT & Computer Hardware",
  "Renewable Energy & Solar",
  "Leather & Footwear",
  "Other",
] as const;
