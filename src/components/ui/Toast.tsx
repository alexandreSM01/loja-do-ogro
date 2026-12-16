import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export interface ToastState {
  message: string;
  tone?: 'success' | 'info' | 'error';
  visible: boolean;
}

export function Toast({ message, tone = 'success', visible }: ToastState) {
  const Icon =
    tone === 'error' ? AlertCircle : tone === 'info' ? Info : CheckCircle2;
  const iconColor =
    tone === 'error'
      ? 'text-red-400'
      : tone === 'info'
        ? 'text-sky-400'
        : 'text-emerald-400';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-[60] ds-surface border-emerald-500/40 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] transition-all duration-300 pointer-events-none ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} />
      <span>{message}</span>
    </div>
  );
}
