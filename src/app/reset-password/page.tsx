'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import FastAthleticsLogo from '@/components/FastAthleticsLogo';
import { KeyRound, CheckCircle2 } from 'lucide-react';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Supabase exchanges the recovery token from the URL hash/code automatically
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') {
        setReady(true);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleUpdatePassword(e: React.FormEvent) {
    e.preventDefault();
    setErrMsg('');

    if (newPassword.length < 6) {
      setErrMsg('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrMsg('Passwords do not match.');
      return;
    }

    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setSaving(false);

    if (error) {
      setErrMsg(error.message);
      return;
    }

    setDone(true);
    setTimeout(() => router.push('/'), 2000);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
        <div className="text-center space-y-2">
          <FastAthleticsLogo size="md" stacked />
          <h1 className="text-base font-bold text-emerald-400 flex items-center justify-center gap-1.5 pt-1">
            <KeyRound className="w-4 h-4" /> Set New Account Password
          </h1>
        </div>

        {done ? (
          <div className="bg-emerald-950/60 border border-emerald-700 rounded-xl p-4 text-center space-y-2 text-xs">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
            <p className="font-bold text-emerald-300 text-sm">Password Updated Successfully!</p>
            <p className="text-slate-300">Redirecting you to Sign In...</p>
          </div>
        ) : (
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            {!ready && (
              <p className="text-xs text-amber-300 bg-amber-950/40 border border-amber-700/50 p-2.5 rounded-lg">
                Verifying your recovery link... If you opened this page directly without clicking an email reset link, request a new link from Sign In.
              </p>
            )}

            <div>
              <label className="block text-xs text-slate-400 mb-1">New Password (min 6 characters)</label>
              <input
                required
                type="password"
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Confirm New Password</label>
              <input
                required
                type="password"
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
              />
            </div>

            {errMsg && (
              <p className="text-xs text-rose-400 bg-rose-950/50 border border-rose-800 p-2 rounded">
                {errMsg}
              </p>
            )}

            <button
              disabled={saving}
              type="submit"
              className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition"
            >
              {saving ? 'Updating Password...' : 'Save New Password'}
            </button>
          </form>
        )}

        <div className="pt-3 border-t border-slate-800 text-center">
          <Link href="/" className="text-xs text-slate-400 hover:text-white">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
