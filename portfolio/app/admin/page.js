import AdminShell from './components/AdminShell';
import AdminDashboard from './components/AdminDashboard';

export const metadata = {
  title: 'Admin / oaziz.cc',
};

export default function AdminPage() {
  return (
    <AdminShell title="Dashboard">
      <AdminDashboard />
    </AdminShell>
  );
}
