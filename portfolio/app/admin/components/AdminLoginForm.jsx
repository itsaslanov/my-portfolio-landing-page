'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { adminFetch, getSupabaseForAdmin } from './adminApi';
import {
  adminAlert,
  adminButton,
  adminInput,
  adminLabel,
  adminPanel,
  adminPanelFooter,
  adminPanelHeader,
  adminRow,
} from './adminStyles';

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const supabase = getSupabaseForAdmin();
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        throw loginError;
      }

      await adminFetch('/api/admin/session');
      router.replace('/admin/works');
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center py-10">
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-[520px] ${adminPanel}`}
      >
        <div className={adminPanelHeader}>
          <h1 className="text-[20px] font-bold text-white">Admin login</h1>
          <p className="mt-1 text-sm leading-6 text-neutral-400">
            Sign in with your Database admin account.
          </p>
        </div>

        <div className={adminRow}>
          <label className={adminLabel} htmlFor="admin-email">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={adminInput}
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div className={adminRow}>
          <label className={adminLabel} htmlFor="admin-password">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={adminInput}
            autoComplete="current-password"
            placeholder="Type your password"
            required
          />
        </div>

        {error && (
          <div className="border-b border-white/[0.06] px-4 py-4 sm:px-5">
            <p className={adminAlert.error}>{error}</p>
          </div>
        )}

        <div className={adminPanelFooter}>
          <Link href="/" className={adminButton.secondary}>
            Back to site
          </Link>
          <button
            type="submit"
            disabled={loading}
            className={adminButton.primary}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </form>
    </main>
  );
}
