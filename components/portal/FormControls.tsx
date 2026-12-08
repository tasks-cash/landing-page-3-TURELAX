"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export type FieldState = "default" | "error" | "success";

const stateClasses: Record<FieldState, string> = {
  default: "border-white/[0.08] focus:border-violet-500/40 focus:ring-violet-500/20",
  error: "border-rose-500/50 ring-2 ring-rose-500/20 focus:border-rose-500/60 focus:ring-rose-500/25 animate-shake",
  success: "border-emerald-500/50 ring-2 ring-emerald-500/15 focus:border-emerald-500/60 focus:ring-emerald-500/20",
};

type FieldShellProps = {
  label: string;
  hint?: string;
  error?: string | null;
  success?: string | null;
  required?: boolean;
  state?: FieldState;
  children: ReactNode;
  htmlFor?: string;
  counter?: string;
};

export function FieldShell({
  label,
  hint,
  error,
  success,
  required,
  state = "default",
  children,
  htmlFor,
  counter,
}: FieldShellProps) {
  const resolvedState: FieldState = error ? "error" : success ? "success" : state;
  const messageId = useId();

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={htmlFor} className="block text-xs font-semibold text-slate-400">
          {label}
          {required && (
            <span className="ml-0.5 text-rose-400" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {counter && <span className="text-[10px] text-slate-600">{counter}</span>}
      </div>
      <div className="relative">
        {children}
        <AnimatePresence>
          {resolvedState === "error" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-rose-400"
            >
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          )}
          {resolvedState === "success" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            id={messageId}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[11px] font-medium text-rose-400"
          >
            {error}
          </motion.p>
        )}
        {!error && success && (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[11px] font-medium text-emerald-400"
          >
            {success}
          </motion.p>
        )}
        {!error && !success && hint && (
          <p className="text-[11px] text-slate-600">{hint}</p>
        )}
      </AnimatePresence>
    </div>
  );
}

export const fieldInputBase =
  "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#171717] placeholder:text-[#77736D] transition-all duration-300 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60";

export function getFieldClass(state: FieldState, extra = "", hasIcon = false) {
  return `${fieldInputBase} ${stateClasses[state]} ${hasIcon ? "pr-10" : ""} ${extra}`.trim();
}

export type FormInputProps = {
  label: string;
  hint?: string;
  error?: string | null;
  success?: string | null;
  required?: boolean;
  touched?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(function FormInput(
  { label, hint, error, success, required, touched, className = "", id, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const state: FieldState = error ? "error" : success && touched !== false ? "success" : "default";

  return (
    <FieldShell label={label} hint={hint} error={error} success={success} required={required} htmlFor={inputId}>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-required={required}
        className={getFieldClass(state, className, !!error || !!success)}
        {...rest}
      />
    </FieldShell>
  );
});

export type FormTextareaProps = {
  label: string;
  hint?: string;
  error?: string | null;
  success?: string | null;
  required?: boolean;
  maxLength?: number;
  showCounter?: boolean;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(function FormTextarea(
  { label, hint, error, success, required, maxLength, showCounter = true, className = "", id, value, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const state: FieldState = error ? "error" : success ? "success" : "default";
  const len = typeof value === "string" ? value.length : 0;
  const counter = maxLength && showCounter ? `${len}/${maxLength}` : undefined;

  return (
    <FieldShell label={label} hint={hint} error={error} success={success} required={required} htmlFor={inputId} counter={counter}>
      <textarea
        ref={ref}
        id={inputId}
        value={value}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-required={required}
        className={`${getFieldClass(state, `${className} resize-none`, false)}`}
        {...rest}
      />
    </FieldShell>
  );
});

export type FormSelectProps = {
  label: string;
  hint?: string;
  error?: string | null;
  required?: boolean;
  options: { value: string; label: string }[] | string[];
} & React.SelectHTMLAttributes<HTMLSelectElement>;

export function FormSelect({ label, hint, error, required, options, className = "", id, ...rest }: FormSelectProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const state: FieldState = error ? "error" : "default";
  const normalized = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));

  return (
    <FieldShell label={label} hint={hint} error={error} required={required} htmlFor={inputId}>
      <select
        id={inputId}
        aria-invalid={!!error}
        aria-required={required}
        className={`${getFieldClass(state, `${className} appearance-none`, !!error)}`}
        {...rest}
      >
        {normalized.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
