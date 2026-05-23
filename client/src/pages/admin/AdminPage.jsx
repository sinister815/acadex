import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Shield, Users, FileText, AlertCircle, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DashboardSkeleton } from '@/components/ui/Skeleton';

export function AdminPage() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => api.get(ENDPOINTS.ADMIN.DASHBOARD),
  });

  const moderateMutation = useMutation({
    mutationFn: ({ id, status }) =>
      api.patch(ENDPOINTS.ADMIN.MODERATE(id), { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] });
      toast.success('Note moderated');
    },
  });

  if (isLoading) return <DashboardSkeleton />;

  const stats = data?.data?.data;
  const totals = stats?.totals || {};

  const cards = [
    { label: 'Users', value: totals.users, icon: Users },
    { label: 'Notes', value: totals.notes, icon: FileText },
    { label: 'Pending', value: totals.pendingNotes, icon: AlertCircle },
    { label: 'Reports', value: totals.openReports, icon: Shield },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="text-2xl font-bold">{value ?? 0}</p>
              </div>
              <Icon className="h-8 w-8 text-primary-600" />
            </div>
          </Card>
        ))}
      </div>

      {stats?.uploadsByMonth?.length > 0 && (
        <Card>
          <h2 className="mb-4 font-semibold">Uploads by Month</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={stats.uploadsByMonth.map((d) => ({ month: d._id, count: d.count }))}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      <Card>
        <h2 className="mb-4 font-semibold">Recent Uploads (Moderation)</h2>
        <div className="space-y-3">
          {(stats?.recentNotes || []).map((note) => (
            <div
              key={note._id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 p-3 dark:border-slate-800"
            >
              <div>
                <p className="font-medium">{note.title}</p>
                <p className="text-xs text-slate-500">
                  {note.author?.name} • {note.status}
                </p>
              </div>
              {note.status === 'pending' && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    icon={Check}
                    onClick={() =>
                      moderateMutation.mutate({ id: note._id, status: 'approved' })
                    }
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    icon={X}
                    onClick={() =>
                      moderateMutation.mutate({ id: note._id, status: 'rejected' })
                    }
                  >
                    Reject
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <ReportsTable />
    </div>
  );
}

function ReportsTable() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-reports'],
    queryFn: () => api.get(ENDPOINTS.ADMIN.REPORTS, { params: { status: 'open' } }),
  });

  const reports = data?.data?.data?.reports || [];

  return (
    <Card>
      <h2 className="mb-4 font-semibold">Open Reports</h2>
      {isLoading ? (
        <p className="text-sm text-slate-500">Loading...</p>
      ) : reports.length === 0 ? (
        <p className="text-sm text-slate-500">No open reports</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-2 pr-4">Reason</th>
                <th className="py-2 pr-4">Note</th>
                <th className="py-2 pr-4">Reporter</th>
                <th className="py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r._id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 pr-4 capitalize">{r.reason}</td>
                  <td className="py-3 pr-4">{r.note?.title || '—'}</td>
                  <td className="py-3 pr-4">{r.reporter?.name}</td>
                  <td className="py-3 text-slate-500">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
