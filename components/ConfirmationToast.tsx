"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/**
 * A green toast that pops in at the top of the screen, then hides itself.
 * Announced to screen readers; the parent can also close it.
 */
export function ConfirmationToast({ title, detail, duration = 5000 }: { title: string; detail?: string; duration?: number }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setOpen(false), duration);
    return () => clearTimeout(t);
  }, [duration]);

  if (!open) return null;

  return (
    <div className="toast-wrap">
      <div role="status" className="toast pop">
        <span className="toast-ico">
          <Icon name="check" size={18} />
        </span>
        <div className="grow stack" style={{ gap: 1 }}>
          <span style={{ fontWeight: 800 }}>{title}</span>
          {detail && <span className="small">{detail}</span>}
        </div>
        <button className="toast-x" aria-label="Close message" onClick={() => setOpen(false)}>
          ×
        </button>
      </div>
    </div>
  );
}
