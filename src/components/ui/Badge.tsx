import type { ReactNode } from 'react';

export type BadgeVariant = 'emerald' | 'amber' | 'sky' | 'purple' | 'neutral';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  emerald:
    'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  amber:
    'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/30',
  sky: 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/30',
  purple:
    'bg-purple-500/12 text-purple-600 dark:text-purple-400 border-purple-500/30',
  neutral:
    'bg-slate-500/10 text-[var(--text-muted)] border-[var(--border-subtle)]',
};

export interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

export function Badge({
  variant = 'emerald',
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[11px] font-semibold tracking-wide ${BADGE_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
