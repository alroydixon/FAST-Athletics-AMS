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

type PlanTier = 'athlete_pro' | 'coach_squad' | 'coach_pro';
type BillingCycle = 'monthly' | 'annual';

const PLAN_CATALOG: Record<
  PlanTier,
  {
    isCoach: boolean;
    prefix: string;
    monthly: { amount: string; itemName: string; description: string };
    annual: { amount: string; itemName: string; description: string };
  }
> = {
  athlete_pro: {
    isCoach: false,
    prefix: 'PRO',
    monthly: {
      amount: '149.00',
      itemName: 'FAST Athletics AMS Athlete Pro (Monthly)',
      description: 'Monthly Ad-Free Independent Athlete Pro Subscription',
    },
    annual: {
      amount: '1490.00',
      itemName: 'FAST Athletics AMS Athlete Pro (Annual)',
      description: 'Annual Ad-Free Independent Athlete Pro Subscription (2 Months Free)',
    },
  },
  coach_squad: {
    isCoach: true,
    prefix: 'COACH-SQD',
    monthly: {
      amount: '799.00',
      itemName: 'FAST Athletics AMS Coach Squad - Up to 10 Athletes (Monthly)',
      description: 'Monthly Independent Coach Squad Subscription (Up to 10 Athletes)',
    },
    annual: {
      amount: '7990.00',
      itemName: 'FAST Athletics AMS Coach Squad - Up to 10 Athletes (Annual)',
      description: 'Annual Independent Coach Squad Subscription (Up to 10 Athletes, 2 Months Free)',
    },
  },
  coach_pro: {
    isCoach: true,
    prefix: 'COACH-PRO',
    monthly: {
      amount: '999.00',
      itemName: 'FAST Athletics AMS Coach Pro - Up to 20 Athletes (Monthly)',
      description: 'Monthly Independent Coach Pro Subscription (Up to 20 Athletes)',
    },
    annual: {
      amount: '9990.00',
      itemName: 'FAST Athletics AMS Coach Pro - Up to 20 Athletes (Annual)',
      description: 'Annual Independent Coach Pro Subscription (Up to 20 Athletes, 2 Months Free)',
    },
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      athleteId,
      coachId,
      fullName,
      email,
      planType,
      planTier,
      billingCycle = 'monthly',
    } = body;

    // Resolve tier (backwards-compatible with older callers passing planType: 'coach')
    const resolvedTier: PlanTier =
      planTier && planTier in PLAN_CATALOG
        ? (planTier as PlanTier)
        : planType === 'coach' || Boolean(coachId)
        ? 'coach_squad'
        : 'athlete_pro';

    const resolvedCycle: BillingCycle = billingCycle === 'annual' ? 'annual' : 'monthly';
    const planConfig = PLAN_CATALOG[resolvedTier];
    const pricing = planConfig[resolvedCycle];
    const isCoachPlan = planConfig.isCoach;
    const targetId = isCoachPlan ? coachId : athleteId;

    if (!targetId) {
      return NextResponse.json({ error: 'Missing profile ID' }, { status: 400 });
    }

    const isSandbox = process.env.PAYFAST_SANDBOX !== 'false';
    const merchantId = (process.env.PAYFAST_MERCHANT_ID || '10000100').trim();
    const merchantKey = (process.env.PAYFAST_MERCHANT_KEY || '46f0cd694581a').trim();
    const passphrase = (
      process.env.PAYFAST_PASSPHRASE || (merchantId === '10000100' ? 'jt7NOE43FZPn' : '')
    ).trim();

    const origin = new URL(req.url).origin;
    const nameParts = (fullName || (isCoachPlan ? 'FAST Coach' : 'FAST Athlete')).trim().split(/\s+/);
    const nameFirst = nameParts[0] || 'FAST';
    const nameLast = nameParts.slice(1).join(' ') || (isCoachPlan ? 'Coach' : 'Athlete');
    const billingDate = new Date().toISOString().slice(0, 10);

    // PayFast subscription frequency: 3 = Monthly, 6 = Annual
    const frequency = resolvedCycle === 'annual' ? '6' : '3';

    // Ordered entries array guarantees exact key order matches HTML form submission
    const entries: [string, string][] = [
      ['merchant_id', merchantId],
      ['merchant_key', merchantKey],
      ['return_url', `${origin}/${isCoachPlan ? 'coach' : 'athlete'}?pro_upgraded=1&tier=${resolvedTier}`],
      ['cancel_url', `${origin}/${isCoachPlan ? 'coach' : 'athlete'}?pro_cancelled=1`],
      ['notify_url', `${origin}/api/payfast/webhook`],
      ['name_first', nameFirst],
      ['name_last', nameLast],
      ['email_address', (email || 'athlete@teamfast.co.za').trim()],
      ['m_payment_id', `${planConfig.prefix}-${targetId.slice(0, 8)}-${Date.now()}`],
      ['amount', pricing.amount],
      ['item_name', pricing.itemName],
      ['item_description', pricing.description],
      ['custom_str1', targetId],
      ['custom_str2', resolvedTier],
      ['custom_str3', resolvedCycle],
      ['subscription_type', '1'],
      ['billing_date', billingDate],
      ['recurring_amount', pricing.amount],
      ['frequency', frequency],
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
    const orderedFields: [string, string][] = [...entries, ['signature', signature]];

    const actionUrl = isSandbox
      ? 'https://payfast.co.za'
      : 'https://www.payfast.co.za/eng/process';

    return NextResponse.json({ actionUrl, orderedFields });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Payfast checkout error' }, { status: 500 });
  }
}
