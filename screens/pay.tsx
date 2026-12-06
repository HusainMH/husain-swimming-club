"use client";

import { useState } from "react";
import { useNav } from "@/lib/nav";
import { TopBar } from "@/components/TopBar";
import { ActionBar, Screen } from "@/components/ActionBar";
import { PayButton } from "@/components/PayButton";
import { DiscountBadge } from "@/components/DiscountBadge";
import { Field } from "@/components/Field";
import { Icon } from "@/components/Icon";
import { PERIODS, SEASONS, byId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { kd } from "@/lib/pricing";
import { useStepGuard } from "@/lib/useStepGuard";

const validMobile = (m: string) => m.replace(/\D/g, "").length >= 8;

export default function PayStep() {
  const go = useNav();
  const { booking, update, price } = useBooking();
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const show = useStepGuard(
    !!(booking.season && booking.period && booking.shift && booking.group) && booking.children.every((c) => c.name.trim()),
    "children",
  );
  if (!show) return null;

  const season = byId(SEASONS, booking.season)!;
  const period = byId(PERIODS, booking.period)!;
  const n = booking.children.length;

  const nameErr = !booking.parentName.trim() ? "Add your name for the receipt" : undefined;
  const mobileErr = !validMobile(booking.mobile) ? "Add a mobile number with at least 8 digits" : undefined;

  const pay = () => {
    if (nameErr || mobileErr) {
      setTried(true);
      return;
    }
    setBusy(true);
    // Demo only: pretend the payment provider answers after a moment.
    setTimeout(() => {
      const ref = `HSC-${Math.floor(1000 + Math.random() * 9000)}`;
      update({ ref, paidTotal: price.total });
      go("done");
    }, 1400);
  };

  return (
    <>
      <TopBar title="Pay" step={4} backTo="review" />
      <Screen>
        <h1 className="h1">Almost there.</h1>

        <div className="paysum">
          <div className="grow stack" style={{ gap: 2 }}>
            <span className="small" style={{ color: "var(--on-navy-muted)" }}>
              {period.title} · {season.name}
            </span>
            <span style={{ fontSize: 28, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{kd(price.total)}</span>
            {price.discount > 0 && (
              <span className="small" style={{ color: "var(--coral-2)", fontWeight: 800 }}>
                You saved {kd(price.discount)}
              </span>
            )}
          </div>
          <DiscountBadge count={n} size="md" />
        </div>

        <section className="stack g14" aria-labelledby="you-h">
          <h2 id="you-h" className="section-title">
            Your details
          </h2>
          <Field
            id="parent"
            label="Your name"
            placeholder="e.g. Fatima"
            autoComplete="name"
            value={booking.parentName}
            onChange={(e) => update({ parentName: e.target.value })}
            error={tried ? nameErr : undefined}
          />
          <Field
            id="mobile"
            label="Mobile, for the receipt"
            placeholder="+965 5000 0000"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={booking.mobile}
            onChange={(e) => update({ mobile: e.target.value })}
            error={tried ? mobileErr : undefined}
          />
        </section>

        <section className="stack g10" aria-labelledby="method-h">
          <h2 id="method-h" className="section-title">
            How would you like to pay?
          </h2>
          <div className="grid2" role="group" aria-label="Payment method">
            <button className={`method${booking.method === "card" ? " is-sel" : ""}`} aria-pressed={booking.method === "card"} onClick={() => update({ method: "card" })}>
              <Icon name="card" size={22} />
              Card
            </button>
            <button className={`method${booking.method === "wallet" ? " is-sel" : ""}`} aria-pressed={booking.method === "wallet"} onClick={() => update({ method: "wallet" })}>
              <Icon name="phone" size={22} />
              Phone wallet
            </button>
          </div>
          <div className="restored" style={{ background: "var(--cyan-soft)", color: "var(--cyan-ink)" }}>
            <Icon name="shield" />
            <span className="grow">Demo checkout: no card details are asked for and nothing is charged.</span>
          </div>
        </section>
      </Screen>
      <ActionBar note="You’ll only be charged once.">
        <PayButton
          amount={price.total}
          busy={busy}
          missing={tried && (nameErr || mobileErr) ? "Add your name and mobile" : undefined}
          onPay={pay}
        />
      </ActionBar>
    </>
  );
}
