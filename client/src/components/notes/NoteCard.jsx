import { Link } from 'react-router-dom';
import { ThumbsUp, Download, FileText } from 'lucide-react';
import { Card } from '../ui/Card';
import { formatDate } from '@/lib/utils';
import { BookmarkButton } from './BookmarkButton';
import { HighlightText } from './HighlightText';

export function NoteCard({ note, search }) {
  return (
    <div className="relative h-full">
      <div className="absolute right-3 top-3 z-10">
        <BookmarkButton noteId={note._id} />
      </div>
      <Link to={`/notes/${note._id}`}>
        <Card hover className="h-full cursor-pointer">
        <div className="mb-3 flex items-start justify-between gap-2 pr-8">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary-50 p-2 dark:bg-primary-700/20">
              <FileText className="h-5 w-5 text-primary-600 dark:text-primary-400" />
            </div>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium uppercase dark:bg-slate-800">
              {note.type}
            </span>
          </div>
          <span className="text-xs text-slate-500">{formatDate(note.createdAt)}</span>
        </div>

        <h3 className="mb-2 line-clamp-2 font-semibold text-slate-900 dark:text-white">
          <HighlightText text={note.title} search={search} />
        </h3>
        <p className="mb-4 line-clamp-2 text-sm text-slate-500">
          <HighlightText text={note.description || 'No description'} search={search} />
        </p>

        <div className="mb-4 flex flex-wrap gap-2">
          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">{note.subject}</span>
          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">Sem {note.semester}</span>
          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">{note.branch}</span>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-xs text-slate-500">{note.author?.name}</span>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <ThumbsUp className="h-3.5 w-3.5" /> {note.upvoteCount || 0}
            </span>
            <span className="flex items-center gap-1">
              <Download className="h-3.5 w-3.5" /> {note.downloadCount || 0}
            </span>
          </div>
        </div>
        </Card>
      </Link>
    </div>
  );
}
