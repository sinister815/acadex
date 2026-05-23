import { Bookmark } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';
import { bookmarksService } from '@/features/bookmarks/bookmarksService';
import { useAuthStore } from '@/store/authStore';

export function BookmarkButton({ noteId, className, onClick }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const queryClient = useQueryClient();

  const { data: bookmarksData } = useQuery({
    queryKey: ['bookmarks'],
    queryFn: () => bookmarksService.list(),
    enabled: isAuthenticated,
  });

  const bookmarkedIds = new Set(
    (bookmarksData?.data?.data?.bookmarks || []).map((n) => n._id)
  );
  const isBookmarked = bookmarkedIds.has(noteId);

  const mutation = useMutation({
    mutationFn: () => bookmarksService.toggle(noteId),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
      const bookmarked = res.data.data.bookmarked;
      toast.success(bookmarked ? 'Bookmarked' : 'Removed bookmark');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  });

  if (!isAuthenticated) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.(e);
        mutation.mutate();
      }}
      disabled={mutation.isPending}
      className={cn(
        'rounded-lg p-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800',
        isBookmarked && 'text-primary-600',
        className
      )}
      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
    >
      <Bookmark className={cn('h-5 w-5', isBookmarked && 'fill-current')} />
    </button>
  );
}
