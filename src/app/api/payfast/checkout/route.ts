import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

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
    const body = await req.json();
    const { athleteId, fullName, email } = body;

    if (!athleteId) {
      return NextResponse.json({ error: 'Missing athleteId' }, { status: 400 });
    }

    const isSandbox = process.env.PAYFAST_SANDBOX !== 'false';
    const merchantId = (process.env.PAYFAST_MERCHANT_ID || '10000100').trim();
    const merchantKey = (process.env.PAYFAST_MERCHANT_KEY || '46f0cd694581a').trim();
    const passphrase = (
      process.env.PAYFAST_PASSPHRASE || (merchantId === '10000100' ? 'jt7NOE43FZPn' : '')
    ).trim();

    const origin = new URL(req.url).origin;
    const nameParts = (fullName || 'FAST Athlete').trim().split(/\s+/);
    const nameFirst = nameParts[0] || 'FAST';
    const nameLast = nameParts.slice(1).join(' ') || 'Athlete';
    const billingDate = new Date().toISOString().slice(0, 10);

    // Ordered entries array guarantees exact key order matches HTML form submission
    const entries: [string, string][] = [
      ['merchant_id', merchantId],
      ['merchant_key', merchantKey],
      ['return_url', `${origin}/athlete?pro_upgraded=1`],
      ['cancel_url', `${origin}/athlete?pro_cancelled=1`],
      ['notify_url', `${origin}/api/payfast/webhook`],
      ['name_first', nameFirst],
      ['name_last', nameLast],
      ['email_address', (email || 'athlete@teamfast.co.za').trim()],
      ['m_payment_id', `PRO-${athleteId.slice(0, 8)}-${Date.now()}`],
      ['amount', '79.00'],
      ['item_name', 'FAST Athletics AMS Pro Athlete'],
      ['item_description', 'Monthly Ad-Free Pro Athlete Subscription'],
      ['custom_str1', athleteId],
      ['subscription_type', '1'],
      ['billing_date', billingDate],
      ['recurring_amount', '79.00'],
      ['frequency', '3'],
      ['cycles', '0'],
    ];

    let paramString = entries
      .filter(([, v]) => v !== '')
      .map(([k, v]) => `${k}=${pfEncode(v)}`)
      .join('&');

    if (passphrase !== '') {
      paramString += `&passphrase=${pfEncode(passphrase)}`;
    }

    const signature = crypto.createHash('md5').update(paramString).digest('hex');

    const fields: Record<string, string> = Object.fromEntries(entries);
    fields.signature = signature;

    const actionUrl = isSandbox
      ? 'https://sandbox.' + 'payfast.co.za/eng/process'
      : 'https://www.' + 'payfast.co.za/eng/process';

    return NextResponse.json({ actionUrl, fields });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Payfast checkout error' }, { status: 500 });
  }
}
