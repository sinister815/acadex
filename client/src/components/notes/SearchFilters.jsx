import { Search, X } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

const BRANCHES = ['CSE', 'ECE', 'ME', 'CE', 'EE', 'IT'];
const SUBJECTS = ['DSA', 'DBMS', 'OS', 'CN', 'Math', 'Physics'];

export function SearchFilters({ filters, onChange, onClear }) {
  const chips = Object.entries(filters).filter(
    ([k, v]) => v && k !== 'search' && k !== 'page' && k !== 'sort'
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder="Search notes, subjects, tags..."
          value={filters.search || ''}
          onChange={(e) => onChange({ search: e.target.value, page: 1 })}
          className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-slate-600 dark:bg-slate-900"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={filters.semester || ''}
          onChange={(e) => onChange({ semester: e.target.value, page: 1 })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
        >
          <option value="">All Semesters</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <option key={s} value={s}>Semester {s}</option>
          ))}
        </select>

        <select
          value={filters.branch || ''}
          onChange={(e) => onChange({ branch: e.target.value, page: 1 })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
        >
          <option value="">All Branches</option>
          {BRANCHES.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        <select
          value={filters.subject || ''}
          onChange={(e) => onChange({ subject: e.target.value, page: 1 })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
        >
          <option value="">All Subjects</option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          value={filters.sort || 'newest'}
          onChange={(e) => onChange({ sort: e.target.value, page: 1 })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
        >
          <option value="newest">Newest</option>
          <option value="popular">Most Upvoted</option>
          <option value="downloads">Most Downloaded</option>
        </select>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map(([key, value]) => (
            <span
              key={key}
              className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 dark:bg-primary-700/20 dark:text-primary-300"
            >
              {key}: {value}
              <button onClick={() => onChange({ [key]: '', page: 1 })}>
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          <Button variant="ghost" size="sm" onClick={onClear}>
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
