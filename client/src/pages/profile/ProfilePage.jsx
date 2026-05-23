import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { User } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

export function ProfilePage() {
  const { user, setUser } = useAuthStore();

  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: {
      name: user?.name,
      branch: user?.branch,
      semester: user?.semester,
      bio: user?.bio,
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await api.patch(ENDPOINTS.USERS.PROFILE, data);
      setUser(res.data.data.user);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <Card>
        <div className="mb-6 flex items-center gap-4">
          <div className="rounded-full bg-primary-50 p-4 dark:bg-primary-700/20">
            <User className="h-8 w-8 text-primary-600" />
          </div>
          <div>
            <p className="font-semibold">{user?.email}</p>
            <p className="text-sm capitalize text-slate-500">{user?.role}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name" {...register('name')} />
          <Input label="Branch" {...register('branch')} />
          <Input label="Semester" type="number" {...register('semester')} />
          <div>
            <label className="mb-1.5 block text-sm font-medium">Bio</label>
            <textarea
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-900"
              rows={3}
              {...register('bio')}
            />
          </div>
          <Button type="submit" loading={isSubmitting}>
            Save changes
          </Button>
        </form>
      </Card>
    </div>
  );
}
