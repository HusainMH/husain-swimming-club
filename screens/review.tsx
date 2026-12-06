"use client";

import { useNav } from "@/lib/nav";
import { TopBar } from "@/components/TopBar";
import { ActionBar, Screen } from "@/components/ActionBar";
import { RewardCard } from "@/components/RewardCard";
import { DiscountBadge } from "@/components/DiscountBadge";
import { Icon } from "@/components/Icon";
import { GROUPS, PERIODS, SEASONS, SHIFTS, ageGroupFor, byId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { kd, percent } from "@/lib/pricing";
import { useStepGuard } from "@/lib/useStepGuard";

export default function ReviewStep() {
  const go = useNav();
  const { booking, update, price } = useBooking();
  const show = useStepGuard(
    !!(booking.season && booking.period && booking.shift && booking.group) && booking.children.every((c) => c.name.trim()),
    "children",
  );
  if (!show) return null;

  const season = byId(SEASONS, booking.season)!;
  const period = byId(PERIODS, booking.period)!;
  const shift = byId(SHIFTS, booking.shift)!;
  const group = byId(GROUPS, booking.group)!;
  const n = booking.children.length;

  const addChild = () => {
    update({ children: [...booking.children, { name: "", age: 6 }] });
    go("children");
  };

  return (
    <>
      <TopBar title="Your price" step={3} backTo="children" />
      <Screen>
        <div className="stack g6">
          <h1 className="h1">Here’s your booking.</h1>
          <p className="muted">Check it over. Nothing is charged until you pay.</p>
        </div>

        <RewardCard count={n} saved={price.discount} rate={price.rate} onAddChild={addChild} />

        <section className="card" aria-label="Class details">
          <div className="summary-row">
            <Icon name="cal" />
            <div className="grow stack" style={{ gap: 1 }}>
              <span style={{ fontWeight: 800 }}>{season.name}</span>
              <span className="small muted">
                {period.title} · starts {season.starts}
              </span>
            </div>
          </div>
          <div className="summary-row">
            <Icon name="clock" />
            <div className="grow stack" style={{ gap: 1 }}>
              <span style={{ fontWeight: 800 }}>
                {group.days} at {shift.time}
              </span>
              <span className="small muted">
                {group.name} · {shift.name}
              </span>
            </div>
            <button className="linkbtn accent" onClick={() => go("class")}>
              Edit
            </button>
          </div>
        </section>

        <section className="card" aria-labelledby="kids-h">
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h2 id="kids-h" className="section-title">
              Swimmers
            </h2>
            <button className="linkbtn accent" onClick={() => go("children")}>
              Edit children
            </button>
          </div>
          {booking.children.map((c, i) => {
            const g = ageGroupFor(c.age);
            return (
              <div key={i} className="line">
                <div className={`avatar t-${g.id}`} aria-hidden="true">
                  {c.name.trim()[0]?.toUpperCase()}
                </div>
                <div className="grow stack" style={{ gap: 1 }}>
                  <span style={{ fontWeight: 800 }}>{c.name.trim()}</span>
                  <span className="small muted">
                    {g.name} · age {c.age}
                  </span>
                </div>
                <span style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{kd(period.price)}</span>
              </div>
            );
          })}
        </section>

        <section className="totals" aria-label="Price">
          <div className="r">
            <span className="muted">
              Subtotal · {n} {n === 1 ? "child" : "children"}
            </span>
            <span className="muted">{kd(price.subtotal)}</span>
          </div>
          {price.rate > 0 && (
            <div className="r">
              <span className="row g8">
                Family discount <DiscountBadge count={n} />
              </span>
              <span className="disc">−{kd(price.discount)}</span>
            </div>
          )}
          <div className="r" style={{ borderTop: "1px solid var(--line)", paddingTop: 10 }}>
            <span style={{ fontWeight: 800 }}>Total</span>
            <span className="total-big">{kd(price.total)}</span>
          </div>
          {price.rate > 0 && (
            <p className="small muted">
              {percent(price.rate)} off because {n} children are booked together.
            </p>
          )}
        </section>
      </Screen>
      <ActionBar>
        <button className="btn btn-primary" onClick={() => go("pay")}>
          Next: pay {kd(price.total)}
        </button>
      </ActionBar>
    </>
  );
}
