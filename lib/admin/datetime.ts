/**
 * Date & time helpers for admin order management.
 *
 * Convention: business timestamps (order creation date/time, delivery
 * date/time) are entered by the admin as a wall-clock date + 24h time and
 * stored so the exact typed values round-trip unchanged. All formatting
 * here is timezone-stable (UTC getters), so "28/10/2026 — 10:30" always
 * renders as entered. Database audit timestamps (`createdAt`/`updatedAt`)
 * remain untouched by these helpers.
 */

export type DateInput = Date | string;

const pad = (n: number) => String(n).padStart(2, "0");

/** "yyyy-MM-dd" + "HH:mm" → Date (exact wall-clock preservation), or null if invalid. */
export function composeDateTime(dateStr?: string, timeStr?: string): Date | null {
  if (!dateStr) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const time = timeStr && /^\d{2}:\d{2}$/.test(timeStr) ? timeStr : "00:00";
  const iso = `${dateStr}T${time}:00.000Z`;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * Message display timestamp from the optional Date & Time pickers.
 * Missing/invalid parts fall back to the current date and/or time, so an
 * empty selection always means "send now".
 */
export function resolveDisplayDateTime(dateInput?: string, timeInput?: string): Date {
  const now = new Date();
  const date = dateInput && /^\d{4}-\d{2}-\d{2}$/.test(dateInput) ? dateInput : toDateInputValue(now);
  const time = timeInput && /^\d{2}:\d{2}$/.test(timeInput) ? timeInput : toTimeInputValue(now);
  return composeDateTime(date, time) || now;
}

/** Accepts a full ISO string too (from `<input type="datetime-local">`). */
export function parseDateTimeInput(value?: string): Date | null {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return composeDateTime(value, "00:00");
  const m = value.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})/);
  if (m) return composeDateTime(m[1], m[2]);
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Date → "yyyy-MM-dd" (stable). */
export function toDateInputValue(date?: DateInput | null): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** Date → "HH:mm" 24-hour (stable). */
export function toTimeInputValue(date?: DateInput | null): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "";
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

/** "dd/MM/yyyy — HH:mm" localized display format, 24h. */
export function formatDateTime(date?: DateInput | null): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "—";
  return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} — ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

/** "dd/MM/yyyy" date-only display. */
export function formatDateOnly(date?: DateInput | null): string {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "—";
  return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}

export type DeadlineState = "overdue" | "due-soon" | "on-track" | "done" | "none";

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Deadline indicator based on the configured delivery deadline and the
 * order status — never on creation time alone.
 * Green (on-track) / Orange (due soon ≤ 3 days) / Red (overdue) / Grey (done).
 */
export function deadlineState(
  dueDate?: DateInput | null,
  status?: string,
  now: number = Date.now()
): DeadlineState {
  const done = status === "completed" || status === "cancelled" || status === "delivered";
  if (!dueDate) return done ? "done" : "none";
  const due = typeof dueDate === "string" ? new Date(dueDate) : dueDate;
  if (Number.isNaN(due.getTime())) return done ? "done" : "none";
  if (done) return "done";
  const diff = due.getTime() - now;
  if (diff < 0) return "overdue";
  if (diff <= 3 * DAY_MS) return "due-soon";
  return "on-track";
}

/** Human label like "Overdue by 2 days" / "3 days left" / "Due today". */
export function deadlineLabel(dueDate?: DateInput | null, now: number = Date.now()): string {
  if (!dueDate) return "No deadline set";
  const due = typeof dueDate === "string" ? new Date(dueDate) : dueDate;
  if (Number.isNaN(due.getTime())) return "No deadline set";
  const diff = due.getTime() - now;
  const abs = Math.abs(diff);
  const days = Math.floor(abs / DAY_MS);
  const hours = Math.floor((abs % DAY_MS) / (60 * 60 * 1000));
  const minutes = Math.floor((abs % (60 * 60 * 1000)) / 60000);
  let span: string;
  if (days > 0) span = `${days} day${days > 1 ? "s" : ""}${hours > 0 ? ` ${hours}h` : ""}`;
  else if (hours > 0) span = `${hours} hour${hours > 1 ? "s" : ""}`;
  else span = `${Math.max(minutes, 1)} min`;
  return diff < 0 ? `Overdue by ${span}` : diff < DAY_MS ? `Due in ${span}` : `${span} left`;
}

/** UTC month key "YYYY-MM". */
export function monthKey(date: DateInput): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
}

/** Last 12 months, oldest → current. */
export function last12Months(now: Date = new Date()): { key: string; label: string }[] {
  const months: { key: string; label: string }[] = [];
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    months.push({
      key: monthKey(d),
      label: `${names[d.getUTCMonth()]} ${String(d.getUTCFullYear()).slice(2)}`,
    });
  }
  return months;
}

export function isValidDate(value: unknown): value is string | Date {
  if (value instanceof Date) return !Number.isNaN(value.getTime());
  if (typeof value === "string") return !Number.isNaN(new Date(value).getTime());
  return false;
}