import Link from 'next/link';
import AdminShell from './components/AdminShell';
import { adminButton, adminPanel, adminPanelFooter, adminPanelHeader } from './components/adminStyles';

export const metadata = {
  title: 'Admin / aziz.kr',
};

export default function AdminPage() {
  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/admin/works"
          className={`${adminPanel} transition-opacity duration-100 hover:opacity-75 active:opacity-50`}
        >
          <div className={adminPanelHeader}>
            <h2 className="font-bold text-white">Works</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-400">
              Manage portfolio projects.
            </p>
          </div>
          <div className={adminPanelFooter}>
            <span className={adminButton.secondary}>Open</span>
          </div>
        </Link>
        <Link
          href="/admin/experiences"
          className={`${adminPanel} transition-opacity duration-100 hover:opacity-75 active:opacity-50`}
        >
          <div className={adminPanelHeader}>
            <h2 className="font-bold text-white">Experiences</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-400">
              Manage career timeline items.
            </p>
          </div>
          <div className={adminPanelFooter}>
            <span className={adminButton.secondary}>Open</span>
          </div>
        </Link>
      </div>
    </AdminShell>
  );
}
