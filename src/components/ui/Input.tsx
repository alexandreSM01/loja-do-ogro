import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

const CONTROL_BASE =
  'w-full bg-[var(--bg-canvas)] border border-[var(--border-strong)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-all';

export interface FieldLabelProps {
  children: ReactNode;
  htmlFor?: string;
  className?: string;
}

export function FieldLabel({ children, htmlFor, className = '' }: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5 ${className}`}
    >
      {children}
    </label>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
}

export function Input({ leftIcon, className = '', ...props }: InputProps) {
  if (leftIcon) {
    return (
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-[var(--text-muted)] pointer-events-none">
          {leftIcon}
        </span>
        <input className={`${CONTROL_BASE} pl-10 ${className}`} {...props} />
      </div>
    );
  }

  return <input className={`${CONTROL_BASE} ${className}`} {...props} />;
}

export function Select({
  className = '',
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={`${CONTROL_BASE} cursor-pointer ${className}`} {...props}>
      {children}
    </select>
  );
}

export function Textarea({
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${CONTROL_BASE} ${className}`} {...props} />;
}
