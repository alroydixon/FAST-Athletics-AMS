'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function SuspensionGuard() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/' || pathname === '/about') return;
    let cancelled = false;

    async function checkStatus() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || cancelled) return;

      const { data: prof } = await supabase
        .from('profiles')
        .select('is_suspended')
        .eq('id', user.id)
        .maybeSingle();

      if (prof?.is_suspended && !cancelled) {
        await supabase.auth.signOut();
        router.replace('/');
      }
    }

    checkStatus();
    return () => { cancelled = true; };
  }, [pathname, router]);

  return null;
}
