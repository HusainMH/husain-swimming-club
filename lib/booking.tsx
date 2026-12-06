"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PERIODS, byId } from "./data";
import { priceFor } from "./pricing";

export type Child = { name: string; age: number };

export type Booking = {
  season: string | null;
  period: string | null;
  shift: string | null;
  group: string | null;
  children: Child[];
  parentName: string;
  mobile: string;
  method: "card" | "wallet";
  ref: string | null; // set once paid
  paidTotal: number | null;
};

const EMPTY: Booking = {
  season: null,
  period: "month",
  shift: null,
  group: null,
  children: [{ name: "", age: 6 }],
  parentName: "",
  mobile: "",
  method: "card",
  ref: null,
  paidTotal: null,
};

const KEY = "hsc-booking";

type Ctx = {
  booking: Booking;
  ready: boolean; // true once the saved booking has been read back
  update: (patch: Partial<Booking>) => void;
  reset: () => void;
  price: ReturnType<typeof priceFor>;
};

const BookingContext = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<Booking>(EMPTY);
  const [ready, setReady] = useState(false);

  // Keep progress if the parent refreshes or switches apps mid-booking.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setBooking({ ...EMPTY, ...JSON.parse(saved) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(booking));
    } catch {}
  }, [booking, ready]);

  const update = useCallback((patch: Partial<Booking>) => setBooking((b) => ({ ...b, ...patch })), []);
  const reset = useCallback(() => setBooking(EMPTY), []);

  const price = useMemo(() => {
    const p = byId(PERIODS, booking.period);
    return priceFor(p?.price ?? 0, booking.children.length);
  }, [booking.period, booking.children.length]);

  return (
    <BookingContext.Provider value={{ booking, ready, update, reset, price }}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
