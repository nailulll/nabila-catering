"use client";

import type { ReactNode } from "react";
import { useOrder } from "@/components/order-provider";
import type { CatalogItemId } from "@/types";

interface OrderDrawerButtonProps {
  itemId: CatalogItemId;
  className?: string;
  children: ReactNode;
}

export function OrderDrawerButton({
  itemId,
  className,
  children,
}: OrderDrawerButtonProps) {
  const { openOrderDrawer } = useOrder();

  return (
    <button
      type="button"
      onClick={() => openOrderDrawer(itemId)}
      className={className}
    >
      {children}
    </button>
  );
}

interface CopyTextButtonProps {
  text: string;
  successMessage: string;
  className?: string;
  children: ReactNode;
}

export function CopyTextButton({
  text,
  successMessage,
  className,
  children,
}: CopyTextButtonProps) {
  const { copyText } = useOrder();

  return (
    <button
      type="button"
      onClick={() => copyText(text, successMessage)}
      className={className}
    >
      {children}
    </button>
  );
}
