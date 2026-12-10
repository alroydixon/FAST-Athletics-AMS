import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function verifySignature(params: Record<string, string>, receivedSig: string, passphrase?: string): boolean {
  const parts: string[] = [];
  for (const [key, val] of Object.entries(params)) {
    if (key === 'signature') continue;
    if (val !== undefined && val !== null && val !== '') {
      parts.push(`${key}=${encodeURIComponent(val).replace(/%20/g, '+')}`);
    }
  }
  let paramString = parts.join('&');
  if (passphrase && passphrase.trim() !== '') {
    paramString += `&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, '+')}`;
  }
  const expected = crypto.createHash('md5').update(paramString).digest('hex');
  return expected === receivedSig;
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const searchParams = new URLSearchParams(rawBody);
    const data: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      data[key] = value;
    });

    const passphrase = (process.env.PAYFAST_MERCHANT_ID || '10000100') === '10000100' ? '' : (process.env.PAYFAST_PASSPHRASE || '');
    const isValid = verifySignature(data, data.signature || '', passphrase);

    if (!isValid) {
      return new NextResponse('Invalid signature', { status: 400 });
    }

    const athleteId = data.custom_str1;
    const paymentStatus = data.payment_status;
    const payfastToken = data.token || null;
    const pfPaymentId = data.pf_payment_id || null;

    if (athleteId && paymentStatus) {
      await supabase.rpc('process_payfast_subscription_itn', {
        p_athlete_id: athleteId,
        p_payment_status: paymentStatus,
        p_payfast_token: payfastToken,
        p_pf_payment_id: pfPaymentId,
      });
    }

    return new NextResponse('OK', { status: 200 });
  } catch {
    return new NextResponse('Webhook error', { status: 500 });
  }
}
