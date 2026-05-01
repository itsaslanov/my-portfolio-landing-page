import AdminShell from '../components/AdminShell';
import AdminWorksManager from '../components/AdminWorksManager';

export const metadata = {
  title: 'Works admin / aziz.kr',
};

export default function AdminWorksPage() {
  return (
    <AdminShell title="Works">
      <AdminWorksManager />
    </AdminShell>
  );
}
