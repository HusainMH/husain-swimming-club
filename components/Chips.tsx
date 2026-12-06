import type { ReactNode } from "react";

export type ChipOption = {
  id: string;
  label: ReactNode; // the bold line
  sub?: ReactNode; // the small line
  subTone?: "ok" | "low";
  full?: boolean; // still tappable: the screen explains what to do instead
};

/**
 * A grid of equal chips where exactly one is picked.
 * Selected = cyan fill + ink border + aria-pressed, never colour alone.
 * Full = dashed, grey and struck through.
 */
export function Chips({
  label,
  options,
  value,
  onChange,
  columns = 3,
}: {
  label: string;
  options: ChipOption[];
  value: string | null;
  onChange: (id: string) => void;
  columns?: 2 | 3 | 5;
}) {
  return (
    <div role="group" aria-label={label} className={`grid${columns}`}>
      {options.map((o) => {
        const sel = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            className={`chip${sel ? " is-sel" : ""}${o.full ? " is-full" : ""}`}
            aria-pressed={sel}
            onClick={() => onChange(o.id)}
          >
            <b>{o.label}</b>
            {o.sub && (
              <small className={!sel && !o.full && o.subTone ? `spots-${o.subTone}` : undefined}>{o.sub}</small>
            )}
          </button>
        );
      })}
    </div>
  );
}
