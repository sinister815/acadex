import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { NotFoundPage } from '@/pages/errors/NotFoundPage';
import { UnauthorizedPage } from '@/pages/errors/UnauthorizedPage';

const DashboardPage = lazy(() =>
  import('@/pages/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const NotesPage = lazy(() =>
  import('@/pages/notes/NotesPage').then((m) => ({ default: m.NotesPage }))
);
const NoteDetailPage = lazy(() =>
  import('@/pages/notes/NoteDetailPage').then((m) => ({ default: m.NoteDetailPage }))
);
const UploadPage = lazy(() =>
  import('@/pages/notes/UploadPage').then((m) => ({ default: m.UploadPage }))
);
const BookmarksPage = lazy(() =>
  import('@/pages/bookmarks/BookmarksPage').then((m) => ({ default: m.BookmarksPage }))
);
const ProfilePage = lazy(() =>
  import('@/pages/profile/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const AdminPage = lazy(() =>
  import('@/pages/admin/AdminPage').then((m) => ({ default: m.AdminPage }))
);

const Lazy = ({ children }) => <Suspense fallback={<GlobalLoader />}>{children}</Suspense>;

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/notes" element={<Lazy><NotesPage /></Lazy>} />
      <Route path="/notes/:id" element={<Lazy><NoteDetailPage /></Lazy>} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Lazy><DashboardPage /></Lazy>} />
        <Route path="/upload" element={<Lazy><UploadPage /></Lazy>} />
        <Route path="/bookmarks" element={<Lazy><BookmarksPage /></Lazy>} />
        <Route path="/profile" element={<Lazy><ProfilePage /></Lazy>} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={['admin']}>
              <Lazy><AdminPage /></Lazy>
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
