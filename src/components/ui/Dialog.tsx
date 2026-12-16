import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  subtitle?: string;
  headerBadge?: ReactNode;
  maxWidth?: 'md' | 'lg' | '2xl' | '3xl';
  children: ReactNode;
}

const WIDTH_CLASSES = {
  md: 'max-w-md',
  lg: 'max-w-lg',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
};

export function Dialog({
  open,
  onClose,
  title,
  subtitle,
  headerBadge,
  maxWidth = 'lg',
  children,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${WIDTH_CLASSES[maxWidth]} max-h-[92vh] flex flex-col ds-surface rounded-3xl overflow-hidden shadow-2xl`}
      >
        {(title || headerBadge) && (
          <div className="p-5 sm:p-6 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4 bg-[var(--bg-elevated)]/60">
            <div className="min-w-0">
              {headerBadge && <div className="mb-2">{headerBadge}</div>}
              {title && (
                <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] leading-snug">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs text-[var(--text-muted)] mt-1">{subtitle}</p>
              )}
            </div>
            <Button
              variant="secondary"
              size="icon"
              onClick={onClose}
              aria-label="Fechar modal"
              className="shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        )}
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
