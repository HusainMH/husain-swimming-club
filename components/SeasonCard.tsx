import type { Season } from "@/lib/data";
import { Icon } from "./Icon";

/** A season in the list: navy date tile, name, dates, status pill. The whole card is the tap target. */
export function SeasonCard({ season, onSelect }: { season: Season; onSelect: () => void }) {
  return (
    <button className="listbtn" style={{ padding: 16 }} onClick={onSelect}>
      <div className="tile date" aria-hidden="true">
        <small>{season.month}</small>
        <b>{season.day}</b>
      </div>
      <div className="grow stack" style={{ gap: 4 }}>
        <div style={{ fontSize: 17, fontWeight: 800 }}>{season.name}</div>
        <div className="small muted">{season.dates}</div>
        {season.status === "open" ? (
          <span className="pill pill-ok" style={{ fontSize: 11, padding: "3px 8px" }}>Open</span>
        ) : (
          <span className="pill pill-low" style={{ fontSize: 11, padding: "3px 8px" }}>Few spots left</span>
        )}
      </div>
      <Icon name="next" />
    </button>
  );
}
