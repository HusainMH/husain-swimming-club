import { discountRate, kd, percent } from "@/lib/pricing";
import { Icon } from "./Icon";

/**
 * The coral "you saved money" badge. Coral means savings and nothing else.
 * Shows "10% off", or "Save 9 KD" when an amount is given. Renders nothing for one child.
 */
export function DiscountBadge({ count, amount, size = "sm" }: { count: number; amount?: number; size?: "sm" | "md" }) {
  const rate = discountRate(count);
  if (!rate) return null;
  const md = size === "md";
  return (
    <span
      className="pill"
      style={{
        background: "var(--coral)",
        color: "var(--navy)",
        gap: 4,
        fontSize: md ? 13 : 11,
        padding: md ? "5px 10px" : "3px 8px",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <Icon name="gift" size={md ? 14 : 12} />
      {amount !== undefined ? `Save ${kd(amount)}` : `${percent(rate)} off`}
    </span>
  );
}
