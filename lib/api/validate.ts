export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function normalizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

export function validateEmail(email: unknown): string | null {
  if (!isNonEmptyString(email)) return null;
  const normalized = normalizeEmail(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return null;
  return normalized;
}

export function validatePassword(password: unknown, minLength = 8): string | null {
  if (!isNonEmptyString(password) || password.length < minLength) return null;
  return password;
}

export async function parseJsonBody<T extends Record<string, unknown>>(req: Request): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}
