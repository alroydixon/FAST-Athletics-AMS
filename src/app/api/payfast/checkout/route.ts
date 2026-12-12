import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function pfEncode(val: string): string {
  return encodeURIComponent(val.trim())
    .replace(/!/g, "%21")
    .replace(/'/g, "%27")
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29")
    .replace(/\*/g, "%2A")
    .replace(/%20/g, "+");
}

type PlanTier = "athlete_pro" | "coach_starter" | "coach_squad" | "coach_pro";

const TIERS: Record<PlanTier, { isCoach: boolean; prefix: string; name: string; baseMo: number; baseYr: number; baseSeats: number; maxSeats: number; extraMo: number }> = {
  athlete_pro: { isCoach: false, prefix: "PRO", name: "Athlete Pro", baseMo: 99, baseYr: 990, baseSeats: 1, maxSeats: 1, extraMo: 0 },
  coach_starter: { isCoach: true, prefix: "COACH-STR", name: "Coach Starter", baseMo: 375, baseYr: 3750, baseSeats: 5, maxSeats: 15, extraMo: 75 },
  coach_squad: { isCoach: true, prefix: "COACH-SQD", name: "Coach Squad", baseMo: 975, baseYr: 9750, baseSeats: 15, maxSeats: 25, extraMo: 65 },
  coach_pro: { isCoach: true, prefix: "COACH-PRO", name: "Coach Pro", baseMo: 1650, baseYr: 16500, baseSeats: 30, maxSeats: 50, extraMo: 55 },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { athleteId, coachId, fullName, email, planType, planTier, billingCycle = "monthly", extraSeats = 0 } = body;

    const resolvedTier: PlanTier =
      planTier && planTier in TIERS
        ? (planTier as PlanTier)
        : planType === "coach" || Boolean(coachId)
        ? "coach_starter"
        : "athlete_pro";

    const cfg = TIERS[resolvedTier];
    const targetId = cfg.isCoach ? coachId : athleteId;
    if (!targetId) return NextResponse.json({ error: "Missing profile ID" }, { status: 400 });

    const isAnnual = billingCycle === "annual";
    const maxExtra = Math.max(0, cfg.maxSeats - cfg.baseSeats);
    const clampedExtra = cfg.isCoach ? Math.min(Math.max(0, Math.floor(Number(extraSeats) || 0)), maxExtra) : 0;
    const totalSeats = cfg.baseSeats + clampedExtra;
    const totalRand = isAnnual ? cfg.baseYr + clampedExtra * cfg.extraMo * 10 : cfg.baseMo + clampedExtra * cfg.extraMo;
    const amountStr = totalRand.toFixed(2);

    const isSandbox = process.env.PAYFAST_SANDBOX !== "false";
    const merchantId = (process.env.PAYFAST_MERCHANT_ID || "10000100").trim();
    const merchantKey = (process.env.PAYFAST_MERCHANT_KEY || "46f0cd694581a").trim();
    const passphrase = (process.env.PAYFAST_PASSPHRASE || (merchantId === "10000100" ? "jt7NOE43FZPn" : "")).trim();

    const origin = new URL(req.url).origin;
    const parts = (fullName || (cfg.isCoach ? "FAST Coach" : "FAST Athlete")).trim().split(/\s+/);
    const nameFirst = parts[0] || "FAST";
    const nameLast = parts.slice(1).join(" ") || (cfg.isCoach ? "Coach" : "Athlete");
    const billingDate = new Date().toISOString().slice(0, 10);
    const seatNote = cfg.isCoach ? ` (${totalSeats} Athlete Seats)` : "";

    const entries: [string, string][] = [
      ["merchant_id", merchantId],
      ["merchant_key", merchantKey],
      ["return_url", `${origin}/${cfg.isCoach ? "coach" : "athlete"}?pro_upgraded=1&tier=${resolvedTier}`],
      ["cancel_url", `${origin}/${cfg.isCoach ? "coach" : "athlete"}?pro_cancelled=1`],
      ["notify_url", `${origin}/api/payfast/webhook`],
      ["name_first", nameFirst],
      ["name_last", nameLast],
      ["email_address", (email || "athlete@teamfast.co.za").trim()],
      ["m_payment_id", `${cfg.prefix}-${targetId.slice(0, 8)}-${Date.now()}`],
      ["amount", amountStr],
      ["item_name", `FAST Athletics AMS ${cfg.name}${seatNote} (${isAnnual ? "Annual" : "Monthly"})`],
      ["item_description", `${isAnnual ? "Annual" : "Monthly"} Subscription - ${cfg.name}${seatNote}`],
      ["custom_str1", targetId],
      ["custom_str2", resolvedTier],
      ["custom_str3", String(totalSeats)],
      ["subscription_type", "1"],
      ["billing_date", billingDate],
      ["recurring_amount", amountStr],
      ["frequency", isAnnual ? "6" : "3"],
      ["cycles", "0"],
    ];

    let paramString = entries.filter(([, v]) => v !== "").map(([k, v]) => `${k}=${pfEncode(v)}`).join("&");
    if (passphrase !== "") paramString += `&passphrase=${pfEncode(passphrase)}`;

    const signature = crypto.createHash("md5").update(paramString).digest("hex");
    const orderedFields: [string, string][] = [...entries, ["signature", signature]];
    const actionUrl = isSandbox ? "https://sandbox.payfast.co.za/eng/process" : "https://www.payfast.co.za/eng/process";

    return NextResponse.json({ actionUrl, orderedFields });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Payfast checkout error" }, { status: 500 });
  }
}
