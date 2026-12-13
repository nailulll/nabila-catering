"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import OrderDrawer from "@/components/order-drawer";
import { getOrderCatalogItem } from "@/constants";
import type { CatalogItemId } from "@/types";

interface OrderContextValue {
  openOrderDrawer: (itemId?: CatalogItemId) => void;
  closeOrderDrawer: () => void;
  showToast: (message: string) => void;
  copyText: (text: string, successMessage: string) => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] =
    useState<CatalogItemId>("paket-acara");
  const [qtyValue, setQtyValue] = useState<string>(
    String(getOrderCatalogItem("paket-acara").defQty)
  );

  const [toastMessage, setToastMessage] = useState("Tersalin!");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const fallbackCopy = useCallback(
    (text: string, successMessage: string) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast(successMessage);
      } catch {
        showToast("Gagal menyalin otomatis.");
      }
      document.body.removeChild(textarea);
    },
    [showToast]
  );

  const copyText = useCallback(
    (text: string, successMessage: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(successMessage))
          .catch(() => fallbackCopy(text, successMessage));
      } else {
        fallbackCopy(text, successMessage);
      }
    },
    [fallbackCopy, showToast]
  );

  const handleSelectItem = useCallback((nextKey: CatalogItemId) => {
    const item = getOrderCatalogItem(nextKey);
    setSelectedItemId(nextKey);
    setQtyValue(String(item.defQty || 30));
  }, []);

  const openOrderDrawer = useCallback(
    (itemId: CatalogItemId = "paket-acara") => {
      handleSelectItem(itemId);
      setIsDrawerOpen(true);
    },
    [handleSelectItem]
  );

  const closeOrderDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  return (
    <OrderContext.Provider
      value={{ openOrderDrawer, closeOrderDrawer, showToast, copyText }}
    >
      {children}

      <OrderDrawer
        isOpen={isDrawerOpen}
        selectedKey={selectedItemId}
        qtyValue={qtyValue}
        onSelectKeyChange={handleSelectItem}
        onQtyChange={setQtyValue}
        onClose={closeOrderDrawer}
        onCopy={copyText}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-5 right-5 z-50 bg-ink text-cream text-xs font-medium px-4 py-2.5 rounded-md shadow-lg transition-all duration-200 ${
          toastVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3"
        }`}
      >
        {toastMessage}
      </div>
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return context;
}
