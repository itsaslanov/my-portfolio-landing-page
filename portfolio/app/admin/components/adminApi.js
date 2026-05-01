'use client';

import { createSupabaseBrowserClient } from '@/lib/supabase/browser';

export function getSupabaseForAdmin() {
  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    throw new Error('Database environment variables are not configured.');
  }

  return supabase;
}

export async function adminFetch(path, options = {}) {
  const supabase = getSupabaseForAdmin();
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error || !session) {
    throw new Error('Please login again.');
  }

  const headers = new Headers(options.headers || {});
  headers.set('Authorization', `Bearer ${session.access_token}`);

  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(path, {
    ...options,
    headers,
    cache: 'no-store',
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || 'Admin request failed.');
  }

  return payload;
}
