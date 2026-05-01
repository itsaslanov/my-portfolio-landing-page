'use client';

import { createClient } from '@supabase/supabase-js';
import { getSupabaseConfig } from './config';

let browserClient;

export function createSupabaseBrowserClient() {
  const { url, key, isConfigured } = getSupabaseConfig();

  if (!isConfigured) {
    return null;
  }

  if (!browserClient) {
    browserClient = createClient(url, key);
  }

  return browserClient;
}
