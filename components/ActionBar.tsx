import type { ReactNode } from "react";

/** Fixed bottom bar holding the screen's one primary button, clear of the phone's home bar. */
export function ActionBar({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="ctabar">
      <div className="ctabar-in wrap stack g8">
        {children}
        {note && (
          <p className="small muted" style={{ textAlign: "center" }}>
            {note}
          </p>
        )}
      </div>
    </div>
  );
}

/** Wraps a screen's content so it can scroll clear of the ActionBar. */
export function Screen({ children, withBar = true }: { children: ReactNode; withBar?: boolean }) {
  return (
    <main className="screen wrap up stack g24" style={{ paddingBottom: withBar ? 132 : 28 }}>
      {children}
    </main>
  );
}
