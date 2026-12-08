/** Client-side API helpers for portal pages */

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, { credentials: "include", ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || "Request failed");
  }
  return data as T;
}

export const clientApi = {
  getProjects: () => apiFetch<{ projects: unknown[] }>("/api/client/projects"),
  getProject: (id: string) => apiFetch<{ project: unknown }>(`/api/client/projects/${id}`),
  createProject: (body: Record<string, unknown>) =>
    apiFetch<{ project: unknown }>("/api/client/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getOrders: () => apiFetch<{ orders: unknown[] }>("/api/client/orders"),
  getOrder: (id: string) => apiFetch<{ order: unknown }>(`/api/client/orders/${id}`),
  getInvoices: () => apiFetch<{ invoices: unknown[] }>("/api/client/invoices"),
  getInvoice: (id: string) => apiFetch<{ invoice: unknown }>(`/api/client/invoices/${id}`),
  getPayments: () => apiFetch<{ payments: unknown[] }>("/api/client/payments"),
  confirmPayment: (body: Record<string, unknown>) =>
    apiFetch<{ payment: unknown }>("/api/client/payments/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getMessages: () => apiFetch<{ conversations: unknown[] }>("/api/client/messages"),
  sendMessage: (
    text: string,
    conversationId?: string,
    attachmentIds: string[] = [],
    date?: string,
    time?: string
  ) =>
    apiFetch<{ message: unknown }>("/api/client/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, conversationId, attachments: attachmentIds, date, time }),
    }),
  getConversation: (id: string) =>
    apiFetch<{ conversation: unknown }>(`/api/client/messages/${id}`),
  getTickets: () => apiFetch<{ tickets: unknown[] }>("/api/client/support"),
  getTicket: (id: string) => apiFetch<{ ticket: unknown }>(`/api/client/support/${id}`),
  createTicket: (body: Record<string, unknown>) =>
    apiFetch<{ ticket: unknown }>("/api/client/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  replyTicket: (id: string, text: string) =>
    apiFetch<{ ticket: unknown }>(`/api/client/support/${id}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    }),
  getFiles: (category?: string) =>
    apiFetch<{ files: unknown[] }>(
      `/api/client/files${category ? `?category=${category}` : ""}`
    ),
  uploadFile: (formData: FormData) =>
    apiFetch<{ file: unknown }>("/api/client/files/upload", {
      method: "POST",
      body: formData,
    }),
  deleteFile: (id: string) =>
    apiFetch<{ ok: boolean }>(`/api/client/files/${id}`, { method: "DELETE" }),
  getNotifications: () => apiFetch<{ notifications: unknown[] }>("/api/client/notifications"),
  markNotificationRead: (id: string) =>
    apiFetch<{ ok: boolean }>(`/api/client/notifications/${id}/read`, { method: "PATCH" }),
  markAllNotificationsRead: () =>
    apiFetch<{ ok: boolean }>("/api/client/notifications/read-all", { method: "PATCH" }),
  updateProfile: (body: Record<string, unknown>) =>
    apiFetch<{ client: unknown }>("/api/client/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  changePassword: (body: Record<string, unknown>) =>
    apiFetch<{ ok: boolean }>("/api/client/password", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getBalance: () =>
    apiFetch<{ balance: { amount: number; currency: string; formatted: string }; transactions: unknown[] }>(
      "/api/client/balance"
    ),
  depositBalance: (body: Record<string, unknown>) =>
    apiFetch<{ transaction: unknown }>("/api/client/balance/deposit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getTeam: () => apiFetch<{ members: unknown[] }>("/api/client/team"),
  inviteTeamMember: (body: Record<string, unknown>) =>
    apiFetch<{ member: unknown }>("/api/client/team", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  updateTeamMember: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ member: unknown }>(`/api/client/team/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  removeTeamMember: (id: string) =>
    apiFetch<{ ok: boolean }>(`/api/client/team/${id}`, { method: "DELETE" }),
  getContracts: () => apiFetch<{ contracts: unknown[] }>("/api/client/contracts"),
  getQuotes: () => apiFetch<{ quotes: unknown[] }>("/api/client/quotes"),
  createQuote: (body: Record<string, unknown>) =>
    apiFetch<{ quote: unknown }>("/api/client/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getMeetings: () => apiFetch<{ meetings: unknown[] }>("/api/client/meetings"),
  createMeeting: (body: Record<string, unknown>) =>
    apiFetch<{ meeting: unknown }>("/api/client/meetings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getReviews: () => apiFetch<{ reviews: unknown[] }>("/api/client/reviews"),
  createReview: (body: Record<string, unknown>) =>
    apiFetch<{ review: unknown }>("/api/client/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getActivity: () => apiFetch<{ logs: unknown[] }>("/api/client/activity"),
  getLoginHistory: () => apiFetch<{ sessions: unknown[] }>("/api/client/login-history"),
  getApiKeys: () => apiFetch<{ keys: unknown[] }>("/api/client/api-keys"),
  createApiKey: (name: string) =>
    apiFetch<{ key: unknown }>("/api/client/api-keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }),
  deleteApiKey: (id: string) =>
    apiFetch<{ ok: boolean }>(`/api/client/api-keys/${id}`, { method: "DELETE" }),
  getReferrals: () => apiFetch<{ referralCode: string; referrals: unknown[] }>("/api/client/referrals"),
  inviteReferral: (body: Record<string, unknown>) =>
    apiFetch<{ referral: unknown }>("/api/client/referrals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getMilestones: () => apiFetch<{ milestones: unknown[] }>("/api/client/milestones"),
  getBilling: () => apiFetch<{ billing: Record<string, unknown> }>("/api/client/billing"),
  getSettings: () => apiFetch<{ settings: Record<string, unknown> }>("/api/client/settings"),
  updateSettings: (body: Record<string, unknown>) =>
    apiFetch<{ settings: unknown }>("/api/client/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
};

export { formatCurrency } from "@/lib/utils/format";
