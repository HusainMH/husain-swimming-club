"use client";

import { useState } from "react";
import { useNav } from "@/lib/nav";
import { TopBar } from "@/components/TopBar";
import { ActionBar, Screen } from "@/components/ActionBar";
import { PeriodCard } from "@/components/PeriodCard";
import { Chips } from "@/components/Chips";
import { Icon } from "@/components/Icon";
import { GROUPS, PERIODS, SEASONS, SHIFTS, byId } from "@/lib/data";
import { useBooking } from "@/lib/booking";
import { useStepGuard } from "@/lib/useStepGuard";

export default function ClassStep() {
  const go = useNav();
  const { booking, update } = useBooking();
  const [fullTapped, setFullTapped] = useState<string | null>(null);
  const [waitlisted, setWaitlisted] = useState(false);
  const show = useStepGuard(!!booking.season, "home");
  if (!show) return null;

  const season = byId(SEASONS, booking.season)!;
  const fullShift = byId(SHIFTS, fullTapped);
  const closestOpen = SHIFTS.filter((s) => s.spots > 0).at(-1)!;

  const pickShift = (id: string) => {
    const s = byId(SHIFTS, id)!;
    setWaitlisted(false);
    if (s.spots === 0) {
      setFullTapped(id);
      return;
    }
    setFullTapped(null);
    update({ shift: id });
  };

  const missing = !booking.period ? "Pick a period" : !booking.shift ? "Pick a time" : !booking.group ? "Pick a group" : null;

  return (
    <>
      <TopBar title="Class" step={1} backTo="home" />
      <Screen>
        <div className="stack g6">
          <p className="eyebrow">{season.name}</p>
          <h1 className="h1">Which class suits you?</h1>
          <p className="muted">Starts {season.starts}. You can change this before you pay.</p>
        </div>

        <section className="stack g10" aria-labelledby="period-h">
          <h2 id="period-h" className="section-title">
            How long?
          </h2>
          {PERIODS.map((p) => (
            <PeriodCard key={p.id} period={p} selected={booking.period === p.id} onSelect={() => update({ period: p.id })} />
          ))}
        </section>

        <section className="stack g10" aria-labelledby="shift-h">
          <h2 id="shift-h" className="section-title">
            What time?
          </h2>
          <Chips
            label="Class time"
            value={booking.shift}
            onChange={pickShift}
            options={SHIFTS.map((s) => ({
              id: s.id,
              label: s.time,
              sub: s.spots === 0 ? "Full" : `${s.name} · ${s.spots} left`,
              subTone: s.spots <= 2 ? "low" : "ok",
              full: s.spots === 0,
            }))}
          />
          {fullShift && (
            <div className="fullcard up">
              <div className="row g10" style={{ alignItems: "flex-start" }}>
                <div className="meter-ico" style={{ background: "var(--coral-soft)", color: "var(--danger)" }}>
                  <Icon name="full" size={18} />
                </div>
                <div className="stack" style={{ gap: 3 }}>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>{fullShift.time} is full this season</div>
                  <div className="muted" style={{ fontSize: 14, lineHeight: 1.45 }}>
                    There are no spots at this time right now. Join the free waiting list, or take the closest time that’s open.
                  </div>
                </div>
              </div>
              {waitlisted ? (
                <div className="note-ok">
                  <Icon name="check" />
                  <span>You’re on the waiting list. We’ll text you if a spot opens.</span>
                </div>
              ) : (
                <button className="btn-dark" onClick={() => setWaitlisted(true)}>
                  <Icon name="clock" size={18} />
                  Join the waiting list (free)
                </button>
              )}
              <button className="btn-outline" onClick={() => pickShift(closestOpen.id)}>
                Take {closestOpen.time} instead ({closestOpen.spots} spots)
              </button>
            </div>
          )}
        </section>

        <section className="stack g10" aria-labelledby="group-h">
          <h2 id="group-h" className="section-title">
            Which days?
          </h2>
          <Chips
            label="Class group"
            columns={2}
            value={booking.group}
            onChange={(id) => update({ group: id })}
            options={GROUPS.map((g) => ({ id: g.id, label: g.name, sub: g.days }))}
          />
        </section>
      </Screen>
      <ActionBar>
        <button className="btn btn-primary" disabled={!!missing} onClick={() => go("children")}>
          {missing ?? "Next: who’s swimming?"}
        </button>
      </ActionBar>
    </>
  );
}
