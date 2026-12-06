import { Icon } from "./Icon";

const STEPS = [
  { title: "1 child", sub: "Full price" },
  { title: "2 children", sub: "10% off" },
  { title: "3 or more", sub: "15% off" },
];

/** Three bars that fill cyan, then coral once a family discount unlocks. */
export function DiscountMeter({ count }: { count: number }) {
  const on = count >= 2;
  const filled = Math.min(count, 3);
  const msg =
    count >= 3
      ? "15% family discount unlocked! That’s our best price."
      : count === 2
        ? "10% family discount unlocked! A 3rd child makes it 15%."
        : "Add a 2nd child to save 10% on everything.";

  return (
    <div className={`meter-card${on ? " on" : ""}`}>
      <div className="row g10">
        <div className="meter-ico">
          <Icon name="gift" size={18} />
        </div>
        <div className="meter-msg" role="status">
          {msg}
        </div>
      </div>
      <div className="grid3" style={{ gap: 6 }}>
        {STEPS.map((s, i) => (
          <div key={s.title} className="stack g6">
            <div className={`bar${i < filled ? (on ? " r" : " c") : ""}`} />
            <div className="stack" style={{ gap: 1 }}>
              <span style={{ fontSize: 12, fontWeight: 800 }}>{s.title}</span>
              <span className="muted" style={{ fontSize: 12 }}>
                {s.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
