import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Bookmark,
  Upload,
  Shield,
  User,
  GraduationCap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

const studentLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/notes', label: 'Browse Notes', icon: BookOpen },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/profile', label: 'Profile', icon: User },
];

const adminLinks = [
  { to: '/admin', label: 'Admin Panel', icon: Shield },
];

export function Sidebar({ collapsed }) {
  const { user } = useAuthStore();
  const links = user?.role === 'admin' ? [...studentLinks, ...adminLinks] : studentLinks;

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-slate-200 bg-white transition-all dark:border-slate-800 dark:bg-slate-900',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-5 dark:border-slate-800">
        <GraduationCap className="h-8 w-8 shrink-0 text-primary-600" />
        {!collapsed && (
          <div>
            <p className="font-bold text-slate-900 dark:text-white">SmartNotes</p>
            <p className="text-xs text-slate-500">College PYQ Hub</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-700/20 dark:text-primary-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800',
                collapsed && 'justify-center px-2'
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
