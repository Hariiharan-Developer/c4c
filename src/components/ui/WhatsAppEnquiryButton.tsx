"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { openEnquiryChoiceModal } from "@/lib/swal";

interface WhatsAppEnquiryButtonProps {
  contextLabel: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  onAfterClick?: () => void;
  children: ReactNode;
}

export function WhatsAppEnquiryButton({
  contextLabel,
  size = "md",
  className,
  onAfterClick,
  children,
}: WhatsAppEnquiryButtonProps) {
  return (
    <Button
      type="button"
      variant="whatsapp"
      size={size}
      className={className}
      onClick={() => {
        onAfterClick?.();
        void openEnquiryChoiceModal(contextLabel);
      }}
    >
      {children}
    </Button>
  );
}
