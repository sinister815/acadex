import { Link } from 'react-router-dom';
import { ShieldOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <ShieldOff className="mb-4 h-16 w-16 text-amber-500" />
      <h1 className="text-2xl font-bold">Unauthorized</h1>
      <p className="mt-2 text-slate-500">You don&apos;t have permission to view this page</p>
      <Link to="/dashboard" className="mt-6">
        <Button>Back to Dashboard</Button>
      </Link>
    </div>
  );
}
