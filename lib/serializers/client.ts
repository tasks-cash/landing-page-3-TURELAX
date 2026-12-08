import { formatDate, formatRelativeTime, getInitials, shortId, toTitleCase } from "@/lib/utils/format";
import { formatDateTime } from "@/lib/admin/datetime";
import { getClientConversationId } from "@/lib/utils/ids";

/* eslint-disable @typescript-eslint/no-explicit-any */

export function serializeClientMe(user: any, profile: any) {
  const name = user.name as string;
  return {
    id: user._id.toString(),
    name,
    initials: getInitials(name),
    email: user.email,
    phone: profile?.phone || "",
    company: profile?.company || user.company || "",
    country: profile?.country || "",
    projectsCount: 0,
    totalSpent: 0,
    status: profile?.status || "Active",
    joined: formatDate(user.createdAt),
    notes: "",
    profile: {
      website: profile?.website || "",
      industry: profile?.industry || "",
      companySize: profile?.companySize || "",
      billingContactName: profile?.billingContactName || name,
      billingEmail: profile?.billingEmail || user.email,
      taxId: profile?.taxId || "",
      preferredPaymentMethod: profile?.preferredPaymentMethod || "payoneer",
      billingAddress: profile?.billingAddress || {},
      notificationPreferences: profile?.notificationPreferences || {
        projects: true,
        invoices: true,
        messages: true,
        support: true,
        payment: true,
        marketing: false,
      },
    },
  };
}

export function serializeProject(project: any, clientName?: string) {
  return {
    id: project._id.toString(),
    name: project.name,
    clientId: project.clientId.toString(),
    client: clientName || "",
    status: toTitleCase(project.status),
    progress: project.progress ?? 0,
    deadline: project.deadline || "",
    startDate: project.startDate || formatDate(project.createdAt),
    description: project.description || "",
    budget: project.budget ?? 0,
    team: project.team || [],
    livePreviewUrl: project.livePreviewUrl || "",
    tasks: (project.tasks || []).map((t: any) => ({
      id: t._id?.toString() || t.id,
      label: t.label,
      done: t.done,
    })),
    milestones: project.milestones || [],
    notes: project.notes || "",
    internalNotes: "",
    nextMilestone: project.nextMilestone || "",
    timeline: project.timeline || project.milestones || [],
    /** Cover / gallery media (original concept artwork for simulated records). */
    media: Array.isArray(project.media)
      ? project.media.map((m: any) => ({
          url: m.url,
          kind: m.kind === "cover" ? "cover" : "gallery",
          alt: m.alt || "",
          description: m.description || "",
        }))
      : [],
    isSimulated: Boolean(project.isSimulated),
  };
}

export function serializeOrder(order: any, clientName?: string, financials?: {
  total: number;
  totalPayments: number;
  totalRefunds: number;
  netReceived: number;
  remaining: number;
  paymentStatus: string;
}) {
  const fin = financials;
  const dueDate = order.dueDate ? new Date(order.dueDate) : null;
  const orderDate = order.orderDate ? new Date(order.orderDate) : new Date(order.createdAt);
  const done = ["completed", "cancelled", "delivered"].includes(order.status);
  const overdue = !done && dueDate ? dueDate.getTime() < Date.now() : false;
  return {
    id: shortId(order._id.toString()),
    _id: order._id.toString(),
    orderNumber: order.orderNumber || shortId(order._id.toString()),
    clientId: order.clientId.toString(),
    client: clientName || "",
    title: order.title || order.service || "",
    service: order.service,
    category: order.service,
    description: order.description || "",
    pkg: order.pkg,
    date: formatDate(order.createdAt),
    /** Business creation date/time — editable, preserved exactly. */
    orderDate: orderDate.toISOString(),
    isSimulated: Boolean(order.isSimulated),
    orderDateLabel: formatDate(orderDate),
    dueDate: dueDate ? dueDate.toISOString() : "",
    dueDateLabel: dueDate ? formatDate(dueDate) : "",
    deliveredAt: order.deliveredAt ? new Date(order.deliveredAt).toISOString() : "",
    currency: order.currency || "USD",
    priority: toTitleCase(order.priority || "normal"),
    amount: order.amount,
    paidAmount: fin ? fin.netReceived : 0,
    remainingAmount: fin ? fin.remaining : order.amount,
    totalRefunded: fin ? fin.totalRefunds : 0,
    status: toTitleCase(order.status),
    paymentStatus: toTitleCase(fin ? fin.paymentStatus : order.paymentStatus),
    deliveryStatus: toTitleCase(order.deliveryStatus),
    overdue,
    customerNotes: order.customerNotes || "",
    requirements: order.requirements || [],
    adminNotes: order.adminNotes || "",
    timeline: order.timeline || [],
    files: order.files || [],
  };
}

export function serializeInvoice(invoice: any, clientName?: string, orderNumber?: string) {
  return {
    id: invoice.invoiceNumber,
    _id: invoice._id.toString(),
    clientId: invoice.clientId.toString(),
    client: clientName || "",
    orderId: invoice.orderId ? invoice.orderId.toString() : "",
    order: orderNumber || "",
    service: invoice.service || "",
    date: formatDate(invoice.date),
    dueDate: invoice.dueDate ? formatDate(invoice.dueDate) : "",
    amount: invoice.amount,
    currency: invoice.currency || "USD",
    status: toTitleCase(invoice.status),
    items: invoice.items || [],
    hasFile: Boolean(invoice.fileId),
    fileName: invoice.fileName || "",
    fileSize: invoice.fileSize ?? 0,
    fileMime: invoice.fileMime || "",
  };
}

