import { kd } from "@/lib/pricing";
import { Icon } from "./Icon";

/**
 * The primary button on the Pay screen. Its label carries the amount.
 * Busy: spinner + "Processing…", and it can't be tapped twice.
 * Disabled: says what is still missing.
 */
export function PayButton({
  amount,
  busy,
  missing,
  onPay,
}: {
  amount: number;
  busy: boolean;
  missing?: string;
  onPay: () => void;
}) {
  if (busy) {
    return (
      <button className="btn btn-primary is-busy" disabled aria-live="polite">
        <Icon name="spinner" className="spin" />
        Processing…
      </button>
    );
  }
  return (
    <button className="btn btn-primary" disabled={!!missing} onClick={onPay}>
      {!missing && <Icon name="lock" size={18} />}
      {missing ?? `Pay ${kd(amount)}`}
    </button>
  );
}
