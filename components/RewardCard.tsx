import { kd, percent } from "@/lib/pricing";
import { Icon } from "./Icon";

/** Coral card with bubbles: how much the family saved. With one child, a cyan tease instead. */
export function RewardCard({ count, saved, rate, onAddChild }: { count: number; saved: number; rate: number; onAddChild: () => void }) {
  if (!rate) {
    return (
      <div className="tease">
        <div className="row g10">
          <div className="meter-ico">
            <Icon name="gift" size={18} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 800 }}>Add a brother or sister and save 10%.</div>
        </div>
        <button className="btn-outline" onClick={onAddChild}>
          <Icon name="plus" size={18} />
          Add a child
        </button>
      </div>
    );
  }
  return (
    <div className="reward pop">
      <svg className="bubbles" width="160" height="120" viewBox="0 0 160 120" aria-hidden="true">
        <circle cx="120" cy="30" r="34" fill="var(--coral-2)" />
        <circle cx="58" cy="18" r="10" fill="var(--coral-2)" />
        <circle cx="146" cy="92" r="14" fill="var(--coral-2)" />
      </svg>
      <div className="gift">
        <Icon name="gift" size={22} />
      </div>
      <div style={{ fontSize: 15, fontWeight: 800 }}>Family discount unlocked!</div>
      <div className="big">You save {kd(saved)}</div>
      <div style={{ fontSize: 14, fontWeight: 700 }}>
        {count} children · {percent(rate)} off your total
      </div>
    </div>
  );
}
