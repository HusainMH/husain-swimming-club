import { Icon } from "./Icon";

/**
 * Minus / number / plus. `lg` (48px) for the number of children, `md` (44px) for an age.
 * At a limit the button is disabled, so it can't be tapped past it.
 */
export function ChildStepper({
  value,
  min,
  max,
  onChange,
  size = "lg",
  lessLabel,
  moreLabel,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  size?: "lg" | "md";
  lessLabel: string;
  moreLabel: string;
}) {
  const icon = size === "lg" ? 22 : 18;
  return (
    <div className="row g10">
      <button type="button" className={`step ${size}`} aria-label={lessLabel} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Icon name="minus" size={icon} />
      </button>
      <div
        className={size === "lg" ? "count" : undefined}
        style={size === "md" ? { width: 30, textAlign: "center", fontSize: 20, fontWeight: 800, fontVariantNumeric: "tabular-nums" } : undefined}
        aria-live="polite"
      >
        {value}
      </div>
      <button type="button" className={`step ${size}`} aria-label={moreLabel} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Icon name="plus" size={icon} />
      </button>
    </div>
  );
}
