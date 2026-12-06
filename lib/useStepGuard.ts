"use client";

import { useEffect } from "react";
import { useBooking } from "./booking";
import { useNav, type Step } from "./nav";

/**
 * Sends the parent back to the right step if they land on a screen too early
 * (a shared link, a refresh after the booking was cleared). Returns true when the screen can show.
 */
export function useStepGuard(allowed: boolean, fallback: Step) {
  const { ready } = useBooking();
  const go = useNav();
  useEffect(() => {
    if (ready && !allowed) go(fallback, { replace: true });
  }, [ready, allowed, fallback, go]);
  return ready && allowed;
}
