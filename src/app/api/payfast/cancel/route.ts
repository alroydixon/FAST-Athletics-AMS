import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function pfEncode(val: string): string {
  return encodeURIComponent(val.trim())
    .replace(/!/g, '%21')
    .replace(/'/g, '%27')
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
    .replace(/\*/g, '%2A')
    .replace(/%20/g, '+');
}

export async function POST(req: NextRequest) {
  try {
    const { athleteId, payfastToken } = await req.json();
    if (!athleteId) {
      return NextResponse.json({ error: 'Missing athleteId' }, { status: 400 });
    }

    const isSandbox = process.env.PAYFAST_SANDBOX !== 'false';
    const merchantId = (process.env.PAYFAST_MERCHANT_ID || '10063509').trim();
    const passphrase = (process.env.PAYFAST_PASSPHRASE || '').trim();

    // If a Payfast recurring subscription token exists, cancel it on Payfast API
    if (payfastToken && String(payfastToken).trim() !== '') {
      const token = String(payfastToken).trim();
      const timestamp = new Date().toISOString();
      const version = 'v1';

      const headersToSign: Record<string, string> = {
        'merchant-id': merchantId,
        timestamp,
        version,
      };
      if (passphrase) headersToSign.passphrase = passphrase;

      const sigBase = Object.keys(headersToSign)
        .sort()
        .map((k) => `${k}=${pfEncode(headersToSign[k])}`)
        .join('&');

      const signature = crypto.createHash('md5').update(sigBase).digest('hex');

      const apiUrl = isSandbox
        ? `https://payfast.co.za{token}/cancel?testing=true`
        : `https://payfast.co.za{token}/cancel`;

      await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          'merchant-id': merchantId,
          version,
          timestamp,
          signature,
        },
      }).catch(() => null);
    }

    // Revert athlete to Free tier immediately in Supabase
    await supabase.rpc('process_payfast_subscription_itn', {
      p_athlete_id: athleteId,
      p_payment_status: 'CANCELLED',
      p_payfast_token: payfastToken || null,
      p_pf_payment_id: null,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Cancel error' }, { status: 500 });
  }
}
