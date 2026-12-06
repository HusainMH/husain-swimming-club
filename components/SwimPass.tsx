/** The navy ticket each child gets after paying. */
export function SwimPass({
  name,
  group,
  code,
  plan,
  starts,
  when,
}: {
  name: string;
  group: string;
  code: string;
  plan: string;
  starts: string;
  when: string;
}) {
  return (
    <article className="ticket" aria-label={`Swim Pass for ${name}`}>
      <div className="stripe" />
      <div className="stack g8" style={{ padding: "16px 18px 14px" }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".14em", color: "var(--cyan)" }}>SWIM PASS</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--on-navy-muted)" }}>{code}</span>
        </div>
        <div className="row g10" style={{ flexWrap: "wrap" }}>
          <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em" }}>{name}</span>
          <span className="pill" style={{ background: "var(--cyan)", color: "var(--on-cyan)" }}>
            {group}
          </span>
        </div>
      </div>
      <div className="notch">
        <i />
      </div>
      <div className="grid2" style={{ padding: "8px 18px 18px", gap: 12 }}>
        <div className="stack" style={{ gap: 2 }}>
          <span className="k">PLAN</span>
          <span className="v">{plan}</span>
        </div>
        <div className="stack" style={{ gap: 2 }}>
          <span className="k">STARTS</span>
          <span className="v">{starts}</span>
        </div>
        <div className="stack" style={{ gap: 2, gridColumn: "span 2" }}>
          <span className="k">WHEN</span>
          <span className="v">{when}</span>
        </div>
      </div>
    </article>
  );
}
