"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import NotificationDrawer from "./NotificationDrawer";
import SuccessDialog from "./SuccessDialog";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import CreateProjectWizard from "./CreateProjectWizard";
import ProjectDetailsModal from "./ProjectDetailsModal";
import InvoicePreviewDialog from "./InvoicePreviewDialog";
import PaymentCheckoutDialog from "./PaymentCheckoutDialog";
import type { DemoInvoice } from "@/lib/data/portal-demo";

type SuccessState = {
  open: boolean;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

type DeleteState = {
  open: boolean;
  title?: string;
  description?: string;
  impact?: string;
  itemName?: string;
  onConfirm?: () => void | Promise<void>;
  loading?: boolean;
};

type DialogContextValue = {
  openNotifications: () => void;
  openCreateProject: () => void;
  openProjectDetails: (id: string) => void;
  openInvoice: (invoice: DemoInvoice, onPay?: () => void) => void;
  openPayment: (opts: { amount: number; invoiceId?: string; invoiceLabel?: string }) => void;
  showSuccess: (opts: Omit<SuccessState, "open">) => void;
  showDeleteConfirm: (opts: Omit<DeleteState, "open"> & { onConfirm: () => void | Promise<void> }) => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

export function useDialogs(): DialogContextValue {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    return {
      openNotifications: () => {},
      openCreateProject: () => {},
      openProjectDetails: () => {},
      openInvoice: () => {},
      openPayment: () => {},
      showSuccess: () => {},
      showDeleteConfirm: () => {},
    };
  }
  return ctx;
}

export function DialogProvider({ children }: { children: ReactNode }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [projectDetailsId, setProjectDetailsId] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<DemoInvoice | null>(null);
  const invoicePayHandlerRef = useRef<(() => void) | undefined>(undefined);
  const [payment, setPayment] = useState<{ amount: number; invoiceId?: string; invoiceLabel?: string } | null>(null);
  const [success, setSuccess] = useState<SuccessState>({ open: false, title: "" });
  const [deleteState, setDeleteState] = useState<DeleteState>({ open: false });

  const showSuccess = useCallback((opts: Omit<SuccessState, "open">) => {
    setSuccess({ open: true, ...opts });
  }, []);

  const showDeleteConfirm = useCallback(
    (opts: Omit<DeleteState, "open"> & { onConfirm: () => void | Promise<void> }) => {
      setDeleteState({ open: true, ...opts });
    },
    []
  );

  const value = useMemo<DialogContextValue>(
    () => ({
      openNotifications: () => setNotificationsOpen(true),
      openCreateProject: () => setCreateProjectOpen(true),
      openProjectDetails: (id) => setProjectDetailsId(id),
      openInvoice: (inv, onPay) => {
        setInvoice(inv);
        invoicePayHandlerRef.current = onPay;
      },
      openPayment: (opts) => setPayment(opts),
      showSuccess,
      showDeleteConfirm,
    }),
    [showSuccess, showDeleteConfirm]
  );

  return (
    <DialogContext.Provider value={value}>
      {children}

      <NotificationDrawer open={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
      <CreateProjectWizard open={createProjectOpen} onClose={() => setCreateProjectOpen(false)} />
      <ProjectDetailsModal
        open={!!projectDetailsId}
        onClose={() => setProjectDetailsId(null)}
        projectId={projectDetailsId}
      />
      <InvoicePreviewDialog
        open={!!invoice}
        onClose={() => {
          setInvoice(null);
          invoicePayHandlerRef.current = undefined;
        }}
        invoice={invoice}
        onPay={() => invoicePayHandlerRef.current?.()}
      />
      <PaymentCheckoutDialog
        open={!!payment}
        onClose={() => setPayment(null)}
        amount={payment?.amount}
        invoiceId={payment?.invoiceId}
        invoiceLabel={payment?.invoiceLabel}
      />
      <SuccessDialog
        open={success.open}
        onClose={() => setSuccess((s) => ({ ...s, open: false }))}
        title={success.title}
        description={success.description}
        actionLabel={success.actionLabel}
        onAction={success.onAction}
      />
      <DeleteConfirmDialog
        open={deleteState.open}
        onClose={() => setDeleteState({ open: false })}
        title={deleteState.title}
        description={deleteState.description}
        impact={deleteState.impact}
        itemName={deleteState.itemName}
        loading={deleteState.loading}
        onConfirm={async () => {
          setDeleteState((s) => ({ ...s, loading: true }));
          try {
            await deleteState.onConfirm?.();
            setDeleteState({ open: false });
          } finally {
            setDeleteState((s) => ({ ...s, loading: false }));
          }
        }}
      />
    </DialogContext.Provider>
  );
}
