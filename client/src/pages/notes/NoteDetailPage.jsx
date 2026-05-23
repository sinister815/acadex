import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ThumbsUp, Download, ExternalLink, Flag } from 'lucide-react';
import toast from 'react-hot-toast';
import { notesService } from '@/features/notes/notesService';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { formatDate } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { BookmarkButton } from '@/components/notes/BookmarkButton';
import { CommentsSection } from '@/components/notes/CommentsSection';
import { ReportNoteModal } from '@/components/notes/ReportNoteModal';

export function NoteDetailPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [reportOpen, setReportOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['note', id],
    queryFn: () => notesService.getById(id),
  });

  const upvoteMutation = useMutation({
    mutationFn: () => notesService.upvote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['note', id] });
      toast.success('Upvote updated');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  const downloadMutation = useMutation({
    mutationFn: () => notesService.download(id),
    onSuccess: (res) => {
      window.open(res.data.data.url, '_blank');
      queryClient.invalidateQueries({ queryKey: ['note', id] });
    },
  });

  if (isLoading) return <GlobalLoader />;

  const note = data?.data?.data?.note;
  if (!note) return <p>Note not found</p>;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium uppercase text-primary-700 dark:bg-primary-700/20 dark:text-primary-300">
              {note.type}
            </span>
            <h1 className="mt-2 text-2xl font-bold">{note.title}</h1>
            <p className="mt-2 text-slate-500">{note.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500">
              <span>{note.subject}</span>
              <span>•</span>
              <span>Sem {note.semester}</span>
              <span>•</span>
              <span>{note.branch}</span>
              <span>•</span>
              <span>{formatDate(note.createdAt)}</span>
            </div>
            <p className="mt-2 text-sm">By {note.author?.name}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <BookmarkButton noteId={note._id} className="border border-slate-200 dark:border-slate-700" />
            {isAuthenticated && (
              <>
                <Button
                  variant="outline"
                  icon={ThumbsUp}
                  loading={upvoteMutation.isPending}
                  onClick={() => upvoteMutation.mutate()}
                >
                  {note.upvoteCount}
                </Button>
                <Button variant="outline" icon={Flag} onClick={() => setReportOpen(true)}>
                  Report
                </Button>
              </>
            )}
            <Button
              icon={Download}
              loading={downloadMutation.isPending}
              onClick={() => downloadMutation.mutate()}
            >
              Download
            </Button>
            {note.file?.url && (
              <a href={note.file.url} target="_blank" rel="noreferrer">
                <Button variant="ghost" icon={ExternalLink}>
                  Preview
                </Button>
              </a>
            )}
          </div>
        </div>
      </Card>

      <CommentsSection noteId={id} />

      <ReportNoteModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        noteId={note._id}
        reportedUserId={note.author?._id}
      />
    </div>
  );
}
