"use client";

import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { FieldShell, getFieldClass, type FieldState } from "@/components/portal/FormControls";
import {
  getPasswordStrength,
  passwordRequirements,
  type PasswordStrength,
} from "@/lib/validation/form";

const strengthLabels: Record<PasswordStrength, string> = {
  0: "",
  1: "Weak",
  2: "Fair",
  3: "Good",
  4: "Strong",
};

const strengthColors: Record<PasswordStrength, string> = {
  0: "bg-white/10",
  1: "bg-rose-500",
  2: "bg-amber-500",
  3: "bg-violet-500",
  4: "bg-emerald-500",
};

type PasswordFieldProps = {
  label?: string;
  hint?: string;
  error?: string | null;
  success?: string | null;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  confirmValue?: string;
  showStrength?: boolean;
  showRequirements?: boolean;
  id?: string;
  name?: string;
  disabled?: boolean;
  autoComplete?: string;
  placeholder?: string;
};

export default forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  {
    label = "Password",
    hint,
    error,
    success,
    required,
    value,
    onChange,
    confirmValue,
    showStrength = true,
    showRequirements = true,
    id,
    name,
    disabled,
    autoComplete = "new-password",
    placeholder = "Minimum 8 characters",
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [visible, setVisible] = useState(false);
  const strength = getPasswordStrength(value);
  const state: FieldState = error ? "error" : success ? "success" : "default";
  const matchError =
    confirmValue !== undefined && confirmValue.length > 0 && value !== confirmValue
      ? "Passwords do not match"
      : null;
  const displayError = error || matchError;

  return (
    <div className="space-y-3">
      <FieldShell label={label} hint={hint} error={displayError} success={success} required={required} htmlFor={inputId}>
        <input
          ref={ref}
          id={inputId}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={!!displayError}
          aria-required={required}
          className={getFieldClass(state, "pr-20", true)}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition hover:bg-white/5 hover:text-white"
          aria-label={visible ? "Hide password" : "Show password"}
          tabIndex={-1}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </FieldShell>

      {showStrength && value.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold uppercase tracking-wider text-slate-500">Strength</span>
            <span className={`font-semibold ${strength >= 3 ? "text-emerald-400" : strength >= 2 ? "text-amber-400" : "text-rose-400"}`}>
              {strengthLabels[strength]}
            </span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ scaleY: i <= strength ? 1 : 0.6, opacity: i <= strength ? 1 : 0.3 }}
                className={`h-1 flex-1 rounded-full ${i <= strength ? strengthColors[strength] : "bg-white/10"}`}
              />
            ))}
          </div>
        </div>
      )}

      {showRequirements && value.length > 0 && (
        <ul className="grid gap-1 sm:grid-cols-2">
          {passwordRequirements.map((req) => {
            const met = req.test(value);
            return (
              <li key={req.id} className={`flex items-center gap-1.5 text-[11px] ${met ? "text-emerald-400" : "text-slate-500"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${met ? "bg-emerald-400" : "bg-slate-600"}`} />
                {req.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