export function serializePayment(payment: any, clientName?: string, orderLabel?: string) {
  const methodLabels: Record<string, string> = {
    payoneer: "Payoneer Payment Request",
    stripe: "Stripe Card Payment",
    bank_transfer: "Bank Transfer",
    custom: "Custom Payment Agreement",
    cash: "Cash",
    paypal: "PayPal",
    card: "Card",
    other: "Other",
  };
  return {
    id: shortId(payment._id.toString()),
    _id: payment._id.toString(),
    clientId: payment.clientId?.toString() || "",
    client: clientName || "",
    orderId: payment.orderId?.toString() || "",
    order: orderLabel || "",
    kind: payment.kind === "refund" ? "Refund" : "Payment",
    method: methodLabels[payment.method] || payment.method,
    amount: payment.amount,
    currency: payment.currency || "USD",
    status: toTitleCase(payment.status),
    date: formatDate(payment.date),
    dateIso: payment.date ? new Date(payment.date).toISOString() : "",
    txRef: payment.txRef || payment.transactionReference || "",
    notes: payment.notes || "",
    invoiceId: payment.invoiceId?.toString() || "",
  };
}

export function serializeTicket(ticket: any, clientName?: string) {
  return {
    id: shortId(ticket._id.toString()),
    _id: ticket._id.toString(),
    clientId: ticket.clientId.toString(),
    client: clientName || "",
    subject: ticket.subject,
    priority: toTitleCase(ticket.priority),
    status: toTitleCase(ticket.status),
    lastUpdate: formatRelativeTime(ticket.updatedAt),
    created: formatDate(ticket.createdAt),
    assignee: ticket.assignee || "Support Team",
    preview: ticket.preview || ticket.replies?.[0]?.text?.slice(0, 120) || "",
    replies: ticket.replies || [],
  };
}

export function serializeNotification(notification: any) {
  return {
    id: notification._id.toString(),
    type: notification.type,
    title: notification.title,
    description: notification.description || "",
    time: formatRelativeTime(notification.createdAt),
    read: notification.read,
  };
}

export function serializeFile(file: any) {
  const ext = file.originalName?.split(".").pop()?.toLowerCase() || "";
  const typeMap: Record<string, string> = {
    pdf: "pdf",
    png: "image",
    jpg: "image",
    jpeg: "image",
    gif: "image",
    webp: "image",
    zip: "zip",
    doc: "doc",
    docx: "doc",
    mp4: "video",
    fig: "figma",
    js: "code",
    ts: "code",
    tsx: "code",
  };
  const sizeKb = file.size ? Math.round(file.size / 1024) : 0;
  return {
    id: file._id.toString(),
    name: file.name,
    type: typeMap[ext] || "doc",
    size: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
    project: file.projectId?.toString() || "General",
    uploadedBy: file.uploadedBy || "You",
    date: formatDate(file.createdAt),
    category:
      file.category === "project"
        ? "Project Files"
        : file.category === "general"
          ? "Uploaded Files"
          : "Shared Files",
  };
}

export function serializeMessage(message: any) {
  // Displayed timestamp: business `displayedAt` falls back to the real audit
  // `createdAt`. Audit timestamps are never rewritten.
  const displayed = message.displayedAt
    ? new Date(message.displayedAt)
    : message.createdAt
      ? new Date(message.createdAt)
      : new Date();
  // Legacy demo messages carried a "(Demo)" marker in the author name — strip
  // it so no demo artefacts are ever shown to users.
  const author = String(message.author || "").replace(/\s*\(Demo\)\s*$/i, "").trim();
  return {
    id: message._id.toString(),
    conversationId: message.conversationId,
    /** Relative to the customer's point of view (legacy client UI). */
    from: message.from === "client" ? "me" : "them",
    /** Absolute sender side for admin views. */
    senderRole: message.senderRole || (message.from === "client" ? "customer" : "admin"),
    author,
    text: message.text || "",
    time: formatRelativeTime(displayed),
    displayedAt: displayed.toISOString(),
    displayedLabel: formatDateTime(displayed),
    senderCustomerId: message.senderCustomerId ? message.senderCustomerId.toString() : null,
    /** Internal marker — simulated demonstration content (admin views only). */
    simulated: message.dataOrigin === "simulation",
    edited: Array.isArray(message.editHistory) && message.editHistory.length > 0,
    attachments: Array.isArray(message.attachments)
      ? message.attachments.map((a: any) => {
          const id = (a.attachmentId || a._id || "").toString();
          return {
            id,
            name: a.name || "file",
            mimeType: a.mimeType || "",
            size: a.size ?? 0,
            kind: a.kind === "image" ? "image" : "file",
            ext: a.ext || "",
            url: `/api/messages/attachments/${id}`,
          };
        })
      : [],
  };
}

export function serializeConversation(
  clientId: string,
  clientName: string,
  messages: any[],
  unread: number,
  meta: { conversationId?: string; title?: string; status?: string; simulated?: boolean } = {}
) {
  const conversationId = meta.conversationId || getClientConversationId(clientId);
  const last = messages[messages.length - 1];
  return {
    id: conversationId,
    conversationId,
    clientId,
    name: meta.title || "Project Team",
    title: meta.title || "",
    role: "Support & Project Management",
    initials: "PT",
    status: meta.status || "active",
    simulated: Boolean(meta.simulated),
    lastMessage: last?.text?.slice(0, 60) || "No messages yet",
    time: last ? formatRelativeTime(last.displayedAt || last.createdAt) : "",
    unread,
    online: true,
    messages: messages.map(serializeMessage),
  };
}
