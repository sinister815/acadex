import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { api } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

const schema = z.object({
  reason: z.enum(['spam', 'inappropriate', 'copyright', 'misleading', 'other']),
  description: z.string().max(500).optional(),
});

export function ReportNoteModal({ isOpen, onClose, noteId, reportedUserId }) {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { reason: 'spam' },
  });

  const onSubmit = async (data) => {
    try {
      await api.post(ENDPOINTS.REPORTS, {
        ...data,
        note: noteId,
        reportedUser: reportedUserId,
      });
      toast.success('Report submitted');
      reset();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit report');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Report content">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Reason</label>
          <select
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
            {...register('reason')}
          >
            <option value="spam">Spam</option>
            <option value="inappropriate">Inappropriate</option>
            <option value="copyright">Copyright</option>
            <option value="misleading">Misleading</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Details (optional)</label>
          <textarea
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
            {...register('description')}
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="danger" loading={isSubmitting}>
            Submit report
          </Button>
        </div>
      </form>
    </Modal>
  );
}
