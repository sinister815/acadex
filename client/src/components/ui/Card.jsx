import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Card({ children, className, hover = false, ...props }) {
  const Component = hover ? motion.div : 'div';
  const motionProps = hover
    ? { whileHover: { y: -4, transition: { duration: 0.2 } } }
    : {};

  return (
    <Component
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900',
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
