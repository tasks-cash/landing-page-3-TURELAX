/** Admin-side API helpers */

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, { credentials: "include", ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || "Request failed");
  }
  return data as T;
}

export const adminApi = {
  getDashboard: () => apiFetch<Record<string, unknown>>("/api/admin/dashboard"),
  getCounters: () =>
    apiFetch<{ counters: Record<string, { value: number; label: string }> }>(
      "/api/admin/counters"
    ),
  getTeamMembers: () =>
    apiFetch<{
      members: Array<{
        id: string;
        employeeId: string;
        name: string;
        initials: string;
        email: string;
        role: string;
        position: string;
        department: string;
        status: string;
        permissions: string[];
        joinDate: string;
        lastLogin: string | null;
        isSimulated: boolean;
        activeProjects: number;
        completedProjects: number;
        workload: number;
      }>;
      summary: { total: number; active: number; invited: number; departments: string[] };
    }>("/api/admin/users"),
  getAnalytics: () =>
    apiFetch<{ analytics: Record<string, number> }>("/api/admin/analytics"),
  getClients: (params?: { status?: string; q?: string; includeArchived?: boolean }) => {
    const sp = new URLSearchParams();
    if (params?.status) sp.set("status", params.status);
    if (params?.q) sp.set("q", params.q);
    if (params?.includeArchived) sp.set("includeArchived", "true");
    const qs = sp.toString();
    return apiFetch<{ clients: unknown[] }>(`/api/admin/clients${qs ? `?${qs}` : ""}`);
  },
  getClient: (id: string) => apiFetch<Record<string, unknown>>(`/api/admin/clients/${id}`),
  createClient: (body: Record<string, unknown>) =>
    apiFetch<{ client: unknown; warning?: string }>("/api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  updateClient: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ client: unknown }>(`/api/admin/clients/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getProjects: (params?: { status?: string; q?: string }) => {
    const sp = new URLSearchParams();
    if (params?.status) sp.set("status", params.status);
    if (params?.q) sp.set("q", params.q);
    const qs = sp.toString();
    return apiFetch<{ projects: unknown[] }>(`/api/admin/projects${qs ? `?${qs}` : ""}`);
  },
  getProject: (id: string) => apiFetch<{ project: unknown }>(`/api/admin/projects/${id}`),
  updateProject: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ project: unknown }>(`/api/admin/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getOrders: (params?: { status?: string; q?: string; from?: string; to?: string }) => {
    const sp = new URLSearchParams();
    if (params?.status) sp.set("status", params.status);
    if (params?.q) sp.set("q", params.q);
    if (params?.from) sp.set("from", params.from);
    if (params?.to) sp.set("to", params.to);
    const qs = sp.toString();
    return apiFetch<{ orders: unknown[] }>(`/api/admin/orders${qs ? `?${qs}` : ""}`);
  },
  getOrder: (id: string) =>
    apiFetch<{ order: unknown; payments: unknown[] }>(`/api/admin/orders/${id}`),
  createOrder: (body: Record<string, unknown>) =>
    apiFetch<{ order: unknown }>("/api/admin/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  updateOrder: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ order: unknown; payments: unknown[] }>(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getInvoices: () => apiFetch<{ invoices: unknown[] }>("/api/admin/invoices"),
  getInvoice: (id: string) => apiFetch<{ invoice: unknown }>(`/api/admin/invoices/${id}`),
  createInvoice: (body: Record<string, unknown>) =>
    apiFetch<{ invoice: unknown }>("/api/admin/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  updateInvoice: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ invoice: unknown }>(`/api/admin/invoices/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getPayments: (params?: { status?: string; q?: string }) => {
    const sp = new URLSearchParams();
    if (params?.status) sp.set("status", params.status);
    if (params?.q) sp.set("q", params.q);
    const qs = sp.toString();
    return apiFetch<{ payments: unknown[] }>(`/api/admin/payments${qs ? `?${qs}` : ""}`);
  },
  createPayment: (body: Record<string, unknown>) =>
    apiFetch<{ payment: unknown; orderFinancials: Record<string, unknown> }>("/api/admin/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  updatePayment: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ payment: unknown }>(`/api/admin/payments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getTickets: () => apiFetch<{ tickets: unknown[] }>("/api/admin/support"),
  getTicket: (id: string) => apiFetch<{ ticket: unknown }>(`/api/admin/support/${id}`),
  updateTicket: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ ticket: unknown }>(`/api/admin/support/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  replyTicket: (id: string, text: string) =>
    apiFetch<{ ticket: unknown }>(`/api/admin/support/${id}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    }),
  getMessages: () => apiFetch<{ conversations: unknown[] }>("/api/admin/messages"),
  sendMessage: (clientId: string, text: string) =>
    apiFetch<{ message: unknown }>("/api/admin/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId, text }),
    }),
  getContacts: (status?: string) =>
    apiFetch<{ messages: unknown[] }>(
      `/api/admin/contacts${status ? `?status=${status}` : ""}`
    ),
  updateContact: (id: string, body: Record<string, unknown>) =>
    apiFetch<{ message: unknown }>(`/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  getNotifications: () => apiFetch<{ notifications: unknown[] }>("/api/admin/notifications"),
  getActivity: () => apiFetch<{ activity: unknown[] }>("/api/admin/activity"),
};
