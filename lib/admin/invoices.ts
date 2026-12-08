import { Invoice } from "@/lib/models/Invoice";
import { Order } from "@/lib/models/Order";
import { generateInvoiceNumber } from "@/lib/utils/ids";

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Ensure the order's ONE primary invoice exists and return it.
 *
 * - If an invoice is already linked to the order, it is reused (never
 *   duplicated, never overwritten).
 * - Otherwise a single invoice is created atomically (upsert keyed on
 *   orderId — backed by a unique sparse index), so repeated API requests
 *   can never create multiple invoices for the same order.
 * - Uses the existing Invoice model and invoice number generator.
 */
export async function ensureInvoiceForOrder(
  order: any,
  options: { notify?: (invoiceNumber: string, amount: number) => Promise<void> } = {}
) {
  const orderId = order._id;

  const existing = await Invoice.findOne({ orderId });
  if (existing) {
    // Keep the reverse link healthy without touching the invoice itself.
    if (!order.invoiceId) {
      await Order.updateOne({ _id: orderId }, { $set: { invoiceId: existing._id } });
    }
    return { invoice: existing, created: false };
  }

  const invoiceNumber = await generateInvoiceNumber();
  const businessDate = order.orderDate ? new Date(order.orderDate) : new Date(order.createdAt ?? Date.now());

  let invoice;
  let created = false;
  try {
    // Race-safe: the unique sparse index on orderId rejects duplicates.
    invoice = await Invoice.create({
      orderId,
      clientId: order.clientId,
      invoiceNumber,
      service: order.service || order.title || "Professional Services",
      amount: order.amount ?? 0,
      currency: order.currency || "USD",
      date: businessDate,
      dueDate: order.dueDate || undefined,
      status: "pending",
      items: [
        {
          description: order.title || order.service || "Services",
          qty: 1,
          price: order.amount ?? 0,
        },
      ],
    });
    created = true;
  } catch (error: any) {
    if (error?.code === 11000) {
      // Another request created it first — reuse, never duplicate.
      invoice = await Invoice.findOne({ orderId });
    } else {
      throw error;
    }
  }
  if (!invoice) throw new Error("Failed to create invoice for order");

  await Order.updateOne({ _id: orderId }, { $set: { invoiceId: invoice._id } });

  // Only a genuinely created invoice notifies (reused ones never re-notify).
  if (created && options.notify) {
    await options.notify(invoice.invoiceNumber, invoice.amount);
  }

  return { invoice, created };
}