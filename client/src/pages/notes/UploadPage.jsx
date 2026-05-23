import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, FileUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { notesService } from '@/features/notes/notesService';

const schema = z.object({
  title: z.string().min(3, 'Title required'),
  description: z.string().optional(),
  subject: z.string().min(1, 'Subject required'),
  semester: z.coerce.number().min(1).max(8),
  branch: z.string().min(1, 'Branch required'),
  type: z.enum(['notes', 'pyq', 'cheatsheet', 'other']),
});

export function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { type: 'notes' },
  });

  const onSubmit = async (data) => {
    if (!file) {
      toast.error('Please select a PDF or image file');
      return;
    }

    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => formData.append(k, v));
    formData.append('file', file);

    try {
      await notesService.create(formData);
      toast.success('Uploaded! Pending admin approval.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Upload Note</h1>
        <p className="text-slate-500">Share notes or PYQs with your college</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-8 transition-colors hover:border-primary-500 dark:border-slate-600"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              setFile(e.dataTransfer.files[0]);
            }}
            onClick={() => document.getElementById('file-input').click()}
          >
            <FileUp className="mb-2 h-10 w-10 text-slate-400" />
            <p className="text-sm font-medium">
              {file ? file.name : 'Drag & drop or click to upload'}
            </p>
            <p className="mt-1 text-xs text-slate-500">PDF, JPG, PNG — max 10MB</p>
            <input
              id="file-input"
              type="file"
              accept=".pdf,image/*"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0])}
            />
          </div>

          <Input label="Title" error={errors.title?.message} {...register('title')} />
          <div>
            <label className="mb-1.5 block text-sm font-medium">Description</label>
            <textarea
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-900"
              rows={3}
              {...register('description')}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Subject" error={errors.subject?.message} {...register('subject')} />
            <Input label="Branch" error={errors.branch?.message} {...register('branch')} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Semester" type="number" error={errors.semester?.message} {...register('semester')} />
            <div>
              <label className="mb-1.5 block text-sm font-medium">Type</label>
              <select
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-900"
                {...register('type')}
              >
                <option value="notes">Notes</option>
                <option value="pyq">PYQ</option>
                <option value="cheatsheet">Cheatsheet</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <Button type="submit" className="w-full" icon={Upload} loading={isSubmitting}>
            Upload
          </Button>
        </form>
      </Card>
    </div>
  );
}
