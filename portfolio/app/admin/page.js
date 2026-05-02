import Link from 'next/link';
import AdminShell from './components/AdminShell';
import {
  adminBadge,
  adminButton,
  adminPanel,
  adminPanelFooter,
  adminPanelHeader,
} from './components/adminStyles';
import { ArrowRightIcon, BriefcaseIcon, TimelineIcon } from './components/AdminActionIcons';

export const metadata = {
  title: 'Admin / aziz.kr',
};

function DashboardCard({ description, href, Icon, label }) {
  return (
    <Link
      href={href}
      className={`${adminPanel} group transition-colors duration-150 hover:border-white/[0.16] hover:bg-white/[0.05] active:bg-white/[0.035]`}
    >
      <div className={`${adminPanelHeader} min-h-[140px]`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className={adminBadge}>Content module</span>
            <h2 className="mt-4 text-xl font-bold text-white">{label}</h2>
            <p className="mt-2 max-w-[34rem] text-sm font-semibold leading-6 text-neutral-500">
              {description}
            </p>
          </div>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-white/[0.10] bg-white/[0.045] text-neutral-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-150 group-hover:border-white/[0.18] group-hover:bg-white/[0.07] group-hover:text-white">
            <Icon className="size-5" />
          </span>
        </div>
      </div>
      <div className={adminPanelFooter}>
        <span className={`${adminButton.secondary} gap-2`}>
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
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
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
