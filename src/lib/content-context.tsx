"use client";

import { createContext, useContext, type ReactNode } from "react";
import { portfolio } from "./config";
import type { Portfolio } from "./types";

const PortfolioContext = createContext<Portfolio>(portfolio);

export function ContentProvider({ children }: { children: ReactNode }) {
  return (
    <PortfolioContext.Provider value={portfolio}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function useContent(): Portfolio {
  return useContext(PortfolioContext);
}
