import Link from 'next/link';
import AdminShell from './components/AdminShell';
import { adminButton, adminPanel, adminPanelFooter, adminPanelHeader } from './components/adminStyles';
import { ArrowRightIcon, BriefcaseIcon, TimelineIcon } from './components/AdminActionIcons';

export const metadata = {
  title: 'Admin / aziz.kr',
};

function DashboardCard({ description, href, Icon, label }) {
  return (
    <Link
      href={href}
      className={`${adminPanel} group transition-colors duration-100 hover:border-white/[0.14] hover:bg-white/[0.018] active:bg-white/[0.025]`}
    >
      <div className={`${adminPanelHeader} min-h-[132px]`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-black/30 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-500">
              Content module
            </span>
            <h2 className="mt-4 text-lg font-bold text-white">{label}</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-400">
              {description}
            </p>
          </div>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-sm border border-white/[0.08] bg-white/[0.025] text-neutral-300 transition-colors duration-100 group-hover:border-white/[0.16] group-hover:text-white">
            <Icon className="size-5" />
          </span>
        </div>
      </div>
      <div className={adminPanelFooter}>
        <span className={`${adminButton.secondary} gap-2 group-hover:border-white/[0.16] group-hover:text-white`}>
          Open
          <ArrowRightIcon />
        </span>
      </div>
    </Link>
  );
}

export default function AdminPage() {
  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2">
        <DashboardCard
          href="/admin/works"
          Icon={BriefcaseIcon}
          label="Works"
          description="Manage portfolio projects, previews, images, and publishing order."
        />
        <DashboardCard
          href="/admin/experiences"
          Icon={TimelineIcon}
          label="Experiences"
          description="Manage career timeline items, localized details, and visibility."
        />
      </div>
    </AdminShell>
  );
}
