"use client";

import { useNav, type Step } from "@/lib/nav";
import { Icon } from "./Icon";

export const TOTAL_STEPS = 4;

/** Sticky header: back, step title, "Step N of 4", cyan progress bar. */
export function TopBar({ title, step, backTo }: { title: string; step: number; backTo: Step }) {
  const go = useNav();
  return (
    <header className="topbar wrap">
      <div className="topbar-in">
        <button className="iconbtn" aria-label="Back" onClick={() => go(backTo)}>
          <Icon name="back" size={22} />
        </button>
        <div className="grow stack" style={{ alignItems: "center", gap: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800 }}>{title}</div>
          <div className="small muted" style={{ fontWeight: 600 }}>
            Step {step} of {TOTAL_STEPS}
          </div>
        </div>
        <div style={{ width: 44, height: 44 }} />
      </div>
      <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL_STEPS} aria-valuenow={step} aria-label="Booking progress">
        <div style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
      </div>
    </header>
  );
}
