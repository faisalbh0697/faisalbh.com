"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { OptInModal } from "@/components/OptInModal";

type OptInContextValue = {
  openOptIn: () => void;
};

const OptInContext = createContext<OptInContextValue | null>(null);

export function OptInProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openOptIn = useCallback(() => setOpen(true), []);
  const closeOptIn = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openOptIn }), [openOptIn]);

  return (
    <OptInContext.Provider value={value}>
      {children}
      <OptInModal open={open} onClose={closeOptIn} />
    </OptInContext.Provider>
  );
}

export function useOptIn() {
  const context = useContext(OptInContext);
  if (!context) {
    throw new Error("useOptIn must be used within OptInProvider");
  }
  return context;
}

export function OptInButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openOptIn } = useOptIn();

  return (
    <button type="button" className={className} onClick={openOptIn}>
      {children}
    </button>
  );
}
