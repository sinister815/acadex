import { Outlet, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden flex-1 flex-col justify-between bg-gradient-to-br from-primary-600 to-primary-800 p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <GraduationCap className="h-10 w-10" />
          <span className="text-2xl font-bold">SmartNotes</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Share notes. Ace exams.
          </h1>
          <p className="mt-4 max-w-md text-primary-100">
            Your college&apos;s smartest platform for organized notes, PYQs, and study materials.
          </p>
        </div>
        <p className="text-sm text-primary-200">Trusted by students across campuses</p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <GraduationCap className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold">SmartNotes</span>
          </Link>
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
