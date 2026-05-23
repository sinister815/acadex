import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import { notesService } from '@/features/notes/notesService';
import { NoteCard } from '@/components/notes/NoteCard';
import { SearchFilters } from '@/components/notes/SearchFilters';
import { NoteCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Pagination } from '@/components/ui/Pagination';
import { useDebounce } from '@/hooks/useDebounce';
import { useFuzzySearch } from '@/hooks/useFuzzySearch';

export function NotesPage() {
  const [filters, setFilters] = useState({ page: 1, limit: 12, sort: 'newest' });
  const debouncedSearch = useDebounce(filters.search, 400);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['notes', { ...filters, search: debouncedSearch }],
    queryFn: () =>
      notesService.list({ ...filters, search: debouncedSearch || undefined }),
  });

  const apiNotes = data?.data?.data?.notes || [];
  const pagination = data?.data?.data?.pagination;
  const { results: notes } = useFuzzySearch(apiNotes, debouncedSearch);

  const updateFilters = (patch) => setFilters((f) => ({ ...f, ...patch }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Browse Notes</h1>
        <p className="text-slate-500">Find notes, PYQs, and cheatsheets</p>
      </div>

      <SearchFilters
        filters={filters}
        onChange={updateFilters}
        onClear={() => setFilters({ page: 1, limit: 12, sort: 'newest' })}
      />

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <NoteCardSkeleton key={i} />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          title="Failed to load notes"
          description="Check your connection and try again"
          actionLabel="Retry"
          onAction={refetch}
        />
      ) : notes.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No notes found"
          description="Try different filters or upload the first note"
          actionLabel="Upload Note"
          onAction={() => (window.location.href = '/upload')}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} search={debouncedSearch} />
            ))}
          </div>
          {pagination && (
            <Pagination
              page={pagination.page}
              pages={pagination.pages}
              onPageChange={(page) => updateFilters({ page })}
            />
          )}
        </>
      )}
    </div>
  );
}
