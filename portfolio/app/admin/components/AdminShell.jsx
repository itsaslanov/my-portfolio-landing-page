'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  BriefcaseIcon,
  DashboardIcon,
  ExternalLinkIcon,
  TimelineIcon,
} from './AdminActionIcons';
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
  const adminName = 'Admin user';
  const [status, setStatus] = useState('checking');
  const [adminEmail, setAdminEmail] = useState('');
  const [error, setError] = useState('');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const adminFrameClass =
    'relative left-1/2 w-[min(1120px,calc(100vw-48px))] -translate-x-1/2 text-neutral-300';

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

  useEffect(() => {
    if (!profileMenuOpen) return;

    const handlePointerDown = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileMenuOpen]);

  const handleLogout = async () => {
    const supabase = getSupabaseForAdmin();
    await supabase.auth.signOut();
    router.replace('/admin/login');
  };

  if (status === 'checking') {
    return (
      <main className={`${adminFrameClass} py-10`}>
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
      <main className={`${adminFrameClass} py-10`}>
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

  const navLink = (href, label, Icon, EndIcon) => {
    const active = pathname === href;

    return (
      <Link
        href={href}
        className={
          active
            ? 'inline-flex min-h-9 items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition-opacity duration-100 hover:opacity-70 active:opacity-50'
            : 'inline-flex min-h-9 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-neutral-500 transition-colors duration-100 hover:bg-white/[0.04] hover:text-neutral-200 active:text-neutral-400'
        }
      >
        {Icon && <Icon />}
        {label}
        {EndIcon && <EndIcon />}
      </Link>
    );
  };

  const profileMenu = (
    <div
      ref={profileMenuRef}
      className="group relative ml-auto w-[235px] max-w-full shrink-0"
    >
      <button
        type="button"
        onClick={() => setProfileMenuOpen((open) => !open)}
        className="flex min-h-12 w-full items-center gap-3 rounded-full border border-white/[0.08] bg-black/30 py-1.5 pl-1.5 pr-4 text-left transition-opacity duration-100 hover:opacity-75 active:opacity-50"
        aria-expanded={profileMenuOpen}
        aria-haspopup="menu"
      >
        <img
          className="size-10 rounded-full border border-white/[0.1] bg-black/30 object-cover p-0.5"
          src="/user.png"
          alt=""
        />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold text-white">
            {adminName}
          </span>
          {adminEmail && (
            <span className="block truncate text-xs font-semibold text-neutral-500">
              {adminEmail}
            </span>
          )}
        </span>
      </button>

      <div
        className={`absolute right-0 top-[calc(100%+0.5rem)] z-20 w-full rounded-sm border border-white/[0.08] bg-neutral-950/95 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.38)] backdrop-blur-md transition ${
          profileMenuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-1 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100'
        }`}
        role="menu"
      >
        <div className="border-b border-white/[0.07] px-2 pb-2">
          <p className="truncate text-sm font-bold text-white">{adminName}</p>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-600">
            Admin
          </p>
          {adminEmail && (
            <p className="mt-1 truncate text-xs font-semibold text-neutral-500">
              {adminEmail}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className={`${adminButton.ghost} mt-2 w-full justify-start`}
          role="menuitem"
        >
          Log out
        </button>
      </div>
    </div>
  );

  return (
    <main className={`${adminFrameClass} py-8`}>
      <header className="mb-6">
        <div className="mb-5">
          <span className={adminBadge}>Portfolio Admin Console</span>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <h1 className="min-w-0 text-2xl font-bold leading-tight text-white">
              {title}
            </h1>
            {profileMenu}
          </div>
          <p className="mt-2 max-w-xl text-[15px] leading-6 text-neutral-500 sm:mt-0">
            Manage the Database content that powers the live portfolio.
          </p>
        </div>

        <div className={adminDivider} />

        <nav className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-black/25 p-1">
            {navLink('/admin', 'Dashboard', DashboardIcon)}
            {navLink('/admin/works', 'Works', BriefcaseIcon)}
            {navLink('/admin/experiences', 'Experiences', TimelineIcon)}
          </div>

          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-black/30 px-4 py-2 text-sm font-bold text-neutral-300 transition-colors duration-100 hover:border-white/[0.16] hover:bg-white/[0.04] hover:text-white active:text-neutral-400"
            href="/"
          >
            <ExternalLinkIcon />
            View site
          </Link>
        </nav>
      </header>

      {children}
    </main>
  );
}
