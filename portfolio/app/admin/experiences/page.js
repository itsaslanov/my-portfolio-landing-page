import AdminShell from '../components/AdminShell';
import AdminExperiencesManager from '../components/AdminExperiencesManager';

export const metadata = {
  title: 'Experiences admin / aziz.kr',
};

export default function AdminExperiencesPage() {
  return (
    <AdminShell title="Experiences">
      <AdminExperiencesManager />
    </AdminShell>
  );
}
