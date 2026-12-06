"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

// One page, one step at a time. The step lives in the address after "#" (e.g. #children),
// so the phone's back button works and the site runs anywhere, including as a shared claude.ai page.
export const STEPS = ["home", "class", "children", "review", "pay", "done"] as const;
export type Step = (typeof STEPS)[number];

const isStep = (s: string): s is Step => (STEPS as readonly string[]).includes(s);
const fromHash = (): Step => {
  const h = typeof location === "undefined" ? "" : location.hash.slice(1);
  return isStep(h) ? h : "home";
};

type Go = (step: Step, opts?: { replace?: boolean }) => void;
const NavContext = createContext<{ step: Step; go: Go } | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<Step>("home");

  useEffect(() => {
    setStep(fromHash());
    const onHash = () => setStep(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback<Go>((next, opts) => {
    const hash = next === "home" ? "" : `#${next}`;
    try {
      const url = location.pathname + location.search + hash;
      if (opts?.replace) history.replaceState(null, "", url);
      else history.pushState(null, "", url);
    } catch {
      location.hash = hash;
    }
    setStep(next);
    window.scrollTo(0, 0);
  }, []);

  return <NavContext.Provider value={{ step, go }}>{children}</NavContext.Provider>;
}

function useNavContext() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used inside NavProvider");
  return ctx;
}

export const useNav = () => useNavContext().go;
export const useStep = () => useNavContext().step;
