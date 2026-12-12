import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const searchParams = new URLSearchParams(rawBody);
    const data: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      data[key] = value;
    });

    const isSandbox = process.env.PAYFAST_SANDBOX !== 'false';
    const expectedMerchantId = (process.env.PAYFAST_MERCHANT_ID || '10063509').trim();

    if (data.merchant_id && data.merchant_id.trim() !== expectedMerchantId) {
      return new NextResponse('Merchant ID mismatch', { status: 400 });
    }

    // Confirm authenticity directly with Payfast's official server-to-server validate endpoint
    const validateUrl = isSandbox
      ? 'https://sandbox.' + 'payfast.co.za/eng/query/validate'
      : 'https://www.' + 'payfast.co.za/eng/query/validate';

    const validateRes = await fetch(validateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: rawBody,
    });
    const validateText = (await validateRes.text()).trim();

    if (validateText !== 'VALID') {
      return new NextResponse(`Payfast validation failed: ${validateText}`, { status: 400 });
    }

    const athleteId = data.custom_str1;
    const paymentStatus = data.payment_status;
    const payfastToken = data.token || null;
    const pfPaymentId = data.pf_payment_id || null;
    const subscriptionTier = data.custom_str2 || null;
    const seatLimit = data.custom_str3 ? parseInt(data.custom_str3, 10) : null;

    if (athleteId && paymentStatus) {
      await supabase.rpc('process_payfast_subscription_itn', {
        p_athlete_id: athleteId,
        p_payment_status: paymentStatus,
        p_payfast_token: payfastToken,
        p_pf_payment_id: pfPaymentId,
        p_subscription_tier: subscriptionTier,
        p_athlete_seat_limit: Number.isFinite(seatLimit) ? seatLimit : null,
      });
    }

    return new NextResponse('OK', { status: 200 });
  } catch {
    return new NextResponse('Webhook error', { status: 500 });
  }
}
