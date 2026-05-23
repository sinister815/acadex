import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { MessageCircle, Send, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { commentsService } from '@/features/comments/commentsService';
import { useAuthStore } from '@/store/authStore';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { formatDate } from '@/lib/utils';
import Skeleton from 'react-loading-skeleton';

export function CommentsSection({ noteId }) {
  const [content, setContent] = useState('');
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ['comments', noteId],
    queryFn: () => commentsService.list(noteId),
  });

  const comments = data?.data?.data?.comments || [];

  const createMutation = useMutation({
    mutationFn: () => commentsService.create(noteId, { content }),
    onSuccess: () => {
      setContent('');
      queryClient.invalidateQueries({ queryKey: ['comments', noteId] });
      toast.success('Comment posted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to post'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => commentsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', noteId] });
      toast.success('Comment deleted');
    },
  });

  return (
    <Card>
      <div className="mb-4 flex items-center gap-2">
        <MessageCircle className="h-5 w-5 text-primary-600" />
        <h2 className="text-lg font-semibold">Comments ({comments.length})</h2>
      </div>

      {isAuthenticated ? (
        <form
          className="mb-6 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!content.trim()) return;
            createMutation.mutate();
          }}
        >
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
          />
          <Button type="submit" icon={Send} loading={createMutation.isPending} disabled={!content.trim()}>
            Post
          </Button>
        </form>
      ) : (
        <p className="mb-4 text-sm text-slate-500">Sign in to leave a comment.</p>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} height={60} borderRadius={8} />
          ))}
        </div>
      ) : comments.length === 0 ? (
        <EmptyState
          icon={MessageCircle}
          title="No comments yet"
          description="Be the first to share feedback"
        />
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li
              key={comment._id}
              className="rounded-lg border border-slate-100 p-4 dark:border-slate-800"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">{comment.author?.name}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{comment.content}</p>
                  <p className="mt-2 text-xs text-slate-400">{formatDate(comment.createdAt)}</p>
                </div>
                {(String(user?.id) === String(comment.author?._id) || user?.role === 'admin') && (
                  <button
                    onClick={() => deleteMutation.mutate(comment._id)}
                    className="text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
