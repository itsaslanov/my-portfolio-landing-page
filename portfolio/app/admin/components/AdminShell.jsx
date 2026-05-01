'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { adminFetch, getSupabaseForAdmin } from './adminApi';
import {
  adminAlert,
  adminBadge,
  adminButton,
  adminDivider,
  adminPanel,
  adminPanelHeader,
} from './adminStyles';

export default function AdminShell({ title, children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState('checking');
  const [adminEmail, setAdminEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    adminFetch('/api/admin/session')
      .then((payload) => {
        if (cancelled) return;
        setAdminEmail(payload.user?.email || '');
        setStatus('ready');
      })
      .catch((sessionError) => {
        if (cancelled) return;

        setError(sessionError.message);
        setStatus('error');

        if (sessionError.message.includes('login')) {
          router.replace('/admin/login');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleLogout = async () => {
    const supabase = getSupabaseForAdmin();
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  if (status === 'checking') {
    return (
      <main className="py-10">
        <div className={adminPanel}>
          <div className={adminPanelHeader}>
            <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
              Admin
            </p>
            <h1 className="mt-1 text-lg font-bold text-white">
              Checking session
            </h1>
          </div>
          <div className="px-5 py-8 text-sm text-neutral-400">
            Checking admin session...
          </div>
        </div>
      </main>
    );
  }

  if (status === 'error') {
    return (
      <main className="py-10">
        <div className={adminPanel}>
          <div className={adminPanelHeader}>
            <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
              Admin
            </p>
            <h1 className="mt-1 text-lg font-bold text-white">
              Session error
            </h1>
          </div>
          <div className="p-5">
            <p className={adminAlert.error}>{error}</p>
          </div>
        </div>
      </main>
    );
  }

  const navLink = (href, label) => {
    const active = pathname === href;

    return (
      <Link
        href={href}
        className={
          active
            ? 'inline-flex min-h-9 items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition-opacity duration-100 hover:opacity-60 active:opacity-40'
            : 'inline-flex min-h-9 items-center justify-center rounded-full border border-white/[0.08] bg-black/30 px-4 py-2 text-sm font-bold text-neutral-400 transition-opacity duration-100 hover:opacity-60 active:opacity-40'
        }
      >
        {label}
      </Link>
    );
  };

  return (
    <main className="py-8 text-neutral-300">
      <header className="mb-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <span className={adminBadge}>Content studio</span>
            <h1 className="mt-3 text-2xl font-bold leading-tight text-white">
              {title}
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-6 text-neutral-500">
              Manage the Database content that powers the live portfolio.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className={adminButton.ghost}
          >
            Log out
          </button>
        </div>

        <div className={adminDivider} />

        <nav className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          {navLink('/admin/works', 'Works')}
          {navLink('/admin/experiences', 'Experiences')}
          <Link
            className="inline-flex min-h-9 items-center justify-center rounded-full border border-white/[0.08] bg-black/30 px-4 py-2 text-sm font-bold text-neutral-400 transition-opacity duration-100 hover:opacity-60 active:opacity-40"
            href="/"
          >
            View site
          </Link>
          {adminEmail && (
            <span className="ml-auto text-xs font-semibold text-neutral-600">
              {adminEmail}
            </span>
          )}
        </nav>
      </header>

      {children}
    </main>
  );
}
