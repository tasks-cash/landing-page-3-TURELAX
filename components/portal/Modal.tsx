"use client";

import type { ReactNode } from "react";
import PremiumDialog from "./dialogs/PremiumDialog";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "form-sm" | "form-md" | "form-lg";
};

const sizeMap = {
  sm: "sm" as const,
  md: "md" as const,
  lg: "lg" as const,
  "form-sm": "form-sm" as const,
  "form-md": "form-md" as const,
  "form-lg": "form-lg" as const,
};

export default function Modal({ open, onClose, title, description, children, footer, size = "md" }: ModalProps) {
  return (
    <PremiumDialog open={open} onClose={onClose} title={title} description={description} size={sizeMap[size]} footer={footer}>
      {children}
    </PremiumDialog>
  );
}
