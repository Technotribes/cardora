"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useIsAdmin } from "@/hooks/use-user";

const WatermarkHiddenContext = createContext(false);

export function useWatermarkHidden() {
  return useContext(WatermarkHiddenContext);
}

export function HideWatermark({ children }: { children: ReactNode }) {
  return (
    <WatermarkHiddenContext.Provider value={true}>
      {children}
    </WatermarkHiddenContext.Provider>
  );
}

export function HideWatermarkForAdmin({ children }: { children: ReactNode }) {
  const isAdmin = useIsAdmin();
  return (
    <WatermarkHiddenContext.Provider value={isAdmin}>
      {children}
    </WatermarkHiddenContext.Provider>
  );
}
