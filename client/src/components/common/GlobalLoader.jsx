import { Loader2 } from 'lucide-react';

export function GlobalLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
    </div>
  );
}
