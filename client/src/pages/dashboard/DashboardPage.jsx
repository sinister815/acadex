import { useQuery } from '@tanstack/react-query';
import { BookOpen, Upload, ThumbsUp, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { DashboardSkeleton } from '@/components/ui/Skeleton';
import { NoteCard } from '@/components/notes/NoteCard';
import { notesService } from '@/features/notes/notesService';
import { useAuthStore } from '@/store/authStore';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  const { data, isLoading } = useQuery({
    queryKey: ['notes', 'trending'],
    queryFn: () => notesService.list({ sort: 'popular', limit: 6 }),
  });

  const notes = data?.data?.data?.notes || [];

  const stats = [
    { label: 'Your Uploads', value: user?.stats?.uploads ?? 0, icon: Upload, color: 'text-blue-600' },
    { label: 'Upvotes Received', value: user?.stats?.upvotesReceived ?? 0, icon: ThumbsUp, color: 'text-emerald-600' },
    { label: 'Browse Notes', value: 'Explore', icon: BookOpen, color: 'text-primary-600' },
    { label: 'Trending', value: notes.length, icon: TrendingUp, color: 'text-amber-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-slate-500">Here&apos;s what&apos;s happening on SmartNotes</p>
        </div>
        <Link to="/upload">
          <Button icon={Upload}>Upload Note</Button>
        </Link>
      </div>

      {isLoading ? (
        <DashboardSkeleton />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <Card key={label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-1 text-2xl font-bold">{value}</p>
                </div>
                <Icon className={`h-8 w-8 ${color}`} />
              </div>
            </Card>
          ))}
        </div>
      )}

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Trending Notes</h2>
          <Link to="/notes" className="text-sm text-primary-600 hover:underline">
            View all
          </Link>
        </div>
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <DashboardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
