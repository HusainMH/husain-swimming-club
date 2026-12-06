"use client";

import { useNav } from "@/lib/nav";
import { ActionBar, Screen } from "@/components/ActionBar";
import { ConfirmationToast } from "@/components/ConfirmationToast";
import { SwimPass } from "@/components/SwimPass";
import { Icon } from "@/components/Icon";
import { GROUPS, PERIODS, SEASONS, SHIFTS, ageGroupFor, byId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { kd } from "@/lib/pricing";
import { useStepGuard } from "@/lib/useStepGuard";

export default function Done() {
  const go = useNav();
  const { booking, reset } = useBooking();
  const show = useStepGuard(!!booking.ref, "home");
  if (!show) return null;

  const season = byId(SEASONS, booking.season)!;
  const period = byId(PERIODS, booking.period)!;
  const shift = byId(SHIFTS, booking.shift)!;
  const group = byId(GROUPS, booking.group)!;

  const again = () => {
    reset();
    go("home");
  };

  return (
    <>
      <ConfirmationToast title="Payment received" detail={`${kd(booking.paidTotal ?? 0)} · booking ${booking.ref}`} />
      <Screen>
        <div className="stack g14" style={{ alignItems: "center", textAlign: "center", paddingTop: 24 }}>
          <div className="success pop">
            <span className="ripple" />
            <span className="dot">
              <Icon name="check" size={44} />
            </span>
          </div>
          <h1 className="h1">You’re booked!</h1>
          <p className="muted">
            We sent the receipt to {booking.mobile.trim()}. Show a Swim Pass at the front desk on the first day.
          </p>
        </div>

        <section className="stack g14" aria-label="Swim Passes">
          {booking.children.map((c, i) => (
            <SwimPass
              key={i}
              name={c.name.trim()}
              group={ageGroupFor(c.age).name}
              code={`${booking.ref}-${i + 1}`}
              plan={period.passLabel}
              starts={season.starts}
              when={`${group.days} at ${shift.time}`}
            />
          ))}
        </section>

        <div className="note-ok">
          <Icon name="sun" />
          <span>Bring a swimsuit, cap, goggles and a towel. See you at the pool!</span>
        </div>
      </Screen>
      <ActionBar>
        <button className="btn btn-primary" onClick={again}>
          Book another class
        </button>
      </ActionBar>
    </>
  );
}
