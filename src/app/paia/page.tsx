'use client';

import Link from 'next/link';
import FastAthleticsLogo from '@/components/FastAthleticsLogo';
import { ShieldCheck, ArrowLeft, Printer, Mail } from 'lucide-react';

export default function PaiaManualPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-30 backdrop-blur print:hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <FastAthleticsLogo size="sm" />
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" /> Print / Save PDF
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Portal
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-6 text-xs leading-relaxed text-slate-300">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            <ShieldCheck className="w-4 h-4" /> Republic of South Africa • Statutory Compliance
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            PAIA Section 51 &amp; POPIA Information Manual
          </h1>
          <p className="text-slate-400">
            Prepared in terms of Section 51 of the Promotion of Access to Information Act 2 of 2000 (&ldquo;PAIA&rdquo;), as amended, read with the Protection of Personal Information Act 4 of 2013 (&ldquo;POPIA&rdquo;).
          </p>
        </div>

        {/* 1. Purpose */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-2">
          <h2 className="text-sm font-bold text-emerald-400">1. Purpose of This Manual</h2>
          <p>
            This Manual provides an outline of the categories of records held by{' '}
            <strong className="text-white">First At Sports Training cc, trading as FAST Athletics AMS</strong>{' '}
            (&ldquo;the Private Body&rdquo;), and explains the procedure to request access to records or exercise data-subject rights under PAIA and POPIA.
          </p>
        </section>

        {/* 2. Key Contact Details */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-emerald-400">2. Entity &amp; Information Officer Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div>
              <span className="text-slate-400 block">Registered Entity Name</span>
              <strong className="text-white">First At Sports Training cc</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Trading Name</span>
              <strong className="text-white">FAST Athletics AMS</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Designated Information Officer</span>
              <strong className="text-white">Alroy Dixon</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Principal Place of Business</span>
              <strong className="text-white">Cape Town, Western Cape, South Africa</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Official Email Address</span>
              <a href="mailto:info@teamfast.co.za" className="text-emerald-400 font-semibold hover:underline">
                info@teamfast.co.za
              </a>
            </div>
            <div>
              <span className="text-slate-400 block">Platform Website</span>
              <strong className="text-white">https://ams.teamfast.co.za</strong>
            </div>
          </div>
        </section>

        {/* 3. Information Regulator */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-2">
          <h2 className="text-sm font-bold text-emerald-400">3. Guide of the Information Regulator (South Africa)</h2>
          <p>
            The Information Regulator has compiled a guide in terms of Section 10 of PAIA to assist persons wishing to exercise any right contemplated in PAIA and POPIA. Enquiries may be directed to:
          </p>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-[11px] space-y-1">
            <div><strong className="text-white">The Information Regulator (South Africa)</strong></div>
            <div>JD House, 27 Stiemens Street, Braamfontein, Johannesburg, 2001</div>
            <div>Website: <span className="text-sky-400">https://inforegulator.org.za</span> • Email: <span className="text-sky-400">enquiries@inforegulator.org.za</span></div>
          </div>
        </section>

        {/* 4. Applicable Legislation */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-2">
          <h2 className="text-sm font-bold text-emerald-400">4. Records Held in Accordance with Legislation</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Close Corporations Act 69 of 1984</li>
            <li>Protection of Personal Information Act 4 of 2013 (&ldquo;POPIA&rdquo;)</li>
            <li>Promotion of Access to Information Act 2 of 2000 (&ldquo;PAIA&rdquo;)</li>
            <li>Electronic Communications and Transactions Act 25 of 2002 (&ldquo;ECTA&rdquo;)</li>
            <li>Income Tax Act 58 of 1962 &amp; Tax Administration Act 28 of 2011</li>
          </ul>
        </section>

        {/* 5. Categories of Records & POPIA Processing */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-emerald-400">5. Subjects &amp; Categories of Personal Information Processed (POPIA)</h2>
          <div className="space-y-2">
            <div>
              <strong className="text-white">5.1 Athletes (School U7–U19, Club, Senior &amp; Independent):</strong>{' '}
              Full name, email address, phone/WhatsApp number, age, grade/division, gender category, competition results, APE/WA points, training logs, S&amp;C prescriptions, fitness/biomechanics test metrics, daily wellness scores, and injury/rehabilitation records.
            </div>
            <div>
              <strong className="text-white">5.2 Coaches, Medical Practitioners &amp; Program Managers:</strong>{' '}
              Full name, contact details, coaching discipline or clinical specialty, school/club affiliation, and squad/license key assignments.
            </div>
            <div>
              <strong className="text-white">5.3 Special Personal Information &amp; Children&apos;s Data (Sections 26–35 of POPIA):</strong>{' '}
              Health/medical rehabilitation status and minor athlete data are processed strictly with explicit consent (including parent/guardian/school consent for minors), restricted via role-based access control and Row-Level Security (RLS), and never sold to third parties.
            </div>
            <div>
              <strong className="text-white">5.4 Purpose of Processing &amp; Cross-Border Cloud Hosting:</strong>{' '}
              Data is processed solely to deliver athlete performance management, team selection, S&amp;C programming, and injury prevention. Cloud database and application infrastructure are hosted on SOC 2-compliant cloud providers with TLS encryption in transit and encryption at rest. Subscription payments for Independent Pro Athletes are processed securely via Payfast (by Network); First At Sports Training cc does not store card numbers or banking credentials.
            </div>
          </div>
        </section>

        {/* 6. Request Procedure */}
        <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-2">
          <h2 className="text-sm font-bold text-emerald-400">6. Procedure to Request Access, Correction or Deletion</h2>
          <p>
            To request access to a record under PAIA (Form 2) or request correction/deletion of personal information under Section 24 of POPIA, submit a written request specifying the right exercised and sufficient particulars to identify the record to the Information Officer:
          </p>
          <div className="pt-2">
            <a
              href="mailto:info@teamfast.co.za?subject=PAIA%20%2F%20POPIA%20Information%20Request%20-%20FAST%20Athletics%20AMS"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
            >
              <Mail className="w-3.5 h-3.5" /> Submit PAIA / POPIA Request to info@teamfast.co.za
            </a>
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            The Information Officer will respond within 30 calendar days of receipt in accordance with Section 56 of PAIA. This Manual is reviewed and updated annually by First At Sports Training cc.
          </p>
        </section>
      </main>
    </div>
  );
}
