export type FieldError = string | null;

export function validateRequired(value: unknown, label = "This field"): FieldError {
  if (value === null || value === undefined) return `${label} is required`;
  if (typeof value === "string" && !value.trim()) return `${label} is required`;
  return null;
}

export function validateEmail(value: string): FieldError {
  if (!value.trim()) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Enter a valid email address";
  return null;
}

export function validatePhone(value: string): FieldError {
  if (!value.trim()) return null;
  const digits = value.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return "Enter a valid phone number";
  return null;
}

export function validatePassword(value: string, minLength = 8): FieldError {
  if (!value) return "Password is required";
  if (value.length < minLength) return `Password must be at least ${minLength} characters`;
  return null;
}

export function validateConfirmPassword(password: string, confirm: string): FieldError {
  if (!confirm) return "Please confirm your password";
  if (password !== confirm) return "Passwords do not match";
  return null;
}

export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  return Math.min(4, Math.max(1, score)) as PasswordStrength;
}

export const passwordRequirements = [
  { id: "length", label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { id: "upper", label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { id: "lower", label: "One lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { id: "number", label: "One number", test: (p: string) => /\d/.test(p) },
  { id: "special", label: "One special character", test: (p: string) => /[^a-zA-Z0-9]/.test(p) },
] as const;

export function focusFirstInvalid(refMap: Record<string, HTMLElement | null>) {
  const first = Object.values(refMap).find((el) => el?.getAttribute("aria-invalid") === "true");
  first?.focus();
  first?.scrollIntoView({ behavior: "smooth", block: "center" });
}
