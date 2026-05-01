import { NextResponse } from 'next/server';
import {
  createSupabaseServerClient,
  getBearerToken,
} from '@/lib/supabase/server';

export function jsonError(message, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function requireAdmin(request) {
  const token = getBearerToken(request);

  if (!token) {
    return {
      error: jsonError('Missing admin session.', 401),
    };
  }

  const supabase = createSupabaseServerClient(token);

  if (!supabase) {
    return {
      error: jsonError('Database environment variables are not configured.', 503),
    };
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser(token);

  if (userError || !user) {
    return {
      error: jsonError('Invalid or expired admin session.', 401),
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  if (profileError) {
    return {
      error: jsonError(profileError.message, 500),
    };
  }

  if (profile?.role !== 'admin') {
    return {
      error: jsonError('Your account is not an admin.', 403),
    };
  }

  return {
    supabase,
    user,
  };
}
