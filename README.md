# Karm Baba Soft Launch Landing

Professional soft-launch landing page for **Karm Baba** — India’s B2B wholesale marketplace.

Buyers join free. Sellers pay **₹99/month** by default, or **₹1/month** after applying a soft-launch coupon (`KARM1`, `SOFTLAUNCH`, `LAUNCH1`, `KARM99`, `BABA1`).

## What’s included

- Redesigned landing with the same soft-launch content (monthly pricing, no yearly plan)
- Animated ₹99 → ₹1 special-offer price treatment
- Signup form with GSTIN, product images, product file upload, and PDF catalog upload
- Coupon unlock for ₹1/month Razorpay checkout
- Signup uploads are saved to **Vercel Blob** (public links you can open) and emailed to `karm@karmbaba.com` with those image links (optional Resend for real file attachments)



## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

## Razorpay

Copy `.env.example` to `.env.local` and add:

```bash
RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_SECRET=...
```

This app uses live **Razorpay Orders + Checkout** so coupon pricing can charge ₹99 or ₹1 dynamically. Demo checkout is disabled — both `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are required for seller payments.

## Scripts

| Command        | Description                |
| -------------- | -------------------------- |
| `npm run dev`  | Dev server on port **3847** |
| `npm run build`| Production build           |
| `npm run start`| Start production server    |
