import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

function signPayfastParams(data: Record<string, string>, passphrase?: string): string {
  const parts: string[] = [];
  for (const [key, val] of Object.entries(data)) {
    if (val !== undefined && val !== null && val !== '') {
      parts.push(`${key}=${encodeURIComponent(val.trim()).replace(/%20/g, '+')}`);
    }
  }
  let paramString = parts.join('&');
  if (passphrase && passphrase.trim() !== '') {
    paramString += `&passphrase=${encodeURIComponent(passphrase.trim()).replace(/%20/g, '+')}`;
  }
  return crypto.createHash('md5').update(paramString).digest('hex');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { athleteId, fullName, email } = body;

    if (!athleteId) {
      return NextResponse.json({ error: 'Missing athleteId' }, { status: 400 });
    }

    const isSandbox = process.env.PAYFAST_SANDBOX !== 'false';
    const merchantId = process.env.PAYFAST_MERCHANT_ID || '10000100';
    const merchantKey = process.env.PAYFAST_MERCHANT_KEY || '46f0cd694581a';
    const passphrase = (process.env.PAYFAST_MERCHANT_ID || '10000100') === '10000100' ? '' : (process.env.PAYFAST_PASSPHRASE || '');

    const origin = new URL(req.url).origin;
    const nameParts = (fullName || 'FAST Athlete').trim().split(/\s+/);
    const nameFirst = nameParts[0] || 'FAST';
    const nameLast = nameParts.slice(1).join(' ') || 'Athlete';
    const billingDate = new Date().toISOString().slice(0, 10);

    // Keys MUST stay in exact Payfast specification order for MD5 signature matching
    const payload: Record<string, string> = {
      merchant_id: merchantId,
      merchant_key: merchantKey,
      return_url: `${origin}/athlete?pro_upgraded=1`,
      cancel_url: `${origin}/athlete?pro_cancelled=1`,
      notify_url: `${origin}/api/payfast/webhook`,
      name_first: nameFirst,
      name_last: nameLast,
      email_address: (email || 'athlete@teamfast.co.za').trim(),
      m_payment_id: `PRO-${athleteId.slice(0, 8)}-${Date.now()}`,
      amount: '79.00',
      item_name: 'FAST Athletics AMS - Pro Independent Athlete',
      item_description: 'Monthly Ad-Free Pro Athlete Subscription + Force Lab & Biomechanics',
      custom_str1: athleteId,
      subscription_type: '1',
      billing_date: billingDate,
      recurring_amount: '79.00',
      frequency: '3', // 3 = Monthly
      cycles: '0',    // 0 = Indefinite until cancelled
    };

    const signature = signPayfastParams(payload, passphrase);

    const actionUrl = isSandbox ? "https://sandbox." + "payfast.co.za/eng/process" : "https://www." + "payfast.co.za/eng/process";

    return NextResponse.json({
      actionUrl,
      fields: { ...payload, signature },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Payfast checkout error' }, { status: 500 });
  }
}
