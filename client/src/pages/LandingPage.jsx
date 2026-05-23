import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Search,
  Upload,
  Shield,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const features = [
  { icon: Search, title: 'Smart Search', desc: 'Find notes by subject, semester, branch, and tags' },
  { icon: Upload, title: 'Easy Upload', desc: 'Share PDFs and images with drag-and-drop' },
  { icon: Shield, title: 'Moderated', desc: 'Admin-approved content keeps quality high' },
  { icon: BookOpen, title: 'PYQs & Notes', desc: 'Notes, previous year papers, and cheatsheets' },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary-600" />
          <span className="text-xl font-bold">SmartNotes</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="ghost">Sign in</Button>
          </Link>
          <Link to="/register">
            <Button icon={ArrowRight}>Get Started</Button>
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          College notes,{' '}
          <span className="text-primary-600">organized</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-500"
        >
          The smartest platform for students to share notes, PYQs, and study materials — searchable, moderated, and built for scale.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex justify-center gap-4"
        >
          <Link to="/register">
            <Button size="lg" icon={ArrowRight}>
              Start Free
            </Button>
          </Link>
          <Link to="/notes">
            <Button size="lg" variant="outline">
              Browse Notes
            </Button>
          </Link>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <Icon className="mb-4 h-8 w-8 text-primary-600" />
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">{desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
