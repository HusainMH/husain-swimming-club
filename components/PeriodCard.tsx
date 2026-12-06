import type { Period } from "@/lib/data";
import { kd } from "@/lib/pricing";

/** Radio-style card for a booking period (the design's PlanCard). */
export function PeriodCard({ period, selected, onSelect }: { period: Period; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" className={`plan${selected ? " is-sel" : ""}`} aria-pressed={selected} onClick={onSelect}>
      <span className="radio" />
      <div className="grow stack" style={{ gap: 3 }}>
        <div className="row g8" style={{ flexWrap: "wrap" }}>
          <span style={{ fontSize: 17, fontWeight: 800 }}>{period.title}</span>
          {period.badge && (
            <span className="pill pill-low" style={{ fontSize: 11, padding: "3px 8px" }}>
              {period.badge}
            </span>
          )}
        </div>
        <div className="small muted">{period.desc}</div>
      </div>
      <div className="stack" style={{ alignItems: "flex-end" }}>
        <span className="price">{kd(period.price)}</span>
        <span className="muted" style={{ fontSize: 12 }}>
          per child
        </span>
      </div>
    </button>
  );
}
